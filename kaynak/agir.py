import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    g=await b.new_page(viewport=dict(width=390,height=780));g.on('pageerror',lambda e:print('ERR',e));await g.add_init_script('window.__dur=1');await g.goto('http://localhost:8123/index.html');await g.wait_for_function('window.__a',timeout=90000)
    for a in('Niğbolu','Malazgirt','Hıttin','Kartal','Zigetvar','Mercidabık','Çanakkale Sav','Körfez'):
      print(a,await g.evaluate("a=>{const e=__a.ev.find(e=>e.ad.replace(/’/g,\"'\").startsWith(a));const t=performance.now();__a.ayarE(e.i,e.s.sure*.55);const n=__a.bilgi().n;return [n.triangles,n.calls,Math.round(performance.now()-t)]}",a))
    await g.evaluate("__a.ayarE(__a.ev.find(e=>e.ad.startsWith('Malazgirt')).i,-1.6)");await g.wait_for_timeout(900);await g.screenshot(path='ek/mf1.png');await g.evaluate("__a.ayarE(__a.ev.find(e=>e.ad.startsWith('Malazgirt')).i,9)");await g.wait_for_timeout(900);await g.screenshot(path='ek/mf2.png');await g.evaluate("__a.ayarE(__a.ev.find(e=>e.ad.startsWith('Zigetvar')).i,26)");await g.wait_for_timeout(900);await g.screenshot(path='ek/mf3.png')
    await b.close()
asyncio.run(main())
