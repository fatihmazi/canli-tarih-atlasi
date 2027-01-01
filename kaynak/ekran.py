import asyncio,sys,base64,io,json
from playwright.async_api import async_playwright
from PIL import Image
VP=[tuple(map(int,v.split('x'))) for v in (sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else '320x568,360x640,390x844,430x932,667x375,844x390,768x1024,1024x768,1280x720,1366x650,1440x900,1920x1080,2560x1440'.split(','))]
SEC=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2] else None
def css():
  o=''
  for f,d,ws in(('Alegreya','alegreya',(700,800)),('Alegreya Sans','alegreya-sans',(400,500,700))):
    for w in ws:
      for s,r in(('latin-ext','U+0100-02BA,U+1E00-1E9F,U+2C60-2C7F'),('latin','U+0000-00FF,U+2000-206F')):
        b=base64.b64encode(open(f'node_modules/@fontsource/{d}/files/{d}-{s}-{w}-normal.woff2','rb').read()).decode()
        o+=f"@font-face{{font-family:'{f}';font-weight:{w};src:url(data:font/woff2;base64,{b}) format('woff2');unicode-range:{r}}}"
  return o
CSS=css()
B="document.querySelectorAll";K="document.getElementById('cik').hidden||document.getElementById('cik').click();document.getElementById('dskap').click();document.getElementById('dkap').click();document.getElementById('kapat').click();"
bul=lambda a:f"__a.ev.find(e=>e.ad.replace(/’/g,\"'\").startsWith(\"{a}\"))"
DERS="[...document.querySelectorAll('button')].find(b=>/^Ders/.test(b.textContent)).click();"
uzun="const L=e.s.yazi.map((y,i)=>[y[1].length+y[2].length,i]).sort((a,b)=>b[0]-a[0]);"
S={
'harita':K+"__a.zaman(1526.5)",
'eski':K+"__a.zaman(-1945)",
'cumh':K+"__a.zaman(1942.5)",
'liste':K+"document.getElementById('ac').click()",
'derin':K+"document.getElementById('dac').click()",
'ders':K+DERS,
'pey':K+DERS+"[...document.querySelectorAll('#ders button')].find(b=>/Peygamberlerin/.test(b.textContent)).click()",
'pey1':"document.querySelectorAll('#ders .un button')[13].click()",
'unite':K+DERS+"[...document.querySelectorAll('#ders .geri')].forEach(b=>b.click());[...document.querySelectorAll('#ders .un button')].find(b=>/soru/.test(b.textContent)).click()",
'soru':"[...document.querySelectorAll('#ders button')].find(b=>/Test çöz/.test(b.textContent)).click()",
'savas':K+"{const e="+bul('Mohaç')+";"+uzun+"__a.ayarE(e.i,e.s.yazi[L[0][1]][0]+4)}",
'antl':K+"{const e="+bul('Lozan')+";__a.ayarE(e.i,e.s.sure-5)}",
'maket':K+"{const e="+bul('Hz. İsmail')+",m=e.s.maketler[0];__a.ayarE(e.i,m.b-8)}",
'maket2':K+"{const e="+bul('Sıffin')+",m=e.s.maketler[1];__a.ayarE(e.i,m.b-28)}",
'yol':K+"{const e="+bul('Hz. Musa')+";__a.ayarE(e.i,e.s.durak[6][4]+1)}",
'unb':K+DERS+"[...document.querySelectorAll('#ders .geri')].forEach(b=>b.click());document.querySelectorAll('#ders .un button')[9].click();[...document.querySelectorAll('#ders button')].find(b=>/sırayla/.test(b.textContent)).click();document.getElementById('cik').hidden||document.getElementById('cik').click()",
'f1':K+"{const e="+bul("Hz. Âdem")+",m=e.s.maketler[2];__a.ayarE(e.i,m.a+(m.b-m.a)*0.3)}",
'f2':K+"{const e="+bul("Hz. Musa")+",m=e.s.maketler[2];__a.ayarE(e.i,m.a+(m.b-m.a)*0.42)}",
'f3':K+"{const e="+bul("Hz. İsa'nın daveti")+",m=e.s.maketler[2];__a.ayarE(e.i,m.a+(m.b-m.a)*0.4)}",
'f4':K+"{const e="+bul("Hz. Yusuf")+",m=e.s.maketler[0];__a.ayarE(e.i,m.a+(m.b-m.a)*0.2)}",
'f5':K+"{const e="+bul("Hz. Âdem")+",m=e.s.maketler[1];__a.ayarE(e.i,m.a+(m.b-m.a)*0.5)}",
'f6':K+"{const e="+bul("Hz. Musa")+",m=e.s.maketler[1];__a.ayarE(e.i,m.a+(m.b-m.a)*0.2)}",
't1':K+"{const e="+bul("Hz. Muhammed'in hayatı")+";const y=e.s.yazi.find(y=>/Taşı kim/.test(y[1]));__a.ayarE(e.i,y[0]+5)}",
't2':K+"{const e="+bul("Hz. Muhammed'in hayatı")+";const y=e.s.yazi.find(y=>/fetih/.test(y[1]));__a.ayarE(e.i,y[0]+6)}",
't3':K+"__a.zaman(624.35)",
't4':K+"{const e="+bul("Bedir Sav")+";__a.ayarE(e.i,12)}",
'soz':K+"{let b,n=0;for(const e of __a.ev)if(e.s&&e.s.soz)for(const z of e.s.soz)if(z[2].length>n){n=z[2].length;b=[e,z]}__a.ayarE(b[0].i,b[1][0]+2.5)}",
}
CHK="""()=>{const V=[innerWidth,innerHeight],o=[],q=s=>document.querySelector(s),g=(s,e=q(s))=>{if(!e||e.hidden||getComputedStyle(e).visibility=='hidden')return null;const r=e.getBoundingClientRect();return r.width&&r.height?r:null};
const ac=['#ders','#derin','#liste'].find(s=>g(s)),bar=q('#bar').getBoundingClientRect().top;
if(document.documentElement.scrollWidth>V[0]+1)o.push('yatay kaydırma');
const E=ac?[]:['#head','#key','#ust','#cik','#blm','#kart','#alt','#unb','#soz','#pk','#not'];const R=E.map(s=>[s,g(s)]).filter(x=>x[1]);
for(const[s,r]of R){if(r.left<-1||r.right>V[0]+1||r.top<-1||r.bottom>bar+1)o.push(`taşma ${s} ${r.left|0},${r.top|0},${r.right|0},${r.bottom|0} bar ${bar|0}`)}
for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){const a=R[i][1],b=R[j][1],w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(w>2&&h>2)o.push(`binme ${R[i][0]} ${R[j][0]} ${w|0}x${h|0}`)}
for(const e of document.querySelectorAll('button,h1,h2,h3,p,dt,dd,span,b')){if(!e.offsetParent)continue;if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!='inline')o.push('kesik '+e.tagName+(e.id||e.className)+' '+e.textContent.slice(0,24));const r=e.getBoundingClientRect();if(e.tagName=='BUTTON'&&r.width&&(r.right>V[0]+1||r.left<-1))o.push('düğme dışarıda '+e.textContent.slice(0,20))}
const D=[...document.querySelectorAll('#dug>*')].map(e=>e.getBoundingClientRect());for(let i=1;i<D.length;i++)if(D[i].left<D[i-1].right-1)o.push('alt düğmeler binişik');
const c=q('#alt'),ks=g('#alt')||g('#kart');const ust=Math.max(...['#head','#cik','#blm','#ust'].map(s=>g(s)?.bottom||0));if(ks&&!ac)o.push('.boş '+((ks.top-ust)|0)+'px');return [...new Set(o)]}"""
async def one(b,w,h):
  c=await b.new_context(viewport={'width':w,'height':h},has_touch=w<900,is_mobile=w<900);pg=await c.new_page();pg.on('pageerror',lambda e:print('ERR',w,h,e))
  async def r(route):
    u=route.request.url
    if 'three@' in u:await route.fulfill(path='node_modules/three/build/three.min.js',content_type='text/javascript')
    elif 'fonts.googleapis' in u:await route.fulfill(body=CSS,content_type='text/css')
    elif 'localhost' in u or u[:5] in('data:','blob:'):await route.continue_()
    else:await route.abort()
  await pg.route('**/*',r);await pg.add_init_script('window.__dur=1')
  await pg.goto('http://localhost:8123/index.html');await pg.wait_for_function('window.__a',timeout=90000);await pg.evaluate('document.fonts.ready')
  for n,cmd in S.items():
    if SEC and n not in SEC:continue
    try:await pg.evaluate(cmd)
    except Exception as e:print(w,h,n,'KOMUT',str(e)[:160]);continue
    await pg.evaluate('for(let i=0;i<2;i++)__a.kare(0,0)') if 1 else None
    await pg.wait_for_timeout(80)
    L=await pg.evaluate(CHK);k=[x for x in L if x[0]!='.'];print(f'{w}x{h} {n}',' ; '.join(L)) if k or L else None
    await pg.screenshot(path=f'ek/{w}x{h}_{n}.png',timeout=90000)
  await c.close()
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    s=asyncio.Semaphore(4)
    async def f(v):
      async with s:await one(b,*v)
    await asyncio.gather(*[f(v) for v in VP]);await b.close()
asyncio.run(main())
