// Zum Antippen: #dash (Dashboard), #sim3 (Simulator auf Klick), #wob (Schnur für eine Tiefe), #fisch (Tiefe und Tempo). Keine Schieber (Wunsch des Besitzers)
// Texte für Startseite (fünf Sprachen): Deutsch, Französisch, Italienisch, Englisch, Schwedisch. {0} usw. werden ersetzt. Die Themenseiten gibt es nur auf Deutsch
{const TXT={
p1:["Kamerafahrt anhalten","Arrêter le mouvement","Ferma il movimento","Pause the camera","Pausa kameran"],
p2:["Kamerafahrt abspielen","Lancer le mouvement","Avvia il movimento","Play the camera","Spela kameran"],
h1:["Schleppen auf Hecht, 3 km/h","Traîne au brochet, 3 km/h","Traina al luccio, 3 km/h","Trolling for pike, 3 km/h","Trolling efter gädda, 3 km/h"],
h2:["6 Ruten, Beispiel zum Antippen","6 cannes, exemple à toucher","6 canne, esempio da toccare","6 rods, tap to try it","6 spön, exempel att trycka på"],
ba:["Fische auf {0} bis {1} m","Poissons entre {0} et {1} m","Pesci tra {0} e {1} m","Fish at {0} to {1} m","Fisk på {0} till {1} m"],
ru:["Rute {0}, {1}","Canne {0}, {1}","Canna {0}, {1}","Rod {0}, {1}","Spö {0}, {1}"],
la:["läuft auf {0}","nage à {0}","nuota a {0}","running at {0}","går på {0}"],
dr:["noch drin","encore à bord","ancora a bordo","still on board","fortfarande inne"],
k1:["Wobbler, flach","Poisson nageur, peu profond","Wobbler, poco profondo","Plug, shallow","Wobbler, grund"],
k2:["Wobbler","Poisson nageur","Wobbler","Plug","Wobbler"],
k3:["Wobbler, tief","Poisson nageur, profond","Wobbler, profondo","Plug, deep","Wobbler, djup"],
k4:["Löffel","Cuillère","Cucchiaino","Spoon","Skeddrag"],
k5:["Löffel, schwer","Cuillère, lourde","Cucchiaino, pesante","Spoon, heavy","Skeddrag, tungt"],
k6:["Gummifisch","Leurre souple","Esca in gomma","Soft lure","Gummibete"],
ro:["Rute {0} rauslassen","Mettre la canne {0} à l’eau","Cala la canna {0}","Let out rod {0}","Släpp ut spö {0}"],
rn:["Rute {0} neu einstellen","Régler la canne {0}","Regola di nuovo la canna {0}","Reset rod {0}","Ställ om spö {0}"],
bl:["{0} g Blei","{0} g de plomb","{0} g di piombo","{0} g weight","{0} g sänke"],
ob:["kein Blei","sans plomb","senza piombo","no weight","inget sänke"],
sa:["{0}, {1}, {2} m Schnur. Läuft auf {3}.","{0}, {1}, {2} m de ligne. Nage à {3}.","{0}, {1}, {2} m di lenza. Nuota a {3}.","{0}, {1}, {2} m of line. Runs at {3}.","{0}, {1}, {2} m lina. Går på {3}."],
an:["Anpassen","Régler","Regola","Adjust","Ställ om"],
ra:["Raus","À l’eau","Cala","Let out","Ut"],
ok:["Alles passt, weiter so.","Tout est bon, continue.","Tutto a posto, continua così.","All set, keep going.","Allt stämmer, fortsätt så."],
t1:["Siehst du Fische auf dem Echolot? Tipp ihre Tiefe im Wasser an.","Tu vois des poissons au sondeur ? Touche leur profondeur dans l’eau.","Vedi pesci sull’ecoscandaglio? Tocca la loro profondità nell’acqua.","See fish on the sounder? Tap their depth in the water.","Ser du fisk på ekolodet? Tryck på deras djup i vattnet."],
t2:["Tipp eine andere Tiefe an und schau, was sich ändert.","Touche une autre profondeur et vois ce qui change.","Tocca un’altra profondità e guarda cosa cambia.","Tap another depth and see what changes.","Tryck på ett annat djup och se vad som ändras."],
re:["Alles rein","Tout remonter","Ritira tutto","All in","Allt in"],
s1:["Selber herumfahren","Explorer en 3D","Esplora in 3D","Explore in 3D","Utforska i 3D"],
s2:["Der Simulator lädt …","Le simulateur se charge …","Il simulatore si carica …","Loading the simulator …","Simulatorn laddas …"],
s3:["Der Simulator startet auf diesem Gerät nicht.","Le simulateur ne démarre pas sur cet appareil.","Il simulatore non si avvia su questo dispositivo.","The simulator does not start on this device.","Simulatorn startar inte på den här enheten."],
s4:["Simulator schliessen","Fermer le simulateur","Chiudi il simulatore","Close the simulator","Stäng simulatorn"],
bw:["Blei","Plomb","Piombo","Weight","Sänke"],
rund:["Ums Boot","Autour du bateau","Intorno alla barca","Around the boat","Runt båten"],all:["Übersicht","Vue d’ensemble","Panoramica","Overview","Översikt"],side:["Seite","De côté","Di lato","Side","Från sidan"],boot:["Boot","Bateau","Barca","Boat","Båt"],vor:["Voraus","Devant","Davanti","Ahead","Framåt"],back:["Von hinten","De derrière","Da dietro","From behind","Bakifrån"],top:["Von oben","D’en haut","Dall’alto","From above","Uppifrån"],lure:["Köder folgen","Suivre le leurre","Segui l’esca","Follow the lure","Följ betet"]},
 spr=()=>Math.max(0,["de","fr","it","en","sv"].indexOf(document.documentElement.lang.slice(0,2))),t=(k,...a)=>TXT[k][spr()].replace(/\{(\d)\}/g,(_,i)=>a[i]).replace(/(\d) (?=(m|g)\b)/g,"$1\u00a0"),
 beiSprache=f=>new MutationObserver(f).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]}),
 $=i=>document.getElementById(i),km=n=>spr()===3?String(n):String(n).replace(".",","),m1=n=>km(n.toFixed(1))+"\u00a0m";
