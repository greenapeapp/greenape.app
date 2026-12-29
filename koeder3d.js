// Nachgebaute Köder: Form, Muster und Farben nach dem echten Köder, von Hand gezeichnet. Bilder aus Shops nur als Vorlage, nie ins Projekt.
// KAT erkennt den Köder am Shop-Link (u) und füllt die Angaben aus. Ohne Link geht es über die Kennung des Köders (id). l.d3 («modell:farbe») legt das Modell fest
window.KOEDER3D=(()=>{
const KAT=[{u:/fischen\.ch\/.*A881006001/i,d3:'trn190:S-20',n:'Nays TRN 190 S-20',t:'glide',cm:19,g:56,f:'Hecht',c1:'#1f7a55',c2:'#efe6bd',m:1,kD:.9,kV:.083,w:0,i:'Barschmuster S-20. Zweiteilig, leicht auftreibend, Schaufel und Schwanz wechselbar. Die Lauftiefe gilt mit eingesetzter Schaufel.'},
 {u:/fischen\.ch\/.*A887654008|naysbaits\.com\/.*trn-130.*58037680243023/i,d3:'trn130:S-39',n:'Nays TRN 130 S-39',t:'glide',cm:13,g:19,f:'Barsch',c1:'#3d4a2b',c2:'#d9944f',m:1,kD:.65,kV:.08,w:0,i:'Barschdekor S-39. Lippe und Schwanz wechselbar. Mit dem Einsteckgewicht 0,9 g langsam sinkend. Angaben vom Hersteller.'},
 {id:'nmy67xeqy',d3:'spange:rosa',t:'loeffel'}];
// Farben von oben (0) nach unten (1), dazu Streifen und Flosse
const FARBE={'trn190:S-20':{v:[[0,'#06231d'],[.1,'#0f4a39'],[.2,'#1f7f58'],[.36,'#3aa670'],[.43,'#9dbb45'],[.49,'#f0c52c'],[.57,'#f4dc62'],[.64,'#f3efcf'],[.83,'#e6e2c2']],keel:'#f2602a',akz:'#f2602a',kamm:0x0a3529,innen:0x0b2a22,bar:'rgba(28,38,40,.86)',fin:'#f58a5e',ray:'rgba(214,84,38,.75)'},
 'trn130:S-39':{natur:1,v:[[0,'#15181a'],[.1,'#2a2f30'],[.22,'#454d47'],[.33,'#62733f'],[.44,'#8fae34'],[.56,'#b3cb3d'],[.67,'#b9c65c'],[.76,'#c9c99a']],keel:'#f4f1e8',akz:'#ee7a34',kamm:0x1a1e20,innen:0x15191a,fin:'#f6a27c',ray:'rgba(222,112,62,.7)'},
 'spange:rosa':1};
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
// weiche Linie durch Stützpunkte [x,y]
const kurve=P=>x=>{let i=0;while(i<P.length-2&&x>P[i+1][0])i++;const p=k=>P[clamp(k,0,P.length-1)],[a,b,c,d]=[p(i-1),p(i),p(i+1),p(i+2)],h=c[0]-b[0],t=clamp((x-b[0])/h,0,1),s=(q,r)=>r[0]===q[0]?0:(r[1]-q[1])/(r[0]-q[0]),m0=s(a,c)*h,m1=s(b,d)*h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*b[1]+(t3-2*t2+t)*m0+(3*t2-2*t3)*c[1]+(t3-t2)*m1};
/* ---------- Nays TRN 190, zweiteilig. Masse in Bildpunkten der Zeichnung, 930 = 190 mm ---------- */
const S=3/930,X=x=>1.5-(x-125)*S,Y=y=>(332-y)*S;
const oben=kurve([[125,303],[140,292],[180,274],[250,254],[330,240],[410,234],[500,238],[560,248],[607,262],[660,277],[722,293],[780,309],[842,330]]),unten=kurve([[125,311],[140,331],[170,354],[230,379],[300,403],[380,427],[450,438],[520,442],[580,438],[607,433],[660,424],[720,408],[780,394],[842,383]]),
 dick=kurve([[125,.022],[140,.05],[180,.105],[260,.165],[340,.2],[420,.213],[500,.205],[607,.168],[700,.118],[780,.076],[842,.045]]);
const bildC={};
function trnBild(THREE,art){if(bildC[art])return bildC[art];const F=FARBE[art],Z=2,x0=100,y0=220,W=1536,H=480,mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');return[c,x]},[c,x]=mk(),[d,b]=mk();
 // Grundfarben Spalte um Spalte, damit sie dem Umriss folgen
 for(let i=0;i<W;i++){const px=x0+i/Z,o=(oben(clamp(px,125,842))-y0)*Z,u=(unten(clamp(px,125,842))-y0)*Z,k=px<205?mix(.5,.93,clamp((px-128)/70,0,1)):px<390?.93-.08*clamp((px-300)/90,0,1):.85,g=x.createLinearGradient(0,o,0,u);
  for(const[t,f]of F.v)g.addColorStop(Math.min(t,k-.012),f);g.addColorStop(k,F.keel);g.addColorStop(1,F.keel);x.fillStyle=g;x.fillRect(i,0,1,H)}
 b.fillStyle='#808080';b.fillRect(0,0,W,H);
 const t=q=>{q.setTransform(Z,0,0,Z,-x0*Z,-y0*Z)};t(x);t(b);
 // Schuppen: feines Gitter auf Körper und Schwanzteil
 const gitter=(q,f,w)=>{q.save();q.beginPath();q.moveTo(352,262);q.quadraticCurveTo(398,300,376,350);q.lineTo(300,414);q.lineTo(842,414);q.lineTo(842,262);q.closePath();q.clip();q.strokeStyle=f;q.lineWidth=w;q.beginPath();for(let i=100;i<1100;i+=5){q.moveTo(i,225);q.lineTo(i-120,445);q.moveTo(i-120,225);q.lineTo(i,445)}q.stroke();q.restore()};gitter(x,'rgba(10,50,30,.13)',.8);gitter(b,'#5e5e5e',1.3);
 // Streifen: oben breit, gegen unten ausgefranst
 let z=7;const zf=()=>(z=(z*16807)%2147483647)/2147483647;if(F.natur)natur(x,b,zf);else for(const[bx,a,e,w]of[[411,258,368,12],[476,257,374,13],[534,266,370,11],[586,274,370,10],[654,291,365,9],[701,304,360,8],[745,316,357,7],[786,328,356,5]]){const L=[],R=[];for(let i=0;i<=12;i++){const s=i/12,y=mix(a,e,s),h=w*(1-.55*s*s)*(.86+.28*zf()),v=-3*s+2.5*Math.sin(s*7+bx);L.push([bx+v-h,y]);R.unshift([bx+v+h,y])}x.fillStyle=F.bar;x.beginPath();[...L,...R].forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.closePath();x.fill()}
 const kopf=()=>{// Kopf: Wange mit Körnung, Kiemendeckel, Maul
 const wange=q=>{q.beginPath();q.moveTo(268,268);q.quadraticCurveTo(318,250,345,268);q.quadraticCurveTo(372,300,340,340);q.quadraticCurveTo(300,368,215,350);q.quadraticCurveTo(262,330,284,302);q.closePath()};
 x.save();wange(x);x.clip();const wg=x.createLinearGradient(0,255,0,365);wg.addColorStop(0,'#1f7650');wg.addColorStop(.45,'#93a83a');wg.addColorStop(.7,'#e8c23a');wg.addColorStop(1,'#efe3a0');x.fillStyle=wg;x.fillRect(200,240,200,140);for(let i=0;i<1500;i++){const p=205+zf()*165,q=250+zf()*115,r=.7+zf()*.9;x.fillStyle=i%2?'rgba(255,250,190,.35)':'rgba(20,50,30,.32)';x.beginPath();x.arc(p,q,r,0,7);x.fill()}x.restore();
 b.save();wange(b);b.clip();b.fillStyle='#8c8c8c';b.fillRect(200,240,200,140);for(let i=0;i<900;i++){b.fillStyle=i%2?'#c4c4c4':'#5a5a5a';b.beginPath();b.arc(205+zf()*165,250+zf()*115,1.3,0,7);b.fill()}b.restore();
 const linie=(q,f,w,v=0)=>{q.strokeStyle=f;q.lineWidth=w;q.lineCap='round';q.beginPath();q.moveTo(338+v,253);q.quadraticCurveTo(352+v,268,386+v,298);q.quadraticCurveTo(392+v,318,366+v,346);q.quadraticCurveTo(332+v,388+v*.5,282,386+v);q.quadraticCurveTo(230,380+v,176,346+v);q.stroke()};
 linie(x,'rgba(20,45,30,.55)',4,3);linie(x,'rgba(255,250,215,.85)',3);linie(b,'#303030',5,4);linie(b,'#f0f0f0',5)};F.natur?kopfNatur(x,b,zf):kopf();
 for(const[q,f,w]of[[x,'rgba(15,30,24,.8)',2.2],[b,'#202020',3]]){q.strokeStyle=f;q.lineWidth=w;q.beginPath();q.moveTo(127,311);q.quadraticCurveTo(150,330,188,336);q.stroke()}
 // Augenhöhle
 for(const[q,f,g]of[[x,'rgba(245,240,205,.95)','rgba(18,30,28,.9)'],[b,'#e8e8e8','#404040']]){q.fillStyle=f;q.beginPath();q.ellipse(219,298,47,23,-.05,0,7);q.fill();q.fillStyle=g;q.beginPath();q.ellipse(219,298,42,18.5,-.05,0,7);q.fill()}
 // Dunkler Rücken über allem, wie lackiert
 const ru=F.natur?'14,16,18':'3,22,18';
 for(let i=0;i<W;i++){const px=x0+i/Z;if(px<125||px>842)continue;const o=oben(px),g=x.createLinearGradient(0,o,0,o+20);g.addColorStop(0,`rgba(${ru},.95)`);g.addColorStop(.5,`rgba(${ru},.65)`);g.addColorStop(1,`rgba(${ru},0)`);x.fillStyle=g;x.fillRect(px,o-4,.6,24)}
 const T=k=>{const e=new THREE.CanvasTexture(k);e.anisotropy=8;return e},map=T(c),bump=T(d);map.encoding=THREE.sRGBEncoding;
 // Flosse
 const fc=document.createElement('canvas');fc.width=512;fc.height=320;const f=fc.getContext('2d');f.fillStyle=F.fin;f.fillRect(0,0,512,320);f.strokeStyle=F.ray;f.lineWidth=2.4;for(let i=0;i<=22;i++){const e=mix(-60,380,i/22);f.beginPath();f.moveTo(-10,mix(125,200,i/22));f.quadraticCurveTo(180,mix(100,215,i/22),520,e);f.stroke()}const fin=T(fc);fin.encoding=THREE.sRGBEncoding;
 return bildC[art]={map,bump,fin}}
// Natürliches Barschkleid (S-39): einzelne Schuppen, weiche Streifen, Brustflosse, orange Flecken am Bauch
function natur(x,b,zf){const ks=q=>{q.beginPath();q.moveTo(352,250);q.quadraticCurveTo(396,300,372,350);q.lineTo(330,392);q.lineTo(420,420);q.lineTo(560,420);q.lineTo(842,384);q.lineTo(842,240);q.closePath();q.clip()};
 for(const[bx,a,e,w]of[[425,258,392,15],[502,260,398,17],[570,268,408,15],[640,282,412,14],[706,300,394,12],[748,312,390,9],[790,320,386,8],[822,328,384,6]])for(const[f,k]of[[1.5,.1],[1.2,.16],[.9,.2],[.6,.24]]){x.fillStyle=`rgba(22,30,28,${k})`;x.beginPath();x.moveTo(bx-w*f,a);x.quadraticCurveTo(bx-w*f*.8-4,(a+e)/2,bx-w*f*.35-3,e);x.lineTo(bx+w*f*.35-3,e);x.quadraticCurveTo(bx+w*f*.8-1,(a+e)/2,bx+w*f,a);x.closePath();x.fill()}
 x.save();ks(x);b.save();ks(b);for(let r=0,y=250;y<425;y+=5.2,r++)for(let i=350+(r%2)*4.5;i<846;i+=9){const o=oben(Math.min(842,i)),u=unten(Math.min(842,i)),t=(y-o)/(u-o);if(t<.06||t>.83)continue;const g=.5+.5*zf();x.strokeStyle=`rgba(18,26,20,${.5-.18*t})`;x.lineWidth=1.05;x.beginPath();x.arc(i,y,4.6,-1.25,1.25);x.stroke();x.fillStyle=`rgba(238,248,170,${(t<.3?.09:.26)*g})`;x.beginPath();x.ellipse(i+.6,y,2.7,1.9,0,0,7);x.fill();b.fillStyle='#a4a4a4';b.beginPath();b.ellipse(i,y,4.2,2.8,0,0,7);b.fill();b.strokeStyle='#4a4a4a';b.lineWidth=1.3;b.beginPath();b.arc(i,y,4.7,-1.25,1.25);b.stroke()}x.restore();b.restore();
 // Seitenlinie
 x.strokeStyle='rgba(20,28,26,.45)';x.lineWidth=1.4;x.beginPath();x.moveTo(396,312);x.quadraticCurveTo(620,318,840,352);x.stroke();
 for(const[p,q,r]of[[412,424,62],[676,410,56]]){const g=x.createRadialGradient(p,q,2,p,q,r);g.addColorStop(0,'rgba(238,110,40,.95)');g.addColorStop(.55,'rgba(240,130,60,.6)');g.addColorStop(1,'rgba(240,140,70,0)');x.save();x.translate(0,q*.62);x.scale(1,.38);x.fillStyle=g;x.fillRect(p-r,q-r,2*r,2*r);x.restore()}
 const fl=q=>{q.beginPath();q.moveTo(358,372);q.quadraticCurveTo(388,356,448,361);q.quadraticCurveTo(468,366,464,382);q.quadraticCurveTo(456,402,430,405);q.quadraticCurveTo(384,408,362,396);q.closePath()};
 x.save();fl(x);const g=x.createLinearGradient(358,0,466,0);g.addColorStop(0,'#8a4a1c');g.addColorStop(.35,'#cf7a2c');g.addColorStop(1,'#e6964a');x.fillStyle=g;x.fill();x.clip();x.strokeStyle='rgba(96,44,14,.6)';x.lineWidth=1.3;for(let i=0;i<=11;i++){x.beginPath();x.moveTo(356,mix(376,392,i/11));x.lineTo(470,mix(356,412,i/11));x.stroke()}x.restore();fl(x);x.strokeStyle='rgba(60,30,14,.75)';x.lineWidth=1.8;x.stroke();fl(b);b.fillStyle='#c8c8c8';b.fill();b.strokeStyle='#383838';b.lineWidth=3;b.stroke()}
function kopfNatur(x,b,zf){const kopf=q=>{q.beginPath();q.moveTo(120,300);q.lineTo(180,262);q.lineTo(338,236);q.quadraticCurveTo(394,298,376,334);q.quadraticCurveTo(338,392,284,388);q.quadraticCurveTo(230,380,176,346);q.closePath()};
 x.save();kopf(x);x.clip();let g=x.createLinearGradient(0,250,0,390);for(const[t,f]of[[0,'#1e2223'],[.22,'#3d4540'],[.42,'#737d45'],[.6,'#c0a83c'],[.78,'#d69a5e'],[1,'#c9b9a0']])g.addColorStop(t,f);x.fillStyle=g;x.fillRect(110,230,290,170);
 g=x.createLinearGradient(120,0,255,0);g.addColorStop(0,'rgba(120,130,122,.95)');g.addColorStop(1,'rgba(120,130,122,0)');x.fillStyle=g;x.fillRect(110,285,150,80);for(let i=0;i<2300;i++){const p=200+zf()*180,q=245+zf()*135;x.fillStyle=i%3?'rgba(24,26,22,.28)':'rgba(250,240,190,.3)';x.beginPath();x.arc(p,q,.6+zf()*1.1,0,7);x.fill()}
 // Knochenplatten
 for(const P of[[[262,268],[316,282],[352,292]],[[286,304],[318,330],[300,358]],[[214,350],[262,346],[322,326]],[[318,256],[336,286],[326,322]]]){x.strokeStyle='rgba(24,24,18,.7)';x.lineWidth=2.4;x.beginPath();x.moveTo(...P[0]);x.quadraticCurveTo(...P[1],...P[2]);x.stroke()}x.restore();
 b.save();kopf(b);b.clip();for(let i=0;i<900;i++){b.fillStyle=i%2?'#b8b8b8':'#5c5c5c';b.beginPath();b.arc(200+zf()*180,245+zf()*135,1.4,0,7);b.fill()}b.restore();
 // Kiemendeckel mit blauem Rand
 const L=(q,f,w,v)=>{q.strokeStyle=f;q.lineWidth=w;q.lineCap='round';q.beginPath();q.moveTo(340+v,246);q.quadraticCurveTo(356+v,270,384+v,296);q.quadraticCurveTo(388+v,322,364+v,346);q.quadraticCurveTo(330+v,386+v*.5,284,385+v);q.quadraticCurveTo(236,378+v,190,352+v);q.stroke()};
 L(x,'rgba(14,20,24,.85)',5,4);L(x,'#2f5f80',8,-2);L(x,'#7fb4d0',3.4,-4);L(x,'rgba(225,240,245,.6)',1.2,-5);L(b,'#2c2c2c',5,4);L(b,'#e6e6e6',7,-2)}
function trn(THREE,h,art){const g=new THREE.Group(),B=trnBild(THREE,art),F=FARBE[art],haut=new THREE.MeshPhysicalMaterial({color:0xffffff,map:B.map,emissive:0xffffff,emissiveMap:B.map,emissiveIntensity:.22,bumpMap:B.bump,bumpScale:.012,metalness:.32,roughness:.3,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.15}),dunkel=h.MT(F.innen,{roughness:.5}),orange=h.MT(F.akz);if(F.natur){haut.metalness=.12;haut.roughness=.36;haut.bumpScale=.02}g.userData.seg=[];
 // Körperstück von a bis b. ox = Drehpunkt
 const stueck=(a,b,ox)=>{const N=72,R=40,P=[],U=[],I=[];for(let i=0;i<=N;i++){const x=mix(a,b,i/N),o=oben(x),u=unten(x),m=(o+u)/2,hh=(u-o)/2,rand=Math.min(1,.86+.14*Math.min(i,N-i)/3),w=dick(x)*(a>125||b<842?rand:1);for(let j=0;j<=R;j++){const t=j/R*Math.PI*2,s=Math.sin(t),q=Math.cos(t),y=m-s*hh;P.push(X(x)-ox,Y(y),Math.sign(q)*Math.pow(Math.abs(q),.82)*w);U.push((x-100)/768,1-(clamp(y,o+1,u-1)-220)/240)}}
  for(let i=0;i<N;i++)for(let j=0;j<R;j++){const p=i*(R+1)+j,q=p+R+1;I.push(p,p+1,q,q,p+1,q+1)}const e=new THREE.BufferGeometry();e.setAttribute('position',new THREE.Float32BufferAttribute(P,3));e.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));e.setIndex(I);e.computeVertexNormals();
  // Naht oben: erste und letzte Spalte gleich ausrichten
  const n=e.attributes.normal;for(let i=0;i<=N;i++){const p=i*(R+1),q=p+R,v=[0,1,2].map(k=>n.array[p*3+k]+n.array[q*3+k]),l=Math.hypot(...v)||1;for(const r of[p,q])n.setXYZ(r,v[0]/l,v[1]/l,v[2]/l)}
  const G=new THREE.Group();G.add(new THREE.Mesh(e,haut));for(const x of[a,b]){const o=oben(x),u=unten(x),k=new THREE.Mesh(new THREE.CircleGeometry(1,28),dunkel);k.material.side=2;k.scale.set(dick(x)*.86,(u-o)/2*S*.99,1);k.rotation.y=Math.PI/2;k.position.set(X(x)-ox,Y((o+u)/2),0);G.add(k)}return G};
 const vorn=stueck(125,603,0);g.add(vorn);
 // Augen
 for(const s of[1,-1]){const a=new THREE.Mesh(new THREE.SphereGeometry(1,28,18),h.MT(0x0a0c0d,{roughness:.06,clearcoat:1,metalness:.2}));a.scale.set(.118,.05,.03);a.position.set(X(219),Y(298),s*(dick(219)*.9+.004));a.rotation.y=-s*.24;a.rotation.z=.05;g.add(a)}
 // Öse, Hakenösen, Drillinge
 const stahl=()=>new THREE.MeshStandardMaterial({color:0x4b5254,metalness:1,roughness:.28}),haken=(x,y,k,o)=>{const G=new THREE.Group();G.position.set(X(x)-o,Y(y),0);const r=new THREE.Mesh(new THREE.TorusGeometry(.035,.016,10,22),orange);G.add(r);const q=new THREE.Mesh(new THREE.TorusGeometry(.036,.009,8,22),stahl());q.rotation.y=Math.PI/2;q.position.y=-.052;G.add(q);const t=h.treble(k);t.traverse(m=>{if(m.isMesh)m.material=stahl()});t.position.y=-.1;t.rotation.z=-.22;G.add(t);return G};
 const oe=new THREE.Mesh(new THREE.TorusGeometry(.04,.011,8,22),stahl());oe.scale.x=1.25;oe.position.set(X(112),Y(305),0);g.add(oe);g.add(haken(398,438,.95,0));
 // Zwei Wirbel im Gelenk
 const ge=X(609);for(const y of[318,378]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.1,12),stahl());w.rotation.z=Math.PI/2;w.position.set(ge,Y(y),0);g.add(w)}
 const hi=new THREE.Group();hi.position.x=ge;g.add(hi);hi.add(stueck(615,842,ge));hi.add(haken(705,414,.85,ge));g.userData.seg.push(hi);
 // Rückenkamm auf dem hinteren Teil
 {const p=[[616,270],[628,262],[660,265],[694,272],[712,283],[724,297],[680,290],[640,280],[616,276]].map(([a,b])=>new THREE.Vector2(X(a)-ge,Y(b))),e=new THREE.ExtrudeGeometry(new THREE.Shape(p),{depth:.07,bevelEnabled:true,bevelSize:.012,bevelThickness:.03,bevelSegments:3});e.translate(0,0,-.035);hi.add(new THREE.Mesh(e,h.MT(F.kamm)))}
 // Schwanzflosse mit Strahlen, leicht durchscheinend
 const sw=new THREE.Group();sw.position.set(X(842)-ge,0,0);hi.add(sw);g.userData.seg.push(sw);const kl=new THREE.Mesh(new THREE.BoxGeometry(.05,.17,.085),orange);kl.position.set(-.022,Y(357),0);sw.add(kl);
 {const o=X(842),q=(a,b)=>[X(a)-o,Y(b)],s=new THREE.Shape;s.moveTo(...q(854,332));s.quadraticCurveTo(...q(930,306),...q(1055,316));s.quadraticCurveTo(...q(975,338),...q(942,366));s.quadraticCurveTo(...q(966,402),...q(1010,433));s.quadraticCurveTo(...q(905,428),...q(854,383));s.closePath();const e=new THREE.ShapeGeometry(s,20),p=e.attributes.position,u=e.attributes.uv;for(let i=0;i<p.count;i++){const px=125+(1.5-(p.getX(i)+o))/S,py=332-p.getY(i)/S;u.setXY(i,(px-854)/201,1-(py-306)/127)}
  sw.add(new THREE.Mesh(e,new THREE.MeshPhysicalMaterial({color:0xffffff,map:B.fin,side:2,transparent:true,opacity:.86,roughness:.35,clearcoat:.6})))}
 return g}
