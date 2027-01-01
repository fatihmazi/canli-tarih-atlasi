
import asyncio,sys,math
from playwright.async_api import async_playwright
from PIL import Image
import io
W0,H0=(int(x) for x in (sys.argv[5] if len(sys.argv)>5 else '560x470').split('x'))
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':W0,'height':H0});pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:print(m.text[:200]) if 'maket' in m.text else None)
    async def r(route):
      u=route.request.url
      if 'three@' in u:await route.fulfill(path='node_modules/three/build/three.min.js',content_type='text/javascript')
      elif 'localhost' in u or u[:5] in('data:','blob:'):await route.continue_()
      else:await route.abort()
    await pg.route('**/*',r);await pg.add_init_script('window.__dur=1')
    await pg.goto('http://localhost:8123/index.html');await pg.wait_for_function('window.__a')
    L=await pg.evaluate("__a.ev.filter(e=>e.s&&e.s.maketler).flatMap(e=>e.s.maketler.map(m=>[e.i,m.a,m.b]))");print(len(L))
    F=[float(x) for x in sys.argv[2].split(',')];I=[]
    N=await pg.evaluate("__a.ev.filter(e=>e.s&&e.s.maketler).flatMap(e=>e.s.maketler.map(m=>e.y+' '+e.ad))")
    if ':' in sys.argv[1]:a,c=map(int,sys.argv[1].split(':'))
    else:
      q=sys.argv[1].split(',');L=[l for l,n in zip(L,N) if any(x in n for x in q)];a,c=0,999
    for i,x,y in L[a:c]:
      for f in F:
        await pg.evaluate(f'__a.ayarE({i},{x+(y-x)*f})');await pg.wait_for_timeout(50)
        I.append(Image.open(io.BytesIO(await pg.screenshot(timeout=90000))).convert('RGB'))
    k=int(sys.argv[4]) if len(sys.argv)>4 else 6
    o=Image.new('RGB',(W0*k,(H0-80)*math.ceil(len(I)/k)))
    for n,m in enumerate(I):o.paste(m.crop((0,0,W0,H0-80)),(n%k*W0,n//k*(H0-80)))
    o.resize((o.width*2//3,o.height*2//3)).save(sys.argv[3]);await b.close()
asyncio.run(main())