// Gleiche Rechnung wie im Simulator der App (sim.html, solve) und gleiche Annahmen zum Köder (index.html, laufW). Dort geändert? Dann auch hier
function solve(o){const v2=o.v*o.v,ds=.25,d=o.d/1000,kn=.5*1000*1.2*d*v2,kt=.5*1000*.015*Math.PI*d*v2;let H=o.kD*v2,V=Math.max(o.w+o.kV*v2,1e-4),z=0,s=0,lead=o.lead>0;
 for(;;){if(lead&&s>=Math.min(1.75,o.L-3)){V+=o.lead/1000*9.81*.911;H+=.5*1000*.5*Math.PI*Math.pow(3*o.lead/1000/(4*Math.PI*11340),2/3)*v2;lead=false}
  const f=Math.atan2(V,H),S=Math.sin(f),C=Math.cos(f);if(!lead&&s+1.4/S>=o.L||s>400)return z;
  const N=kn*S*S*ds,T=kt*C*C*ds;H+=N*S+T*C;V=Math.max(V-N*C+T*S,1e-4);z+=S*ds;s+=ds}}
// Köder: t = w Wobbler, l Löffel, g Gummifisch, cm Länge, z Lauftiefe laut Packung, g Gewicht
function koeder({t,cm,z,g}){const k={kD:Math.min(3,Math.max(.15,cm*(t==='l'?.04:.05))),kV:0,w:t==='w'?0:t==='l'?Math.max(.03,g*.00857):Math.max(.02,g*.0033)};
 if(t==='w'){let a=0,b=5;for(let i=0;i<30;i++){const m=(a+b)/2;solve({...k,kV:m,L:30,d:.25,lead:0,v:2.25/3.6})<z?a=m:b=m}k.kV=a}return k}
