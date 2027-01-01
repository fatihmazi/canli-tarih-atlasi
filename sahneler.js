// Savaş sahneleri. Koordinat: x doğu, z güney. yol: [saniye,x,z,yön°,açıklık]; yön 180 = kuzeye bakar.
const SAHNE=(()=>{const {sm,rnd,cl}=Maket;
const hyp=Math.hypot,tepe=(x,z,a,b,r,h)=>h*Math.exp(-((x-a)**2+(z-b)**2)/(r*r));
const parca=(p,x,z)=>{let ic=false,m=1e9;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if((b>z)!=(d>z)&&x<(c-a)*(z-b)/(d-b)+a)ic=!ic;const t=cl(((x-a)*(c-a)+(z-b)*(d-b))/((c-a)**2+(d-b)**2));m=Math.min(m,hyp(x-a-t*(c-a),z-b-t*(d-b)))}return ic?m:-m};
/* ---------- Mohaç 1526 ---------- */
const tuna=(x,z)=>x-(27.5+Math.sin(z*.13)*1.6),csele=(x,z)=>Math.abs(z-(-19.5+Math.sin(x*.35)*1.3))-1.15;
const mohac={olay:'Mohaç Savaşı',muzik:'hucum',lon:18.65,lat:45.94,R:32,olcek:.235,sure:62,
 yuk(x,z){let h=.35+tepe(x,z,-6,27,13,2.6)+tepe(x,z,14,27,9,1.8)+tepe(x,z,-28,2,7,2.2)+Math.sin(x*.4)*Math.cos(z*.37)*.12;h=h*sm(0,3,-tuna(x,z))-1.1*sm(-1.5,1,tuna(x,z));if(x>9)h-=1.35*sm(9,12,x)*(1-sm(-.7,.7,csele(x,z)));return h},
 renk(x,z,h){return h<.05?'#a89a6b':x>17&&z<-12?'#8a9a5e':z>18&&h>1?'#b7ab6f':(x*.7+z)%13>7?'#b9b56f':'#a9b06a'},
 kam:[[0,0,2,58,64],[9,0,8,40,46],[15,0,4,34,40],[22,2,7,48,42],[30,0,10,30,30],[36,-6,-12,42,46],[45,0,2,62,50],[52,18,-16,38,26],[62,0,0,56,62]],
 yazi:[[0,'','29 Ağustos 1526, Mohaç ovası. Osmanlı ordusu güneyde, Macar ordusu kuzeydedir.'],
  [6.5,'Topçu ve tüfek','Toplar birbirine zincirlenir. Tüfekli yeniçeriler arkalarında duvar olur.','yen'],
  [13,'Ağır süvari hücumu','Tomori’nin zırhlı atlıları, mızraklarıyla öndeki Rumeli askerine yüklenir.','mac1'],
  [19,'Turan taktiği: yanlara açılma','Rumeli sipahileri iki yana çekilir. Macar atlıları açılan boşluğa dalar.','rumS'],
  [26,'Tüfek duvarı','Yeniçeriler sıra sıra ateş eder. Hücum topların önünde durur.','yen'],
  [33,'Pusudan çıkış','Akıncılar tepenin ardından çıkar, arkaya dolanıp Macar ordugâhını yakar.','aki'],
  [40.5,'Turan taktiği: çember','Kanatlar kapanır. Macar ordusu kılıç ve mızrak arasında ortada kalır.','rumS'],
  [49,'Kralın sonu','Kral II. Layoş kaçarken Csele deresinde boğulur.','kral'],
  [55.5,'Sonuç','Meydan savaşı yaklaşık iki saatte biter. Yanlara açılma Osmanlı kaynaklarında plan, Macar tarihçiliğinde bozgun olarak anlatılır.']],
 birlik:[
  {ad:'topc',etiket:'Zincirli toplar',tip:'top',n:15,kol:15,ara:[2,1],duzgun:1,yol:[[0,0,13,180]]},
  {ad:'yen',etiket:'Yeniçeri tüfekçileri',tip:'yeniceri',n:99,kol:33,ara:[.95,1.25],duzgun:1,yol:[[0,0,16.6,180]],olum:[[.05,24,33]]},
  {ad:'rumS',etiket:'Rumeli sipahileri',tip:'sipahi',at:1,n:40,kol:8,ara:[1.35,2],yol:[[0,-6,3,180],[17.5,-6,3,180],[21.5,-16.8,7,180],[39,-16.8,7,120],[43,-9,3,90,.95],[52,-5,1,60],[62,-6,-2,20]],olum:[[.12,16.5,20],[.06,42,48]]},
  {ad:'rumG',tip:'sipahi',at:1,n:40,kol:8,ara:[1.35,2],yol:[[0,6,3,180],[17.5,6,3,180],[21.5,18,8,180],[39,18,8,240],[43,9,3,270,.95],[52,5,1,300],[62,6,-2,340]],olum:[[.12,16.5,20],[.06,42,48]]},
  {ad:'ana',etiket:'Anadolu sipahileri',tip:'anadolu',at:1,n:35,kol:7,ara:[1.35,2],yol:[[0,21,19,200,.8],[26,21,19,200,.8],[31,20,15,220],[40,19,14,230],[45,12,-3,270],[62,11,-5,300]],olum:[[.06,42,48]]},
  {ad:'aki',etiket:'Akıncılar',tip:'akinci',at:1,n:40,kol:5,ara:[1.35,1.9],derin:1,vurus:[36,53],yol:[[0,-27.2,11,180,.62],[31,-27.2,11,180,.62],[34.5,-21,-12,150,1,1],[37,-7,-25,90,1,1],[40.5,2,-22,45,1,1],[44.5,1,-10,0,1.3],[62,1,-8,0,1.4]],olum:[[.08,41,50]]},
  {ad:'mac1',etiket:'Macar ağır süvarisi',tip:'sovalye',at:1,n:50,kol:10,ara:[1.35,2],yol:[[0,0,-9,0],[12.5,0,-9,0],[17,0,-1.5,0,1,1],[22.5,0,6.5,0,.95],[29,0,7,0],[37,2,3,20],[62,2,2,0]],olum:[[.1,16.5,20],[.5,26,34],[.4,36,49]]},
  {ad:'mac2',tip:'sovalye',at:1,n:40,kol:10,ara:[1.35,2],yol:[[0,0,-16,0],[20,0,-16,0],[27.5,1,0,0],[33,3,1.5,0],[46,4,-2,0],[62,4,-2,0]],olum:[[.35,28,34],[.55,41,50]]},
  {ad:'yayS',tip:'piyade',n:42,kol:14,ara:[1,1.3],yol:[[0,-12,-11,0],[23,-12,-11,0],[31,-9,-4,0],[62,-8,-3,0]],olum:[[.5,34,44],[.4,44,52]]},
  {ad:'yayG',tip:'piyade',n:42,kol:14,ara:[1,1.3],yol:[[0,12,-11,0],[23,12,-11,0],[31,10,-4,0],[62,9,-4,0]],olum:[[.5,34,44],[.4,44,52]]},
  {ad:'macT',tip:'top',n:8,kol:8,ara:[2.2,1],duzgun:1,yol:[[0,0,-5.6,0]]},
  {ad:'kral',etiket:'Kral II. Layoş',etiketY:3.8,tip:'kral',at:1,olcek:1.15,n:1,yol:[[0,0,-19,0],[24,0,-19,0],[30,6,-7,0],[46,8,-8,60],[53,19.5,-19.2,80],[62,19.5,-19.2,80]],don:(i,T,y,s)=>T>53?[y-sm(53,55,T)*1.4,sm(53,54,T)*1.3,s*(1-sm(55,56,T))]:null},
  {ad:'muh',tip:'sovalye',at:1,n:5,kol:2,yol:[[0,3,-19,0],[24,3,-19,0],[30,8,-8,0],[46,10,-9,60],[53,17,-16.5,90],[57,23,-13,90],[62,23.5,-9,90]]}],
 sabit:[['otag',[[-6,27,0]],1.25],['cadir',[[-10,26.5],[-1.5,26],[-13,24.5],[2,28],[-8,29.5]],1],['cadir',[[-12,-25],[-8,-27],[-4,-24.5],[0,-27],[4,-25],[-15,-22.5],[8,-27],[-6,-29.5],[2,-29.5]],1.1],
  ['sancakO',[[-9,18.6,90],[0,18.8,90],[9,18.6,90],[-6,24.4,90]],1.25],['sancakM',[[-4,-21,90],[6,-21.5,90],[-10,-22,90]],1.2],
  ['agac',[[-29,-3],[-27,-5],[-22,0],[-21,3],[-28,5],[-20.6,5.4],[-22,-3],[-29,12],[-26,17],[-22,20],[21,-24],[24,-22],[17,-26],[14,-23],[23,8],[24,3],[22.5,-7],[-24,-14],[-26,-10],[21,24],[24,18],[17,29]],1.5]],
 oklar:[{t:[13,18.5],p:[[0,-5],[0,0],[0,5]],r:'#2b4f98',w:1.1},{t:[18.5,25.5],p:[[-6,1],[-12,2],[-19,6]]},{t:[18.5,25.5],p:[[6,1],[12,2],[19,6]]},
  {t:[32.5,40],p:[[-25,7],[-24,-10],[-14,-22],[0,-20]]},{t:[40,48.5],p:[[-19,6],[-14,3],[-7,2]]},{t:[40,48.5],p:[[19,6],[14,3],[7,2]]},{t:[40,48.5],p:[[1,-19],[1,-13],[1,-7]]}],
 efekt(s){const b=n=>s.birim.find(q=>q.ad==n);
  const zp=[];for(let x=-13.9;x<14;x+=.4)zp.push([x,12.7,90]);const zm=Maket.kume('zincir',zp.length);s.ic.add(zm);s.birim.push({n:zp.length,sabit:zp,tip:'zincir',m:zm,olcek:1,u:zp.map(p=>({sb:p,o:1e9,s:1,p:0,f:1})),don:(i,T,y,sc)=>[y+.75-Math.abs(Math.sin((zp[i][0])/2*Math.PI+1.57))*0-.22*Math.abs(Math.sin(zp[i][0]/2*Math.PI)),i%2*1.57,sc]});
  for(const T of[14.5,23.4,26.5,30,33.5])for(let i=0;i<15;i++){const p=s.yer(b('topc'),i,T);s.ates(T+rnd()*.7,p[0],p[1],Math.PI,1.2,14)}
  for(const T of[12.5,16])for(let i=0;i<8;i++){const p=s.yer(b('macT'),i,T);s.ates(T+rnd()*.6,p[0],p[1],0,1,13)}
  for(let v=0;v<12;v++)for(let i=0;i<33;i++){const p=s.yer(b('yen'),i+33*(v%3),24);s.ates(25+v*.78+rnd()*.22,p[0],p[1],Math.PI,.5,0,1.05)}
  s.toz(b('mac1'),13,22.5,.07);s.toz(b('mac2'),20.5,28,.09);s.toz(b('rumS'),18,22,.12);s.toz(b('rumG'),18,22,.12);s.toz(b('aki'),31.5,44,.08);s.toz(b('rumS'),39.5,44,.12);s.toz(b('rumG'),39.5,44,.12);
  s.carpis(0,1.5,16.5,20.5,7,.045);s.carpis(0,-1,41.5,53,9,.035);
  for(const[x,z]of[[-8,-27],[-4,-24.5],[0,-27],[4,-25]])s.yangin(x,z,36.5+rnd()*2,62,1.3);
  for(let T=52.8;T<54.6;T+=.05)s.ekle('duman',{t:T,o:.8,x:19.5+(rnd()-.5),y:0,z:-19.2+(rnd()-.5),vx:(rnd()-.5)*2,vz:(rnd()-.5)*2,vy:1.6,r:.22})}};
/* ---------- İstanbul 1453 ---------- */
const pera=[[-40,-40],[17,-40],[15.5,-22],[13.5,-12],[12,-3],[8,.6],[2,-.6],[-6,-4.5],[-14,-9.5],[-22,-15],[-40,-22]],sur=[[-40,-12],[-22,-7.5],[-14,-2],[-6,3],[2,6.4],[8,8],[9.6,12],[4,16.5],[-4,19.5],[-14,24],[-20,31],[-40,40]],asya=[[40,-40],[25,-40],[23,-20],[22,-8],[21,2],[25,11],[40,17]];
const rota=[[18.2,-10.5],[14.5,-13.5],[10,-17],[4,-18],[-2.5,-14],[-6.5,-8],[-7.8,-2.6]];
const surX=z=>-15.4-(z+2)*.05,topY=[];
const ist={olay:'İstanbul’un fethi',muzik:'hucum',lon:28.97,lat:41.02,R:33,olcek:.225,sure:70,
 yuk(x,z){const a=parca(pera,x,z),b=parca(sur,x,z),c=parca(asya,x,z),m=Math.max(a,b,c);let h=m>0?.12+.5*sm(0,2.2,m):-1*sm(0,1.2,-m)-.12;if(m>0)h+=tepe(x,z,3,-17.5,9,3)*sm(0,5,a)+tepe(x,z,4,12,4,.9)*sm(0,3,b)+tepe(x,z,-7,11,6,.8)*sm(0,4,b)+tepe(x,z,30,-6,9,2)*sm(0,4,c);return h},
 renk(x,z,h){return h<.2?'#d8c690':x>-15.6&&parca(sur,x,z)>0?'#c9b88c':h>2?'#8d9b5a':'#a7ad68'},
 kam:[[0,0,2,62,66],[8,8,2,42,38],[15,8,-4,44,40],[21,5,-15,34,25],[28,-4,-9,38,27],[35,-9,-3,40,34],[42,-19,9,34,25],[52,-17,9,28,24],[60,-8,9,44,40],[70,0,3,60,64]],
 gece:[14.5,16.5,28,30.5],
 yazi:[[0,'','6 Nisan 1453. Sultan II. Mehmed İstanbul’u karadan ve denizden kuşatır.'],
  [7,'Haliç zinciri','Haliç’in ağzı kalın bir zincirle kapalıdır. Osmanlı kadırgaları içeri giremez.','zin'],
  [15,'Gemilerin karadan yürütülmesi','21-22 Nisan gecesi gemiler yağlı kızaklara alınır. Askerler ve öküzler onları tepeden aşırır.','gemi'],
  [29,'Haliç’te sabah','Gün ağarınca Osmanlı gemileri Haliç’tedir. Savunma ikiye bölünmek zorunda kalır.','gemi'],
  [37,'Kuşatma topları','Dönemin en büyük topları surları haftalarca döver. Surda gedik açılır.','bt'],
  [48,'29 Mayıs: son hücum','Azaplar merdivenlerle, yeniçeriler kılıçla gediğe yüklenir. Okçular surları tarar.','dal'],
  [61.5,'Sonuç','Şehir 53 günlük kuşatmanın sonunda alınır. Gemi sayısı ve izlenen yol kaynaklarda değişir.']],
 birlik:[
  {ad:'gemi',etiket:'Osmanlı kadırgaları',tip:'kadirga',gemi:1,n:13,kervan:.82,gorunHep:1,yol:[[0,17.8,-13,180],[1,17.8,-13,180]]},
  {ad:'filo',tip:'kadirga',gemi:1,n:7,kol:2,ara:[1.9,4.4],yol:[[0,18,-24,0],[7.5,17.6,-13,0],[10.5,14,3,300],[12.4,13.6,3.6,270],[15.5,17.5,-3,180],[22,18,-24,180],[70,18,-26,180]]},
  {ad:'kar',tip:'karaka',gemi:1,sabityon:1,n:4,kol:1,ara:[1,2],yol:[[0,4.6,3.4,90]]},
  {ad:'cek1',tip:'azap',n:36,kol:2,yol:[[0,0,0,0]]},{ad:'okz',tip:'okuz',n:26,yol:[[0,0,0,0]]},{ad:'kzk',tip:'kizak',n:13,yol:[[0,0,0,0]]},
  {ad:'mes',tip:'mesale',n:26,sabit:[]},
  {ad:'bt',etiket:'Büyük kuşatma topu',tip:'buyuktop',n:1,olcek:1.15,yol:[[0,-19.6,8.6,90]]},
  {ad:'tp',tip:'top',n:12,kol:12,ara:[1.65,1],duzgun:1,yol:[[0,-20.6,6.5,90]]},
  {ad:'yen',tip:'yeniceri',n:48,kol:16,ara:[.95,1.2],duzgun:1,yol:[[0,-24.2,7,90]]},
  {ad:'okc',etiket:'Okçular',tip:'okcu',n:40,kol:20,ara:[.8,1.2],yol:[[0,-27.4,7,90],[43,-27.4,7,90],[48,-17.9,9.5,90,1.3],[70,-17.9,9.5,90,1.3]]},
  {ad:'aza',etiket:'Azaplar',tip:'azap',n:42,kol:7,ara:[1.05,1.1],yol:[[0,-20.5,19.6,90],[46,-20.5,19.6,90],[51,-17.4,15,90,1],[56,-17.2,14,90],[62,-17.3,13,90]],olum:[[.45,49.5,56]]},
  {ad:'dal',etiket:'Yeniçeriler kılıçla gedikte',tip:'dalkilic',n:46,kol:6,ara:[.95,1.15],vurus:[53,61],yol:[[0,-20.5,-4.3,90],[47.5,-20.5,-4.3,90],[51.5,-19.5,8.5,90,.8],[55,-14.8,8.5,90,.7],[61,-6.5,9.5,90,1.7],[70,-4,10,90,2]],olum:[[.2,52.5,58]]},
  {ad:'sav',tip:'savunan',n:30,kol:10,ara:[1.1,1.2],vurus:[52,60],yol:[[0,-12.2,8.5,270],[48,-12.2,8.5,270],[55,-12.6,8.5,270,.8],[70,-11,8.5,270]],olum:[[.95,53,61]]},
  {ad:'fic',tip:'fici',n:12,yol:[[0,0,0,0]],don:0}],
 sabit:[['ayasofya',[[5.4,11.6,90]],1],['galata',[[6,-3.6]],1.05],['otag',[[-30.2,7,0]],.9],['cadir',[[-29.5,2],[-28.6,12],[-26.4,16.6],[-28.5,-3],[-26,-1]],.95],['sancakO',[[-22.6,3,0],[-22.6,11,0]],1.2],
  ['ev',Array.from({length:44},(_,i)=>{for(;;){const x=-13+(i*7.31%1+(i%11))*1.95,z=-1+((i*3.77)%21);if(parca(sur,x,z)>1.5&&hyp(x-5.4,z-11.6)>3&&x>-9.5)return[x,z,i*37%90];i+=1.37}}),.9],['ev',[[8.6,-3],[4,-3],[7.6,-1.4],[9.6,-5]],.9],
  ['agac',[[8,-22],[-1,-24],[-6,-20],[12,-20],[-12,-16],[-10,-22],[4,-27],[28,-14],[27,-3],[30,3],[-18,-22],[13,-28],[-3,-29],[-22,-19],[9,-12.6],[-2,-8]],1.35]],
 oklar:[{t:[10,14],p:[[17,-8],[15.5,1],[11.5,4.2]]},{t:[15.2,19.6],p:[[17.8,-12.6],[14.5,-14],[10,-17],[4,-18],[-2.5,-14],[-6.5,-8],[-7.6,-4]],w:.9},{t:[48,52],p:[[-22,8.5],[-17,8.5],[-10,9]],w:1.1}],
 kur0(s){const f=n=>s.d.birlik.find(q=>q.ad==n);
  const yer=(i)=>{const c=i%2,r=Math.floor(i/2);return[-9.2-r*2.1-(c?.5:0),-3.4-r*1.05+(c?2:0)]};
  s.d.rotaYer=(i,T)=>{const t0=15.5+i*.72,yol=[[0,17+(i%3)*1.4,-22+Math.floor(i/3)*3.2],[t0-1,17+(i%3)*1.4,-22+Math.floor(i/3)*3.2]];rota.forEach((p,k)=>yol.push([t0+k*1.05,p[0],p[1]]));const e=yer(12-i>=0?i:i);yol.push([t0+7.8,(e[0]-7.8)/2,(e[1]-2.6)/2]);yol.push([t0+9,e[0],e[1]]);
   let k=0;while(k<yol.length-1&&T>=yol[k+1][0])k++;const a=yol[k],b=yol[Math.min(k+1,yol.length-1)];if(a===b)return[a[1],a[2],Math.PI*.6];const t=(T-a[0])/(b[0]-a[0]);return[a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,k<1?0:Math.atan2(b[1]-a[1],b[2]-a[2])]}},
 efekt(s){const b=n=>s.birim.find(q=>q.ad==n),d=s.d;d.kur0(s);
  const yon=(i,T)=>{const p=d.rotaYer(i,T),q=d.rotaYer(i,T+.5),h=hyp(q[0]-p[0],q[1]-p[1]);return[p[0],p[1],h>.05?Math.atan2(q[0]-p[0],q[1]-p[1]):p[2]]};
  s.yer=(o,i,T)=>{const nm=o.ad;if(nm=='gemi')return yon(i,T);if(nm=='kzk')return yon(i,T);
   if(nm=='okz'){const p=yon(i>>1,T+.62);return[p[0]+Math.cos(p[2])*(i%2-.5)*.9,p[1]-Math.sin(p[2])*(i%2-.5)*.9,p[2]]}
   if(nm=='cek1'){const p=yon((i/3|0)%13,T+(i%3)*.16-.16),k=(i%2*2-1)*1.05;return[p[0]+Math.cos(p[2])*k,p[1]-Math.sin(p[2])*k,p[2]]}
   if(nm=='fic')return[-10.5-i*.42,-5.9+i*.92-(i*.2),.4];return Maket.Sahne.prototype.yer.call(s,o,i,T)};
  const kara=(o,f)=>o.don=(i,T,y,sc,r)=>{const h=s.y(r[0],r[1]);return[y,0,sc*sm(-.02,.25,h)*(T>14.8&&T<34?1:0)]};kara(b('okz'));kara(b('cek1'));kara(b('kzk'));
  b('fic').don=(i,T,y,sc,r)=>[Math.max(s.y(r[0],r[1]),0),0,sc*sm(32+i*.25,32.6+i*.25,T)];
  // surlar
  const seg=[];for(let z=-1.6;z<24;z+=1.6)seg.push([surX(z),z,3]);const g=Maket.kume('sur',seg.length),kl=[];const B={ad:'sur',tip:'sur',n:seg.length,sabit:seg,m:g,u:seg.map(p=>({sb:p,o:1e9,s:1,p:0,f:1}))};s.ic.add(g);
  B.don=(i,T,y,sc)=>{const z=seg[i][1],k=z>6.3&&z<11?1:0;if(!k)return[y,0,sc];const q=sm(39+(i%3)*2,44.5+(i%3)*.6,T);return[y-q*1.75,q*.5*(i%2?1:-1),sc]};s.birim.push(B);
  const kul=[-2.4,2.4,5.7,11.8,15.8,20,24].map(z=>[surX(z)-.5,z,0]);const kd=[[-10,1.2],[-4,4.6],[2,7],[7.6,9],[8.4,12.4],[3.6,15.4],[-4,18.4],[-10,21]].map(p=>[...p,0]);for(const L of[kul,kd]){const m=Maket.kume('kule',L.length);s.ic.add(m);s.birim.push({n:L.length,sabit:L,tip:'kule',m,olcek:L==kd?.62:1,u:L.map(p=>({sb:p,o:1e9,s:1,p:0,f:1}))})}
  // zincir
  const zn=26,zp=Array.from({length:zn},(_,i)=>[8.2-.1*i/zn,1+i/(zn-1)*6.8,0]);const zm=Maket.kume('zincir',zn);s.ic.add(zm);s.birim.push({ad:'zin',etiket:'Haliç zinciri',etiketY:2.4,n:zn,sabit:zp,tip:'zincir',m:zm,olcek:1.5,u:zp.map(p=>({sb:p,o:1e9,s:1,p:0,f:1})),don:(i,T,y,sc)=>[.32-Math.sin(i/(zn-1)*Math.PI)*.25,i%2*1.57,sc]});
  // meşaleler
  const M=b('mes');M.sabit=[];for(let i=0;i<26;i++){const t=i>>1,k=t/12*(rota.length-2.2)+.6,a=Math.floor(k),f=k-a,p=rota[a],q=rota[a+1],dx=q[0]-p[0],dz=q[1]-p[1],l=hyp(dx,dz),w=(i%2*2-1)*1.9;const r=[p[0]+dx*f-dz/l*w,p[1]+dz*f+dx/l*w,0];M.u[i].sb=r;if(s.y(r[0],r[1])>.1)for(let T=15;T<30;T+=.2)s.ekle('alev',{t:T,o:.45,x:r[0],y:s.y(r[0],r[1])+1.2,z:r[1],vy:1.1,r:.22})}
  M.don=(i,T,y,sc,r)=>[y,0,sc*(T>14&&T<31&&s.y(r[0],r[1])>.1?1:0)];
  // toplar
  for(const T of[37.5,40.5,43.4,46.4]){const p=s.yer(b('bt'),0,T);s.ates(T,p[0]+1.6,p[1],Math.PI/2,2.6,9,1);for(let i=0;i<14;i++)i||s.duy(T+.42,'yikim',.9),s.ekle('duman',{t:T+.42,o:1.6,x:surX(9)-.6,y:1+rnd()*1.4,z:7+rnd()*4,vx:(rnd()-.7)*2,vz:(rnd()-.5)*2,vy:1+rnd(),r:.5,toz:1})}
  for(let v=0;v<8;v++)for(let i=0;i<12;i++){const p=s.yer(b('tp'),i,40);if(rnd()<.6)s.ates(36.8+v*1.4+rnd(),p[0],p[1],Math.PI/2,1.05,6)}
  for(let i=0;i<4;i++)s.ates(33+i*.9,-9.5-i*2,-2.5-i,.7,1,9,.8);
  for(let v=0;v<9;v++)for(let i=0;i<40;i+=1){if(rnd()<.45){const T=48.6+v*1.15+rnd()*.6,p=s.yer(b('okc'),i,T);s.okat(T,p[0],p[1],Math.PI/2+(rnd()-.5)*.3)}}
  for(let i=0;i<60;i++)s.okat(48.5+rnd()*7,surX(9)+.3,rnd()*16,-Math.PI/2+(rnd()-.5)*.5,2.4);
  s.carpis(-14,8.6,52.5,60.5,2.6,.05);for(let v=0;v<30;v++){const p=s.yer(b('yen'),v*2%48,50);s.ates(49+v*.25,p[0],p[1],Math.PI/2,.45,0,1.05)}
  // merdivenler
  const mg=new THREE.BoxGeometry(.07,3,.07),mt=new THREE.MeshLambertMaterial({color:'#6b4a2b'});s.mer=[];for(const z of[12.8,14.4,17.4,18.8]){const g=new THREE.Group();for(const k of[-.25,.25]){const m=new THREE.Mesh(mg,mt);m.position.z=k;g.add(m)}for(let i=0;i<7;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.06,.06,.55),mt);m.position.y=-1.3+i*.43;g.add(m)}g.position.set(surX(z)-1.05,1.75,z);g.rotation.z=-.36;s.ic.add(g);s.mer.push(g)}
  const fl=new THREE.Mesh(Maket.geo('sancakO'),Maket.mat);fl.geometry=fl.geometry.clone();fl.geometry.setAttribute('anim',new THREE.Float32BufferAttribute(new Float32Array(fl.geometry.attributes.position.count*2),2));fl.position.set(surX(5.7)-.5,3.6,5.7);s.ic.add(fl);s.fl=fl},
 kare(s,T){for(const m of s.mer){m.scale.setScalar(Math.max(.001,sm(50,51,T)))}s.fl.scale.setScalar(Math.max(.001,1.3*sm(59.5,60.5,T)))}};
return[ist,mohac]})();
