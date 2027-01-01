# python3 savtest.py "ad1,ad2" cikti.jpg [WxH] [kareler]  : her bölümün ortasından bir kare
import asyncio,sys,io,math
from playwright.async_api import async_playwright
from PIL import Image
W,H=map(int,(sys.argv[3] if len(sys.argv)>3 else '560x400').split('x'));AD=sys.argv[1].split(',')
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=await b.new_page(viewport=dict(width=W,height=H));g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print('C',m.text[:200]) if 'three.min' not in m.text and m.type in('warning','error') and 'GL' not in m.text else None)
    await g.add_init_script('window.__dur=1');await g.goto('http://localhost:8123/index.html');await g.wait_for_function('window.__a',timeout=90000)
    R=[]
    for a in AD:
      q=await g.evaluate("a=>{const n=x=>x.replace(/’/g,\"'\");const e=__a.ev.find(e=>n(e.ad).startsWith(a)&&e.s&&e.s.cenk)||__a.ev.find(e=>n(e.ad).startsWith(a));return [e.i,e.s.yazi.map((y,i,L)=>[y[0],(L[i+1]||[e.s.sure])[0]])]}",a)
      I=[]
      for x,y in q[1]:
        await g.evaluate(f"__a.ayarE({q[0]},{x+(y-x)*.68})");await g.wait_for_timeout(60);I.append(Image.open(io.BytesIO(await g.screenshot(timeout=120000))).convert('RGB').crop((0,0,W,H-118)))
      R.append(I)
    k=max(map(len,R));o=Image.new('RGB',(W*k,(H-118)*len(R)))
    for j,I in enumerate(R):
      for i,m in enumerate(I):o.paste(m,(i*W,j*(H-118)))
    o.save(sys.argv[2],quality=86);print(o.size);await b.close()
asyncio.run(main())
