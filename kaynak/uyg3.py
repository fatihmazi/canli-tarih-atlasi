import re
src=open('uyg2.py').read().split("her('Baltayı")[0]
exec(src)
dg('Dayton’da gelen barış',"'14 Aralık 1995'","'21 Kasım – 14 Aralık 1995'")
for f in ('site/cumhur3.js',): print(re.findall(r".{60}Los Angeles.{30}",T[f]))
her('27 Ocak 1973, Los Angeles','27 Ocak 1973, Santa Barbara')
dg('Kırk sekiz tasarım','Kırk sekiz tasarım','Kırk dokuz tasarım')
dg('Tarih sahnede',"'1970’ler'","'1959–1980'")
dg('Savur’da sekiz kardeş','1946–1963','1946–1969')
dg('Beş milyar kişi','Beş milyar kişi','Altı milyar kişi')
dg('Yola düşenler',"'2022'","'2022–2023'")
for f in T:
    for m in re.finditer('On gün sonra',T[f]): print(f,T[f][max(0,m.start()-90):m.start()+70])
    if 'site' in f:
        for m in re.finditer('1480’ler',T[f]): print(f,T[f][max(0,m.start()-60):m.start()+30])
for f in T:open(f,'w').write(T[f])
