import fcntl,time,os
def _kilit():
    while True:
        for i in(1,2,3):
            f=open(f'/tmp/kilit{i}','w')
            try:fcntl.flock(f,fcntl.LOCK_EX|fcntl.LOCK_NB);return f
            except OSError:f.close()
        time.sleep(1)
_K=_kilit()
# tüm filmleri tek seferde: her bölümün %70'i
import asyncio,sys,io
from playwright.async_api import async_playwright
from PIL import Image
W,H=560,380;AD=sys.argv[1].split('|');OUT=sys.argv[2];F=float(sys.argv[3]) if len(sys.argv)>3 else .7
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=await b.new_page(viewport=dict(width=W,height=H));g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print('C',m.text[:300]) if m.type in('warning','error') and not any(k in m.text for k in('GL','GPU','three','ERR_')) else None)
    g.set_default_timeout(300000);await g.add_init_script('window.__dur=1');await g.goto('http://localhost:8123/index.html');await g.wait_for_function('window.__a');R=[]
    for a in AD:
      try:
        q=await g.evaluate("a=>{const[A,Y]=a.split('@');const e=__a.ev.find(e=>e.ad.replace(/’/g,\"'\").startsWith(A)&&(!Y||e.y==+Y));return[e.i,e.s.sure,e.s.yazi.map(y=>y[0]),e.s.par?[e.s.par.t0,e.s.par.kap]:0]}",a);t=q[2]+[q[1]];print(a,q[1],q[3]);I=[]
        for x,y in zip(t,t[1:]):
          await g.evaluate(f"__a.ayarE({q[0]},{x+(y-x)*F})");await g.wait_for_timeout(50);I.append(Image.open(io.BytesIO(await g.screenshot(timeout=120000))).convert('RGB').crop((0,0,W,H-50)))
        R.append(I)
      except Exception as e:print('HATA',a,str(e)[:600])
    k=max(map(len,R));o=Image.new('RGB',(k*W,len(R)*(H-50)));[o.paste(m,(i*W,j*(H-50))) for j,I in enumerate(R) for i,m in enumerate(I)];o.save(OUT,quality=85);await b.close()
asyncio.run(main())
