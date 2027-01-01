import sys,asyncio
from playwright.async_api import async_playwright
cmds=sys.argv[3:];w,h=map(int,sys.argv[1].split('x'))
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':w,'height':h})
    pg.on('console',lambda m:print('C',m.type,m.text[:600]) if m.type in('error','warning') and 'ReadPixels' not in m.text and 'GPU stall' not in m.text and 'three.min.js' not in m.text else None);pg.on('pageerror',lambda e:print('ERR',e))
    async def r(route):
      u=route.request.url
      if 'three@' in u:await route.fulfill(path='node_modules/three/build/three.min.js',content_type='text/javascript')
      elif 'localhost' in u or u.startswith('data:') or u.startswith('blob:'):await route.continue_()
      else:await route.abort()
    await pg.route('**/*',r);await pg.add_init_script('window.__dur=1')
    await pg.goto('http://localhost:8123/index.html');await pg.wait_for_function('window.__a',timeout=60000)
    for i,c in enumerate(cmds):
      await pg.evaluate(c);await pg.wait_for_timeout(60);await pg.screenshot(path=f'{sys.argv[2]}{i}.png',timeout=90000)
    print(await pg.evaluate('JSON.stringify(__a.bilgi())'));await b.close()
asyncio.run(main())
