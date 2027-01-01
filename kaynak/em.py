import sys
from PIL import Image
# em.py çıktı yükseklik  vp:durum ...
H=int(sys.argv[2]);I=[]
for a in sys.argv[3:]:
  v,s=a.split(':')
  for d in s.split(','):
    m=Image.open(f'ek/{v}_{d}.png').convert('RGB');I.append(m.resize((round(m.width*H/m.height),H)))
W=2240;x=y=0;P=[]
for m in I:
  if x+m.width>W:x=0;y+=H+8
  P.append((m,x,y));x+=m.width+8
o=Image.new('RGB',(W,y+H),'#f0f')
for m,x,y in P:o.paste(m,(x,y))
o.save(sys.argv[1])
