# maketlerde karada gidenler suya, gemiler karaya giriyor mu?
import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    g=await b.new_page(viewport=dict(width=400,height=400));g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print('C',m.text[:200]) if 'cenk' in m.text or 'ateş?' in m.text or 'eşleş' in m.text else None)
    await g.add_init_script('window.__dur=1;window.__cizme=1');await g.goto('http://localhost:8123/index.html');await g.wait_for_function('window.__a',timeout=90000)
    print(await g.evaluate('''()=>{const o=[];for(const e of __a.ev){const d=e.s;if(!d||d.yolcu||d.kuru)continue;let s;try{s=new Maket.Sahne(d)}catch(x){o.push(e.ad+' HATA '+x.message);continue}for(const b of s.birim){if(!b.yol||!b.u||b.don||b.kervan||/ucak|balik|kus|mayin|kopru|sandal|kayik|siper|pr$/.test(b.tip))continue;let k=0,n=0,q=null;for(let T=0;T<d.sure;T+=d.sure/24)for(let i=0;i<b.n;i+=Math.ceil(b.n/12)){if(b.u[i].o<T)continue;if(b.gorun&&(T<b.gorun[0]||T>b.gorun[1]))continue;const r=s.yer(b,i,T);if(Math.hypot(r[0],r[1])>d.R-.6)continue;n++;const h=s.y(r[0],r[1]);if(b.gemi?h>.05:h<-.3){k++;q=q||[T.toFixed(1),r[0].toFixed(1),r[1].toFixed(1),h.toFixed(2)]}}if(n&&k/n>.008)o.push(Math.round(e.y)+' '+e.ad+' | '+b.ad+' '+b.tip+' %'+Math.round(k/n*100)+' '+q)}}return o.join('\\n')}'''))
    await b.close()
asyncio.run(main())