// Kleinstes Blei und die Schnurlänge dazu, mit denen der Köder auf Tiefe T läuft
function plan(k,T,v,d,max=60){let best;for(const lead of[0,10,20,30,50,80,120]){for(let L=12;L<=max;L++){const z=solve({...k,L,d,lead,v:v/3.6}),e=Math.abs(z-T);if(!best||e<best.e-1e-6)best={L,lead,z,e};if(z>T)break}if(best.e<=.3)break}return best}
const drin=(id,b)=>{for(const x of $(id).children)x.setAttribute('aria-pressed',x===b)},
 FORM={w:'<path d="M2 10Q16 -1 34 9L40 15L33 12Q16 20 2 10Z" fill="#4b6b1f"/><path d="M2 10Q16 20 33 12Q16 13 2 10Z" fill="#e9d98a"/><circle cx="29" cy="8.5" r="1.6"/>',l:'<path d="M3 10Q20 -2 38 10Q20 20 3 10Z" fill="#c9ced6" stroke="#7b858c"/>',g:'<path d="M12 10Q24 1 40 9Q26 17 12 10L2 4Q6 10 2 17Z" fill="#2c62b8"/><circle cx="35" cy="8" r="1.5" fill="#fff"/>'},
 bild=t=>`<svg viewBox="0 0 42 20" aria-hidden="true">${FORM[t]}</svg>`,
 BOOT='<svg class="bt" viewBox="0 0 60 44" aria-hidden="true"><path d="M14 27V11H33L40 27" fill="#0b7430"/><path d="M19 15H31L35 24H19Z" fill="#cfe6ee"/><path d="M5 26H59C56 34 51 39 45 40H8Z" fill="#0b7430"/><path d="M1 23H6V41H3V31H1Z" fill="#333"/></svg>',
 SICHEL='<svg viewBox="0 0 400 46" preserveAspectRatio="none" aria-hidden="true">'+[[24,14,34],[118,25,26],[196,9,30],[268,22,38],[346,13,28]].map(([x,y,b])=>`<path d="M${x} ${y+11}Q${x+b/2} ${y-11} ${x+b} ${y+11}Q${x+b/2} ${y+2} ${x} ${y+11}Z" fill="#e3170a" stroke="#ffb400"/>`).join('')+'</svg>';
