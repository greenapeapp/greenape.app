// Verbindung zur Android-App (Projekt greenape-android). Im Browser passiert hier nichts.
// Die Android-App legt GreenapeNative in jede Seite. Damit kommt der Standort aus ihrem eigenen Dienst, der auch bei gesperrtem Handy läuft.
// Die Antworten der App kommen immer in der Hülle (index.html) an, Simulator und Karte holen sie dort ab.
(()=>{
 const N=window.GreenapeNative;window.NATIV=!!N;if(!N)return;
 let H=null;try{H=window.parent!==window&&parent.__hub||null}catch(e){}
 if(!H){
  const L=new Map(),E=new Map();let z=0;const lage=p=>({coords:{latitude:p.la,longitude:p.lo,accuracy:p.g,speed:p.v,heading:p.k,altitude:null,altitudeAccuracy:null},timestamp:p.t}),fehl=(f,c,t)=>{try{f?.({code:c,message:t,PERMISSION_DENIED:1,POSITION_UNAVAILABLE:2,TIMEOUT:3})}catch(e){console.warn('GPS',e)}},ruf=(f,p)=>{try{f(lage(p))}catch(e){console.warn('GPS',e)}};
  H=window.__hub={watch(ok,er){const i=++z;L.set(i,{ok,er});N.start('w'+i);return i},clear(i){if(L.delete(i))N.stop('w'+i)},einmal(ok,er){const i='e'+ ++z;E.set(i,{ok,er});N.einmal(i)}};
  window.__gps=p=>{for(const l of[...L.values()])ruf(l.ok,p)};
  window.__ort=(i,p)=>{const l=E.get(i);E.delete(i);if(l)p?ruf(l.ok,p):fehl(l.er,3,'Kein GPS')};
  window.__gpsNein=()=>{for(const l of[...L.values()])fehl(l.er,1,'Nicht erlaubt')};
  // Der Dienst hört auf, wenn man oben «Beenden» tippt oder das Boot 3 Stunden stillsteht. Öffnet man die App wieder, läuft er weiter
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)for(const i of L.keys())N.start('w'+i)});
  // Zurück-Taste: zuerst das offene Fenster schliessen, dann zum Dashboard, sonst geht die App in den Hintergrund
  window.__zurueck=()=>{const d=[...document.querySelectorAll('dialog[open]')].pop();if(d){if(d.dispatchEvent(new Event('cancel',{cancelable:true})))d.close();return true}if(document.getElementById('start')?.hidden&&document.getElementById('tipp')?.hidden){document.querySelector('nav [data-p=tipp]')?.click();return true}return false};
 }
 const eig=[];addEventListener('pagehide',()=>{for(const i of eig)H.clear(i)});
 Object.defineProperty(navigator,'geolocation',{configurable:true,value:{watchPosition(ok,er){const i=H.watch(ok,er);eig.push(i);return i},clearWatch(i){H.clear(i)},getCurrentPosition(ok,er){H.einmal(ok,er)}}});
 let w=0;const hier=Math.random().toString(36).slice(2);
 Object.defineProperty(navigator,'wakeLock',{configurable:true,value:{async request(){const i=hier+ ++w,l={released:false,onrelease:null,async release(){if(l.released)return;l.released=true;N.hell(i,false);l.onrelease?.()}};N.hell(i,true);return l}}});
 // Punkte, die der Dienst gespeichert hat, während die Seite nicht lief
 window.nativNach=t=>{try{return JSON.parse(N.nach(t))}catch(e){return[]}};
})();
