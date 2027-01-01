import asyncio,sys,io
from playwright.async_api import async_playwright
from PIL import Image
AD=sys.argv[1].split(',')
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    g=await b.new_page(viewport=dict(width=640,height=520));g.on('pageerror',lambda e:print('ERR',e))
    await g.add_init_script('window.__dur=1');await g.goto('http://localhost:8123/index.html');await g.wait_for_function('window.__a',timeout=90000);await g.wait_for_timeout(600)
    I=[]
    for a in AD:
      i=await g.evaluate("a=>__a.ev.find(e=>e.ad.replace(/’/g,\"'\").startsWith(a)).i",a)
      for f in(.35,.6,.95):
        t=await g.evaluate(f"(()=>{{const a=performance.now();__a.ayarE({i},__a.ev[{i}].s.sure*{f});return performance.now()-a}})()");await g.wait_for_timeout(50);I.append(Image.open(io.BytesIO(await g.screenshot())).convert('RGB').crop((0,0,640,402)))
      print(a,round(t))
    o=Image.new('RGB',(640*3,402*len(AD)))
    for n,m in enumerate(I):o.paste(m,(n%3*640,n//3*402))
    o.save(sys.argv[2],quality=85);await b.close()
asyncio.run(main())
