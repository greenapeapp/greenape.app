// Eigene Tiefen: liest Aufnahmen vom Echolot (Humminbird, ACDATA/*.acu) und verbessert damit das Tiefenraster aus tiefen.js.
// Hier steht nur das Rechnen. Die Messungen selber stehen in seetiefen.js, neuere der Crew kommen nach der Anmeldung.
window.MESSUNG=(()=>{
const[E0,N0,W,H]=window.SEE.mess,F=10; // Felder zu 10 m, gleicher Nullpunkt wie das Raster
const SCHWINGER=.2; // Das Echolot misst ab dem Geber unter Wasser. Aus dem Vergleich mit der Vermessung im Zürichsee (Annahme)
const lv95=(la,lo)=>{const p=(la*3600-169028.66)/1e4,l=(lo*3600-26782.5)/1e4;return[2600072.37+211455.93*l-10938.51*l*p-.36*l*p*p-44.54*l**3,1200147.07+308807.95*p+3745.25*l*l+76.63*p*p-194.56*l*l*p+119.79*p**3]};
const mitte=A=>{A.sort((a,b)=>a-b);return A[A.length>>1]};
// Datei: Kopf 64 Byte (Version, Startzeit), danach 32 Byte pro Punkt: Breite, Länge (WGS84), Tiefe in m. M: Feld → [Tiefe in dm, Tag], der neuste Tag gilt. Gibt die Zahl der Punkte zurück, -1 = unbekanntes Format
function les(buf,M){const v=new DataView(buf),n=buf.byteLength;if(!n)return 0;if(n<64||n%32||v.getUint32(0,true)!==11)return-1;const t=v.getUint32(4,true),tag=Math.floor(t/86400),Z=new Map;let p=0;if(tag<10000||t>Date.now()/1000+1728e2)return-1;
 for(let o=64;o<n;o+=32){const la=v.getFloat64(o,true),lo=v.getFloat64(o+8,true),z=v.getFloat32(o+16,true);if(!(la>45&&la<48&&lo>5&&lo<11&&z>.3&&z<Math.max(150,window.SEE.tmax+10)))continue;const[e,m]=lv95(la,lo),i=Math.floor((e-E0)/F),j=Math.floor((m-N0)/F);if(i<0||j<0||i>=W||j>=H)continue;const k=j*W+i,a=Z.get(k);a?a.push(z):Z.set(k,[z]);p++}
 for(const[k,a]of Z){const alt=M.get(k);if(!alt||tag>=alt[1])M.set(k,[Math.round(mitte(a)*10),tag])}return p}
// Verpacken: Feldnummer als Abstand zum letzten, Tiefe, Tag als Unterschied zum letzten
function pack(M){const o=[],z=n=>{while(n>127){o.push(n&127|128);n=Math.floor(n/128)}o.push(n)};let k0=0,t0=0;for(const k of[...M.keys()].sort((a,b)=>a-b)){const[d,t]=M.get(k),u=t-t0;z(k-k0);z(d);z(u<0?-2*u-1:2*u);k0=k;t0=t}return Uint8Array.from(o)}
function auf(b){const M=new Map;let p=0,k=0,t=0;const z=()=>{let v=0,f=1,x;do{x=b[p++];if(x===undefined)throw Error('Messung unvollständig');v+=(x&127)*f;f*=128}while(x&128);return v};while(p<b.length){k+=z();const d=z(),u=z();t+=u%2?-(u+1)/2:u/2;M.set(k,[d,t])}return M}
// Verbessert das Raster gd (0,2 m pro Schritt, 25 m Abstand): Unterschied zur Karte zuerst breit (60 m), dann fein (20 m) verteilt, aussen läuft er aus. Ufer bleiben.
// m: 1 = hier oder gleich daneben selber gemessen
// Mehrere Pakete: das spätere gilt
function korr(TF,gd,...B){const w=TF.nx,h=TF.ny,c=TF.c,M=new Map(B.flatMap(b=>[...auf(b)])),m=new Uint8Array(w*h),neu=gd.slice(),A=[],R=new Map;
 for(const[k,[d]]of M){const x=((k%W)*F+F/2)/c,y=(Math.floor(k/W)*F+F/2)/c,i=x|0,j=y|0;if(i>=w-1||j>=h-1)continue;const q=j*w+i,a=gd[q],e=gd[q+1],g=gd[q+w],l=gd[q+w+1];if(!a||!e||!g||!l)continue;const f=x-i,s=y-j,r=d/10+SCHWINGER-((a*(1-f)+e*f)*(1-s)+(g*(1-f)+l*f)*s)/5;R.set(k,r)}
 for(const[k,r]of R){const N=[];for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const q=R.get(k+j*W+i);if(q!==undefined&&(i||j))N.push(q)}if(N.length>=4&&Math.abs(r-mitte(N))>3||Math.abs(r)>20||Math.abs(r)>5&&N.filter(x=>Math.abs(x-r)<3).length<4)continue;A.push({x:((k%W)*F+F/2)/c,y:(Math.floor(k/W)*F+F/2)/c,r})} // Ausreisser: passt nicht zu den Nachbarn. Weicht es über 5 m ab, müssen vier Nachbarn dasselbe sagen (falsche Echos im Obersee zeigten über 65 m)
 const lauf=(s,la)=>{const S=new Float32Array(w*h),Y=new Float32Array(w*h),r=2.5*s/c,q=c*c/s/s;for(const o of A)for(let j=Math.max(0,Math.ceil(o.y-r));j<=Math.min(h-1,o.y+r);j++)for(let i=Math.max(0,Math.ceil(o.x-r));i<=Math.min(w-1,o.x+r);i++){const e=((i-o.x)**2+(j-o.y)**2)*q;if(e>6)continue;const u=Math.exp(-e),k=j*w+i;S[k]+=u;Y[k]+=u*o.r}for(let k=0;k<S.length;k++)if(S[k])Y[k]/=S[k]+la;return[Y,S]};
 const[G]=lauf(60,.05);for(const o of A){const i=o.x|0,j=o.y|0,f=o.x-i,g=o.y-j,k=j*w+i;o.r-=(G[k]*(1-f)+G[k+1]*f)*(1-g)+(G[k+w]*(1-f)+G[k+w+1]*f)*g}const[K,S]=lauf(20,.1);
 for(let k=0;k<neu.length;k++)if(gd[k]&&(G[k]||K[k])){neu[k]=Math.max(1,Math.round(gd[k]+(G[k]+K[k])*5));if(S[k]>.2)m[k]=1}return{gd:neu,m}}
return{les,pack,auf,korr}})();
