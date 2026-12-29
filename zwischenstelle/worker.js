// Zwischenstelle von greenape.app, läuft als Cloudflare Worker: Meldungen aufs Handy, Wassertemperatur und Claude-Chat.
// Meldungen und Wassertemperatur brauchen nur den Speicher (KV) mit der Bindung ZAEHLER, der Chat dazu den Schlüssel.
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

/* ---------- Meldungen aufs Handy ---------- */
// Speicher (KV): «push-schluessel» das Schlüsselpaar für Web-Push, entsteht beim ersten Aufruf und verlässt den Speicher nie ganz,
// «abo:…» ein Eintrag pro Handy (Konto, Person, Zustelladresse), «gemeldet:…» was schon verschickt ist, «post» die letzten Meldungen für die Android-App.
// Den Text der Meldung schreibt immer diese Stelle, aus der Reservation im gemeinsamen Speicher. Die App schickt nur die Kennung.
const PUSH_HOSTS = [/^fcm\.googleapis\.com$/, /\.push\.apple\.com$/, /\.push\.services\.mozilla\.com$/, /\.notify\.windows\.com$/];
const KONTAKT = 'https://greenapeapp.github.io/greenape.app/';
const u64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
const roh = s => new TextEncoder().encode(s);
const zusammen = (...t) => { const r = new Uint8Array(t.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of t) { r.set(x, i); i += x.length; } return r; };
const fingerabdruck = async s => u64(await crypto.subtle.digest('SHA-256', roh(s)));

async function pushSchluessel(env, neu) {
  const s = await env.ZAEHLER.get('push-schluessel');
  if (s) return JSON.parse(s);
  if (!neu) return null;
  const k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  const o = { o: u64(await crypto.subtle.exportKey('raw', k.publicKey)), g: await crypto.subtle.exportKey('jwk', k.privateKey) };
  await env.ZAEHLER.put('push-schluessel', JSON.stringify(o));
  return o;
}

// Verschlüsselt nach RFC 8291, nur das Handy selber kann die Meldung lesen
export async function verschluesseln(text, p256dh, auth, salz = crypto.getRandomValues(new Uint8Array(16)), paar = null) {
  const EC = { name: 'ECDH', namedCurve: 'P-256' };
  paar = paar || await crypto.subtle.generateKey(EC, true, ['deriveBits']);
  const ihr = b64(p256dh), mein = new Uint8Array(await crypto.subtle.exportKey('raw', paar.publicKey));
  const geheim = await crypto.subtle.deriveBits({ name: 'ECDH', public: await crypto.subtle.importKey('raw', ihr, EC, false, []) }, paar.privateKey, 256);
  const hkdf = async (stoff, salt, info, n) => new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, await crypto.subtle.importKey('raw', stoff, 'HKDF', false, ['deriveBits']), n * 8));
  const ikm = await hkdf(geheim, b64(auth), zusammen(roh('WebPush: info\0'), ihr, mein), 32);
  const key = await crypto.subtle.importKey('raw', await hkdf(ikm, salz, roh('Content-Encoding: aes128gcm\0'), 16), 'AES-GCM', false, ['encrypt']);
  const iv = await hkdf(ikm, salz, roh('Content-Encoding: nonce\0'), 12);
  const inhalt = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, zusammen(roh(text), new Uint8Array([2]))));
  return zusammen(salz, new Uint8Array([0, 0, 16, 0, mein.length]), mein, inhalt);
}

async function schicke(abo, k, text) {
  const ziel = new URL(abo.endpoint);
  const a = u64(roh(JSON.stringify({ typ: 'JWT', alg: 'ES256' }))) + '.' + u64(roh(JSON.stringify({ aud: ziel.origin, exp: Math.floor(Date.now() / 1000) + 43200, sub: KONTAKT })));
  const key = await crypto.subtle.importKey('jwk', k.g, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const jwt = a + '.' + u64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, roh(a)));
  const r = await fetch(abo.endpoint, { method: 'POST', headers: { Authorization: `vapid t=${jwt}, k=${k.o}`, 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '86400', Urgency: 'high' }, body: await verschluesseln(text, abo.p256dh, abo.auth) });
  return r.status;
}