const Y=z=>50+z*12; // 12 px pro Meter, Wasser bis 20 m
if($('dash')){const V=3,D=.25,B=[[0,5],[5,10],[10,15],[15,20]],R=[["k1",{t:'w',cm:15,z:1.5}],["k2",{t:'w',cm:13,z:2.5}],["k3",{t:'w',cm:12,z:4}],["k4",{t:'l',cm:9,g:15}],["k5",{t:'l',cm:10,g:25}],["k6",{t:'g',cm:15,g:40}]].map(([n,k])=>({n,t:k.t,k:koeder(k),p:null}));
 let fi=2,wahl=null; // Zu Beginn sind Fische auf 10 bis 15 m gewählt, passend zu «So tief haben andere gefangen» (Wunsch des Besitzers)
 const x=i=>9+i*11,ziel=i=>{const[a,b]=fi===null?[1,8]:B[fi];return Math.max(1,Math.round(2*(a+(b-a)*(i+.5)/6))/2)},passt=r=>fi===null||r.p.z>=B[fi][0]-.6&&r.p.z<=B[fi][1]+.6,
 offen=()=>{const o=R.map((r,i)=>i).filter(i=>!R[i].p||!passt(R[i]));return o.includes(wahl)?wahl:o[0]};
 function neu(){if($("tk"))$("tk").innerHTML=`${t("h1")}<span>${t("h2")}</span>`;const i=offen(),r=R[i];$('dw').innerHTML=B.map(([a,b],q)=>`<button class="ba" data-q="${q}" style="top:${Y(a)}px;--q:${q}" aria-pressed="${fi===q}" aria-label="${t("ba",a,b)}"><span>${a} m</span>${fi===q?SICHEL:'<i>+</i>'}</button>`).join('')+
  `<svg class="li" viewBox="0 0 100 292" preserveAspectRatio="none" aria-hidden="true">${R.map((r,i)=>r.p?`<path class="${passt(r)?'':'ab'}" d="M84 44Q${x(i)+8} 50 ${x(i)} ${Y(r.p.z)-4}"/>`:'').join('')}</svg>${BOOT}`+
  R.map((r,k)=>`<button class="ru${r.p?passt(r)?'':' ab':' dr'}${k===i?' jz':''}" data-r="${k}" style="left:${x(k)}%;top:${r.p?Y(r.p.z):12}px" aria-label="${t("ru",k+1,t(r.n))}, ${r.p?t("la",m1(r.p.z)):t("dr")}"><b class="num">${k+1}</b>${r.p?bild(r.t)+`<small>${m1(r.p.z)}</small>`:''}</button>`).join('');
  const k=$('dk');if(r){const p=plan(r.k,ziel(i),V,D);r.v=p;k.innerHTML=`<div><b>${t(r.p?"rn":"ro",i+1)}</b><span>${t("sa",t(r.n),p.lead?t("bl",p.lead):t("ob"),p.L,m1(p.z))}</span></div><button class="cta" data-los="${i}">${t(r.p?"an":"ra")}</button>`}
  else k.innerHTML=`<div><b>${t("ok")}</b><span>${t(fi===null?"t1":"t2")}</span></div><button class="cta hell" data-rein>${t("re")}</button>`}
 $('dash').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.q!=null)fi=fi===+d.q?null:+d.q;else if(d.r!=null)wahl=+d.r;else if(d.los!=null){const r=R[d.los];r.p=r.v;wahl=null}else if(d.rein!=null)R.forEach(r=>r.p=null);else return;
  const f=d.los!=null||d.rein!=null?'#dk .cta':d.q!=null?`#dw [data-q="${d.q}"]`:`#dw [data-r="${d.r}"]`;neu();document.querySelector(f)?.focus({preventScroll:true})};neu();beiSprache(neu)}
if($('wob')){const K={f:{t:'w',cm:13,z:1.5},m:{t:'w',cm:12,z:3},t:{t:'w',cm:12,z:6},l:{t:'l',cm:9,g:15},g:{t:'g',cm:15,g:40}};let k='m',v=3,d=.25,T=4;
 function neu(){const p=plan(koeder(K[k]),T,v,d,80),ok=p.e<.6;$('ww').innerHTML=Array.from({length:20},(_,i)=>`<button class="ba me" data-z="${i+1}" style="top:${Y(i+.5)}px;--q:${i/5}" aria-pressed="${T===i+1}" aria-label="${i+1} m">${(i+1)%5?'':`<span>${i+1} m</span>`}</button>`).join('')+`<svg class="li" viewBox="0 0 100 292" preserveAspectRatio="none" aria-hidden="true"><path d="M84 44Q46 52 34 ${Y(p.z)-3}"/></svg>${BOOT}<div class="ru fix" style="left:34%;top:${Y(p.z)}px">${bild(K[k].t)}<small>${m1(p.z)}</small></div>`;
  $('we').innerHTML=`<p>Für ${T} m Tiefe</p><b class="num">${p.L} m Schnur</b><p>${p.lead?`und ${p.lead} g Blei vor dem Köder`:'ohne Blei'}${ok?'':`. Näher als ${m1(p.z)} kommt dieser Köder so nicht.`}</p>`}
 $('ww').onclick=e=>{const b=e.target.closest('[data-z]');if(b){T=+b.dataset.z;neu();$('ww').querySelector(`[data-z="${T}"]`).focus({preventScroll:true})}};
 for(const[id,f]of[['wk',x=>k=x],['wv',x=>v=+x],['wd',x=>d=+x]])$(id).onclick=e=>{const b=e.target.closest('button');if(b){f(b.dataset.w);drin(id,b);neu()}};neu()}
