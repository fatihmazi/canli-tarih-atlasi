import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for vp in((1280,760),(390,780)):
      g=await b.new_page(viewport=dict(width=vp[0],height=vp[1]));H=[]
      g.on('pageerror',lambda e:H.append(str(e)));g.on('console',lambda m:H.append(m.text) if m.type in('error','warning') and 'GL' not in m.text else None);g.on('requestfailed',lambda r:H.append('FAIL '+r.url))
      await g.goto('http://localhost:8123/index.html');await g.wait_for_function('window.__a',timeout=90000);await g.wait_for_timeout(500)
      n=vp[0]
      await g.screenshot(path=f'ek/y_giris{n}.png');print('giriş',await g.evaluate("!document.getElementById('giris').hidden"))
      await g.click('#ggez')
      for q in['ataturk','canakkale','Mohac','Istanbul','hz isa','MÖ 1274','İstanbul fethi','kurtuluş savaşı','göbekli','delhi','asdfgh','kanuni','imaret']:
        print(q,await g.evaluate("q=>{const L=__a.bul(q);return L.length+' '+L.slice(0,3).map(e=>e.ad).join(' | ')}",q))
      await g.evaluate("document.getElementById('ac').click()");await g.wait_for_timeout(200);await g.screenshot(path=f'ek/y_liste{n}.png');
      await g.mouse.click(*((30,300) if n>760 else (200,40)));await g.go_back();await g.wait_for_timeout(300);print('liste kapandı',await g.evaluate("document.getElementById('liste').hidden"),g.url)
      await g.evaluate("__a.git(300)");await g.wait_for_timeout(900);print(g.url);await g.screenshot(path=f'ek/y_kart{n}.png')
      u=g.url;await g.goto('about:blank');await g.goto(u);await g.wait_for_function('window.__a',timeout=90000);print('bağlantı',await g.evaluate("[__a.bilgi().su2,document.getElementById('giris').hidden]"))
      await g.evaluate("document.getElementById('dac').click()");await g.wait_for_timeout(300);await g.evaluate("document.getElementById('derin').scrollTop=9e9");await g.screenshot(path=f'ek/y_derin{n}.png');await g.keyboard.press('Escape')
      await g.evaluate("document.getElementById('oynat').click();__a.sorGoster(__a.ev[300])");await g.wait_for_timeout(50);print('sor',await g.evaluate("document.getElementById('sor').hidden"));await g.screenshot(path=f'ek/y_sor{n}.png')
      await g.evaluate("window.R=Math.random;__a.DR.ac()");await g.wait_for_timeout(300);await g.screenshot(path=f'ek/y_ders{n}.png')
      r=await g.evaluate("""()=>{const D=__a.DR,T=D.test,o={};const U=D.U;o.yer=U.map(u=>u.ol.length>5&&T.yerSor(u)?1:0).join('');o.sira=U.map(u=>u.ol.length>5&&T.sirala(u)?1:0).join('');o.k=T.karma(U).length;o.g=T.gunluk(U).length;o.b=T.beceri(U).length;const u=U.find(u=>u.id=='u8');window.Q=[T.yerSor(u),T.yilSor(u),T.sirala(u),...U.flatMap(u=>u.s.filter(s=>s[6]&&s[6].t).slice(0,1).map(s=>({u,id:'x',q:s[0],d:s[1],sec:s.slice(1,5),a:s[5],...s[6]}))).slice(0,1)];return JSON.stringify(o)}""");print(r)
      for i in range(4):
        await g.evaluate("i=>__a.DR.test.sinav('Deneme',[Q[i]],()=>{})",i);await g.wait_for_timeout(250);await g.screenshot(path=f'ek/y_s{i}_{n}.png')
      await g.keyboard.press('Escape');print('ders kapandı',await g.evaluate("document.getElementById('ders').hidden"));await g.evaluate("__a.DR.ac()");print('sınav sürüyor',await g.evaluate("document.querySelector('#dsb').textContent"))
      print('HATA',H);await g.close()
    await b.close()
asyncio.run(main())
