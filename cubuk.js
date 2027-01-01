/* Tek satırlık alt çubuk. ?cubuk=a|b|c ile seçilir; seçim yoksa VARSAYILAN ('' = eski iki satırlı çubuk). */
window.Cubuk=(()=>{const VARSAYILAN='a';
const q=(new URLSearchParams(location.search).get('cubuk')||VARSAYILAN).toLowerCase();if(!/^[abc]$/.test(q))return null;
const $=i=>document.getElementById(i),yeni=(t,o)=>Object.assign(document.createElement(t),o),K=document.body,bar=$('bar'),ciz=$('cizgi'),z=$('zaman'),oy=$('oynat'),hg=$('hiz');
K.classList.add('cubuk-'+q);
let v0=0,v1=1000,sol=7;const ORAN=x=>sol+(x-v0)/(v1-v0)*(ciz.clientWidth-sol-7),sina=(x,a,b)=>Math.max(a,Math.min(b,x));
let hiz=1,api=null,konum=0,yil='';

/* tek hız düğmesi: a ve b'de dokundukça artar, c'de menü açar */
const hd=yeni('button',{id:'hizt',type:'button'}),hyaz=()=>{hd.textContent=hiz+'x';hd.setAttribute('aria-label',q=='c'?`Hız ${hiz}x, oynatma menüsü`:`Hız ${hiz}x, değiştirmek için bas`)};
hg.addEventListener('click',e=>{const h=+e.target.dataset.h;if(h){hiz=h;hyaz();if(q=='c')menu(false)}});
const hizArt=()=>{const L=[...hg.children],i=L.findIndex(b=>+b.dataset.h==hiz);L[(i+1)%L.length].click()};
const bas=$('bas'),geri=$('geri'),ileri=$('ileri');
bas.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.6 7.2A6.6 6.6 0 1 1 3.6 12" fill="none" stroke="currentColor" stroke-width="2.3"/><path d="M2.6 2.6v6.2h6.2z"/></svg><span>Baştan</span>';

let menu=()=>{},mn=null;
if(q=='a'){bar.append(bas,geri,oy,ileri,ciz,hd,hg);hd.onclick=hizArt;yakinKur()}
if(q=='b'){ciz.append(oy);bar.append(bas,geri,ciz,ileri,hg,hd);hd.onclick=hizArt;
 /* oynat düğmesi aynı zamanda imleç: dokun = oynat/duraklat, sürükle = yıl seç */
 let b0=null,cek=false;
 oy.addEventListener('pointerdown',e=>{if(e.button)return;b0=e.clientX-konumPx();cek=false;oy.setPointerCapture(e.pointerId);oy._x=e.clientX});
 oy.addEventListener('pointermove',e=>{if(b0==null||!cek&&Math.abs(e.clientX-oy._x)<6)return;cek=true;oy.classList.add('cek');z.value=sina((e.clientX-b0-7)/(ciz.clientWidth-14)*1000,0,1000);z.dispatchEvent(new Event('input'));koy(+z.value)});
 const bit=()=>{b0=null;oy.classList.remove('cek');setTimeout(()=>cek=false)};oy.addEventListener('pointerup',bit);oy.addEventListener('pointercancel',bit);
 ciz.addEventListener('click',e=>{if(cek){e.stopPropagation();e.preventDefault()}},true)}
let gec,balon,imlec,uz=null;
if(q=='c'){mn=yeni('div',{id:'cmenu',hidden:true});mn.setAttribute('role','group');mn.setAttribute('aria-label','Oynatma menüsü');const alt=yeni('div',{id:'cmd'});mn.append(hg,alt);
 gec=yeni('div',{id:'gec'});imlec=yeni('div',{id:'imlec'});balon=yeni('div',{id:'balon'});for(const e of[gec,imlec,balon])e.setAttribute('aria-hidden','true');ciz.prepend(gec);ciz.append(imlec,balon);
 bar.append(oy,geri,ileri,ciz,hd,mn);hd.setAttribute('aria-controls','cmenu');
 menu=a=>{const o=mn.contains(document.activeElement);mn.hidden=!a;hd.setAttribute('aria-expanded',a);if(!a&&o)hd.focus()};menu(false);hd.onclick=()=>menu(mn.hidden);
 addEventListener('pointerdown',e=>{if(!mn.hidden&&!mn.contains(e.target)&&e.target!=hd)menu(false)},true);
 addEventListener('keydown',e=>{if(e.key=='Escape'&&!mn.hidden){e.stopImmediatePropagation();menu(false);hd.focus()}},true);
 /* dar ekranda önceki/sonraki menüye taşınır, çizgiye yer kalır */
 const dar=matchMedia('(max-width:600px)'),yerles=()=>{if(dar.matches)alt.append(geri,bas,ileri);else{oy.after(geri,ileri);alt.append(bas)}};dar.addEventListener('change',yerles);yerles();
 /* üstünde gezinince o yıl ve en yakın olay balonda görünür */
 const ust=e=>{if(!api)return;const r=ciz.getBoundingClientRect(),x=sina((e.clientX-r.left-7)/(r.width-14)*1000,0,1000);let en=null,m=7;for(const o of api.ev){if(!api.gor(o))continue;const d=Math.abs(ORAN(api.xYil(o.t))-ORAN(x))-(o.d=='B'?2:0);if(d<m){m=d;en=o}}uz={x,ad:en?en.ad:'',yil:api.yaz(en?en.y:Math.min(2024,Math.floor(api.yilX(x))))};balonla()};
 z.addEventListener('pointermove',e=>{if(e.pointerType=='mouse'||e.buttons)ust(e)});z.addEventListener('pointerdown',ust);for(const o of['pointerleave','pointerup','pointercancel'])z.addEventListener(o,()=>{uz=null;balonla()})}
hyaz();

const konumPx=()=>ORAN(konum);
let gen=1;function balonla(){const x=ORAN(uz?uz.x:konum);balon.replaceChildren(yeni('b',{textContent:uz?uz.yil:yil}));if(uz&&uz.ad)balon.append(' '+uz.ad);const g=(gen=balon.offsetWidth)/2,r=ciz.getBoundingClientRect(),s=sina(x,g+6-r.left,innerWidth-r.left-g-6);balon.style.transform=`translateX(${s-g}px)`;balon.style.setProperty('--u',x-s+g+'px')}
function koy(x){const eski=konum;konum=x;if(q=='a'){if(eski!=x&&!surukle&&(x<v0||x>v1))pencere(x-(v1-v0)*.2,x+(v1-v0)*.8);ibre.style.left=ORAN(x)+'px';ibre.hidden=x<v0||x>v1;if(genis&&window.__a){const i=__a.bilgi().su2;if(i!==sec){sec=i;cizSonra()}}gsn.style.left=x/10+'%'}const p=konumPx();if(q=='b')oy.style.left=p+'px';if(q=='c'){gec.style.width=p+'px';imlec.style.left=p+'px';balonla()}}
/* her karede atlas.js çağırır */
function yer(x,y){if(Math.abs(x-konum)<.01&&y==yil&&gen)return;yil=y;koy(x)}

const RK={S:'#e2574b',T:'#b98bc9',A:'#62aacb',B:'#e9b949',F:'#93b87c',D:'#aab6c0',N:'#5fc2ac'},CAG=[[-9600,'Tarih Öncesi'],[-3200,'İlk Çağ'],[375,'Orta Çağ'],[1453,'Yeni Çağ'],[1789,'Yakın Çağ'],[2024.5]];
function cizim(a){api=a;const c=$('tik'),w=c.clientWidth,h=c.clientHeight,p=Math.min(2,devicePixelRatio||1);if(!w||!h)return;c.width=w*p;c.height=h*p;const x=c.getContext('2d');x.scale(p,p);
 if(q=='a'){z.min=v0;z.max=v1;z.value=sina(konum,v0,v1);z.classList.toggle('uzak',konum<v0||konum>v1);gsp.style.left=v0/10+'%';gsp.style.width=(v1-v0)/10+'%';ciz.style.setProperty('--p0',v0/10+'%');ciz.style.setProperty('--p1',100-v1/10+'%');ciz.classList.toggle('yak',v1-v0<999);tum.disabled=eksi.disabled=v1-v0>999;arti.disabled=v1-v0<=ENK+.01}if(genis)return genisCiz(a,x,w,h);
 const X=y=>ORAN(a.xYil(y)),bk=innerWidth>=1800&&innerHeight>=900,f=bk?16:13,C=q=='c',tab=C?h-f-7:q=='b'?h-f-7:h-f-4,yt=C?h-6:q=='b'?h-5:h-2,o=C?(tab-5)/22:tab/33;x.font=`500 ${f}px "Alegreya Sans",sans-serif`;
 if(C){CAG.slice(0,-1).forEach(([y,ad],i)=>{const s=i?X(y):0,e=i==4?w:X(CAG[i+1][0]);x.fillStyle=i%2?'#f6eedd1f':'#f6eedd12';x.beginPath();x.roundRect(s+1,0,Math.max(1,e-s-2),h,4);x.fill();
   x.textAlign='left';const yz=a.yaz(y),t=m=>x.measureText(m).width;let u=s+8;const bos=e-s-14;x.fillStyle='#e9b949';
   if(t(ad)<=bos){x.font=`700 ${f}px "Alegreya Sans",sans-serif`;if(t(ad)<=bos){x.fillText(ad,u,yt);u+=t(ad)+14}x.font=`500 ${f}px "Alegreya Sans",sans-serif`}else if(t(yz)<=bos){x.fillStyle='#f6eeddcc';x.fillText(yz,u,yt);u+=t(yz)+14}
   x.fillStyle='#f6eeddcc';x.textAlign='center';for(const yy of[-9000,-6000,-3000,-2000,-1000,1,500,1000,1200,1300,1400,1500,1600,1700,1800,1850,1900,1920,1950,2000]){const g=t(yy==1?'Milat':a.yaz(yy))/2,qx=X(yy);if(qx-g>=u&&qx+g<e-6){x.fillText(yy==1?'Milat':a.yaz(yy),qx,yt);u=qx+g+12}}})}
 else if(q=='a'&&v1-v0<999){yillar(a,x,w,yt);x.fillStyle='#f6eedd44';x.fillRect(0,tab,w,1)}
 else{x.textAlign='center';x.fillStyle='#f6eedd';let sx=-99;for(const y of[-9600,-3000,-1000,1,500,1000,1300,1400,1500,1600,1700,1800,1850,1900,1920,1950,2000]){const m=y==1?'Milat':a.yaz(y),g=x.measureText(m).width,k=sina(X(y),g/2+1,w-g/2-1);if(k-g/2>sx+8){x.fillText(m,k,yt);sx=k+g/2}}x.fillStyle='#f6eedd44';x.fillRect(0,tab,w,1)}
 for(const e of a.ev){if(!a.gor(e))continue;if(q=='a'){const u=a.xYil(e.t);if(u<v0-5||u>v1+5)continue}const b={B:22,O:14,K:8}[e.d]*o;x.fillStyle=RK[e.k];x.fillRect(X(e.t)-1,tab-b,e.d=='B'?2.6:1.7,b);if(e.s&&e.d=='B'){const k=X(e.t),r=C?3.8:4.5,m=C?5.5:7*o;x.beginPath();x.moveTo(k,m-r-.5);x.lineTo(k+r,m);x.lineTo(k,m+r+.5);x.lineTo(k-r,m);x.closePath();x.fillStyle='#fbf3df';x.fill();x.strokeStyle='#2a1913';x.lineWidth=1.2;x.stroke()}}
 koy(konum)}
/* --- yakınlaştırma ve geniş görünüm: video kurgu çizgisi gibi --- */
var genis,sec,surukle,ENK,ibre,gst,gsp,gsn,tum,eksi,arti,isk,HIT;
function pencere(a,b){const g=sina(b-a,ENK,1000);let m=(a+b)/2;v0=sina(m-g/2,0,1000-g);v1=v0+g;if(v1-v0>998){v0=0;v1=1000}cizSonra()}
function yakin(o,px){const w=ciz.clientWidth-sol-7,u=px==null?(konum>=v0&&konum<=v1?(konum-v0)/(v1-v0):.5):sina((px-ciz.getBoundingClientRect().left-sol)/w,0,1),x=v0+u*(v1-v0),g=sina((v1-v0)*o,ENK,1000);pencere(x-u*g,x+(1-u)*g)}
function cizSonra(){if(!isk&&api)isk=requestAnimationFrame(()=>{isk=0;cizim(api)})}
/* yıl yazıları: büyük adımdan küçüğe, birbirine değmeden */
function yillar(a,x,w,yt){x.textAlign='center';x.fillStyle='#f6eedd';const y0=a.yilX(v0),y1=a.yilX(v1),D=[];for(const s of[1000,500,100,50,10,5,1]){if((y1-y0)/s>420)break;for(let y=Math.ceil(y0/s)*s;y<=y1;y+=s){const m=y==0?'Milat':a.yaz(y),g=x.measureText(m).width/2,k=ORAN(a.xYil(y||1));if(k-g<sol-6||k+g>w||D.some(d=>k-g<d[1]+12&&k+g>d[0]-12))continue;D.push([k-g,k+g]);x.fillText(m,k,yt)}}return D}
const IZ=[['S','Savaş'],['T','Saray'],['A','Antlaşma'],['B','Bilim, sanat'],['N','İnanç'],['F','Toplum'],['D','Dünya']],OLC=new Map();
function genisCiz(a,x,w,h){HIT=[];const f=14,rh=(h-22)/IZ.length;x.textBaseline='alphabetic';
 IZ.forEach(([k,ad],r)=>{const y=r*rh;x.fillStyle=r%2?'#f6eedd0d':'#f6eedd18';x.fillRect(sol-7,y,w,rh);
  const L=a.ev.filter(e=>e.k==k&&a.gor(e)).map(e=>({e,x:ORAN(a.xYil(e.t))})).filter(o=>o.x>-260&&o.x<w+20).sort((p,q)=>p.x-q.x);let son=-1e9;for(const o of L){if(o.x<son+4&&son+4-o.x<26)o.x=son+4;son=o.x}
  x.save();x.beginPath();x.rect(sol-4,0,w,h);x.clip();x.textAlign='left';L.forEach((o,i)=>{const e=o.e,c=RK[k],bos=(L[i+1]?L[i+1].x:w+300)-o.x-3,bu=e.i===sec,bu2=e.d=='B';x.font=`${bu2||bu?700:500} ${f}px "Alegreya Sans",sans-serif`;let g=OLC.get(e.i+(bu2||bu?'k':''));if(!g){g=x.measureText(e.ad).width;OLC.set(e.i+(bu2||bu?'k':''),g)}
   const en=bu?Math.min(g+13,w-o.x-2):bos>26?Math.min(bos,g+13):Math.max(2.5,Math.min(bos,5));o.en=Math.max(en,3);
   if(bu)return;x.globalAlpha=bu2?.5:.3;x.fillStyle=c;if(en>6)x.fillRect(o.x,y+1.5,en,rh-3);x.globalAlpha=1;x.fillRect(o.x-1,y+(bu2?1.5:e.d=='O'?3:5),bu2?3.4:2.4,rh-(bu2?3:e.d=='O'?6:10));
   if(en>26){x.save();x.beginPath();x.rect(o.x,y,en-3,rh);x.clip();x.fillStyle='#fdf6e6';x.fillText(e.ad,o.x+6,y+rh/2+4.6);x.restore()}HIT.push([o.x-1,o.x+Math.max(en,3),y,y+rh,e])});
  for(const o of L)if(o.e.i===sec){x.fillStyle='#e9b949';x.fillRect(o.x-1,y+.5,o.en+1,rh-1);if(o.en>20){x.save();x.beginPath();x.rect(o.x,y,o.en-3,rh);x.clip();x.fillStyle='#2a1913';x.font=`700 ${f}px "Alegreya Sans",sans-serif`;x.fillText(o.e.ad,o.x+6,y+rh/2+4.6);x.restore()}HIT.unshift([o.x-1,o.x+o.en,y,y+rh,o.e])}
  x.restore();if(sol>20){x.textAlign='left';x.font=`700 ${f}px "Alegreya Sans",sans-serif`;x.fillStyle=RK[k];x.fillText(ad,2,y+rh/2+4.6)}else{x.fillStyle=RK[k];x.fillRect(0,y+2,4,rh-4)}});
 x.font=`500 ${f}px "Alegreya Sans",sans-serif`;const D=yillar(a,x,w,h-4);x.fillStyle='#f6eedd33';for(const d of D)x.fillRect((d[0]+d[1])/2-.5,0,1,h-20);koy(konum)}
function yakinKur(){ENK=3;genis=false;const b=(t,y,l,f)=>{const e=yeni('button',{type:'button',id:t,textContent:y,title:l});e.setAttribute('aria-label',l);e.onclick=f;return e};
 ibre=yeni('div',{id:'ibre'});ibre.setAttribute('aria-hidden','true');ciz.append(ibre);gst=yeni('div',{id:'gst'});gst.setAttribute('aria-hidden','true');gsp=yeni('div',{id:'gsp'});gsn=yeni('div',{id:'gsn'});gsp.append(yeni('i'),yeni('i'));gst.append(gsp,gsn);
 eksi=b('ceks','−','Uzaklaş',()=>yakin(1.7));arti=b('cart','+','Yakınlaş',()=>yakin(1/1.7));tum=b('ctum','Tümü','Bütün tarihi göster',()=>pencere(0,1000));
 const gn=b('cgen','','',()=>ayarla(!iste));let iste=false;try{iste=localStorage.getItem('atlas-genis')=='1'}catch(x){}
 bar.insertBefore(tum,hd);bar.insertBefore(eksi,hd);bar.insertBefore(arti,hd);bar.append(gn,gst);
 const ip=yeni('div',{id:'cip',hidden:true});ip.setAttribute('aria-hidden','true');ciz.append(ip);
 const A=$('app'),alcak=matchMedia('(max-height:520px)'),uygula=()=>{const g=iste&&!alcak.matches&&!A.classList.contains('sahne');gn.innerHTML=iste?'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6l7 7 7-7" fill="none" stroke="currentColor" stroke-width="2.6"/></svg><span>Daralt</span>':'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 13l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.6"/></svg><span>Genişlet</span>';gn.title=iste?'Çizgiyi daralt':'Çizgiyi genişlet';gn.setAttribute('aria-label',gn.title);gn.setAttribute('aria-expanded',iste);if(g!==genis){genis=g;K.classList.toggle('cubuk-genis',g);ip.hidden=true;sol=g&&innerWidth>700?96:g?9:7;cizSonra()}};
 const ayarla=v=>{iste=v;try{localStorage.setItem('atlas-genis',v?'1':'0')}catch(x){}uygula();if(v&&(v1-v0>999||konum<v0||konum>v1)&&api){/* ilk açılışta bulunulan yüzyıl görünür */const y=api.yilX(konum);pencere(api.xYil(y-45),api.xYil(y+45))}};
 new MutationObserver(uygula).observe(A,{attributes:true,attributeFilter:['class']});alcak.addEventListener('change',uygula);addEventListener('resize',()=>{sol=genis&&innerWidth>700?96:genis?9:7;cizSonra()});setTimeout(uygula);
 ciz.addEventListener('wheel',e=>{e.preventDefault();const m=e.deltaMode?30:1;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey){const d=(e.deltaX||e.deltaY)*m/ciz.clientWidth*(v1-v0);pencere(v0+d,v1+d)}else yakin(Math.exp(sina(e.deltaY*m,-160,160)*.0032),e.clientX)},{passive:false});
 /* iki parmakla büyüt; geniş görünümde boş yeri sürükleyince kayar, yıl şeridinde yıl seçer */
 const P=new Map();let c0=null;const xOl=px=>v0+(px-ciz.getBoundingClientRect().left-sol)/(ciz.clientWidth-sol-7)*(v1-v0),yilSec=px=>{z.value=sina(xOl(px),v0,v1);z.dispatchEvent(new Event('input'));koy(+z.value)},bulH=e=>{const r=ciz.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let en=null,m=9;for(const h of HIT||[]){if(y<h[2]||y>h[3])continue;const d=x<h[0]?h[0]-x:x>h[1]?x-h[1]:0;if(d<m){m=d;en=h[4]}}return en};
 ciz.addEventListener('pointerdown',e=>{if(e.button)return;P.set(e.pointerId,e.clientX);if(P.size==2){const[a,b]=[...P.values()];c0={d:Math.max(20,Math.abs(a-b)),v0,v1,m:(a+b)/2,iki:1};c0.x=xOl(c0.m);surukle=true;e.preventDefault();return}if(!genis){surukle=true;return}ciz.setPointerCapture(e.pointerId);const r=ciz.getBoundingClientRect();c0={x0:e.clientX,v0,v1,yil:e.clientY>r.bottom-24,tik:true};surukle=true;if(c0.yil)yilSec(e.clientX)});
 ciz.addEventListener('pointermove',e=>{if(P.has(e.pointerId))P.set(e.pointerId,e.clientX);if(c0&&c0.iki&&P.size>1){const[a,b]=[...P.values()],g=sina((c0.v1-c0.v0)*c0.d/Math.max(20,Math.abs(a-b)),ENK,1000),u=((a+b)/2-ciz.getBoundingClientRect().left-sol)/(ciz.clientWidth-sol-7);pencere(c0.x-u*g,c0.x+(1-u)*g);return}
  if(genis&&c0&&P.size==1){if(c0.yil)return yilSec(e.clientX);if(Math.abs(e.clientX-c0.x0)>5)c0.tik=false;if(!c0.tik){const d=(c0.x0-e.clientX)/(ciz.clientWidth-sol-7)*(c0.v1-c0.v0);pencere(c0.v0+d,c0.v1+d)}return}
  if(genis&&e.pointerType=='mouse'){const h=bulH(e);ip.hidden=!h;ciz.style.cursor=h?'pointer':'';if(h){ip.replaceChildren(yeni('b',{textContent:api.yaz(h.y)}),' '+h.ad);const w=ip.offsetWidth,x=e.clientX-ciz.getBoundingClientRect().left;ip.style.left=sina(x-w/2,0,ciz.clientWidth-w)+'px'}}});
 const bit=e=>{const vardi=P.delete(e.pointerId);if(vardi&&genis&&c0&&c0.tik&&!c0.yil&&e.type=='pointerup'){const h=bulH(e);if(h)__a.git(h.i);else yilSec(e.clientX)}if(!P.size){c0=null;surukle=false}};for(const t of['pointerup','pointercancel'])ciz.addEventListener(t,bit);ciz.addEventListener('pointerleave',()=>{ip.hidden=true});addEventListener('pointerup',e=>{P.delete(e.pointerId);if(!P.size){surukle=false;c0=null}});
 /* alttaki kaydırma şeridi: uçlarından tutup büyüt, ortasından tutup kaydır */
 let g0=null;gst.addEventListener('pointerdown',e=>{const r=gst.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*1000;gst.setPointerCapture(e.pointerId);const px=1000/r.width,t=Math.abs(x-v0)<10*px?'a':Math.abs(x-v1)<10*px?'b':'o';if(t=='o'&&(x<v0||x>v1)){const g=(v1-v0)/2;pencere(x-g,x+g)}g0={x,v0,v1,t,w:r.width}});
 gst.addEventListener('pointermove',e=>{if(!g0)return;const x=(e.clientX-gst.getBoundingClientRect().left)/g0.w*1000,d=x-g0.x;if(g0.t=='o')pencere(g0.v0+d,g0.v1+d);else if(g0.t=='a'){v0=sina(g0.v0+d,0,v1-ENK);cizSonra()}else{v1=sina(g0.v1+d,v0+ENK,1000);cizSonra()}});for(const t of['pointerup','pointercancel'])gst.addEventListener(t,()=>{g0=null})}
return{ciz:cizim,yer,tur:q,get pencere(){return[v0,v1]},ayar:pencere}})();
