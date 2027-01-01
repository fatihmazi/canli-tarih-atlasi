// İlk Çağ filmleri, 3. bölüm: MÖ 1300 – MÖ 640
{const{birles,B,Y,K,KON,insan}=Maket.ic,M=Maket.model,{sm,lerp,rnd,cl}=Maket,T3=THREE,TR=(r,k,a=6.3,n=22)=>new T3.TorusGeometry(r,k,6,n,a),AL='#f0c23a',MZ='mezopotamyali',KY='#a39c8c',
izg=(a,b,nx,nz,dx,dz,y=0)=>Array.from({length:nx*nz},(_,i)=>[a+(i%nx)*dx,b+Math.floor(i/nx)*dz,y]),
yay=(n,r,x,z,a0,a1,yn=1)=>Array.from({length:n},(_,i)=>{const a=(a0+(a1-a0)*i/(n-1))/57.296;return[x+Math.sin(a)*r,z+Math.cos(a)*r,a*57.296+(yn?180:0)]}),
cz=(x1,y1,x2,y2,w,z=.3,c='#3a2c1e')=>[B(Math.hypot(x2-x1,y2-y1)+w*.6,w,.12),c,(x1+x2)/2,(y1+y2)/2,z,0,0,Math.atan2(y2-y1,x2-x1)],
lev=(L,c='#d9cba8')=>birles([[B(2.6,3.2,.5),c,0,1.9,0],[B(2,.34,1),'#8a7f6c',0,.17,0],...L]);
Object.assign(M,{
 altinpost:()=>birles([[Y(.34,.55,3.6,8),'#5b3b22',0,1.8,0],[K(1.5,7),'#4f7a3a',-.3,4.4,-.2],[K(1.1,7),'#5f8a44',1,4,.3],[B(2.6,.26,.26),'#5b3b22',.9,3,.3,0,0,.2],[B(1.3,1.5,.24),AL,1.3,2.1,.5],[B(.34,.7,.2),AL,.8,1.2,.5,0,0,.2],[B(.34,.7,.2),AL,1.8,1.2,.5,0,0,-.2],[K(.3,7),AL,1.3,3,.6],...[-1,1].map(x=>[TR(.2,.06,4,9),'#c9962a',1.3+x*.34,3.1,.6])]),
 ejder:()=>birles([...Array.from({length:16},(_,i)=>{const a=i*.5,r=2-i*.04;return[K(.42-i*.008,7),i%2?'#3f6b3a':'#4f7f48',Math.sin(a)*r,.4+(i>10?(i-10)*.34:0),Math.cos(a)*r]}),[B(.6,.44,.9),'#3f6b3a',1.8,2.7,.5],[B(.4,.12,.5),'#b92f26',1.8,2.5,1],[K(.09,5),'#ffd34a',1.6,2.95,.8],[K(.09,5),'#ffd34a',2,2.95,.8],...[0,1,2,3].map(i=>[KON(.14,.4,4),'#2b4a28',1.8,3-i*.1,.3-i*.3])]),
 postdere:()=>birles([[B(1.7,.16,1.1),'#e9dcb8',0,.3,0],[B(1.8,.14,.14),'#6b4a2b',0,.26,.6],[B(1.8,.14,.14),'#6b4a2b',0,.26,-.6],...Array.from({length:16},(_,i)=>[K(.07,5),AL,-.7+(i%6)*.28,.42,-.4+(i*.37%1)*.8])]),
 // Fenike
 sedir:()=>birles([[Y(.2,.34,3.4,7),'#5b3b22',0,1.7,0],...[[1.9,1.5],[2.6,1.3],[3.3,1],[3.9,.6]].map(([y,r],i)=>[Y(r*.75,r,.24,9),i%2?'#3f6b4a':'#4a7a54',(i%2?.2:-.2),y,0])]),
 salyan:()=>birles([[new T3.SphereGeometry(.7,10,8).scale(1,.9,1.3),'#c9a8b0',0,.7,0],[KON(.3,1.5,8),'#b58a98',0,.8,-1.3,-1.57],[TR(.45,.14,5,12).rotateY(1.57),'#a8708a',.3,.9,.2],...[0,1,2,3,4].map(i=>[KON(.1,.4,5),'#e3c6cc',Math.sin(i*1.3)*.5,1.4,-.5+i*.3]),[B(.5,.1,.7),'#7b2d6b',.1,.1,.9]]),
 boyakaz:()=>birles([[Y(.9,.7,.9,14),'#8a7f72',0,.45,0],[Y(.78,.78,.06,14),'#7b1f6b',0,.9,0],[B(.12,2.2,.12),'#6b4a2b',-1.1,1.1,0],[B(.12,2.2,.12),'#6b4a2b',1.1,1.1,0],[B(2.4,.1,.1),'#6b4a2b',0,2.2,0],[B(1.7,1.1,.06),'#8f2a7a',0,1.65,0]]),
 harf:(k='0')=>lev([[cz(-.6,1.1,0,3,.2),cz(.6,1.1,0,3,.2),cz(-.34,1.8,.34,1.8,.18)],
  [cz(-.7,2.7,-.3,1.7,.18),cz(.7,2.7,.3,1.7,.18),cz(-.3,1.7,.3,1.7,.18),cz(-.3,1.7,0,1,.18),cz(.3,1.7,0,1,.18),[K(.08,5),'#3a2c1e',-.12,1.5,.32],[K(.08,5),'#3a2c1e',.12,1.5,.32]],
  [cz(-.8,1.9,.7,2.8,.2),cz(-.8,1.9,.7,1,.2),cz(.2,3.1,.2,.8,.2)],
  [cz(-.5,1,-.5,3,.2),cz(-.5,3,.3,2.7,.18),cz(.3,2.7,-.5,2.1,.18),cz(-.5,2.1,.4,1.6,.18),cz(.4,1.6,-.5,1,.18)]][+k],['#cfd3c6','#d9b98a','#cbb5c9','#cfd3c6'][+k]),
 // Urartu
 vankale:()=>birles([...[[-6,2.6],[-3.6,3.6],[-1.2,4],[1.2,4.2],[3.6,3.7],[6,2.6]].flatMap(([x,h],i)=>[[new T3.CylinderGeometry(1.5,2.4,h,6),i%2?'#a89c86':'#b8ab94',x,h/2,0],[B(2.5,.9,1.5),'#c9a777',x,h+.4,0],[B(.5,.4,1.5),'#b08a5a',x-.8,h+1,0],[B(.5,.4,1.5),'#b08a5a',x+.4,h+1,0]]),[B(1.8,2.2,1.8),'#c9a777',0,5.2,0],[B(1.9,.2,1.9),'#8a4a2a',0,6.4,0],...[-3.6,1.2,3.6].map(x=>[B(.5,.8,.1),'#3a2c1e',x,1.5,2.1]),...[0,1,2].map(i=>[B(1.6-i*.1,.04,.05),'#6e6452',-1.2,1.2+i*.3,2.14])]),
 kazanu:()=>birles([[new T3.SphereGeometry(1,14,8,0,6.3,1.2,2).scale(1,.9,1),'#b5762a',0,2.1,0],[TR(.96,.1).rotateX(1.57),'#d9963a',0,2.45,0],...[0,1,2,3].flatMap(i=>{const a=i*1.571+.4,x=Math.sin(a),z=Math.cos(a);return[[B(.3,.34,.44),'#d9963a',x*1.1,2.5,z*1.1,0,a],[KON(.06,.34,5),'#e9b95a',x*1.1+z*.16,2.8,z*1.1-x*.16],[KON(.06,.34,5),'#e9b95a',x*1.1-z*.16,2.8,z*1.1+x*.16]]}),...[0,1,2].map(i=>{const a=i*2.094;return[B(.13,1.7,.13),'#8a5a24',Math.sin(a)*.8,.85,Math.cos(a)*.8]}),[TR(.8,.05).rotateX(1.57),'#8a5a24',0,.7,0]]),
 kanalt:()=>birles([[B(2.2,.5,2),'#a39c8c',0,.3,0],[B(2.24,.1,1),'#4fb0cc',0,.56,0],[B(2.2,.3,.3),'#b8b09c',0,.65,.7],[B(2.2,.3,.3),'#b8b09c',0,.65,-.7]]),
 bag:()=>birles([[B(.08,.8,.08),'#6b4a2b',0,.4,0],[K(.34,6),'#5f8a44',0,.85,0],[K(.13,5),'#6b2d6b',.2,.6,.2],[K(.13,5),'#6b2d6b',-.16,.55,.24]]),
 // Frig
 fanit:()=>birles([[B(7,6.4,2),'#c2b394',0,3.2,-.8],[K(1.8,5),'#b3a485',-3.4,1.4,-.4],[K(2,5),'#b3a485',3.5,1.6,-.6],[B(5,4.6,.2),'#d6c8a6',0,2.5,.25],[new T3.ConeGeometry(3.5,1.5,4,1).rotateY(.785).scale(1,1,.06),'#d6c8a6',0,5.5,.25],[B(.9,1.5,.1),'#4a3f30',0,1,.36],...[0,1,2,3,4].flatMap(i=>[0,1,2,3].map(j=>[B((i+j)%2?.62:.2,(i+j)%2?.14:.6,.08),'#9c8c6c',-1.84+i*.92,1.8+j*.72,.38])).filter(q=>!(Math.abs(q[2])<.5&&q[3]<2.1)),[TR(.4,.1,6.3,14),'#9c8c6c',0,6.4,.25]]),
 fmezar:()=>birles([...[0,1,2,3,4].flatMap(r=>[[B(5,.36,.36),r%2?'#8a5a32':'#7a4f2b',0,.2+r*.38,-1.8],[B(.36,.36,3.6),r%2?'#8a5a32':'#7a4f2b',-2.5,.2+r*.38,0],[B(.36,.36,3.6),r%2?'#8a5a32':'#7a4f2b',2.5,.2+r*.38,0]]),[B(2.6,.3,1),'#6b4226',-.9,.3,-.7],[B(2.2,.16,.7),'#b92f5a',-.9,.5,-.7],[B(1.5,.2,.4),'#d9c9a8',-.9,.62,-.7],[K(.2,7),'#d9b48c',-1.8,.68,-.7],...[[1.2,-1],[1.9,-.5],[1.3,0]].flatMap(([x,z])=>[[Y(.34,.2,.34,10),'#c98a3a',x,.9,z],[B(.7,.08,.7),'#5b3b22',x,.7,z],[Y(.05,.05,.7,5),'#5b3b22',x,.35,z]])]),
 altinsofra:()=>birles([[B(3,.16,1.3),AL,0,1,0],...[[-1.3,.5],[1.3,.5],[-1.3,-.5],[1.3,-.5]].map(([x,z])=>[B(.16,1,.16),'#c9962a',x,.5,z]),[new T3.SphereGeometry(.26,8,6),AL,-.8,1.3,0],[Y(.2,.1,.36,8),AL,.1,1.26,.2],[B(.6,.2,.4),AL,.7,1.18,-.1],[K(.17,6),AL,-.3,1.24,-.3],[K(.17,6),AL,1.1,1.24,.3]]),
 midas:(k='0')=>birles(insan('#6d3a7a','#a8433a',[[KON(.2,.42,8),'#a8433a',0,1.52,-.02,-.2],[K(.1,6),'#a8433a',0,1.7,.1],[B(.34,.3,.12),'#2b1a12',0,1.16,-.13],[new T3.SphereGeometry(.15,8,6).scale(1,1.15,.6),'#3a2416',0,1.12,.12],...(k=='1'?[-1,1].map(x=>[B(.1,.5,.14),'#a89c8c',x*.22,1.62,0,0,0,-x*.3]):[])],{etek:.4,kusak:AL})),
 // Asur
 lamassu:()=>birles([[B(1.2,1.5,3),'#cdbf9f',0,1.9,-.3],[B(1.1,1.5,.9),'#cdbf9f',0,3,1],[B(.7,.9,.7),'#d9cdb0',0,4,1.2],[B(.64,.9,.24),'#4a4038',0,3.5,1.6],[Y(.38,.42,.8,10),'#b8a67b',0,4.8,1.15],[TR(.4,.07).rotateX(1.57),'#8a7a54',0,4.7,1.15],...[-.4,.4].flatMap(x=>[[B(.4,1.5,.4),'#cdbf9f',x,.75,1],[B(.4,1.5,.4),'#cdbf9f',x,.75,-1.5]]),...[-1,1].flatMap(x=>[0,1,2,3].map(i=>[B(.1,.34,2-i*.2),i%2?'#b8a67b':'#d9cdb0',x*.66,2+i*.36,-.3-i*.16,.35])),[B(1.7,.3,3.8),'#8a7f6c',0,.1,-.2]]),
 raf:()=>birles([[B(4.4,3.8,.2),'#8a6238',0,1.9,-.5],...[0,1,2,3,4].map(i=>[B(4.4,.12,1.1),'#7a5230',0,.1+i*.92,0]),...[-2.2,2.2].map(x=>[B(.14,3.8,1.1),'#7a5230',x,1.9,0]),...Array.from({length:44},(_,i)=>[B(.3,.5+((i*7)%3)*.07,.12+((i*5)%3)*.04),['#c98f58','#b57a48','#d9a878'][i%3],-1.95+(i%11)*.39,.48+Math.floor(i/11)*.92,.05+((i*3)%4)*.07,0,0,((i*7)%5-2)*.03])]),
 aslanh:()=>birles([[B(.5,.56,1.3),'#c99a4a',0,.95,0],[K(.5,8),'#7a4a22',0,1.2,.66],[B(.4,.4,.4),'#d9ac5a',0,1.25,1],[B(.24,.2,.2),'#e9c88a',0,1.14,1.24],[B(.07,.07,.9),'#c99a4a',0,1.3,-.9,-.5],...[[-.17,.45,1],[.17,.45,-1],[-.17,-.45,-1],[.17,-.45,1]].map(([x,z,y])=>[B(.15,.75,.15),'#b98a3f',x,.38,z,0,0,0,y,.75])]),
 // Lidya
 sikke:()=>birles([[Y(2,2,.5,26).rotateX(1.57).scale(1,.94,1),'#e3b53a',0,2.3,0],[TR(1.75,.08,6.3,28),'#b8862a',0,2.3,.27],[B(1.1,.9,.2),'#f0cc5a',-.1,2.4,.3],[B(.7,.5,.2),'#f0cc5a',.6,2.1,.32],[B(.7,.2,.2),'#f0cc5a',.5,1.7,.3,0,0,-.2],[K(.1,6),'#7a5a1a',.25,2.6,.44],...[0,1,2,3,4].map(i=>[B(.16,.7,.16),'#d9a830',-.7+i*.14,2.9-i*.05,.3,0,0,.9-i*.35]),[B(.3,.3,.2),'#f0cc5a',-.3,3.1,.3],[B(.12,.2,.14),'#f6efdc',.7,1.86,.42],[B(1.8,.3,1.2),'#8a7f6c',0,.12,0]]),
 darphane:()=>birles([[B(1.1,.9,1.1),'#6b4a2b',0,.45,0],[Y(.3,.34,.24,12),'#55504a',0,1,0],[Y(.2,.2,.07,12),AL,0,1.14,0],[Y(.12,.12,.7,8),'#6e6a62',0,1.5,0],...Array.from({length:12},(_,i)=>[Y(.14,.14,.05,9),i%3?AL:'#d9dde0',1+(i%4)*.24,.06+Math.floor(i/4)*.06,.2+(i%3)*.2])]),
 altinyig:()=>birles([...Array.from({length:40},(_,i)=>{const a=i*2.4,r=Math.sqrt(i/40)*1.3;return[Y(.17,.17,.06,9),i%4?AL:'#e9eef0',Math.sin(a)*r,.08+(1.3-r)*.5,Math.cos(a)*r,.3*Math.sin(i),0,.3*Math.cos(i*2)]})]),
 // Derinkuyu
 peri:(k='0')=>birles([[new T3.ConeGeometry(1.2,4.2,9),'#e3d3b0',0,2.1,0],[new T3.SphereGeometry(.62,8,6).scale(1,.7,1),'#8a7a6c',0,3.9,0],...(k=='1'?[[B(.4,.7,.1),'#3a2c1e',0,.5,1.02,-.25],[B(.24,.26,.1),'#3a2c1e',.2,1.7,.72,-.25]]:[])]),
 yeralti:()=>{const F=[0,1.55,3.1,4.65],O=[];F.forEach((y,f)=>{O.push([B(12.6,.34,2.6),'#d9c8a0',0,y+.1,-.2]);[-5,-2.6,-.1,2.5,5].forEach((x,i)=>{if((i+f)%2||f==0)O.push([B(.5,1.3,2.5),'#cdbb92',x+((f*.7)%1)*.6,y+.85,-.25])})});
  return birles([[B(13,6.5,.5),'#b8a67b',0,3.2,-1.7],...O,[B(12.9,.5,3),'#c9b787',0,6.4,-.2],[B(13,.3,3.2),'#a9b06a',0,6.75,-.2],[B(.7,6.6,.8),'#4fa0b8',6.1,3.1,-.6],...[1,2,3].map(i=>[B(.5,.1,2),'#a8946a',-4+i*2.4,i*1.55-.1,.3,0,1.57,.6]),...[[-3.6,.3],[1.2,1.85],[-1.4,3.4],[3.6,4.95]].map(([x,y])=>[new T3.SphereGeometry(.2,8,6),'#b5683f',x,y+.15,.2]),...[[-5.9,.3],[3.9,1.85],[-4.3,3.4]].map(([x,y])=>[B(.5,.34,.5),'#e0b94a',x,y+.16,.1])])},
 yuvtas:()=>birles([[Y(.85,.85,.34,20).rotateX(1.57),'#a8977a',0,.85,0],[Y(.14,.14,.4,8).rotateX(1.57),'#3a2c1e',0,.85,0]]),
 duvardel:()=>birles([[B(2,3,.5),'#e6d5b0',-2.1,1.5,0],[B(2,3,.5),'#e6d5b0',2.1,1.5,0],[B(6.2,.7,.5),'#e6d5b0',0,3.3,0],[B(2.3,3,.1),'#1c1410',0,1.5,-.2],...[[-.9,.2],[.3,.24],[.9,.16],[-.2,.5]].map(([x,y],i)=>[B(.5,.36,.5),'#d3bf96',x,y,.5+(i%2)*.4,i,i*.7])])});
const dumn=(s,x,y,z,a,b,n,o={})=>{for(let T=a;T<b;T+=n)s.ekle('duman',{t:T,o:o.o||3,x:x+(rnd()-.5)*(o.g||.5),y,z:z+(rnd()-.5)*(o.g||.5),vx:o.vx||.3,vy:o.vy||1.1,r:o.r||.4,kara:o.kara})};

/* ---------- Argonotlar ---------- */
{const t=[0,10.5,21,32,43.5],S=55;
FILMKUR('Argonotlar',{S,zemin:'cayir',deniz:(x,z)=>-1.2-x*.18-z+Math.sin(x*.5)*.7,orman:[[11,2,4.4,14,'agac',1.35],[-11,10,4,10,'agac',1.35]],tepe:[[13,-4,4,2.6]],gece:[t[2]-.8,t[2]+.6,t[3]-1,t[3]+.4],
 b:[`arg:Argo|kadirga|1|0 -16 -5 90;${t[1]} -4 -7 80;${t[2]} 3.4 -6 95;${t[3]} 3.4 -6 95;${t[3]+9} -14 -8 270||sabityon;olcek=1.05;gorun=-1 ${t[3]+9}`,
  `ias:İason|hoplit:#8f231c|1|${t[1]} 3 -1 20;${t[2]} 1 3 90;${t[2]+7} 3 4.4 90;${t[3]} 1 0 320||olcek=1.5;gorun=${t[1]} ${t[3]+1}`,`ark:Argonotlar|hoplit:#34608f|10,5|${t[1]} 1 -.4 20;${t[1]+5} 0 2.6 60;${t[2]} -2 4.6 70;${t[3]} -1 1 330||ara=1.2 1.2;gorun=${t[1]} ${t[3]+1.4}`,
  `kol:Kral Aietes|krali|1|${t[1]} 6.4 4.4 260;${t[2]} 6.4 4.4 260||olcek=1.6;gorun=${t[1]} ${t[2]}`,`kls:|${MZ}:#3f6b3a|8,4|${t[1]} 8 6 255;${t[2]} 8 6 255||ara=1.2 1.2;gorun=${t[1]} ${t[2]}`,`med:Medeia|hatun|1|${t[2]} 8 7 250;${t[2]+4} 3.4 6.4 120;${t[3]} 2 1 320||olcek=1.5;gorun=${t[2]-.4} ${t[3]+1}`,
  `koy:Altın arayanlar|neo:#8a5a36|6,6|${t[3]} 1 5.6 0;${t[4]} 1 5.6 0||ara=2 1;gorun=${t[3]} ${t[4]+1}`,`izl:|cagdaskadin|3,3|${t[4]} -3.4 7 120;${S} -3 6.4 120||ara=1.3 1;gorun=${t[4]} 999`,`iz2:|cumerkek|3,3|${t[4]} -4 8.4 120;${S} -3.6 7.6 120||ara=1.3 1;gorun=${t[4]} 999`],
 y:[[0,'Argo yola çıkar','Bu bir efsanedir. İason, tahtını geri almak için Altın Post’u getirmek zorundadır. Elli kürekçisiyle Çanakkale’den geçip Karadeniz’e açılır.','arg','g'],
  [t[1],'Karadeniz’in öbür ucu','Sinop, Samsun ve Trabzon kıyıları boyunca ilerler, bugünkü Gürcistan’a, Kolhis’e varırlar. Kral postu vermemek için ağır şartlar koşar.','','o',0,[3,2],-18],
  [t[2],'Uyumayan bekçi','Post bir meşe ağacında asılıdır, başında hiç uyumayan bir ejderha bekler. Kralın kızı Medeia ejderhayı ilaçla uyutur.','','o',0,[5,5],16],
  [t[3],'Altın neden postta?','Kafkas derelerinde köylüler koyun postunu suya serer, altın tozu yünlere takılırdı. Efsanenin kaynağı bu olabilir.','','o',0,[1,4],-14],
  [t[4],'Denizciliğin ilk macerası','Öykü, Yunanlıların Karadeniz’i tanımasını anlatır. Antik yazarlar Giresun Adası’nı da Argonotların uğradığı yer sayar.','','k',0,[2,0],14]],
 esya:[['altinpost',[[7,4,-20]],1.1,-9],['ejder',[[5.6,7.4,-60]],.85,t[1]+6,t[3]],['postdere',[[-2.6,4.4,0],[-.4,4.2,10],[1.8,4.4,-10],[4,4.2,6],[6.2,4.5,0]],1,t[3]-.2,999,'y'],['kanalt',Array.from({length:7},(_,i)=>[-4.6+i*2.15,4.3,0,-.42]),1,t[3]-.4,999,'y',.1]],
 ses:[...Array.from({length:8},(_,i)=>[i*1.3,'su',.5]),[t[2]+1,'nara',.5]],
 ek(s,S){for(let T=t[2]+1;T<t[2]+6;T+=.07)s.ekle('alev',{t:T,o:.6,x:6.6+(rnd()-.5)*.4,y:2.2,z:8.4,vx:-2.4,vy:.3,vz:-1.6,r:.3});for(let T=t[3];T<S;T+=.08)s.ekle('kivilcim',{t:T,o:.7,x:-3+rnd()*9.6,y:.5,z:4.3+(rnd()-.5),vy:.9,r:.06})}})}

/* ---------- Ege Göçleri ---------- */
{const t=[0,11,22,33.5,45],S=57;
FILMKUR('Ege Göçleri',{S,sakin:0,muzik:'hucum',zemin:'kuru',deniz:(x,z)=>-6.6-x-Math.sin(z*.35)*.9,gece:[t[1]-.6,t[1]+1,t[2]-1,t[2]+.5],orman:[[-3,12,2.6,5,'agac',1.1],[13,-9,3,5,'agac',1.1]],sabit:[['aslank',[[6,-5.4,0]],1],['hsur',[[1.6,-5.6,0],[-.6,-5.6,0],[10.6,-5.6,0]],1],['hkule',[[2.9,-5.5],[9.1,-5.5]],.95],['evHitit',[[3.4,-9.2,0],[6.6,-9.6,0],[9.4,-9,0]],1.15]],
 b:[`kur:Kuraklıktan kaçanlar|${MZ}:#a8875a|20,4|0 -3 15 170;${t[1]} 3 2.4 170||ara=1.2 1.4;gorun=-1 ${t[1]}`,`kag:|kagni|4,1|0 1 17 180;${t[1]} 5.4 4.6 190||ara=1 3.2;gorun=-1 ${t[1]}`,`sgr:|okuz|4,2|0 4 15 180;${t[1]} 8 4 190||ara=1.4 1.8;gorun=-1 ${t[1]}`,
  `dkv:Deniz Kavimleri|hoplit:#6d4b8d|40,10|${t[1]} -5 7 120;${t[1]+5} 5 -1.4 170;${t[2]} 6 -4 180||ara=1.05 1.2;gorun=${t[1]-.3} ${t[2]}`,`hit:Hattuşa savunması|hititli|20,10|${t[1]} 6 -3.4 0;${t[1]+5} 6 -3.4 0;${t[2]} 9 -12 180|.7 ${t[1]+5} ${t[2]-1}|ara=1.1 1.2;gorun=${t[1]-.3} ${t[2]}`,
  `gem:|kadirga|4,1|${t[2]} -11 15 180;${t[2]+6} -10.4 2 180;${t[3]} -10.4 0 180||ara=1 5;sabityon;olcek=.62;gorun=${t[2]} ${t[3]}`,`msr:III. Ramses’in okçuları|misirli|30,15|${t[2]} -3.4 2 270;${t[3]} -3.4 2 270||ara=1 1.3;gorun=${t[2]-.3} ${t[3]}`,
  `goc:Göç eden halklar|${MZ}:#7a6a8a|24,4|${t[3]} -4 15 150;${t[4]} 8 3 110||ara=1.2 1.4;gorun=${t[3]} ${t[4]+1}`,`gkg:|kagni|5,1|${t[3]} -2 17 160;${t[4]} 9 6.4 110||ara=1 3.2;gorun=${t[3]} ${t[4]+1}`,
  `dem:Demirciler|neo:#6b5a4a:#2b1a12:c|3,3|${t[4]} 1 4 180;${S} 1 4 180||ara=2.4 1;olcek=1.2;vurus=${t[4]} ${S};gorun=${t[4]} 999`,`hal:|${MZ}:#9a4a3a|10,5|${t[4]} 1 7.4 180;${S} 1 7 180||ara=1.3 1.3;gorun=${t[4]} 999`],
 ates:`msr>gem ${t[2]+2.4} ${t[3]-1} .07 ok`,carpis:[[6,-3,t[1]+5,t[2]-1,3.4]],
 y:[[0,'Yağmur yağmıyor','MÖ 1200 dolayında Ege ve Anadolu’da uzun bir kuraklık yaşanır. Aç kalan topluluklar arabalarına yükledikleri her şeyle yola düşer.','kur','g'],
  [t[1],'Bir dünya çöküyor','Hattuşa boşalıp yanar, Hitit Devleti sona erer. Miken sarayları ve Ugarit de yıkılır. Kimin saldırdığı her yerde açık değildir.','dkv','o'],
  [t[2],'Nil’in ağzında deniz savaşı','Mısır’ın “Deniz Kavimleri” dediği topluluklar gemilerle gelir. III. Ramses’in okçuları onları kıyıda durdurur, ama Mısır da zayıflar.','msr','o',0,undefined,-30],
  [t[3],'Yer değiştiren halklar','Frigler Anadolu’ya, Dorlar Yunanistan’a yerleşir. Batı Anadolu kıyılarında İyon kentleri kurulur. Anadolu’da yazı yüzyıllarca neredeyse susar.','goc','g'],
  [t[4],'Küllerin içinden demir','Tunç ticareti çökünce demir yaygınlaşır. Yeni devletler doğar: Urartu, Frigya, Lidya. Tunç Çağı biter, Demir Çağı başlar.','','o',0,[1,4],16]],
 esya:[['firin',[[4.6,2.4,-30]],1,t[4]-.3,999,'y'],['kilic',[],1]].filter(q=>q[1].length),ses:[[t[1]+1,'nara',1],[t[1]+5,'yikim',1],[t[2]+2,'nara',.9],...Array.from({length:14},(_,i)=>[t[4]+.6+i*.75,'cekic',.6])],
 ek(s,S,{ates}){[[3.4,-9.2],[6.6,-9.6],[9.4,-9],[6,-5.4]].forEach(([x,z],i)=>ates(s,x,z,t[1]+2+i,t[2]+2,1.6));dumn(s,4.6,2.6,2.4,t[4],S,.15,{kara:1})}})}

/* ---------- Fenikeliler ---------- */
{const t=[0,10.5,21,32.5,44],S=56;
FILMKUR('Fenikelilerin',{S,zemin:'kuru',deniz:(x,z)=>-5-x*.1-z+Math.sin(x*.5)*.6,tepe:[[13,2,5,3],[-13.4,4,4,2.4]],orman:[[11,4,4.4,9,'sedir',1],[-11,7,3.6,6,'sedir',1]],sabit:[['evArap',[[-8,-1.4,20],[-5.4,-2.4,0],[7.4,-2,-20]],1.2]],
 b:[`gmi:Tüccar gemileri|tgemi|3,1|0 -14 -8 90;${t[1]} 2 -8 90;${t[2]} 8 -9 90;${t[3]} 15 -9.6 90||ara=1 6;sabityon;gorun=-1 ${t[3]}`,`odn:Sedir kesenler|neo:#8a5a36:#2b1a12:c|6,3|0 7.4 4 70;${t[1]} 7.4 4 70||ara=1.4 1.4;vurus=0 ${t[1]};gorun=-1 ${t[1]}`,`tas:|${MZ}:#6b2d6b|10,2|0 5 3 290;${t[1]} -1 -2 300||ara=1 1.3;gorun=-1 ${t[1]}`,
  `boy:Boya ustaları|${MZ}:#8f2a7a|4,2|${t[1]} 0 5 180;${t[2]} 0 5 180||ara=3 1.6;olcek=1.1;gorun=${t[1]} ${t[2]}`,
  `yaz:|${MZ}:#34608f|1|${t[2]} -3.6 5.4 130;${t[3]} 3.6 5.4 230||olcek=1.4;gorun=${t[2]} ${t[3]}`,`ogr:|${MZ}|12,6|${t[2]} 0 8 180;${t[3]} 0 8 180||ara=1.3 1.2;gorun=${t[2]} ${t[3]}`,
  `kol:|tgemi|4,2|${t[3]} 10 -8 270;${t[4]} -12 -9 270||ara=3.4 4;sabityon;gorun=${t[3]} ${t[4]}`,`kar:Kartaca’yı kuranlar|${MZ}:#6b2d6b|14,7|${t[3]} -2 -2 0;${t[3]+5} -1 3.4 10;${t[4]} -1 3.6 10||ara=1.2 1.3;gorun=${t[3]} ${t[4]}`,`dyd:Kraliçe Elissa|hatun|1|${t[3]+2} 0 1 20;${t[4]} 1 5.6 20||olcek=1.55;gorun=${t[3]+2} ${t[4]}`,
  `ogy:|togali|5,5|${t[4]} -3 7.6 170;${S} -3 7.4 170||ara=1.2 1;gorun=${t[4]} 999`,`oga:|cagdaskadin|5,5|${t[4]} 3.4 7.6 190;${S} 3.4 7.4 190||ara=1.2 1;gorun=${t[4]} 999`],
 y:[[0,'Sedir ağacının denizcileri','Bugünkü Lübnan kıyısında Sur, Sayda ve Biblos kentleri vardır. Dağlardaki sedirden gemi yapar, kerestesini Mısır’a satarlar.','','g',0,[1,-2],14],
  [t[1],'Salyangozdan kral rengi','Deniz salyangozundan mor boya çıkarırlar. Birkaç gram için binlercesi gerekir, bu yüzden mor kralların rengi olur.','','o',0,[0,3.6],-16],
  [t[2],'Öküzün başı, A’nın ayağı','Her ünsüz sese tek işaret: yalnız yirmi iki harf. Öküz başı “alef” olur, Yunanlılar onu çevirip A yapar. Ünlüleri de onlar ekler.','','o',0,[0,3.2],10],
  [t[3],'Akdeniz’in öbür kıyısı','Kıbrıs’tan İspanya’ya koloniler kurarlar. Geleneğe göre Sur’dan kaçan kraliçe Elissa, bugünkü Tunus’ta Kartaca’yı kurar.','kar','k'],
  [t[4],'Bugün yazdığımız harfler','Yunan, Latin, Arap ve İbrani yazıları bu ağacın dallarıdır. Türkçe yazdığımız A’nın büyük büyükannesi, Fenikelinin öküz başıdır.','','o',0,[0,3.6],-12]],
 esya:[['salyan',[[-4.6,3,30],[4.8,2.6,-30],[-6,5,80]],1,t[1]-.2,t[2],'d'],['boyakaz',[[-2.2,3,0],[2.2,3,0]],1.1,t[1],t[2],'y'],['harf:1',[[-3.6,2.6,0]],1.05,t[2]+2.6,t[3],'d'],['harf:2',[[0,2.4,0]],1.05,t[2]+4.8,t[3],'d'],['harf:0',[[3.6,2.6,0]],1.05,t[2]+7,t[3],'d'],['evArap',[[-4,5.6,30],[4.4,4.4,-20],[6.4,7,-30]],1.1,t[3]+3,t[4],'y',.8],['harf:1',[[-6,3,20]],.95,t[4],999,'y'],['harf:2',[[-3,2.4,10]],.95,t[4]+.6,999,'y'],['harf:0',[[0,2.2,0]],1.1,t[4]+1.2,999,'y'],['harf:3',[[3.2,2.4,-10]],.95,t[4]+1.8,999,'y']],
 ses:[...Array.from({length:12},(_,i)=>[.5+i*.8,'cekic',.4]),...[2.6,4.8,7].map(x=>[t[2]+x+.6,'kalem',1])],ek(s,S){dumn(s,-2.2,1.4,3,t[1],t[2],.3,{r:.3});dumn(s,2.2,1.4,3,t[1],t[2],.3,{r:.3})}})}

/* ---------- Urartular ---------- */
{const t=[0,11,22,33.5,45],S=57;
FILMKUR('Urartular',{S,zemin:'bozkir',deniz:(x,z)=>-9.4-x+Math.sin(z*.4)*.8,tepe:[[13,-10,6,4.6],[14,9,4,3]],orman:[[9,-3,2.6,5,'agac',1.1],[11,3,2.6,5,'agac',1.1]],sabit:[['vankale',[[0,-7.4,0]],1.12]],
 b:[`asr:Asur ordusu|akadli:#34608f|30,10|0 14 9 260;${t[1]} 2 4.4 200||ara=1.1 1.3;gorun=-1 ${t[1]}`,`urt:Tuşpa’nın muhafızları|hititli:#3f6b4a|14,14|0 0 -2.4 0;${t[1]} 0 -2.4 0||ara=1.1 1;gorun=-1 ${t[2]}`,
  `isc:Kanal işçileri|neo:#8a6a4a:#2b1a12:c|16,16|${t[1]} 1 5.8 180;${t[2]} 1 5.8 180||ara=1.15 1;vurus=${t[1]} ${t[2]};gorun=${t[1]} ${t[2]}`,`men:Kral Menua|krali|1|${t[1]} -4 1.4 60;${t[2]} 4 1.4 90||olcek=1.55;gorun=${t[1]} ${t[2]}`,
  `ust:Tunç ustaları|neo:#a8774a:#2b1a12:c|2,2|${t[2]} -3.6 4 110;${t[3]} -3.6 4 110||ara=1.4 1;olcek=1.2;vurus=${t[2]} ${t[3]};gorun=${t[2]} ${t[3]}`,`alc:|${MZ}:#a06d10|10,5|${t[2]} 2 7.4 190;${t[3]} 2 7.2 190||ara=1.3 1.2;gorun=${t[2]} ${t[3]}`,
  `bag:Bağbozumu|koylukadin|8,4|${t[3]} 0 7.6 180;${t[4]} 0 7.4 180||ara=1.7 1.3;gorun=${t[3]} ${t[4]}`,`sar:|${MZ}:#3f6b4a|4,2|${t[3]} 6.4 4 250;${t[4]} 6.4 4 250||ara=1.4 1.3;gorun=${t[3]} ${t[4]}`,
  `isk:İskit akıncıları|atliIskit|16,8|${t[4]} 15 8 260;${t[4]+5} 3 1 230;${t[4]+8} -2 8 320;${S} 6 15 20||ara=1.5 1.8;gorun=${t[4]} 999`],
 y:[[0,'Van Gölü’nün kaya kalesi','Urartular başkentleri Tuşpa’yı dik bir kayanın üstüne kurar. Güçlü Asur orduları kenti kuşatsa da kaleyi almakta zorlanır.','','g',0,[0,-3],14],
  [t[1],'Hâlâ akan kanal','Kral Menua tatlı suyu 51 kilometre öteden Van’a getirir. Halkın Şamran Kanalı dediği bu yolun bir bölümü 2800 yıldır tarlaları sular.','','o',0,[0,3.4],-18],
  [t[2],'Boğa başlı kazanlar','Madende ustadırlar. Ağzında boğa başları duran tunç kazanları Yunanistan’a ve İtalya’ya kadar satılır.','','o',0,[0,3],16],
  [t[3],'Kraliçenin bağı','Menua, Tariria adlı bir kadın için bağ kurdurduğunu taşa yazdırır. Kalelerin altında içine insan sığan yüzlerce şarap ve tahıl küpü bulunur.','','o',0,[1,4],-14],
  [t[4],'Taştaki çivi yazısı','Urartu MÖ 7. yüzyılın ikinci yarısında çöker, İskit ok uçları yanmış kalelerde bulunur. Kayalardaki çivi yazıları bugün hâlâ okunur.','isk','k']],
 esya:[['kanalt',Array.from({length:9},(_,i)=>[-8.4+i*2.2,3.6,0]),1,t[1]+.6,999,'y',1],['kazanu',[[0,2.6,0]],1.25,t[2]-.2,t[3],'d'],['kazanu',[[4.6,2.2,20],[6.8,2.8,40]],.7,t[2]+3,t[3],'d',.8],['bag',izg(-6,5.4,7,2,1.9,1.2),1.1,t[3]-.3,t[4],'y',.1],['kupa2',[[5,1.2],[6.4,1],[7.8,1.4],[9,2]],1.5,t[3],t[4],'y',.3]],
 ses:[...Array.from({length:16},(_,i)=>[t[1]+.4+i*.65,'cekic',.35]),...Array.from({length:12},(_,i)=>[t[2]+.5+i*.85,'cekic',.5]),[t[1]+9,'su',.7],[t[4]+1,'nal',.9],[t[4]+3,'yikim',.8]],
 ek(s,S,{ates}){[[-5,-7],[2,-7],[5,-7]].forEach(([x,z],i)=>ates(s,x,z+1.6,t[4]+4+i*.8,S,1.6))}})}

/* ---------- Derinkuyu ---------- */
{const t=[0,10.5,21.5,33,44.5],S=56;
FILMKUR('Derinkuyu',{S,zemin:'kuru',orman:[[-13,8,3,4,'agac',1]],tepe:[[13,-11,4,2]],gece:[t[2]-.6,t[2]+.8,t[3]-1,t[3]+.4],sabit:[['peri:1',[[-10,-4,20],[-8,-7.4,0],[10,-6,-20]],1.15],['peri:0',[[-12,-7,0],[-6,-10.6,0],[7.6,-9.4,0],[12,-3,0],[3.4,-12,0],[-2,-12.6,0]],1]],
 b:[`koy:|neo:#8a6a4a|8,4|0 -4 5 60;${t[1]} -1 3.4 90||ara=1.4 1.3;gorun=-1 ${t[1]}`,`kaz:Kayayı oyanlar|neo:#a8774a:#2b1a12:c|5,5|0 3 2.4 180;${t[1]} 3 2.4 180||ara=1.5 1;vurus=0 ${t[1]};gorun=-1 ${t[1]}`,
  `akn:Akıncılar|atliIskit|14,7|${t[2]} 15 11 260;${t[2]+6} 3 10 260;${t[3]} -14 11 270||ara=1.6 1.8;gorun=${t[2]} ${t[3]}`,
  `ogz:|krali|0,1|0 0 0 0||gorun=998 999`,`ayn:|koylukadin|6,3|${t[3]} -4 8 160;${t[4]} -4 8 160||ara=1.3 1.2;gorun=${t[3]} ${t[4]}`,
  `ev:1963, bir ev sahibi|kasketkoylu|1|${t[4]} .4 5.4 180;${t[4]+4} .2 4.8 180;${S} .2 4.8 180||olcek=1.5;vurus=${t[4]} ${t[4]+3};gorun=${t[4]} 999`,`zyr:|cagdaskadin|5,5|${t[4]+5} 9 8.6 250;${S} 3.4 7.6 220||ara=1.3 1;gorun=${t[4]+5} 999`].filter(q=>!q.includes('|0,1|')),
 y:[[0,'Oyulabilen kaya','Kapadokya’nın volkan külünden oluşan tüf kayası yumuşaktır, havayla karşılaşınca sertleşir. İnsanlar evini, ahırını kayaya oyar.','','g',0,[0,-2],14],
  [t[1],'Yerin altında kat kat','Derinkuyu yaklaşık 85 metre derine iner. Ahırlar, mutfaklar, kilerler ve kuyular vardır. Dar bacalar en alt kata kadar hava taşır.','','o',0,[0,2.6],-8],
  [t[2],'Dışarıda düşman var','Akıncılar gelince halk hayvanlarıyla aşağı iner. Tonlarca değil ama yüzlerce kilo gelen yuvarlak taşlar yalnız içeriden kapanır.'.replace('Tonlarca değil ama yüzlerce kilo gelen','Yarım tona varan'),'','o',0,[0,2.6],8],
  [t[3],'Yüzyılların sığınağı','İlk katların Friglere, MÖ 8. yüzyıla uzandığı düşünülür. Sonra Bizans çağında büyütülür, akınlarda binlerce kişi burada saklanır.','','o',0,[0,2.6],-12],
  [t[4],'Duvarın arkasındaki şehir','1963’te bir kişi evinin duvarını yıkınca karşısına bir geçit çıkar. Bugün sekiz katı gezilir. Bölgede daha pek çok yeraltı şehri vardır.','','o',0,[0,3.4],14]],
 esya:[['kulube',[[-5.4,1,30],[6.4,1,-20]],1,-9,t[1]-.2],['yeralti',[[0,1,0]],1.1,t[1]-.5,t[4],'y'],['duvardel',[[0,2.8,0]],1.25,t[4]-.2,999,'y'],['evAnadolu',[[-5.4,1.4,20],[5.6,1.6,-20]],1.5,t[4]-.2,999,'y']],
 zt:{'Duvarın arkasındaki şehir':'1963'},ses:[...Array.from({length:12},(_,i)=>[.5+i*.8,'cekic',.5]),[t[2]+.6,'nal',.9],[t[2]+2,'nal',.9],[t[2]+5.6,'yikim',.9],[t[4]+1,'cekic',.8],[t[4]+2,'cekic',.8],[t[4]+3,'yikim',1]],
 ek(s,S,{ekle,ales,tz}){const KT=[0,1.55,3.1,4.65].map(y=>(y+.27)*1.1),n=26;
  ekle('neo:#8a6a4a',Array.from({length:n},()=>[0,0,0]),.72,(i,T,y,k,r)=>{const f=i%4,w=Math.sin(T*.3+i*1.9)*.5+.5,c=-5+((i*3.7)%9.4);if(r){r[0]=(c+w*1.6-.8)*1.1;r[1]=1+.5;r[2]=Math.cos(T*.3+i*1.9)>0?1.57:-1.57}return[y+KT[f],0,k*sm(t[1]+.8+f*.4,t[1]+1.6+f*.4,T)*(1-sm(t[4]-.8,t[4]-.3,T))]});
  ekle('kecih',Array.from({length:6},()=>[0,0,0]),.7,(i,T,y,k,r)=>{if(r){r[0]=(-5.4+i*.8)*1.1;r[1]=1.4;r[2]=i}return[y+KT[3],0,k*sm(t[1]+1,t[1]+2,T)*(1-sm(t[4]-.8,t[4]-.3,T))]});
  [[-3,3],[1.4,2],[-1,1]].forEach(([x,f],j)=>ekle('yuvtas',[[0,0,0]],.85,(i,T,y,k,r)=>{const q=sm(t[2]+4.4+j*.8,t[2]+6+j*.8,T);if(r){r[0]=(x+1.9*(1-q))*1.1;r[1]=2.1;r[2]=0}return[y+KT[f],-(1-q)*2.4,k*sm(t[1]+1,t[1]+2,T)*(1-sm(t[4]-.8,t[4]-.3,T))]}));
  for(const[x,f]of[[-3.6,0],[1,1],[4.4,2],[-4.8,2],[2.8,3],[4.6,0]])for(let T=t[1]+1;T<t[4]-.8;T+=.13)s.ekle('alev',{t:T,o:.35,x:x*1.1,y:KT[f]+.7,z:1.7,vy:.6,r:.12});tz(0,3.4,t[4]+2.6,t[4]+4.4,.04,1.4)}})}

/* ---------- Frigler ---------- */
{const t=[0,11,22,33.5,45],S=57;
FILMKUR('Frigler ve',{S,zemin:'bozkir',nehir:{yol:[[-18,11],[-9,12],[0,13.6],[10,13],[18,15]],en:2},orman:[[-13,3,3,5,'agac',1.1],[13,4,3,5,'agac',1.1]],gece:[t[4]-.6,t[4]+.8,S-2.6,S-1],sabit:[['evFrig',[[-7.6,-5,10],[-4.6,-6.4,0],[-1.6,-5.6,0],[1.6,-6.6,0]],1.35]],
 b:[`cft:Çiftçiler|frigli|6,3|0 -6 5 90;${t[1]} 3 5 90||ara=1.4 1.8;gorun=-1 ${t[1]}`,`okz:|okuz|6,2|0 -4 7.4 90;${t[1]} 5 7.4 90||ara=1.1 1.9;gorun=-1 ${t[1]}`,`syn:|koyun|8,4|0 8 1 270;${t[1]} 6 1.4 260||ara=1.3 1.3;gorun=-1 ${t[1]}`,
  `mid:Kral Midas|midas|1|${t[1]} -1.4 1.6 20;${t[1]+6} .4 3 20;${t[2]} .4 3 20||olcek=1.7;gorun=${t[1]-.4} ${t[2]}`,`hzm:|frigli|8,4|${t[1]} 0 7 180;${t[2]} 0 6.8 180||ara=1.4 1.2;gorun=${t[1]} ${t[2]}`,
  `rah:Kibele’ye gelenler|frigli:#a8433a|16,8|${t[2]} 0 12 180;${t[2]+5} 0 6.6 180;${t[3]} 0 6.4 180||ara=1.25 1.3;gorun=${t[2]} ${t[3]}`,`mz:|hatun|1|${t[2]+3} 2.4 3.4 200;${t[3]} 2.4 3.4 200||olcek=1.45;gorun=${t[2]+3} ${t[3]}`,
  `cen:|frigli:#5b4a6a|14,7|${t[3]} 0 8 180;${t[4]} 0 7.8 180||ara=1.3 1.2;gorun=${t[3]} ${t[4]}`,
  `kim:Kimmerler|atliIskit|24,8|${t[4]} 15 5 260;${t[4]+5} 1 0 250;${S} -9 2 280||ara=1.5 1.8;gorun=${t[4]} 999`,`kac:|frigli|12,6|${t[4]} -2 1 270;${t[4]+6} -11 8 250;${S} -16 10 250||ara=1.2 1.3;gorun=${t[4]} 999`],
 y:[[0,'Öküze dokunan yanar','Frigler Ankara yakınındaki Gordion’u başkent yapar. Tarım o kadar değerlidir ki öküz öldürenin, saban kıranın ağır cezalandırıldığı anlatılır.','cft','o'],
  [t[1],'Dokunduğu altın olan kral','Efsanede Midas’ın dokunduğu her şey, ekmeği bile altına döner. Açlıktan yalvarınca Sart Çayı’nda yıkanıp kurtulur. Gerçek bir kraldır, Asur kayıtlarında geçer.','','o',0,[0,2.4],-16],
  [t[2],'Kayaya oyulan tanrıça evi','Ana tanrıça Kibele için kayalara tapınak cephesi oyarlar. Eskişehir Yazılıkaya’daki Midas Anıtı on yedi metredir. Kilim desenleri gibi süslüdür.','','o',0,[0,3],14],
  [t[3],'En eski ahşap oda','Gordion’daki elli metrelik toprak tepenin altında, yaklaşık 2700 yıllık ahşap bir mezar odası durur. Dünyanın ayakta kalan en eski ahşap yapılarındandır.','','k',0,[0,0],-14],
  [t[4],'Kimmer atlıları','Kafkaslardan gelen Kimmerler ülkeyi yağmalar. Anlatıya göre Midas canına kıyar. Çengelli iğne fibula ve kilimleri Anadolu’da yaşamaya devam eder.'.replace(' Anlatıya göre Midas canına kıyar.',' Frig Krallığı eski gücünü yitirir.'),'kim','k']],
 esya:[['altinsofra',[[0,.6,0]],1.2,t[1]+3.4,t[2]],['masa',[[0,.6,0]],1.3,t[1]-.2,t[1]+3.9],['altinyig',[[-4.4,2.4],[4.4,2]],1.2,t[1]+5,t[2]],['basak',izg(-6,8.4,9,2,1.4,1),.8,-9,t[2]],['fanit',[[0,1.4,0]],1.12,t[2]-.3,t[3],'y'],['fmezar',[[0,1.6,0]],1.35,t[3]-.2,t[3]+6.6,'y'],['mesale',[[-4.6,3.4],[4.6,3.4]],1.2,t[2],t[3]]],
 ses:[[t[1]+3.5,'can',.8],[t[1]+5.2,'can',.5],...Array.from({length:8},(_,i)=>[t[2]+1+i*1.2,'davul',.5]),[t[4]+.5,'nal',1],[t[4]+2,'nara',1]],
 ek(s,S,{ekle,ates,ales,tz}){for(const x of[-4.6,4.6])ales(x,3.4,t[2]+.6,t[3]-.5,.16,2.2);for(let T=t[1]+3.2;T<t[1]+6;T+=.03)s.ekle('kivilcim',{t:T,o:1,x:(rnd()-.5)*3.4,y:1,z:.6+(rnd()-.5)*1.6,vx:(rnd()-.5)*2,vy:2,vz:(rnd()-.5)*2,r:.07});
  ekle('tepelik',[[0,.6,0]],1,(i,T,y,k)=>{const q=sm(t[3]+5,t[3]+9,T)*(1-sm(t[4]-.8,t[4],T));return[y-.3-(1-q)*6.4,0,q>.01?k:0]});tz(0,3,t[3]+5,t[3]+9,.04,6);[[-7.6,-5],[-4.6,-6.4],[-1.6,-5.6],[1.6,-6.6]].forEach(([x,z],i)=>ates(s,x,z,t[4]+3+i*.8,S,1.5))}})}

/* ---------- Asurlular ---------- */
{const t=[0,11,22.5,34,45.5],S=58;
FILMKUR('Asurlular ve',{S,zemin:'kuru',nehir:{yol:[[18,-8],[11,-9],[10,2],[12,10],[18,14]],en:2.6},orman:[[-13,6,3,6,'hurmaa',.9],[7.6,9,2.4,5,'hurmaa',.9]],gece:[t[3]-.6,t[3]+.8,t[4]-1,t[4]+.4],sabit:[['surMezo',[[-7,-7,0],[-4.6,-7,0],[4.6,-7,0]],1.4],['kuleMezo',[[-2.6,-6.8],[2.6,-6.8],[-9.4,-7],[7,-7]],1.7],['ziggurat',[[0,-12,0]],1]],
 b:[`ord:Asur ordusu|akadli:#34608f|32,4|0 -12 11 100;${t[1]} -1 2 170||ara=1.1 1.3;gorun=-1 ${t[1]}`,`arb:|savasar|4,2|0 -14 7 90;${t[1]} -4 3 120||ara=2 3.2;gorun=-1 ${t[1]}`,
  `asb:Asurbanipal|krali|1|${t[1]} 5 3.4 270;${t[2]} 5 3.4 270||olcek=1.7;gorun=${t[1]-.4} ${t[2]}`,`kat:Kâtipler|katip|8,4|${t[1]} -1 6.6 180;${t[2]} -1 6.4 180||ara=1.7 1.5;olcek=1.15;gorun=${t[1]} ${t[2]}`,`tsy:|${MZ}|6,1|${t[1]} -11 4.6 90;${t[1]+6} -4 4 90;${t[2]} -3 4 90||ara=1 1.4;gorun=${t[1]} ${t[2]}`,
  `ars:|aslanh|3,3|${t[2]} 5 4 260;${t[2]+5} 2 4.6 260;${t[3]} 5 7 60||ara=1.8 1.4;gorun=${t[2]} ${t[3]}`,`avc:Kralın aslan avı|savasar|1|${t[2]} -9 4 90;${t[2]+5} -2 3.4 90;${t[3]} 1 3 90||olcek=1.2;gorun=${t[2]} ${t[3]}`,`okc:|akadli:#34608f|12,6|${t[2]} -7 7.6 90;${t[3]} -3 7.4 90||ara=1.2 1.2;gorun=${t[2]} ${t[3]}`,
  `med:Medler ve Babilliler|persli|40,10|${t[3]} 0 14 180;${t[3]+5} 0 3 180;${t[4]} 0 -3 180||ara=1.15 1.3;gorun=${t[3]} ${t[4]}`,
  `kaz:1850 kazısı|cumerkek|5,5|${t[4]} -3 5 170;${S} -3 4.6 170||ara=1.4 1;gorun=${t[4]} 999`,`isc:|neo:#c9b48a|8,4|${t[4]} 2.4 6 190;${S} 2.4 5.4 190||ara=1.3 1.3;gorun=${t[4]} 999`],
 ates:`avc>ars ${t[2]+2} ${t[2]+7} .5 ok`,
 y:[[0,'Kanatlı boğaların kapısı','Ninova o çağın en büyük şehirlerindendir. Kapısında insan başlı, kanatlı dev boğalar durur. Asur ordusu demir silahları ve kuşatma makineleriyle korku salar.','','g',0,[0,-2],14],
  [t[1],'Okuyan kral','Asurbanipal okuma yazma bilmekle övünür. Ülkenin her yanına haber salıp tabletleri toplatır. Otuz bine yakın tablet ve parça bugüne kalmıştır.','','o',0,[0,3],-16],
  [t[2],'Taşa işlenen av','Sarayın duvarlarında kralın aslan avı anlatılır. Yaralı aslanların acısı o kadar canlıdır ki sanat tarihinin başyapıtlarından sayılır.','avc','o'],
  [t[3],'Yangının koruduğu kitaplar','MÖ 612’de Medler ve Babilliler Ninova’yı yakar. Papirüs olsa kül olurdu, kil tabletler ise pişip sertleşir.','med','k'],
  [t[4],'Tufanı okuyan genç','Tabletler 1850 dolayında bulunur. 1872’de George Smith, Gılgamış’taki tufan öyküsünü okuyunca heyecandan salonda koşmaya başladığı anlatılır.','','o',0,[0,3],14]],
 esya:[['lamassu',[[-3.4,-4.4,0],[3.4,-4.4,0]],1.15,-9],['raf',[[-4,1.6,14],[1,1,0]],1,t[1]-.3,t[2],'y',.5],['mektup',[[0,2.6,0]],1.15,t[4]+1,999,'y'],['mektup',[[-5,2.6,30],[5,2.4,-30]],.7,t[4]+2.4,999,'y'],['cadirAvr',[[6.6,4,-30]],1,t[4],999]],
 zt:{'Yangının koruduğu kitaplar':'MÖ 612','Tufanı okuyan genç':'1872'},ses:[...Array.from({length:9},(_,i)=>[.5+i*1.1,'davul',.6]),...Array.from({length:10},(_,i)=>[t[1]+1+i*.95,'kalem',.35]),[t[3]+.8,'nara',1.2],[t[3]+5,'yikim',1.3],[t[3]+7,'yikim',1]],
 ek(s,S,{ates}){[[-7,-7],[-4.6,-7],[4.6,-7],[0,-10],[7,-7],[-2.6,-6]].forEach(([x,z],i)=>ates(s,x,z,t[3]+3.4+i*.7,t[4]-.3,1.9))}})}

/* ---------- Lidyalılar ---------- */
{const t=[0,10.5,21.5,33,44.5],S=56;
FILMKUR('Lidyalılar',{S,zemin:'cayir',nehir:{yol:[[-18,2],[-8,5],[0,4.4],[9,6.4],[18,5]],en:2.4},tepe:[[0,-13,7,5],[10,-11,5,3.4]],orman:[[-13,-5,3.4,8,'agac',1.2],[12.6,-3,3,6,'agac',1.2]],sabit:[['evYunan',[[-5,-5,10],[-2,-6.6,0],[1.4,-6,0],[4.4,-6.6,-10],[7.4,-5,-20]],1.25]],
 b:[`alt:Altın arayanlar|neo:#a8774a|8,8|0 0 2.8 0;${t[1]} 0 2.8 0||ara=1.8 1;gorun=-1 ${t[1]}`,
  `drp:Darphane|neo:#6b4a3a:#2b1a12:c|3,3|${t[1]} 0 1.6 0;${t[2]} 0 1.6 0||ara=3 1;olcek=1.25;vurus=${t[1]} ${t[2]};gorun=${t[1]} ${t[2]}`,`kra:Kral Alyattes|midas|1|${t[1]} 6.4 1.4 280;${t[2]} 6.4 1.4 280||olcek=1.55;gorun=${t[1]} ${t[2]}`,
  `hal:|${MZ}:#c98a2b|10,5|${t[2]} -3 9 170;${t[3]} -3 9 170||ara=1.3 1.2;gorun=${t[2]} ${t[3]}`,
  `sat:Çarşı|${MZ}:#7b4a8c|8,4|${t[3]} -3 1.4 120;${t[4]} -3 1.4 120||ara=1.8 1.4;gorun=${t[3]} ${t[4]}`,`al:|koylukadin|8,4|${t[3]} 2 1.6 240;${t[4]} 2 1.6 240||ara=1.8 1.4;gorun=${t[3]} ${t[4]}`,
  `krv:|esek|10,2|${t[4]} -14 0 90;${S} 12 .4 90||ara=1.2 1.7;gorun=${t[4]} 999`,`krd:|deve|5,1|${t[4]} -18 -2 90;${S} 9 -2 90||ara=1 2.6;gorun=${t[4]} 999`],
 y:[[0,'Altın akan çay','Manisa’daki Sart Çayı dağdan altınlı kum getirir. Lidyalılar altın ile gümüşün doğal karışımı olan elektrumu buradan toplar.','','o',0,[0,2.4],14],
  [t[1],'Tek vuruşta para','Aynı ağırlıkta metal parçası kalıba konur, çekiçle vurulur. Üstünde kralın aslanı vardır. Devletin damgası “ağırlığı doğru” demektir.','','o',0,[0,0],-16],
  [t[2],'Aslan başlı ilk sikke','En küçükleri mercimek kadardır. Lidya Kralı Kroisos daha sonra saf altın ve saf gümüş sikke bastırır.','','o',0,[0,-.4],12],
  [t[3],'Takas biter, çarşı büyür','Artık buğdayını satmak için buğday isteyen birini aramak gerekmez. Herodotos, Lidyalıların ilk perakendeciler olduğunu yazar.','','o',0,[0,0],-14],
  [t[4],'Sardes’ten dünyaya','Para kısa sürede Ege’ye, İran’a ve bütün Akdeniz’e yayılır. Bugün cebimizdeki madenî paranın öyküsü Anadolu’da başlar.','','g',0,[0,-1],16]],
 esya:[['postdere',[[-6,4.6,0],[-3.4,4.4,0],[-.8,4.2,0],[1.8,4.4,0],[4.4,4.8,0]],1,-9,t[1]],['darphane',[[-3,0,0],[0,0,0],[3,0,0]],1.25,t[1]-.3,t[2],'y',.3],['sikke',[[0,-1,0]],1.35,t[2]-.2,t[3],'y'],['altinyig',[[-4.6,0],[4.6,0],[-3,1.6],[3.2,1.8]],1.2,t[2]+2,t[3],'b',.4],['pazar:#a8433a',[[-5,-1.6,10]],1.25,t[3]-.3,t[4]],['pazar:#3f8f6a',[[-1.6,-2.2,0]],1.25,t[3],t[4]],['pazar:#c98a2b',[[1.8,-2.2,0]],1.25,t[3]+.3,t[4]],['pazar:#34608f',[[5.2,-1.6,-10]],1.25,t[3]+.6,t[4]],['sikke',[[-6.4,1.6,30]],.5,t[4]+1,999,'y']],
 ses:[...[1,3,5,7,9].map(x=>[x,'su',.5]),...Array.from({length:13},(_,i)=>[t[1]+.6+i*.75,'cekic',.7]),[t[2]+1.4,'can',.8],...Array.from({length:12},(_,i)=>[t[4]+.4+i*.8,'nal',.3])],
 ek(s,S){for(let T=0;T<t[1];T+=.06)s.ekle('kivilcim',{t:T,o:.8,x:-6.6+rnd()*12,y:.4,z:4.5+(rnd()-.5),vy:.9,r:.06});for(let T=t[1]+.6;T<t[2];T+=.25)for(const x of[-3,0,3])s.ekle('kivilcim',{t:T,o:.4,x,y:1.5,z:0,vx:(rnd()-.5)*3,vy:2,vz:(rnd()-.5)*3,r:.05})}})}
}
