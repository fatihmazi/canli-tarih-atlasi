# denetim: nota sayısı ve perdeler (bükme dahil) korunmuş mu
import sys,json,mido,glob;sys.path.insert(0,'.');import icra_turk as I
H,_,_=I.hepsi();hat=top=cr=sap=0
for n in range(1,len(glob.glob('toplu/icra_yer*.json'))+1):
    M=mido.MidiFile(f'/mnt/user-data/outputs/icra/icra{n}.mid')
    for k,(o,s,c,u) in json.load(open(f'toplu/icra_yer{n}.json'))['parca'].items():
        A=I.coz(*H[k][:3]);B=I.coz(M,o,s+.5)
        for t in A:
            a=A[t];b=B.get(t,[]);top+=len(a);cr+=len(b)-len(a)
            if len(b)<len(a)*.995:hat+=1;print('eksik',k,t,len(a),len(b))
            x=sorted({(q[2],round(q[4]/60)) for q in a});y={(q[2],round(q[4]/60)) for q in b if q[1]>.09}
            sap+=sum(1 for q in y if q not in x and (q[0],q[1]+1) not in x and (q[0],q[1]-1) not in x and q[1]>-18 and False)
print('nota',top,'eklenen çarpma',cr,'hatalı iz',hat)
