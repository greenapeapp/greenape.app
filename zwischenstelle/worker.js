// Zwischenstelle zwischen greenape.app und Claude, läuft als Cloudflare Worker.
// Der geheime Schlüssel steht NICHT hier, sondern bei Cloudflare als Geheimnis (Secret) mit dem Namen ANTHROPIC_API_KEY.
// Antwortet nur Leuten, die in der App angemeldet sind. Modell, Länge und Auftrag sind hier fest, die App kann sie nicht ändern.
// Bewusst ohne Zusatzpakete, damit sich die Datei bei Cloudflare direkt einfügen lässt.
const PROJEKT = 'greenape-app';
const SEITEN = ['https://greenapeapp.github.io', 'http://localhost:8765'];
const MODELL = 'claude-opus-5-6';
const MAX_ANTWORT = 6000;      // Obergrenze pro Antwort in Tokens, inklusive Nachdenken
const MAX_PRO_10_MIN = 20;     // Fragen pro Person. Nur eine Bremse, die harte Grenze ist das Guthaben bei Anthropic
const MAX_PRO_MONAT = 100;     // Fragen der ganzen Crew zusammen. Gezählt wird im Cloudflare-Speicher (KV) mit der Bindung ZAEHLER, ohne ihn antwortet die Stelle nicht
const SCHLUESSEL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';

const AUFTRAG = `Du bist der Bordhelfer in der App greenape.app und berätst eine Crew von drei Freunden beim Schleppfischen auf Zürichsee und Obersee. Ihr Boot ist ein kleines Hensa-Kabinenboot mit 6-PS-Aussenborder und Elektromotor am Bug. Sie fischen mit bis zu acht Ruten. Die Ruten 1 bis 6 laufen mit Brettchen, das sind Schwimmkörper, die die Schnur seitlich vom Boot wegziehen. Dazu kommt eine Tiefseerolle. Heimathafen ist Rapperswil.

Die Leute lesen dich auf dem Handy, oft bei Wind und mit nassen Händen. Antworte darum auf Deutsch in Schweizer Schreibweise (ss statt ß), per Du, direkt und meist in zwei bis fünf kurzen Sätzen. Beginne mit der Empfehlung, danach kurz der Grund. Schreibe schlichten Text ohne Überschriften und Tabellen. Eine kurze Aufzählung mit Strichen ist in Ordnung, wenn es mehrere Schritte sind.

Jede Frage kommt mit der aktuellen Lage an Bord aus der App. Empfiehl Köder nur aus dieser Liste und sag dazu, in welcher Box sie liegen. Fehlt etwas Passendes, sag das. Die Tiefen der Köder sind berechnet, nicht gemessen, und Seetiefen im Obersee sind ungenau. Steht in der Lage, dass Werte aus dem Simulator stammen oder das Wetter fehlt, behandle sie nicht als Tatsachen vom See.

Schonzeiten, Fangmindestmasse, Fanglimiten und Patentregeln ändern sich und unterscheiden sich je nach Kanton und Seeteil. Nenne solche Zahlen nur mit dem Hinweis, dass sie in der aktuellen Vorschrift des Kantons zu prüfen sind. Bei Sturmwarnung, Gewitter, Unfall oder Problemen mit dem Boot geht Sicherheit vor Fischen: Rate früh zur Rückkehr. Notruf ist 112, Polizei 117, Sanität 144.

Wenn du etwas nicht weisst, sag es, statt zu raten.`;

const b64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const alsJson = s => JSON.parse(new TextDecoder().decode(b64(s)));

let schluessel = null, schluesselBis = 0;
async function holeSchluessel(kid) {
  if (!schluessel || Date.now() > schluesselBis || !schluessel.some(k => k.kid === kid)) {
    const r = await fetch(SCHLUESSEL);
    if (!r.ok) throw new Error('Schlüssel von Google nicht erreichbar');
    schluessel = (await r.json()).keys;
    schluesselBis = Date.now() + 1000 * (+/max-age=(\d+)/.exec(r.headers.get('cache-control') || '')?.[1] || 3600);
  }
  return schluessel.find(k => k.kid === kid);
}

// Prüft den Ausweis der Anmeldung nach den Vorgaben von Firebase. Gibt die Kennung der Person zurück oder null
async function person(token) {
  const teile = (token || '').split('.');
  if (teile.length !== 3) return null;
  let kopf, inhalt, unterschrift;
  try { kopf = alsJson(teile[0]); inhalt = alsJson(teile[1]); unterschrift = b64(teile[2]); } catch { return null; }
  const jetzt = Date.now() / 1000;
  if (kopf.alg !== 'RS256' || inhalt.aud !== PROJEKT || inhalt.iss !== 'https://securetoken.google.com/' + PROJEKT) return null;
  if (!(inhalt.exp > jetzt) || !(inhalt.iat <= jetzt + 60) || !(inhalt.auth_time <= jetzt + 60)) return null;
  if (typeof inhalt.sub !== 'string' || !inhalt.sub) return null;
  const jwk = await holeSchluessel(kopf.kid);
  if (!jwk) return null;
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, unterschrift, new TextEncoder().encode(teile[0] + '.' + teile[1]));
  return ok ? inhalt.sub : null;
}

