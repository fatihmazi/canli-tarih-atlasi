# küre üstü yollarda atlı/yaya denizden geçiyor mu, gemi karadan gidiyor mu
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();g=await b.new_page();g.on('pageerror',lambda e:print('ERR',e))
    await g.goto('http://localhost:8123/index.html')
    print(await g.evaluate('''async()=>{const G=await(await fetch('geo.json')).json(),E=await(await fetch('olaylar.json')).json();const b=(s,T)=>new T(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);const c=document.createElement('canvas');c.width=3600;c.height=1800;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.strokeStyle='#fff';for(const o of[G.land,G.top]){const P=b(o.p,Int16Array),I=b(o.i,Uint32Array);for(let j=0;j<I.length;j+=3){const q=k=>[(P[I[j+k]*2]/180+180)*10,(90-P[I[j+k]*2+1]/180)*10];const A=q(0),B=q(1),D=q(2);if(Math.max(A[0],B[0],D[0])-Math.min(A[0],B[0],D[0])>1800)continue;x.beginPath();x.moveTo(...A);x.lineTo(...B);x.lineTo(...D);x.fill();x.stroke()}}const d=x.getImageData(0,0,3600,1800).data;const kara=(lo,la)=>d[(Math.round((90-la)*10)*3600+Math.round((lo+180)*10))*4]>100;const o=[];const nz=x=>x.replace(/’/g,"'");for(const s of[...SAHNE,...SAHNE_]){if(!s.yolcu)continue;const t=s.durak?s.yuruyen:s.tip;const Y=s.yollar;let n=0,k=0;for(const L of Y)for(let i=1;i<L.length;i++)for(let f=0;f<1;f+=.05){n++;if(!kara(L[i-1][0]+(L[i][0]-L[i-1][0])*f,L[i-1][1]+(L[i][1]-L[i-1][1])*f))k++}o.push((s.olay+' | '+t+' | deniz %'+Math.round(k/n*100)))}return o.join('\\n')}'''))
    await b.close()
asyncio.run(main())
