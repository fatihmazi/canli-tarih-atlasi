// Sahne kalıpları: her olay birkaç satırla tanımlanır. Koordinat: x doğu, z güney, yön 180 kuzeye bakar.
const SAHNE_=[];const KLP=(()=>{const {sm,rnd,cl,lerp}=Maket,hyp=Math.hypot,tp=(x,z,a,b,r,h)=>h*Math.exp(-((x-a)**2+(z-b)**2)/(r*r));
const AT=/^(sipahi|anadolu|akinci|sovalye|kral|suvari|atliokcu|savasar)/,GM=/^(karavela|goke|kadirga|karaka|kalyon|galeas|buharli|zirhli|sandal|cikarma|mayin)/;
// birlik kısaltması: [ad, etiket, tip, sayı, sıra, yol, ek]
const B=([ad,etiket,tip,n,kol,yol,o={}])=>({ad,etiket,tip,n,kol,yol,at:AT.test(tip)?1:0,gemi:GM.test(tip)?1:0,ara:AT.test(tip)?[1.35,2]:GM.test(tip)?[2.4,4.6]:/^fil/.test(tip)?[3.2,4]:/top$|topu$/.test(tip)?[2,1]:[1,1.25],...o});
const ekle=d=>{d.R??=15;d.olcek??=.3;d.birlik=(d.b||[]).filter(Boolean).map(B);d.sabit??=[];d.kam??=[[0,0,-1,54,31],[d.sure,0,0,40,26]];d.muzik??='';SAHNE_.push(d);return d};
const cim=(x,z,h)=>h<.04?'#b3a372':(x*.6+z)%9>5?'#b3b36a':'#a3ab66',duz=(x,z)=>.3+Math.sin(x*.5)*Math.cos(z*.45)*.08;
const ele=(s,n)=>s.birim.find(q=>q.ad==n);
const yuksel=(a,b,h)=>(i,T,y,s)=>[y-h*(1-sm(a,b,T)),0,s*(T>a?1:.001)];
const PADC=['#c3342b','#2f7a5b','#34608f','#7b4a8c','#a06d10','#8f231c'];
/* ---- cülus: taht, biat, sancaklar ---- */
function culus(olay,ad,metin,o={}){const c=o.renk||PADC[SAHNE_.length%6],ask=o.asker||'yeniceri',S=o.sure||8.5;return ekle({olay,kisa:1,sure:S,muzik:o.muzik||'mehter',yuk:()=>.25,renk:(x,z)=>Math.abs(x)<1.7&&z>-7?'#a93228':(Math.floor(x/1.6)+Math.floor(z/1.6))%2?'#ddd0b0':'#cdbd97',
 kam:[[0,0,-1,38,30],[S*.45,0,-4,22,17],[S,0,-2,30,25]],yazi:[[0,o.bas||'Cülus',metin]],
 b:[['pad','',`padisah:${c}`,1,1,[[0,0,9,180],[.9,0,8,180],[S*.4,0,-5.6,180],[S*.48,0,-5.6,0]],{olcek:1.45,don:(i,T,y,s)=>[y+.95*sm(S*.36,S*.42,T),0,s]}],
  ['vz1','','vezir:#34608f',4,1,[[0,-3.4,-1,90],[S*.52,-3.4,-1,90],[S*.62,-3.2,-1,150]],{ara:[1,1.7],olcek:1.2,duzgun:1}],['vz2','','vezir:#2f7a5b',4,1,[[0,3.4,-1,270],[S*.52,3.4,-1,270],[S*.62,3.2,-1,210]],{ara:[1,1.7],olcek:1.2,duzgun:1}],
  ['as1','',ask,18,3,[[0,-7.5,1,90]],{ara:[1.2,1.2],duzgun:1}],['as2','',ask,18,3,[[0,7.5,1,270]],{ara:[1.2,1.2],duzgun:1}],
  o.eski&&['esk','','padisah:#6d6a68',1,1,[[0,1.8,-6,60],[S*.15,2.4,-5,90],[S*.42,11,4,120],[S,12,6,120]],{olcek:1.35}]],
 sabit:[['taht',[[0,-7.4,0]],1],['duvar',[[-6,-11.5,12],[0,-12.4,0],[6,-11.5,-12]],1.05],['sancakO',[[-3.4,-8.6,90],[3.4,-8.6,90],[-10,-3,90],[10,-3,90]],1.25],['samdan',[[-2.6,-6.2],[2.6,-6.2]],1]],
 efekt(s){s.duy(S*.44,'davul',1);s.duy(S*.46,'nara',1.1);s.duy(S*.74,'nara',1);for(const x of[-2.6,2.6])for(let T=0;T<S;T+=.16)s.ekle('alev',{t:T,o:.3,x,y:2.6,z:-6.2,vy:.6,r:.12})}})}
/* ---- idam: kansız; kandil söner, sahne kararır ---- */
function idam(olay,yazi,o={}){const S=o.sure||16,cd=o.yer=='cadir',n=o.kisi||1;return ekle({olay,kisa:1,sure:S,muzik:'huzun',yuk:()=>.25,renk:(x,z)=>cd?(Math.abs(x)<3&&z<4?'#8f3b30':'#8b8a58'):Math.abs(x)<1.5?'#7d2a22':(Math.floor(x/1.5)+Math.floor(z/1.5))%2?'#a99a80':'#968871',
 kam:[[0,2,2,34,27],[S*.35,1,-2,24,18],[S*.7,0,-5,16,12],[S,0,-5.5,14,10]],gece:[-2,-1,S+5,S+6],yazi,karart:T=>sm(S*.72,S*.84,T)*.96*(1-sm(S-.7,S,T)),
 b:[['kisi','',(o.tip||'padisah')+':'+(o.renk||'#e6ddc8'),n,n,[[0,0,9,180],[S*.08,0,8,180],[S*.42,0,-3,180],[S*.52,0,-5,180],[S*.6,0,-6.6,180]],{olcek:1.35,ara:[1.5,1],duzgun:1}],
  ['cel','','vezir:#2b2622',2,2,[[0,0,-9.4,0],[S,0,-9.4,0]],{ara:[3.4,1],olcek:1.4,duzgun:1}],['muh','','yeniceri',8,2,[[0,0,2,180]],{ara:[5.4,2.6],duzgun:1}],
  ['prd','','perde',2,2,[[0,0,-7.6,0]],{duzgun:1,ara:[2.25,1],don:0}]],
 sabit:cd?[['otag',[[0,-10.5]],2.1],['cadir',[[-9,-6],[9,-6],[-11,3],[11,3]],1.2],['samdan',[[-3,-6.8],[3,-6.8]],1.1],['sancakO',[[-5,-8,90],[5,-8,90]],1.2]]:[['duvar',[[-5.4,-11.4,14],[0,-12,0],[5.4,-11.4,-14]],1.1],['samdan',[[-3,-6.4],[3,-6.4]],1.1],['kule',[[-10,-7],[10,-7]],1.2]],
 efekt(s){const p=ele(s,'prd');const al=S*.62,ka=S*.7;s.yer=(q,i,T)=>q===p?[(i?1:-1)*lerp(3.3,1.08,sm(al,ka,T)),-7.6,0]:Maket.Sahne.prototype.yer.call(s,q,i,T);
  for(const x of[-3,3])for(let T=0;T<(x<0?S*.68:S*.76);T+=.12)s.ekle('alev',{t:T,o:.3,x,y:2.9,z:cd?-6.8:-6.4,vy:.7,r:.17});for(const[x,t]of[[-3,S*.69],[3,S*.77]])for(let k=0;k<5;k++)s.ekle('duman',{t:t+k*.1,o:1.8,x,y:2.9,z:-6.6,vy:.9,r:.16});
  s.duy(1,'davul',.5);s.duy(S*.3,'davul',.5);s.duy(S*.5,'davul',.65);s.duy(ka,'davul',.9);s.duy(S*.79,'can',.9)}})}
/* ---- antlaşma: masa başında iki taraf, sonra parşömen ---- */
function antlasma(olay,o){const M=o.madde,t0=3.4;let t=t0+1.5;const bas=t;t+=1.1;const ma=M.map(m=>{const a=t;t+=m.length*.03+.55;return[a,m]});const mh=t+.2;t+=2.4+(o.bekle||1.6);const kap=t,S=t+1.3;const a=o.renk?.[0]||'#c3342b',b=o.renk?.[1]||'#3b5fa3';
 const yl=+((o.tarih||'').match(/\d{4}/)||[0])[0],biz=yl>1922?'lider:#2f3b3f':yl>1838?'lider:#22282c:#b92f26':'vezir:'+(o.renk?.[0]||'#c3342b'),msk=yl>=1908?'er:#8a7a52:#6f6240':yl>1826?'nizam':'yeniceri',oms=yl>=1908?'er:#6d7352:#4a4f38':yl>1700?'nizam:'+(o.renk?.[1]||'#3b5fa3')+':#e6ddc8':'piyade:'+(o.renk?.[1]||'#3b5fa3');return ekle({olay,kisa:1,sure:S,muzik:'huzun',yuk:()=>.25,renk:(x,z)=>hyp(x,z)<7?((Math.atan2(x,z)*6/3.14|0)%2?'#a93228':'#8f231c'):(Math.floor(x/1.8)+Math.floor(z/1.8))%2?'#ddd0b0':'#cdbd97',kam:[[0,0,0,36,28],[3,0,0,26,15],[S,0,0,30,18]],yazi:[[0,o.bas||'Antlaşma',o.giris]],
 par:{t0,bas,ma,mh,kap,baslik:o.baslik,tarih:o.tarih,taraf:o.taraf,renk:[a,b]},
 b:[['el1','',biz,3,3,[[0,-9,2,90],[2.3,-2.9,.2,90]],{olcek:1.35,ara:[1.5,1],duzgun:1}],['el2','',(o.karsi||'piyade')+':'+b,3,3,[[0,9,2,270],[2.3,2.9,.2,270]],{olcek:1.35,ara:[1.5,1],duzgun:1}],
  ['as1','',msk,10,2,[[0,-9,0,90]],{duzgun:1,ara:[1.5,1.4]}],['as2','',oms,10,2,[[0,9,0,270]],{duzgun:1,ara:[1.5,1.4]}]],
 sabit:[['masa',[[0,0,0]],1.25],['samdan',[[-4,-4],[4,-4]],1.1],['sancakO',[[-6,-5,90]],1.3],['sancakO:'+b,[[6,-5,90]],1.3]],
 efekt(s){s.duy(t0,'parsomen',1);for(const[a1,m]of[[bas,o.baslik],...ma])for(let q=0;q<m.length*.03;q+=.13)s.duy(a1+q,'kalem',1);s.duy(mh+.35,'muhur',1);s.duy(mh+1.05,'muhur',1);s.duy(kap,'parsomen',.9);for(const x of[-4,4])for(let T=0;T<4.5;T+=.16)s.ekle('alev',{t:T,o:.3,x,y:2.85,z:-4,vy:.6,r:.13})}})}
/* ferman: meydanda okunur */
function ferman(olay,o){const d=antlasma(olay,o),s0=d.efekt;d.birlik=[['ok','','vezir:#34608f',1,1,[[0,0,-4,0]],{olcek:1.5,duzgun:1}],['vz','','vezir:#2f7a5b',6,6,[[0,0,-6.4,0]],{olcek:1.25,ara:[1.6,1],duzgun:1}],['hal','',o.halk||'koylu',40,10,[[0,0,6,180]],{ara:[1.5,1.6]}],['as','','nizam',14,2,[[0,0,0,0]],{ara:[17,1.6],duzgun:1}]].map(B);d.sabit=[['duvar',[[0,-10,0],[-5.4,-9.2,14],[5.4,-9.2,-14]],1.1],['sancakO',[[-5,-6.5,90],[5,-6.5,90]],1.3]];d.muzik=o.muzik||'';d.efekt=s=>{s0(s);s.duy(1,'nara',1);s.duy(d.par.mh+1.6,'nara',1.2)};return d}
/* ---- kuşatma ---- */
function kusat(olay,yazi,o={}){const S=o.sure||13,Rk=o.r||4.6,de=o.deniz,kz=o.kz??-2,ask=o.asker||'yeniceri',sv=o.savunan||'savunan',dus=o.dus!==false,hn=S*.5,bay=o.bayrak||'#c3342b';
 const yk=(x,z)=>{let h=duz(x,z)+tp(x,z,0,kz,7,o.tepe??1);if(de)h=lerp(h,-1,sm(-6.6,-8.6,z));return h};
 const sg=[];const N=18;for(let i=0;i<N;i++){const a=(i+.5)/N*Math.PI*2;sg.push([Math.sin(a)*Rk,kz+Math.cos(a)*Rk,a*180/Math.PI+90])}
 const kl=[45,135,225,315,20,-20].map((q,i)=>{const a=q*Math.PI/180;return[Math.sin(a)*Rk,kz+Math.cos(a)*Rk,0]});
 return ekle({olay,kisa:1,sure:S,muzik:o.muzik??(S>9?'hucum':'mehter'),yuk:yk,renk:cim,yazi,kam:o.kam||[[0,0,0,46,31],[S*.5,1,1,34,23],[S,0,0,42,27]],gece:o.gece,
 b:[['sld','',ask,o.n||48,16,[[0,0,12.4,180],[S*.12,0,10.5,180],[hn,0,10.2,180],...(dus?[[S*.68,0,kz+Rk+1.2,180,.45],[S*.86,0,kz+.6,180,.42]]:[[S*.66,0,kz+Rk+1.4,180,.8],[S*.86,0,11.5,0]])],{olum:dus?[[.1,hn,S*.7]]:[[.4,hn,S*.8]],duzgun:1}],
  ['okc','',o.okcu||'okcu',22,11,[[0,-9.5,7,150],[S*.2,-7.6,5.2,150]],{}],['okd','',o.okcu||'okcu',22,11,[[0,9.5,7,210],[S*.2,7.6,5.2,210]],{}],
  ['sav','',sv,16,4,[[0,0,kz+.6,0],[hn+S*.1,0,kz+.6,0],...(o.teslim?[[S*.8,0,9,0,.8]]:[])],{olum:dus&&!o.teslim?[[.9,S*.7,S*.86]]:[]}],
  o.top&&['top','',o.topt||'top',7,7,[[0,0,8.2,180]],{duzgun:1}],de&&['gem','',de,5,5,[[0,-3,-13.5,90],[S*.4,1,-11,90]],{ara:[2.2,2.6],sabityon:1}],
  ...(o.ek||[])],
 sabit:[['ev',[[-1.6,kz-1.6],[1.4,kz-1.8],[-2.2,kz+.4,30],[2.3,kz+.2,20],[0,kz-2.8]],.95],['cadir',[[-11,9.5],[11,9.5],[-12.4,4],[12.4,4]],1],['otag',[[-4,13.6]],.75],['agac',[[-12,-3],[12,-2],[-11,-6],[11,1]],1.3],...(o.sabit||[])],
 efekt(s){const seg=Maket.kume('sur',N);s.ic.add(seg);s.birim.push({n:N,sabit:sg,tip:'sur',m:seg,olcek:1.04,u:sg.map(p=>({sb:p,o:1e9,s:1,p:0,f:1})),don:(i,T,y,k)=>{const g=(i==0||i==N-1)&&(dus||o.deprem);if(!g)return[y,0,k];const q=sm(o.top?S*.32:hn-.3,hn+.4,T);return[y-q*1.9,q*.4*(i?1:-1),k]}});
  const km=Maket.kume('kule',kl.length);s.ic.add(km);s.birim.push({n:kl.length,sabit:kl,tip:'kule',m:km,olcek:.95,u:kl.map(p=>({sb:p,o:1e9,s:1,p:0,f:1}))});
  if(dus){const f=Maket.kume('sancakO:'+bay,2);s.ic.add(f);const F=[[kl[4][0],kl[4][1],90],[kl[5][0],kl[5][1],90]];s.birim.push({n:2,sabit:F,tip:'sancakO',m:f,olcek:1.15,u:F.map(p=>({sb:p,o:1e9,s:1,p:0,f:1})),don:(i,T,y,k)=>[y+2.9,0,k*sm(S*.84,S*.9,T)]});s.duy(S*.88,'nara',1.2)}
  for(let v=0;v<S*1.1;v++)for(const q of['okc','okd'])for(let i=0;i<22;i++)if(rnd()<.22&&!o.tufek){const T=S*.2+v*.55+rnd()*.5;if(T<S*.72){const p=s.yer(ele(s,q),i,T);s.okat(T,p[0],p[1],Math.atan2(-p[0]*.8,kz-p[1])+(rnd()-.5)*.2)}}else if(o.tufek&&rnd()<.16){const T=S*.2+v*.55+rnd()*.5;if(T<S*.74){const p=s.yer(ele(s,q),i,T);s.ates(T,p[0],p[1],Math.atan2(-p[0]*.8,kz-p[1]),.45)}}
  if(o.top)for(let v=0;v<4;v++)for(let i=0;i<7;i++)if(rnd()<.6){const p=s.yer(ele(s,'top'),i,1),T=S*.14+v*S*.09+rnd()*.5;s.ates(T,p[0],p[1],Math.PI,1.1,8)}
  if(o.lagim){const T=hn-.2;s.duy(T,'top',1.6);s.duy(T+.1,'yikim',1);for(let i=0;i<26;i++)s.ekle('duman',{t:T+rnd()*.3,o:2.4,x:(rnd()-.5)*3,y:.6,z:kz+Rk,vx:(rnd()-.5)*5,vz:(rnd()-.2)*4,vy:2.5+rnd()*3,r:.4+rnd()*.35,kara:rnd()>.5});for(let i=0;i<6;i++)s.ekle('alev',{t:T,o:.4,x:(rnd()-.5)*2,y:.8,z:kz+Rk,vy:3,r:.9})}
  else if(dus&&o.top)s.duy(hn-.4,'yikim',1);
  if(!o.teslim)s.carpis(0,dus?kz+Rk-1:kz+Rk+1,S*.62,S*.84,2.4,.06);else s.duy(S*.62,'can',.6);s.duy(.6,'davul',.8);o.efekt&&o.efekt(s,S)}})}
/* ---- meydan savaşı (orta sahne) ---- */
function meydan(olay,yazi,o={}){const S=o.sure||15,A=o.biz||['sipahi','yeniceri'],D=o.rakip||['sovalye','piyade'],kaz=o.kazan!==false,k=o.R||17,k1=S*.3,k2=S*.52,k3=S*.8;
 return ekle({olay,kisa:1,sure:S,R:k,olcek:.29,muzik:o.muzik??'hucum',yuk:o.yuk||((x,z)=>duz(x,z)+tp(x,z,-6,15,7,1.4)),renk:o.renk||cim,yazi,gece:o.gece,kam:o.kam||[[0,0,0,50,36],[k1,0,0,36,28],[k2,0,0,42,26],[S,0,0,52,34]],
 b:[['mer','',A[1],o.nm||36,18,[[0,0,9,180],[k1,0,6.4,180],...(kaz?[[k3,0,1,180]]:[[k2,0,7,180],[k3,2,15,0]])],{duzgun:1,olum:[[kaz?.12:.45,k1,k3]]}],
  ['sol','',A[0],o.nk||21,7,[[0,-10.5,8,180],[k1,-10.5,5,180],...(kaz?[[k2,-8.5,-4,90],[k3,-3.5,-3,90]]:[[k2,-9,0,180],[k3,-11,14,0]])],{olum:[[kaz?.1:.45,k2,k3]],vurus:[k1,k3]}],
  ['sag','',A[0],o.nk||21,7,[[0,10.5,8,180],[k1,10.5,5,180],...(kaz?[[k2,8.5,-4,270],[k3,3.5,-3,270]]:[[k2,9,0,180],[k3,11,14,0]])],{olum:[[kaz?.1:.45,k2,k3]],vurus:[k1,k3]}],
  ['dm','',D[1],o.dm||36,18,[[0,0,-9,0],[k1,0,-5,0],...(kaz?[[k2,0,-2,0,.8],[k3,0,-4,180,.6],[S,0,-14,180]]:[[k2,0,1,0],[S,0,7,0]])],{duzgun:1,olum:[[kaz?.7:.12,k1,k3]]}],
  ['da','',D[0],o.da||24,12,[[0,0,-12.5,0],[k1*.6,0,-12.5,0],[k1,0,-3,0,1],[k2,0,kaz?1.6:4,0,.8],...(kaz?[[k3,0,-3,180]]:[[k3,0,8,0]])],{olum:[[kaz?.75:.15,k1,k3]]}],
  o.top&&['top','',o.topt||'top',9,9,[[0,0,7.6,180]],{duzgun:1}],o.rtop&&['rt','',o.topt||'top',7,7,[[0,0,-6.6,0]],{duzgun:1}],...(o.ek||[])],
 sabit:[['otag',[[-6,14.6]],.7],['cadir',[[-9,14],[-2,15.4],[5,-15],[-4,-15],[0,-15.6]],.85],['sancakO',[[-3,11,90],[4,11,90]],1.1],['agac',[[-15,-3],[15,-4],[-14,-8],[13,-9],[15,4]],1.2],...(o.sabit||[])],oklar:o.oklar||(kaz?[{t:[k1,k2+1.5],p:[[-10.5,4],[-11,-3],[-5,-4]],w:.6},{t:[k1,k2+1.5],p:[[10.5,4],[11,-3],[5,-4]],w:.6}]:[]),
 efekt(s){const tf=o.tufek,hat=(q,a,b,yon,ad)=>{const g=ele(s,q);for(let T=a;T<b;T+=ad){const p=s.yer(g,Math.floor(rnd()*g.n),T);tf?s.ates(T,p[0],p[1],yon,.45):s.okat(T,p[0],p[1],yon+(rnd()-.5)*.25)}};hat('mer',S*.1,k2,Math.PI,.05);hat('dm',S*.12,k2*.9,0,.09);
  if(o.top)for(let v=0;v<4;v++)for(let i=0;i<9;i++)if(rnd()<.65){const p=s.yer(ele(s,'top'),i,1);s.ates(S*.1+v*S*.11+rnd()*.6,p[0],p[1],Math.PI,1,11)}if(o.rtop)for(let v=0;v<4;v++)for(let i=0;i<7;i++)if(rnd()<.6){const p=s.yer(ele(s,'rt'),i,1);s.ates(S*.12+v*S*.11+rnd()*.6,p[0],p[1],0,1,11)}
  s.toz(ele(s,'da'),k1*.6,k2,.09);s.toz(ele(s,'sol'),k1*.8,k2,.13);s.toz(ele(s,'sag'),k1*.8,k2,.13);s.carpis(0,kaz?-.5:4,k1,k3,6,.045);s.duy(S*.88,'nara',1.1);o.efekt&&o.efekt(s,S)}})}
/* ---- deniz savaşı ---- */
function deniz(olay,yazi,o={}){const S=o.sure||15,A=o.biz||'kadirga',D=o.rakip||'galeas',kaz=o.kazan!==false,n=o.n||8,m=o.m||7;return ekle({olay,kisa:1,sure:S,R:17,olcek:.29,muzik:o.muzik??'hucum',yuk:o.yuk||((x,z)=>-1+1.6*sm(-12,-15,x+z*.15)+tp(x,z,12,-13,5,1.9)),renk:(x,z,h)=>h<.15?'#d8c690':'#a3ab66',yazi,gece:o.gece,kam:[[0,0,0,46,34],[S*.45,0,0,32,25],[S,0,0,44,31]],
 b:[['biz','',A,n,o.kol||n,[[0,0,12,180],[S*.35,0,5,180],[S*.65,0,kaz?1:6,180],[S,0,kaz?-3:14,180]],{ara:[3.4,4.6],olum:[[kaz?.12:.7,S*.4,S*.8]]}],['dus','',D,m,o.dkol||m,[[0,0,-12,0],[S*.35,0,-4,0],[S*.65,0,kaz?-4:0,0],[S,0,kaz?-14:3,0]],{ara:[3.8,4.6],olum:[[kaz?.6:.1,S*.4,S*.8]]}],...(o.ek||[])],sabit:o.sabit||[['agac',[[-15.6,-3],[-16,3],[12,-13],[13.4,-11.5]],1.2]],
 efekt(s){for(const[q,y]of[['biz',Math.PI],['dus',0]]){const g=ele(s,q);for(let T=S*.2;T<S*.75;T+=.11){const i=Math.floor(rnd()*g.n);if(g.u[i].o>T){const p=s.yer(g,i,T);s.ates(T,p[0]+(rnd()-.5),p[1],y+(rnd()-.5)*.3,.75,7,1.1)}}g.u.forEach((u,i)=>{if(u.o<1e8){const p=s.yer(g,i,u.o);s.yangin(p[0],p[1],u.o-1.6,u.o+2.2,1.2)}})}for(let T=0;T<S;T+=1.1)s.duy(T,'su',.8);if(o.rampa)s.carpis(0,.5,S*.45,S*.75,6,.05);o.efekt&&o.efekt(s,S)}})}
/* ---- yapı: taş taş yükselir ---- */
function yapi(olay,yazi,o={}){const S=o.sure||10,h=o.h||6.5,k=o.olcek||1.25,su=o.su;return ekle({olay,kisa:1,sure:S,muzik:'mehter',yuk:o.yuk||((x,z)=>lerp(.3+tp(x,z,0,-1,7,.5),-1,su?sm(8.5,10.5,x+z*.2):0)),renk:o.renk||((x,z,h)=>h<.1?'#d8c690':hyp(x,z+1)<6.5?'#d9cba8':'#a3ab66'),yazi,kam:[[0,0,1,34,27],[S*.8,0,-1,20,21],[S,0,-1,22,23]],
 b:[...(o.m||[[o.model,0,-1,0]]).map((m,i,L)=>['y'+i,'',m[0],1,1,[[0,m[1],m[2],m[3]||0]],{olcek:m[4]||k,duzgun:1,sabityon:1,don:yuksel(.6+i*S*.5/L.length,S*.35+(i+1)*S*.42/L.length,h)}]),
  ['us','','usta',14,14,[[0,0,0,0]],{vurus:[.2,S*.82]}],['tas','','kagni',4,1,[[0,-13,9,60],[S*.5,-6,6,70],[S*.8,-6,6,70]],{ara:[1,3]}],...(o.ek||[])],sabit:[['agac',[[-11,-5],[11,-7],[-10,4],[-12,0]],1.35],['ev',[[-9,-9],[-6.5,-11],[8,-10.5],[5,-12]],1],...(o.sabit||[])],
 efekt(s){const u=ele(s,'us');const f=Maket.Sahne.prototype.yer;s.yer=(q,i,T)=>{if(q!==u)return f.call(s,q,i,T);const a=i/14*6.283+.2;return[Math.sin(a)*(o.ur||5.4),-1+Math.cos(a)*(o.ur||5.4)*.9,a+Math.PI]};for(let T=.4;T<S*.8;T+=.17+rnd()*.12)s.duy(T,'cekic',.8);for(let T=.6;T<S*.78;T+=.1)s.ekle('duman',{t:T,o:1.1,x:(rnd()-.5)*8,y:.5,z:-1+(rnd()-.5)*7,vy:.5,r:.42,toz:1});s.duy(S*.86,'nara',.7);o.efekt&&o.efekt(s,S)}})}
const EV=(n,r0,r1,t=5)=>{let q=t;const f=()=>(q=(q*16807)%2147483647)/2147483647;return Array.from({length:n},()=>{const a=f()*6.283,r=r0+(r1-r0)*Math.sqrt(f());return[Math.sin(a)*r,Math.cos(a)*r,f()*90]})};
/* ---- deprem ---- */
function deprem(olay,yazi,o={}){const S=o.sure||11,a=S*.2,b=S*.62;return ekle({olay,kisa:1,sure:S,muzik:'',yuk:(x,z)=>lerp(.35,-1,sm(8.6,10.4,z)),renk:(x,z,h)=>h<.1?'#d8c690':'#c0ae84',yazi,kam:[[0,0,1,40,29],[a,0,0,28,23],[S,0,0,36,26]],sars:T=>sm(a-.2,a+.4,T)*(1-sm(b-1,b,T))*.28,
 b:[['cm','','cami:'+(o.minare||2),1,1,[[0,0,-3,0]],{olcek:1.3,sabityon:1,don:(i,T,y,s)=>o.cokme?[y-sm(a+1,b,T)*2.6,sm(a,b,T)*.12,s]:[y,Math.sin(T*23)*.03*sm(a,a+.3,T)*(1-sm(b-.6,b,T)),s]}],['hl','','koylu',30,10,[[0,0,3,0],[a,0,3,0],[b,0,6.5,0,1.6],[S,0,7,180,1.6]],{ara:[1.7,1.5]}],...(o.ek||[])],
 sabit:[],efekt(s){const E=EV(34,5.6,13,o.tohum||9).filter(p=>p[1]<7.4),m=Maket.kume('ev',E.length);s.ic.add(m);s.birim.push({n:E.length,sabit:E,tip:'ev',m,olcek:1.15,u:E.map(p=>({sb:p,o:1e9,s:1,p:0,f:1})),don:(i,T,y,k)=>{const y0=i%3,t=a+.3+(i*.37%1)*(b-a-.8);return y0?[y-sm(t,t+.8,T)*.75,sm(t,t+.7,T)*.9*(i%2?1:-1),k]:[y,0,k]}});
  const sr=[];for(let i=0;i<13;i++)sr.push([-11+i*1.75,7.6,90]);const q=Maket.kume('sur',13);s.ic.add(q);s.birim.push({n:13,sabit:sr,tip:'sur',m:q,olcek:.95,u:sr.map(p=>({sb:p,o:1e9,s:1,p:0,f:1})),don:(i,T,y,k)=>{const g=i>3&&i<10,t=a+.6+i*.14;return g?[y-sm(t,t+.9,T)*1.5,sm(t,t+.9,T)*.7*(i%2?1:-1),k]:[y,0,k]}});
  s.duy(a-.3,'deprem',1.4);s.duy(a+1.6,'deprem',1.1);for(let T=a;T<b;T+=.55)s.duy(T,'yikim',.55);for(let T=a+.2;T<b+.6;T+=.035)s.ekle('duman',{t:T,o:2,x:(rnd()-.5)*22,y:.5,z:(rnd()-.5)*18-1,vx:(rnd()-.5),vy:.9,r:.7,toz:1});o.efekt&&o.efekt(s,S)}})}
/* ---- yangın ---- */
function yangin(olay,yazi,o={}){const S=o.sure||11;return ekle({olay,kisa:1,sure:S,muzik:'huzun',yuk:(x,z)=>lerp(.35,-1,sm(9.6,11.4,z)),renk:(x,z,h)=>h<.1?'#d8c690':'#b9a77d',yazi,gece:[-2,-1,S+5,S+6],kam:[[0,2,1,38,29],[S*.5,-1,0,28,23],[S,-2,0,36,27]],b:[['hl','','koylu',24,8,[[0,4,5,180],[S*.3,3,6,180],[S,-8,8,270]],{ara:[1.4,1.4]}],['sb','','sandal',5,1,[[0,6,12.6,270],[S,-4,12.6,270]],{ara:[1,2.4]}]],sabit:[['cami:1',[[-6,-7,0]],1]],
 efekt(s){const E=EV(48,1,13.4,o.tohum||21).filter(p=>p[1]<8.4&&hyp(p[0]+6,p[1]+7)>4.2).sort((p,q)=>q[0]-p[0]),m=Maket.kume('ev',E.length);s.ic.add(m);const tt=E.map((p,i)=>S*.12+i/E.length*S*.62);s.birim.push({n:E.length,sabit:E,tip:'ev',m,olcek:1.15,u:E.map(p=>({sb:p,o:1e9,s:1,p:0,f:1})),don:(i,T,y,k)=>[y-sm(tt[i]+1.6,tt[i]+3.2,T)*.75,0,k]});E.forEach((p,i)=>{for(let T=tt[i];T<Math.min(S,tt[i]+3.6);T+=.24){s.ekle('alev',{t:T,o:.6,x:p[0]+(rnd()-.5)*.8,y:.9,z:p[1]+(rnd()-.5)*.8,vy:1.9,r:.42});if(rnd()<.4)s.ekle('duman',{t:T+.2,o:2.4,x:p[0],y:1.8,z:p[1],vx:-.9,vy:1.5,r:.62,kara:1})}});for(let T=S*.12;T<S;T+=.4)s.duy(T,'ates',1.5);for(let T=S*.2;T<S;T+=2)s.duy(T,'can',.4)}})}
/* ---- isyan, yürüyüş ---- */
function isyan(olay,yazi,o={}){const S=o.sure||11,g=o.gece,h=o.hedef||'saray';return ekle({olay,kisa:1,sure:S,muzik:o.muzik??'hucum',yuk:o.yuk||(()=>.3),renk:o.renk||((x,z)=>Math.abs(x)<2.6?'#cdbd97':'#a3a368'),yazi,gece:g?[-2,-1,S+5,S+6]:null,kam:[[0,0,3,40,30],[S*.5,0,-1,28,24],[S,0,-3,34,25]],
 b:[['kal','',o.tip||'koylu',o.n||56,8,[[0,0,9,180],[S*.65,0,-1.4,180,1],[S,0,o.gir?-6:-2,180,.9]],{ara:[1.15,1.15],vurus:[S*.6,S],olum:o.bastir?[[.6,S*.62,S*.92]]:[]}],['kar','',o.karsi||'yeniceri',o.kn||18,9,[[0,0,-6,0],[S*.6,0,-4.4,0],[S,o.bastir?0:7,o.bastir?-1:-8,0]],{duzgun:1,ara:[1.15,1.2],vurus:o.bastir?[S*.6,S]:null,olum:o.bastir?[]:[[.3,S*.62,S*.85]]}],...(o.ek||[])],
 sabit:h=='saray'?[['duvar',[[-5.4,-10.6,14],[0,-11.4,0],[5.4,-10.6,-14]],1.1],['kule',[[-9.4,-9],[9.4,-9]],1.2],['ev',EV(18,8.5,13.5,33).filter(p=>p[1]>-4),1.1]]:[['oba',[[-9,-6],[-6,-9],[7,-8],[10,-4]],1.1],['agac',EV(16,8,13.6,12),1.3]],
 efekt(s){for(let T=.6;T<S;T+=1.7)s.duy(T,'nara',.8);s.toz(ele(s,'kal'),.5,S*.65,.1);if(!o.sessiz)s.carpis(0,-3,S*.62,S*.92,3.4,.08);if(g)for(let i=0;i<14;i++)for(let T=0;T<S;T+=.2){const p=s.yer(ele(s,'kal'),i*4%ele(s,'kal').n,T);s.ekle('alev',{t:T,o:.3,x:p[0]+.3,y:2.1,z:p[1],vy:.7,r:.17})}o.efekt&&o.efekt(s,S)}})}
/* ---- küre üzerinde yolculuk ---- */
function yol(olay,yazi,o){SAHNE_.push({olay,kisa:1,yolcu:1,sure:o.sure||12,yazi,muzik:o.muzik??'huzun',...o})}
return{ekle,B,culus,idam,antlasma,ferman,kusat,meydan,deniz,yapi,deprem,yangin,isyan,yol,ele,tp,duz,cim,EV,yuksel}})();