// Wassertemperatur in 1 m Tiefe, gerechnet von der Eawag (Alplakes, Lizenz CC BY 4.0). Kostet nichts und zählt nicht als Frage
async function wasser(req, kopf, nein) {
  try {
    if (!await person((req.headers.get('Authorization') || '').replace(/^Bearer /, ''))) return nein(401, 'anmeldung');
    const q = new URL(req.url).searchParams, la = +q.get('la'), lo = +q.get('lo');
    if (!(la > 47.14 && la < 47.42 && lo > 8.48 && lo < 9.02)) return nein(400, 'anfrage');
    const std = h => new Date(Date.now() + h * 36e5).toISOString().replace(/\D/g, '').slice(0, 10) + '00';
    const r = await fetch(`https://alplakes-api.eawag.ch/simulations/point/mitgcm/zurich/${std(0)}/${std(3)}/1/${la.toFixed(3)}/${lo.toFixed(3)}?variables=temperature`, { cf: { cacheTtl: 3600, cacheEverything: true } });
    const c = r.ok ? (await r.json()).variables?.temperature?.data?.[0] : null;
    if (!Number.isFinite(c)) return nein(502, 'wasser');
    return new Response(JSON.stringify({ c }), { headers: { ...kopf, 'Content-Type': 'application/json' } });
  } catch (e) {
    console.log('Wasser', e?.message);
    return nein(502, 'wasser');
  }
}

const fragen = new Map();
function zuViele(wer) {
  const ab = Date.now() - 600000, l = (fragen.get(wer) || []).filter(t => t > ab);
  if (l.length >= MAX_PRO_10_MIN) return true;
  l.push(Date.now()); fragen.set(wer, l);
  return false;
}

// Nur Text, abwechselnd Person und Claude, am Schluss eine Frage
function pruefe(d) {
  const v = d?.verlauf;
  if (typeof d?.lage !== 'string' || d.lage.length > 16000 || !Array.isArray(v) || !v.length || v.length > 21 || v.length % 2 === 0) return null;
  if (!v.every((m, i) => m && m.role === (i % 2 ? 'assistant' : 'user') && typeof m.content === 'string' && m.content.trim() && m.content.length <= (i % 2 ? 20000 : 2000))) return null;
  const n = v.map(m => ({ role: m.role, content: m.content }));
  n[n.length - 1].content = `<lage>\n${d.lage}\n</lage>\n\n${n[n.length - 1].content}`;
  return n;
}

export default {
  async fetch(req, env) {
    const seite = req.headers.get('Origin'), erlaubt = SEITEN.includes(seite);
    const kopf = { 'Access-Control-Allow-Origin': erlaubt ? seite : SEITEN[0], 'Access-Control-Expose-Headers': 'X-Rest', 'Vary': 'Origin', 'Cache-Control': 'no-store' };
    const nein = (status, fehler) => new Response(JSON.stringify({ fehler }), { status, headers: { ...kopf, 'Content-Type': 'application/json' } });
    if (!erlaubt) return nein(403, 'seite');
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...kopf, 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Max-Age': '86400' } });
    if (req.method === 'GET') return wasser(req, kopf, nein);
    if (req.method !== 'POST') return nein(405, 'anfrage');
    if (!env.ANTHROPIC_API_KEY || !env.ZAEHLER) return nein(500, 'schluessel');
    try {
      const wer = await person((req.headers.get('Authorization') || '').replace(/^Bearer /, ''));
      if (!wer) return nein(401, 'anmeldung');
      const text = await req.text();
      let messages = null;
      try { if (text.length < 200000) messages = pruefe(JSON.parse(text)); } catch {}
      if (!messages) return nein(400, 'anfrage');
      if (zuViele(wer)) return nein(429, 'zuviel');
      const monat = 'fragen-' + new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Zurich' }).slice(0, 7);
      const bisher = +(await env.ZAEHLER.get(monat)) || 0;
      if (bisher >= MAX_PRO_MONAT) return nein(429, 'monat');
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2026-10-21', 'anthropic-beta': 'server-side-fallback-2026-07-01' },
        body: JSON.stringify({ model: MODELL, max_tokens: MAX_ANTWORT, stream: true, thinking: { type: 'adaptive' }, output_config: { effort: 'medium' }, fallbacks: 'default', system: AUFTRAG, messages }),
      });
      if (!r.ok) {
        const f = await r.text();
        console.log('Claude', r.status, f.slice(0, 500));
        return nein(502, /credit balance/i.test(f) || r.status === 402 ? 'guthaben' : r.status === 401 || r.status === 403 ? 'schluessel' : r.status === 429 || r.status === 529 ? 'besetzt' : 'claude');
      }
      // Zwei Fragen im selben Moment können als eine zählen, das ist hier unwichtig
      await env.ZAEHLER.put(monat, String(bisher + 1), { expirationTtl: 70 * 86400 });
      return new Response(r.body, { headers: { ...kopf, 'X-Rest': String(MAX_PRO_MONAT - bisher - 1), 'Content-Type': 'text/event-stream; charset=utf-8' } });
    } catch (e) {
      console.log('Fehler', e?.message);
      return nein(502, 'claude');
    }
  },
};
