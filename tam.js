/* Tam ekran: tarayıcı çubuklarını gizler, sahnede düğmeleri boşta saklar, ekranı uyanık tutar (televizyona yansıtma için). */
(()=>{const $=i=>document.getElementById(i),D=document,K=D.documentElement;
const ac=K.requestFullscreen||K.webkitRequestFullscreen,kapa=D.exitFullscreen||D.webkitExitFullscreen;
const izin=!!ac&&(D.fullscreenEnabled??D.webkitFullscreenEnabled??true);
const uyg=()=>navigator.standalone===true||['standalone','fullscreen'].some(m=>matchMedia(`(display-mode:${m})`).matches);
const acik=()=>!!(D.fullscreenElement||D.webkitFullscreenElement);
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1;
if(!izin&&(uyg()||!ios&&!matchMedia('(pointer:coarse)').matches))return;
const S=D.createElement('style');S.textContent=`.tamb{display:grid;place-items:center}.tamb svg{width:20px;height:20px;display:block}
#ust .tamb{width:46px;padding:0}#tamf{position:absolute;right:200px;top:12px;width:48px;background:var(--pale);z-index:2;display:none}.sahne #tamf{display:grid}.film.jen #tamf,.sozde #tamf{opacity:0}
@media(max-width:760px){#tamf{right:196px}}@media(max-width:560px) and (min-height:501px){#tamf{right:10px;top:64px;height:44px}.sahne #muz{margin-right:56px}}@media(max-height:500px){#tamf{top:8px;right:196px}}@media(min-width:1800px) and (min-height:900px){#tamf{width:56px;right:254px}}
#tamf,#aab,#cik,#blm{transition:opacity .4s}html.bosta .sahne :is(#tamf,#aab,#cik,#blm){opacity:0;pointer-events:none}html.bosta .sahne #gl{cursor:none}
#tamy{position:fixed;inset:0;z-index:60;background:#1c110bb8;display:grid;place-items:center;padding:16px}#tamy>div{width:min(430px,100%);background:var(--pale);border-radius:8px;border-top:8px solid var(--red);padding:20px 24px;font-size:18px}#tamy h2{font:800 28px/1.1 Alegreya,Georgia,serif;margin:0 0 8px}#tamy ol{padding-left:22px;margin:0 0 16px}#tamy button{width:100%;background:var(--ink);color:var(--pale);font-weight:700;min-height:48px}
@media(max-width:480px) and (min-height:501px){#ust #tam{display:none}}
html.tamek #app.sahne{bottom:0}html.tamek #bar{transition:transform .35s}html.tamek.bosta body:has(#app.sahne) #bar{transform:translateY(105%)}html.tamek:not(.bosta) .sahne :is(#alt,#sor){margin-bottom:var(--b)}html.tamek body:has(#app.sahne) #bar{z-index:5}
@supports(padding:max(0px)){#ust,#cik,#aab,#tamf,#blm,#key{margin-right:env(safe-area-inset-right)}#head,#kart,#sor{margin-left:env(safe-area-inset-left)}#bar{padding-left:max(14px,env(safe-area-inset-left))!important;padding-right:max(14px,env(safe-area-inset-right))!important}}`;D.head.append(S);
const B=[];const yap=id=>{const b=D.createElement('button');b.id=id;b.type='button';b.className='tamb';B.push(b);b.onclick=tikla;return b};
const ciz=()=>{const a=acik();B.forEach(b=>{b.title=a?'Tam ekrandan çık':'Tam ekran';b.setAttribute('aria-label',b.title);b.innerHTML=`<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="${a?'M7.5 2v5.5H2M12.5 2v5.5H18M7.5 18v-5.5H2M12.5 18v-5.5H18':'M2 7.5V2h5.5M18 7.5V2h-5.5M2 12.5V18h5.5M18 12.5V18h-5.5'}"/></svg>`})};
async function tikla(){if(!izin)return yardim();try{if(acik())await kapa.call(D);else{await ac.call(K,{navigationUI:'hide'});if(matchMedia('(pointer:coarse)').matches)screen.orientation?.lock?.('landscape').catch(()=>{})}}catch(e){if(ios)yardim()}}
function yardim(){const y=D.createElement('div');y.id='tamy';y.setAttribute('role','dialog');y.setAttribute('aria-modal','true');y.innerHTML='<div><h2>iPhone’da tam ekran</h2><ol><li>Safari’de Paylaş düğmesine dokun.</li><li>“Ana Ekrana Ekle”yi seç.</li><li>Atlası ana ekrandaki simgesinden aç. Adres çubuğu görünmez.</li></ol><button type="button">Tamam</button></div>';const k=()=>y.remove();y.onclick=e=>{if(e.target==y||e.target.tagName=='BUTTON')k()};y.onkeydown=e=>{if(e.key=='Escape')k()};D.body.append(y);y.querySelector('button').focus()}
$('ust').append(yap('tam'));$('app').append(yap('tamf'));ciz();
let z=0,kilit=null;const genis=()=>acik()||uyg();
const uyan=()=>{K.classList.toggle('tamek',genis());K.classList.remove('bosta');clearTimeout(z);if(genis())z=setTimeout(()=>{if(genis()&&!$('app').querySelector('#ays:not([hidden]),#mzp:not([hidden])'))K.classList.add('bosta')},3500)};
for(const o of['pointerdown','pointermove','keydown'])addEventListener(o,uyan,{passive:true,capture:true});
const nobet=async()=>{try{if(genis()&&!D.hidden){if(!kilit||kilit.released)kilit=await navigator.wakeLock?.request('screen')}else{await kilit?.release();kilit=null}}catch(e){}};
for(const o of['fullscreenchange','webkitfullscreenchange'])D.addEventListener(o,()=>{ciz();uyan();nobet();setTimeout(()=>dispatchEvent(new Event('resize')),250)});
let es=0;new MutationObserver(()=>{const v=$('app').classList.contains('sahne');if(v!=es){es=v;if(genis()){uyan();dispatchEvent(new Event('resize'))}}}).observe($('app'),{attributes:true,attributeFilter:['class']});
D.addEventListener('visibilitychange',nobet);if(uyg()){uyan();addEventListener('pointerdown',nobet,{once:true})}
})();