// Liest einen Eintrag mit der Anmeldung der Person, die fragt. Die Regeln des Speichers gelten also weiter
async function eintrag(token, weg) {
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${PROJEKT}/databases/(default)/documents/${weg}`, { headers: { Authorization: 'Bearer ' + token } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('Speicher ' + r.status);
  return Object.fromEntries(Object.entries((await r.json()).fields || {}).map(([k, v]) => [k, v.stringValue ?? (v.integerValue != null ? +v.integerValue : v.doubleValue ?? null)]));
}

const TEIL = { g: 'ganzer Tag', v: 'Vormittag', n: 'Nachmittag', a: 'Abend' };
function wann(r) {
  const tag = d => new Date(d + 'T12:00Z').toLocaleDateString('de-CH', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'long' }).replace('., ', ' ');
  if (r.d2 > r.d) return `${tag(r.d)} bis ${tag(r.d2)}`;
  return `${tag(r.d)}, ${r.vo && r.bi ? `${r.vo} bis ${r.bi} Uhr` : r.vo ? `ab ${r.vo} Uhr` : r.bi ? `bis ${r.bi} Uhr` : TEIL[r.zt] || ''}`;
}

async function alleAbos(env) {
  const l = [];
  for (const { name } of (await env.ZAEHLER.list({ prefix: 'abo:' })).keys) { const a = await env.ZAEHLER.get(name); if (a) l.push({ name, ...JSON.parse(a) }); }
  return l;
}

async function melden(was, req, env, kopf, nein) {
  const gut = o => new Response(JSON.stringify(o), { headers: { ...kopf, 'Content-Type': 'application/json' } });
  if (!env.ZAEHLER) return nein(500, 'speicher');
  try {
    if (was === 'schluessel' && req.method === 'GET') return gut({ k: (await pushSchluessel(env, true)).o });
    if (req.method !== 'POST') return nein(405, 'anfrage');
    const token = (req.headers.get('Authorization') || '').replace(/^Bearer /, ''), wer = await person(token);
    if (!wer) return nein(401, 'anmeldung');
    const text = await req.text(); let d = null;
    try { if (text.length < 5000) d = JSON.parse(text); } catch {}
    if (!d || typeof d !== 'object') return nein(400, 'anfrage');
    if (was === 'an' || was === 'aus') {
      const web = typeof d.endpoint === 'string', geheim = web ? d.endpoint : d.s;
      if (web) { let h; try { const u = new URL(d.endpoint); h = u.protocol === 'https:' && !u.port ? u.hostname : ''; } catch {} if (!h || !PUSH_HOSTS.some(x => x.test(h)) || !/^[\w-]{80,100}$/.test(d.p256dh) && was === 'an' || !/^[\w-]{16,30}$/.test(d.auth) && was === 'an') return nein(400, 'anfrage'); }
      else if (!/^[0-9a-f]{40}$/.test(d.s || '')) return nein(400, 'anfrage');
      const name = 'abo:' + await fingerabdruck(geheim);
      if (was === 'aus') { const a = await env.ZAEHLER.get(name); if (a && JSON.parse(a).u === wer) await env.ZAEHLER.delete(name); return gut({ ok: 1 }); }
      const p = (await eintrag(token, 'konten/' + wer))?.p || null;
      await env.ZAEHLER.put(name, JSON.stringify(web ? { u: wer, p, t: 'web', endpoint: d.endpoint, p256dh: d.p256dh, auth: d.auth } : { u: wer, p, t: 'app' }));
      return gut({ ok: 1 });
    }
    if (was !== 'neu' || !/^[\w-]{2,60}$/.test(d.id || '')) return nein(400, 'anfrage');
    const p = (await eintrag(token, 'konten/' + wer))?.p, x = await eintrag(token, 'buchungen/' + d.id);
    if (!p || !x || x.w !== p) return nein(403, 'fremd');
    const schon = 'gemeldet:' + d.id;
    if (await env.ZAEHLER.get(schon)) return gut({ ok: 1, n: 0 });
    const r = x.k === 'm' ? await eintrag(token, 'buchungen/' + x.r) : x, heute = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Zurich' });
    if (!r || r.k !== 'r' || !(r.d2 >= heute)) return gut({ ok: 1, n: 0 });
    await env.ZAEHLER.put(schon, '1', { expirationTtl: 400 * 86400 });
    const name = String(x.wn || 'Jemand').slice(0, 30), termin = x.k === 'm' ? x.r : d.id;
    const m = { z: Date.now(), termin, u: wer, an: x.k === 'm' ? r.w : null,
      titel: x.k === 'm' ? `${name} kommt mit` : `${name} hat das Boot reserviert`,
      text: wann(r) + (x.k === 'm' ? '' : r.c ? `. Die Crew kann mit, ${r.pl === 1 ? '1 Platz' : r.pl + ' Plätze'} frei.` : '. Ohne Crew.') };
    // Post für die Android-App: die letzten 20 Meldungen
    let post = []; try { post = JSON.parse(await env.ZAEHLER.get('post')) || []; } catch {}
    await env.ZAEHLER.put('post', JSON.stringify([...post, m].slice(-20)));
    const k = await pushSchluessel(env, false); let n = 0;
    if (k) await Promise.all((await alleAbos(env)).filter(a => a.t === 'web' && fuer(m, a)).map(async a => {
      try { const s = await schicke(a, k, JSON.stringify({ titel: m.titel, text: m.text, termin })); if (s === 404 || s === 410) await env.ZAEHLER.delete(a.name); else if (s < 300) n++; else console.log('Push', s); } catch (e) { console.log('Push', e?.message); }
    }));
    return gut({ ok: 1, n });
  } catch (e) {
    console.log('Melden', e?.message);
    return nein(502, 'melden');
  }
}
// Nie an sich selber. «Kommt mit» nur an die Person, die reserviert hat
const fuer = (m, a) => a.u !== m.u && (!m.an || a.p === m.an);

// Android-App: alle Meldungen seit einem Zeitpunkt
async function post(req, env) {
  const nein = s => new Response('[]', { status: s, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  const s = req.headers.get('X-Geraet') || '', seit = +new URL(req.url).searchParams.get('seit') || 0;
  if (!env.ZAEHLER || !/^[0-9a-f]{40}$/.test(s)) return nein(400);
  const a = await env.ZAEHLER.get('abo:' + await fingerabdruck(s));
  if (!a) return nein(401);
  const abo = JSON.parse(a); let l = [];
  try { l = JSON.parse(await env.ZAEHLER.get('post')) || []; } catch {}
  return new Response(JSON.stringify(l.filter(m => m.z > seit && fuer(m, abo)).map(({ z, titel, text, termin }) => ({ z, titel, text, termin }))), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}

export default {
  async fetch(req, env) {
    const pfad = req.url ? new URL(req.url).pathname : '/';
    // Die Android-App fragt ohne Webseite, darum vor der Prüfung der Herkunft. Ausweis ist ihre geheime Zufallsnummer
    if (pfad === '/post' && req.method === 'GET') return post(req, env);
    const seite = req.headers.get('Origin'), erlaubt = SEITEN.includes(seite);
    const kopf = { 'Access-Control-Allow-Origin': erlaubt ? seite : SEITEN[0], 'Access-Control-Expose-Headers': 'X-Rest', 'Vary': 'Origin', 'Cache-Control': 'no-store' };
    const nein = (status, fehler) => new Response(JSON.stringify({ fehler }), { status, headers: { ...kopf, 'Content-Type': 'application/json' } });
    if (!erlaubt) return nein(403, 'seite');
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...kopf, 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Max-Age': '86400' } });
    if (pfad.startsWith('/melden/')) return melden(pfad.slice(8), req, env, kopf, nein);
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
