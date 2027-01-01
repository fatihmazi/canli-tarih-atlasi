// İlk Çağ filmleri: her olay kendi modelleriyle, bölüm bölüm çekilir. Ortak kurucu: FILMKUR
const FILMKUR=(ad,o)=>{const{sm,lerp,rnd}=Maket;let par=null;
// par: sahnenin parşömeni varsa verilen saniyeye taşınır
if(o.par!=null){const q=[...SAHNE_,...SAHNE].find(s=>s.par&&s.olay.replace(/’/g,"'").startsWith(ad.replace(/’/g,"'")));if(q){const p=q.par,k=o.par-p.t0;par={...p,t0:p.t0+k,bas:p.bas+k,ma:p.ma.map(m=>[m[0]+k,m[1]]),mh:p.mh+k,kap:p.kap+k}}else console.warn('parşömen yok',ad)}
const d=CENK.cenk(ad,{sakin:1,muzik:'huzun',R:17,yavas:[-9,-8],...o,efekt(s,S,a){
 const ekle=(tip,L,olcek,don)=>{const m=Maket.kume(tip,L.length);s.ic.add(m);const g={n:L.length,sabit:L,tip,m,olcek,u:L.map(p=>({sb:p,o:1e9,s:1,p:0,f:1})),don};s.birim.push(g);return g};
 // esya: [tip, yerler, boy, geliş, gidiş, biçim, aralık] biçim: b büyür, d gökten iner, y yerden çıkar
 for(const[tip,L,k0=1,t0=-9,t1=999,bic='b',ar=.12]of o.esya||[])ekle(tip,L,k0,(i,T,y,k)=>{const q=t0<0?1:sm(t0+i*ar,t0+i*ar+.9,T),c=1-sm(t1-.7,t1,T);return bic=='d'?[y+(1-q)*(1-q)*6+(L[i][3]||0),0,q>0?k*c:0]:bic=='y'?[y-(1-q)*3+(L[i][3]||0),0,q>0?k*c:0]:[y+(L[i][3]||0),0,k*q*c]});
 const tz=(x,z,a,b,n,r=1)=>{for(let T=a;T<b;T+=n)s.ekle('duman',{t:T,o:1.4,x:x+(rnd()-.5)*r*2,y:.25,z:z+(rnd()-.5)*r*2,vy:.55,r:.3,toz:1})};
 const ales=(x,z,a,b,r=.16,y=.5)=>{for(let T=a;T<b;T+=.1)s.ekle('alev',{t:T,o:.4,x:x+(rnd()-.5)*r*2,y,z:z+(rnd()-.5)*r*2,vy:.8,r})};
 if(par){s.duy(par.t0,'parsomen',1);for(const[a1,m]of[[par.bas,par.baslik],...par.ma])for(let q=0;q<m.length*.03;q+=.13)s.duy(a1+q,'kalem',1);s.duy(par.mh+.35,'muhur',1);s.duy(par.mh+1.05,'muhur',1);s.duy(par.kap,'parsomen',.9)}
 o.ek&&o.ek(s,S,{...a,ekle,tz,ales,bul:n=>s.birim.find(b=>b.ad==n)})}});if(d&&o.zt)d.zt=o.zt;if(d&&par)d.par=par;return d};
{const{birles,B,Y,K,KON,insan}=Maket.ic,M=Maket.model,{sm,lerp,rnd,cl}=Maket,T3=THREE,KP='#c9a777',KK='#a8845a',
halka=(n,r,x=0,z=0,o=0)=>Array.from({length:n},(_,i)=>{const a=(i+o)/n*6.2832;return[x+Math.sin(a)*r,z+Math.cos(a)*r,a*57.296+180]}),
izg=(a,b,nx,nz,dx,dz,y=0)=>Array.from({length:nx*nz},(_,i)=>[a+(i%nx)*dx,b+Math.floor(i/nx)*dz,y]),
dort=(c,w=.07,h=.34,dx=.12,dz=.26)=>[[-dx,dz,1],[dx,dz,-1],[-dx,-dz,-1],[dx,-dz,1]].map(([x,z,y])=>[B(w,h,w),c,x,h/2,z,0,0,0,y,h]);
Object.assign(M,{
 filiz:()=>birles([-.3,0,.3].flatMap(x=>[[B(.04,.26,.04),'#7fa34a',x,.13,0,.15],[B(.04,.2,.04),'#94b85c',x+.07,.1,.03,-.2,0,-.4]])),
 kecih:()=>birles([[B(.3,.32,.66),'#6b5240',0,.5,0],[B(.18,.22,.28),'#6b5240',0,.74,.42],[B(.04,.3,.05),'#d9cdb4',-.07,.95,.34,-.7],[B(.04,.3,.05),'#d9cdb4',.07,.95,.34,-.7],[B(.05,.14,.04),'#3a2c22',0,.58,.5],...dort('#4a382b')]),
 kopek:()=>birles([[B(.2,.2,.54),'#b58a55',0,.38,0],[B(.17,.18,.24),'#b58a55',0,.56,.34],[B(.09,.08,.14),'#8a6238',0,.52,.5],[B(.06,.1,.03),'#8a6238',-.07,.68,.3],[B(.06,.1,.03),'#8a6238',.07,.68,.3],[B(.05,.05,.3),'#b58a55',0,.54,-.36,.7],...dort('#8a6238',.06,.28,.08,.2)]),
 kulube:()=>birles([[Y(1.15,1.25,1.1,14),KP,0,.55,0],[KON(1.55,1.05,12),'#8a6a3a',0,1.6,0],[KON(1.1,.8,10),'#a9854c',0,1.85,0],[B(.5,.85,.2),'#3a2a1c',0,.43,1.2],[Y(1.27,1.3,.2,14),'#9c8e74',0,.1,0]]),
 citc:()=>birles([[B(.1,.8,.1),'#7a5a36',-.8,.4,0],[B(.1,.8,.1),'#7a5a36',.8,.4,0],[B(1.7,.07,.06),'#94703f',0,.6,0],[B(1.7,.07,.06),'#94703f',0,.34,0]]),
 canakc:()=>birles([[new T3.SphereGeometry(.26,9,7).scale(1,1.1,1),'#b5683f',0,.27,0],[Y(.13,.17,.12,9),'#a0562f',0,.58,0],[new T3.SphereGeometry(.2,9,6),'#c98a5a',.5,.2,.15],[Y(.12,.14,.1,9),'#a8703f',.5,.42,.15],[Y(.3,.18,.16,10),'#d9a878',.1,.08,.55]]),
 ogut:(k='#a8774a')=>birles([...insan(k,'#a8704a',[[new T3.SphereGeometry(.2,8,6,0,6.3,0,1.6),'#2b1a12',0,1.34,-.03],[B(.34,.3,.12),'#2b1a12',0,1.22,-.13]],{etek:.3,cizme:'#a8704a'}),[B(.5,.16,.8),'#9a958a',0,.3,.62,.12],[Y(.08,.08,.44,7),'#6e6a62',0,.44,.56,0,0,1.57],[B(.3,.04,.2),'#f0e4bc',0,.4,.8]]),
 orakci:(k='#9a6b42')=>birles(insan(k,'#a8704a',[[new T3.SphereGeometry(.2,8,6,0,6.3,0,1.6),'#3a2416',0,1.34,-.03],[B(.34,.3,.12),'#3a2416',0,1.22,-.13],[B(.05,.3,.05),'#7a5230',.34,.98,.3,.8],[new T3.TorusGeometry(.2,.03,4,9,3.2),'#55504a',.34,1.16,.44,0,1.57],[Y(.06,.1,.5,6),'#d9b04a',-.34,1,.3,.4],[K(.12,6),'#e9c65a',-.34,1.3,.38]],{etek:.24,cizme:'#a8704a'})),
 // Çatalhöyük
 cevh:(k='0')=>birles([[B(2.3,1.55,2.3),['#d3b58a','#c8a87b','#dcc097','#cfae80'][k%4],0,.78,0],[B(2.36,.14,2.36),'#a98a5f',0,1.58,0],[B(2.1,.06,2.1),'#dcc8a0',0,1.66,0],[B(.5,.1,.5),'#2b1e14',.55,1.7,.5],[B(.06,1.1,.06),'#7a5a36',.42,2,.42,.3],[B(.06,1.1,.06),'#7a5a36',.72,2,.42,.3],...[1.7,2,2.3].map(y=>[B(.34,.05,.05),'#7a5a36',.57,y,.42-(y-2)*-.3]),[B(.6,.34,.6),'#b8986c',-.6,1.85,-.5]]),
 cic:()=>birles([[B(7.4,.2,5.6),'#cdb083',0,.1,0],[B(7.4,3,.3),'#e6d5b0',0,1.6,-2.7],[B(.3,3,5.6),'#dcc79c',-3.6,1.6,0],[B(2.4,.5,4.6),'#e9dcbc',-2.3,.45,-.2],[B(2.2,.07,4.2),'#a8433a',-2.3,.73,-.2],[B(2.2,.08,.5),'#e9dcbc',-2.3,.74,-.9],[B(2.2,.08,.5),'#e9dcbc',-2.3,.74,.7],[B(3,.5,1.2),'#e9dcbc',1.9,.45,-2],
  [Y(.62,.72,.24,12),'#8a6a4a',2.2,.3,1.2],[K(.28,7),'#e2752a',2.2,.42,1.2],[B(.9,.7,.9),'#d9c194',3,.55,-.3],[B(.7,.1,.7),'#e0b94a',3,.92,-.3],[B(.09,3.4,.09),'#7a5a36',.9,1.7,1.9,-.3],[B(.09,3.4,.09),'#7a5a36',1.5,1.7,1.9,-.3],...[.5,1,1.5,2,2.5,3].map(y=>[B(.6,.07,.07),'#7a5a36',1.2,y,1.9-(y-1.7)*.3]),
  ...[-.6,.8,2.2].flatMap(x=>[[B(.5,.5,.3),'#f2ead6',x,1.55,-2.45],[B(.3,.3,.3),'#f2ead6',x,1.2,-2.35],...[-1,1].map(y=>[new T3.TorusGeometry(.34,.07,5,8,1.9).rotateZ(y>0?-.3:1.55),'#efe6d0',x+y*.36,1.72,-2.4])]),[B(1.4,.06,.5),'#f4efe2',-2.3,.6,2.1]]),
 cduvar:()=>birles([[B(8.4,4,.34),'#eadbb8',0,2.1,0],[B(8.8,.3,.6),'#b8986c',0,.15,0],[B(8.8,.24,.5),'#b8986c',0,4.2,0],[B(2.9,1.25,.1),'#9a2f22',.2,2.5,.2],[B(1,.9,.1),'#9a2f22',1.9,2.9,.2],[B(.6,.3,.1),'#9a2f22',2.5,2.6,.2],...[-1,1].map(y=>[new T3.TorusGeometry(.42,.08,5,8,2).rotateZ(y>0?-.5:1.5),'#9a2f22',1.9+y*.34,3.5,.2]),...[-1,-.55,.95,1.35].map(x=>[B(.24,1,.1),'#9a2f22',x,1.5,.2]),[B(1,.1,.1),'#9a2f22',-1.6,2.9,.2,0,0,-.5],
  ...[[-3.5,2.8],[-3,1.3],[-2.3,1.9],[-.3,.75],[.5,.7],[3.2,1.2],[3.6,2.4],[-3.3,3.6],[3.3,3.5]].flatMap(([x,y],i)=>[[B(.14,.34,.08),i%2?'#2b1a12':'#b5452f',x,y,.2],[K(.1,5),i%2?'#2b1a12':'#b5452f',x,y+.27,.2],[B(.36,.06,.08),i%2?'#2b1a12':'#b5452f',x+.12,y+.06,.2,0,0,.4],[B(.07,.3,.08),i%2?'#2b1a12':'#b5452f',x-.1,y-.28,.2,0,0,-.4],[B(.07,.3,.08),i%2?'#2b1a12':'#b5452f',x+.1,y-.28,.2,0,0,.4]])]),
 anaf:()=>birles([[Y(1.3,1.4,.3,16),'#8a7350',0,.15,0],[new T3.SphereGeometry(.72,12,9).scale(1,.9,.9),'#c9a06a',0,.95,0],[new T3.SphereGeometry(.56,12,9).scale(1,1.05,.85),'#c9a06a',0,1.7,0],[K(.3,9),'#c9a06a',-.24,1.72,.4],[K(.3,9),'#c9a06a',.24,1.72,.4],[K(.3,9),'#b88d58',0,2.45,0],[K(.18,7),'#a87e4c',0,2.72,-.06],...[-1,1].flatMap(x=>[[B(.34,.34,1.3),'#b88d58',x*.95,1.05,.1],[B(.34,.36,.4),'#b88d58',x*.95,1.3,.86],[B(.2,.95,.2),'#b88d58',x*.95,.5,.6],[B(.2,.95,.2),'#b88d58',x*.95,.5,-.45],[B(.22,.5,.22),'#c9a06a',x*.68,1.66,.2,.7],[Y(.24,.2,.75,8),'#c9a06a',x*.34,.55,.66,.2]])]),
 obsid:()=>birles([[K(.5,5),'#1c1a22',0,.4,0],[KON(.3,.9,5),'#2b2833',.5,.4,.2,0,0,-.3],[KON(.22,.7,4),'#14121a',-.5,.35,.3,.2,0,.4],[Y(.34,.34,.06,14),'#3a3648',0,.75,.7,1.2],[B(.1,.05,.8),'#2b2833',.95,.2,.5,0,.5]]),
 // Sümer
 tablet:()=>birles([[B(4.4,5.6,.7),'#c08d58',0,3,0],[new T3.CylinderGeometry(.35,.35,5.6,8),'#c08d58',-2.2,3,0],[new T3.CylinderGeometry(.35,.35,5.6,8),'#c08d58',2.2,3,0],...[1.4,2.5,3.6,4.7].map(y=>[B(4,.05,.04),'#8a5f36',0,y,.37]),[B(.05,5,.04),'#8a5f36',.1,3,.37],[B(3,.3,1.6),'#7a5a36',0,.12,0]]),
 civi:(k='0')=>{const v=+k,C=(x,y,r)=>[[new T3.ConeGeometry(.15,.26,3),'#5b3a1e',x,y,0,0,0,r],[B(.07,.5,.06),'#5b3a1e',x+Math.sin(r)*.28,y-Math.cos(r)*.28,0,0,0,r]];return birles([C(-.3,.2,0),C(0,.2,0),C(.35,.1,1.57),v%2?C(-.1,-.25,1.57):C(.3,-.1,.8),v%3?C(-.45,-.1,-.8):C(.6,.2,0)].flat())},
 kamis:()=>birles([[B(.16,3.4,.16),'#b9a24a',0,1.7,0],[new T3.ConeGeometry(.12,.3,3).rotateX(3.14),'#8a7a34',0,-.05,0],...[.8,1.7,2.6].map(y=>[B(.2,.07,.2),'#8a7a34',0,y,0])]),
 jeton:()=>birles([[KON(.2,.34,7),'#c98a5a',0,.17,0],[K(.17,7),'#b5683f',.45,.17,.1],[Y(.2,.2,.12,9),'#d9a878',.1,.07,.45],[B(.26,.26,.26),'#a8603a',-.4,.13,.3],[new T3.SphereGeometry(.42,10,8),'#b5764a',-.15,.4,-.55],[B(.2,.05,.1),'#5b3a1e',-.15,.72,-.28]]),
 katip:(k='#e6d3a8')=>birles([[YAR(.42,.3),k,0,.2,0],[Y(.17,.24,.46,8),'#c98f68',0,.6,0],[K(.17,8),'#c98f68',0,.98,0],[B(.1,.3,.1),'#c98f68',.24,.6,.14,-.8],[B(.1,.3,.1),'#c98f68',-.24,.6,.14,-.8],[B(.4,.07,.3),'#b5764a',0,.5,.42,.3],[B(.03,.3,.03),'#b9a24a',.16,.66,.4,.5]]),
 sazkayik:()=>birles([[new T3.CylinderGeometry(.34,.34,3,8,1,false,0,6.3).rotateX(1.57),'#c9a84c',0,.12,0],[B(.9,.2,2.6),'#d9bd66',0,.3,0],[KON(.3,1,7),'#c9a84c',0,.5,1.8,1.1],[KON(.3,1,7),'#c9a84c',0,.5,-1.8,-1.1],...[-.5,.1,.7].map(z=>[B(.5,.4,.45),'#a9784a',0,.6,z])]),
 tekerlek:()=>birles([[Y(1.5,1.5,.34,20).rotateX(1.57),'#a9744a',0,1.5,0],[Y(1.56,1.56,.2,20).rotateX(1.57),'#5b3b22',0,1.5,0],[Y(.3,.3,.6,10).rotateX(1.57),'#5b3b22',0,1.5,0],[B(.14,2.7,.38),'#7a5230',-.55,1.5,0],[B(.14,2.7,.38),'#7a5230',.55,1.5,0],[B(2.2,.14,.4),'#7a5230',0,1.5,0],[B(1.4,.4,1),'#8a7350',0,.1,0]]),
 // Mısır
 pirkat:(j='0')=>{const n=13,w=11*(1-j/n),h=.56;return birles([[B(w,h,w),j%2?'#d9bf88':'#cfb47c',0,h/2,0],...(w>1.6?[-1,1].flatMap(y=>[[B(w*.98,.05,.05),'#a98d5a',0,h*.98,y*w/2],[B(.05,.05,w*.98),'#a98d5a',y*w/2,h*.98,0]]):[]),...(w>3?Array.from({length:Math.floor(w/1.2)},(_,i)=>[B(.05,h*.9,.04),'#a98d5a',-w/2+.6+i*1.2,h/2,w/2+.01]):[])])},
 pirbeyaz:(t='1')=>birles([[new T3.ConeGeometry(8.2,7.7,4).rotateY(.7854),'#f4efe2',0,3.85,0],[new T3.ConeGeometry(.95,.92,4).rotateY(.7854),'#f0c23a',0,7.28,0],...(t=='1'?[[B(.9,.7,.5),'#b9a57c',0,1,5.1]]:[])]),
 pirkes:()=>{const g=new T3.ConeGeometry(7.2,7,4).rotateY(.7854).toNonIndexed(),P=g.attributes.position;for(let i=0;i<P.count;i++)if(P.getZ(i)>-.01)P.setZ(i,0);g.computeVertexNormals();const sg=(a,b,c,d,w,k='#33261a',e=.1)=>[B(Math.hypot(c-a,d-b),w,e),k,(a+c)/2,(b+d)/2,.03,0,0,Math.atan2(d-b,c-a)];return birles([[g,'#d9c08c',0,3.5,0],...Array.from({length:12},(_,i)=>[B((1-(i+.5)/12.5)*10.1,.04,.04),'#b29a66',0,.3+i*.54,.02]),sg(4.5,.95,1.6,.04,.2),sg(3.35,.56,1.35,1.3,.2),sg(1.35,1.45,-.5,2.5,.5),sg(1.3,1.3,-.1,1.3,.18),[B(.6,.5,.1),'#33261a',-.3,1.42,.03],sg(-.5,2.45,-.9,2.45,.18),[B(1.25,.72,.14),'#8f4a3c',-1.45,2.62,.05],[B(1.05,.5,.16),'#3a211b',-1.45,2.56,.06],[B(.5,.2,.2),'#9a9aa4',-1.6,2.42,.1],[B(.16,.16,.2),'#ffcf5a',-1.15,2.46,.1],...[0,1,2,3].map(k=>[B(1,.07,.14),'#8f4a3c',-1.45,3.1+k*.14,.05]),[KON(.7,.4,4),'#8f4a3c',-1.45,3.8,.0]])},
 kizakt:()=>birles([[B(.9,.8,1.5),'#dcc595',0,.72,0],[B(.14,.16,2.5),'#7a5230',-.36,.22,.1],[B(.14,.16,2.5),'#7a5230',.36,.22,.1],[B(.94,.05,.06),'#a98d5a',0,1.1,.3],[B(.04,.04,6),'#c9a36a',-.3,.5,4.2],[B(.04,.04,6),'#c9a36a',.3,.5,4.2]]),
 misci:(k='#f3ead0',e='')=>birles(insan(k,'#a8683f',[[new T3.SphereGeometry(.19,8,6,0,6.3,0,1.6),'#1c1410',0,1.34,-.02],[B(.34,.2,.14),'#1c1410',0,1.24,-.12],[Y(.16,.2,.42,8),'#a8683f',0,.95,0],...(e=='s'?[[Y(.13,.17,.34,8),'#b5683f',.36,.95,.3,.9]]:[])],{etek:.22,cizme:'#a8683f',kol:'#a8683f'})),
 nilgemi:()=>birles([[B(1.5,.4,4.4),'#9a6b3a',0,.3,0],[B(1.3,.2,1.2),'#9a6b3a',0,.6,2.5,-.5],[B(1.3,.2,1.2),'#9a6b3a',0,.6,-2.5,.5],[B(.1,3.4,.1),'#6b4a2b',0,2,.3],[B(2.6,1.7,.05),'#f0e4c4',0,2.7,.4],[B(2.7,.07,.07),'#6b4a2b',0,3.55,.4],[B(.95,.8,1.3),'#dcc595',0,.9,-1.1]]),
 sfenks:()=>birles([[B(1.5,1.2,4.6),'#d3b679',0,.75,-.6],[B(.45,.5,2.4),'#d3b679',-.5,.3,2.4],[B(.45,.5,2.4),'#d3b679',.5,.3,2.4],[B(1.3,1.3,.8),'#3f6b9a',0,2.1,1.2],[B(1.36,.2,.84),'#e9b949',0,2.4,1.2],[B(1.36,.2,.84),'#e9b949',0,1.9,1.2],[K(.5,9),'#d9b98a',0,2.15,1.5],[B(.16,.5,.16),'#e9b949',0,1.55,1.85]])});
function YAR(r,h){return new T3.SphereGeometry(r,10,6,0,6.3,0,1.57).scale(1,h/r*1.4,1)}

/* ---------- Tarım Devrimi ---------- */
{const t=[0,10.5,22.5,33.5,45,56.5],S=67;
FILMKUR('Tarım Devrimi',{S,zemin:'cayir',nehir:{yol:[[-18,-9],[-9,-11],[2,-10],[18,-13]],en:2.4},orman:[[-13,-3,4,7,'agac',1.2],[13,-4,4,8,'agac',1.2],[9,11,4,6,'agac',1.1]],
 boya:(x,z)=>x>-7.6&&x<1.2&&z>.6&&z<9?(Math.floor(z*1.25)%2?'#8a6a3f':'#9c7a4a'):0,
 b:[`top:Başak toplayanlar|orakci|9,5|0 -10 6 70;${t[1]} -4 5.4 70;${t[1]+3} -3.4 .1 180;${t[3]} -3.4 -.2 180||ara=1.5 1.7;gorun=-1 ${t[3]}`,
  `ek:İlk çiftçiler|neo:#a8774a|8,8|${t[1]} -7 9.8 90;${t[1]+1} -7 9.6 180;${t[2]-1} -3.2 9.6 180;${t[4]} -3.2 9.8 180;${t[4]+4} -3.2 8.2 180;${S} -3.2 7.4 180||ara=1.05 1;gorun=${t[1]} 999`,
  `kyn:|koyun|9,3|${t[2]-.6} 15 4 260;${t[2]+6} 8.4 3.2 250;${S} 8.2 3 250||ara=1.3 1.2;gorun=${t[2]-.5} 999`,
  `kec:|kecih|6,3|${t[2]-.6} 15 6 260;${t[2]+6.5} 8.8 6.2 290;${S} 8.6 6 290||ara=1.2 1.2;gorun=${t[2]-.5} 999`,
  `cob:Çoban|neo:#6b7a4a:#2b1a12:m|1|${t[2]-.6} 16 5 260;${t[2]+6} 11.6 4.4 260;${S} 11.6 4.4 250||olcek=1.15;gorun=${t[2]-.5} 999`,
  `kop:|kopek|2,1|${t[2]-.6} 15 7.8 260;${t[2]+3} 7 8 250;${t[2]+6} 11 7.2 300;${t[3]+3} 5.6 1.6 200;${S} 5.6 1.4 190||ara=1 1;gorun=${t[2]-.5} 999`,
  `og:Un öğütenler|ogut|3,3|${t[3]} 4.6 -1.6 200;${S} 4.6 -1.6 200||ara=1.5 1;gorun=${t[3]+4} 999`,
  `tak:Takasçılar|neo:#7b5a8a:#3a2416|6,2|${t[4]} -16 -3.4 90;${t[4]+4} -6.6 -3.2 90;${S} -6.4 -3.2 90||ara=1 1.2;gorun=${t[4]} 999`,
  `kar:|neo:#b08a5a|6,2|${t[4]} -2 -3.4 270;${t[4]+4} -4 -3.2 270;${S} -4 -3.2 270||ara=1 1.2;gorun=${t[4]+.5} 999`,
  `cck:|kisi:cocuk|3,3|${t[3]+5} 2 1.2 120;${t[3]+9} 6 .2 200;${t[4]+5} 1.6 -.6 250;${S} 3.4 1 120||olcek=1.1;kisi;ara=1.2 1;gorun=${t[3]+5} 999`],
 y:[[0,'Kendiliğinden yetişen ekmek','Buzul Çağı biter, hava ısınır. Bereketli Hilal’in yamaçlarında yabani buğday ve arpa çoğalır. İnsanlar başakları çakmaktaşı oraklarla toplar.','top','g'],
  [t[1],'Toprağa düşen tohum','Tanelerin bir kısmı artık toprağa ekilir. Çiftçiler başağı dağılmayan bitkileri seçtikçe bugünkü buğday doğar. İzler Karacadağ’a, Diyarbakır yöresine çıkar.','ek','o',0,undefined,26],
  [t[2],'Avdan çobanlığa','Köpek binlerce yıldır insanın yanındadır. Şimdi koyun ve keçi, ardından sığır ve domuz evcilleşir. Et artık avın şansına bağlı değildir.','kyn','o',0,undefined,-30],
  [t[3],'Köy kurulur','Tarlasını bırakamayan insan yerleşir. Evler, tahıl çukurları ve öğütme taşları ortaya çıkar. Diyarbakır’daki Çayönü bu köylerin en ünlülerindendir.','','k',0,[3,-2],16],
  [t[4],'Fazla ürün, yeni işler','Yenmeyen tahıl saklanır ya da takas edilir. Çömlekçi, dokumacı, tüccar ve yönetici ortaya çıkar. Mal sahibi olmak da eşitsizlik de büyür.','tak','o',0,undefined,-24],
  [t[5],'Dönüşü olmayan yol','Nüfus artar ama salgın, kuraklık ve ağır iş de artar. Yine de insanlık geri dönemez: önce kasabalar, sonra şehirler gelecektir.','','g',0,[0,0],20]],
 esya:[['basak',Array.from({length:26},(_,i)=>[-12+(i*2.7%11),3.6+(i*1.9%7),0]),1,-9,t[1]+1.5],
  ['filiz',izg(-6.9,1.3,8,9,1.05,.82),1.05,t[1]+2.6,t[1]+8.6,'b',.035],['basak',izg(-6.9,1.3,8,9,1.05,.82),.72,t[1]+7.6,999,'b',.03],
  ['citc',[...izg(5.3,1.2,4,1,1.75,1),...izg(5.3,8.4,4,1,1.75,1),...[2.1,3.8,5.5,7.3].flatMap(z=>[[4.5,z,90],[11.5,z,90]])],1,t[2]+1,999,'y',.1],
  ['kulube',[[1,-4.4,10],[5,-5.4,-20],[9,-3.8,-40],[3.2,-7.6,0],[-2.8,-6.4,20],[7.6,-7.6,-10]],1.1,t[3]+.5,999,'y',.8],
  ['canakc',[[6.8,-1.4],[2.4,-1.9,90],[9.4,-1]],1.1,t[3]+6],['ambar',[[-.4,-1.4,0],[-9.6,-4.6,0]],.95,t[4]-1,999,'y',.8],['cuval',[[-5.3,-2.6],[-5.3,-3.6],[-4.9,-4.4]],.55,t[4]+4.5]],
 ses:[...[3,5,7].map(x=>[x,'kalem',.4]),[t[2]+.6,'nal',.3],...Array.from({length:9},(_,i)=>[t[3]+.8+i*.8,'cekic',.35])],
 ek(s,S,{tz,ales}){for(let i=0;i<6;i++){const p=[[1,-4.4],[5,-5.4],[9,-3.8],[3.2,-7.6],[-2.8,-6.4],[7.6,-7.6]][i];tz(p[0],p[1],t[3]+.5+i*.8,t[3]+1.8+i*.8,.06,1.2)}ales(3,.6,t[3]+5,S,.2,.35);for(let T=t[3]+5;T<S;T+=.3)s.ekle('duman',{t:T,o:3,x:3,y:1,z:.6,vy:1,vx:.3,r:.3})}})}

/* ---------- Çatalhöyük ---------- */
{const t=[0,10,20.5,32,42.5,54],S=65,EV2=izg(-5.6,-9.4,5,5,2.42,2.42).map((p,i)=>[...p,0,i]).filter(p=>![0,4,24].includes(p[4])),DAM=1.72;
FILMKUR('Çatalhöyük',{S,zemin:'bozkir',nehir:{yol:[[-18,4],[-12,7],[-9,13],[-10,18]],en:2},orman:[[13,8,4,7,'agac',1.1],[-14,-7,3,5,'agac',1.1]],gece:[t[5]-.6,t[5]+1,S+5,S+6],
 b:[`ins:Damlarda yaşam|neo:#a8774a|1|0 -40 -40 0||gorun=998 999`,
  `gel:Ovadan dönenler|neo:#8a5a36:#2b1a12:m|7,3|0 15 7 260;${t[1]} 5 4.6 250;${t[1]+5} 3 3.6 200||ara=1.2 1.3;gorun=-1 ${t[1]+5}`,
  `sig:|okuz|4,2|0 15 9.4 260;${t[1]+6} 7.4 8 250;${t[2]} 7.4 8 250||ara=1.6 1.8;gorun=-1 ${t[2]}`,
  `aile:|neo:#9a5a4a|3,3|${t[2]} 1.6 7.2 200;${t[3]} 1.2 7 200||ara=1.5 1;gorun=${t[2]} ${t[3]}`,`ac:|kisi:cocuk|2,2|${t[2]} 3.4 8 220;${t[3]} 2.4 7.6 210||kisi;olcek=1.1;gorun=${t[2]} ${t[3]}`,
  `res:Ressam|neo:#6b7a4a|1|${t[3]} -2.6 7.2 180;${t[3]+5} 2.2 7.2 180;${t[4]} 2.2 7.2 180||olcek=1.15;gorun=${t[3]} ${t[4]}`,`izl:|neo:#b08a5a|6,6|${t[3]} 0 9.6 180;${t[4]} 0 9.4 180||ara=1.1 1;gorun=${t[3]} ${t[4]}`,
  `tuc:Obsidyen getirenler|neo:#7b5a8a|5,2|${t[4]} 15 5.6 270;${t[4]+5} 5.6 6.4 270;${t[5]} 5.4 6.4 270||ara=1.1 1.3;gorun=${t[4]} ${t[5]}`],
 y:[[0,'Ovanın ortasında bir tepe','Konya Ovası’nda evler birbirine yaslana yaslana çoğalır. Eskiyen evin üstüne yenisi yapılır, tepe yükselir. Burada birkaç bin kişi yaşar.','','g',0,[0,-2],14],
  [t[1],'Sokağı olmayan kent','Evlerin arasında sokak, duvarlarında kapı yoktur. İnsanlar damlarda yürür, evine yukarıdan merdivenle iner.','','h',0,[0,-4.6],-24],
  [t[2],'Evin içi','Ocak, tahıl kutusu ve oturup uyunan sekiler vardır. Duvarda sıvayla kaplı boğa başları durur. Ölüler bu sekilerin altına gömülür.','','i',0,[.4,6],14],
  [t[3],'Duvardaki dev boğa','Beyaz sıvanın üstüne kırmızı boyayla kocaman bir boğa ve çevresinde küçücük insanlar çizilir. Bunlar, ev duvarına yapılmış en eski resimlerdendir.','','i',0,[0,6.4],-10],
  [t[4],'Volkan camı ve oturan kadın','Kapadokya’dan gelen obsidyen bıçak ve ayna olur. İki leoparın arasında oturan kadın heykelciği bugün Ankara’da, Anadolu Medeniyetleri Müzesi’ndedir.','','i',0,[1,6.4],20],
  [t[5],'Birbirine benzeyen evler','Ne saray bulunur ne zengin mahallesi, evler birbirine çok benzer. Bin yılı aşkın yaşamdan sonra terk edilir, 2012’de Dünya Mirası olur.','','h',0,[0,-3],-16]],
 esya:[...[0,1,2,3].map(k=>['cevh:'+k,EV2.filter(p=>p[4]%4==k).map(p=>[p[0],p[1],(p[4]%4)*90,((p[4]*7)%5)*.12]),1.02,.4+k*.5,999,'y',.95]),
  ['cic',[[.4,5.4,0]],1,t[2]-.4,t[3],'y'],['cduvar',[[0,5.4,0]],1,t[3]-.2,t[4],'y'],['anaf',[[-.6,5.6,0]],1.35,t[4]-.2,t[5],'d'],['obsid',[[3.4,7,0],[4.4,5.6,70]],1,t[4]+4.4,t[5]]],
 ses:[...Array.from({length:12},(_,i)=>[.6+i*.75,'cekic',.35]),[t[2],'yikim',.3],...Array.from({length:8},(_,i)=>[t[3]+1+i*1.1,'kalem',.5])],
 ek(s,S,{ekle,tz,ales}){EV2.forEach((p,i)=>tz(p[0],p[1]+1.2,.5+i*.33,1.4+i*.33,.12,.8));
  const yol=EV2.filter(p=>p[4]%5>0&&p[4]>5),N=16;ekle('neo:#a8774a',Array.from({length:N},()=>[0,0,0]),1,(i,T,y,k,r)=>{const a=yol[(i*5)%yol.length],b=yol[(i*5+1+(i%3))%yol.length],q=(Math.sin(T*.35+i*1.7)+1)/2;if(r){r[0]=lerp(a[0],b[0],q)-.5;r[1]=lerp(a[1],b[1],q)+.3;r[2]=Math.atan2(b[0]-a[0],b[1]-a[1])+(Math.cos(T*.35+i*1.7)<0?Math.PI:0)}return[DAM+.55+((a[4]*7)%5)*.02,0,k*sm(7+i*.3,8+i*.3,T)]});
  for(const p of EV2.filter((_,i)=>i%3==0)){for(let T=8;T<S;T+=.5)s.ekle('duman',{t:T,o:2.6,x:p[0]+.5,y:2.5,z:p[1]+.5,vy:.8,vx:.25,r:.22});ales(p[0]+.55,p[1]+.5,t[5],S,.13,2)}ales(2.6,6.6,t[2],t[3]-.5,.2,.8)}})}

/* ---------- Sümerler ---------- */
{const t=[0,11,22,33.5,44.5,55.5],S=66,CV=Array.from({length:16},(_,i)=>[-1.55+(i%4)*1.05,5.15-Math.floor(i/4)*1.12]);
FILMKUR('Sümerler yazıyı bulur',{S,zemin:'kuru',nehir:{yol:[[-18,10],[-10,8.6],[-9,0],[-11,-9],[-18,-13]],en:2.6},orman:[[-12.6,3.6,3,7,'hurmaa',.9],[12,-9,4,7,'hurmaa',.9],[13,7,3,5,'hurmaa',.9]],gece:[t[5]-.6,t[5]+1,S+5,S+6],
 b:[`ky:|sazkayik|2,1|0 -11.4 13 170;${t[1]} -9.4 2 185;${t[2]} -10 -4 190||sabityon;ara=1 5;gorun=-1 ${t[2]}`,
  `isc:|misci:#d9c39a|12,4|0 -3 3.4 20;${t[1]} 1 -1.4 20||ara=1.4 1.6;gorun=-1 ${t[1]}`,
  `get:Tapınağa gelen ürün|mezopotamyali|8,2|${t[1]-1} -7.4 5 90;${t[1]+6} 1.6 4.6 90;${t[2]} 2 4.6 90||ara=1 1.3;gorun=${t[1]-1} ${t[2]}`,
  `ky2:|koyun|8,2|${t[1]-1} -8.6 7.4 90;${t[1]+6} 1 7 90;${t[2]} 1.6 7 90||ara=1.2 1.3;gorun=${t[1]-1} ${t[2]}`,
  `kat:Kâtip|katip|1|${t[1]} 5 5.2 250;${t[2]} 5 5.2 250||olcek=1.5;gorun=${t[1]-.5} ${t[2]}`,
  `yaz:|mezopotamyali|1|${t[2]} 3.4 6.4 220;${t[3]} 3.4 6.4 220||olcek=1.35;gorun=${t[2]} ${t[3]}`,
  `ogr:Öğrenciler|katip|18,6|${t[3]} 0 5.6 180;${t[4]} 0 5.6 180||ara=1.3 1.4;duzgun;gorun=${t[3]} ${t[4]}`,`hoc:Öğretmen|mezopotamyali|1|${t[3]} -2 2.4 0;${t[3]+5} 2.4 2.4 0;${t[4]} 0 2.4 0||olcek=1.35;gorun=${t[3]} ${t[4]}`,
  `kag:Tekerlekli araba|kagni|3,1|${t[4]} -7 7.6 90;${t[5]} 11 6.6 90||ara=1 3.4;gorun=${t[4]} ${t[5]}`,`sab:|okuz|2,2|${t[4]} 8.6 9 300;${t[5]} 4 11 290||ara=.9 1;gorun=${t[4]} ${t[5]}`,
  `din:Destanı dinleyenler|mezopotamyali|16,8|${t[5]} 0 6.6 180;${S} 0 6.4 180||ara=1.1 1.2;gorun=${t[5]} 999`,`ozn:Anlatıcı|katip|1|${t[5]} 0 3 0;${S} 0 3 0||olcek=1.6;gorun=${t[5]} 999`],
 y:[[0,'İki nehrin arasında','Uruk, Dicle ile Fırat arasındaki ilk büyük şehirlerdendir. Kanallar tarlaları sular, kerpiçten tapınak kat kat yükselir.','','g',0,[0,-1],16],
  [t[1],'Kaç koyun, kaç çuval?','Tapınağa koyun, arpa ve bira gelir. Kimin ne getirdiğini akılda tutmak zorlaşır. Önce her mal için küçük kil jetonlar kullanılır.','get','o',0,undefined,-22],
  [t[2],'Kamış ve ıslak kil','Ucu kesik kamış ıslak kile bastırılır. Önceleri resim olan işaretler zamanla çiviye benzer. İlk yazılar şiir değil, mal listeleridir.','','o',0,[0,3.4],-12],
  [t[3],'Tablet evi','Edubba denen okulda çocuklar yıllarca işaret çalışır. Ödevleri, yanlışları ve öğretmenden yakınan yazıları bugüne kalmıştır.','ogr','o',0,undefined,24],
  [t[4],'Tekerlek ve altmış sayısı','Tekerlekli araba ve saban işi kolaylaştırır. Altmışlı sayı düzeni saatimizde hâlâ yaşar: 60 dakika, 60 saniye.','','k',0,[1,4],-18],
  [t[5],'Tarih başlar','Gılgamış’ın ölümsüzlüğü arayışı da tabletlere yazılır. Yazıdan önceki zamana tarih öncesi, sonrasına tarih çağları deriz.','din','o',0,undefined,14]],
 esya:[['ziggurat',[[0,-6,0]],1.75,.3,999,'y'],['evMezo',[[7.6,-5,-20],[10.4,-2,-40],[8,-.6,-30],[-5.6,-9.4,20],[5.4,-10.4,0]],1.3,1.5,999,'y',.9],
  ['jeton',[[3.6,6.4,0],[6.2,6.6,60]],1.25,t[1]+3,t[2],'d'],['cuval',[[3.2,2.8],[4.4,2.6],[5.6,2.9],[3.8,3.8]],.75,t[1]+4.5,t[2],'d',.5],['testi',[[6.8,3.6],[7.5,4.4]],1.3,t[1]+5.5,t[2],'d',.4],
  ['tablet',[[0,2.4,0]],.95,t[2]-.2,t[3],'y'],['tekerlek',[[-2.6,3.4,20]],1.05,t[4]-.2,t[5],'d'],['mesale',[[-3,4,0],[3,4,0],[-4.6,-1.4,0],[4.6,-1.4,0]],1.2,t[5]-1]],
 ses:[...Array.from({length:10},(_,i)=>[.8+i*.9,'cekic',.35]),...CV.map((_,i)=>[t[2]+1.6+i*.55,'kalem',.8]),...Array.from({length:12},(_,i)=>[t[3]+1+i*.8,'kalem',.3]),...Array.from({length:6},(_,i)=>[t[4]+1+i*1.5,'nal',.25])],
 ek(s,S,{ekle,tz,ales}){tz(0,-3,.4,7,.05,3.4);const a=i=>t[2]+1.6+i*.55;
  for(const v of[0,1,2,3,4,5])ekle('civi:'+v,CV.filter((_,i)=>i%6==v).map(p=>[p[0]*.95,2.79,0,p[1]*.95,CV.indexOf(p)]),.72,(i,T,y,k)=>{const L=CV.map((p,j)=>j).filter(j=>j%6==v),j=L[i];return[y+CV[j][1]*.95-.1,0,k*sm(a(j)-.1,a(j)+.15,T)*(1-sm(t[3]-.7,t[3],T))]});
  ekle('kamis',[[0,3,0]],.95,(i,T,y,k,r)=>{const u=Math.max(0,Math.min(15.9,(T-t[2]-1.6)/.55)),j=Math.floor(u),f=sm(.5,1,u-j),p=CV[j],q=CV[Math.min(15,j+1)];if(r){r[0]=lerp(p[0],q[0],f)*.95;r[1]=3.05+Math.sin((u-j)*3.14)*.7;r[2]=.2}return[y+lerp(p[1],q[1],f)*.95-.15,-.5,k*sm(t[2]+.6,t[2]+1.4,T)*(1-sm(t[2]+10.4,t[2]+11,T))]});
  for(const p of[[-3,4],[3,4],[-4.6,-1.4],[4.6,-1.4]])ales(p[0],p[1],t[5]-.4,S,.17,2.2)}})}

/* ---------- Mısır piramitleri ---------- */
{const t=[0,11,22.5,34,46,57],S=69,PX=1.5,PZ=-5;
FILMKUR('Mısır piramitleri',{S,zemin:'col',nehir:{yol:[[-18,13],[-11,10],[-10.4,0],[-12,-9],[-18,-14]],en:3.2},orman:[[-7.6,9,2.4,7,'hurmaa',.9],[-7.4,-8,2,5,'hurmaa',.9]],boya:(x,z)=>x<-6.6?'#8fa35a':0,
 b:[`nil:Taş taşıyan gemiler|nilgemi|3,1|0 -10.6 15 185;${t[1]} -10.6 4 182;${t[2]} -11 -5 190;${t[3]} -12.4 -14 200||sabityon;ara=1 5.4;gorun=-1 ${t[3]}`,
  `ciz:|misci|10,5|0 -6.8 4 100;${t[1]} -3 4 100;${t[1]+4} -2.4 3.4 180||ara=1.2 1.4;gorun=-1 ${t[2]}`,
  `tas:|misci:#e6d6b0|12,4|${t[1]} 7 6.6 200;${t[2]} 7 6.6 200||ara=1.5 1.7;vurus=${t[1]} ${t[2]};gorun=${t[1]-.5} ${t[2]}`,
  `kiz:Kızakla taş çekenler|kizakt|1|${t[2]-.5} -6.4 7.4 95;${t[3]} 6.6 6.2 95||sabityon;olcek=1.15;duzgun;gorun=${t[2]-.5} ${t[3]}`,
  `mim:Mimar Hemiunu|misirli|2,2|${t[3]} 8.6 4.6 220;${t[4]} 8.2 4.2 220||olcek=1.3;ara=1.4 1;gorun=${t[3]} ${t[4]}`,
  `rah:|misirli|8,2|${t[5]} 1.5 10 180;${S} 1.5 4.6 180||ara=1.5 1.5;gorun=${t[5]} 999`,`hlk:|misci|26,13|${t[5]} -2.4 9.6 170;${S} -2.4 9 170||ara=1 1.2;gorun=${t[5]} 999`],
 y:[[0,'Nil taşınca','Her yaz Nil taşar, tarlada iş durur. Binlerce kişi piramit için toplanır. Köle değil, karşılığını ekmek ve birayla alan işçilerdir.','nil','g'],
  [t[1],'2,3 milyon taş','Firavun Keops’un mezarı için ortalama iki buçuk tonluk taşlar kesilir. Yerel taş ocaktan, ak kireçtaşı ve granit Nil’den gemiyle gelir.','tas','o',0,undefined,24],
  [t[2],'Islak kumun sırrı','Taşlar kızakla çekilir. Yaklaşık 600 yıl sonraki bir mezar resminde kızağın önüne su döken biri görülür: nemli kum sertleşir, çekmek yarı yarıya kolaylaşır.','kiz','o',0,undefined,-22],
  [t[3],'Kat kat göğe','Taşların nasıl yukarı çıktığı hâlâ tartışılıyor, rampa kullanıldığı kabul edilir. Yapım yirmi yılı aşkın sürer, kenarlar şaşırtıcı ölçüde eşittir.','','k',0,[PX,-3],18],
  [t[4],'Taşların içindeki oda','Dar geçitler Büyük Galeri’ye, oradan granit mezar odasına çıkar. Lahit boş bulunmuştur. Firavunun sonsuz yaşama buradan gideceğine inanılır.','','o',0,[PX,-2],-8],
  [t[5],'3800 yıl boyunca en yüksek','Ak taşla kaplı piramit güneşte parlar. 146 metreyle yaklaşık 3800 yıl en yüksek yapı kalır. Antik Yedi Harika’dan ayakta olan yalnız odur.','','g',0,[0,-3],-14]],
 esya:[['tas:#dcc595',izg(4.6,4.6,4,3,1.6,1.5),1.7,t[1]-.4,t[2]+.5,'y',.25],['pirkes',[[PX,-3.4,0]],1.12,t[4]-.2,t[5],'y'],['pirbeyaz',[[PX,PZ,0]],1,t[5]-.2,999,'y'],['pirbeyaz:0',[[10.6,-8.6,0],[12.4,-1.6,0]],.52,t[5]+1.2,999,'y',1],['sfenks',[[-5,1.6,20]],.95,t[5]+2,999,'y']],
 ses:[...Array.from({length:22},(_,i)=>[t[1]+.4+i*.5,'cekic',.4]),...Array.from({length:9},(_,i)=>[t[2]+.6+i*1.2,'davul',.5]),[t[2]+3,'su',.6],[t[2]+7,'su',.6],...Array.from({length:10},(_,i)=>[t[3]+.5+i*1.05,'yikim',.16]),[t[5]+1,'nara',.5]],
 ek(s,S,{ekle,tz,bul}){const kz=bul('kiz');
  ekle('misci',Array.from({length:12},()=>[0,0,0]),1,(i,T,y,k,r)=>{const p=s.yer(kz,0,T),h=p[2],x=(i%2?1:-1)*.42,z=2.6+Math.floor(i/2)*.95;if(r){r[0]=p[0]+Math.cos(h)*x+Math.sin(h)*z;r[1]=p[1]-Math.sin(h)*x+Math.cos(h)*z;r[2]=h}return[y+Math.abs(Math.sin(T*5+i))*.06,.32,k*sm(t[2]-.5,t[2],T)*(1-sm(t[3]-.6,t[3],T))]});
  ekle('misci:#f3ead0:s',[[0,0,0]],1.1,(i,T,y,k,r)=>{const p=s.yer(kz,0,T),h=p[2];if(r){r[0]=p[0]+Math.cos(h)*1.2+Math.sin(h)*1.9;r[1]=p[1]-Math.sin(h)*1.2+Math.cos(h)*1.9;r[2]=h-1.5}return[y,0,k*sm(t[2]-.5,t[2],T)*(1-sm(t[3]-.6,t[3],T))]});
  for(let T=t[2]+.5;T<t[3];T+=.05){const p=s.yer(kz,0,T),h=p[2];s.ekle('kar',{t:T,o:.5,x:p[0]+Math.sin(h)*2+(rnd()-.5)*.7,y:1,z:p[1]+Math.cos(h)*2+(rnd()-.5)*.7,vy:-1.8,r:.35})}
  for(let j=0;j<13;j++)ekle('pirkat:'+j,[[PX,PZ,0]],1,(i,T,y,k)=>{const a=j<3?t[1]+1+j*3.2:t[3]+.3+(j-3)*1.02,q=sm(a,a+1,T);return[y-.05+j*.56+(1-q)*1.6,0,q>0&&T<t[5]+1.2?k*(T>t[4]-.4&&T<t[5]+9?1-sm(t[4]-.4,t[4]+.2,T):1):0]});
  // rampada taş çeken ekipler
  ekle('misci:#e6d6b0',Array.from({length:22},()=>[0,0,0]),.85,(i,T,y,k,r)=>{const u=(((T-t[3])*.085+i/22)%1+1)%1,c=PX-7.4+u*14,h2=sm(t[3],t[4],T)*3.4*u;if(r){r[0]=c;r[1]=PZ+6.6;r[2]=1.57}return[y+h2,0,k*sm(t[3]-.3,t[3]+.5,T)*(1-sm(t[4]-.7,t[4],T))*Math.min(1,u*8,(1-u)*8)]});
  for(let j=0;j<9;j++)ekle('tas:#c9ae78',[[PX-6.4+j*1.7,PZ+6.6,0]],2.4,(i,T,y,k)=>[y-1.5+sm(t[3],t[4],T)*3.4*(j+.6)/9,0,k*sm(t[3]-.3,t[3]+.4,T)*(1-sm(t[4]-.7,t[4],T))]);
  tz(PX,PZ+5.8,t[3],t[4]-1,.08,5)}})}
}
