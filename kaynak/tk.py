import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':390,'height':700});pg.on('pageerror',lambda e:print('ERR',e))
    async def r(route):
      u=route.request.url
      if 'three@' in u:await route.fulfill(path='node_modules/three/build/three.min.js',content_type='text/javascript')
      elif 'localhost' in u or u[:5] in('data:','blob:'):await route.continue_()
      else:await route.abort()
    await pg.route('**/*',r);await pg.add_init_script("try{localStorage.setItem('atlas-giris','1')}catch(e){}")
    await pg.goto('http://localhost:8123/index.html');await pg.wait_for_function('window.__a',timeout=60000)
    await pg.evaluate("[...document.querySelectorAll('button')].find(b=>/Ders/.test(b.textContent)).click()")
    await pg.evaluate("[...document.querySelectorAll('#ders button')].find(b=>/Peygamberlerin hayatı/.test(b.textContent)).click()")
    print(await pg.evaluate("[...document.querySelectorAll('#ders .un button')].length+' '+document.querySelector('#ders .un button').innerText"))
    await pg.evaluate("[...document.querySelectorAll('#ders .un button')][13].click()")
    t=await pg.evaluate("(()=>{const a=performance.now();[...document.querySelectorAll('#ders button')].find(b=>/Hayatını/.test(b.textContent)).click();return performance.now()-a})()");print('açılış ms',t)
    for i in range(4):
      await pg.wait_for_timeout(3000);print(await pg.evaluate("document.getElementById('at').textContent+' | '+__a.bilgi().T"));await pg.click('#bos')
    await pg.wait_for_timeout(2500);await pg.click('#bog');await pg.wait_for_timeout(2500);print(await pg.evaluate("document.getElementById('at').textContent"))
    await pg.click('#cik');await pg.wait_for_timeout(2500);print(await pg.evaluate("document.getElementById('blm').hidden"))
    await b.close()
asyncio.run(main())
