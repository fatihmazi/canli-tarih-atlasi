// İlk Çağ filmleri, 2. bölüm: MÖ 2500 – MÖ 1259
{const{birles,B,Y,K,KON,insan}=Maket.ic,M=Maket.model,{sm,lerp,rnd,cl}=Maket,T3=THREE,TR=(r,k,a=6.3,n=22)=>new T3.TorusGeometry(r,k,6,n,a),
TN='#c98a3a',TK='#8a5a24',BZ='#3b3a40',halka=(n,r,x=0,z=0,o=0)=>Array.from({length:n},(_,i)=>{const a=(i+o)/n*6.2832;return[x+Math.sin(a)*r,z+Math.cos(a)*r,a*57.296+180]}),
izg=(a,b,nx,nz,dx,dz,y=0)=>Array.from({length:nx*nz},(_,i)=>[a+(i%nx)*dx,b+Math.floor(i/nx)*dz,y]),yay=(n,r,x,z,a0,a1,yn=1)=>Array.from({length:n},(_,i)=>{const a=(a0+(a1-a0)*i/(n-1))/57.296;return[x+Math.sin(a)*r,z+Math.cos(a)*r,a*57.296+(yn?180:0)]}),
dort=(c,w,h,dx,dz)=>[[-dx,dz,1],[dx,dz,-1],[-dx,-dz,-1],[dx,-dz,1]].map(([x,z,y])=>[B(w,h,w),c,x,h/2,z,0,0,0,y,h]),
adamk=(x,y,z,c,b=1,ek=[])=>[[B(.34*b,.8*b,.1),c,x,y,z],[K(.15*b,7),c,x,y+.55*b,z],[KON(.14*b,.4*b,6),c,x,y+.86*b,z],[B(.14*b,.5*b,.1),c,x-.1*b,y-.6*b,z],[B(.14*b,.5*b,.1),c,x+.14*b,y-.6*b,z],[B(.5*b,.09*b,.1),c,x+.3*b,y+.16*b,z,0,0,.3],...ek];
Object.assign(M,{
 gunesk:()=>birles([[TR(1.9,.16),TN,0,3.3,0],[TR(1.5,.06),TK,0,3.3,0],...[-1.2,-.6,0,.6,1.2].flatMap(x=>{const h=2*Math.sqrt(1.9*1.9-x*x)*.97;return[[B(.07,h,.07),TN,x,3.3,0],[B(h,.07,.07),TN,0,3.3+x,0]]}),...Array.from({length:7},(_,i)=>{const a=(i-3)*.3;return[K(.16,6),TN,Math.sin(a)*2.2,3.3+Math.cos(a)*2.2,0]}),...[-1,1].flatMap(x=>[[TR(.9,.12,2.2),TN,x*.9,1.3,0,0,0,x>0?-.5:1.4],[K(.2,6),TN,x*1.9,2.5,0]]),[B(.3,1,.24),TN,0,.9,0],[Y(1,1.2,.4,16),'#6e665a',0,.2,0]]),
 geyik:()=>birles([[B(.42,.5,1.2),TN,0,1.35,0],[B(.24,.7,.26),TN,0,1.85,.62,-.35],[B(.24,.26,.5),TN,0,2.25,.86],...[-1,1].flatMap(x=>[[B(.06,1.1,.06),TN,x*.28,2.85,.7,0,0,-x*.35],[B(.06,.5,.06),TN,x*.5,3,.7,0,0,-x*1.1],[B(.06,.45,.06),TN,x*.3,3.3,.7,0,0,x*.6]]),...[[-.15,.45],[.15,.45],[-.15,-.45],[.15,-.45]].map(([x,z])=>[B(.1,1.1,.1),TN,x,.65,z]),...[0,1,2].map(i=>[TR(.1,.03,6.3,10).rotateY(1.57),'#e9dfc0',.23,1.4,-.35+i*.35]),[B(.8,.14,1.5),'#6e665a',0,.07,0]]),
 firin:()=>birles([[Y(.8,1.15,1.5,12),'#a8683f',0,.75,0],[Y(.55,.7,.5,12),'#8a5434',0,1.7,0],[Y(.44,.44,.06,12),'#ff9a2a',0,1.96,0],[B(.5,.5,.3),'#ffb43a',0,.35,1],[B(.5,.24,1.5),'#7a5a42',0,.16,1.9],[B(.2,.1,1.5),'#ffc24a',0,.3,1.9],[B(1.2,.3,.9),'#8a7a66',0,.15,3],[Y(.34,.34,.06,14),'#ffb43a',0,.33,3],[Y(.1,.14,1.3,7),'#6b4a34',1.2,.4,0,0,0,1.4]]),
 kmezar:()=>birles([[B(6.4,.3,4),'#7a684a',0,.02,0],[B(5.6,.34,3.2),'#3a2c1e',0,.04,0],...[[-3.1,0,.4,4],[3.1,0,.4,4]].map(([x,z,w,d])=>[B(w,.6,d),'#9a9080',x,.3,z]),...[-1.9,1.9].map(z=>[B(6.4,.6,.4),'#9a9080',0,.3,z]),[B(1.5,.16,.5),'#d9cdb0',-.6,.3,.2],[K(.18,7),'#d9cdb0',.3,.34,.2],[B(.5,.05,.5),'#e9b949',.3,.4,.2],...[[-2.2,-.9],[-1.2,-1],[1.5,-.8],[2.2,.5]].map(([x,z])=>[K(.24,7),'#e9b949',x,.4,z]),...[-2.4,-1.4,1.3,2.3].map(x=>[B(.3,.3,4.4),'#6b4a2b',x,.72,0]),...[-2.4,-1.4,1.3,2.3].flatMap(x=>[[B(.4,.34,.3),'#efe6d0',x,1.02,2],[B(.9,.08,.08),'#d9cdb0',x,1.2,2]])]),
 tkale:()=>birles([[new T3.SphereGeometry(1,22,8,0,6.3,0,1.57).scale(5.4,1.6,4.4),'#b59f68',0,0,0],...[[-2.4,.6],[-.6,-.8],[1.4,.2],[2.6,-1.2],[-1.4,1.8],[.6,1.8],[-3,-1.2],[.4,-2.4]].map(([x,z],i)=>[B(1.3,1,1.1),i%2?'#d0b286':'#c2a276',x,1.7-Math.hypot(x/5.4,z/4.4)**2*1.2,z]),...[[-2.4,.6],[1.4,.2],[.6,1.8]].map(([x,z])=>[B(1.44,.12,1.24),'#8a6a44',x,2.24-Math.hypot(x/5.4,z/4.4)**2*1.2,z])]),
 // Mezopotamya
 sepet:()=>birles([[Y(.7,.5,.5,12),'#b08a4a',0,.25,0],[TR(.66,.08).rotateX(1.57),'#8a6a34',0,.5,0],[B(.5,.2,.7),'#f3ead6',0,.5,0],[K(.17,7),'#d9a47c',0,.66,.24]]),
 vergi:()=>birles([[B(1.9,.14,.9),'#8a6238',0,.8,0],...dort('#6b4a2b',.1,.76,.8,.34),[B(.5,.06,.4),'#b5764a',-.4,.9,0],[K(.16,6),'#e9c65a',.3,.95,.1],[K(.14,6),'#e9c65a',.5,.94,-.1],[K(.15,6),'#cfd3d6',.15,.94,-.2]]),
 stel:()=>birles([[B(1.9,.5,1.6),'#6e6a66',0,.25,0],[B(1.7,5,.9),BZ,0,3,0],[new T3.CylinderGeometry(.85,.85,.9,14,1,false,0,3.1416).rotateZ(1.57).rotateY(1.57),BZ,0,5.5,0],...Array.from({length:11},(_,i)=>[B(1.46,.035,.03),'#a8a4a0',0,.9+i*.3,.46]),...[-.45,-.15,.15,.45].map(x=>[B(.03,3.1,.03),'#8a8682',x,2.4,.46]),
  [B(.3,.9,.12),'#c9c4bc',-.45,4.9,.48],[K(.15,7),'#c9c4bc',-.45,5.5,.5],[B(.4,.08,.1),'#c9c4bc',-.2,5.1,.5],[B(.5,.5,.14),'#c9c4bc',.45,4.7,.48],[B(.3,.7,.12),'#c9c4bc',.45,5.15,.48],[K(.16,7),'#c9c4bc',.42,5.65,.5],[KON(.18,.3,6),'#c9c4bc',.42,5.9,.5],[TR(.14,.03,6.3,10),'#e9b949',-.02,5.3,.5]]),
 esek:()=>birles([[B(.36,.42,.9),'#8f8478',0,.78,0],[B(.22,.5,.24),'#8f8478',0,1.12,.48,.5],[B(.2,.22,.5),'#8f8478',0,1.36,.72],[B(.18,.16,.18),'#e3dccf',0,1.32,.98],[B(.06,.36,.07),'#7a7066',-.08,1.64,.52],[B(.06,.36,.07),'#7a7066',.08,1.64,.52],[B(.5,.1,.7),'#a8433a',0,1.02,-.05],[B(.3,.44,.62),'#c9a777',-.34,.86,-.05],[B(.3,.44,.62),'#b98a4a',.34,.86,-.05],...dort('#7a7066',.1,.6,.13,.34)]),
 mektup:()=>birles([[B(2.6,3.4,.6),'#c9935c',0,1.9,0],...Array.from({length:9},(_,i)=>[B(2.2-(i%3)*.3,.06,.04),'#7a4f2a',-(i%3)*.15,.6+i*.32,.32]),[B(1.4,.2,1),'#6e665a',0,.1,0]]),
 zarf:(s='1')=>birles([[B(1.5,3.8,.95),'#b5794a',0,1.9,0],[B(.1,3.8,.95),'#9a6238',-.72*s,1.9,0],...[.8,2,3.1].map(y=>[B(1.1,.5,.06),'#8a5430',0,y,.49]),...[.8,2,3.1].flatMap(y=>[-.3,0,.3].map(x=>[B(.12,.36,.05),'#d9a878',x,y,.53]))]),
 dokumat:()=>birles([[B(.12,2.3,.12),'#7a5a36',-1,1.15,0],[B(.12,2.3,.12),'#7a5a36',1,1.15,0],[B(2.3,.13,.13),'#7a5a36',0,2.2,0],[B(1.7,1.2,.05),'#a8433a',0,1.55,0],[B(1.7,.14,.06),'#e9c65a',0,1.8,0],[B(1.7,.14,.06),'#34608f',0,1.4,0],...[-.7,-.35,0,.35,.7].flatMap(x=>[[B(.03,.8,.03),'#f3ead6',x,.7,0],[Y(.1,.1,.1,7),'#b5683f',x,.28,0]])]),
 pazar:(c='#a8433a')=>birles([...[[-1,-.6],[1,-.6],[-1,.6],[1,.6]].map(([x,z])=>[B(.1,1.9,.1),'#7a5a36',x,.95,z]),[B(2.5,.08,1.7),c,0,1.95,0,.12],[B(2.1,.7,1),'#b08a5a',0,.35,.1],...[-.7,-.2,.3,.8].map((x,i)=>[B(.36,.24,.6),['#34608f','#e9c65a','#cfd3d6','#7b4a8c'][i],x,.82,.1])]),
 // Hitit
 aslank:()=>birles([...[-1,1].flatMap(x=>[[B(1.4,3.6,1.6),'#9a9486',x*1.9,1.8,0],[B(1.8,1.3,2),'#c9ab7c',x*2.1,4.2,0],[B(.95,1,.9),'#b5ae9c',x*1.9,2.1,.95],[B(.66,.6,.5),'#c9c2b0',x*1.9,2.3,1.5],[B(.4,.22,.2),'#5b5348',x*1.9,2.1,1.76],[B(.24,.9,.3),'#b5ae9c',x*1.9-.24,1.1,1.2],[B(.24,.9,.3),'#b5ae9c',x*1.9+.24,1.1,1.2]]),[new T3.TorusGeometry(1.25,.42,5,14,3.1416),'#9a9486',0,2.4,0],[B(5.8,.9,1.5),'#c9ab7c',0,4.4,0],...[-2.4,-1.2,0,1.2,2.4].map(x=>[B(.6,.5,1.5),'#b8986c',x,5.1,0]),[B(2,3,.2),'#5b3b22',0,1.5,-.5]]),
 hsur:()=>birles([[B(2.3,1,1.3),'#9a9486',0,.5,0],[B(2.3,1.5,1),'#cdb083',0,1.7,0],[B(2.36,.12,1.1),'#a98a5f',0,2.4,0],...[-.8,0,.8].map(x=>[KON(.3,.5,4),'#cdb083',x,2.7,0])]),
 hkule:()=>birles([[B(1.8,1.2,1.8),'#9a9486',0,.6,0],[B(1.7,2.9,1.7),'#cdb083',0,2.6,0],[B(1.9,.16,1.9),'#a98a5f',0,4.05,0],...[-.6,.6].flatMap(x=>[-.6,.6].map(z=>[KON(.36,.6,4),'#cdb083',x,4.4,z])),[B(.3,.6,.06),'#3a2c1e',0,2.9,.88]]),
 yazkaya:()=>birles([[B(10,4.6,1.6),'#a39c8c',0,2.3,-.6],[K(1.6,5),'#948d7d',-4.6,1.4,0],[K(1.9,5),'#948d7d',4.7,1.6,-.2],[K(1.5,5),'#a39c8c',2.4,4.5,-.6],[K(1.7,5),'#948d7d',-2.2,4.6,-.7],...Array.from({length:10},(_,i)=>adamk(-4.1+i*.72,1.5,.26,'#c9c2b0',.95)).flat(),...adamk(3.3,2.2,.3,'#d9d2c0',1.5),[B(1.6,.3,.2),'#b5ae9c',3.3,1,.3]]),
 htaht:()=>birles([[B(2.4,.5,2),'#7a7468',0,.25,0],[B(1.3,.8,1),'#8a4a2a',0,.9,-.2],[B(1.3,1.8,.24),'#a8683f',0,1.9,-.7],[Y(.5,.5,.1,16).rotateX(1.57),'#e9b949',0,2.5,-.54],...[-1,1].map(x=>[B(.34,.7,1.3),'#9a9486',x*.9,.85,.1]),...[-1,1].map(x=>[B(.36,.4,.4),'#b5ae9c',x*.9,1.3,.7])]),
 krali:()=>birles(insan('#3f6b8a','#a8432f',[[Y(.19,.18,.16,9),'#e9b949',0,1.44,0],[new T3.SphereGeometry(.2,9,6,0,6.3,0,1.9),'#2b1a12',0,1.3,-.04],[B(.36,.5,.12),'#2b1a12',0,1.1,-.16],[B(.3,.1,.36),'#e9b949',0,1.08,0],[new T3.ConeGeometry(.5,1.1,9,1,true),'#a8432f',0,.55,0]],{etek:.44,kusak:'#e9b949'})),
 muhur:()=>birles([[Y(1.5,1.5,.5,24).rotateX(1.57),'#b5794a',0,1.9,0],[TR(1.25,.09),'#8a5430',0,1.9,.28],[TR(.85,.06),'#8a5430',0,1.9,.28],...adamk(-.28,1.95,.3,'#7a4a28',.62),...adamk(.3,1.9,.3,'#7a4a28',.56),...Array.from({length:12},(_,i)=>{const a=i/12*6.283;return[B(.1,.2,.06),'#7a4a28',Math.sin(a)*1.05,1.9+Math.cos(a)*1.05,.28,0,0,-a]}),[B(1.3,.4,.9),'#6e665a',0,.2,0]]),
 gumus:()=>birles([[B(3.2,4,.3),'#cfd6da',0,2.5,0],[B(3.4,.16,.4),'#9aa4aa',0,4.5,0],[B(3.4,.16,.4),'#9aa4aa',0,.5,0],...Array.from({length:10},(_,i)=>[B(2.7-(i%4)*.2,.07,.04),'#6a747a',-(i%4)*.1,.95+i*.34,.17]),...[-1,1].map(x=>[Y(.36,.36,.08,14).rotateX(1.57),x>0?'#3b5fa3':'#b92f26',x*.7,4.1,.2]),[B(2,.4,1.2),'#7a5a36',0,.2,0]]),
 // Santorini
 volkan:()=>birles([[new T3.CylinderGeometry(1.1,5.2,5.4,15),'#6b5a50',0,2.5,0],[new T3.CylinderGeometry(1.12,2.2,1.7,15),'#54453e',0,4.4,0],[Y(.95,.95,.08,15),'#ff7a2a',0,5.22,0],[new T3.CylinderGeometry(5.1,6,.9,15),'#8f9a5a',0,.2,0]]),
 kaldera:()=>birles([[new T3.TorusGeometry(4.2,1,5,18,4.4).rotateX(1.57).scale(1,1.5,1),'#5b4c45',0,.5,0],[K(.8,6),'#3a302c',.2,.2,.3]]),
 dalgad:()=>birles([...Array.from({length:9},(_,i)=>{const h=2.4+Math.sin(i*1.9)*.5;return[[B(3.1,h,1.5),'#3f8fae',-12+i*3,h/2-.4,0],[new T3.CylinderGeometry(.62,.62,3.1,8).rotateZ(1.57),'#dff0f4',-12+i*3,h-.35,.55],[B(3.1,h*.7,1.6),'#5aa8c4',-12+i*3,h*.3-.3,1]]}).flat()]),
 evak:(c='0')=>birles([[B(1.5,1.3,1.4),['#efe6d2','#e0cba6'][+c],0,.65,0],[B(1,1,1),['#e0cba6','#efe6d2'][+c],.4,1.8,-.1],[B(.3,.66,.06),'#6b3a2c',-.2,.33,.72],[B(.24,.24,.06),'#3b5f7a',.45,.85,.72],[B(.24,.24,.06),'#3b5f7a',.4,1.9,.42],[B(1.6,.1,1.5),'#b5683f',0,1.34,0]]),
 // Uluburun
 tgemi:()=>birles([[B(1.9,.7,5),'#8a5a32',0,.5,0],[B(2.1,.16,5.2),'#a8743f',0,.9,0],[B(1.7,.7,1.2),'#8a5a32',0,.95,2.8,-.5],[B(1.7,.7,1.2),'#8a5a32',0,.95,-2.8,.5],[B(.14,4.4,.14),'#5b3b22',0,3,.2],[B(4,2.1,.06),'#efe2c2',0,3.7,.32],[B(4.2,.1,.1),'#5b3b22',0,4.8,.3],[B(4.2,.1,.1),'#5b3b22',0,2.65,.3],...[-1.4,-.9,-.4].flatMap(z=>[-.4,.4].map(x=>[B(.66,.16,.4),'#b5602f',x,1.05,z])),...[.9,1.5,2].map((z,i)=>[Y(.24,.16,.6,8),'#b5683f',i%2?.4:-.4,1.2,z])]),
 tbatik:()=>birles([[B(1.9,.7,5),'#5b4a38',0,.3,0,0,0,.35],[B(1.7,.7,1.2),'#4a3c2e',.1,.6,2.8,-.5,0,.35],[B(.14,3,.14),'#4a3c2e',1.6,.5,-.4,0,.4,1.3]]),
 kulce:()=>birles([...[0,1,2,3].flatMap(i=>[[B(1.1,.14,.66),'#b5602f',(i%2)*.14,.1+i*.17,0,0,(i%2)*.2],...[-.55,.55].flatMap(x=>[-.34,.34].map(z=>[B(.24,.13,.2),'#b5602f',x+(i%2)*.14,.1+i*.17,z,0,(i%2)*.2]))])]),
 camk:()=>birles([[Y(.34,.38,.2,12),'#2f6fb5',0,.1,0],[Y(.34,.38,.2,12),'#3fa8b5',.5,.1,.3],[Y(.34,.38,.2,12),'#5b3fa8',.1,.1,.62],[Y(.33,.37,.2,12),'#2f6fb5',.25,.3,.3]]),
 kupa2:()=>birles([[new T3.SphereGeometry(.55,10,8).scale(1,1.25,1),'#b5794a',0,.66,0],[Y(.3,.36,.3,10),'#a0623a',0,1.35,0],[TR(.34,.06).rotateX(1.57),'#8a5430',0,1.5,0]]),
 altinm:()=>birles([[new T3.SphereGeometry(.3,10,7).scale(1,.6,1.35),'#f0c23a',0,.5,0],[B(.5,.04,.05),'#9a7a1a',0,.67,0],[B(.05,.04,.6),'#9a7a1a',0,.68,-.1],[Y(.5,.6,.3,12),'#6e665a',0,.12,0],[TR(.3,.04,6.3,14),'#f0c23a',.9,.4,0],[Y(.24,.3,.5,9),'#f0c23a',-.9,.3,0],[KON(.1,1.3,7),'#f6f0e0',-.4,.3,.8,1.4]]),
 dalgic:()=>birles([[B(.34,.3,.8),'#22303a',0,0,0],[K(.17,8),'#22303a',0,.06,.52],[B(.24,.12,.06),'#8fd0e0',0,.06,.68],[Y(.13,.13,.6,8).rotateX(1.57),'#e9c23a',0,.26,-.02],[B(.1,.1,.6),'#22303a',-.1,-.04,-.62],[B(.1,.1,.6),'#22303a',.1,.05,-.62],[B(.2,.04,.4),'#e2752a',-.1,-.04,-1.02],[B(.2,.04,.4),'#e2752a',.1,.05,-1.02],[B(.08,.08,.5),'#22303a',.24,-.1,.4],[Y(.06,.06,.24,6).rotateX(1.57),'#ffe9a0',.24,-.1,.72]]),
 balikk:(c='#e2a03a')=>birles([[new T3.SphereGeometry(.2,8,6).scale(.5,1,1.6),c,0,0,0],[KON(.18,.3,4),c,0,0,-.42,1.57]]),
 bmbina:()=>birles([[B(3,6,.9),'#9fc0cc',0,3,0],...Array.from({length:9},(_,i)=>[B(3.04,.08,.94),'#e9eef0',0,.6+i*.62,0]),[B(5.4,1.1,2.4),'#e3e6e4',.6,.55,1],[new T3.SphereGeometry(.9,12,6,0,6.3,0,1.57).scale(1,.6,1),'#cfd6d8',2,1.1,1.2],...[-1.6,-1,-.4,.2,.8,1.4,2].map((x,i)=>[B(.04,1.3,.04),'#8a8f92',x-.6,.65,2.7]),...[-1.6,-1,-.4,.2,.8,1.4,2].map((x,i)=>[B(.36,.22,.03),['#c3342b','#34608f','#3f8f4a','#e9b949','#c3342b','#34608f','#3f8f4a'][i],x-.4,1.2,2.7])])});
const MZ='mezopotamyali',dumn=(s,x,y,z,a,b,n,o={})=>{for(let T=a;T<b;T+=n)s.ekle('duman',{t:T,o:3,x:x+(rnd()-.5)*(o.g||.5),y,z:z+(rnd()-.5)*(o.g||.5),vx:o.vx||.3,vy:o.vy||1.1,r:o.r||.4,kara:o.kara})};

/* ---------- Alacahöyük ---------- */
{const t=[0,10.5,22,33.5,45],S=57;
FILMKUR("Alacahöyük'ün",{S,zemin:'bozkir',orman:[[-13,-6,3.6,7,'agac',1.2],[13,6,3,6,'agac',1.2],[12.6,-8,3,5,'agac',1.1]],gece:[t[3]-.6,t[3]+1,t[4]-1,t[4]+.4],
 b:[`hlk:Hattiler|${MZ}:#9a4a3a|10,5|0 -9 5 60;${t[1]} -5.6 4.6 60||ara=1.2 1.3;gorun=-1 ${t[1]}`,`kyn:|koyun|8,4|0 9 7 260;${t[1]} 4.6 7.6 260||ara=1.2 1.2;gorun=-1 ${t[1]}`,
  `ust:Tunç ustası|neo:#8a5a36:#2b1a12:c|1|${t[1]} 3.4 4.6 250;${t[2]} 3.4 4.6 250||olcek=1.3;gorun=${t[1]-.5} ${t[2]};vurus=${t[1]+4} ${t[2]}`,`krk:|neo:#a8774a|4,2|${t[1]} -3.4 2.8 90;${t[2]} -3.4 2.8 90||ara=1.2 1.4;gorun=${t[1]-.5} ${t[2]};vurus=${t[1]} ${t[2]}`,`bey:Hatti beyi|krali|1|${t[1]} 5.8 6 240;${t[2]} 5.8 6 240||olcek=1.45;gorun=${t[1]} ${t[2]}`,
  `hay:|${MZ}:#9a4a3a|12,12|${t[2]} 0 8.6 180;${t[3]} 0 8.4 180||ara=1.15 1;gorun=${t[2]} ${t[3]}`,
  `ten:Cenaze alayı|${MZ}:#5b4a5a|14,2|${t[3]} -13 8 90;${t[3]+7} 0 8 90;${t[4]} 0 7.8 180||ara=1 1.1;gorun=${t[3]} ${t[4]}`,
  `kaz:1935 kazısı|isci|12,6|${t[4]} -3.4 4.6 180;${S} -3.4 4.4 180||ara=1.3 1.4;gorun=${t[4]} 999;vurus=${t[4]} ${S-3}`,`zyr:|cumerkek|5,5|${t[4]} 3.6 7.4 190;${S} 3.4 6.4 190||ara=1.2 1;gorun=${t[4]} 999`],
 y:[[0,'Hitit’ten önce Hattiler','Çorum’daki bu höyükte Hattiler yaşar. Bakıra kalay ya da arsenik katmayı, daha sert bir maden olan tuncu dökmeyi bilirler.','','g',0,[0,-1],14],
  [t[1],'Tunç akıyor','Körükle kızdırılan fırında maden erir, kil kalıba akıtılır. Ağızlarda dolaşan ateşli sıvı soğuyunca kurs, silah ya da kap olur.','','o',0,[.6,3],-22],
  [t[2],'Güneşi taşıyan kurs','Yuvarlak kafes güneşi, boynuzlar ve geyik doğayı düşündürür. Törenlerde sallandığında ses çıkardığı sanılır, asıl amacını kesin bilmiyoruz.','','o',0,[0,3.4],16],
  [t[3],'Altınla gömülen beyler','On dört zengin mezar bulunur: altın taçlar, tunç geyikler, demir bir hançer. Demir o çağda altından bile değerlidir.','','o',0,[0,3.4],-18],
  [t[4],'Ankara’nın simgesi','Türk Tarih Kurumu kazıyı 1935’te başlatır, Atatürk yakından destekler. Kursun büyük bir örneği bugün Ankara’da, Sıhhiye’de durur.','','k',0,[0,1],14]],
 esya:[['tkale',[[0,-6.4,0]],1.3,-9],['firin',[[0,1.4,0]],1.25,t[1]-.6,t[2],'y'],['canakc',[[-5,5,0],[5.4,3.4,60]],1.1,t[1],t[2]],['gunesk',[[0,3.4,0]],1.05,t[2]-.2,t[3],'y'],['geyik',[[-4.4,4.4,30],[4.4,4.4,-30]],1,t[2]+2,t[3],'y',1.4],['kmezar',[[0,3,0]],1.25,t[3]-.3,t[4],'y'],['gunesk',[[4.6,1.4,-20]],.8,t[4]+3,999,'d'],['mesale',[[-5.4,5.4,0],[5.4,5.4,0],[-5,.4,0],[5,.4,0]],1.2,t[3]-.6,t[4]]],
 zt:{'Ankara’nın simgesi':'1935'},ses:[...Array.from({length:12},(_,i)=>[t[1]+4+i*.6,'cekic',.5]),[t[2]+.5,'can',.5],...Array.from({length:9},(_,i)=>[t[3]+.6+i*1.1,'davul',.45])],
 ek(s,S,{ates,ales}){ales(0,1.4,t[1],t[2]-.3,.35,2.6);for(let T=t[1]+.5;T<t[2]-.5;T+=.05)s.ekle('kivilcim',{t:T,o:1,x:(rnd()-.5)*.6,y:2.7,z:1.4+(rnd()-.5)*.6,vx:(rnd()-.5)*2,vy:2.4,vz:(rnd()-.5)*2,gr:-3,r:.05});dumn(s,0,2.8,1.4,t[1],t[2],.14,{kara:1});for(const p of[[-5.4,5.4],[5.4,5.4],[-5,.4],[5,.4]])ales(p[0],p[1],t[3]-.4,t[4]-.5,.16,2.2)}})}

/* ---------- Urkagina ---------- */
{const t=[0,11,21.5,42,53],S=65,SH=[['evMezo',[[-9.6,-4,30],[-7,-8,20],[9.6,-4,-30],[7,-8,-20],[-11,.6,60],[11,.6,-60],[-4.6,-10.6,0],[4.6,-10.6,0]],1.35],['ziggurat',[[0,-8.6,0]],.95]];
FILMKUR('Urkagina',{S,par:t[2]+4.2,zemin:'kuru',orman:[[-13,7,3,6,'hurmaa',.9],[13,7,3,6,'hurmaa',.9]],gece:[t[4]-.6,t[4]+1,S+5,S+6],sabit:SH,
 b:[`tah:Vergi memurları|sumerli|4,2|0 3.2 2.4 270;${t[1]} 3.2 2.4 270||ara=1.1 1.3;gorun=-1 ${t[1]}`,`kyl:Sırada bekleyenler|${MZ}:#a8875a|12,2|0 -6 3.6 90;${t[1]} -2.2 3.4 90||ara=1.1 1.2;gorun=-1 ${t[1]}`,`kyn:|koyun|6,3|0 -3 6.4 90;${t[1]} 4.6 5.4 90||ara=1.2 1.1;gorun=-1 ${t[1]}`,
  `ur:Kral Urkagina|krali|1|${t[1]} 0 -1.6 0;${t[1]+4} 0 1 0;${t[3]} 0 1 0||olcek=1.6;gorun=${t[1]-.5} ${t[3]}`,`hal:|${MZ}|36,12|${t[1]} 0 9.6 180;${t[1]+4} 0 6.4 180;${t[3]} 0 6.2 180||ara=1.15 1.3;gorun=${t[1]} ${t[3]}`,
  `koc:|${MZ}:#8a7a5a|6,1|${t[3]} -12 4 90;${t[3]+6} -1.6 4 90;${t[4]} -1.4 4 90||ara=1 1.5;gorun=${t[3]} ${t[4]}`,`ann:Eve dönüş|koylukadin|6,1|${t[3]} 4 4 270;${t[3]+6} .6 4 270;${t[4]} .4 4 270||ara=1 1.5;gorun=${t[3]} ${t[4]}`,`cck:|kisi:cocuk|4,2|${t[3]} 6 6 270;${t[3]+5} .6 6.4 270;${t[4]} 0 6.4 200||ara=1.1 1;kisi;olcek=1.05;gorun=${t[3]} ${t[4]}`,
  `umm:Umma ordusu|sumerli|36,6|${t[4]} 15 5 270;${t[4]+5} 5 2 260;${S} 1 0 240||ara=1.1 1.3;gorun=${t[4]} 999`,`kac:|${MZ}|14,7|${t[4]} -2 2 270;${t[4]+6} -12 6 280;${S} -16 7 280||ara=1.1 1.3;gorun=${t[4]} 999`],
 y:[[0,'Ölüden bile vergi','Lagaş’ta koyun kırkan da boşanan da vergi öder, cenazesini gömenden arpa ve bira alınır. Memurlar tarlaya, kayığa el koyar.','','o',0,[.6,3],16],
  [t[1],'Halkın sesini duyan kral','Başa geçen Urkagina halkın önüne çıkar. Yetim ile dulun, güçlünün eline bırakılmayacağına söz verir.','','o',0,[0,2.4],-18],
  [t[2],'Yazıya geçen söz','Kurallar kil konilere yazılır. Bu metinler bilinen ilk yazılı toplumsal düzenlemelerden sayılır.','ur','k'],
  [t[3],'Özgürlüğün ilk yazılışı','Borcu yüzünden köle olanlar evine döner. Metindeki “amagi”, sözcük anlamıyla “anneye dönüş”, özgürlük için yazılmış bilinen en eski sözdür.','','o',0,[0,4],14],
  [t[4],'Kısa süren umut','Birkaç yıl sonra Umma kralı Lugalzagesi Lagaş’ı yakıp yıkar. Yazılı hukuk düşüncesi ise Ur-Nammu’ya, Hammurabi’ye uzanır.','','k',0,[0,-1],-16]],
 esya:[['vergi',[[1.6,2.6,90]],1.2,-9,t[1]],['cuval',[[4.6,.6],[5.4,1.2],[5,0]],.7,-9,t[1]],['mektup',[[-5.4,.4,30],[5.4,.4,-30]],0.87,t[2],t[4],'y']],
 ses:[[t[1]+4,'nara',.5],[t[3]+5.5,'nara',.4],[t[4]+1,'nara',1],[t[4]+3,'yikim',.8],[t[4]+6,'yikim',.8]],
 ek(s,S,{ates}){[[-9.6,-4],[-7,-8],[7,-8],[0,-7.6],[9.6,-4]].forEach(([x,z],i)=>ates(s,x,z,t[4]+2+i*1.1,S,1.5))}})}

/* ---------- Akadlar ---------- */
{const t=[0,11,22,34,45,55.5],S=66;
FILMKUR('Akadlar ve',{S,sakin:0,muzik:'hucum',zemin:'kuru',nehir:{yol:[[-18,11],[-11,9],[-10,1],[-12,-8],[-18,-13]],en:2.8},orman:[[-7.4,-7,2.2,5,'hurmaa',.9],[13,9,3,5,'hurmaa',.9]],sabit:[['surMezo',[[1.6,-5.4,0],[3.6,-5.4,0],[7.4,-5.4,0],[9.4,-5.4,0]],1.3],['kuleMezo',[[.4,-5.4],[4.8,-5.2],[6.2,-5.2],[10.6,-5.4]],1.4],['ziggurat',[[5.5,-10.6,0]],1.05],['evMezo',[[1.6,-8.6,0],[9.6,-8.8,0]],1.1]],
 b:[`sep:|sepet|1|0 -10.8 13.6 180;9 -9.9 3.4 190;${t[1]} -10 2.4 190||sabityon;olcek=1.3;gorun=-1 ${t[1]}`,`sut:Su taşıyıcı Akki|${MZ}:#a8875a|1|0 -5 4 270;7 -7.4 3.4 270;${t[1]} -7.4 3.2 270||olcek=1.35;gorun=-1 ${t[1]}`,
  `kis:Kiş kralı|krali|1|${t[1]} 2 1.4 0;${t[2]} 2 1.4 0||olcek=1.5;gorun=${t[1]-.5} ${t[2]}`,`sag:Genç Sargon|${MZ}:#a06d10|1|${t[1]} -4 5 60;${t[1]+5} .6 3 30;${t[2]} .6 3 30||olcek=1.5;gorun=${t[1]-.5} ${t[2]}`,`sry:|${MZ}|10,5|${t[1]} 2 6.6 180;${t[2]} 2 6.6 180||ara=1.3 1.2;gorun=${t[1]} ${t[2]}`,
  `akd:Akad ordusu|akadli|48,12|${t[2]} -1 11 150;${t[2]+5} 3 2.4 170;${t[2]+8} 5 -1.6 180 .8;${t[3]} 5.4 -3 180 .8;${t[4]} 4 3 200||ara=1 1.2;gorun=${t[2]-.4} ${t[4]}`,`urk:Uruk|sumerli|32,8|${t[2]} 5.5 -3.4 0;${t[2]+6} 5 -1.6 0;${t[3]} 7 -9 180|.7 ${t[2]+6} ${t[3]-1}|ara=1.1 1.2;gorun=${t[2]-.4} ${t[3]}`,
  `yem:|akadli|40,10|${t[3]} 1 7.6 180;${t[4]} 1 7.6 180||ara=1.15 1.4;duzgun;gorun=${t[3]} ${t[4]}`,`sg2:Kral Sargon|krali|1|${t[3]} 1 1.4 0;${t[4]} 1 1.4 0||olcek=1.7;gorun=${t[3]-.5} ${t[4]}`,
  `yur:Denizden denize|akadli|60,5|${t[4]} -12 9 90;${t[5]} 16 2 80||ara=1.1 1.2;gorun=${t[4]} ${t[5]}`,`kvn:|esek|10,2|${t[4]} -16 12 90;${t[5]} 10 9 90||ara=1.2 1.6;gorun=${t[4]} ${t[5]}`,
  `enh:Enheduanna|hatun|1|${t[5]} 1 1.6 0;${S} 1 1.6 0||olcek=1.7;gorun=${t[5]-.4} 999`,`kor:|koylukadin|12,6|${t[5]} 1 6.4 180;${S} 1 6.2 180||ara=1.3 1.4;gorun=${t[5]} 999`],
 ates:`akd>urk ${t[2]+2} ${t[2]+8} .09 ok;urk>akd ${t[2]+2} ${t[2]+7} .12 ok`,carpis:[[5,-2.4,t[2]+6.4,t[3]-.6,3.4]],
 y:[[0,'Sepetteki bebek','Efsaneye göre annesi onu ziftli bir sepetle ırmağa bırakır. Bir su taşıyıcısı bulup büyütür. Bu çocuk bir gün kral olacaktır.','','o',0,[-7.6,4.6],14],
  [t[1],'Sakilikten taht’a'.replace('’',''),'Sargon, Kiş kralının sarayında içki sunan görevlidir. Yönetimi ele geçirir, kendine “gerçek kral” anlamına gelen Sargon adını alır.','','o',0,[1.4,2.4],-20],
  [t[2],'Uruk’un kapısında','Sümer şehirlerini birleştirmiş olan Lugalzagesi’yi yener. Onu boynunda boyundurukla tapınağın kapısına götürdüğünü yazdırır.','akd','o',0,undefined,18],
  [t[3],'Her gün 5400 kişilik sofra','Yazıtında her gün önünde 5400 kişinin yemek yediği söylenir. Bu, bilinen ilk sürekli ordulardan birinin işareti sayılır.','','k',0,[1,5],-14],
  [t[4],'Körfezden Akdeniz’e','Ordusu Basra Körfezi’nden Akdeniz kıyılarına ulaşır. Farklı halkları tek yönetimde toplayan bilinen ilk imparatorluk kurulur.','yur','k'],
  [t[5],'Adı bilinen ilk yazar','Kızı Enheduanna, Ur’da başrahibe olur. Yazdığı ilahilere adını koyar. Dünyada adını bildiğimiz en eski yazar bir kadındır.','','o',0,[1,3],16]],
 esya:[['htaht',[[2,0,0]],.95,t[1]-.3,t[2]],['sofra',[[1,4.4,0]],1.2,t[3]-.2,t[4]],['otag',[[1,-1,0]],.9,t[3]-.3,t[4]],['mektup',[[-4,1.4,24]],1.23,t[5]+1,999,'y'],['lir',[[5.4,2.6,-20]],1.3,t[5]+2,999,'d'],['mesale',[[-1.4,-.6,0],[3.4,-.6,0]],1.2,t[5]]],
 ek(s,S,{ales}){for(const x of[-1.4,3.4])ales(x,-.6,t[5]+.5,S,.16,2.2);for(let T=0;T<t[1];T+=1.6)s.duy(T,'su',.4)}})}

/* ---------- Kültepe ---------- */
{const t=[0,11,22.5,34.5,46],S=58;
FILMKUR('Kültepe',{S,zemin:'bozkir',tepe:[[-12,-10,5,3.4],[13,-11,5,2.8]],orman:[[-13,2,3,5,'agac',1.1],[13,4,3,5,'agac',1.1]],gece:[t[4]-.6,t[4]+1,S+5,S+6],sabit:[['evHitit',[[-6,-7,0],[-3.4,-8,0],[-.6,-7.4,0],[2.2,-8.2,0],[5,-7.2,0],[-4.8,-10.4,0],[-1.6,-11,0],[3.6,-11,0],[7.6,-9,-20]],1.25]],
 b:[`krv:Asur kervanı|esek|22,2|0 -18 8 90;${t[1]-1} 4 6.4 90;${t[1]+5} 12 2 60||ara=1.1 1.7;gorun=-1 ${t[1]+4}`,`srg:|${MZ}:#7b4a8c|8,1|0 -15 9.6 90;${t[1]-1} 7 8 90;${t[1]+4} 13 5 60||ara=1 2.6;gorun=-1 ${t[1]+4}`,
  `tuc:Asurlu tüccarlar|${MZ}:#7b4a8c|6,3|${t[1]} -3 3.6 90;${t[2]} -3 3.6 90||ara=1.3 1.2;gorun=${t[1]} ${t[2]}`,`yer:Anadolulular|${MZ}:#9a4a3a|8,4|${t[1]} 3.4 3.8 270;${t[2]} 3.4 3.8 270||ara=1.3 1.2;gorun=${t[1]} ${t[2]}`,
  `oku:|${MZ}:#7b4a8c|1|${t[2]} 4.4 6 230;${t[3]} 4.4 6 230||olcek=1.45;gorun=${t[2]} ${t[3]}`,`kat:|katip|3,3|${t[2]} -4 6.6 60;${t[3]} -4 6.6 60||olcek=1.3;ara=1.6 1;gorun=${t[2]} ${t[3]}`,
  `dok:Dokuyan kadınlar|koylukadin|6,3|${t[3]} 0 4.2 180;${t[4]} 0 4.2 180||ara=3.4 3.6;olcek=1.1;gorun=${t[3]} ${t[4]}`,`yaz:Lamassi yazdırıyor|hatun|1|${t[3]} 6.6 6.4 240;${t[4]} 6.6 6.4 240||olcek=1.45;gorun=${t[3]} ${t[4]}`,`yzc:|katip|1|${t[3]} 5 7.4 60;${t[4]} 5 7.4 60||olcek=1.3;gorun=${t[3]} ${t[4]}`,
  `kac:|${MZ}:#9a4a3a|16,8|${t[4]} 0 -3 0;${t[4]+5} 2 8 10;${S} 4 15 10||ara=1.2 1.3;gorun=${t[4]} 999`],
 y:[[0,'Bin kilometrelik yol','Asurlu tüccarlar eşeklere kalay ve kumaş yükler. Dağları aşıp yaklaşık altı haftada Kayseri’deki Kaniş’e varırlar.','krv','g'],
  [t[1],'Karum: liman denen pazar','Kaniş’in alt şehrindeki ticaret mahallesine karum denir. Kalay ve kumaş verilir, gümüş ve altın alınır. Yerel beyler vergi alıp yolları korur.','','o',0,[0,3],18],
  [t[2],'Kilden zarf','Mektup kil tablete yazılır, ince bir kil zarfa konup mühürlenir. Açmak için zarfı kırmak gerekir. Yirmi bini aşkın tablet bulunmuştur.','','o',0,[0,4],-16],
  [t[3],'Hesap soran mektuplar','Asur’da kalan kadınlar kumaş dokuyup yollar. Lamassi kocasına parasının neden gelmediğini sorar. Dört bin yıllık aile sohbetini okuyabiliyoruz.','','o',0,[1,5],14],
  [t[4],'Ateşin sakladığı yazı','Şehir yanınca tabletler pişip sertleşir ve bugüne kalır. Anadolu’nun bilinen ilk yazılı belgeleri bunlardır, tarih çağları burada böyle başlar.','','k',0,[0,-3],-14]],
 esya:[['pazar:#a8433a',[[-5.4,.4,10]],1.3,t[1]-.3,t[2]],['pazar:#34608f',[[0,-.6,0]],1.3,t[1],t[2]],['pazar:#c98a2b',[[5.4,.4,-10]],1.3,t[1]+.3,t[2]],['terazi',[[.2,4,0]],.8,t[1]+2,t[2],'d'],['cuval',[[-6,3.4],[-6.8,2.8],[-6.4,4.2]],.7,t[1]+1,t[2]],
  ['mektup',[[0,3,0]],1.15,t[2]-.2,t[3],'y'],['dokumat',[[-3.4,2.4,0],[0,2.4,0],[3.4,2.4,0],[-3.4,6,0],[0,6,0]],1.15,t[3]-.3,t[4],'y'],['mektup',[[-7,4,30],[7,4,-30]],0.72,t[4]+4,999,'y']],
 ses:[...Array.from({length:14},(_,i)=>[1+i*.7,'nal',.25]),[t[2]+4.4,'yikim',.4],...Array.from({length:8},(_,i)=>[t[3]+1+i*1.2,'kalem',.35])],
 ek(s,S,{ekle,ates,tz}){for(const g of[-1,1])ekle('zarf:'+g,[[0,3,0]],1.15,(i,T,y,k,r)=>{const q=sm(t[2]+4.2,t[2]+6.4,T);if(r){r[0]=g*(.76*1.15+q*2.2);r[1]=3+q*.6}return[y-q*.1,-g*q*.5*0,k*sm(t[2]+.3,t[2]+1,T)*(1-sm(t[3]-.7,t[3],T))]});tz(0,3.4,t[2]+4.2,t[2]+5.6,.06,1.6);
  [[-6,-7],[-3.4,-8],[2.2,-8.2],[5,-7.2],[-1.6,-11]].forEach(([x,z],i)=>ates(s,x,z,t[4]+.6+i,S,1.3))}})}

/* ---------- Hammurabi ---------- */
{const t=[0,10.5,21.5,42.5,53.5,64],S=75;
FILMKUR('Hammurabi',{S,par:t[2]+4.2,zemin:'kuru',nehir:{yol:[[-18,12],[-12,10],[-11,0],[-13,-9]],en:2.8},orman:[[-8.4,9,2.2,5,'hurmaa',.9],[13,8,3,6,'hurmaa',.9]],sabit:[['ziggurat',[[6.6,-9.6,0]],1.25],['surMezo',[[-6.6,-7.4,0],[-4.2,-7.4,0],[2.6,-7.4,0]],1.4],['kuleMezo',[[-2.6,-7.2],[.9,-7.2]],1.6],['evMezo',[[-6,-10.4,0],[-3,-11,0],[11,-5,-40],[12,-1.6,-60]],1.25]],
 b:[`hlk:|${MZ}|16,4|0 -2 10 190;${t[1]} -.6 -3 180||ara=1.2 1.4;gorun=-1 ${t[1]}`,`ksm:|esek|4,2|0 4 11 200;${t[1]} 1.4 .6 190||ara=1.2 1.6;gorun=-1 ${t[1]}`,
  `hmr:Hammurabi|krali|1|${t[1]} -3.4 3.4 60;${t[3]} -3.4 3.4 60||olcek=1.7;gorun=${t[1]-.5} ${t[3]}`,`oyc:|neo:#a8774a:#2b1a12:c|2,2|${t[1]} 1.6 4 190;${t[2]} 1.6 4 190||olcek=1.15;ara=1.2 1;vurus=${t[1]} ${t[2]};gorun=${t[1]} ${t[2]}`,`din:|${MZ}|24,8|${t[1]} 0 8.6 180;${t[3]} 0 8.2 180||ara=1.25 1.3;gorun=${t[1]} ${t[3]}`,
  `yrg:Yargıç|${MZ}:#7b4a8c|1|${t[3]} 0 1.2 0;${t[5]} 0 1.2 0||olcek=1.5;gorun=${t[3]} ${t[5]}`,`soy:|${MZ}:#a06d10|3,3|${t[3]} -5 4.4 90;${t[3]+5} -3 4.2 90;${t[4]} -3 4.2 90||ara=1.1 1;gorun=${t[3]} ${t[4]}`,`kol:|neo:#8a7a66|3,3|${t[3]} 5 4.4 270;${t[3]+5} 3 4.2 270;${t[4]} 3 4.2 270||ara=1.1 1;gorun=${t[3]} ${t[4]}`,
  `suc:Suçlayan|${MZ}:#a8433a|1|${t[4]} -4.6 4 60;${t[4]+4} -2.4 3.6 60;${t[5]} -2.4 3.6 60||olcek=1.35;gorun=${t[4]} ${t[5]}`,`san:Sanık|${MZ}:#a8875a|1|${t[4]} 2.6 3.6 290;${t[5]} 2.6 3.6 290||olcek=1.35;gorun=${t[4]} ${t[5]}`,`izl:|${MZ}|14,7|${t[4]} 0 7.6 180;${t[5]} 0 7.4 180||ara=1.25 1.2;gorun=${t[4]} ${t[5]}`,
  `elm:|persli|8,2|${t[5]} 0 7 180;${t[5]+2} 0 7 180||gorun=${t[5]} ${t[5]+1}`,`zyr:Louvre ziyaretçileri|cumerkek|5,5|${t[5]+1} -1.6 9 180;${S} -1.6 6 180||ara=1.4 1;gorun=${t[5]+1} 999`,`zy2:|cagdaskadin|4,4|${t[5]+1} 1.6 10 180;${S} 1.6 7.2 180||ara=1.5 1;gorun=${t[5]+1} 999`],
 y:[[0,'Babil büyüyor','Küçük bir şehir olan Babil, Hammurabi’nin elinde Mezopotamya’nın başkenti olur. Ülke büyüdükçe herkesin bileceği kurallar gerekir.','','g',0,[0,-3],16],
  [t[1],'Kara taşa kazınan yasa','İki metreyi aşan sert bir taşa 282 kural kazınır. Tepesinde kral, güneş ve adalet tanrısı Şamaş’ın önünde durur.','','o',0,[0,3],-18],
  [t[2],'Herkesin göreceği yerde','Davası olan gelip taşı okutsun, hakkını öğrensin istenir.','','o',0,[0,4],12],
  [t[3],'Kime göre göze göz?','Soylunun gözünü çıkaranın gözü çıkarılır. Zarar gören halktan biriyse gümüş, köleyse yarı bedel ödenir. Yasa yazılıdır ama eşit değildir.','','o',0,[0,3],-16],
  [t[4],'Kanıtın nerede?','Suçlayan kanıt göstermek zorundadır, yalancı tanık ağır ceza alır. Yaptığı ev çöken usta da sorumludur. Bu düşünceler bugünkü hukukta yaşar.','','o',0,[0,3],18],
  [t[5],'Taşın yolculuğu','Elamlılar taşı ganimet olarak İran’daki Susa’ya götürür. 1901’de orada bulunur. Bugün Paris’te, Louvre Müzesi’ndedir.','','k',0,[0,2],-12]],
 esya:[['stel',[[0,2.4,0]],1.1,t[1]-.3,t[3],'y'],['terazi',[[0,3.4,0]],1,t[3]-.2,t[5],'y'],['ev',[[7,2.6,-30]],1.3,t[3],t[4]+5],['tas:#b8a67b',[[6.6,2.4],[7.6,3],[7,3.6],[8,2]],1.5,t[4]+5,t[5]],['stel',[[0,2,0]],1.1,t[5]+1,999,'d'],['samdan',[[-3.4,2.4,0],[3.4,2.4,0]],1.2,t[5]+2]],
 zt:{'Taşın yolculuğu':'1901'},ses:[...Array.from({length:16},(_,i)=>[t[1]+.6+i*.6,'cekic',.5]),[t[4]+5,'yikim',.8]],
 ek(s,S,{tz}){tz(7,2.8,t[4]+4.6,t[4]+6.6,.04,1.4);tz(0,2.6,t[5]+1.6,t[5]+2.6,.05,1.6)}})}

/* ---------- Hititler ---------- */
{const t=[0,11,22.5,33.5,45,56],S=68;
FILMKUR('Hititler ve',{S,zemin:'bozkir',tepe:[[-12.5,-8,5,3],[12.5,-9,5,3.4],[0,-15,6,2.6]],orman:[[-13,5,3.4,8,'agac',1.25],[13.4,4,3,7,'agac',1.25]],gece:[t[5]-.6,t[5]+1,S-5.5,S-4],
 sabit:[['aslank',[[0,-5.4,0]],1.1],['hsur',[[-5,-5.6,0],[-7.5,-5.8,4],[5,-5.6,0],[7.5,-5.8,-4]],1.1],['hkule',[[-3.6,-5.5],[3.6,-5.5],[-9.4,-6],[9.4,-6]],1],['evHitit',[[-5,-9.4,0],[-1.6,-10,0],[2,-9.6,0],[5.4,-9.6,0]],1.2]],
 b:[`ord:Hitit ordusu|hititli|30,3|0 0 12 180;${t[1]} 0 -2 180||ara=1.1 1.3;gorun=-1 ${t[1]}`,`arb:|savasar|3,1|0 5 14 190;${t[1]} 2.6 3 200||ara=1 3.4;gorun=-1 ${t[1]}`,
  `krl:Büyük kral|krali|1|${t[1]} 0 1 0;${t[3]} 0 1 0||olcek=1.65;gorun=${t[1]-.5} ${t[3]}`,
  `tav:Tavananna|hatun|1|${t[2]} 5 4 290;${t[2]+4} 2.2 1.6 340;${t[3]} 2.2 1.6 0||olcek=1.6;gorun=${t[2]-.5} ${t[3]}`,`elc:Elçiler|misirli|4,2|${t[2]} -1 9 180;${t[2]+5} -.6 5 180;${t[3]} -.6 5 180||ara=1.2 1.2;gorun=${t[2]} ${t[3]}`,
  `rah:|${MZ}:#9a4a3a|14,2|${t[3]} -12 7.4 90;${t[3]+7} -.6 7 90;${t[4]} -.4 7 180||ara=1.1 1.2;gorun=${t[3]} ${t[4]}`,
  `kat:Yıllık yazan kâtipler|katip|6,3|${t[4]} 0 5.4 180;${t[5]} 0 5.4 180||ara=1.9 1.7;olcek=1.25;gorun=${t[4]} ${t[5]}`,`kr2:|krali|1|${t[4]} -4.4 3.4 70;${t[5]} 4 3.4 90||olcek=1.6;gorun=${t[4]} ${t[5]}`,
  `gid:|${MZ}:#8a6a5a|18,3|${t[5]} 0 -2 0;${S-5} 3 12 10;${S-4} 3 15 10||ara=1.1 1.3;gorun=${t[5]} ${S-4}`,`gkg:|kagni|3,1|${t[5]} 2 2 0;${S-5} 6 13 20||ara=1 3;gorun=${t[5]} ${S-4}`,`kaz:|isci|8,4|${S-5} -2 2 180;${S} -2 1.8 180||ara=1.4 1.3;gorun=${S-5} 999;vurus=${S-5} ${S}`],
 y:[[0,'Kayaların üstündeki başkent','Çorum’da, derin vadilerin arasında Hattuşa yükselir. Altı taş, üstü kerpiç surların kapısını taştan aslanlar bekler.','','g',0,[0,-3],14],
  [t[1],'Kralı yargılayan meclis','Pankuş adlı mecliste soylular toplanır. Kral bir akrabasını öldürürse meclis onu uyarabilir, yargılayabilir. Kral bile kuralın üstünde değildir.','','o',0,[0,3],-16],
  [t[2],'Yönetimde kraliçe','Kraliçeye tavananna denir. Kral ölse bile görevi sürer, dinî törenleri yönetir, yabancı krallarla mektuplaşır, kendi mührünü kullanır.','tav','o'],
  [t[3],'Bin tanrılı ülke','Hititler aldıkları ülkelerin tanrılarını da benimser. Yazılıkaya’da tanrılar kayanın üstünde sıra sıra yürür.','','o',0,[0,3.6],12],
  [t[4],'Yenilgiyi de yazan tarih','Krallar yaptıklarını tanrılara hesap verir gibi yıl yıl yazdırır. Buna anal denir. Başarısızlıkların da yazılması onu tarih yazıcılığının öncüsü yapar.','kat','o'],
  [t[5],'Boşalan şehir','MÖ 1200 dolayında kuraklık, kıtlık ve saldırılar gelir, Hattuşa boşalır. Unutulan uygarlık 1906’da başlayan büyük kazıyla yeniden bulunur.','','k',0,[0,-1],-14]],
 esya:[['htaht',[[0,-.8,0]],1.1,t[1]-.3,t[3],'y'],['hititli',yay(9,5.2,0,.6,-68,68),1.1,t[1]-.2,t[2]],[MZ+':#a06d10',yay(13,6.9,0,.6,-66,66),1.1,t[1],t[2]],['muhur',[[-5,1.6,24]],1,t[2]+4,t[3],'d'],['yazkaya',[[0,2.4,0]],1.12,t[3]-.3,t[4],'y'],['mesale',[[-5.6,5,0],[5.6,5,0]],1.1,t[3],t[4]],['mektup',[[0,1.2,0]],1.23,t[4]-.2,t[5],'y']],
 zt:{},ses:[...Array.from({length:9},(_,i)=>[.5+i*1.1,'davul',.4]),...Array.from({length:10},(_,i)=>[t[4]+1+i,'kalem',.4]),[t[5]+2,'yikim',.6],[t[5]+4,'yikim',.6]],
 ek(s,S,{ates,ales}){for(const x of[-5.6,5.6])ales(x,5,t[3]+.6,t[4]-.6,.16,2.1);[[-5,-9.4],[2,-9.6],[5.4,-9.6],[-1.6,-10]].forEach(([x,z],i)=>ates(s,x,z,t[5]+1+i*.9,S-5,1.3))}})}

/* ---------- Santorini ---------- */
{const t=[0,10,20.5,31,41.5,52.5],S=64,VX=-4,VZ=-8.4;
FILMKUR('Santorini',{S,sakin:1,muzik:'huzun',zemin:'kuru',deniz:(x,z)=>{const a=5.6-z+Math.sin(x*.4)*.7,b=Math.hypot(x-VX,z-VZ)-6.2;return Math.min(a,b)},tepe:[[12,12,4,1.6],[-12,13,4,1.4]],gece:[t[2]-1,t[2]+.6,t[4]-1,t[4]+.6],
 b:[`gm:|gemi|3,1|0 8 -2 250;${t[1]} 3 0 260;${t[2]} 2 3 20||ara=1 3.4;sabityon;olcek=.62;gorun=-1 ${t[2]}`,`kac:Adadan kaçanlar|gemi|4,2|${t[1]} 1.6 -5 60;${t[2]} 13 1 70;${t[2]+5} 20 4 70||ara=3 2.6;sabityon;olcek=.62;gorun=${t[1]} ${t[2]+4}`,
  `ada:|${MZ}:#c8683f|8,4|0 .4 -5.6 60;${t[1]} .8 -5.6 60;${t[1]+6} 2 -5.2 70||ara=.8 .8;olcek=.7;gorun=-1 ${t[1]+5}`,
  `ces:Çeşme’deki köy|${MZ}:#3f6b7a|12,6|${t[2]} 1 9 190;${t[3]} 1 9 190;${t[3]+2.4} 1 9.4 10;${t[3]+6} 4 16 10||ara=1.3 1.2;gorun=${t[2]} ${t[3]+6}`,`kop:|kopek|1|${t[2]} 4 8.6 200;${t[3]+3} 4 9 200||olcek=1.1;gorun=${t[2]} ${t[3]+4}`,
  `ark:Kazı ekibi|isci|6,3|${t[4]} -1 9.4 180;${S} -1 9.2 180||ara=1.5 1.4;gorun=${t[4]} 999;vurus=${t[4]} ${S}`,`ar2:|cagdaskadin|3,3|${t[4]} 4.4 10.4 220;${S} 4.4 10.2 220||ara=1.4 1;gorun=${t[4]} 999`],
 y:[[0,'Ege’nin zengin adası','Thera, bugünkü Santorini, denizcilerin adasıdır. Akrotiri kentinde iki üç katlı evler, renkli duvar resimleri ve su tesisatı vardır.','','g',0,[-1,-4],16],
  [t[1],'Dağ uyanıyor','Sarsıntılar başlar, dağdan duman çıkar. Kentte neredeyse hiç insan kalıntısı bulunmaması, halkın zamanında kaçtığını düşündürür.','','k',0,[-1,-4],-18],
  [t[2],'Ada havaya uçar','Yanardağ insanlık tarihinin en büyük patlamalarından biriyle parçalanır. Kül bulutu göğü karartır, rüzgârla Anadolu’ya ulaşır.','','k',0,[-2,-3],12],
  [t[3],'Kıyıya yürüyen deniz','Dev dalgalar Ege kıyılarını vurur. Çeşme Bağlararası’nda evler yıkılır, art arda gelen dört dalganın izi kalır.','','k',0,[0,5],-14],
  [t[4],'Çeşme’de bulunan genç','Kazıda yıkıntının altında genç bir insan ile bir köpeğin kemikleri çıkar. 2021’de yayımlanan bu bulgu, o gün ölen bilinen ilk kişiyi gösterir.','','o',0,[0,9],16],
  [t[5],'Atlantis bu muydu?','Batan ada, Platon’un Atlantis öyküsüne esin vermiş olabilir, ama kanıtı yoktur. Patlamanın kesin yılı da bugün hâlâ tartışılıyor.','','g',0,[-1,-3],-14]],
 esya:[['evak:0',[[.4,-7.6,40],[-.6,-4.6,10],[1.2,-9.6,70],[-8.6,-6,-40]],.72,-9,t[2]+1],['evak:1',[[1,-6,50],[-2.4,-3.4,0],[-7.2,-3.8,-20]],.72,-9,t[2]+1.3],['evak:0',[[-3,10.6,10],[2.6,11.4,-10],[6.6,10,-20]],.95,-9,t[3]+4.6],['evak:1',[[-6,11,20],[0,12.6,0]],.95,-9,t[3]+5],['kaldera',[[VX,VZ,0]],1.1,t[2]+2.5,999,'y'],['tas:#b8a67b',[[-3,10.6],[-2.2,11],[2.6,11.4],[3.4,10.8],[-6,11],[0,12],[.6,10],[-4,9.4]],1.2,t[3]+4.6],['iskelek',[[-2.6,7.8,0],[0,7.8,0]],.8,t[4]+1]],
 zt:{'Çeşme’de bulunan genç':'2021','Atlantis bu muydu?':'2021'},ses:[[t[1]+.5,'yikim',.5],[t[1]+4,'yikim',.6],[t[1]+7.5,'yikim',.7],[t[2]+.5,'top',2],[t[2]+.9,'top',2],[t[2]+1.6,'yikim',1.6],[t[2]+4,'top',1.2],[t[3]+.4,'su',1],[t[3]+2.6,'su',1.2],[t[3]+4.4,'yikim',1.2],[t[3]+5,'su',1.4]],
 ek(s,S,{ekle,patla,ales}){ekle('volkan',[[VX,VZ,0]],1.05,(i,T,y,k)=>[y-.2-sm(t[2]+1,t[2]+3.4,T)*6.4+(T>t[1]&&T<t[2]?Math.sin(T*40)*.03:0),0,k]);
  dumn(s,VX,5.6,VZ,2,t[1],.3,{r:.4});dumn(s,VX,5.6,VZ,t[1],t[2]+.5,.06,{r:.7,vy:2.2,kara:1,g:1});
  for(let j=0;j<7;j++)patla(s,t[2]+.5+j*.3,VX+(rnd()-.5)*4,VZ+(rnd()-.5)*4,3);
  for(let T=t[2]+.4;T<t[2]+8;T+=.02){const a=rnd()*6.28,v=rnd()*2.6;s.ekle('duman',{t:T,o:4.4,x:VX+Math.cos(a),y:4+rnd()*2,z:VZ+Math.sin(a),vx:Math.cos(a)*v+.6,vy:3.6+rnd()*2.4,vz:Math.sin(a)*v+.5,r:1.1+rnd()*.7,kara:1})}
  for(let T=t[2]+.4;T<t[2]+7;T+=.03)s.ekle('kivilcim',{t:T,o:2.2,x:VX,y:5,z:VZ,vx:(rnd()-.5)*9,vy:7+rnd()*5,vz:(rnd()-.5)*9,gr:-8,r:.11});
  for(let T=t[2]+3;T<t[4];T+=.02)s.ekle('kar',{t:T,o:4,x:(rnd()-.5)*30,y:9,z:(rnd()-.5)*30,vx:.4,vy:-2.4,r:.5});
  for(let j=0;j<4;j++){const a=t[3]+.3+j*2.1;ekle('dalgad',[[0,-4,0]],1,(i,T,y,k,r)=>{const q=(T-a)/3.6;if(r){r[0]=1;r[1]=lerp(-4.5,j==2?12:10,Math.min(1,Math.max(0,q)))}return[.1+Math.sin(Math.min(1,Math.max(0,q))*3.14)*.5-sm(.82,1,q)*2.6,0,T>a-.2&&q<1.02?k*Math.min(1,(T-a+.2)*2):0]});for(let T=a+1.4;T<a+3.6;T+=.03)s.ekle('duman',{t:T,o:1,x:(rnd()-.5)*24,y:1.4,z:lerp(-4.5,10,(T-a)/3.6)+.8,vy:1.2,vz:1.6,r:.35})}}})}

/* ---------- Uluburun ---------- */
{const t=[0,10.5,21,32,43.5],S=56;
FILMKUR("Uluburun'da",{S,zemin:'tas',deniz:(x,z)=>-2.4-z+Math.sin(x*.5)*.6-Math.max(0,3.2-Math.hypot(x-6,z+6))*3,tepe:[[6.4,-6,2.6,4.4],[9.6,-4,3,3]],boya:(x,z)=>z>-1.2&&z<14?(Math.sin(x*1.3)+Math.cos(z*1.1)>.3?'#6f9aa0':'#7fa8a6'):0,gece:[t[1]-.8,t[1]+.6,S+5,S+6],
 b:[`gm:Kenanlı ticaret gemisi|tgemi|1|0 -15 -8 90;${t[1]} -4 -6.6 85;${t[1]+5.4} 2.2 -5.8 80||sabityon;gorun=-1 ${t[1]+9}`,`kiy:|${MZ}:#c98a2b|0,1|0 0 0 0||gorun=998 999`,`msh:|kadirga|0,1|0 0 0 0||gorun=998 999`].slice(0,1),
 y:[[0,'Kralların yükü','Gemi büyük olasılıkla Doğu Akdeniz’den, Ege’ye doğru yelken açar. Ambarında birkaç krallığa yetecek kadar mal vardır.','gm','g'],
  [t[1],'Burun, fırtına, karanlık','Kaş yakınındaki kayalık Uluburun’a çarpar ve batar. Yaklaşık elli metre derindeki dik yamaçta üç bin yılı aşkın süre bekler.','gm','o'],
  [t[2],'Deniz dibindeki hazine','On ton bakır ve bir ton kalay taşır: tam tunç yapmaya uygun oran. Mavi cam külçeler, fildişi, zeytin, nar ve baharat da vardır.','','o',0,[0,5],14],
  [t[3],'Nefertiti’nin mührü','Batıktan Mısır kraliçesi Nefertiti’nin adını taşıyan altın bir mühür ve dünyanın bilinen en eski kitaplarından, ağaçtan küçük bir defter çıkar.','','i',0,[0,5],-16],
  [t[4],'Kulaklı metal bisküviler','1982’de sünger avcısı Mehmet Çakır dipte böyle bir şey gördüğünü söyler. 22 binden fazla dalışla çıkarılanlar bugün Bodrum Kalesi’ndeki müzededir.','','o',0,[0,5],12]],
 esya:[['tbatik',[[0,1.6,70]],1.15,t[2]-.5,999],['kulce',[[-3,4.2,10],[-1.4,5.6,40],[.6,4.4,-20],[-4.4,6,80],[2.2,6.2,30]],1.1,t[2]-.4,999],['camk',[[3.6,4,0],[-.2,7,50]],1.1,t[2]-.3,999],['kupa2',[[4.6,2.4],[5.6,3.6],[-5,2.6],[-6,3.8]],1,t[2]-.3,999],['altinm',[[0,5.6,0]],1.7,t[3]-.2,t[4],'d']],
 zt:{'Kulaklı metal bisküviler':'1982'},ses:[[t[1]+.5,'top',.5],[t[1]+3,'top',.6],[t[1]+5.4,'yikim',1.3],[t[1]+7,'su',1.2],...Array.from({length:12},(_,i)=>[t[2]+i*2.8,'su',.3]),...[1,3,5].map(x=>[x,'su',.5])],
 ek(s,S,{ekle,bul}){const g=bul('gm');g.don=(i,T,y,k)=>{const q=sm(t[1]+5.4,t[1]+9,T);return[.25+Math.sin(T*1.8)*(T>t[1]?.22:.08)-q*4.6,Math.sin(T*1.3)*(T>t[1]?.16:.04)+q*.9,k]};
  for(let T=t[1];T<t[2]-.6;T+=.012)s.ekle('ok',{t:T,o:.5,x:(rnd()-.5)*30,y:8,z:(rnd()-.5)*26,vx:-2,vy:-15,vz:0,r:.45});for(let T=t[1]+5.2;T<t[1]+7;T+=.03)s.ekle('duman',{t:T,o:1.2,x:3+(rnd()-.5)*2,y:.6,z:-5.6+(rnd()-.5)*2,vx:(rnd()-.5)*3,vy:3,vz:(rnd()-.5)*3,r:.35});
  const bl=(tip,n,a,b,o)=>ekle(tip,Array.from({length:n},()=>[0,0,0]),o.k||1,(i,T,y,k,r)=>{const w=T*(o.h||.3)+i*(6.283/n)+i*.7,R=o.r+(i%3)*1.3;if(r){r[0]=Math.sin(w)*R+(o.x||0);r[1]=5+Math.cos(w)*R*.55;r[2]=w+1.57}return[(o.y||2)+Math.sin(T*.9+i*2)*.5+(i%2)*.7,0,k*sm(a-.3,a+.6,T)*(1-sm(b-.6,b,T))]});
  bl('balikk:#e2a03a',9,t[2],S+9,{r:4,h:.35,y:2.2});bl('balikk:#8fc3d6',12,t[2],S+9,{r:5.4,h:-.28,y:3});bl('dalgic',5,t[4],S+9,{r:3.2,h:.2,y:2.4,k:1.2});bl('dalgic',1,t[3]+1,t[4],{r:2.6,h:.3,y:2.2,k:1.2});
  for(let T=t[2];T<S;T+=.05)s.ekle('kivilcim',{t:T,o:2.6,x:(rnd()-.5)*13,y:.5,z:4+(rnd()-.5)*8,vy:1.4,vx:(rnd()-.5)*.3,r:.07})}})}

/* ---------- Kadeş Antlaşması ---------- */
{const t=[0,10.5,21,42.5,53.5],S=65;
FILMKUR('Kadeş Antlaşması',{S,par:t[2]+4.6,zemin:'avlu',orman:[[-13,-4,3,6,'agac',1.2],[13,-4,3,6,'hurmaa',.9]],boya:(x,z)=>Math.hypot(x,z-1)<5.4?((Math.floor(x/1.3)+Math.floor(z/1.3))%2?'#a93228':'#8f231c'):0,
 sabit:[['aslank',[[-9,-7.6,24]],.8],['hsur',[[-12.6,-5.4,40],[-5.6,-9.6,10]],.85],['tapinakMisirX',[],1],['sfenks',[[8.4,-5.6,-30]],.95],['pirbeyaz:0',[[12,-9.6,0]],.5],['dikme',[[5,-9,0]],1.2]].filter(q=>q[1].length),
 b:[`hit:Hitit elçileri|hititli|6,2|0 -12 5 90;${t[1]} -4.4 2.4 90;${t[3]} -4.4 2.4 90||ara=1.2 1.4;olcek=1.15;gorun=-1 ${t[3]}`,`mis:Mısırlılar|misirli|6,2|0 12 5 270;${t[1]} 4.4 2.4 270;${t[3]} 4.4 2.4 270||ara=1.2 1.4;olcek=1.15;gorun=-1 ${t[3]}`,
  `hak:III. Hattuşili|krali|1|0 -11 3 90;${t[1]} -2.2 1.6 90;${t[3]} -2.2 1.6 90||olcek=1.7;gorun=-1 ${t[3]}`,`ram:II. Ramses|kisi:firavun|1|0 11 3 270;${t[1]} 2.2 1.6 270;${t[3]} 2.2 1.6 270||olcek=1.75;kisi;gorun=-1 ${t[3]}`,
  `pud:Kraliçe Puduhepa|hatun|1|${t[3]} -3 4.4 60;${t[3]+4} 0 4 20;${t[4]} 0 4 20||olcek=1.75;gorun=${t[3]-.4} ${t[4]}`,`mek:|${MZ}:#9a4a3a|8,4|${t[3]} 0 8 180;${t[4]} 0 7.8 180||ara=1.3 1.2;gorun=${t[3]} ${t[4]}`,
  `dip:Dünya temsilcileri|cumerkek|10,5|${t[4]} -2.4 8 180;${S} -2.4 6.6 180||ara=1.3 1.3;gorun=${t[4]} 999`,`di2:|cagdaskadin|6,3|${t[4]} 3.6 8.4 190;${S} 3.4 7 190||ara=1.4 1.3;gorun=${t[4]} 999`],
 y:[[0,'İki yorgun dev','Kadeş’ten sonra on beş yıl kadar geçer. Doğuda Asur güçlenir. Hititler ile Mısır için barış artık savaştan kazançlıdır.','','g',0,[0,0],12],
  [t[1],'Gümüş üzerine yazılan söz','Metin gümüş levhalara yazılıp gönderilir. Diplomasi dili Akadcadır. Her iki taraf da barışı karşısındakinin istediğini yazar.','','o',0,[0,1.6],-16],
  [t[2],'Eşitler arasında barış','Taraflar birbirine “kardeşim” diye seslenir. Maddeler iki ülke için aynıdır.','','o',0,[0,1.6],14],
  [t[3],'Bir kraliçenin mührü','Antlaşmayı Kraliçe Puduhepa da kendi mührüyle onaylar. Sonra Ramses’le doğrudan mektuplaşır, kızının onunla evliliğini düzenler.','pud','o'],
  [t[4],'Üç bin yıl sonra New York','Hattuşa’da bulunan kil kopyası İstanbul’dadır. Büyütülmüş bir örneği, barışın simgesi olarak 1970’ten beri Birleşmiş Milletler binasındadır.','','k',0,[0,1],-14]],
 esya:[['gumus',[[0,.4,0]],1,t[1]-.2,t[3],'d'],['muhur',[[-4.4,2,24]],1.25,t[3]+2.4,t[4],'d'],['bmbina',[[0,-3.4,0]],1.35,t[4]-.2,999,'y'],['mektup',[[5.6,2,-20]],1.01,t[4]+3,999,'d']],
 zt:{'Üç bin yıl sonra New York':'1970'},ses:[...Array.from({length:8},(_,i)=>[.6+i*1.2,'davul',.45]),[t[3]+3.2,'muhur',1],[t[4]+4,'nara',.3]],ek(){}})}
}
