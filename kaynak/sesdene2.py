import asyncio,json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page();pg.on('pageerror',lambda e:print('ERR',e));await pg.goto('about:blank')
    src=open('site/ses.js').read();ez=open('site/ezgi.json').read();ol=open('site/olaylar.json').read()
    r=await pg.evaluate('''async([src,ez,ol])=>{const O=OfflineAudioContext;const OL=JSON.parse(ol).map((o,i)=>({i,y:Math.floor(o[0]),ad:o[1],k:o[2],d:o[3],yer:o[4],lat:o[5],lon:o[6],s:{muzik:1}}));const out=[];const say={},us={};
     window.AudioContext=function(){const c=new O(1,44100*5,44100);c.resume=()=>{};window.C=c;return c};
     const ilk=new Map();{const S=(0,eval)(src.replace('const Ses=','window.Ses=')+';window.Ses');S.ezgiler(JSON.parse(ez));for(const e of OL){const q=S.kunye(e);const k=q.ad||'üretilen: '+q.calgi.join('+');say[k]=(say[k]||0)+1;if(!ilk.has(k))ilk.set(k,e)}}
     for(const[k,e]of [...ilk].slice(0,90).filter((x,i)=>i%9==0))for(const m of ['hucum']){const S=(0,eval)(src.replace('const Ses=','window.Ses=')+';window.Ses');S.ezgiler(JSON.parse(ez));S.kur();S.muzik(m,e);S.gerilim(1);for(const t in S._T)S._T[t](2+Math.random()*2,1);const d=(await C.startRendering()).getChannelData(0);S.muzik('');let pk=0,q=0,n=0;for(const x of d){if(x!==x)n++;pk=Math.max(pk,Math.abs(x));q+=x*x}
      // alçak bant oranı (<150 Hz) : basit alçak geçiren
      let y=0,y2=0,lo=0;for(const x of d){y+=(x-y)*.02;y2+=(y-y2)*.02;lo+=y2*y2}
      out.push([k,say[k],e.ad.slice(0,24),+pk.toFixed(2),+Math.sqrt(q/d.length).toFixed(3),+(lo/q).toFixed(2),n])}
     return out}''',[src,ez,ol])
    for x in r:print(*x,sep=' | ')
    await b.close()
asyncio.run(main())
