import fcntl,time,os
def _kilit():
    while True:
        for i in(1,2,3):
            f=open(f'/tmp/kilit{i}','w')
            try:fcntl.flock(f,fcntl.LOCK_EX|fcntl.LOCK_NB);return f
            except OSError:f.close()
        time.sleep(1)
_K=_kilit()
# perdeli film denetimi: ad, çıktı, [oran] ; 6 sütun
import asyncio,sys,io
from playwright.async_api import async_playwright
from PIL import Image
W,H=640,400;AD=sys.argv[1].split('|');OUT=sys.argv[2];F=float(sys.argv[3]) if len(sys.argv)>3 else .6;K=6
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=await b.new_page(viewport=dict(width=W,height=H));g.on('pageerror',lambda e:print('ERR',str(e)[:400]));g.on('console',lambda m:print('C',m.text[:300]) if m.type in('warning','error') and not any(k in m.text for k in('GL','GPU','three','ERR_','404')) else None)
    await g.add_init_script('window.__dur=1');await g.goto('http://localhost:8123/index.html');await g.wait_for_function('window.__a')
    await g.evaluate("()=>{Object.setPrototypeOf(Maket.model,new Proxy({},{get:(t,k)=>typeof k=='string'&&/^[a-z]/i.test(k)&&k!='then'&&k!='toString'&&k!='valueOf'&&k!='constructor'&&k!='hasOwnProperty'?()=>{console.warn('MODEL YOK '+k);return Maket.model.tas()}:undefined}))}")
    await g.add_style_tag(content='#muz,#cubuk,#head{visibility:hidden!important}#alt{font-size:60%!important}')
    for n,a in enumerate(AD):
      try:
        q=await g.evaluate("a=>{const e=__a.ev.find(e=>e.ad.replace(/’/g,\"'\").startsWith(a));return[e.i,e.s.asil||e.s.sure,e.s.yazi.map(y=>y[0]).filter(t=>t<(e.s.asil||e.s.sure)),!!e.s.perdeler]}",a);t=q[2]+[q[1]];print(a,round(q[1]),len(q[2]),q[3],flush=True);I=[]
        for x,y in zip(t,t[1:]):
          await g.evaluate(f"__a.ayarE({q[0]},{x+(y-x)*F})");await g.wait_for_timeout(30);I.append(Image.open(io.BytesIO(await g.screenshot(timeout=120000,type='jpeg',quality=85))).convert('RGB').crop((0,0,W,H-46)))
        h=H-46;o=Image.new('RGB',(K*W,-(-len(I)//K)*h));[o.paste(m,(i%K*W,i//K*h)) for i,m in enumerate(I)];o.thumbnail((2400,2400));o.save(OUT.replace('.jpg',f'{n}.jpg'),quality=85)
      except Exception as e:print('HATA',a,str(e)[:600])
    await b.close()
asyncio.run(main())
