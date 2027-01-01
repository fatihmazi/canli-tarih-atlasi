import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    for gl in (1,0):
      b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] if gl else ['--disable-gpu','--disable-software-rasterizer','--disable-3d-apis'])
      pg=await b.new_page(viewport={'width':1040,'height':992});pg.on('console',lambda m:print('  C',m.type,m.text[:200]) if m.type=='error' else None);pg.on('pageerror',lambda e:print('  ERR',str(e)[:200]))
      async def r(route):
        u=route.request.url
        if 'three@' in u:await route.fulfill(path='/home/claude/w/node_modules/three/build/three.min.js',content_type='text/javascript')
        elif 'localhost' in u or u[:5] in('data:','blob:'):await route.continue_()
        else:await route.abort()
      await pg.route('**/*',r);await pg.goto('http://localhost:8123/');await pg.wait_for_timeout(12000)
      print('webgl',gl,await pg.evaluate("[document.getElementById('yuk')?.textContent,document.getElementById('yuk')?.hidden,document.getElementById('ses').textContent]"));await pg.screenshot(path=f'c{gl}.png');await b.close()
asyncio.run(main())
