# ezgi listesinin tam uzunluktaki notaları (SymbTr). Müzik listesinde dinlenir.
import csv,json,re
D='/home/claude/nota/SymbTr/txt/'
src=open('ezgi.py').read();L=re.search(r"L='''(.*?)'''",src,re.S).group(1).split('\n')
ez=json.load(open('site/ezgi.json'));O={}
for l in L:
    f,ad=l.split('|')[:2];i=next(k for k,q in enumerate(ez) if q[0]==ad);n=[]
    for r in csv.DictReader(open(D+f+'.txt',encoding='utf-8-sig'),delimiter='\t'):
        ms=int(r['Ms'] or 0);k=int(r['Koma53'] or 0)
        if ms<=0 or r['Kod']=='51':continue
        if k<=0:
            if n:n.append([None,ms])
        elif n and n[-1][0]==k and ms<70:n[-1][1]+=ms
        else:n.append([k,ms])
    O[i]=[v for x in n for v in((x[0]-305 if x[0] else 99),round(x[1]/10))]
json.dump(O,open('site/ezgi_tam.json','w'),separators=(',',':'))
print(len(O),[round(sum(v[1::2])/100) for v in O.values()])
