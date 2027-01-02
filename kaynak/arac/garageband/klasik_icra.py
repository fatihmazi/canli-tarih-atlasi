# 16 klasik eserin icra ayarları (ICRA.md kartlarından) → klasik1.mid + klasik_yer1.json
import sys,json;sys.path.insert(0,'/home/claude/w/arac/garageband')
import icra
K='/home/claude/w/arac/garageband/klasik_mid/'
def surekli(N,B): # Kanon: basın üstüne arpla kırık akor
    U={2:[62,66,69],9:[61,64,69],11:[62,66,71],6:[61,66,69],7:[62,67,71]};q=[];S=[n for n in N if n[4]==4];s0=S[0][0]
    for i,n in enumerate(S):
        if n[1]<.9:continue
        a=U.get(n[2]%12);
        if not a:continue
        for j,p in enumerate([a[0],a[2]] if i%2 else [a[1],a[2]]):q.append([n[0]+j*.5,.5,p,60,99])
    return q
C={
'gymno1':dict(f='gymno1_ses',bpm=72,ezgi=[1],cum=4,rub=.035,pedal='olcu',fark=19,ic=8,sonk=.6,dyn=[(0,50),(4,54),(18,60),(30,52),(39,50),(43,52),(57,57),(70,48),(77,47)]),
'ayisigi1':dict(f='ayisigi1_ses',bpm=54,ezgi=[1],cum=4,rub=.04,pedal=2,fark=17,ic=6,sonk=.7,dyn=[(0,52),(4,57),(14,60),(23,56),(26,68),(28,57),(31,54),(36,66),(40,50),(46,60),(58,54),(62,46),(68,46)],yav=[(37,1),(39,1.08),(41,1)]),
'traumerei':dict(f='traumerei_ses',bpm=60,ezgi=[1],ek=1,cum=4,rub=.12,pedal=1,fark=13,ic=7,sonk=.9,dyn=[(0,54),(2,66),(4,58),(6,70),(8.5,54),(10,62),(14,66),(16.5,52),(18,62),(20,66),(24.5,54),(26,64),(30,74),(32,50)],dur=[(30.55,.5)]),
'elise':dict(f='elise_ses',bpm=66,ezgi=[1],ek=.5,cum=4,rub=.07,pedal='olcu',fark=18,ic=6,sonk=.6,dyn=[(0,54),(8,50),(16,60),(23,54),(31,58),(45,54),(47,66),(60,68),(63,52),(81,56),(84,70),(97,82),(103,62),(106,48),(125,46)]),
'patetik2':dict(f='patetik2_ses',bpm=30,ezgi=[1],cum=4,rub=.055,pedal=.5,fark=17,ic=8,sonk=.6,dyn=[(0,58),(8,64),(16,64),(24,72),(28,56),(36,54),(44,72),(47,84),(50,60),(58,66),(66,52),(72,46)]),
'nocturne92':dict(f='nocturne92_ses',bpm=54,ezgi=[1],ek=.5,cum=4,rub=.11,pedal=1.5,fark=21,ic=8,notahiz=.35,sonk=.8,dyn=[(0,60),(4.5,58),(8,70),(12,60),(16,72),(20,60),(24,64),(29,80),(31.5,92),(33,48),(37,48)]),
'prelud_mi':dict(f='prelud_mi_ses',bpm=54,ezgi=[1],ek=1,cum=4,rub=.08,pedal=1,fark=17,ic=5,notahiz=0,sonk=.7,dyn=[(0,52),(8,54),(12.5,48),(15,62),(16.5,90),(18,76),(19.5,60),(21,44),(23,46),(25,44)],yav=[(12,1),(12.9,1.14),(13.2,1),(15.5,.95),(16.5,.84),(18,.98),(19,1.05),(23,1.15)],dur=[(23.9,.9)]),
'clair':dict(f='clair_ses',bpm=68,ezgi=[1],cum=4,rub=.09,pedal='olcu',fark=21,ic=7,sonk=.8,notahiz=0,dyn=[(0,50),(8,54),(14,46),(20,60),(24,76),(26,52),(34,60),(40,86),(43,66),(50,48),(58,46),(65,48),(71,44)],yav=[(0,1.03),(14,1),(20,.92),(24,1.02),(25.5,1.15),(26,.84),(36,.78),(42,.84),(49.5,1.05),(51,1.02)]),
'cello1':dict(cal='G',bpm=68,ezgi='ust',ezalt=127,tr=7,cum=4,rub=.06,fark=0,ic=0,bach=1,cinla=2,sonk=.7,dyn=[(0,62),(4,66),(10,72),(14,64),(21.5,76),(22,54),(30,66),(36,82),(38,92),(41.9,98)],dur=[(21.6,.6)]),
'kanon':dict(cal={1:'V',2:'W',3:'Y',4:'X',99:'A'},bpm=58,ezgi=[1,2,3],ekle=surekli,cum=8,rub=.02,fark=8,ic=2,notahiz=0,sonk=.5,ses={'A':4,'X':-20},cc={'X':-26},dyn=[(0,54),(8,60),(20,70),(34,84),(44,80),(56,72)]),
'air':dict(cal={1:'O',2:'V',3:'Y',4:'XG'},bpm=34,ezgi=[1],sira=[(0,6),(6,12,.92),(12,24),(24,36,.93,{1:'F'})],cum=6,rub=.03,fark=10,ic=3,notahiz=0,sonk=.5,ses={'G':-10,'V':-14,'Y':-14,'X':-16},cc={'V':-14,'Y':-14,'X':-20},dyn=[(0,62),(5,66),(12,64),(19,78),(24,64),(31,78),(36,56)]),
'kis2':dict(cal={1:'F',2:'G',3:'A',4:'Y',5:'X'},bpm=45,ezgi=[1],sira=[(0,18),(0,18,.96,{1:'O'})],cum=4.5,rub=.025,fark=16,ic=4,notahiz=0,sonk=.5,ses={'X':-16,'G':-6,'A':-10},cc={'X':-20},dyn=[(0,68),(4,58),(8,70),(15,74),(18,66),(22,58),(27,74),(36,60)]),
'avemaria':dict(sira=[(0,15),(15,28,1,{1:'F'}),(28,44,1.05,{1:'KV'})],cal={1:'K',2:'A',3:'P'},bpm=32,ezgi=[1],cum=4,rub=.05,fark=16,ic=4,notahiz=.15,sonk=.6,pedal=1,dyn=[(0,52),(3,62),(9,76),(14,58),(17,64),(23,78),(28,58),(31,68),(37,84),(43,48)],ses={'V':-10,'A':-14,'P':-10},cc={'F':10,'K':6}),
'serenat':dict(cal={1:'K',2:'G',3:'A'},bpm=66,ezgi=[1],sira=[(0,36),(36,59,1,{1:'F'}),(59,82,1.04)],cum=4,rub=.06,fark=15,ic=5,notahiz=.15,sonk=.7,ses={'G':-4,'A':-14},cc={'F':10,'K':6},dyn=[(0,54),(4,62),(20,70),(28,60),(36,60),(50,70),(59,68),(70,88),(76,64),(82,42)]),
'ninni':dict(f='ninni_ses',cal={1:'F',2:'P',3:'P'},bpm=68,ezgi=[1],ek=.5,sira=[(0,18),(0,18,.95,{1:'K'}),(0,18,.9,{1:'FR'})],cum=4,rub=.055,fark=14,ic=6,notahiz=0,pedal='olcu',sonk=.8,ses={'R':-10,'P':-10},cc={'F':12,'K':8},dyn=[(0,60),(10,66),(18,58),(30,64),(36,60),(46,60),(54,44)]),
'largo':dict(cal={1:'F',2:'F',3:'O',4:'O',5:'K',6:'K',7:'B',8:'B',9:'H',10:'H',11:'H',12:'H',13:'T',14:'T',15:'U',16:'U',17:'U',18:'U',20:'V',21:'W',22:'Y',23:'C',24:'X'},bpm=48,ezgi=[4],notatempo=1,cum=4,rub=.05,fark=7,ic=1,notahiz=.75,cc={'O':14,'V':-8,'W':-10,'Y':-10,'C':-9,'X':-16},sonk=.6,dyn=[(0,60),(126,52)]),
}
if __name__=='__main__':
    P=[]
    for k,c in C.items():
        r=icra.icra(K+c.get('f',k)+'.mid',c);P.append((k,r));E=r[0]
        o=[n[3] for L in E.values() for n in L if n[4]];a=[n[3] for L in E.values() for n in L if not n[4]];M=lambda q:round(sum(q)/max(1,len(q)))
        print(f'{k:11}{r[3]/60:5.1f} dk ezgi',len(o),M(o),round(min(o or[0])),round(max(o or [0])),'eşlik',len(a),M(a),{i:len(v) for i,v in E.items()})
    for no,Q in((1,[x for x in P if x[0]!='largo']),(2,[x for x in P if x[0]=='largo'])):
        iz,Y,s=icra.yaz(Q,f'/mnt/user-data/outputs/klasik{no}.mid');json.dump({'iz':iz,'parca':Y},open(f'/home/claude/w/arac/garageband/toplu/klasik_yer{no}.json','w'),ensure_ascii=False);print(iz,round(s/60,1))
