# Valse Davet, Sultan Abdülaziz. Nota: A. Artaç, İnönü Üni. Uluslararası Sosyal Bilimler Dergisi 7(2), 2018, s. 56-58. Çıktı: vals.json
import json
AD={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def m(n):
    a=AD[n[0]];i=1
    while n[i] in '#b':a+=1 if n[i]=='#' else -1;i+=1
    return a+12*(int(n[i:])+1)
K=lambda n:round((m(n)-69)*53/12,2)
Q=40 # dörtlük, yüzde bir saniye
def ses(s,q=Q):
    L=[]
    for w in s.split():
        n,d=w.split(':');d=eval(d)*q
        if '~' in n:g,n=n.split('~');L+=[K(g),6,K(n),d-6]
        else:L+=[99 if n=='-' else K(n),d]
    return L
A=['D5~F5:1 A4~D5:1 F5~A5:1']*2+['F5:1/3 G5:1/3 F5:1/3 E5:1 D5:1','C#5:.5 D5:.5 E5:2','C#5:.5 E5:.5 A#4:.5 C#5:.5 G4:.5 Bb4:.5','E4:.5 G4:.5 C#4:.5 E4:.5 A3:1','G3:1/3 A3:1/3 G3:1/3 F#3:1 E3:1','F#3:1 D4:1 -:1']
B=['F5~A5:1 F5:2','-:1 E5:.5 F5:.5 G5:.5 A5:.5','Bb5:1 A5:1 G5:1','A5:3','F5~A5:1 E5:2','-:1 C#5:.5 D5:.5 E5:.5 F5:.5','G5:1 F5:1 E5:1','F5:1 D5:1 -:1']
C0=['F#5:.5 D5:.5 D5:.5 A4:.5 A4:.5 F#4:.5']*2+['F#4:.5 A4:.5 A4:.5 D5:.5 F#5:.5 A5:.5','F#5~A5:1 E5:2','A5:1 G5:1 F#5:1','F#5:1 E5:1 D5:1','C#5:1 D5:1 E5:1']
C1,C2=C0+['E5:.5 D5:.5 C#5:2'],C0+['E5:.5 D5:.5 C#5:1 -:1']
R=['G4:1 A4:1 G4:1','E4:3','G4:1 A4:1 G4:1','E4:3','D5:.5 C#5:.5 B4:.5 G4:.5 A4:.5 G4:.5','F#4:.25 E4:.25 F#4:.5 F#4:.5 D4:1.5']
bA=['D3 A3+D4 F3+A3']*2+['D3 D4+F4 D4+F4','A2 A3+C#4 A3','A2 E3+A3+C#4 E3+A3+C#4','A2 C#3+E3+A3 C#3+E3','A2 B2 C#3','D3 D2 -']
bB=['D3 A3+D4+F4 D4+F4','D3 Bb3/A3 G3/F3','D3 A3+D4+F4 D4+F4','D3 A3+D4+F4 -','A2 A3+C#4+E4 A3+C#4+E4','A2 G3/F3 E3/D3','A3 D4+F4 C#4+E4','D3 F3+A3+D4 -']
p='A3/G#3 A3/G#3 A3/G#3'
bC=['D3 F#3+A3+D4 F#3+A3+D4']*3+['A2 C#3+E3+A3 C#3+E3+A3',p,p,p]
bC1,bC2=bC+['A3/G#3 A3/G3 F#3/E3'],bC+[p]
a='A2+A3/A2+A3';bR=[f'{a} {a} {a}',f'{a} A2+A3/Bb2+Bb3 {a}',f'{a} {a} {a}',f'{a} A2+A3/Bb2+Bb3 {a}','D3/F#3 G3/A3 A2/A3','D2+A2+D3/D2+A2+D3 D2+A2+D3/D2+A2+D3 D2+A2+D3']
N=[];E=[];t=0
for mel,bas in [(A,bA),(A,bA),(B,bB),(B,bB),(A,bA),(C1,bC1),(C2,bC2),(R,bR),(R,bR),(A,bA),(B,bB),(B,bB),(A,bA)]:
    for x,y in zip(mel,bas):
        n=ses(x);s=sum(n[1::2]);assert abs(s-120)<.01,(x,s);N+=[round(v,2) for v in n]
        for i,v in enumerate(y.split()):
            if v=='-':continue
            h=v.split('/')
            for j,c in enumerate(h):E.append([round(t+i*Q+j*Q/2),Q//len(h)]+[K(u) for u in c.split('+')])
        t+=120
json.dump({'valse_davet':N,'valse_davet#':{'p':'DTT','ml':120,'b':E,'s':'https://dergipark.org.tr/tr/download/article-file/611737','k':'Nota: Artaç, 2018'}},open('vals.json','w'))
print(t/100,'sn',len(N)//2,'ses',len(E),'eşlik')
