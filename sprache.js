// Sprachwahl. Die App ist innen deutsch geschrieben, diese Datei tauscht nur aus, was angezeigt wird.
// Wörterbücher: sprachen/fr.js, it.js, en.js, sv.js (gebaut aus der Textliste, {} = Platzhalter). Bei Deutsch tut diese Datei nichts.
// Wird als erste Datei in index.html, sim.html und karte.html geladen. Gleicher Schlüssel wie auf der Website, darum gilt eine Wahl für beide.
// Nicht übersetzt wird, was in translate="no" oder einem Textfeld steht. Fehlende Texte zeigt SPRACHE.fehlt()
(()=>{
const KEY='greenape-sprache',FAHNE={de:['Deutsch','<svg viewBox="0 0 32 32"><path fill="#da291c" d="M0 0h32v32H0z"/><path fill="#fff" d="M13 6h6v7h7v6h-7v7h-6v-7H6v-6h7z"/></svg>'],fr:['Français','<svg viewBox="0 0 36 24"><path fill="#fff" d="M0 0h36v24H0z"/><path fill="#21468b" d="M0 0h12v24H0z"/><path fill="#d9303e" d="M24 0h12v24H24z"/></svg>'],it:['Italiano','<svg viewBox="0 0 36 24"><path fill="#fff" d="M0 0h36v24H0z"/><path fill="#008c45" d="M0 0h12v24H0z"/><path fill="#cd212a" d="M24 0h12v24H24z"/></svg>'],en:['English','<svg viewBox="0 0 60 40"><path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="M0 0l60 40M60 0L0 40"/><path stroke="#c8102e" stroke-width="3" d="M0 0l60 40M60 0L0 40"/><path stroke="#fff" stroke-width="13" d="M30 0v40M0 20h60"/><path stroke="#c8102e" stroke-width="8" d="M30 0v40M0 20h60"/></svg>'],sv:['Svenska','<svg viewBox="0 0 32 20"><path fill="#006aa7" d="M0 0h32v20H0z"/><path fill="#fecc02" d="M10 0h4v8h18v4H14v8h-4v-8H0V8h10z"/></svg>']},
ORT={de:'de-CH',fr:'fr-CH',it:'it-CH',en:'en-GB',sv:'sv-SE'},ordner=document.currentScript.src.replace(/[^/]*$/,'sprachen/');
const lies=()=>{try{return localStorage.getItem(KEY)}catch(e){return null}},merk=s=>{try{localStorage.setItem(KEY,s)}catch(e){}};
let spr=null;try{spr=parent!==window&&parent.SPRACHE?.jetzt}catch(e){}spr=spr||lies(); // Simulator und Karte richten sich nach der App
// Ohne Wahl: wer hier schon ein Konto hat, kennt die App auf Deutsch. Sonst gilt die Sprache des Geräts
if(!FAHNE[spr]){let konto=false;try{konto=!!localStorage.getItem('greenape-konto')}catch(e){}
 spr=konto?'de':(navigator.languages||[navigator.language]).map(l=>l.slice(0,2).toLowerCase()).find(l=>FAHNE[l])||'de';if(!konto)merk(spr)}

const LN=Intl.DisplayNames;let wb=null,muster=[],cache=new Map;const offen=new Set,BUECHER={},norm=s=>s.replace(/[\s\u00a0]+/g,' '),
BST=/[a-zäöüéèà]{2}/i,ZAHL=/^[\s\d.,:;+\-–−/%°()±≈<>×|·]*$/,esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function buch(b){wb=new Map;muster=[];cache=new Map;for(const d in b){const t=b[d];if(!d.includes('{}')){wb.set(d,t);continue}
 const f=d.split('{}'),fest=f.join('');if(!BST.test(fest)&&!/[a-z]/i.test(fest))continue;
 // «Schwach»: fast nur Platzhalter. Solche Muster gelten nur, wenn der Inhalt bekannt oder eine Zahl ist
 muster.push({r:new RegExp('^'+f.map(esc).join('([\\s\\S]*?)')+'$'),t,w:fest.replace(/[^a-zäöüß]/gi,'').length<5,l:f.reduce((a,x)=>x.length>a.length?x:a,''),n:fest.length})}
 muster.sort((a,b)=>b.n-a.n);
 // Ländernamen kennt der Browser selber. Aus jeder Sprache, damit auch das Umschalten bei offener Liste stimmt
 if(LN)try{const ziel=new LN([ORT[spr]],{type:'region',fallback:'none'});for(const q of Object.values(ORT)){const von=new LN([q],{type:'region',fallback:'none'});for(let i=0;i<676;i++){const c=String.fromCharCode(65+i/26|0,65+i%26);let a,z;try{a=von.of(c);z=ziel.of(c)}catch(e){continue}if(a&&z&&!wb.has(a))wb.set(a,z)}}}catch(e){}}

function exakt(s){let t=wb.get(s);if(t!==undefined)return t;const v=/^([.,;:] +|T?\d+ |\+ )(.+)$/.exec(s);if(v&&(t=wb.get(v[2]))!==undefined)return v[1]+t;
 const m=/^(.+?)( ?[:.!?…›]+)$/.exec(s);if(m&&(t=wb.get(m[1]))!==undefined)return t+(spr==='fr'&&/^ ?[:!?]/.test(m[2])?' '+m[2].trim():m[2]);
 if((t=wb.get(s+'.'))!==undefined||(t=wb.get(s+':'))!==undefined)return t.replace(/ ?[.:]$/,'')}
function trifft(s,tief){const t=exakt(s);if(t!==undefined)return t;if(tief>5)return;
 for(const p of muster){if(!s.includes(p.l))continue;const m=p.r.exec(s);if(!m)continue;const T=[];let zahl=false,gut=true,lang=false;
  for(const h of m.slice(1)){if(ZAHL.test(h)){zahl=zahl||/\d/.test(h);T.push(h);continue}const k=h.trim(),u=kern(k,tief+1);const w=k.split(" ").length;if(u===k?!wb.has(k):w>3&&exakt(k)===undefined){gut=false;if(w>3)lang=true}T.push(h.replace(k,()=>u))}
  if(p.w&&!gut&&!zahl||lang&&p.n<8)continue;let i=0;return p.t.replace(/\{\}/g,()=>T[i++]??'')}}
// Satzteile suchen: möglichst lange Stücke zuerst
function stuecke(s,tief){const A=s.split(/(?<=[.!?…:›]) |(?= · )|(?<= · )|(?=, )|(?= – )|(?= \()/);if(A.length<2||A.length>40)return;
 const an=A.map((x,i)=>i?s.indexOf(x,i):0);let p=0;for(let i=0;i<A.length;i++){an[i]=s.indexOf(A[i],p);p=an[i]+A[i].length}
 let raus='',voll=true;for(let i=0;i<A.length;){let ok=false;for(let j=A.length;j>i;j--){if(!i&&j===A.length)continue;const roh=s.slice(an[i],an[j-1]+A[j-1].length);if(j>i+1&&j-i>8)continue;
   const m=/^((?:, | – | · |\s*\()?)([\s\S]*?)(\)?\s*)$/.exec(roh);let t=exakt(roh.trim());if(t!==undefined)t=roh.replace(roh.trim(),()=>t);else if(ZAHL.test(roh))t=roh;else if((t=trifft(m[2],tief+1))!==undefined)t=m[1]+t+m[3];
   if(t===undefined&&j===i+1){const u=worte(m[2]);if(u!==undefined)t=m[1]+u+m[3]}
   if(t!==undefined){raus+=t;ok=true;raus+=s.slice(an[j-1]+A[j-1].length,an[j]??s.length);i=j;break}}
  if(!ok){voll=false;raus+=s.slice(an[i],an[i+1]??s.length);i++}}
 return raus===s?undefined:raus}
// Wort für Wort, aber nur wenn alles bekannt ist oder ein Stück aus mehreren Wörtern passt. So bleiben eigene Namen, wie sie sind
function worte(s){const A=s.match(/[\s]+|[.,:;!?()«»·–…/+]|[^\s.,:;!?()«»·–…/+]+/g);if(!A||A.length>60)return;const B=[];let alle=true,mehr=false,offenW=0,da=0;
 for(let i=0;i<A.length;){if(ZAHL.test(A[i])||!/[a-zäöü]/i.test(A[i])){B.push([A[i],A[i],1]);i++;continue}
  let j=Math.min(A.length,i+24),t;for(;j>i;j--){if(/^\s/.test(A[j-1]))continue;t=wb.get(A.slice(i,j).join(''));if(t!==undefined)break}
  const n=A.slice(i,Math.max(j,i+1)).filter(x=>/[a-zäöü]/i.test(x)).length;
  if(t!==undefined){if(n>1)mehr=true;da+=n;B.push([A.slice(i,j).join(''),t,n]);i=j}else{if(/^(m|cm|mm|km|h|g|kg|t|l|s|min|km\/h|hPa|V|A|W|Ah|Wp|°C|kn|PS|greenape|app|GPS|OK)$/.test(A[i])){B.push([A[i],A[i],1]);i++;continue}alle=false;offenW++;B.push([A[i],A[i],0]);i++}}
 if(!da)return;if(alle)return B.map(b=>b[1]).join('');if(mehr&&da>=3*offenW)return B.map(b=>b[2]===1?b[0]:b[1]).join('')}
function kern(s,tief=0){if(!BST.test(s)&&!/[a-z]/i.test(s))return s;let t=trifft(s,tief);if(t!==undefined)return t;if(tief>5)return s;
 return stuecke(s,tief)??worte(s)??s}
function tr(s){if(!wb||typeof s!=='string'||!s)return s;let t=cache.get(s);if(t!==undefined)return t;
 const k=norm(s.trim());if(!k||!/[a-zäöü]/i.test(k))t=s;else{const u=kern(k);if(u===k&&!wb.has(k)&&BST.test(k))offen.add(k);t=u===k?s:s.replace(s.trim(),()=>u)}
 t=t.replace(/(\d) Uhr\b/g,spr==='fr'?'$1 h':'$1');
 if(spr==='en')t=t.replace(/(\d),(?=\d)/g,'$1.');
 if(cache.size>6000)cache=new Map;cache.set(s,t);return t}

// ---- Seite beobachten ----
const ATTR=['placeholder','aria-label','title','alt','label'],NEIN='script,style,textarea,[translate=no]',T=new WeakMap,E=new WeakMap;
function text(n){const p=n.parentElement;if(!p||p.closest(NEIN))return;const r=T.get(n),da=n.data,o=r&&r.a===da?r.o:da;
 if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.setAttribute('value',norm(o.trim()));
 const t=tr(o);if(t===da){if(r&&t===o)T.delete(n);return}T.set(n,{o,a:t});n.data=t}
function attr(e,a){const da=e.getAttribute(a);if(!da||e.closest('[translate=no]'))return;let m=E.get(e);if(!m)E.set(e,m={});const r=m[a],o=r&&r.a===da?r.o:da,t=tr(o);if(t!==da){m[a]={o,a:t};e.setAttribute(a,t)}}
const SEL=ATTR.map(a=>`[${a}]`).join();
function baum(w){if(w.nodeType===3)return text(w);if(w.nodeType!==1&&w.nodeType!==9)return;if(w.nodeType===1){if(w.matches(NEIN)){if(w.tagName==='TEXTAREA'&&w.translate!==false)attr(w,'placeholder');return}for(const a of ATTR)if(w.hasAttribute(a))attr(w,a)}
 for(const e of w.querySelectorAll(SEL))for(const a of ATTR)if(e.hasAttribute(a))attr(e,a);
 const g=document.createTreeWalker(w,4);let n;while(n=g.nextNode())if(n.data.trim())text(n)}
let wache=null;function wachen(){if(wache)return;wache=new MutationObserver(L=>{for(const m of L)if(m.type==='childList')m.addedNodes.forEach(baum);else if(m.type==='characterData')text(m.target);else attr(m.target,m.attributeName)});
 wache.observe(document,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR})}
function anwenden(){for(const[v,t]of[['aendern','Ändern'],['fertig','Fertig'],['fische','Fische']])document.documentElement.style.setProperty('--t-'+v,wb?JSON.stringify(tr(t)):`'${t}'`); // Beschriftungen, die im CSS stehen
 document.documentElement.lang=spr==='de'||spr==='fr'||spr==='it'?spr+'-CH':spr;
 if(wb)wachen();if(document.body||wb)baum(document);if(document.title)document.title=tr(document.title);
 for(const b of document.querySelectorAll('[data-spr]'))b.setAttribute('aria-pressed',b.dataset.spr===spr)}

// ---- Beschriftungen im 3D-Bild, Datum, Ländernamen und Meldungen ----
{const C=CanvasRenderingContext2D.prototype;for(const f of['fillText','strokeText','measureText']){const alt=C[f];C[f]=function(s,...r){return alt.call(this,wb?tr(String(s)):s,...r)}}
const D=Date.prototype,um=l=>wb&&typeof l==='string'&&/^de/.test(l)?ORT[spr]:l;for(const f of['toLocaleDateString','toLocaleTimeString','toLocaleString']){const alt=D[f];D[f]=function(l,o){return alt.call(this,um(l),o)}}
if(LN)Intl.DisplayNames=function(l,o){return new LN(wb?[].concat(l).map(um):l,o)};
const S=window.ServiceWorkerRegistration?.prototype,alt=S?.showNotification;if(alt)S.showNotification=function(t,o={}){return alt.call(this,tr(t),{...o,body:tr(o.body),lang:ORT[spr]})};
if(navigator.share){const a=navigator.share.bind(navigator);navigator.share=d=>a(d&&d.text?{...d,text:tr(d.text)}:d)}}

const lade=s=>BUECHER[s]?Promise.resolve():new Promise((ja,nein)=>{const e=document.createElement('script');e.src=ordner+s+'.js';e.onload=ja;e.onerror=()=>{e.remove();nein(Error('Sprache fehlt'))};document.head.append(e)});
async function setze(s){if(!FAHNE[s])return false;if(s!=='de')try{await lade(s)}catch(e){return false}
 spr=s;if(s==='de'){wb=null;cache=new Map}else buch(BUECHER[s]);anwenden();
 for(const f of document.querySelectorAll('iframe'))try{f.contentWindow.SPRACHE?.setze(s)}catch(e){}return true}
window.SPRACHE={get jetzt(){return spr},tr,setze,wb:(s,b)=>{BUECHER[s]=b;if(s===spr&&!wb)buch(b)},fehlt:()=>[...offen],
 // Reihe mit den Flaggen, gleich wie auf der Website
 wahl:()=>`<div class="sprw" role="group" aria-label="Sprache">${Object.keys(FAHNE).map(s=>`<button type="button" data-spr="${s}" lang="${s}" translate="no" aria-label="${FAHNE[s][0]}" aria-pressed="${s===spr}">${FAHNE[s][1]}<span>${FAHNE[s][0]}</span></button>`).join('')}</div>`};
document.addEventListener('click',async e=>{const b=e.target.closest?.('[data-spr]');if(!b)return;const s=b.dataset.spr;if(await setze(s))merk(s);else document.dispatchEvent(new CustomEvent('sprache-fehlt'))});
if(spr!=='de'){document.write(`<script src="${ordner+spr}.js"><\/script>`);wachen()}
document.addEventListener('DOMContentLoaded',anwenden);
})();
