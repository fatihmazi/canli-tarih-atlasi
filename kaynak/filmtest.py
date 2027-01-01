import asyncio,sys,io
from playwright.async_api import async_playwright
from PIL import Image
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    o=Image.new('RGB',(1920,1080+10));k=0
    for vp,pts in(((1280,720),[('Malazgirt',-1.8),('Malazgirt',9),('Hıttin',20),('Mercidabık',17),('Zigetvar',26),('Malazgirt',52)]),):
      g=await b.new_page(viewport=dict(width=vp[0],height=vp[1]));g.on('pageerror',lambda e:print('ERR',e));await g.add_init_script('window.__dur=1');await g.goto('http://localhost:8123/index.html');await g.wait_for_function('window.__a',timeout=90000);await g.wait_for_timeout(400)
      for a,t in pts:
        await g.evaluate("([a,t])=>{const e=__a.ev.find(e=>e.ad.startsWith(a));__a.ayarE(e.i,t)}",[a,t]);await g.wait_for_timeout(1300)
        o.paste(Image.open(io.BytesIO(await g.screenshot(timeout=120000))).convert('RGB').resize((640,360)),(k%3*640,k//3*362));k+=1
    o.crop((0,0,1920,724)).save('ek/film.jpg',quality=88);await b.close()
asyncio.run(main())
