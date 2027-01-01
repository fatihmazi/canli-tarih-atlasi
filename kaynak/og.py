import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    g=await b.new_page(viewport=dict(width=1200,height=630));await g.add_init_script('window.__dur=1');await g.goto('http://localhost:8123/index.html');await g.wait_for_function('window.__a',timeout=90000);await g.wait_for_timeout(500)
    await g.add_style_tag(content="#bar,#alt,#head,#cik,#tamf,#aab,#muz,#blm,#tag,#labs,#not{display:none!important}#app{inset:0!important}#ogb{position:fixed;left:0;right:0;bottom:0;padding:150px 50px 38px;background:linear-gradient(transparent,#1c110bee);color:#f6eedd;z-index:99;font:500 30px 'Alegreya Sans'}#ogb b{display:block;font:800 78px/1 Alegreya;margin-bottom:8px;color:#fff}")
    for i,(a,f) in enumerate((('Mohaç Sav',16.5),('İstanbul\'un fethi',20),('Mimar Sinan\'ın hayatı',150))):
      await g.evaluate("a=>{const e=__a.ev.find(e=>e.ad.startsWith(a[0]));__a.ayarE(e.i,a[1]);if(!document.getElementById('ogb')){const d=document.createElement('div');d.id='ogb';d.innerHTML='<b>Canlı Tarih Atlası</b>1000’den fazla olay, 3B maket sahneler, ders notları ve sınav soruları';document.body.append(d)}}",[a,f]);await g.wait_for_timeout(900);await g.screenshot(path=f'ek/og{i}.jpg',type='jpeg',quality=86)
    await b.close()
asyncio.run(main())
