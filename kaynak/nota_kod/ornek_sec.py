import re,subprocess,json
V=open('vcsl.txt').read().split('\n');S=open('vsco.txt').read().split('\n')
AD={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def sec(L,rx,ham,say,ok=0,lo=0,hi=200):
    R={}
    for f in L:
        if re.search(rx,f):
            m=re.search(r'_([A-G])(#?)(\d)(?=[_.])',f.split('/')[-1])
            n=AD[m[1]]+(1 if m[2] else 0)+12*(int(m[3])+1)+12*ok
            if lo<=n<=hi and n not in R:R[n]=f
    K=sorted(R)
    if len(K)>say:K=[K[round(i*(len(K)-1)/(say-1))] for i in range(say)]
    return [(k,R[k]) for k in K]
P={'keman':('S',sec(S,r'Solo Violin/Arco Vib.*_f\.wav',0,9,0)),'klarnet':('S',sec(S,r'Clarinet/susLong.*_v2_',0,8,1)),'flut':('S',sec(S,r'Flute/susvib.*_1\.wav',0,7,1)),'obua':('S',sec(S,r'Oboe/Vib.*_v1_',0,6,1)),'fagot':('S',sec(S,r'Bassoon/sus/.*_v1_',0,7,1)),'trompet':('S',sec(S,r'Trumpet/sus/.*_v1_',0,7,1)),'kornod':('S',sec(S,r'F Horn/sus/.*_v2_',0,6,1)),'tuba':('S',sec(S,r'Tuba/sus/.*_v2_',0,6,1)),'viyolonsel':('S',sec(S,r'Cello Section/susvib.*_v1_1',0,7,1)),'yayli':('S',sec(S,r'Violin Section/susVib.*_v1',0,7,1)),'kontrbasp':('S',sec(S,r'Contrabass/Pizz/.*_v1_rr1',0,7,1)),
'arp':('V',sec(V,r'Concert Harp/.*_mf',0,9,0)),'piyano':('V',sec(V,r'Steinway B/Sus/.*Close.*_vl2_',0,10,0)),'psalter':('V',sec(V,r'Psaltery.*_Pluck_',0,5,0)),'blok':('V',sec(V,r'Soprano Recorder/Sustain',0,6,1))}
Z={'parZ':['Finger Cymbals/Fing_Cymb.wav'],'cerD':['Frame Drum/HDrumL_Hit_v2_rr1_Sum.wav','Frame Drum/HDrumL_Hit_v2_rr2_Sum.wav'],'cerT':['Frame Drum/HDrumS_Hit_v2_rr1_Sum.wav','Frame Drum/HDrumS_Hit_v2_rr2_Sum.wav'],'basD':['Bass Drum 1/BDrumNew_hit_v3_rr1_Sum.wav'],'tram':['Snare Drum, Rope Tension/Low/RopeSnare_low_sn_Main_vl2_rr1.wav'],'orkZ':['Clash Cymbals 1/cymbal_crash1_mf1.wav'],'ucgen':['Triangles/Triangle1_Hit_v1_rr1_Mid.wav']}
D={k:[next(f for f in V if f.endswith(x)) for x in L] for k,L in Z.items()}
json.dump({'P':P,'D':D},open('sec.json','w'))
for r,k in(('VCSL','V'),('VSCO-2-CE','S')):
    F=[f for z,L in P.values() if z==k for n,f in L]+([f for L in D.values() for f in L] if k=='V' else [])
    print(r,len(F));subprocess.run(['git','-C',r,'sparse-checkout','set','--no-cone']+['/'+f.replace('#','\\#') if 0 else '/'+f for f in F]);subprocess.run(['git','-C',r,'checkout','-q','HEAD'])
for k,(z,L) in P.items():print(k,[n for n,f in L])
