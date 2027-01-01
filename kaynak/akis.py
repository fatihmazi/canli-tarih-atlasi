import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':700,'height':560});pg.on('pageerror',lambda e:print('ERR',e))
    async def r(route):
      u=route.request.url
      if 'three@' in u:await route.fulfill(path='node_modules/three/build/three.min.js',content_type='text/javascript')
      elif 'localhost' in u or u[:5] in('data:','blob:'):await route.continue_()
      else:await route.abort()
    await pg.route('**/*',r);await pg.add_init_script('window.__dur=1;window.__cizme=1')
    await pg.goto('http://localhost:8123/index.html');await pg.wait_for_function('window.__a')
    print(await pg.evaluate('''()=>{const o=[];document.getElementById('bas').click();document.getElementById('oynat').click();let z=0,ps='';for(let i=0;i<14000;i++){z+=100;__a.kare(z,.1);const b=__a.bilgi();if(b.sahne!=ps){o.push([(i/10)+'sn',b.t.toFixed(2),b.sahne]);ps=b.sahne}if(b.t>=1925){o.push(['son',i/10]);break}}
      document.getElementById('bas').click();document.querySelector('[data-h="10"]').click();document.getElementById('oynat').click();for(let i=0;i<14000;i++){z+=100;__a.kare(z,.1);if(__a.bilgi().t>=1925){o.push(['10x',i/10]);break}}return JSON.stringify(o)}'''))
    await b.close()
asyncio.run(main())
