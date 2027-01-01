/* Açılış: günün filmi. Tek dokunuşla bir film.
   Kullanım: index.html içinde cubuk.js satırından önce <script src="acilis_b.js"></script>. Deneme: ?acilis=b , tekrar görmek için &yine */
(()=>{
const AD='b',EZGI=['Neva Saz Semaisi','Neva saz semaisi'],CSS=`
#acl .ort{background:#2a1913}#acl.canli .ort{opacity:0}
#acl .gol{position:absolute;inset:0;background:linear-gradient(90deg,#1c110bed 0%,#1c110bc7 36%,#1c110b00 68%)}
#acl .kart{position:absolute;left:max(5vw,24px);bottom:max(7vh,24px);width:min(560px,46vw);display:grid;gap:12px;justify-items:start}
#acl .kart small:first-child{font-size:19px;font-weight:700;color:var(--gold)}#acl .kart h1{font-size:clamp(40px,5.4vw,76px)}#acl .kart p{font-size:clamp(19px,1.9vw,25px);max-width:24em}
#acl .ana{display:inline-flex;align-items:center;gap:12px;min-height:60px;padding:0 26px;font-size:21px;margin-top:8px}#acl .ana svg{width:20px;height:20px;fill:currentColor}#acl .ana span{font-weight:500;opacity:.9;font-size:17px}
#acl .ses{left:auto;right:calc(14px + env(safe-area-inset-right))}#acl .ad{position:absolute;left:max(5vw,24px);top:calc(16px + env(safe-area-inset-top));font:800 22px/1.2 Alegreya,Georgia,serif}
#acl .gel{animation:bgl .5s cubic-bezier(.2,.8,.2,1) both}@keyframes bgl{from{opacity:0;transform:translateY(12px)}}
@media(max-width:700px) and (orientation:portrait){#acl .gol{background:linear-gradient(#1c110b99 0,#1c110b00 18%,#1c110b00 30%,#1c110bdb 54%,#1c110b 80%)}#acl .kart{left:20px;right:20px;width:auto;bottom:calc(20px + env(safe-area-inset-bottom));gap:9px}#acl .ana{width:100%;justify-content:center}#acl .ad{left:20px}#acl .kart .mk{width:100%}#acl .kart .bag{justify-content:space-between;width:100%;gap:0 8px}}
@media(max-height:480px){#acl .kart{width:min(460px,56vw);gap:5px;bottom:12px}#acl .kart h1{font-size:34px}#acl .kart p{font-size:18px}#acl .ana{min-height:50px;margin-top:4px}#acl .kart .bag{margin-top:-4px}#acl .kart .bag button{min-height:36px}#acl .kart .mk button{min-height:46px;padding:3px 4px}#acl .kart .yz{margin-top:-6px}#acl .ad{font-size:19px;top:10px}}`,
HTML=`<div class="ort"></div><div class="gol"></div><div class="ad">Canlı Tarih Atlası</div><div class="kart"><small></small><h1></h1><p></p><button class="ana"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 2l14 8-14 8z"/></svg>Filmi izle<span></span></button><!--kapi--></div>`;
/* ortak bölüm: açılış kutusu, yüklenmeyi bekleme, atlama, bir kez gösterme */
const P=new URLSearchParams(location.search),sec=P.get('acilis'),$=i=>document.getElementById(i);
if(sec&&sec!=AD)return;
const ANH='atlas-acilis-'+AD,oku=k=>{try{return localStorage.getItem(k)}catch(x){return null}},yazK=(k,v)=>{try{localStorage.setItem(k,v)}catch(x){}};
/* günde bir kez görünür; bağlantıyla bir olaya gelen görmez; ?yine deneme içindir */
const BGN=new Date().toLocaleDateString('sv');
if(window.__dur||location.hash.length>1||!P.has('yine')&&oku(ANH)==BGN)return;
const AZ=matchMedia('(prefers-reduced-motion:reduce)').matches,KOK=document.documentElement;
const st=document.createElement('style');st.textContent=`
html.acl body{--b:0px!important}html.acl #bar,html.acl #app>*:not(#gl){visibility:hidden!important}
#acl{position:fixed;inset:0;z-index:60;color:var(--pale);font:18px/1.35 "Alegreya Sans",system-ui,sans-serif;overflow:hidden;transition:opacity .45s;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
#acl.son{opacity:0;pointer-events:none}#acl h1,#acl h2{font-family:Alegreya,Georgia,serif;font-weight:800;line-height:1.04;margin:0;text-wrap:balance;letter-spacing:-.01em}#acl p{margin:0;text-wrap:balance}
#acl .ort{position:absolute;inset:0;background:#2a1913;transition:opacity .5s}
#acl button{min-height:50px;padding:0 20px;font-weight:700;border-radius:6px;border:1.5px solid #f6eedd80;color:var(--pale);background:#2a1913b3}
#acl button.ana{background:var(--red);border-color:var(--red);color:#fff}
#acl .atla{position:absolute;right:calc(14px + env(safe-area-inset-right));top:calc(12px + env(safe-area-inset-top));min-height:44px;padding:0 16px;z-index:3}
#acl .mk{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:min(470px,100%)}#acl .mk button{padding:7px 4px;line-height:1.2}#acl .mk span{display:block;font-weight:400;font-size:15px;opacity:.9;white-space:nowrap}
#acl .bag{display:flex;gap:4px 18px;flex-wrap:wrap}#acl .bag button{border:0;background:none;padding:0 2px;min-height:44px;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px;font-weight:500}#acl .yz{display:block;font-size:15px!important;font-weight:400!important;color:inherit!important;opacity:.8}
#acl .ses{position:absolute;left:calc(14px + env(safe-area-inset-left));top:calc(12px + env(safe-area-inset-top));min-height:44px;padding:0 14px;z-index:3;font-size:16px;font-weight:500;max-width:calc(100% - 120px);white-space:nowrap}#acl .ses.sus{text-decoration:line-through;opacity:.75}
@media(hover:hover){#acl button:hover{border-color:var(--gold)}}
`+CSS;document.head.append(st);
/* üç küçük kapı, iki bağlantı, bir not: her öneride aynı */
const KAPILAR=h=>h.replace('<!--kapi-->','<div class="mk"><button data-k="olay">Olaylar<span>Savaş ve buluş</span></button><button data-k="hayat">Hayatlar<span>Sinan, Tesla</span></button><button data-k="muzik">Müzikler<span>Itri, Vivaldi</span></button></div><div class="bag">'+(AD=='b'?'<button data-k="baska">Başka film</button>':'')+'<button data-k="ders">Sınava çalış</button><button data-k="gez">Haritayı gez</button></div><small class="yz">Metinleri yapay zekâ hazırladı, hata olabilir.</small>');
const K=document.createElement('section');K.id='acl';K.setAttribute('role','dialog');K.setAttribute('aria-modal','true');K.setAttribute('aria-label','Canlı Tarih Atlası açılışı');K.innerHTML=KAPILAR(HTML)+'<button class="ses">♪ Müziği aç</button>';document.body.append(K);KOK.classList.add('acl');
const q=s=>K.querySelector(s);let acik=true,hazirMi=false;
const nz=x=>x.replace(/’/g,"'"),bul=a=>__a.ev.find(e=>e.s&&nz(e.ad)==a),yilYaz=y=>y<0?'MÖ '+-y:''+y;
/* sessiz oynatma: ses motoru ilk dokunuşa kadar hiç kurulmaz */
function sessiz(f){const k=Ses.kur;Ses.kur=()=>{};try{f()}finally{Ses.kur=k}}
function oynat(e,sn){__a.ayarE(e.i,sn);sessiz(()=>$('oynat').click())}
function temizle(){if(__a.bilgi().sahne)$('cik').click()}
function harita(){temizle();const e=__a.ev.find(e=>e.s&&e.y==1526);if(e)__a.git(e.i)}
function kapa(sonra){if(!acik)return;acik=false;yazK(ANH,BGN);yazK('atlas-giris','1');KOK.classList.remove('acl');K.classList.add('son');setTimeout(()=>{K.remove();st.remove()},AZ?0:480);if(hazirMi){sesAc();$('giris').hidden=true;sonra&&sonra()}}
const KAPI={film(){harita();$('gbas').click()},ders(){harita();$('gders').click()},gez(){harita();$('ggez').click()},olay(){harita();$('ac').click()},hayat(){harita();$('kaz').click()},muzik(){harita();window.__mz&&__mz.ac()},izle(e){temizle();__a.git(e.i);$('ks').click()}};
/* dönem ezgisi: ilk dokunuşta kısık sesle başlar, adı düğmede yazar, aynı düğme susturur. Açılış sürerken sahnelerin kendi sesi kapalıdır */
let calan=null,sustu=false,asil=null,donus=0;
const sesKapat=()=>{asil={muzik:Ses.muzik,gerilim:Ses.gerilim,cal:Ses.cal};Ses.muzik=Ses.gerilim=Ses.cal=()=>{}},sesAc=()=>{clearInterval(donus);if(calan&&!sustu)Ses.listeDur();calan&&Ses.kis&&Ses.kis(1);if(asil)Object.assign(Ses,asil)};
function ezgi(){if(!hazirMi||calan||!Ses.acik||!window.__mz)return;const x=__mz.L.e.find(y=>nz(y.ad)==EZGI[0]);if(!x)return;calan=x;ezgiCal();const b=q('.ses');b.textContent='♪ '+EZGI[1];b.setAttribute('aria-label',EZGI[1]+', sustur');donus=setInterval(()=>{if(!sustu&&!document.hidden&&!Ses.liste)ezgiCal()},1500)}
function ezgiCal(){Ses.listeCal({g:calan.g,n:calan.n});Ses.kis&&Ses.kis(.45)}
function ezgiDugme(){if(!calan)return ezgi();sustu=!sustu;sustu?Ses.listeDur():ezgiCal();const b=q('.ses');b.classList.toggle('sus',sustu);b.setAttribute('aria-label',EZGI[1]+(sustu?', çal':', sustur'))}
K.addEventListener('click',e=>{if(e.target.closest('.ses')){e.stopPropagation();ezgiDugme()}else if(!e.target.closest('[data-k]:not([data-k=baska]),.ana:not(.dur)'))ezgi()},true);
/* klavye ve geri tuşu açılışta kalır, arkadaki siteye geçmez */
addEventListener('keydown',e=>{if(!acik)return;e.stopImmediatePropagation();if(e.key=='Escape')return atla();if(e.key=='Tab'){e.preventDefault();const f=[...K.querySelectorAll('button')].filter(b=>b.offsetParent&&getComputedStyle(b).visibility!='hidden');if(f.length)f[(f.indexOf(document.activeElement)+(e.shiftKey?f.length-1:1)+f.length)%f.length].focus()}else if(e.key==' '&&document.activeElement.tagName!='BUTTON'){e.preventDefault();bosluk&&bosluk()}},true);
addEventListener('popstate',e=>{if(acik){e.stopImmediatePropagation();atla()}},true);
let bosluk=null;
const bek=setInterval(()=>{if(!acik)return clearInterval(bek);if(hazirMi){if(location.hash)try{history.replaceState(history.state,'',location.pathname+location.search)}catch(x){}return}
const y=$('yuk');if(window.__a){hazirMi=true;$('giris').hidden=true;sesKapat();hazir()}else if(y&&!/yükleniyor/.test(y.textContent))kapa()},60);
/* her güne bir film: [olay, soru, fondaki saniye, filmin süresi] */
const FILM=[["Göbeklitepe nasıl yapıldı?",'Tekerlek yokken bu taşlar nasıl dikildi?',41,83],["Hezarfen Ahmed Çelebi'nin uçuşu",'Galata Kulesi’nden atlayan adam gerçekten uçtu mu?',15,56],["Van Gogh'un hayatı",'Yaşarken tanınmayan ressam nasıl bu kadar sevildi?',147,296],["Cezeri'nin makineleri",'Sekiz yüz yıl önce kendi kendine çalışan bir saat.',14,50],["Uluburun'da batan hazine gemisi",'Üç bin yıl önce batan gemide ne vardı?',37,56],["Mimar Sinan'ın hayatı",'Köyden gelen çocuk nasıl baş mimar oldu?',100,327],["Antonio Vivaldi ve Dört Mevsim",'Kemanla kuş sesi nasıl çıkar?',20.6,24],["Kolezyum nasıl yapıldı?",'Dev tente seyirciyi güneşten nasıl korurdu?',58,84],["Mostar Köprüsü",'Yıkılan bir köprü nasıl yeniden kuruldu?',16,53],["Mısır piramitleri",'Bunca taş üst üste nasıl kondu?',46,69],["Galileo teleskobu göğe çevirir",'Bir mercek göğe çevrilince ne değişti?',16,32],["İpek Yolu açılır",'Çin’den batıya, deve sırtında uzun bir yol.',25,52],["Ay'a ilk adım",'Üç kişi yola çıktı, ikisi Ay’da yürüdü.',4.5,48],["İstanbul surları nasıl yapıldı?",'Bin yıl ayakta kalan duvar nasıl örüldü?',60,82],["Piri Reis'in dünya haritası",'Gelibolu’da çizilen haritada Amerika ne arıyor?',18,60],["Nemrut heykelleri nasıl yapıldı?",'Bu dev başlar dağın tepesine nasıl çıktı?',41,83],["Wright kardeşler uçuyor",'İlk uçuş kaç saniye sürdü?',17,35]];
/* günü belli olaylar: o gün “Bugün tarihte” olarak gelir */
const GUN={'18-3':["Çanakkale Savaşı",'1915’te bugün boğaz geçilemedi.'],'23-4':["Büyük Millet Meclisi açılır",'1920’de bugün.'],'19-5':["İzmir'in işgali ve Samsun'a çıkış",'1919’da bugün Mustafa Kemal Samsun’a çıktı.'],'24-7':["Lozan Antlaşması",'1923’te bugün imzalandı.'],'26-8':["Malazgirt Savaşı",'1071’de bugün.'],'30-8':["Büyük Taarruz",'1922’de bugün zafer kazanıldı.'],'10-11':["Hayatı: Atatürk",'Saygıyla anıyoruz.'],'5-12':["Kadınlara seçme ve seçilme hakkı",'1934’te bugün kabul edildi.'],'6-3':["Michelangelo'nun hayatı",'1475’te bugün doğdu.'],'12-3':["Mehmet Âkif Ersoy'un hayatı",'1921’de bugün İstiklal Marşı kabul edildi.'],'30-3':["Van Gogh'un hayatı",'1853’te bugün doğdu.'],'31-3':["Eyfel Kulesi nasıl yapıldı?",'1889’da bugün açıldı.'],'13-4':["Orhan Veli'nin hayatı",'1914’te bugün doğdu.'],'7-5':["Beethoven ve Dokuzuncu Senfoni",'1824’te bugün ilk kez çalındı.'],'29-5':["İstanbul'un fethi",'1453’te bugün.'],'7-6':["Dolmabahçe Sarayı nasıl yapıldı?",'1856’da bugün açıldı.'],'20-7':["Ay'a ilk adım",'1969’da bugün Ay’a inildi.'],'28-8':["Goethe'nin hayatı",'1749’da bugün doğdu.'],'27-9':["İlk yolcu treni",'1825’te bugün yola çıktı.'],'29-10':["Cumhuriyet ilan edilir",'1923’te bugün.'],'1-11':["Harf İnkılabı",'1928’de bugün yeni harfler kabul edildi.'],'18-11':["Sait Faik'in hayatı",'1906’da bugün doğdu.'],'24-11':["Darwin ve Türlerin Kökeni",'1859’da bugün kitabı yayımlandı.'],'2-12':["Yahya Kemal'in hayatı",'1884’te bugün doğdu.'],'17-12':["Wright kardeşler uçuyor",'1903’te bugün uçtular.'],'21-12':["Namık Kemal'in hayatı",'1840’ta bugün doğdu.'],'30-12':["Osman Hamdi Bey'in hayatı",'1842’de bugün doğdu.']};
const AY='Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(' ');let g=new Date();{const m=/^(\d+)-(\d+)$/.exec(P.get('gun')||'');if(m)g=new Date(g.getFullYear(),m[2]-1,+m[1])}/* &gun=29-10 denemek içindir */
let no=Math.round((Date.UTC(g.getFullYear(),g.getMonth(),g.getDate())-Date.UTC(2027,0,1))/864e5)%FILM.length;if(no<0)no+=FILM.length;
let F,bugun=GUN[g.getDate()+'-'+(g.getMonth()+1)],istek=null,dongu=0,ilk=true;
const sureYaz=s=>{s=Math.round(s);return s<60?s+' sn':(s/60|0)+' dk'+(s%60?' '+s%60+' sn':'')};
function koy(){F=bugun?[bugun[0],bugun[1],null,0]:FILM[no];q('.kart small').textContent=bugun?'Bugün tarihte, '+g.getDate()+' '+AY[g.getMonth()]:ilk?'Günün filmi, '+g.getDate()+' '+AY[g.getMonth()]:'Başka bir film';q('h1').textContent=F[0].replace(/'/g,'’');q('p').textContent=F[1];q('.ana span').textContent=F[3]?sureYaz(F[3]):'';for(const x of['.kart small','h1','p']){const y=q(x);y.classList.remove('gel');y.offsetWidth;y.classList.add('gel')}if(hazirMi)fon()}
/* fonda filmin en güzel anı sessizce döner */
function fon(){clearInterval(dongu);const e=bul(F[0]);if(!e){bugun=null;return koy()}q('.ana span').textContent=sureYaz(e.s.sure);const b=F[2]??e.s.sure*.3;K.classList.remove('canli');setTimeout(()=>{if(!acik)return;if(AZ)__a.ayarE(e.i,b);else{oynat(e,b);dongu=setInterval(()=>{if(acik&&!document.hidden)oynat(e,b)},9000)}requestAnimationFrame(()=>requestAnimationFrame(()=>K.classList.add('canli')))},ilk?0:260)}
function hazir(){if(istek)return istek();fon()}
const yap=f=>()=>{const g=()=>{clearInterval(dongu);kapa(f)};if(hazirMi)g();else{istek=g;q('.ana span').textContent='hazırlanıyor'}};
q('.ana').onclick=yap(()=>KAPI.izle(bul(F[0])||bul(FILM[0][0])));for(const x of['olay','hayat','muzik','ders','gez'])q('[data-k='+x+']').onclick=yap(KAPI[x]);q('[data-k=baska]').onclick=()=>{ilk=false;if(bugun)bugun=null;else no=(no+1)%FILM.length;koy()};
function atla(){yap(KAPI.gez)()}koy();
})();
