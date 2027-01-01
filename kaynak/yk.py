import asyncio,sys,io
from playwright.async_api import async_playwright
from PIL import Image
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':300,'height':420});pg.on('pageerror',lambda e:print('ERR',e))
    async def r(route):
      u=route.request.url
      if 'three@' in u:await route.fulfill(path='node_modules/three/build/three.min.js',content_type='text/javascript')
      elif 'localhost' in u or u[:5] in('data:','blob:'):await route.continue_()
      else:await route.abort()
    await pg.route('**/*',r);await pg.add_init_script('window.__dur=1');await pg.goto('http://localhost:8123/index.html');await pg.wait_for_function('window.__a')
    await pg.evaluate("""()=>{const c=document.createElement('canvas');c.id='yk';c.style='position:fixed;inset:0;z-index:99;width:300px;height:420px';document.body.append(c);const r=new THREE.WebGLRenderer({canvas:c,antialias:true});r.setSize(300,420,false);const s=new THREE.Scene();s.background=new THREE.Color('#d8c9a6');s.add(new THREE.HemisphereLight('#fff6e4','#8a7a66',1.5));const d=new THREE.DirectionalLight('#fff',2.2);d.position.set(3,5,4);s.add(d);const k=new THREE.PerspectiveCamera(28,300/420,.1,50);k.position.set(.9,1.7,4.9);k.lookAt(0,1.02,0);let m;window.goster=t=>{if(m)s.remove(m);m=Maket.kume('kisi:'+t,1);m.castShadow=false;m.setMatrixAt(0,new THREE.Matrix4());m.geometry.attributes.anim.array[0]=1.3;m.geometry.attributes.anim.array[1]=.5;m.geometry.attributes.anim.needsUpdate=true;s.add(m);r.render(s,k)}}""")
    K=sys.argv[1].split(',');o=Image.new('RGB',(300*8,420*((len(K)+7)//8)))
    for i,k in enumerate(K):
      await pg.evaluate(f"goster('{k}')");o.paste(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'),(i%8*300,i//8*420))
    o.save('yk.jpg');await b.close()
asyncio.run(main())
