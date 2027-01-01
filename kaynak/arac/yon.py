import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page(viewport=dict(width=300,height=200));g.set_default_timeout(500000);await g.add_init_script('window.__dur=1');await g.goto('http://localhost:8123/index.html');await g.wait_for_function('window.__a')
    r=await g.evaluate("""()=>{const H=/^(deve|devez|devew|okuz|koyun|koc|inek|at|atl|sipahi|suvari|akinci|geyik|ceylan|kecih|esek|fil|filw|kurt|kopek|kagni|araba|semiz|zayif|buzag|arslan|aslan|zurafa|koylu|kisi|yeniceri|atgez|quadriga|kagnik)/,O=[];const bak=(ad,d)=>{for(const u of d.birlik||[]){const t=u.tip,y=u.yol;if(!t||!y||!H.test(t))continue;for(let i=1;i<y.length;i++){const a=y[i-1],c=y[i],dx=c[1]-a[1],dz=c[2]-a[2],L=Math.hypot(dx,dz);if(L<2.5)continue;const yon=Math.atan2(dx,dz)*57.3,f=((a[3]-yon)%360+540)%360-180,f2=((c[3]-yon)%360+540)%360-180;if(Math.abs(f)>50&&Math.abs(f2)>50&&Math.abs(Math.abs(f)-180)>50)O.push(ad+'|'+t+'|'+a.slice(0,4).map(x=>Math.round(x*10)/10)+'>'+c.slice(0,4).map(x=>Math.round(x*10)/10))}}};
    for(const e of __a.ev){if(!e.s)continue;bak(e.ad,e.s);(e.s.perdeler||[]).forEach(p=>bak(e.ad,p.d||p))}return O.length+'\\n'+O.slice(0,150).join('\\n')+'\\nÖRNEK '+JSON.stringify(Object.keys((__a.ev.find(e=>e.s&&e.s.birlik&&e.s.birlik.length).s.birlik[0])))}""")
    print(r);await b.close()
asyncio.run(m())