if($('fisch')){// Werte aus wissen.js der App, gleich wie in der Tabelle: Tempo von, bis, Tiefe von, bis für unter 8 °C, 8 bis 15 °C und darüber
 const W={h:[[[1.3,2.1,1,3],[2.9,3.5,1,4],[2.9,4.5,3,9]],[[1.6,2.4,5,8],[2.4,4.5,5,8],[2.9,4.5,3,9]]],f:[[[3.1,4,1,10],[3.1,4,2,10],[3.5,4.8,10,20]]]};let f='h',j=0,k=1;
 function neu(){$('ja').hidden=f==='f'||k===2;const[a,b,c,d]=W[f][f==='f'?0:j][k],y=Y((c+d)/2);$('ti').textContent=`${c}–${d} m`;$('tp').textContent=`${km(a)}–${km(b)} km/h`;
  $('fw').innerHTML=[0,5,10,15].map((t,q)=>`<div class="ba" style="top:${Y(t)}px;--q:${q}"><span>${t} m</span></div>`).join('')+`<div class="zo" style="top:${Y(c)}px;height:${(d-c)*12}px"></div><svg class="li" viewBox="0 0 100 292" preserveAspectRatio="none" aria-hidden="true"><path d="M84 44Q58 50 46 ${y-3}"/></svg>${BOOT}<div class="ru fix" style="left:46%;top:${y}px">${bild('w')}</div>`}
 for(const[id,g]of[['fi',x=>f=x],['ja',x=>j=+x],['te',x=>k=+x]])$(id).onclick=e=>{const b=e.target.closest('button');if(b){g(b.dataset.w);drin(id,b);neu()}};neu()}

