# sıra: yerli yemek müziği, antik ve Orta Çağ, Osmanlı ve Türk → icra1.mid … icraN.mid + toplu/icra_yerN.json
import json,re,os,sys;sys.path.insert(0,'/home/claude/w/arac/garageband')
import icra_turk as I
W=I.W
if not os.path.exists(W+'toplu/adlar.json'):
    s=open(W+'codex_paket.py').read().replace("/mnt/user-data/outputs/codex/Codex için/","/tmp/cpk/").replace("Y.save(","ADK[k]=(g,m);Y.save(").replace("R=[];uz=0","R=[];uz=0;ADK={}");exec(s);json.dump(ADK,open(W+'toplu/adlar.json','w'),ensure_ascii=False)
ADK=json.load(open(W+'toplu/adlar.json'));H,PR,PAN=I.hepsi()
ANT=re.compile('Hurri|Seikilos|Delfi|Mesomedes|Orestes|Zenon|Oksirinkos|Dunhuang|Şukoşi|Hildegard|Como Poden|Dies Irae|Aslan Yürekli');BAN=re.compile('Marş|Mehter|Polka|Ceddin|Estergon|Tekbir')
S=[[k for k in H if k.startswith('yerli_')],[k for k in H if ADK.get(k,['x',''])[0][0]=='4' and ANT.search(ADK[k][1])],sorted([k for k in H if ADK.get(k,['x'])[0][0]=='1'],key=lambda k:ADK[k][1])]
print([len(x) for x in S]);B=[];cur=[];t=0
IL={x[0] for x in S[1:] if x} # her grup yeni dosyada başlar
for k in sum(S,[]):
    s=H[k][2]+8
    kur={*sum([list(c[1]) for c in cur],[])}
    M,o,u,v=H[k];P=I.coz(M,o,u);ad=ADK[k][1];tur='bando' if BAN.search(ad) else 'usul' if v or k[:2]=='c_' else 'serbest'
    if cur and(k in IL or t+s>3480 or len(kur|set(P))>15):B.append(cur);cur=[];t=0
    cur.append((k,P,v,tur));t+=s
B.append(cur);C='/mnt/user-data/outputs/icra/';os.makedirs(C,exist_ok=True)
for n,L in enumerate(B,1):
    R=[(k,I.isle(P,v,tur,sum(map(ord,k)))) for k,P,v,tur in L];Y,s=I.yaz(R,f'{C}icra{n}.mid',PR);iz=list(dict.fromkeys(t for _,r in R for t in r[0]));json.dump({'iz':[[a,PAN[a]] for a in iz],'parca':Y},open(W+f'toplu/icra_yer{n}.json','w'),ensure_ascii=False);print(n,len(L),round(s/60,1),'dk',len(iz),os.path.getsize(f'{C}icra{n}.mid')//1000,'KB',{q:sum(x[3]==q for x in L) for q in('usul','serbest','bando')})
