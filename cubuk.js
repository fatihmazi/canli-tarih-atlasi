/* Tek satırlık alt çubuk. ?cubuk=a|b|c ile seçilir; seçim yoksa VARSAYILAN ('' = eski iki satırlı çubuk). */
window.Cubuk=(()=>{const VARSAYILAN='a';
const q=(new URLSearchParams(location.search).get('cubuk')||VARSAYILAN).toLowerCase();if(!/^[abc]$/.test(q))return null;
const $=i=>document.getElementById(i),yeni=(t,o)=>Object.assign(document.createElement(t),o),K=document.body,bar=$('bar'),ciz=$('cizgi'),z=$('zaman'),oy=$('oynat'),hg=$('hiz');
K.classList.add('cubuk-'+q);
const ORAN=x=>7+x/1000*(ciz.clientWidth-14),sina=(x,a,b)=>Math.max(a,Math.min(b,x));
let hiz=1,api=null,konum=0,yil='';

/* tek hız düğmesi: a ve b'de dokundukça artar, c'de menü açar */
const hd=yeni('button',{id:'hizt',type:'button'}),hyaz=()=>{hd.textContent=hiz+'x';hd.setAttribute('aria-label',q=='c'?`Hız ${hiz}x, oynatma menüsü`:`Hız ${hiz}x, değiştirmek için bas`)};
hg.addEventListener('click',e=>{const h=+e.target.dataset.h;if(h){hiz=h;hyaz();if(q=='c')menu(false)}});
const hizArt=()=>{const L=[...hg.children],i=L.findIndex(b=>+b.dataset.h==hiz);L[(i+1)%L.length].click()};
const bas=$('bas'),geri=$('geri'),ileri=$('ileri');
bas.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.6 7.2A6.6 6.6 0 1 1 3.6 12" fill="none" stroke="currentColor" stroke-width="2.3"/><path d="M2.6 2.6v6.2h6.2z"/></svg><span>Baştan</span>';

let menu=()=>{},mn=null;
if(q=='a'){bar.append(bas,geri,oy,ileri,ciz,hd,hg);hd.onclick=hizArt}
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
function koy(x){konum=x;const p=konumPx();if(q=='b')oy.style.left=p+'px';if(q=='c'){gec.style.width=p+'px';imlec.style.left=p+'px';balonla()}}
/* her karede atlas.js çağırır */
function yer(x,y){if(Math.abs(x-konum)<.01&&y==yil&&gen)return;yil=y;koy(x)}

const RK={S:'#e2574b',T:'#b98bc9',A:'#62aacb',B:'#e9b949',F:'#93b87c',D:'#aab6c0',N:'#5fc2ac'},CAG=[[-9600,'Tarih Öncesi'],[-3200,'İlk Çağ'],[375,'Orta Çağ'],[1453,'Yeni Çağ'],[1789,'Yakın Çağ'],[2024.5]];
function cizim(a){api=a;const c=$('tik'),w=c.clientWidth,h=c.clientHeight,p=Math.min(2,devicePixelRatio||1);if(!w||!h)return;c.width=w*p;c.height=h*p;const x=c.getContext('2d');x.scale(p,p);
 const X=y=>7+a.xYil(y)/1000*(w-14),bk=innerWidth>=1800&&innerHeight>=900,f=bk?16:13,C=q=='c',tab=C?h-f-7:q=='b'?h-f-7:h-f-4,yt=C?h-6:q=='b'?h-5:h-2,o=C?(tab-5)/22:tab/33;x.font=`500 ${f}px "Alegreya Sans",sans-serif`;
 if(C){CAG.slice(0,-1).forEach(([y,ad],i)=>{const s=i?X(y):0,e=i==4?w:X(CAG[i+1][0]);x.fillStyle=i%2?'#f6eedd1f':'#f6eedd12';x.beginPath();x.roundRect(s+1,0,Math.max(1,e-s-2),h,4);x.fill();
   x.textAlign='left';const yz=a.yaz(y),t=m=>x.measureText(m).width;let u=s+8;const bos=e-s-14;x.fillStyle='#e9b949';
   if(t(ad)<=bos){x.font=`700 ${f}px "Alegreya Sans",sans-serif`;if(t(ad)<=bos){x.fillText(ad,u,yt);u+=t(ad)+14}x.font=`500 ${f}px "Alegreya Sans",sans-serif`}else if(t(yz)<=bos){x.fillStyle='#f6eeddcc';x.fillText(yz,u,yt);u+=t(yz)+14}
   x.fillStyle='#f6eeddcc';x.textAlign='center';for(const yy of[-9000,-6000,-3000,-2000,-1000,1,500,1000,1200,1300,1400,1500,1600,1700,1800,1850,1900,1920,1950,2000]){const g=t(yy==1?'Milat':a.yaz(yy))/2,qx=X(yy);if(qx-g>=u&&qx+g<e-6){x.fillText(yy==1?'Milat':a.yaz(yy),qx,yt);u=qx+g+12}}})}
 else{x.textAlign='center';x.fillStyle='#f6eedd';let sx=-99;for(const y of[-9600,-3000,-1000,1,500,1000,1300,1400,1500,1600,1700,1800,1850,1900,1920,1950,2000]){const m=y==1?'Milat':a.yaz(y),g=x.measureText(m).width,k=sina(X(y),g/2+1,w-g/2-1);if(k-g/2>sx+8){x.fillText(m,k,yt);sx=k+g/2}}x.fillStyle='#f6eedd44';x.fillRect(0,tab,w,1)}
 for(const e of a.ev){if(!a.gor(e))continue;const b={B:22,O:14,K:8}[e.d]*o;x.fillStyle=RK[e.k];x.fillRect(X(e.t)-1,tab-b,e.d=='B'?2.6:1.7,b);if(e.s&&e.d=='B'){const k=X(e.t),r=C?3.8:4.5,m=C?5.5:7*o;x.beginPath();x.moveTo(k,m-r-.5);x.lineTo(k+r,m);x.lineTo(k,m+r+.5);x.lineTo(k-r,m);x.closePath();x.fillStyle='#fbf3df';x.fill();x.strokeStyle='#2a1913';x.lineWidth=1.2;x.stroke()}}
 koy(konum)}
return{ciz:cizim,yer,tur:q}})();