// Gäste-Crew wie in der App (index.html, FGAST)
const CREW=[{kopf:5,haar:3,bart:1,mund:1,top:2,hand:4,haut:"#f0bd95",auge:"#6f93a8",haarc:"#96522a",hutc:"#3a3d45",jacke:"#17191d",weste:"#15181b",hose:"#2b586e"},{kopf:6,haar:3,bart:4,brille:3,top:3,zip:1,hand:5,haut:"#f0bd95",haarc:"#5a3a22",hutc:"#3a3d45",jacke:"#20242e",weste:"#15181b",hose:"#15181b"},{kopf:4,bart:3,brille:2,ohr:1,top:1,hand:3,haut:"#f0bd95",haarc:"#33241b",hutc:"#6b6845",jacke:"#1c2438",weste:"#15181b",hose:"#776d5b"}];
// Gastschlüssel: nur gesetzt, bis der Simulator geladen ist, sonst wäre die App danach auch Gast. Zwei Simulatoren können sich überschneiden, darum gezählt
const GAST={n:0,alt:null,an(){const k='greenape-gast';if(!this.n)this.alt=sessionStorage.getItem(k);sessionStorage.setItem(k,'1');this.n++;let w=true;return()=>{if(!w)return;w=false;if(!--this.n)this.alt===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,this.alt)}}};
// Kein Markenname am Motor
const marke=s=>s.crewG.parent.traverse(o=>{const t=o.material?.map,c=t?.image;if(c?.width===512&&c.height===160){c.getContext('2d').clearRect(0,0,512,118);t.needsUpdate=true}});
// Echter Simulator aus der App (/start/sim.html), lädt erst auf Klick (gut 3 MB). Läuft als Gast: liest und speichert nichts.
// Bedienfeld mit Ködernamen, GPS und Warnungen sind hier ausgeblendet. Ausser Sicht wird nicht gezeichnet
if($('sim3')){const B=$('sim3');let F=null,uhr,sicht=null;
 // Neutrale Beispielköder für die Ruten 1 bis 6 und T1 bis T5: Nase bei x = 1, Schwanz bei 0. Farben Rücken, Seite, Bauch, Streifen. Form wie koTeile() in der App sie übergibt
 const K3=[['f','#2f5d2a','#9fae3c','#f4efcf','#16240f'],['f','#23486b','#9fb6c4','#f6f7f3',''],['f','#8d2f12','#f08a1c','#ffe08a','#2a120a'],['f','#3a4f66','#c9d3da','#ffffff','#26333f'],['l','#f0c94a','#d99a2b'],['f','#2c62b8','#8fb4de','#eef3f7',''],['l','#d9dee3','#9aa7b2'],['l','#e7a35a','#b8642a'],['l','#f0c94a','#c8502a'],['l','#e8dfe6','#9fc9c4'],['l','#d9dee3','#3b73c4']],
  rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
 const teil=([art,a,b,c,s])=>{const p=[],n=[],col=[],ix=[],N=40,M=20,A=rgb(a),Q=rgb(b),C=c?rgb(c):Q,X=s?rgb(s):null,mix=(u,v,t)=>u.map((q,i)=>q+(v[i]-q)*Math.min(1,Math.max(0,t)));
  const dazu=(P,R,F)=>{const g=p.length/3;for(let i=0;i<P.length;i++){p.push(...P[i]);n.push(...R[i]);col.push(...F[i])}return g};
  for(let i=0;i<=N;i++){const x=i/N,P=[],R=[],F=[],h=art==='l'?.17*Math.pow(Math.sin(Math.PI*Math.min(1,.06+x*.9)),.7):.02+.15*Math.pow(Math.sin(Math.PI*Math.pow(.05+x*.94,1.35)),.8),d=art==='l'?.012:h*.55,by=art==='l'?.05*Math.sin(x*6.28):0;
   for(let j=0;j<=M;j++){const w=j/M*2*Math.PI,y=Math.cos(w),z=Math.sin(w);P.push([x,y*h+(art==='l'?0:.01),z*d+by]);R.push(art==='l'?[0,y*.2,Math.sign(z)||1]:[0,y*d/h,z]);
    let f=art==='l'?mix(Q,A,.5+y*.9):y>.25?mix(Q,A,(y-.25)*2.2):mix(Q,C,(.25-y)*1.5);if(X&&y>-.35&&x>.14&&x<.76&&Math.abs((x*9+y*.25)%1-.5)<.17)f=X;
    if(art==='f'&&Math.hypot((x-.9)/1,(y*h-.025))<.022)f=Math.hypot(x-.9,y*h-.025)<.013?[.02,.02,.02]:[1,.85,.3];F.push(f)}
   const g=dazu(P,R,F);if(i)for(let j=0;j<M;j++){const k=g+j,v=k-M-1;ix.push(v,k,v+1,k,k+1,v+1)}}
  if(art==='f')for(const[P,f]of[[[[.06,.01,0],[-.2,.17,0],[-.12,.01,0],[-.2,-.15,0]],A],[[[.62,.13,0],[.4,.25,0],[.36,.14,0]],A],[[[.56,-.12,0],[.42,-.23,0],[.38,-.12,0]],X||Q]]){const g=dazu(P,P.map(()=>[0,0,1]),P.map(()=>f));for(let i=2;i<P.length;i++)ix.push(g,g+i-1,g+i)}
  return{p,n,c:col,i:ix,u:[],bild:null,o:1}};
 const fertig=s=>{K3.forEach((k,i)=>s.koeder(i<6?i:i+2,[teil(k)],i<6?.16:.09));
  marke(s);
  const o=s.orb,hoch=()=>{const m=-.6*(s.depth(s.pos.e,s.pos.n)||25),c=o.object;if(c.position.y<m){c.position.y=m;c.lookAt(o.target)}};if(o){o.maxDistance=250;o.addEventListener('change',hoch)}}; // Kamera nie unter den Seegrund
 B.insertAdjacentHTML('beforeend','<button class="cta"></button><p role="status"></p><button class="zu3">×</button>');const[start,zu]=B.querySelectorAll('button'),p=B.querySelector('p');
 const text=()=>{start.textContent=t('s1');zu.setAttribute('aria-label',t('s4'));p.textContent=t(B.classList.contains('feh')?'s3':'s2');try{F?.contentDocument.querySelectorAll('#views [data-v]').forEach(b=>TXT[b.dataset.v]&&(b.textContent=t(b.dataset.v)));F?.contentDocument.querySelectorAll(".lb b").forEach(b=>{if(TXT.bw.includes(b.textContent))b.textContent=t("bw")})}catch(e){}};
 const aus=feh=>{clearTimeout(uhr);sicht?.disconnect();F?.remove();F=null;B.className=feh?'feh':'';text()};
 start.onclick=()=>{let zurueck;try{zurueck=GAST.an()}catch(e){return aus(true)}
  B.className='an';F=document.createElement('iframe');F.title='Simulator';F.allow="geolocation 'none'";F.src='/start/sim.html';
  F.onload=()=>{zurueck();const d=F?.contentDocument;if(!d?.getElementById('views'))return aus(true);const s=d.createElement('style');s.textContent='#panel,#modus,#top,#kw,#mh,#vb,#vz,[data-c]{display:none!important}html,body,main{height:100%!important;overflow:hidden}main{display:block!important}#stage{position:fixed!important;inset:0;height:100%!important;min-height:0!important}';d.head.append(s);
   try{fertig(F.contentWindow.__sim)}catch(e){console.warn('Simulator',e.message)}
   F.contentWindow.dispatchEvent(new Event("resize"));F.contentWindow.postMessage({app:"greenape",k:"crew",f:CREW},location.origin);text()};
  B.append(F);B.append(zu);text();uhr=setTimeout(()=>{zurueck();aus(true)},40000);
  sicht=new IntersectionObserver(([e])=>{if(B.classList.contains('da'))B.classList.toggle('weg',!e.isIntersecting)});sicht.observe(B);zu.focus({preventScroll:true});B.scrollIntoView({block:"center"})};
 addEventListener('message',e=>{if(F&&e.source===F.contentWindow&&e.data?.app==='greenape'&&e.data.k==='bereit'){clearTimeout(uhr);B.classList.add('da')}});
 zu.onclick=()=>{aus();start.focus({preventScroll:true})};text();beiSprache(text)}