/* ---------- Perlmuttspange nach einem Foto der Crew. Zwei geschliffene Flächen mit einer Kante, Nieten, Einzelhaken ---------- */
let perl=null;
function perlmutt(THREE){if(perl)return perl;const W=1024,H=384,mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return[c,c.getContext('2d')]},[c,x]=mk();let z=11;const zf=()=>(z=(z*16807)%2147483647)/2147483647;
 let g=x.createLinearGradient(0,0,W,0);for(const[t,f]of[[0,'#c9a58e'],[.1,'#cda18b'],[.17,'#c7a996'],[.24,'#c08e7c'],[.36,'#c78f7e'],[.5,'#c0897a'],[.62,'#c7988a'],[.69,'#a87d7d'],[.72,'#d9c3b7'],[.8,'#d2b3a0'],[.88,'#c2a08a'],[1,'#c9a88f']])g.addColorStop(t,f);x.fillStyle=g;x.fillRect(0,0,W,H);
 // Wolken und Schlieren, wie gewachsen
 for(let i=0;i<90;i++){const p=zf()*W,q=zf()*H,r=30+zf()*110,k=x.createRadialGradient(p,q,0,p,q,r),f=['255,236,222','176,120,112','214,190,205','190,205,196'][i%4];k.addColorStop(0,`rgba(${f},.16)`);k.addColorStop(1,`rgba(${f},0)`);x.fillStyle=k;x.save();x.translate(p,q);x.rotate(-.25);x.scale(1.5,.6);x.translate(-p,-q);x.fillRect(p-r,q-r,2*r,2*r);x.restore()}
 // Wachstumslinien gegen den Kopf
 x.lineCap='round';for(let i=0;i<15;i++){const u=700+i*21;x.strokeStyle=i%3?'rgba(255,240,228,.22)':'rgba(140,96,86,.24)';x.lineWidth=2+zf()*5;x.beginPath();x.moveTo(u-22,0);x.bezierCurveTo(u+34,H*.3,u+30,H*.6,u-8,H);x.stroke()}
 x.strokeStyle='rgba(255,252,244,.75)';x.lineWidth=2;x.beginPath();x.moveTo(724,150);x.quadraticCurveTo(790,92,892,78);x.stroke();
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return perl=t}
function spange(THREE,h){const g=new THREE.Group();g.userData.seg=[];const s=.00262,X=x=>(x-612)*s,Y=y=>(186-y)*s,
 ob=kurve([[385,163],[392,138],[412,117],[460,99],[550,78],[650,64],[750,57],[850,57],[950,65],[1050,78],[1120,92],[1160,110],[1176,128],[1182,150]]),un=kurve([[385,163],[392,188],[412,212],[460,240],[550,276],[640,302],[720,313],[800,310],[900,293],[1000,262],[1100,222],[1155,196],[1174,178],[1182,150]]),ka=kurve([[385,163],[400,200],[450,213],[600,223],[700,225],[850,221],[1000,210],[1130,196],[1170,176],[1182,150]]);
 // hinten = Rückseite: flacher, gleiche Schale. bieg = leichte Wölbung der Länge nach
 const N=90,M=9,bieg=x=>-.07*Math.sin((x-385)/797*Math.PI),dach=x=>.085*Math.pow(Math.sin(Math.PI*clamp((x-385)/797,.001,.999)),.55),P=[],U=[],I=[];
 const flaeche=(von,bis,z)=>{const k0=P.length/3;for(let i=0;i<=N;i++){const x=385+797*(.5-.5*Math.cos(i/N*Math.PI));for(let j=0;j<=M;j++){const t=j/M,y=mix(von(x),bis(x),t);P.push(X(x),Y(y),z(x,t)+bieg(x));U.push((x-385)/797,1-(y-57)/257)}}for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=k0+i*(M+1)+j,b=a+M+1;I.push(a,a+1,b,b,a+1,b+1)}};
 const rand=.012;flaeche(ob,ka,(x,t)=>rand+(dach(x)-rand)*Math.sin(t*Math.PI/2*.98)*.98);flaeche(ka,un,(x,t)=>rand+(dach(x)-rand)*(1-t));flaeche(ob,un,(x,t)=>-rand-.02*Math.sin(t*Math.PI));flaeche(ob,ob,(x,t)=>mix(-rand,rand,t));flaeche(un,un,(x,t)=>mix(-rand,rand,t));
 const e=new THREE.BufferGeometry();e.setAttribute('position',new THREE.Float32BufferAttribute(P,3));e.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));e.setIndex(I);e.computeVertexNormals();const bild=perlmutt(THREE);
 // Rückseite: Richtung der Flächen stimmt durch side:2, Perlmuttglanz über Iridescence
 g.add(new THREE.Mesh(e,new THREE.MeshPhysicalMaterial({color:0xffffff,map:bild,emissive:0xffffff,emissiveMap:bild,emissiveIntensity:.12,side:2,metalness:.12,roughness:.2,clearcoat:1,clearcoatRoughness:.04,iridescence:.75,iridescenceIOR:1.45,iridescenceThicknessRange:[180,420],envMapIntensity:1.25})));
 const st=(f=0x9aa2a4)=>new THREE.MeshStandardMaterial({color:f,metalness:1,roughness:.24}),draht=(L,r,f,o=[0,0])=>new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L.map(([x,y,z=0])=>new THREE.Vector3(X(x)-o[0],Y(y)-o[1],z))),60,r,8),st(f));
 for(const x of[412,1157]){const y=x<600?157:145,zz=bieg(x);for(const q of[1,-1]){const r=new THREE.Mesh(new THREE.TorusGeometry(.036,.011,10,24),st(0xb4b8b4));r.position.set(X(x),Y(y),zz+q*.03);g.add(r)}const l=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.075,18),new THREE.MeshStandardMaterial({color:0x101212,roughness:.7}));l.rotation.x=Math.PI/2;l.position.set(X(x),Y(y),zz);g.add(l)}
 // Haken an der Drahtschlaufe, schwingt mit
 const hk=new THREE.Group(),o=[X(412),Y(157)];hk.position.set(o[0],o[1],bieg(412));g.add(hk);g.userData.seg.push(hk);const D=(L,r,f)=>hk.add(draht(L,r,f,o));
 D([[412,157,.045],[380,138,.05],[330,126,.02],[292,130,0],[330,150,-.02],[380,164,-.05],[412,157,-.045]],.0085,0x4a4d4e);for(const x of[344,352,360])D([[x,126,.03],[x+4,142,.045],[x,158,.02],[x-3,142,-.035],[x,126,.03]],.006,0x3c3f40);
 const r=new THREE.Mesh(new THREE.TorusGeometry(.024,.01,8,20),st(0x2c3031));r.position.set(X(288)-o[0],Y(131)-o[1],0);r.rotation.y=.5;hk.add(r);D([[280,131],[230,132],[160,133],[100,136],[58,150],[32,182],[30,218],[46,246],[76,262],[108,262],[134,254]],.0165,0x2c3031);D([[134,254],[126,250],[114,252]],.007,0x2c3031);{const p=new THREE.Mesh(new THREE.ConeGeometry(.0165,.06,10),st(0x2c3031));p.position.set(X(144)-o[0],Y(250.5)-o[1],0);p.rotation.z=-Math.PI/2+.33;hk.add(p)}
 // Wirbel mit Karabiner vorne
 g.add(draht([[1157,145,-.04+bieg(1157)],[1172,132,-.03],[1192,134,0],[1186,150,.03],[1157,145,.04+bieg(1157)]],.0075,0xaab0b0));{const k=new THREE.Mesh(new THREE.CylinderGeometry(.017,.022,.055,14),st());k.rotation.z=Math.PI/2;k.position.set(X(1205),Y(140),0);g.add(k)}g.add(draht([[1214,140],[1226,129],[1246,128],[1256,139],[1246,150],[1226,151],[1214,140]],.0075,0xaab0b0));
 return g}
const BAU={trn190:trn,trn130:trn,spange};
// Welches Modell gehört zum Köder? Fest eingetragen, sonst über Link oder Kennung, nur solange der Typ passt
const von=l=>{const d=l.d3&&FARBE[l.d3]?l.d3:KAT.find(k=>k.t===l.t&&(k.u?k.u.test(l.u||''):k.id===l.id))?.d3;return d&&BAU[d.split(':')[0]]?d:null};
return{von,kennt:l=>!!von(l),finde:u=>KAT.find(k=>k.u?.test(u))||null,bau:(THREE,h,l)=>{const d=von(l);return BAU[d.split(':')[0]](THREE,h,d)}}})();
