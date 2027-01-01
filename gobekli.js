// Göbeklitepe: taş ocağından bugünkü kazıya kadar tek film. Ölçüler ve kabartmalar yayımlanmış kazı bilgilerine göredir.
{const{birles,B,Y,K,KON,insan}=Maket.ic,M=Maket.model,{sm,lerp,rnd,cl}=Maket,T3=THREE,TS='#d9caa6',AC='#f2e7ca',KY='#9c8659';
// kabartmalar: geniş yüze (z) işlenir; iki yüzde de görünür
const iki=(z,L)=>L.flatMap(([g,c,x,y,a=0])=>[[g,c,x,y,z,0,0,a],[g,c,x,y,-z,0,0,a]]);
const KAB={tilki:z=>iki(z,[[B(.62,.2,.07),AC,0,1.9],[B(.24,.2,.07),AC,.4,2.05],[B(.07,.14,.07),AC,.36,2.2],[B(.07,.14,.07),AC,.47,2.2],[B(.5,.12,.07),AC,-.42,2.08,-.6],[B(.07,.28,.07),AC,.22,1.7,.3],[B(.07,.28,.07),AC,-.2,1.7,-.3]]),
 yilan:z=>iki(z,[0,1,2].flatMap(k=>[0,1,2,3,4].map(i=>[B(.09,.3,.07),AC,-.28+k*.28+(i%2?.04:-.04),2.5-i*.25-k*.1,i%2?.35:-.35]).concat([[B(.15,.13,.08),AC,-.28+k*.28,2.72-k*.1]]))),
 akbaba:z=>iki(z,[[B(.3,.42,.07),AC,.05,2.3],[B(.6,.16,.07),AC,-.3,2.42,.5],[B(.44,.14,.07),AC,.36,2.4,-.6],[B(.18,.18,.08),AC,.2,2.62],[B(.16,.07,.08),AC,.32,2.56,-.5],[new T3.CylinderGeometry(.14,.14,.07,10).rotateX(Math.PI/2),AC,-.3,2.72],[B(.5,.1,.07),AC,.02,1.5],[B(.1,.34,.07),AC,-.2,1.56,.9],[B(.2,.06,.07),AC,.3,1.64,.7],[B(.2,.06,.07),AC,.3,1.4,-.7]]),
 domuz:z=>iki(z,[[B(.66,.32,.08),AC,-.05,1.9],[B(.28,.24,.08),AC,.38,1.84],[B(.1,.05,.1),'#fff6dc',.5,1.76,.7],[B(.5,.07,.08),KY,-.05,2.09],[B(.08,.24,.07),AC,.15,1.66],[B(.08,.24,.07),AC,-.25,1.66]]),
 turna:z=>iki(z,[[B(.4,.22,.07),AC,0,1.95,.2],[B(.06,.5,.07),AC,.24,2.25,-.3],[B(.2,.06,.07),AC,.42,2.5],[B(.05,.5,.07),AC,-.04,1.6],[B(.05,.5,.07),AC,.08,1.6]])};
const direk=(h,w,d,bas)=>[[B(w,h,d),TS,0,h/2,0],[B(w*.98,.06,d*1.02),KY,0,.35,0],[B(bas,h*.25,d*1.12),TS,bas*.06,h*1.1,0],[B(bas*1.01,.05,d*1.13),KY,bas*.06,h*.985,0]];
Object.assign(M,{
 // ortadaki çift: kollar, önde birleşen eller, kemer ve tilki postu
 tbuyuk:()=>birles([...direk(4,1.15,.46,2.2),...iki(.25,[[B(.15,1.5,.08),AC,-.12,2.9,.12],[B(.8,.15,.08),AC,.2,2.05,-.12],[B(.3,.34,.07),AC,-.34,3.5,.3]]),
  ...[.12,.04,-.04,-.12].map(z=>[B(.1,.05,.06),AC,.6,1.9+z,z]),[B(1.2,.17,.52),AC,0,1.35,0],[B(1.22,.05,.54),KY,0,1.35,0],[B(.09,.16,.2),KY,.6,1.35,0],[B(.07,.75,.26),'#e8d9b4',.6,.92,0],[B(.08,.18,.07),KY,.61,.62,.09],[B(.08,.18,.07),KY,.61,.62,-.09]]),
 tdirek:(k='tilki')=>birles([...direk(2.9,.95,.4,1.75),...KAB[k](.21),...[-.6,.1,.5].map((x,i)=>[B(.3,.07,.07),AC,x,3.2,.24,0,0,i?.5:-.4])]),
 tyatik:()=>birles([[B(1.15,.46,4),TS,0,.95,0],[B(2.2,.5,1),TS,.1,.95,-2.3],[B(.2,.2,6),'#7a5230',-.5,.58,-.2],[B(.2,.2,6),'#7a5230',.5,.58,-.2],...[-2.2,-1.1,0,1.1,2.2].map(z=>[Y(.2,.2,2.3,9),'#8d6238',0,.24,z,0,0,1.5708]),...[-1.2,.4,1.6].map(z=>[B(1.24,.08,.1),'#c9a36a',0,1.2,z]),...[-.75,.75].map(x=>[B(.07,.07,8.6),'#c9a36a',x,.86,6.9]),...[4,6,8,10].map(z=>[B(1.5,.05,.05),'#c9a36a',0,.86,z])]),
 tocak:()=>birles([[B(7,.34,6),'#cbb98e',0,.08,0],[B(6,.3,1),'#bda97c',.3,.16,-3.1],[B(1.6,.1,4.4),'#7d6b47',0,.25,.2],[B(2.7,.1,1.5),'#7d6b47',.1,.25,-2],[B(1.1,.24,3.9),TS,0,.34,.2],[B(2.1,.24,1),TS,.1,.34,-2],...[[-2.4,1.2],[2.3,-.6],[2.6,1.9],[-2.7,-1.4]].map(([x,z],i)=>[K(.34+i*.05,5),'#b9a87f',x,.42,z])]),
 tasduvar:()=>birles([0,1,2].flatMap(r=>[-.9,-.45,0,.45,.9].map((x,i)=>[B(.46+((i*7+r*3)%4)*.04,.3,.66+((i+r)%3)*.08),['#c9b88e','#b8a67b','#d3c49c'][(i+r*2)%3],x+(r%2?.18:0)-.05,.16+r*.3,0,0,((i*5+r)%5-2)*.04,0])).concat([[B(2,.24,.5),'#bfae84',0,.12,.5]])),
 neo:(k='#9a6b42',c='#3a2416',e='')=>birles(insan(k,'#a8704a',[[new T3.SphereGeometry(.2,8,6,0,6.3,0,1.6),c,0,1.34,-.03],[B(.34,.3,.12),c,0,1.22,-.13],[B(.46,.12,.34),'#6b4a2b',0,1.02,0],...(e=='c'?[[B(.06,.5,.06),'#7a5230',.36,1,.2,.9],[B(.14,.12,.26),'#4a4038',.36,1.2,.42]]:e=='m'?[[B(.06,1.9,.06),'#7a5230',.34,1,.16],[KON(.07,.24,4),'#4a4038',.34,2.05,.16]]:[])],{kusak:'#5b3b22',cizme:'#a8704a',etek:.18})),
 saman:()=>birles(insan('#6b4a2b','#5b3b22',[[new T3.SphereGeometry(.21,8,6,0,6.3,0,1.6),'#e6dcc2',0,1.34,-.02],[KON(.07,.3,5),'#c98a2b',0,1.3,.28,1.4],...[-1,1].flatMap(y=>[0,1,2,3].map(i=>[B(.16,.8-i*.1,.05),i%2?'#4a4038':'#8a7d6a',y*(.34+i*.17),1.02-i*.05,-.06,0,0,y*(.5+i*.16)])),...[-.12,0,.12].map(x=>[B(.05,.5,.05),'#efe6d0',x,1.66,-.1,-.2,0,-x*2])],{etek:.3,kusak:'#c98a2b'})),
 ceylan:()=>birles([[B(.26,.3,.72),'#c48a52',0,.82,0],[B(.27,.12,.6),'#f3e6cc',0,.68,0],[B(.13,.42,.15),'#c48a52',0,1.12,.38,-.45],[B(.14,.15,.3),'#c48a52',0,1.36,.52],[B(.03,.34,.03),'#3a2416',-.05,1.58,.42,.35],[B(.03,.34,.03),'#3a2416',.05,1.58,.42,.35],[B(.08,.14,.05),'#f3e6cc',0,.95,-.38],...[[-.09,.28,1],[.09,.28,-1],[-.09,-.28,-1],[.09,-.28,1]].map(([x,z,y])=>[B(.06,.7,.06),'#a8713f',x,.36,z,0,0,0,y,.68])]),
 tepelik:()=>birles([[new T3.SphereGeometry(1,26,10,0,6.3,0,1.5708).scale(8.6,5.2,8.2),'#c3ad74',0,-.1,0],[new T3.SphereGeometry(1,20,8,0,6.3,0,1.5708).scale(5.6,5.6,5.2),'#b3a468',0,-.1,0],[Y(.14,.2,1.2,6),'#6b4a2b',.6,5.9,0],[K(.95,7),'#6f8a4a',.6,7.1,0],[K(.6,6),'#7f9a54',1.2,6.8,.3],...[[-2,2.6],[2.4,2.2],[-3,-1.6],[1.2,3.6]].map(([x,z])=>[B(.5,.3,.34),TS,x,4.95-Math.hypot(x,z)*.22,z,.2,.5])]),
 catiy:()=>birles([...Array.from({length:9},(_,i)=>{const a=Math.PI*(.02+i/8*.96);return[B(.14,3.9,.14),'#e9ecee',Math.cos(a)*8.1,1.9,-Math.sin(a)*7.6]}),[new T3.SphereGeometry(1,24,6,Math.PI*0,Math.PI,.62,.72).scale(8.9,5,8.3).rotateY(Math.PI),'#f4f5f3',0,1.1,0],[new T3.TorusGeometry(7.3,.16,5,40,Math.PI).rotateX(-Math.PI/2),'#a9784a',0,1.3,0]]),
 akbabau:()=>birles([[B(.3,.24,.95),'#3a2f28',0,0,0],[B(.14,.14,.3),'#d8b89a',0,.06,.6],[B(.34,.05,.4),'#2b231e',0,0,-.6],...[-1,1].flatMap(x=>[[B(1,.06,.5),'#4a3c32',x*.6,.12,.05,0,0,x*.22],[B(.7,.05,.34),'#2b231e',x*1.4,.3,-.02,0,0,x*.12]])]),
 iskelek:()=>birles([[B(2.2,.12,1),'#a9784a',0,.95,0],...[-1,1].flatMap(x=>[[B(.1,.95,.1),'#7d5632',x,.48,.4],[B(.1,.95,.1),'#7d5632',x,.48,-.4]]),[B(2.2,.06,.06),'#7d5632',0,1.5,.48],...[-1,0,1].map(x=>[B(.06,.55,.06),'#7d5632',x,1.24,.48])])});
const X0=0,Z0=-2.4,YC=5.3,t=[0,9.5,19.5,30.5,42,51.5,61.5,73,84],S=98,KL=['tilki','yilan','akbaba','domuz','turna'],
 cember=(n,r,o=0)=>Array.from({length:n},(_,i)=>{const a=(i+.5+o)/n*6.2832;return[X0+Math.sin(a)*r,Z0+Math.cos(a)*r*.94,a*57.296]});
const DR=cember(11,YC),DV=DR.map((p,i)=>{const a=(i+1)/11*6.2832;return[X0+Math.sin(a)*(YC+.12),Z0+Math.cos(a)*(YC+.12)*.94,a*57.296+180]}).filter((_,i)=>i!=10);
const halka=(ad,tip,n,r,a,b,o)=>({ad,tip,n,r,a,b,o});
const d=CENK.cenk('Göbeklitepe',{S,sakin:1,muzik:'huzun',zemin:'bozkir',R:17,yavas:[-9,-8],gece:[t[6]-.6,t[6]+1.2,t[7]-1.2,t[7]+.4],
 duz:(x,z,h)=>{const r=Math.hypot(x-X0,(z-Z0)/.94);return lerp(.16,h+.25*sm(0,1,1-Math.abs(r-7)/3),sm(4.6,6.6,r))},
 boya:(x,z)=>Math.hypot(x-X0,(z-Z0)/.94)<5?(Math.floor(x*1.4)+Math.floor(z*1.4))%2?'#cfc09a':'#c6b68f':0,
 orman:[[-9,8,5,16,'basak',1],[7,10.5,4.5,10,'basak',1],[-12,-7,4,5,'agac',1.1],[12,-8,4,5,'agac',1.1]],
 b:[`cey:|ceylan|9,3|0 -13 6 80;5 -5 6.5 80;${t[1]-1} 2 7.6 75;${t[1]+2} 17 8 80||ara=1.7 1.6;gorun=-1 ${t[1]+2}`,
  `av:Avcılar|neo:#8a5a36:#2b1a12:m|8,4|0 -15 10.4 80;${t[1]-1} -7.4 9.4 80;${t[1]+3} -12 10 260||ara=1.5 1.3;gorun=-1 ${t[1]+3}`,
  `oc:Taş ocağı|tocak|1|0 10.4 7.4 -30||olcek=.8;duzgun;gorun=-1 ${t[7]}`,
  `us:|neo:#a8774a:#3a2416:c|10,5|0 10.4 9.2 150;${t[2]} 10.4 9.2 150;${t[2]+3} 5 8 250||ara=1.35 3.6;vurus=${t[1]-3} ${t[2]};gorun=-1 ${t[6]-1}`,
  `yt:On tonluk taş|tyatik|1|0 10.4 7.4 -100;${t[2]} 10.4 7.4 -104;${t[2]+3} 7.6 6.4 -115;${t[3]-.6} 1.4 .6 -134;${t[3]+1.4} .4 -1 -140||duzgun;sabityon;olcek=.8;gorun=${t[2]-.2} ${t[3]+1.2}`,
  `is:|neo:#a8774a:#4a2f1c|16,4|0 -9 2 60;${t[2]} -8.6 2 60;${t[3]} -7.4 1.4 70;${t[4]} -7.2 1.8 80||ara=1.1 1.2;gorun=${t[1]} ${t[6]-1}`,
  `ck:|kisi:cocuk|2,2|${t[3]} 6.8 4.6 220;${t[4]} 6.8 4.6 220;${t[4]+4} 2.2 1 200;${t[6]-1} 2.2 1 200||olcek=1.25;kisi;gorun=${t[3]} ${t[6]-1}`,
  `sm:|saman|1|0 0 1.1 180;${t[6]} 0 .7 180;${t[7]} 0 .7 0||olcek=1.35;gorun=${t[6]-.6} ${t[7]-.6}`,
  `kz:Kazı ekibi|isci|6,3|0 -1.5 3.4 180;${t[8]+4} -1.5 1.4 180;${S} -1.5 1 180||ara=1.5 1.3;gorun=${t[8]+1.5} 999;vurus=${t[8]+5} ${S-5}`,
  `gz:|cagdaskadin|6,6|0 0 6.4 180;${S} 0 5.9 180||ara=1.3 1;gorun=${t[8]+8} 999`,
  `g2:|cumerkek:#5b6b7a|5,5|0 .6 7 180;${S} .6 6.7 180||ara=1.5 1;gorun=${t[8]+8} 999`],
 y:[[0,'Buzul Çağı yeni bitti','MÖ 9600. Harran Ovası’na bakan bu tepede ceylan sürüleri dolaşır, yabani buğday kendiliğinden biter. Tarım henüz başlamamıştır.','cey','g'],
  [t[1],'Kayadan sökülen dev','Metal alet yoktur. Ustalar çakmaktaşıyla kireçtaşını oyar, T biçimli dev taşı ana kayadan ayırır.','oc','o',0,undefined,24],
  [t[2],'On ton, yalnız insan gücü','Tekerlek ve yük hayvanı da yoktur. Taşı büyük olasılıkla halatlar ve ağaç kızaklarla, kalabalık bir ekip çeker.','yt','o',0,undefined,-34],
  [t[3],'Taşlar ayağa kalkar','En yüksekleri beş buçuk metreyi bulur. İki dev taş ortaya dikilir, ötekiler çevrelerindeki duvara yerleştirilir.','','k',0,[0,-2],18],
  [t[4],'Kolları olan taşlar','Bu T’ler insanı anlatır: yanlarda kollar, önde birleşen eller, belde kemer vardır. Yüzleri yoktur. Kim olduklarını bilmiyoruz.','','i',0,[0,-2.2],62],
  [t[5],'Taşlara kazınan hayvanlar','Çevredeki taşlarda tilki, yılan, akbaba, turna ve yaban domuzu dolaşır. Bunlar insanlığın bilinen en eski anıtsal kabartmalarındandır.','','y',0,[0,-2],22],
  [t[6],'Ateşin çevresinde','Topluluklar burada buluşup şölen yapar, binlerce ceylan kemiği bundan kalmıştır. Hangi inançla toplandıklarını bugün de bilmiyoruz.','','h',0,[0,-1.8],-20],
  [t[7],'On bin yıllık uyku','MÖ 8000 dolaylarında burası bırakılır, yapılar taş ve toprakla dolar. Yazı, tekerlek ve piramitler daha binlerce yıl sonra gelecektir.','','g',0,[0,-2],14],
  [t[8],'Tarladaki oyma taş','Bir çiftçi tarlasında oyma taşlar bulur. Kazı 1995’te başlar, 2018’de burası Dünya Mirası olur. Çoğu hâlâ toprağın altındadır.','kz','k',0,[0,-1],-16]],
 ses:[...Array.from({length:26},(_,i)=>[t[1]+.3+i*.37,'cekic',.35]),...Array.from({length:7},(_,i)=>[t[2]+1+i*1.35,'davul',.5]),...[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>[t[3]+.9+i*.7,'yikim',i<2?.7:.22]),...Array.from({length:22},(_,i)=>[t[6]+.5+i*.48,'davul',i%4?.35:.75]),[t[7]+1,'yikim',.5],[t[7]+3,'yikim',.4]],
 efekt(s,S,a){const ekle=(tip,L,olcek,don)=>{const m=Maket.kume(tip,L.length);s.ic.add(m);const g={n:L.length,sabit:L,tip,m,olcek,u:L.map(p=>({sb:p,o:1e9,s:1,p:0,f:1})),don};s.birim.push(g);return g};
  const kk=(t0,sr=1.5)=>(i,T,y,k)=>{const q=sm(t0(i),t0(i)+sr,T);return[y-.1,-(1-q)*1.5,k*sm(t0(i)-.5,t0(i),T)]};
  // ortadaki çift: dar yüzleri (elleri) güneye, seyirciye bakar
  ekle('tbuyuk',[[X0-1.35,Z0,-90],[X0+1.35,Z0,-90]],1.05,kk(i=>t[3]+.6+i*2.4,2.2));
  KL.forEach((k,j)=>{const L=DR.map((p,i)=>[p[0],p[1],p[2],i]).filter(p=>p[3]%5==j);ekle('tdirek:'+k,L,.98,kk(i=>t[3]+2.4+L[i][3]*.68,1.1))});
  ekle('tasduvar',DV,1.18,(i,T,y,k)=>[y-.05,0,k*sm(t[3]+4+i*.6,t[3]+5+i*.6,T)]);
  {const yt=s.birim.find(b=>b.ad=='yt'),n=18;ekle('neo:#8f5f3a:#2b1a12',Array.from({length:n},()=>[0,0,0]),1,(i,T,y,k,rr)=>{const p=s.yer(yt,0,T),h=p[2],x=(i%2?1:-1)*.78,z=3.3+Math.floor(i/2)*.82,yr=T>t[2]&&T<t[3]-.5;if(rr){rr[0]=p[0]+Math.cos(h)*x+Math.sin(h)*z;rr[1]=p[1]-Math.sin(h)*x+Math.cos(h)*z;rr[2]=h}return[y+(yr?Math.abs(Math.sin(T*5+i))*.07:0),yr?.34:0,k*sm(t[1]+6,t[1]+7.5,T)*(1-sm(t[3]+.6,t[3]+1.4,T))]})}
  // kaldırma halatçıları ve toz
  for(let j=0;j<13;j++){const T0=j<2?t[3]+2.5+j*2.4:t[3]+3.3+(j-2)*.68,p=j<2?[X0+(j?1.35:-1.35),Z0]:DR[j-2];for(let k=0;k<7;k++)s.ekle('duman',{t:T0,o:1.5,x:p[0]+(rnd()-.5),y:.3,z:p[1]+(rnd()-.5),vx:(rnd()-.5)*2.4,vz:(rnd()-.5)*2.4,vy:.7,r:.34,toz:1})}
  for(let T=t[2]+1;T<t[3];T+=.09){const q=s.birim.find(b=>b.ad=='yt'),p=q&&s.yer(q,0,T);if(p)s.ekle('duman',{t:T,o:1.3,x:p[0]+(rnd()-.5)*2,y:.2,z:p[1]+(rnd()-.5)*2,vy:.5,r:.26,toz:1})}
  for(let T=t[1];T<t[2];T+=.16)s.ekle('kivilcim',{t:T,o:.35,x:10.4+(rnd()-.5)*4,y:.8,z:7.4+(rnd()-.5)*3,vx:(rnd()-.5)*3,vy:1.6,vz:(rnd()-.5)*3,r:.05});
  // şölen: dönen halka, ateş ve meşaleler
  const hl=(tip,n,r,yon,f)=>{const L=Array.from({length:n},(_,i)=>[X0,Z0,0]);const g=ekle(tip,L,1.12,(i,T,y,k,rr)=>{const b=i/n*6.2832+yon*(T-t[6])*.22;if(rr){rr[0]=X0+Math.sin(b)*r;rr[1]=Z0+2.2*0+Math.cos(b)*r*.94;rr[2]=b+Math.PI/2*yon}return[y+Math.abs(Math.sin(T*4.2+i))*.16,Math.sin(T*4.2+i)*.1,k*sm(t[6]-.8,t[6],T)*(1-sm(t[7]-.8,t[7],T))]});return g};
  hl('neo:#8f5f3a',16,3.9,1);hl('neo:#b08a5a:#2b1a12',26,7.2,-1);
  a.ates(s,X0,Z0+2.1,t[6]-.2,t[7]-.4,.9);
  ekle('mesale',cember(6,6.2,.3).map(p=>[p[0],p[1],0]),1.1,(i,T,y,k)=>[y,0,k*sm(t[6]-1,t[6],T)*(1-sm(t[7]-.8,t[7],T))]);for(const p of cember(6,6.2,.3))for(let T=t[6];T<t[7]-.6;T+=.11)s.ekle('alev',{t:T,o:.4,x:p[0],y:2,z:p[1],vy:.8,r:.16});
  for(let T=t[6];T<t[7]-1;T+=.05)s.ekle('kivilcim',{t:T,o:2.4,x:X0+(rnd()-.5),y:1,z:Z0+2.1+(rnd()-.5),vx:(rnd()-.5)*.8,vy:2+rnd()*1.4,vz:(rnd()-.5)*.8,r:.06});
  // toprak örter, kazı açar
  ekle('tepelik',[[X0,Z0,0]],1,(i,T,y,k)=>{const q=sm(t[7]+.6,t[7]+6,T)*(1-sm(t[8]+.6,t[8]+4,T));return[y-.3-(1-q)*6.4,0,k*(q>.01?lerp(.8,1,q):0)]});
  for(let T=t[7]+.5;T<t[7]+6;T+=.04){const b=rnd()*6.28,r=rnd()*6.5;s.ekle('duman',{t:T,o:1.9,x:X0+Math.sin(b)*r,y:.4+rnd()*2,z:Z0+Math.cos(b)*r,vx:(rnd()-.5),vy:.5,vz:(rnd()-.5),r:.5,toz:1})}
  for(let T=t[8]+.6;T<t[8]+4;T+=.07){const b=rnd()*6.28,r=rnd()*6.5;s.ekle('duman',{t:T,o:1.4,x:X0+Math.sin(b)*r,y:.6,z:Z0+Math.cos(b)*r,vy:.6,r:.36,toz:1})}
  ekle('catiy',[[X0,Z0,0]],1,(i,T,y,k)=>{const q=sm(t[8]+6,t[8]+8.4,T);return[y+(1-q)*7,0,k*(q>0?1:0)]});
  ekle('iskelek',[-4.4,-2.2,0,2.2,4.4].map(x=>[x,5,0]),1,(i,T,y,k)=>[y,0,k*sm(t[8]+5+i*.3,t[8]+6+i*.3,T)]);
  const mv=[...[...Array(3)].map((_,i)=>i)];const g=ekle('akbabau',mv.map(()=>[0,0,0]),.8,(i,T,y,k,rr)=>{const b=T*.24+i*2.1,r=9+i*1.6;if(rr){rr[0]=Math.sin(b)*r;rr[1]=-2+Math.cos(b)*r;rr[2]=b+1.57}return[7+i*.7+Math.sin(T+i)*.4,0,k*(1-sm(t[6]-1,t[6],T)*(1-sm(t[7],t[7]+1,T)))]})}});
if(d)d.zt={'On bin yıllık uyku':'MÖ 8000','Tarladaki oyma taş':'1995'}}