// Startbild: echtes 3D aus der App (/start/sim.html, gut 3 MB), die Kamera fährt langsam ums Boot. So ist es auf jedem Bildschirm so scharf wie die App.
// Zuerst steht das Standbild da (bilder/titel-*.webp, mit startbild.ps1 aus genau dieser Ansicht gemacht), dann blendet das 3D ein.
// Geht 3D nicht oder ruckelt es stark, kommt der Film (bilder/titel-*.mp4, aufgenommen mit titelfahrt.ps1), in AV1 oder für ältere Geräte in H.264 (avc).
// Nichts davon bei Datensparmodus, langsamem Netz oder wenn das Gerät weniger Bewegung wünscht
if($('tb')){const H=matchMedia($('tb').previousElementSibling.media),netz=navigator.connection,held=document.querySelector('.held');let V=null,K=null,F=null,halt=false,da=true;
 const los=()=>{if(F)F.style.display=da?'':'none';if(V&&!halt&&da&&!document.hidden)V.play().catch(()=>{});else V?.pause()},
 knopf=()=>{K.setAttribute('aria-label',t(halt?'p2':'p1'));K.innerHTML=`<svg viewBox="0 0 18 18" aria-hidden="true"><path d="${halt?'M4 2l12 7-12 7z':'M3 2h4v14H3zM11 2h4v14h-4z'}"/></svg>`},
 film=async()=>{const hoch=H.matches,[w,h]=hoch?[1080,1920]:[2560,1440];let art="avc";try{const q=await navigator.mediaCapabilities.decodingInfo({type:"file",video:{contentType:"video/mp4; codecs=\"av01.0.12M.08\"",width:w,height:h,bitrate:5e6,framerate:30}});if(q.supported&&q.smooth)art="av1"}catch(e){}
  V?.remove();V=document.createElement('video');V.className='tb';V.muted=V.loop=V.playsInline=true;V.setAttribute('aria-hidden','true');V.addEventListener('playing',()=>{V.classList.add('an');K.hidden=false},{once:true});V.src=`/bilder/titel-${hoch?"hoch":"breit"}-${art}.mp4`;$('tb').parentNode.after(V);los()},
 // Kamera wie im Film. Der Blickwinkel muss bleiben (der ferne Hintergrund der App hat denselben fest). Auf sehr breiten Bildschirmen ist das 3D darum höher als das Startbild (index.html, iframe.tb), und die Kamera geht entsprechend weiter weg
 kamera=(s,R)=>{const o=s.orb,c=o.object;let w=2.45+Math.PI/16,zt=0,q=1;o.enabled=false;
  o.update=()=>{const n=performance.now(),d=zt?Math.min(.1,(n-zt)/1000):0;zt=n;if(!halt&&held.classList.contains('live'))w+=d*Math.PI/16;
   const h=c.aspect<1;q=h||!R.clientHeight?1:R.clientHeight/held.clientHeight;const r=(h?21:13.5)*q,y=h?3.5:1.1;
   o.target.set(-.2,y,0);c.position.set(-.2+Math.cos(w)*r,h?4.4:y+2*q,Math.sin(w)*r);c.lookAt(o.target)}},
 live=()=>{let weg,uhr;const ende=()=>{weg?.();clearTimeout(uhr);removeEventListener('message',bereit);document.removeEventListener('click',klick,true);removeEventListener('pagehide',fort)},
   zumFilm=()=>{ende();F?.remove();F=null;held.classList.remove('live');film()},
   // Geht jemand in die App, bevor das 3D geladen ist, darf die App nicht als Gast starten
   fort=()=>{ende();if(!held.classList.contains('live')){F?.remove();F=null}},klick=e=>{if(e.target.closest?.('a[href*="/start"]'))fort()},
   bereit=e=>{if(!F||e.source!==F.contentWindow||e.data?.app!=='greenape'||e.data.k!=='bereit')return;ende();held.classList.add('live');K.hidden=false;
    // Handys zeichnet die App mit höchstens 1,5 Bildpunkten, hier 2. Wird es dem Gerät zu viel, schaltet sie selber zurück
    const W=F.contentWindow,g=W.__sim.gl,z=Math.min(2,devicePixelRatio);if(!W.__stufe?.[0]&&g.getPixelRatio()<z){g.setPixelRatio(z);g.setSize(F.clientWidth,F.clientHeight,false)}
    setTimeout(()=>{if(F&&(F.contentWindow.__stufe?.[0]||0)>1)zumFilm()},9000)};
  try{const g=document.createElement('canvas').getContext('webgl2',{failIfMajorPerformanceCaveat:true});if(!g)return film();g.getExtension('WEBGL_lose_context')?.loseContext();weg=GAST.an()}catch(e){return film()}
  F=document.createElement('iframe');F.className='tb';F.tabIndex=-1;F.setAttribute('aria-hidden','true');F.allow="geolocation 'none'";F.src='/start/sim.html';
  F.onload=()=>{weg();try{const w=F.contentWindow,d=F.contentDocument,s=d.createElement('style');s.textContent='#stage>:not(canvas),#panel{display:none!important}html,body,main{height:100%!important;overflow:hidden}main{display:block!important}#stage{position:fixed!important;inset:0;height:100%!important;min-height:0!important}';d.head.append(s);
   if(!w.__sim.gl)throw 0;marke(w.__sim);kamera(w.__sim,F);w.postMessage({app:'greenape',k:'crew',f:CREW},location.origin);w.dispatchEvent(new Event('resize'))}catch(e){zumFilm()}};
  addEventListener('message',bereit);addEventListener('pagehide',fort);document.addEventListener('click',klick,true);uhr=setTimeout(zumFilm,30000);$('tb').parentNode.after(F)},

 start=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches||netz?.saveData||/2g|3g/.test(netz?.effectiveType))return;K=document.createElement('button');K.className='pau';K.hidden=true;K.onclick=()=>{halt=!halt;knopf();los()};knopf();held.append(K);beiSprache(knopf);live();H.addEventListener('change',()=>{if(V)film()});
  new IntersectionObserver(([e])=>{da=e.isIntersecting;los()}).observe(held);document.addEventListener('visibilitychange',los)};
 document.readyState==='complete'?start():addEventListener('load',()=>setTimeout(start,300))}
}
