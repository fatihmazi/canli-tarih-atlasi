/* Filmde çalan müziği beğenme: künyeye dokununca açılan panel, “Sonra dinle” kalbi, filmi bekletip dinleme.
   Çalar ve listeler muzikler.js içindedir, burada yalnızca filmin üstündeki küçük panel vardır. */
(()=>{const $=i=>document.getElementById(i),MZ=window.__mz;if(!MZ||!$('muz'))return;
const KALP='M10 17.2C4.2 12.900 1.600 10 1.600 6.700 1.600 4.200 3.500 2.500 5.700 2.500c1.700 0 3.300.9 4.300 2.700 1-1.800 2.600-2.700 4.300-2.700 2.200 0 4.100 1.700 4.100 4.200 0 3.300-2.600 6.200-8.400 10.500z',
 kalpS=d=>'<svg class="k" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="'+KALP+'" fill="'+(d?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
 iko=d=>'<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="'+d+'"/></svg>',CAL='M5 2l12 8-12 8z',DUR='M4 2h4v16H4zM12 2h4v16h-4z',
 url=(ic,dis)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 22 22"><path d="${KALP}" fill="none" stroke="#000" stroke-width="4.600" stroke-linejoin="round"/><path d="${KALP}" fill="${ic}" stroke="${dis}" stroke-width="1.800" stroke-linejoin="round"/></svg>`)}")`;
const st=document.createElement('style');st.textContent=`
#muz{display:flex;flex-direction:column;align-items:flex-end;justify-content:flex-start;min-width:44px;min-height:44px;padding:0;border-radius:4px}
#muz b::after{content:'';display:inline-block;width:.95em;height:.95em;margin-left:.4em;vertical-align:-.12em;background:${url('none','#fff')} center/contain no-repeat}
#muz.sd b::after{background-image:${url('#e9b949','#e9b949')}}
@media(hover:hover){.sahne #muz:hover b{color:#ffd24a}}
.jen #muz{pointer-events:none!important}#app.bgacik #muz{visibility:hidden}
#bgp{position:absolute;right:16px;top:64px;z-index:4;width:min(348px,calc(100% - 24px));background:var(--pale);color:var(--ink);border-radius:8px;padding:6px 14px 8px;border-top:4px solid var(--gold);box-shadow:0 10px 34px #0007;text-align:left;animation:bgp .16s ease-out}
@keyframes bgp{from{opacity:0;transform:translateY(-6px)}}@media(prefers-reduced-motion:reduce){#bgp{animation:none}}
#bgp header{display:flex;align-items:center;justify-content:space-between;min-height:34px}#bgp header small{font-size:14px;font-weight:700;color:#7a4a12}
#bgp .kp{min-width:44px;margin:-6px -12px -4px 0;font-size:17px;font-weight:700}
#bgp h2{margin:0;font:700 21px/1.15 Alegreya,Georgia,serif;text-wrap:balance;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#bgp p{margin:2px 0 0;font-size:15px;line-height:1.25;color:#4a382b}
#bgp .sr{display:flex;align-items:center;gap:10px;margin-top:6px;font-size:14px;font-variant-numeric:tabular-nums;white-space:nowrap}#bgp .sr i{flex:1;height:4px;border-radius:2px;background:linear-gradient(var(--red),var(--red)) 0/var(--o,0%) 100% no-repeat #d5c5a3}
#bgp .dg{display:flex;gap:8px;margin-top:9px}#bgp .dg button{flex:1 1 auto;display:flex;align-items:center;justify-content:center;gap:7px;padding:0 10px;font-weight:700;font-size:16px;white-space:nowrap;border:1.5px solid var(--ink)}
#bgp .dg .ana{background:var(--red);border-color:var(--red);color:#fff}#bgp .k{flex:none;color:var(--red)}#bgp [aria-pressed=true]{background:#f3dfae}#bgp .dg .kk{flex:0 0 48px;padding:0}
#bgp [aria-pressed=true] .k{animation:bgk .3s ease-out}@keyframes bgk{40%{transform:scale(1.35)}}@media(prefers-reduced-motion:reduce){#bgp .k{animation:none!important}}
#bgp footer{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:2px;font-size:15px;line-height:1.2}#bgp footer span{font-weight:700;color:#8f231c}#bgp footer button{flex:none;margin-left:auto;padding:0 2px;font-weight:700;font-size:15px;text-decoration:underline;text-underline-offset:3px}
#app:has(#blm:not([hidden])) #bgp{top:114px}
@media(max-width:760px){#bgp{right:12px;top:100px}#app:has(#blm:not([hidden])) #bgp{top:142px}}
@media(max-height:500px){#bgp,#app:has(#blm:not([hidden])) #bgp{top:58px;right:12px;padding-bottom:2px}#bgp header{min-height:28px}#bgp h2{font-size:19px;-webkit-line-clamp:1}#bgp p{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#bgp .dg{margin-top:6px}#bgp .sr{margin-top:3px}}
@media(min-width:1800px) and (min-height:900px){#bgp{top:78px;width:410px;font-size:19px}#app:has(#blm:not([hidden])) #bgp{top:130px}}
#mzo .yn[aria-pressed=true]{color:var(--red)}#mzo .sat:has(>[data-k^=y]) time{display:none}
/* yatay telefonda müzik bölümü iki sütun: solda arama ve çalar, sağda liste */
@media(max-height:500px) and (min-width:640px){#mzl{width:100%;display:grid;grid-template:56px 52px 52px minmax(0,1fr)/minmax(0,1fr) minmax(0,1.1fr)}#mzl header{padding:6px 16px}#mzl :is(#mzq,#mzs,#mzc){grid-column:1}#mzc{grid-row:4;overflow-y:auto;padding-top:6px}#mzc .dz{margin-top:2px}#mza{grid-area:1/2/2/3;padding-top:10px;overflow-y:auto}#mzo{grid-area:2/2/5/3;min-height:0}#mza:has(.ger,.suz,.gal){grid-row:1/4}#mza:has(.ger,.suz,.gal)+#mzo{grid-row:4}#mza:empty+#mzo{grid-row:1/5}#mza .ger{margin-bottom:4px;min-height:44px}#mza .top{margin-top:4px}}`;document.head.append(st);

/* künyeden hemen sonra durur, böylece sekme tuşuyla sırası doğaldır */
const P=document.createElement('section');P.id='bgp';P.hidden=true;P.setAttribute('role','dialog');P.setAttribute('aria-label','Çalan müzik');$('muz').after(P);
let son=null,q=null,din=false,klv=false,dok=0,bilgi='',sayac=0;
const film=()=>!$('cik').hidden,oyn=()=>$('oynat').getAttribute('aria-label')=='Duraklat',
/* depolama kapalıysa liste yalnız bu oturumda yaşar, bunu söyleriz */
kalici=(()=>{try{localStorage.setItem('atlas-dene','1');localStorage.removeItem('atlas-dene');return true}catch(x){return false}})(),
sn=s=>Math.floor(s/60)+'.'+String(Math.floor(s%60)).padStart(2,'0'),
dg=(h,f,c,k)=>{const b=document.createElement('button');b.type='button';b.innerHTML=h;b.className=c||'';b.dataset.k=k;b.onclick=e=>{dok=Date.now();f(e)};return b},
el=(t,x)=>{const e=document.createElement(t);e.textContent=x;return e};
/* filmlerde son çalanlar: künye kaybolsa da parçaya ulaşılır */
let G=[];try{const g=JSON.parse(localStorage.getItem('atlas-son-calan'));if(Array.isArray(g))G=g}catch(x){}
window.__bgGecmis=()=>G.map(MZ.bul).filter(Boolean);
window.__bgMuz=(m,e)=>{const v=MZ.filmdeki(m,e);if(!v)return;const ayni=v===son;son=v;const k=MZ.kim(v);if(G[0]!=k){G=[k,...G.filter(x=>x!=k)].slice(0,15);try{localStorage.setItem('atlas-son-calan',JSON.stringify(G))}catch(x){}}isaret();
 /* film yeni müziğe geçtiyse unutulmuş panel perdeyi kapatmaz */if(!ayni&&!P.hidden&&!din&&Date.now()-dok>6000)kapat()};
function isaret(){$('muz').classList.toggle('sd',!!son&&MZ.sdVar(son));$('muz').title='Dinle ya da sonraya sakla'}
function kalp(){const v=MZ.sdCevir(q);bilgi=v?'Listeye eklendi'+(kalici?'.':', bu oturum için.'):'Listeden çıkarıldı.';ciz()}
function ciz(){const od=P.contains(document.activeElement)?document.activeElement.dataset.k:null,v=MZ.sdVar(q),h=document.createElement('header'),d=document.createElement('div'),f=document.createElement('footer'),s=el('span',bilgi),ad=MZ.grup(q)||(q.t=='s'?'':q.alt);
 const kp=dg('✕',din?filme:()=>kapat(),'kp','kp');kp.setAttribute('aria-label',din?'Müziği kapat, filme dön':'Paneli kapat');h.append(el('small',din?'Film bekliyor':film()&&window.__muzik?'Filmde çalan müzik':'Son çalan müzik'),kp);
 P.replaceChildren(h,el('h2',q.ad),el('p',[ad,MZ.cins(q)].filter(Boolean).join('. ')+'.'));d.className='dg';
 if(din){const r=el('div','');r.className='sr';const i=el('i',''),z=el('span','');r.append(i,z);P.append(r);const o=dg(iko(MZ.sur?DUR:CAL)+(MZ.sur?'Duraklat':'Dinle'),()=>MZ.dur(),'','cal'),k=dg(kalpS(v),kalp,'kk','kalp');k.setAttribute('aria-label','Sonra dinle');k.title='Sonra dinle';k.setAttribute('aria-pressed',v);d.append(dg('Filme dön',filme,'ana','film'),o,k)}
 else{const k=dg(kalpS(v)+'Sonra dinle',kalp,'','kalp');k.setAttribute('aria-pressed',v);d.append(dg(iko(CAL)+'Şimdi dinle',dinle,'ana','cal'),k)}
 s.setAttribute('role','status');const n=MZ.sdSay;f.append(s,dg('Listeyi aç'+(n?' ('+n+')':''),()=>{kapat();MZ.sdAc()},'','lst'));P.append(d,f);$('muz').setAttribute('aria-expanded','true');sure();
 if(od){const e=P.querySelector('[data-k="'+od+'"]');e&&e.focus({preventScroll:true})}}
function sure(){if(!din||P.hidden)return;const a=MZ.an,r=P.querySelector('.sr');if(!r)return;r.style.setProperty('--o',(a.s?Math.min(100,a.t/a.s*100):0)+'%');r.lastChild.textContent=sn(a.t)+' / '+sn(a.s);const m=a.m=='Liste bitti.'?'Parça bitti.':/^Kayıt açılamadı/.test(a.m)?/asıl site/.test(a.m)?'Kayıt burada açılamadı, asıl sitede çalar.':'Kayıt açılamadı, internetini denetle.':a.m||bilgi,s=P.querySelector('footer span');if(s.textContent!=m)s.textContent=m}
function goster(x,k){q=x;klv=k;dok=Date.now();bilgi='';P.hidden=false;$('app').classList.add('bgacik');ciz();if(k)P.querySelector('.dg button').focus({preventScroll:true})}
function kapat(){if(P.hidden)return;const o=P.contains(document.activeElement);P.hidden=true;din=false;clearInterval(sayac);$('app').classList.remove('bgacik');$('muz').setAttribute('aria-expanded','false');isaret();if(o&&klv&&!$('muz').hidden)$('muz').focus({preventScroll:true})}
/* “Şimdi dinle”: film olduğu yerde durur. Film açık değilse haritadaki küçük çalar devralır */
function dinle(){const x=q;if(!film())kapat();bilgi='';MZ.tekCal(x)}
function filme(){if(MZ.sur)MZ.dur();kapat();if(film()&&!oyn())$('oynat').click()}
/* muzikler.js her değişiklikte buraya uğrar */
let ic=false;window.__bgHaber=()=>{if(ic)return;ic=true;try{const c=MZ.cal;if(film()&&!oyn()&&$('mzl').hidden&&c&&(MZ.sur||din)){const yeni=!din||P.hidden;din=true;if(yeni||q!==c){if(q!==c)bilgi='';q=c;P.hidden=false;$('app').classList.add('bgacik');clearInterval(sayac);sayac=setInterval(sure,400)}ciz()}else if(din){if(film()&&oyn()&&MZ.sur)MZ.dur();kapat()}else if(!P.hidden&&!$('mzl').hidden)kapat();isaret()}finally{ic=false}};
$('muz').onclick=e=>{if(son)goster(son,e.detail==0)};
/* perdeye dokununca panel kapanır; dinlerken kapanmaz, çünkü çaların kendisidir */
addEventListener('pointerdown',e=>{if(!P.hidden&&!din&&!P.contains(e.target))kapat()},true);
addEventListener('keydown',e=>{if(e.key=='Escape'&&!P.hidden){e.stopImmediatePropagation();din?filme():kapat();return}
 if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.matches('input:not([type=range]),textarea')||['giris','ders','derin','liste','ays'].some(i=>$(i)&&!$(i).hidden))return;const t=e.key.toLowerCase();if(t!='l'&&t!='m')return;
 const x=!P.hidden?q:MZ.sur||!$('mzl').hidden?MZ.cal||son:son||MZ.bul(G[0]);if(t=='m'){if(!$('mzl').hidden||din)return;if(!P.hidden)return kapat();if(!x)return;goster(x,true);return}
 if(!x)return;if(!P.hidden)return kalp();const v=MZ.sdCevir(x);isaret();if($('mzl').hidden)window.__a.bildir('“'+x.ad+'” '+(v?'sonra dinle listesine eklendi'+(kalici?'':' (bu oturum için)'):'sonra dinle listesinden çıkarıldı'))},true);
})();
