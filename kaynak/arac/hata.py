import asyncio,sys
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page(viewport=dict(width=900,height=500));g.set_default_timeout(60000)
    g.on('pageerror',lambda e:print('ERR',str(e)[:400]));g.on('console',lambda m:print('C',m.text[:200]) if m.type=='error' else None);g.on('requestfailed',lambda r:print('F',r.url[:120]))
    await g.goto(f'http://localhost:{sys.argv[1]}/index.html{sys.argv[2] if len(sys.argv)>2 else ""}');await g.wait_for_timeout(25000);print(await g.evaluate("[typeof __a,document.body.innerText.slice(0,120)]"));await b.close()
asyncio.run(m())
