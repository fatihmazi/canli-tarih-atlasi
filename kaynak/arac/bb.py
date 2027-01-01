import asyncio,sys
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=await b.new_page();g.on('pageerror',lambda e:print('ERR',e));await g.add_init_script('window.__dur=1');await g.goto('http://localhost:8123/index.html');await g.wait_for_function('window.__a')
    print(await g.evaluate("""L=>L.map(t=>{try{const q=Maket.kume(t,1).geometry;q.computeBoundingBox();const b=q.boundingBox,f=v=>['x','y','z'].map(k=>v[k].toFixed(1)).join(',');return t+' ['+f(b.min)+' .. '+f(b.max)+'] '+q.attributes.position.count}catch(e){return t+' YOK '+e}}).join('\\n')""",sys.argv[1].split()));await b.close()
asyncio.run(m())
