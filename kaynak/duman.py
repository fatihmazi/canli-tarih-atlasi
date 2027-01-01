import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
    pg=await b.new_page(viewport={'width':500,'height':400});pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:print('C',m.text[:300]) if m.type in('warning','error') and not any(k in m.text for k in('GPU','three.min','ReadPixels','ERR_FAILED','toNonIndexed')) else None)
    async def r(route):
      u=route.request.url
      if 'three@' in u:await route.fulfill(path='node_modules/three/build/three.min.js',content_type='text/javascript')
      elif 'localhost' in u or u[:5] in('data:','blob:'):await route.continue_()
      else:await route.abort()
    await pg.route('**/*',r);await pg.add_init_script('window.__dur=1;window.__cizme=1')
    pg.set_default_timeout(560000);await pg.goto('http://localhost:8123/index.html');await pg.wait_for_function('window.__a')
    print(await pg.evaluate('''()=>{const h=[];let n=0;Ses.kur();for(const k in Ses._T)try{Ses._T[k](Ses._A().currentTime+.1,1)}catch(e){h.push('ses '+k+' '+e.message)}for(const m of ['mehter','hucum','huzun',''])try{Ses.muzik(m)}catch(e){h.push(m+e.message)}
      for(const e of __a.ev){if(!e.s){if(e.y<(window.__son||2100))h.push("sahnesiz: "+e.y+" "+e.ad);continue}if(e.y<(-99999))continue;n++;try{for(const f of [.05,.3,.6,.95])__a.ayarE(e.i,e.s.sure*f)}catch(x){h.push(e.ad+' -> '+x.message+(x.stack||'').split('\\n')[1])}}return n+' sahne\\n'+h.join('\\n')}'''))
    await b.close()
asyncio.run(main())
