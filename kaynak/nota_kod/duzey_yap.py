# ölçüm dosyasından (hepsi.py çıktısı) duzey.json üretir; ölçüm duzey.json yokken yapılmış olmalı
import json,sys
R=json.load(open(sys.argv[1]));D={}
for k,r in R.items():
    d=-17.5-r['lufs'];g=10**(d*1.25/20);y=r['denge'];D[k]=[round(max(.55,min(1.9,g)),2),round(max(-.3,min(.3,y*.06)),2) if abs(y)>1 else 0]
json.dump(D,open('duzey.json','w'));print(len(D))
