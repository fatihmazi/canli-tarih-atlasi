import json,re
L=json.load(open('ezgi_taban.json'));V={c:v for c,v in zip('9abcdefghjklmn',[55,57,59,60,62,64,65,67,69,71,72,74,76,77])}
for l in open('ezgi_ek.txt'):
    if not l.strip():continue
    b,stil,nt=l.rstrip('\n').split('@');ad,kim,y0,y1,re_=b.split('|',4)
    if nt.startswith('VOL:'):
        o=[]
        for t in re.split('-+',nt[4:]):
            if t in('1',''):continue
            if t in'35':o+=[99,45];continue
            n=[V[c] for c in t];d=round((52 if len(n)==1 else 74)/len(n))
            for x in n:o+=[round(x*53/12),d]
    else:o=[int(x) for q in nt.split(';') for x in q.split(',')]
    assert len(o)%2==0
    L.append([ad,kim,int(y0),int(y1),'*',re_,stil,o,'',0])
json.dump(L,open('site/ezgi.json','w'),ensure_ascii=False,separators=(',',':'));print(len(L))
