import json
e=json.load(open('site/olaylar.json'));n=open('ns.txt').read().strip().split('\n');s=json.load(open('/tmp/sira.json'));assert len(e)==len(n)
B=[l.split('|') for l in n];assert all(len(b)==2 for b in B)
c=0
for l in open('derin.txt'):
    a,b=l.strip().split('|');m=[i for i,x in enumerate(e) if x[1].startswith(a)];assert len(m)==1,(a,m);B[m[0]].append(b);c+=1
json.dump(B,open('site/bilgi.json','w'),ensure_ascii=False,separators=(',',':'));print(len(B),c)
