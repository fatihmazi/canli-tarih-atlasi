// Edebiyatçı filmleri: Shakespeare, Cervantes, Dostoyevski, Tolstoy, Victor Hugo, Goethe
{const{birles,B,Y,K,KON}=Maket.ic,M=Maket.model,T3=THREE,/* kendi kişi listemiz: öbür filmlerin adlarıyla çakışmaz */KISI={},{k,g,iz,halka,yay,PY,isik,nur,yagmur,simsek,oyna,puf,kiv,kare,rnd,sm,lerp,YLD}=NB;
const ton=(c,q)=>'#'+new T3.Color(c).multiplyScalar(q).getHexString(),KR=(r,x=1,y=1,z=1,n=12,m=9)=>new T3.SphereGeometry(r,n,m).scale(x,y,z),TO=(R,r,n=18,a=6.2832)=>new T3.TorusGeometry(R,r,6,n,a),AR=(n,f)=>Array.from({length:n},(_,i)=>f(i)).flatMap(q=>Array.isArray(q[0])?q:[q]),
mv=(g,x,y,z,rx=0,ry=0,rz=0)=>{g.applyMatrix4(new T3.Matrix4().makeRotationFromEuler(new T3.Euler(rx,ry,rz)).setPosition(x,y,z));return g},
cub=(a,b,r1,r2,c,n=8)=>{const A=new T3.Vector3(...a),D=new T3.Vector3(...b),v=D.clone().sub(A),h=v.length(),q=new T3.CylinderGeometry(r2,r1,h,n,1);q.applyQuaternion(new T3.Quaternion().setFromUnitVectors(new T3.Vector3(0,1,0),v.normalize()));q.translate((A.x+D.x)/2,(A.y+D.y)/2,(A.z+D.z)/2);return[q,c]},
// kıvrımlı kumaş (insan.js ile aynı yöntem)
kumas=(Q,kat=11,der=.02,o={})=>{const n=o.n||34,a0=o.a0??0,a1=o.a1??6.2832,P=[],I=[],d=o.bas||.94;for(let j=0;j<Q.length;j++){const[y,r,z=0]=Q[j],w=der*Math.min(1,(Q.length-1-j+.2)/(Q.length-1)*1.25);for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,R=r+w*Math.sin(a*kat+j*.35)+w*.5*Math.sin(a*(kat*.55+1)+1.3);P.push(Math.sin(a)*R,y,Math.cos(a)*R*d+z)}}for(let j=0;j<Q.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;I.push(a,a+1,b,b,a+1,b+1)}const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g},
// körüklü yaka: sekiz biçimli kıvrımlar, iki katlı
koruk=(y=1.548,R=.262,c='#fbf8ef')=>[1,-1].map(s=>{const n=132,P=[],I=[];for(let i=0;i<=n;i++){const a=i/n*6.2832;for(const[r,w]of[[.1,.006],[R*.62,.03],[R,.034]])P.push(Math.sin(a)*r,y+s*Math.sin(a*22)*w-(r-.1)*.16*Math.cos(a),Math.cos(a)*r)}for(let i=0;i<n;i++)for(let j=0;j<2;j++){const a=i*3+j,b=a+3;I.push(a,a+1,b,b,a+1,b+1)}const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return[g,s>0?c:ton(c,.9)]}),
tuy=(x,y,z,c='#f4efe2',b=1,rz=-.5)=>[[mv(KR(.02,.5,5,1.3,7,6),x,y,z,.3,0,rz).scale(1,1,1),c]],
bk=(r,c,y=.98)=>[-1,1].map(x=>[kumas([[.07,r-.01,.005],[.3,r,.005],[y*.52,r+.008,.008]],5,.003,{n:14,bas:1}).translate(x*.095,0,0),c]);
/* ---- dönem giysisi ekleri: KISI[..].ek = [[ad,...seçenek]] ---- */
const EK={
 koruk:(c,R)=>koruk(1.548,R||.262,c),
 dus:(c='#fbf8ef')=>[[kumas([[1.425,.25,.02],[1.48,.205,.012],[1.545,.112,-.004]],5,.003,{bas:.82,a0:.16,a1:6.12}),c],...[-1,1].map(x=>[mv(B(.1,.12,.01),x*.062,1.44,.19,-.42,x*.2,x*-.25),c])],
 // kısa şişkin pantolon, yelek eteği, düğme, omuz kanadı
 tulum:(c,s,dg='#d9b04a')=>[...[-1,1].map(x=>[kumas([[.585,.11,.005],[.63,.158,.01],[.74,.178,.01],[.88,.155,.005],[.985,.12,0]],13,.013,{n:30,bas:1}).translate(x*.088,0,0),c]),...[-1,1].map(x=>[kumas([[.57,.108,.005],[.6,.112,.005]],5,.001,{n:14,bas:1}).translate(x*.094,0,0),ton(c,.7)]),...(dg?[[kumas([[.85,.25,.01],[.93,.22,.01],[1,.2,.012]],8,.004,{bas:.78}),s]]:[]),...AR(dg?9:0,i=>{const y=1.01+i*.055;return[[KR(.0115,1,1,.7,7,5),dg,0,y,.158+.032*Math.sin((y-.95)*3.4)]]}),...[-1,1].map(x=>[mv(KR(.092,1,.42,1.15,12,7),x*.205,1.435,-.005,0,0,x*-.35),s])],
 corap:(c)=>bk(.082,c,.98),
 cizme:(c='#1d1511')=>[...[-1,1].map(x=>[kumas([[.06,.088,.01],[.28,.092,.008],[.46,.106,.005],[.52,.112,.005]],4,.003,{n:16,bas:1}).translate(x*.095,0,0),c])],
 pelerin:(c,al=.8,ic)=>[[kumas([[al,.39,-.06],[1.05,.345,-.05],[1.28,.318,-.04],[1.41,.262,-.03],[1.5,.135,-.03]],13,.026,{a0:1,a1:5.28,bas:.86,n:36}),c],[kumas([[1.46,.17,-.03],[1.52,.135,-.03]],7,.006,{a0:.9,a1:5.38}),ic||ton(c,.75)]],
 kilic:()=>[cub([.2,.98,.04],[.36,.42,-.36],.014,.01,'#2a2018'),cub([.2,.98,.04],[.155,1.13,.16],.011,.011,'#c9a24a'),[mv(TO(.045,.008,12),.18,1.03,.09,.6,.5),'#c9a24a']],
 tuy:(c='#f4efe2')=>[[mv(KR(.03,.55,5,1.1,8,7),.17,2.07,-.06,-.35,0,-.35),c]],
 yan:(c)=>[[kumas([[1.615,.2,-.02],[1.7,.212,-.02],[1.82,.206,-.012],[1.87,.18,-.012]],19,.012,{a0:1.28,a1:5,n:34,bas:1}),c]],
 keci:(c,u=.06)=>[[mv(KR(.03,.9,1.5+u*6,.75,9,7),0,1.617-u*.4,.168,.25),c]],
 // 18. yüzyıl: diz pantolonu altında beyaz çorap, uzun etekli ceket, dantel
 rokoko:(c,co='#f2eee2')=>[...bk(.081,co,.98),...[-1,1].flatMap(x=>[[kumas([[.5,.103,.008],[.54,.107,.008]],4,.001,{n:14,bas:1}).translate(x*.095,0,0),'#2a2420'],[B(.05,.035,.02),'#d8d2c0',x*.1,.1,.16]]),[kumas([[.5,.3,-.01],[.72,.275,-.005],[.92,.24,0],[1.04,.218,.005]],10,.018,{a0:.72,a1:5.56,n:30,bas:.8}),c],[mv(KR(.05,1,1.2,.6,9,7),0,1.45,.12),'#fbf8ef'],[mv(KR(.045,1,1.5,.5,9,7),0,1.38,.15),'#f4f0e4'],[mv(KR(.035,1,1.4,.5,9,7),0,1.31,.168),'#fbf8ef']],
 kuyruk:(c,kr='#1d1a22')=>[[mv(KR(.045,.9,3.1,.8,9,8),0,1.55,-.235,-.12),c],[mv(B(.13,.045,.03),0,1.665,-.235),kr],...[-1,1].map(x=>[mv(KR(.085,.45,.5,1,9,7),x*.182,1.755,-.02),c])],
 kabarik:(c,w=.5)=>[[kumas([[.035,w,.02],[.2,w*.955,.02],[.5,w*.8,.015],[.8,w*.55,.01],[1.0,.19,.01]],15,.026,{n:44}),c],[kumas([[.06,w+.004,.02],[.1,w-.002,.02]],15,.026,{n:44}),ton(c,.72)]],
 baslik:(c='#fbf8ef')=>[[new T3.SphereGeometry(.222,18,9,0,6.2832,0,1.5).scale(1,1.02,1.05),c,0,1.815,-.045,-.42],[mv(TO(.2,.016,22),0,1.86,.005,1.05),ton(c,.93)]],
 sal:(c)=>[[kumas([[1.0,.36,-.02],[1.2,.31,-.01],[1.36,.28,0],[1.46,.2,0],[1.51,.13,-.01]],11,.02,{a0:.5,a1:5.78,bas:.84,n:32}),c]],
 onluk:(c='#f2eddd',w=.43)=>[[kumas([[.14,w+.03,.02],[.5,w*.8+.035,.02],[.8,w*.55+.035,.018],[1,.212,.015]],9,.006,{a0:-.85,a1:.85,n:16}),c]],
 bluz:(c)=>[[kumas([[.6,.26,.01],[.78,.245,.01],[.95,.205,.01]],10,.018,{bas:.82}),c],[kumas([[1.5,.118,-.004],[1.555,.112,-.006]],4,.001,{bas:.95}),c],[kumas([[.94,.212,.01],[.985,.212,.01]],4,.001,{bas:.8}),'#3a2516'],...AR(4,i=>[[KR(.01,1,1,.7,6,5),'#efe8d6',.03,1.28+i*.065,.186-i*.012]])],
 apolet:(c='#d9b04a',p='#8f231c')=>[...[-1,1].flatMap(x=>[[mv(KR(.085,1,.22,.9,12,6),x*.19,1.475,-.01,0,0,x*-.3),c],[mv(TO(.07,.016,14),x*.215,1.462,-.01,1.57,0,x*-.3),c]]),[kumas([[1.5,.118,0],[1.57,.11,-.004]],4,.001,{bas:.95}),p],...AR(5,i=>[-1,1].map(x=>[KR(.014,1,1,.6,7,5),c,x*(.06+i*.012),1.03+i*.085,.182+Math.sin(i*.8)*.014]))],
 kayis:(c='#e9e2d0')=>[[mv(B(.055,.64,.012),0,1.2,.196,-.06,0,.62),c],[mv(B(.055,.64,.012),0,1.2,-.165,.05,0,-.62),c]],
 // zırh: göğüslük, omuzluk, dizlik
 zirh:(c='#8c9298')=>[[kumas([[.94,.205,.01],[1.1,.222,.026],[1.28,.246,.034],[1.42,.2,.004],[1.5,.12,0]],3,.001,{bas:.78}),c],[kumas([[.8,.25,.01],[.95,.212,.01]],9,.006,{bas:.8}),ton(c,.8)],[mv(B(.02,.4,.02),0,1.22,.215,-.08),ton(c,1.15)],...[-1,1].flatMap(x=>[[mv(KR(.118,1,.82,1.05,13,9),x*.215,1.43,-.005),c],[mv(TO(.11,.01,18),x*.24,1.385,-.005,1.5,0,x*.5),ton(c,.75)],[KR(.07,1,1,.8,10,8),c,x*.095,.52,.075],[kumas([[.1,.092,.01],[.3,.097,.012],[.48,.1,.012]],3,.001,{n:14,bas:1}).translate(x*.095,0,0),ton(c,.92)]])],
 legen:(c='#c99a3e')=>[[mv(new T3.CylinderGeometry(.33,.345,.014,30),0,1.935,0,.06),c],[mv(new T3.SphereGeometry(.215,20,8,0,6.2832,0,1.57).scale(1,.82,1.04),0,1.935,-.005,.06),ton(c,.94)]],
 yildizn:(c='#e9d9a0')=>[[mv(KON(.05,.02,8),.11,1.28,.2,1.57),c],[mv(new T3.CylinderGeometry(.028,.028,.014,10),.11,1.28,.208,1.57),'#a8322a']],
 mahkumb:()=>[[mv(B(.24,.24,.012),0,1.24,-.205,.06,0,.785),'#e0b23a'],...AR(9,i=>[[mv(TO(.022,.006,8),-.1+i*.025,.1-.05*Math.sin(i/8*3.14)+.03,.02,i%2?1.57:0,.3),'#55585c']]),...[-1,1].map(x=>[mv(TO(.098,.011,14),x*.095,.14,.005,1.57),'#55585c'])],
 kambur:(c)=>[[mv(KR(.24,1,.95,.8,14,10),.05,1.42,-.17),c]],
 canta:()=>[[B(.07,.22,.26),'#6b4426',.27,.86,0],[mv(B(.035,.66,.012),.05,1.2,.19,-.05,0,-.72),'#54351e']],
 onku:(c='#f3ece0')=>[[kumas([[.5,.24,.03],[.8,.225,.03],[1.2,.225,.035],[1.4,.16,.03]],6,.006,{a0:-.95,a1:.95,n:16,bas:.82}),c]],
 kepe:(c='#3c4a3a')=>[[mv(new T3.CylinderGeometry(.235,.205,.07,22),0,1.985,-.015,-.05),c],[new T3.CylinderGeometry(.206,.208,.075,22),'#8f231c',0,1.925,-.012],[mv(new T3.CylinderGeometry(.2,.2,.012,18,1,false,-1,2).scale(1,1,1.1),0,1.895,.065,.25),'#15110e']],
 genis:(c='#d9ccb0')=>[[mv(new T3.CylinderGeometry(.42,.43,.014,30).scale(1,1,1.05),0,1.94,-.02,-.12),c],[mv(new T3.CylinderGeometry(.17,.2,.15,22),0,2.01,-.03,-.12),c],[mv(new T3.CylinderGeometry(.203,.204,.035,22),0,1.965,-.025,-.12),ton(c,.5)]],
 konik:(c='#2a2420')=>[[mv(new T3.CylinderGeometry(.3,.305,.014,28),0,1.93,-.01,-.05),c],[mv(new T3.CylinderGeometry(.13,.19,.26,20),0,2.06,-.02,-.05),c],[mv(new T3.CylinderGeometry(.19,.193,.035,20),0,1.96,-.013,-.05),'#8a6a3a']]};
/* ---- elde tutulanlar: [x,y,z] el noktası ---- */
const EL={tuy:([x,y,z])=>[[mv(KR(.014,.5,9,1.2,7,6),x+.03,y+.15,z-.03,-.35,0,-.3),'#f6f1e4'],cub([x-.005,y-.03,z+.04],[x+.02,y+.1,z],.004,.004,'#e6dcc4',5)],
 kafa:([x,y,z])=>[[KR(.082,.9,1,1.12,14,11),'#e6dcc2',x,y+.13,z+.03],[B(.07,.055,.07),'#dccfae',x,y+.055,z+.085],...[-1,1].map(q=>[KR(.021,1,1.1,.6,8,6),'#241a14',x+q*.032,y+.125,z+.108]),[KON(.012,.03,4),'#241a14',x,y+.09,z+.122],...AR(5,i=>[[B(.009,.016,.01),'#f4ecd8',x-.024+i*.012,y+.058,z+.122]])],
 kilic:([x,y,z])=>[cub([x,y-.06,z-.03],[x,y+.06,z+.03],.014,.014,'#4a2f1a'),[mv(TO(.055,.008,14),x,y+.05,z+.03,1,0),'#c9a24a'],cub([x,y+.05,z+.03],[x,y+.55,z+.62],.011,.004,'#dfe5ea')],
 mektup:([x,y,z])=>[[mv(B(.2,.005,.26),x,y+.02,z+.09,.55),'#f6efdc'],...AR(5,i=>[[mv(B(.15,.003,.007),x,y+.075-i*.022,z+.03+i*.036,.55),'#4a3d30']])],
 mum:([x,y,z])=>[[new T3.CylinderGeometry(.045,.05,.016,14),'#b98f3e',x,y+.03,z],[Y(.014,.014,.12,8),'#f6efdc',x,y+.1,z],[KR(.014,1,2,1,7,6),'#ffd66a',x,y+.185,z]],
 kitap:([x,y,z])=>[[mv(B(.2,.05,.26),x,y+.03,z+.05,.3),'#6b2a22'],[mv(B(.185,.04,.245),x+.008,y+.032,z+.054,.3),'#f3ead2']],
 kova:([x,y,z])=>[[new T3.CylinderGeometry(.14,.11,.24,16),'#8a6238',x,y-.34,z],[new T3.CylinderGeometry(.13,.13,.01,16),'#6fa3b3',x,y-.235,z],[mv(TO(.13,.008,14,3.14),x,y-.22,z),'#3a3632']],
 mizrak:([x,y,z])=>[cub([x,y-.55,z-.75],[x,y+1.05,z+1.5],.022,.014,'#8a6238'),cub([x,y+1.05,z+1.5],[x,y+1.17,z+1.67],.022,.002,'#cfd6dc'),[mv(KON(.06,.1,12),x,y-.02,z,-.95),'#8c9298']],
 dik:([x,y,z])=>[cub([x,y-.8,z],[x,y+1.5,z+.06],.018,.014,'#8a6238'),cub([x,y+1.5,z+.06],[x,y+1.68,z+.07],.022,.002,'#cfd6dc')],
 degnek:([x,y,z])=>[cub([x,0,z+.08],[x,y+.25,z-.01],.017,.02,'#6b4423')],
 gul:([x,y,z])=>[cub([x,y-.06,z],[x,y+.14,z+.02],.005,.005,'#4f7a3a',5),[KR(.034,1,.9,1,9,7),'#c22a34',x,y+.16,z+.025]],
 kemik:([x,y,z])=>[[KR(.05,1.3,.6,1,10,7),'#e6dcc2',x,y+.05,z+.05],[mv(TO(.045,.012,12,3.5),x,y+.035,z+.09,1.57),'#dccfae']],
 tufek:([x,y,z])=>[cub([x,y-.35,z-.12],[x-.05,y+.95,z+.12],.018,.011,'#4a4d52'),cub([x+.02,y-.5,z-.16],[x-.01,y+.1,z-.02],.035,.022,'#6b4426')],
 samdan:([x,y,z])=>[[new T3.CylinderGeometry(.05,.06,.02,14),'#e3e6ea',x,y+.0,z+.03],[Y(.012,.016,.2,8),'#cfd4d9',x,y+.1,z+.03],[new T3.CylinderGeometry(.03,.02,.03,12),'#e3e6ea',x,y+.21,z+.03]],
 sepet:([x,y,z])=>[[new T3.CylinderGeometry(.13,.1,.12,14),'#b98a4c',x,y-.15,z+.03],[mv(TO(.11,.01,14,3.14),x,y-.1,z+.03),'#8a5f2f'],...AR(4,i=>[[KR(.045,1,.8,1,8,6),'#d9a05a',x+Math.cos(i*1.57)*.055,y-.08,z+.03+Math.sin(i*1.57)*.055]])],
 yesil:([x,y,z])=>[cub([x,y-.1,z-.03],[x+.02,y+.24,z+.12],.011,.008,'#58b04a')],
 silah:([x,y,z])=>[cub([x,y-.02,z],[x,y+.03,z+.1],.014,.012,'#4a2f1a')]};
const elY=(d,s)=>{const P=d.e=='defter'||d.e=='kitap'||d.e=='gazete'?[[.15,1.07,.27],[.17,1.06,.26]]:d.e=='baston'?[[.27,1,.2],[.3,1,.24]]:d.el=='konus'?[[.3,1.28,.3],[.24,1.02,.2]]:[[.27,.9,.1],[.27,.9,.1]],w=P[s<0?0:1],D=new T3.Vector3(.3,1.14,0),b=new T3.Vector3(...w),u=b.clone().sub(D).normalize();b.addScaledVector(u,.15);return[s*b.x,b.y,b.z]};
/* ---- duruş: kol ve bacak açıları. otur: sandalye, at: eyer, diz: diz çökme, yat: sırtüstü; sa/so: sağ/sol kol kaldırma (rad); egil: öne eğilme ---- */
const DUR={otur:{b:1.571,d:1.571},otut:{b:1.571,d:1.571,sa:.6,so:.2},yaz:{b:1.571,d:1.571,sa:.24,so:.24,egil:.12},oku:{b:1.571,d:1.571,sa:.2,so:.2},at:{b:1.15,d:.75,ac:.32,sa:.35,so:.45},mizrak:{b:1.15,d:.75,ac:.32,sa:.7,so:.45},diz:{b:.1,d:1.6,egil:.1,cok:1},dizs:{b:.1,d:1.6,egil:.55,sa:.9,so:.9,cok:1},dizel:{b:.1,d:1.6,sa:1.1,so:1.1,cok:1},yat:{yat:1},dik:{b:1.571,d:0,uz:1},dizr:{b:.1,d:1.6,sa:.2,so:.2,cok:1},dikyaz:{b:1.571,d:0,uz:1,sa:.2,so:.2},yatel:{yat:1,sa:.5},soyle:{sa:1.25},uzat:{sa:1.05,so:.2},iki:{sa:1.5,so:1.5},kalk:{sa:2.5},kalk2:{sa:2.5,so:2.4},tut:{sa:.75},tutso:{so:.8},egil:{egil:.42,sa:.35,so:.35},bak:{so:2.2},sofra:{b:1.571,d:1.571,sa:.45,so:.35},yurek:{sa:.9},kursu:{sa:.5,so:.4,egil:.14}};
M.kisi_edbc=(key,poz='')=>{const d=KISI[key];if(!d){console.warn('kişi yok',key);return M.kisi('havari')}for(const q of d.ek||[])if(!EK[q[0]])console.warn('ek yok',key,q[0]);const L=[],o=DUR[poz]||{};Maket.KISI['edbc_'+key]=d;let g0=M.kisi('edbc_'+key);const b=d.boy||1;for(const[a,...s]of d.ek||[])L.push(...EK[a](...s));
 const arm=new Set();let n0=0;const el=d.tut?Array.isArray(d.tut)?d.tut:[d.tut]:[];const E=[];for(const q of el){const s=q[0]=='-'?1:-1,ad=q.replace('-','');E.push(...EL[ad](elY(d,s)))}
 const topla=(P,lim)=>{const q=birles(P).scale(b,b,b),a=q.attributes.color;for(let i=0;i<a.array.length;i++)a.array[i]*=1.42;const l=q.attributes.limb;for(let i=0;i<l.count;i++)l.setXY(i,0,lim);return q};const G=[g0];if(L.length)G.push(topla(L,0));if(E.length)G.push(topla(E,1.43*b));
 const A={};for(const[t,s]of[['position',3],['normal',3],['color',3],['limb',2]]){const n=G.reduce((x,q)=>x+q.attributes[t].array.length,0),F=new Float32Array(n);let i=0;for(const q of G){F.set(q.attributes[t].array,i);i+=q.attributes[t].array.length}A[t]=new T3.BufferAttribute(F,s)}
 const R=new T3.BufferGeometry();for(const t in A)R.setAttribute(t,A[t]);if(!poz)return R;
 const P=A.position,N=A.normal,Lm=A.limb,hp=.95*b,U=.44*b,w=.07*b;
 // bacak merkez eğrisi: açı t'ye göre
 const ac=t=>(o.b||0)*sm(-w,w,t)*(1-sm(U-w,U+w,t))+((o.b||0)-(o.d||0))*sm(U-w,U+w,t),n=140,C=[[0,0]],dt=1.1*b/n;if(o.b!=null)for(let i=0;i<n;i++){const th=ac((i+.5)*dt-w),q=C[i];C.push([q[0]-Math.cos(th)*dt,q[1]+Math.sin(th)*dt])}
 const sf=[hp+w,0],dus=o.b!=null&&o.b>1?U:o.b>.9?0:0;
 for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i),nx=N.getX(i),ny=N.getY(i),nz=N.getZ(i);const kol=Math.abs(Lm.getY(i)-1.43*b)<.01;
  if(kol){const th=(x<0?o.sa:o.so)||0;if(th){const c=Math.cos(th),s=Math.sin(th),p=1.4*b,dy=y-p;y=p+dy*c+z*s;z=-dy*s+z*c;const t=ny;ny=t*c+nz*s;nz=-t*s+nz*c}}
  else if(o.b!=null&&y<hp+w){const t=hp-y,f=(t+w)/dt,j=Math.max(0,Math.min(n-1,Math.floor(f))),e=f-j,th=ac(t),cy=lerp(C[j][0],C[j+1][0],e),cz=lerp(C[j][1],C[j+1][1],e),c=Math.cos(th),s=Math.sin(th);y=sf[0]+cy+z*s;const z1=cz+z*c,t2=ny;z=z1;ny=t2*c+nz*s;nz=-t2*s+nz*c;if(o.ac){const k=sm(0,.35*b,t);x+=Math.sign(x)*o.ac*b*.62*k}}
  if(o.egil){const c=Math.cos(o.egil),s=Math.sin(o.egil),p=hp;if(y>p){const dy=y-p;y=p+dy*c-z*s;z=dy*s+z*c;const t=ny;ny=t*c-nz*s;nz=t*s+nz*c}}
  if(o.uz)y-=.84*b;else if(o.b>1.3)y-=U-.02*b;if(o.cok)y-=.42*b;if(o.yat){const t=y;y=z+.16*b;z=-(t-1*b);const q=ny;ny=nz;nz=-q}
  P.setXYZ(i,x,y,z);N.setXYZ(i,nx,ny,nz);if(o.b!=null||o.yat)Lm.setXY(i,0,0);else if(kol&&(o.sa||o.so))Lm.setX(i,0)}
 return R};
/* KISILER */
const DB=(r,h,y,o)=>({g:'gomlek',gm:r,pn:y,t:'#e0b08c',ek:[['tulum',h,r],...o.ek||[]],...Object.fromEntries(Object.entries(o).filter(([k])=>k!='ek'))});
Object.assign(KISI,{
 // Shakespeare
 wsc:DB('#8a6a42','#6b4f30','#cfc4a8',{sac:'#4a2c18',st:'kut',boy:.68,ek:[['dus']]}),
 wsg:DB('#5a6b4a','#4a3a28','#8a7a5a',{sac:'#4a2c18',st:'dalga',ek:[['dus']],goz:'#5a4a30'}),
 wso:DB('#2c2a30','#26242a','#3a3436',{sac:'#4f3220',ks:'#4a2e1c',st:'kel',by:'ince',goz:'#6b5232',burun:1.05,ek:[['dus'],['yan','#4f3220'],['keci','#4f3220',.02]]}),
 wsy:DB('#2c2a30','#26242a','#3a3436',{sac:'#4f3220',ks:'#4a2e1c',st:'kel',by:'ince',goz:'#6b5232',burun:1.05,e:'defter',ek:[['dus'],['yan','#4f3220'],['keci','#4f3220',.02]],tut:'tuy'}),
 wss:DB('#3a2f2c','#2c2422','#3a3436',{sac:'#8a7464',ks:'#5a4434',st:'kel',by:'ince',goz:'#6b5232',burun:1.05,yas:.8,ek:[['dus'],['yan','#8a7464'],['keci','#8a7464',.02],['pelerin','#4a3a34',.5]]}),
 john:DB('#7a5638','#4a3626','#8a7a5a',{b:'#5a3a22',uz:.5,yas:.5,ek:[['onku','#b08a5a'],['dus']]}),
 anneh:{g:'elbise',c:'#6b3a34',kadin:1,sac:'#6b4426',st:'topuz',t:'#e6b898',ek:[['kabarik','#6b3a34',.43],['onluk'],['baslik'],['koruk','#fbf8ef',.19]]},
 susanna:{g:'elbise',c:'#3f6a6a',kadin:1,sac:'#7a4c28',st:'topuz',boy:.72,ek:[['baslik'],['onluk']]},
 hamnet:DB('#4a6a8a','#34506b','#cfc4a8',{sac:'#5a3820',st:'kut',boy:.7,ek:[['dus']]}),
 judith:{g:'elbise',c:'#8a5a6a',kadin:1,sac:'#5a3820',st:'topuz',boy:.7,ek:[['baslik']]},
 oyuncu1:DB('#8f2b2b','#c08a2f','#a8322a',{sac:'#7a4a26',st:'dalga',b:'#7a4a26',uz:.3,ek:[['koruk'],['pelerin','#34506b',.95],['tuy','#f4efe2']],h:'bere',hc:'#34506b'}),
 oyuncu2:DB('#2f5f4a','#8a3a5a','#d9cdb0',{sac:'#2a1a10',st:'dalga',by:'orta',ek:[['koruk'],['tuy','#c8382e']],h:'bere',hc:'#5a2a3a'}),
 londra1:DB('#4a4438','#3a342a','#6b6250',{b:'#3a2416',uz:.35,ek:[['dus'],['pelerin','#3a3630',.8],['konik']]}),
 londra2:{g:'elbise',c:'#5a6a4a',kadin:1,sac:'#4a2c18',st:'topuz',ek:[['kabarik','#5a6a4a',.42],['onluk'],['baslik'],['koruk','#fbf8ef',.19]]},
 hamlet:DB('#1f1d24','#1f1d24','#2a282e',{sac:'#c79a5a',ks:'#9a6f3a',st:'dalga',goz:'#5a7a9a',ek:[['koruk'],['pelerin','#1a181e',.5],['kilic']],tut:'kafa'}),
 hamlet0:DB('#1f1d24','#1f1d24','#2a282e',{sac:'#c79a5a',ks:'#9a6f3a',st:'dalga',goz:'#5a7a9a',ek:[['koruk'],['pelerin','#1a181e',.5],['kilic']]}),
 hayalet:{g:'gomlek',gm:'#aab4bc',pn:'#9aa4ac',t:'#cfd6da',b:'#e9ecee',uz:.9,h:'tac',sac:'#dfe3e6',ek:[['zirh','#b9c4cc'],['pelerin','#c9d2d8',.2]]},
 horatio:DB('#4a4a6a','#34344a','#6b6b80',{sac:'#3a2416',st:'geri',by:'orta',ek:[['dus'],['pelerin','#34344a',.8]]}),
 romeo:DB('#a8342f','#d0b070','#7a2a2a',{sac:'#4a2c18',st:'dalga',ek:[['dus'],['pelerin','#6b1f24',.9],['kilic']]}),
 juliet:{g:'elbise',c:'#f0e2c8',kadin:1,sac:'#8a5226',h:'uzun',t:'#ecc4a4',s:'#c9a24a',ek:[['kabarik','#f0e2c8',.4]],goz:'#4f7a5a'},
 bey1:DB('#6b2f3a','#4a1f28','#3a2a2a',{b:'#6b6258',uz:.5,yas:.7,ek:[['koruk'],['pelerin','#3a1a22',.4]]}),
 bey2:DB('#2f4f6a','#1f364a','#3a3a42',{b:'#8a8276',uz:.5,yas:.7,ek:[['koruk'],['pelerin','#1f2f42',.4]]}),
 lear:{g:'gomlek',gm:'#8a7a62',pn:'#6b5f4c',sac:'#eceae4',ks:'#d9d5cc',h:'tac',b:'#eceae4',uz:1.6,yas:1,ek:[['pelerin','#6b3a3a',.12],['bluz','#8a7a62']]},
 soytari:{g:'gomlek',gm:'#b8862f',pn:'#8f2b2b',sac:'#3a2416',h:'bere',hc:'#8f2b2b',ek:[['bluz','#2f6a4a']]},
 macbeth:{g:'gomlek',gm:'#4a3a30',pn:'#3a2e26',b:'#6b2f1a',uz:.5,sac:'#5a2a18',st:'dalga',h:'tac',ek:[['zirh','#6b6f74'],['pelerin','#4a1f1f',.25]]},
 prospero:{g:'gomlek',gm:'#34506b',pn:'#2a3a4a',sac:'#d9d5cc',st:'dalga',b:'#dcd8ce',uz:1.4,yas:.9,e:'baston',ek:[['pelerin','#2a3f5a',.12],['bluz','#34506b']],tut:'-kitap'},
 // Cervantes
 mcc:DB('#7a5a3a','#5a4028','#cfc4a8',{sac:'#7a4a22',st:'kut',boy:.68,ek:[['dus']]}),
 mcg:DB('#6b4a3a','#4a3428','#8a7a5a',{sac:'#7a4a22',st:'kisa',by:'orta',b:'#8a5a2a',uz:.25,burun:1.18,ek:[['koruk'],['pelerin','#2f2a28',.8],['kilic']]}),
 mcs:{g:'gomlek',gm:'#8a7352',pn:'#5a4a3a',sac:'#7a4a22',st:'kisa',b:'#8a5a2a',uz:.25,burun:1.18,ek:[['zirh','#7f868c'],['tulum','#7a2f2a','#8a7352',0],['kilic']]},
 mct:{g:'gomlek',gm:'#a8987a',pn:'#8a7a60',sac:'#7a4a22',st:'dalga',b:'#8a5a2a',uz:.7,burun:1.18,yas:.3,ek:[['mahkumz']]},
 mco:DB('#26242a','#26242a','#2a282c',{sac:'#9a8468',ks:'#8a6a42',st:'kel',b:'#b0a48c',uz:.55,by:'pos',burun:1.2,yas:.6,ek:[['koruk','#fbf8ef',.28],['yan','#9a8468'],['pelerin','#1f1d22',.5]]}),
 mcy:DB('#26242a','#26242a','#2a282c',{sac:'#9a8468',ks:'#8a6a42',st:'kel',b:'#b0a48c',uz:.55,by:'pos',burun:1.2,yas:.6,e:'defter',tut:'tuy',ek:[['koruk','#fbf8ef',.28],['yan','#9a8468']]}),
 mcson:{g:'gomlek',gm:'#efe8d8',pn:'#d9d0bc',sac:'#d0cabc',ks:'#a89a80',st:'kel',b:'#dcd8ce',uz:.7,by:'pos',burun:1.2,yas:1,e:'defter',tut:'tuy',ek:[['yan','#d0cabc']]},
 rodrigo:DB('#4a3a34','#3a2c28','#4a423a',{b:'#5a4636',uz:.4,yas:.5,ek:[['koruk'],['canta']]}),
 kardes:DB('#5a5f4a','#3f4434','#7a7460',{sac:'#5a3820',by:'orta',ek:[['dus']]}),
 rahip:{g:'elbise',c:'#efe9da',sac:'#6b5a48',st:'kel',t:'#dcaa84',s:'#3a2c20',ek:[['pelerin','#4a3a2e',.1],['hac']],tut:'kese'},
 cezayir:{r:'#efe6d0',c:'#7a2f35',b:'#3a2416',h:'sarik',hc:'#f6f0e0',hk:'#a8322a',uz:.6,s:'#d9a93a'},
 reis:{r:'#d9c9a2',c:'#2f5a6a',b:'#2b1a12',h:'sarik',hc:'#f2eddd',hk:'#2f5a6a',uz:.5},
 quijano:{g:'gomlek',gm:'#a89878',pn:'#7a6a50',sac:'#a09484',ks:'#8a7e70',st:'kel',b:'#a8a094',uz:.5,by:'palabiyik',gen:.87,cene:1.15,burun:1.2,yas:1,e:'defter',ek:[['yan','#a09484']]},
 quijote:{g:'gomlek',gm:'#7a6f5c',pn:'#6b6250',sac:'#a09484',ks:'#8a7e70',st:'kel',b:'#b0a89c',uz:.6,by:'palabiyik',gen:.87,cene:1.15,burun:1.2,yas:1,ek:[['zirh','#6a7076'],['legen']],tut:'mizrak'},
 quijotey:{g:'gomlek',gm:'#7a6f5c',pn:'#6b6250',sac:'#a09484',ks:'#8a7e70',st:'kel',b:'#b0a89c',uz:.6,by:'palabiyik',gen:.87,cene:1.15,burun:1.2,yas:1,ek:[['zirh','#6a7076']]},
 sancho:{g:'gomlek',gm:'#b09a6a',pn:'#6b4a2e',b:'#3a2416',uz:.35,sac:'#3a2416',h:'bere',hc:'#5a3a24',gen:1.14,boy:.9,t:'#d09a72',ek:[['gobek','#b09a6a'],['bluz','#7a5230']]},
 basimci:DB('#5a5448','#4a4438','#6b6250',{b:'#4a3424',uz:.35,ek:[['onku','#c9b68c']]}),
 catalina:{g:'elbise',c:'#2f2a30',kadin:1,sac:'#3a2416',st:'topuz',yas:.5,ek:[['kabarik','#2f2a30',.42],['baslik','#f2eddd']]}
});
EK.hac=()=>[[B(.05,.2,.012),'#a8322a',0,1.24,.2],[B(.15,.05,.013),'#2f5a8a',0,1.27,.2]];
EK.gobek=c=>[[mv(KR(.2,1.1,.95,.95,16,11),0,1.06,.06),c]];
EK.mahkumz=()=>[...[-1,1].map(x=>[mv(TO(.085,.013,14),x*.27,.93,.09,1.2),'#55585c']),...AR(12,i=>[[mv(TO(.02,.006,8),-.24+i*.044,.9-.12*Math.sin(i/11*3.14),.13,i%2?1.57:0,.4),'#55585c']])];


const TK=(c,o)=>({g:'takim',c,pn:c,gm:'#f3efe6',t:'#deac88',...o}),KB=(c,o)=>({g:'elbise',c,kadin:1,st:'topuz',t:'#e6b898',ek:[['kabarik',c,o.w||.5],...o.ek||[]],...Object.fromEntries(Object.entries(o).filter(([k])=>!/^(ek|w)$/.test(k)))}),RK=(c,o)=>({g:'gomlek',gm:o.yel||'#d9cfae',pn:o.pn||'#4a4438',t:'#e2b492',ek:[['rokoko',c],...o.ek||[]],...Object.fromEntries(Object.entries(o).filter(([k])=>!/^(ek|yel|pn)$/.test(k)))});
// 18. yüzyıl ceketi: gövdeyi ve kolları saran açık önlü ceket takım gövdesiyle kurulur
const RC=(c,o)=>({g:'ceket',c,pn:o.pn||'#4a4438',gm:o.yel||'#d9cfae',t:'#e2b492',ek:[['rokoko',c],...o.ek||[]],...Object.fromEntries(Object.entries(o).filter(([k])=>!/^(ek|yel|pn)$/.test(k)))});
Object.assign(KISI,{
 // Dostoyevski: seyrek kızılımsı sakal, geniş alın, çukur gözler
 dcc:{g:'gomlek',gm:'#8a8f7a',pn:'#4a4a44',sac:'#a87a4a',st:'kisa',boy:.66,t:'#e6b898',ek:[['bluz','#8a8f7a']]},
 danne:KB('#5a6a7a',{sac:'#4a3424',w:.42,ek:[['baslik'],['sal','#8a7a6a']]}),
 dbaba:TK('#2f2f36',{sac:'#5a4a3a',st:'kisa',by:'orta',yas:.5,kr:'#1d1d22'}),
 marey:{g:'gomlek',gm:'#cdbb95',pn:'#6b5f4c',b:'#8a7a62',uz:1.1,sac:'#7a6a54',st:'kisa',yas:.7,ek:[['bluz','#cdbb95'],['cizme','#9a7a4a']]},
 dog:TK('#3a3f4a',{pn:'#4a4a50',sac:'#8a6238',ks:'#7a5630',st:'kisa',by:'ince',goz:'#6b6a5a',t:'#e3b896',kr:'#1f1f26'}),
 dogy:TK('#3a3f4a',{pn:'#4a4a50',sac:'#8a6238',ks:'#7a5630',st:'kisa',by:'ince',goz:'#6b6a5a',t:'#e3b896',kr:'#1f1f26',e:'defter',tut:'tuy'}),
 dok:{g:'gomlek',gm:'#efe9da',pn:'#d9d0bc',sac:'#8a6238',ks:'#7a5630',st:'kisa',by:'ince',b:'#9a7248',uz:.25,t:'#dfb492',ek:[['onku','#efe9da']]},
 dom:{g:'ceket',c:'#8a877e',pn:'#77746a',gm:'#b0aa98',sac:'#7a5630',st:'kisa',b:'#8a6238',uz:.5,t:'#d6a684',ek:[['mahkumb']]},
 dos:{g:'ceket',c:'#8f8c84',pn:'#5a5f6a',gm:'#8f8c84',sac:'#7a5630',st:'geri',b:'#8a6238',uz:.4,t:'#d8a888',ek:[['apolet','#a8342f','#a8342f'],['kepe','#3a4238'],['cizme']]},
 doo:TK('#3a342f',{pn:'#3a3632',sac:'#7a5a3c',ks:'#7a5630',st:'geri',b:'#8f6a44',uz:.8,goz:'#6b6a5a',yas:.7,gen:.95,cene:1.05,kr:'#1d1d22',t:'#dcae8c'}),
 dooy:TK('#3a342f',{pn:'#3a3632',sac:'#7a5a3c',ks:'#7a5630',st:'geri',b:'#8f6a44',uz:.8,goz:'#6b6a5a',yas:.7,gen:.95,cene:1.05,kr:'#1d1d22',t:'#dcae8c',e:'defter',tut:'tuy'}),
 dop:{g:'palto',c:'#2f2b2a',at:'#6b5a4a',sac:'#7a5a3c',ks:'#7a5630',st:'geri',b:'#8f6a44',uz:.8,goz:'#6b6a5a',yas:.7,gen:.95,t:'#dcae8c',h:'silindir',hc:'#1f1b1a'},
 dosn:TK('#2a2728',{pn:'#2a2728',sac:'#8a7460',ks:'#7a5e44',st:'geri',b:'#a08a6e',uz:1,goz:'#6b6a5a',yas:1,gen:.93,cene:1.05,kr:'#15151a',t:'#dcb294',el:'konus'}),
 dosny:{g:'palto',c:'#4a4038',gm:'#efe9da',sac:'#8a7460',ks:'#7a5e44',st:'geri',b:'#a08a6e',uz:1,goz:'#6b6a5a',yas:1,gen:.93,cene:1.05,t:'#e0bca0',e:'kitap'},
 nekrasov:TK('#4a4238',{pn:'#5a544a',sac:'#4a3424',st:'kisa',by:'orta',b:'#4a3424',uz:.25,kr:'#6b2a2a',el:'konus'}),
 grigor:TK('#5a6a5a',{pn:'#4a4a44',sac:'#2f2018',st:'dalga',by:'orta',kr:'#2a3a5a'}),
 jandarma:{g:'ceket',c:'#6f93b0',pn:'#4a5f74',gm:'#6f93b0',sac:'#3a2818',by:'palabiyik',ek:[['apolet','#dfe3e6'],['kayis'],['kepe','#4a6a86'],['cizme']]},
 kazaskir:{g:'ceket',c:'#34503f',pn:'#3a4a42',gm:'#34503f',sac:'#3a2818',by:'orta',ek:[['apolet','#a8342f','#a8342f'],['kayis'],['kepe','#2a4234'],['cizme']],tut:'tufek'},
 mkefen:{g:'elbise',c:'#efece2',sac:'#4a3424',st:'kisa',by:'orta',t:'#dcae8c'},
 mahk:{g:'ceket',c:'#8a877e',pn:'#77746a',gm:'#a8a290',sac:'#3a2818',st:'kisa',b:'#4a3424',uz:.8,t:'#c99a76',ek:[['mahkumb']]},
 aley:{g:'ceket',c:'#8a877e',pn:'#77746a',gm:'#a8a290',sac:'#1c1410',st:'kisa',by:'ince',t:'#c8946a',ek:[['mahkumb']],e:'kitap'},
 cokan:{g:'ceket',c:'#3f5a48',pn:'#3a4a5a',gm:'#3f5a48',sac:'#15100e',ks:'#15100e',st:'geri',by:'ince',t:'#d6a070',gen:1.08,goz:'#2a1a10',ek:[['apolet','#d9b04a','#a8342f'],['cizme']]},
 tobol:KB('#4a4450',{sac:'#5a4636',w:.42,ek:[['sal','#a89a84'],['baslik','#3a3640']],tut:'kitap'}),
 rask:{g:'palto',c:'#6b5a44',pn:'#4a443a',gm:'#d9d0bc',sac:'#4a2f1c',st:'dalga',goz:'#2f2418',t:'#e0b496',gen:.95,h:'silindir',hc:'#5a5040'},
 raskb:{g:'palto',c:'#6b5a44',pn:'#4a443a',gm:'#d9d0bc',sac:'#4a2f1c',st:'dalga',goz:'#2f2418',t:'#e0b496',gen:.95},
 sonya:KB('#7a8a9a',{sac:'#c79a5a',goz:'#4f7fb0',w:.38,ek:[['sal','#5a7a4a']],tut:'mum'}),
 sonya2:KB('#7a8a9a',{sac:'#c79a5a',goz:'#4f7fb0',w:.38,ek:[['sal','#5a7a4a']]}),
 snit:KB('#3f4a5a',{sac:'#6b4a2c',goz:'#6b7a8a',w:.46,ek:[['dusk']]}),
 snity:{g:'elbise',c:'#3f4a5a',kadin:1,sac:'#6b4a2c',st:'topuz',goz:'#6b7a8a',t:'#e6b898',e:'defter',tut:'tuy'},
 alyos:{g:'gomlek',gm:'#c8d2da',pn:'#4a5a6a',sac:'#b0824a',st:'kisa',boy:.55,t:'#ecc4a4',ek:[['bluz','#c8d2da']]},
 kar1:{g:'ceket',c:'#5a2f2f',pn:'#3a3a40',gm:'#f3efe6',kr:'#1d1d22',sac:'#2f2018',st:'dalga',by:'orta'},
 kar2:TK('#2f3a4a',{sac:'#3a2a1c',st:'geri',gz:1,kr:'#6b2a2a'}),
 kar3:{g:'palto',c:'#26242a',gm:'#26242a',sac:'#8a5a34',st:'uzun',t:'#e6b898'},
 yasrus:{g:'palto',c:'#3a3632',at:'#8a8276',sac:'#3a2818',st:'kisa',b:'#4a3424',uz:.4,h:'kalpak',hc:'#3a2c22'},
 yaskad:KB('#3a3a44',{sac:'#3a2818',w:.42,ek:[['sal','#6b5a5a']],h:'ortu',hc:'#4a4450'}),
 ogren:{g:'palto',c:'#3f4a5a',at:'#7a3a34',sac:'#5a3820',st:'dalga',h:'kasket',hc:'#3a4452'},
 // Tolstoy
 tcc:{g:'gomlek',gm:'#dfe3da',pn:'#5a6a7a',sac:'#8a5a30',st:'kisa',boy:.62,t:'#e6b898',ek:[['bluz','#dfe3da']]},
 tcb:{g:'gomlek',gm:'#a8b8a0',pn:'#5a5a4a',sac:'#6b4426',st:'kisa',boy:.78,t:'#e6b898',ek:[['bluz','#a8b8a0']],tut:'yesil'},
 tog:{g:'ceket',c:'#3f4a40',pn:'#4a5460',gm:'#efe9da',sac:'#4a3220',ks:'#3a2618',st:'kisa',kas:1.3,goz:'#6b7a82',t:'#dcaa84',e:'kitap',burun:1.15,kr:'#2a2a30'},
 tos:{g:'ceket',c:'#4a5648',pn:'#5a6470',gm:'#4a5648',sac:'#4a3220',ks:'#3a2618',st:'kisa',by:'pos',kas:1.4,burun:1.15,goz:'#6b7a82',t:'#d8a47e',ek:[['apolet','#d9b04a','#7a2420'],['cizme']]},
 tosy:{g:'ceket',c:'#4a5648',pn:'#5a6470',gm:'#4a5648',sac:'#4a3220',ks:'#3a2618',st:'kisa',by:'pos',kas:1.4,burun:1.15,goz:'#6b7a82',t:'#d8a47e',ek:[['apolet','#d9b04a','#7a2420'],['cizme']],e:'defter',tut:'tuy'},
 too:{g:'gomlek',gm:'#8f8a7c',pn:'#4a463e',sac:'#3a2818',ks:'#2f2016',st:'geri',b:'#3f2c1c',uz:1.1,kas:1.6,burun:1.2,goz:'#6b7a82',yas:.4,t:'#dcaa84',ek:[['bluz','#8f8a7c'],['cizme']]},
 tooy:{g:'gomlek',gm:'#8f8a7c',pn:'#4a463e',sac:'#3a2818',ks:'#2f2016',st:'geri',b:'#3f2c1c',uz:1.1,kas:1.6,burun:1.2,goz:'#6b7a82',yas:.4,t:'#dcaa84',e:'defter',tut:'tuy'},
 toy:{g:'gomlek',gm:'#dcd6c6',pn:'#4a463e',sac:'#e4e1d8',ks:'#cfcbc0',st:'kel',b:'#eceae2',uz:2,kas:1.9,burun:1.25,goz:'#6b7a82',yas:1,t:'#dcae8c',ek:[['bluz','#dcd6c6'],['cizme'],['yan','#e4e1d8']]},
 toyy:{g:'gomlek',gm:'#dcd6c6',pn:'#4a463e',sac:'#e4e1d8',ks:'#cfcbc0',st:'kel',b:'#eceae2',uz:2,kas:1.9,burun:1.25,goz:'#6b7a82',yas:1,t:'#dcae8c',e:'defter',tut:'tuy',ek:[['yan','#e4e1d8']]},
 top_:{g:'palto',c:'#4a4038',at:'#8a8276',sac:'#e4e1d8',ks:'#cfcbc0',st:'kel',b:'#eceae2',uz:2,kas:1.9,burun:1.25,goz:'#6b7a82',yas:1,t:'#dcae8c',h:'kalpak',hc:'#3a3028',e:'baston',ek:[['cizme']]},
 toh:{g:'gomlek',gm:'#efe9da',pn:'#dcd6c6',sac:'#e4e1d8',ks:'#cfcbc0',st:'kel',b:'#eceae2',uz:2,kas:1.9,burun:1.25,yas:1,t:'#e2bca0',ek:[['yan','#e4e1d8']]},
 sofya:KB('#5a6a8a',{sac:'#3a2818',goz:'#2f2418',w:.5,ek:[['dusk']]}),
 sofyay:{g:'elbise',c:'#5a6a8a',kadin:1,sac:'#3a2818',st:'topuz',goz:'#2f2418',t:'#e6b898',e:'defter',tut:'tuy'},
 sofyas:KB('#2f2f38',{sac:'#b0aaa0',yas:1,w:.42,ek:[['sal','#4a4a52'],['baslik','#2a2a30']]}),
 sasa:KB('#4a5a52',{sac:'#5a3a24',w:.4,ek:[['sal','#6b6258']]}),
 kcoc1:{g:'gomlek',gm:'#c86a4a',pn:'#5a5a5a',sac:'#c79a5a',st:'kut',boy:.62,t:'#e6b898',ek:[['bluz','#c86a4a']]},
 kcoc2:{g:'gomlek',gm:'#6a8aa8',pn:'#5a4a3a',sac:'#8a5a30',st:'kut',boy:.66,t:'#e6b898',ek:[['bluz','#6a8aa8']]},
 kkiz:{g:'elbise',c:'#a8445a',kadin:1,sac:'#a8743a',boy:.64,t:'#ecc4a4',h:'ortu',hc:'#efe3c4'},
 mujik:{g:'gomlek',gm:'#b9a580',pn:'#5f574a',b:'#7a6248',uz:.9,sac:'#6b5238',st:'kut',yas:.6,ek:[['bluz','#b9a580'],['cizme','#8a6a42']]},
 mujik2:{g:'gomlek',gm:'#a8685a',pn:'#4f4a44',b:'#3a2818',uz:.7,sac:'#3a2818',st:'kut',ek:[['bluz','#a8685a'],['cizme','#3a2a1c']]},
 babus:{g:'elbise',c:'#7a3a3a',kadin:1,h:'ortu',hc:'#d9c9a2',yas:.7,ek:[['onluk','#efe6d0',.3]]},
 andrey:{g:'ceket',c:'#efece2',pn:'#dfe3e6',gm:'#efece2',sac:'#2f2018',st:'kisa',t:'#e0b492',ek:[['apolet','#d9b04a','#7a2420'],['cizme']]},
 pier:{g:'palto',c:'#3f5a48',pn:'#d9cfb8',gm:'#f3efe6',gz:1,sac:'#7a5230',st:'dalga',gen:1.12,h:'silindir',hc:'#e6dfcf',ek:[['cizme']]},
 napo:{g:'palto',c:'#9a9a96',pn:'#efece2',gm:'#efece2',sac:'#2f2018',st:'kisa',boy:.94,ek:[['cizme'],['iki']]},
 annak:KB('#1f1d24',{sac:'#1f1612',goz:'#3a3a34',w:.52,ek:[['kurk','#2a2420'],['tuys']]}),
 vronski:{g:'palto',c:'#8a8f94',pn:'#3a4a5a',gm:'#8a8f94',sac:'#1f1612',st:'kisa',by:'orta',ek:[['apolet'],['kepe','#dfe3e6'],['cizme']]},
 murat:{r:'#3a3a42',c:'#2a2a30',b:'#5a2f1a',uz:.4,h:'kalpak',hc:'#d9d2c2',s:'#cfd4d9',t:'#c99068'},
 istasyon:{g:'ceket',c:'#3a4a42',pn:'#2f3430',gm:'#3a4a42',sac:'#4a3424',b:'#5a4030',uz:.4,ek:[['apolet','#cfd4d9','#a8342f'],['kepe','#a8342f'],['cizme']]},
 doktor:{g:'palto',c:'#3a3a40',sac:'#8a8276',st:'kisa',b:'#a09888',uz:.4,gz:1,h:'bere',hc:'#2a2a2f',e:'valiz'},
 gazet:TK('#6b5f4c',{sac:'#3a2818',st:'kisa',by:'orta',e:'defter',h:'hasir',hc:'#6b5f4c'}),
 // Victor Hugo
 hcc:{g:'gomlek',gm:'#5a7a9a',pn:'#d9d0bc',sac:'#c79a5a',st:'dalga',boy:.62,t:'#ecc4a4',ek:[['dus']]},
 hgen:{g:'ceket',c:'#2f4470',pn:'#efece2',gm:'#efece2',sac:'#3a2818',st:'kisa',by:'orta',ek:[['apolet','#d9b04a','#a8342f'],['cizme'],['iki']]},
 hann:{g:'elbise',c:'#efe3cf',kadin:1,sac:'#5a3820',st:'topuz',t:'#e6b898',s:'#a8445a',ek:[['sal','#a8445a']]},
 hug:TK('#3a2f2a',{pn:'#6b6a62',gm:'#f3efe6',sac:'#6b4a2c',st:'dalga',uz:0,goz:'#5a4a36',gen:1.04,kr:'#15151a',t:'#e6bc9c',yel:1}),
 hugy:TK('#3a2f2a',{pn:'#6b6a62',sac:'#6b4a2c',st:'dalga',goz:'#5a4a36',gen:1.04,kr:'#15151a',t:'#e6bc9c',e:'defter',tut:'tuy'}),
 hum:{g:'palto',c:'#2f2b2e',gm:'#f3efe6',sac:'#5a4636',st:'geri',goz:'#5a4a36',gen:1.06,yas:.4,t:'#e0b292',at:'#1d1b20'},
 huo:{g:'ceket',c:'#4a4440',pn:'#4a4440',gm:'#d9d0bc',sac:'#b0a898',ks:'#8a8074',st:'geri',b:'#dcd8ce',uz:.35,by:'pos',goz:'#5a4a36',gen:1.08,yas:.7,t:'#d8a684'},
 huoy:{g:'ceket',c:'#8f3a30',pn:'#4a4440',gm:'#efe9da',sac:'#b0a898',ks:'#8a8074',st:'geri',b:'#dcd8ce',uz:.35,by:'pos',goz:'#5a4a36',gen:1.08,yas:.7,t:'#d8a684',e:'defter',tut:'tuy'},
 huy:TK('#232126',{sac:'#eceae4',ks:'#dcd8ce',st:'kisa',b:'#f2f0ea',uz:.45,by:'pos',goz:'#5a4a36',gen:1.1,yas:1,t:'#dcae90',kr:'#15151a'}),
 adele:KB('#4a5a4a',{sac:'#1f1612',w:.48,ek:[['dusk']]}),
 leop:KB('#e6d9c8',{sac:'#4a2f1c',w:.48,ek:[['sal','#8aa0b8']]}),
 charlv:TK('#34445a',{pn:'#d9d0bc',sac:'#4a2f1c',st:'dalga',kr:'#8a2f2f'}),
 quasi:{g:'gomlek',gm:'#8a4a34',pn:'#5a4a6a',sac:'#a8442a',ks:'#8a3420',st:'kut',gen:1.15,burun:1.3,cene:1.25,kas:2,boy:.86,ek:[['kambur','#8a4a34'],['bluz','#8a4a34']]},
 esme:{g:'elbise',c:'#c8803a',kadin:1,sac:'#1c1410',h:'uzun',t:'#c8906a',goz:'#1f140c',s:'#d9b04a',ek:[['kabarik','#a8324a',.4]],el:'konus'},
 tur1:DB('#4a5a4a','#3a4438','#6b6250',{sac:'#4a3424',b:'#4a3424',uz:.4,h:'bere',hc:'#6b2f2a',ek:[['pelerin','#5a4a34',.5]]}),
 tur2:{g:'elbise',c:'#6a4a6a',kadin:1,h:'ortu',hc:'#efe6d0',ek:[['onluk','#efe6d0',.34]]},
 klasik:TK('#5a4a5a',{sac:'#b0aaa0',st:'kel',yas:.9,gz:1,kr:'#2a2a30',ek:[['yan','#cfcabf']]}),
 roman:TK('#a8342f',{pn:'#5a6a6a',gm:'#f3efe6',sac:'#3a2416',st:'uzun',by:'ince',b:'#3a2416',uz:.3}),
 valj:{g:'ceket',c:'#b0742f',pn:'#4a5f8a',gm:'#d9cbb0',sac:'#3a2c20',st:'kisa',b:'#3a2c20',uz:.9,t:'#c89470',gen:1.06,ek:[['canta'],['cizme','#5a4430']],h:'kasket',hc:'#6b5a40'},
 valj2:{g:'palto',c:'#c9a24a',pn:'#4a443a',gm:'#f3efe6',sac:'#d9d5cc',st:'kisa',by:'orta',yas:.6,t:'#d8a684',gen:1.06,h:'silindir',hc:'#2a2624'},
 piskop:{g:'elbise',c:'#4a2f5a',sac:'#f2f0ea',st:'kel',yas:1,t:'#e2b898',s:'#8a4a8a',ek:[['yan','#f2f0ea'],['hacs']],tut:['samdan','-samdan']},
 cos:{g:'elbise',c:'#8a7f6c',kadin:1,sac:'#a8743a',boy:.6,t:'#e6c0a4',h:'ortu',hc:'#b0a48c',tut:'kova'},
 cos2:{g:'elbise',c:'#3a3a44',kadin:1,sac:'#a8743a',st:'topuz',boy:.6,t:'#ecc4a4',ek:[['dusk']]},
 gavr:{g:'ceket',c:'#6b6450',pn:'#8a5a3a',gm:'#d9cbb0',sac:'#c08a4a',st:'dalga',boy:.72,h:'kasket',hc:'#4a4438',t:'#e6b898',at:'#a8342f'},
 enj:{g:'ceket',c:'#8f2b2b',pn:'#d9cbb0',gm:'#f3efe6',sac:'#d9b06a',st:'dalga',kr:'#15151a',t:'#ecc4a4',tut:'tufek'},
 isyan:{g:'gomlek',gm:'#e6dfcf',pn:'#4a5a6a',as:'#6b4a2c',sac:'#3a2818',st:'kisa',by:'orta',h:'kasket',hc:'#3a3a3a',tut:'tufek'},
 javer:{g:'palto',c:'#2a2c30',gm:'#2a2c30',sac:'#2a2420',st:'geri',by:'pos',b:'#2a2420',uz:.25,h:'silindir',hc:'#1d1d20',e:'baston'},
 parisa:TK('#3f3a3a',{pn:'#5a5a5a',sac:'#3a2818',by:'orta',h:'silindir',hc:'#1f1d1f',kr:'#3a3a5a'}),
 parisk:KB('#5a5a72',{sac:'#3a2818',w:.44,ek:[['dusk'],['tuys']]}),
 parisi:{g:'ceket',c:'#5a6a7a',pn:'#4a4a44',gm:'#d9cbb0',sac:'#5a3a24',by:'orta',h:'kasket',hc:'#4a4a52'},
 tcoc1:{g:'gomlek',gm:'#8a6a5a',pn:'#4a4a4a',sac:'#a8743a',st:'kisa',boy:.6,t:'#e6b898',as:'#3a2c20'},
 tcoc2:{g:'elbise',c:'#6a7a5a',kadin:1,sac:'#6b4426',st:'topuz',boy:.6,t:'#e6b898',ek:[['onluk','#efe6d0',.3]]},
 tcoc3:{g:'gomlek',gm:'#6a7a8a',pn:'#5a4a3a',sac:'#c79a5a',st:'kisa',boy:.66,t:'#e6b898'},
 // Goethe
 gcc:RC('#6a8a7a',{yel:'#e6dcc4',pn:'#4a5a52',sac:'#6b4a2c',st:'geri',boy:.64,ek:[['kuyruk','#6b4a2c']]}),
 gkiz:{g:'elbise',c:'#c88a9a',kadin:1,sac:'#a8743a',st:'topuz',boy:.58,t:'#ecc4a4'},
 gnine:KB('#5a5a6a',{sac:'#eceae4',yas:1,w:.42,ek:[['baslik'],['sal','#d9d0bc']]}),
 gog:RC('#6b4a4a',{yel:'#d9cfb0',pn:'#4a3a3a',sac:'#5a3c24',ks:'#4a3020',st:'geri',burun:1.15,goz:'#3a2416',ek:[['kuyruk','#5a3c24']]}),
 gogk:RC('#6b4a4a',{yel:'#d9cfb0',pn:'#4a3a3a',sac:'#5a3c24',ks:'#4a3020',st:'geri',burun:1.15,goz:'#3a2416',e:'kitap',ek:[['kuyruk','#5a3c24']]}),
 gow:RC('#3a5f94',{yel:'#e0b43a',pn:'#dcb84a',sac:'#5a3c24',ks:'#4a3020',st:'geri',burun:1.15,goz:'#3a2416',ek:[['kuyruk','#5a3c24'],['cizme','#3a2618']]}),
 werther:RC('#3a5f94',{yel:'#e0b43a',pn:'#dcb84a',sac:'#8a5a30',st:'geri',ek:[['kuyruk','#8a5a30'],['cizme','#3a2618']]}),
 gob:RC('#5a4a3a',{yel:'#efe6d0',pn:'#4a4438',sac:'#5a3c24',ks:'#4a3020',st:'geri',burun:1.15,goz:'#3a2416',e:'defter',tut:'tuy',ek:[['kuyruk','#5a3c24']]}),
 gok:RC('#5a4a3a',{yel:'#efe6d0',pn:'#4a4438',sac:'#5a3c24',ks:'#4a3020',st:'geri',burun:1.15,goz:'#3a2416',tut:'kemik',ek:[['kuyruk','#5a3c24']]}),
 goi:{g:'ceket',c:'#efe9da',pn:'#d9b88a',gm:'#efe6d0',sac:'#5a3c24',ks:'#4a3020',st:'geri',burun:1.15,goz:'#3a2416',t:'#dcaa84',e:'defter',ek:[['pelerin','#f3eee0',.16],['genis','#b0a082'],['corapb']]},
 gom:TK('#2f3038',{pn:'#3a3a42',sac:'#6b5238',ks:'#5a4430',st:'geri',burun:1.15,goz:'#3a2416',yas:.5,gen:1.06,ek:[['yildizn'],['jabo']]}),
 goy:TK('#26262c',{pn:'#26262c',sac:'#dcd8d0',ks:'#a8a094',st:'geri',burun:1.18,goz:'#3a2416',yas:1,gen:1.06,t:'#deb296',ek:[['yildizn'],['jabo']]}),
 goyy:{g:'palto',c:'#6b5f52',pn:'#4a4440',gm:'#f3efe6',sac:'#dcd8d0',ks:'#a8a094',st:'geri',burun:1.18,goz:'#3a2416',yas:1,gen:1.06,t:'#deb296',e:'defter',tut:'tuy'},
 goyp:{g:'palto',c:'#4a4a42',gm:'#f3efe6',sac:'#dcd8d0',ks:'#a8a094',st:'geri',burun:1.18,goz:'#3a2416',yas:1,gen:1.06,t:'#deb296',h:'silindir',hc:'#3a3830',e:'baston'},
 herder:RC('#26262c',{yel:'#26262c',pn:'#26262c',sac:'#b0a898',st:'geri',yas:.3,ek:[['kuyruk','#b0a898']],e:'kitap'}),
 lotte:KB('#f0ebe0',{sac:'#8a5a30',goz:'#4f7fb0',w:.46,s:'#e08a9a',ek:[['kurdeler']],tut:'somunc'}),
 kestner:RC('#6b6250',{yel:'#b0a890',sac:'#3a2818',st:'geri',ek:[['kuyruk','#3a2818']]}),
 dukk:RC('#3a5a4a',{yel:'#e6d9a8',pn:'#d9cfb0',sac:'#d9d2c4',st:'geri',gen:1.06,ek:[['kuyruk','#d9d2c4'],['yildizn'],['cizme']]}),
 stein:KB('#e6e0d4',{sac:'#2f2018',w:.5,ek:[['sal','#8a9ab0']]}),
 schil:{g:'palto',c:'#6b4a3a',pn:'#d9cfb0',gm:'#f3efe6',sac:'#b0743a',ks:'#a8683a',st:'uzun',burun:1.25,gen:.92,t:'#ecc6ac',goz:'#4f7fb0',ek:[['cizme','#3a2c20']],el:'konus'},
 napog:{g:'ceket',c:'#34503f',pn:'#efece2',gm:'#efece2',sac:'#2f2018',st:'kisa',boy:.95,gen:1.06,ek:[['apolet','#d9b04a','#a8342f'],['cizme'],['yildizn']]},
 hafiz:{r:'#efe6d0',c:'#2f6a5a',b:'#8a8276',h:'sarik',hc:'#f6f0e0',hk:'#2f6a5a',uz:1.1,e:'kitap',t:'#cf9870'},
 mari:KB('#a8445a',{sac:'#3a2416',w:.36,ek:[['sal','#efe3c4']]}),
 faust:{g:'elbise',c:'#3a2f3f',sac:'#a09888',ks:'#8a8074',st:'kut',b:'#a8a094',uz:1.2,yas:.9,s:'#8a6a3a',h:'bere',hc:'#2a2430',ek:[['pelerin','#2a2430',.1]]},
 faustg:DB('#7a2f3a','#4a2f3a','#3a2a34',{sac:'#4a3220',st:'dalga',by:'orta',b:'#4a3220',uz:.25,ek:[['koruk'],['pelerin','#3a1f2a',.6],['tuy','#f4efe2']],h:'bere',hc:'#3a1f2a'}),
 mefi:DB('#a82420','#7a1a18','#8f201c',{sac:'#15100e',st:'geri',by:'palabiyik',gen:.9,cene:1.2,burun:1.25,t:'#d8a888',ek:[['keci','#15100e',.07],['pelerin','#15100e',.2,'#a82420'],['tuy','#15100e'],['kilic']],h:'bere',hc:'#a82420'}),
 gret:KB('#7a94b8',{sac:'#d9b06a',h:'uzun',goz:'#4f7fb0',w:.4,ek:[['onluk','#f2eddd',.4]],tut:'gul'}),
 oduncu:RC('#5a5a44',{yel:'#8a7a5a',sac:'#8a8276',st:'kisa',b:'#a09888',uz:.4,yas:.8,ek:[['cizme','#3a2c20']]})
});
Object.assign(EK,{dusk:()=>[[kumas([[1.45,.165,.012],[1.5,.12,.006],[1.53,.1,0]],9,.006,{bas:.85}),'#f6f1e6'],[KR(.016,1,1,.6),'#c9a24a',0,1.475,.135]],
 iki:()=>[[mv(KR(.27,1.25,.62,.42,18,9),0,1.985,-.02),'#1d1b20'],[mv(B(.04,.1,.015),.09,2.02,.105,-.1),'#c8382e'],[mv(B(.56,.014,.24),0,1.9,-.01),'#1d1b20']],
 kurk:c=>[[kumas([[1.28,.29,0],[1.4,.24,0],[1.5,.15,0]],23,.02,{a0:.25,a1:6.03,bas:.86}),c],[mv(KR(.1,1.3,.8,.9,12,9),0,1.03,.3),c]],
 tuys:()=>[[mv(new T3.CylinderGeometry(.13,.17,.07,18),0,1.985,-.03,-.15),'#26232a'],[mv(KR(.07,.6,.5,1.5,8,6),.09,2.03,-.06,0,.3),'#8a5a7a']],
 hacs:()=>[[B(.02,.13,.012),'#e9d08a',0,1.26,.215],[B(.08,.02,.013),'#e9d08a',0,1.28,.215]],
 corapb:()=>bk(.084,'#f2eee2',.92),
 jabo:()=>[[kumas([[1.47,.128,.006],[1.56,.118,.004]],3,.002,{bas:.95}),'#fbf8ef'],[mv(KR(.045,1.3,.7,.5,9,7),0,1.47,.13),'#fbf8ef'],[mv(KR(.035,1,1.5,.5,9,7),0,1.4,.15),'#f4f0e4']],
 kurdeler:()=>[...[-1,1].map(x=>[mv(KR(.035,1,.7,.7,8,6),x*.21,1.33,.05),'#e07a90']),[mv(KR(.04,1.3,.7,.5,8,6),0,1.4,.16),'#e07a90']]});
EL.kese=([x,y,z])=>[[KR(.085,1,.95,1,11,8),'#8a5a2e',x,y+.05,z+.04],[KR(.05,1,.5,1,9,6),'#6b4426',x,y+.14,z+.04],...AR(5,i=>[[mv(new T3.CylinderGeometry(.026,.026,.008,10),x-.05+i*.025,y+.13+i%2*.012,z+.12,.5+i),'#f0c64a']])];
EL.somunc=([x,y,z])=>[[KR(.12,1.3,.8,1,13,9),'#b9783a',x+.05,y+.07,z+.06],[mv(B(.01,.13,.13),x+.19,y+.07,z+.06),'#f0dcb4']];
/* ---- mekânlar ve eşya (kişi 3,5 birim boyunda: 1 m = 2 birim) ---- */
const pen=(x,y,w,h,z,cam='#bcd6e2',cer='#e6dcc4',bol=2)=>[[B(w+.3,h+.3,.14),cer,x,y,z],[B(w,h,.16),cam,x,y,z+.01],...AR(bol-1,i=>[[B(.07,h,.2),cer,x-w/2+w*(i+1)/bol,y,z]]),...AR(2,i=>[[B(w,.07,.2),cer,x,y-h/2+h*(i+1)/3,z]]),[B(w+.5,.12,.34),cer,x,y-h/2-.18,z+.06]],
kap=(x,z,w=1.9,h=4.1,c='#6b4628')=>[[B(w+.36,h+.18,.16),ton(c,.75),x,h/2+.05,z],[B(w,h,.2),c,x,h/2,z+.01],...[.27,.71].flatMap(q=>[-.25,.25].map(u=>[B(w*.36,h*.34,.06),ton(c,1.18),x+u*w,h*q,z+.11])),[KR(.07),'#c9a24a',x+w*.38,h*.47,z+.16]],
tab=(x,y,w,h,z,c)=>[[B(w+.18,h+.18,.1),'#a8843f',x,y,z],[B(w,h,.12),c,x,y,z+.01],[B(w*.8,h*.24,.13),ton(c,.7),x,y-h*.24,z+.012]],
ODA={ // d duvar, a alt kaplama, z döşeme, k kiriş, t tavan süsü
 londra:{d:'#d9cdb0',k:'#4a3322',z:'#8a6844',a:0,s:-4.6,p:[[2.6,3.7,1.9,2,3]],kp:5},
 madrid:{d:'#e6dcc6',k:'#5a3f28',z:'#a8623f',kare:1,s:0,p:[[2.9,3.8,1.5,2.2,2]],kp:-5},
 zindan:{d:'#8a8272',k:0,z:'#6b6456',tas:1,p:[[1.6,4.9,1.5,1,1]],dm:1},
 tavan:{d:'#a8a07a',k:'#6b5a40',z:'#8a7050',s:0,p:[[2.2,3.9,1.6,2.4,2]],kp:-4.8,cam:'#dfe6ee'},
 calisma:{d:'#6f7f6a',a:'#4a3526',z:'#6b4a30',ts:'#d9cfb8',s:-4.7,p:[[2.9,3.7,1.7,2.9,2]],cam:'#2a3550',tb:[[-1.2,4.5,1.3,1.5,'#4a4438']],kp:5.3},
 konak:{d:'#e6e0cc',a:'#cfc4a4',z:'#a8814f',ts:'#f6f1e4',s:5.1,p:[[-3.4,3.7,1.8,3,2],[1.4,3.7,1.8,3,2]],tb:[[-1,4.4,1.1,1.5,'#5a5a44']],kp:0},
 koyokul:{d:'#dfe3d6',a:0,k:'#7a5f40',z:'#a8814f',s:0,p:[[-3.6,3.6,1.8,2.4,2],[3.6,3.6,1.8,2.4,2]],kp:0},
 frank:{d:'#9fb0a4',a:'#e6dfcc',z:'#9a744a',ts:'#f3eee0',s:-4.9,p:[[3.4,3.7,1.7,2.8,2]],tb:[[-.9,4.4,1.2,1.5,'#6b5a44'],[.9,4.5,1,1.2,'#4a5a5a']],kp:5.5},
 weimar:{d:'#a8b89a',a:'#efe8d6',z:'#a88456',ts:'#f6f1e4',s:0,p:[[-3.9,3.7,1.7,2.8,2],[3.9,3.7,1.7,2.8,2]],kp:0,rf:1},
 faust:{d:'#5f5648',k:'#33261a',z:'#4f4030',tas:1,s:0,p:[[2.8,4.1,1.4,2.8,2]],cam:'#3a4a78',kp:5.3,siv:1},
 kilise:{d:'#cfc4a8',z:'#b0a68c',tas:1,s:0,p:[[-4.2,3.9,1.3,3.6,2],[0,4.1,1.9,3.9,3],[4.2,3.9,1.3,3.6,2]],cam:'#d9b86a'},
 hauteville:{d:'#efe9dc',a:'#3a2a20',z:'#8a6a44',ts:'#3a2a20',s:0,cm:1}};
Object.assign(M,{
 edb_cOda:k=>{const o=ODA[k],W=12.8,D=4.3,H=6.5,L=[],zc=o.z;
  if(o.tas||o.kare)for(let i=0;i<13;i++)for(let j=0;j<8;j++)L.push([B(.97,.05,1.05),ton(zc,.88+.24*((i*7+j*5)%5)/4),-6+i*1,.02,-3.7+j*1.08]);else for(let i=0;i<16;i++)L.push([B(.8,.05,8.6),ton(zc,.86+.26*((i*7)%5)/4),-6+i*.8,.02,0]);
  L.push([B(W+.4,.14,8.8),ton(zc,.5),0,-.08,0]);
  const du=(w,x,z,ry)=>{if(o.cm&&!ry)return;L.push([B(w,H,.3),o.d,x,H/2,z,0,ry]);const a=(y,h,c,e)=>L.push([B(w+e*.5,h,.3+e),c,x,y,z,0,ry]);if(o.a){a(.85,1.7,o.a,.08);a(1.74,.12,ton(o.a,1.15),.16)}a(.16,.32,ton(o.a||o.k||o.d,.8),.14);if(o.ts){a(H-.18,.34,o.ts,.3);a(H-.44,.14,o.ts,.16)}
   if(o.tas)for(let i=0;i<Math.floor(w*3.4);i++){const u=((i*.618)%1-.5)*(w-1),v=.5+((i*.377+.2)%1)*(H-1),c=Math.cos(ry),q=Math.sin(ry);L.push([B(.95,.44,.34),ton(o.d,.84+.28*((i*3)%4)/3),x+u*c,v,z-u*q,0,ry])}};
  du(W,0,-D-.15,0);for(const q of[-1,1])du(5.4,q*W/2,-D+2.55,1.5708);
  if(o.k)for(let i=0;i<5;i++){L.push([B(.24,.3,5.3),o.k,-5.2+i*2.6,H-.1,-D+2.6]);if(!o.tas)L.push([B(.24,H,.12),o.k,-5.2+i*2.6,H/2,-D+.04])}if(o.k&&!o.tas)L.push([B(W,.22,.13),o.k,0,2.3,-D+.045]);
  for(const[x,y,w,h,b]of o.p||[])L.push(...pen(x,y,w,h,-D+.06,o.cam,o.siv?'#4a3a2a':o.k||'#f3eee0',b));if(o.siv)L.push([Y(.85,.85,.16,3).rotateX(1.571),'#4a3a2a',2.8,5.9,-D+.05]);
  if(o.dm)for(let i=0;i<5;i++)L.push([Y(.045,.045,1.05,6),'#26241f',1.02+i*.29,4.9,-D+.2]);
  for(const q of o.tb||[])L.push(...tab(q[0],q[1],q[2],q[3],-D+.06,q[4]));
  if(o.kp)L.push(...kap(o.kp,-D+.06,1.8,4.1,o.ts?'#e6dfcf':'#6b4628'));
  if(o.s){const x=o.s,m=o.ts?'#efe9da':'#9a8f7c';L.push([B(2.7,2.9,.8),m,x,1.45,-D+.3],[B(1.6,1.8,.5),'#1d1713',x,.95,-D+.52],[B(3,.2,1.05),ton(m,1.08),x,2.95,-D+.35],[B(2.1,3.4,.5),o.ts?o.d:m,x,4.7,-D+.2],[B(2.2,.1,1.3),'#6f6758',x,.06,-D+.9],[Y(.1,.1,1.1,7).rotateZ(1.571),'#4a2f1a',x,.25,-D+.7],[Y(.09,.09,1,7).rotateZ(1.5),'#5a3a22',x,.4,-D+.62],[KR(.2,1.8,.7,.8),'#ff8a3a',x,.34,-D+.66])}
  if(o.rf)L.push(...M.edb_cRafP(0,-D+.45,4.4,4.6));
  // denize bakan cam oda
  if(o.cm){for(let i=0;i<=8;i++)L.push([B(.1,H-1.6,.12),'#efe9dc',-W/2+i*W/8,1.6+(H-1.6)/2,-D]);for(const y of[1.6,3.9,H])L.push([B(W,.14,.16),'#efe9dc',0,y,-D]);L.push([B(W,1.5,.3),'#3a2a20',0,.75,-D])}
  return birles(L)},
 edb_cRafP:(x,z,w,h)=>{const L=[[B(w,h,.1),'#3f2b1c',x,h/2,z-.3],...[-1,1].map(q=>[B(.14,h,.7),'#5a3d26',x+q*w/2,h/2,z])],n=Math.round(h/.86);for(let i=0;i<=n;i++)L.push([B(w,.09,.7),'#5a3d26',x,.05+i*h/n,z]);const C=['#6b2a22','#34503f','#2f4460','#8a6a3a','#4a2f3f','#9a8458','#3a2c22'];for(let i=0;i<n;i++){let u=-w/2+.12,j=0;while(u<w/2-.2){const a=.1+((i*5+j*7)%5)*.022,b=h/n*(.62+.22*((i*3+j*11)%4)/3);if((i*7+j*3)%13)L.push([B(a,b,.46),C[(i*3+j*5)%7],x+u+a/2,.1+i*h/n+b/2,z-.03],[B(a+.004,.02,.47),'#c9a24a',x+u+a/2,.1+i*h/n+b*.78,z-.03]);u+=a+.015;j++}}return L},
 edb_cRaf:(w='4',h='4.6')=>birles(M.edb_cRafP(0,0,+w,+h)),
 // yazı masası: uz biçim: kâğıt, hokka, mum/lamba, kitaplar
 edb_cMasa:(c='#6b4628',o='mkh')=>{const L=[[B(3.1,.12,1.5),c,0,1.13,0],[B(3.2,.05,1.6),ton(c,1.2),0,1.19,0],[B(2.9,.3,1.3),ton(c,.86),0,.95,0],...[-1,1].flatMap(x=>[-1,1].map(z=>[Y(.07,.05,.95,8),ton(c,.8),x*1.38,.45,z*.6])),...[-.8,.8].map(x=>[KR(.04),'#c9a24a',x,.95,.68])];
  for(let i=0;i<4;i++)L.push([mv(B(.42,.012,.56),-.05+i*.03,1.225+i*.012,.12-i*.02,0,(i-1)*.12),i%2?'#efe6ce':'#f8f2e2']);for(let i=0;i<7;i++)L.push([mv(B(.3,.004,.018),.03,1.275,.3-i*.055,0,.24),'#4a3d30']);
  L.push([Y(.07,.09,.12,10),'#2a2a30',.55,1.27,-.15],[mv(KR(.018,.6,8,1.4,6,6),.58,1.47,-.17,.2,0,-.3),'#f6f1e4']);
  if(/m/.test(o))L.push([Y(.13,.15,.05,14),'#b98f3e',-.85,1.24,-.2],[Y(.035,.04,.42,9),'#f6efdc',-.85,1.46,-.2],[KR(.035,1,2.1,1,8,7),'#ffcf5a',-.85,1.73,-.2]);
  if(/l/.test(o))L.push([Y(.06,.17,.3,12),'#a8823a',-.95,1.35,-.25],[KR(.13,1,.8,1),'#a8823a',-.95,1.5,-.25],[new T3.CylinderGeometry(.14,.33,.3,18,1,true),'#4f9a6a',-.95,1.86,-.25],[KR(.09,1,1.3,1),'#fff0b8',-.95,1.72,-.25]);
  if(/k/.test(o))L.push([mv(B(.5,.11,.36),1.1,1.27,-.25,0,.2),'#6b2a22'],[mv(B(.46,.1,.34),1.12,1.38,-.25,0,-.15),'#34503f'],[mv(B(.42,.09,.32),1.08,1.475,-.25,0,.3),'#8a6a3a']);
  if(/c/.test(o))L.push([Y(.1,.07,.16,12),'#e9e2d0',1,1.3,.3],[Y(.085,.085,.01,12),'#8a4a22',1,1.375,.3]);return birles(L)},
 edb_cKursu:(c='#4a3322')=>birles([[mv(B(1.3,.08,.95),0,2.02,0,.3),c],[B(1.1,.5,.5),ton(c,.9),0,1.7,0],[B(.24,1.6,.24),ton(c,.8),0,.85,0],[B(1,.12,.8),ton(c,.8),0,.08,0],[mv(B(.5,.02,.6),-.1,2.1,.02,.3,.06),'#f8f2e2'],...AR(6,i=>[[mv(B(.36,.006,.02),-.1,2.19-i*.025,-.2+i*.075,.3,.06),'#4a3d30']]),[mv(B(1.3,.1,.06),0,1.9,.47,.3),ton(c,1.2)]]),
 edb_cIsk:(c='#6b4628',m='')=>birles([[B(.92,.1,.85),m||c,0,.72,0],...[-1,1].flatMap(x=>[[B(.1,2.1,.1),c,x*.41,1.05,-.4],[B(.1,.7,.1),c,x*.41,.35,.36]]),[B(.82,.14,.07),c,0,2.02,-.4],...(m?[[B(.74,.86,.1),m,0,1.42,-.38]]:AR(4,i=>[[B(.07,.95,.05),c,-.27+i*.18,1.45,-.4]])),[B(.8,.07,.07),c,0,.3,.36]]),
 edb_cKoltuk:(c='#5f3a34')=>birles([[B(1.4,.5,1.3),c,0,.45,0],[B(1.3,.18,1.1),ton(c,1.12),0,.72,.04],[mv(B(1.4,1.9,.3),0,1.5,-.58,-.12),c],[mv(KR(.72,1,.3,.24),0,2.45,-.69),c],...[-1,1].flatMap(x=>[[B(.24,.5,1.25),c,x*.72,.95,.02],[KR(.15,.9,.9,.6),ton(c,1.12),x*.72,1.2,.64],[B(.12,.24,.12),'#3a2618',x*.6,.11,.52]])]),
 edb_cYatak:(c='#5a3d26',o='#8a3a34')=>birles([[B(2.3,.24,4.3),c,0,.5,0],[B(2.1,.3,4.1),'#efe9da',0,.76,0],[B(2.3,1.9,.16),c,0,1,-2.15],[B(2.3,1.2,.14),c,0,.65,2.15],[mv(KR(.72,1.1,.24,.5,14,8),0,1.02,-1.55),'#fbf8ef'],[B(2.24,.2,2.5),o,0,.92,.75],[B(2.26,.1,.34),'#fbf8ef',0,1.0,-.5],...[-1,1].flatMap(x=>[-1,1].map(z=>[B(.16,.5,.16),c,x*1.05,.25,z*2.05]))]),
 edb_cRanza:()=>birles([...[.75].flatMap(y=>[[B(11,.16,2.4),'#7a5f40',0,y,0],...AR(6,i=>[[mv(KR(.34,1.1,.3,.55,9,6),-4.6+i*1.85,y+.18,-.8),'#a89a7a'],[B(1.5,.06,1.7),['#77705e','#6b6a66','#7a6a50'][i%3],-4.6+i*1.85,y+.11,.2]])]),...AR(7,i=>[[B(.18,.75,.18),'#5a4630',-5.3+i*1.76,.37,1]])]),
 edb_cUzun:(w='5')=>{const q=+w;return birles([[B(q,.12,1.5),'#8a6844',0,1.16,0],...[-1,1].map(x=>[B(.2,1.1,1.2),'#6b4f32',x*(q/2-.5),.56,0]),...[-1,1].flatMap(z=>[[B(q,.1,.5),'#7a5a3a',0,.68,z*1.35],...[-1,1].map(x=>[B(.14,.62,.4),'#6b4f32',x*(q/2-.6),.32,z*1.35])]),...AR(Math.floor(q*1.1),i=>[-1,1].flatMap(z=>{const x=-q/2+.5+i*.9;return[[Y(.15,.1,.11,12),'#e6dcc4',x,1.28,z*.42],[Y(.13,.13,.01,12),'#b8703a',x,1.335,z*.42]]})),...AR(3,i=>[[KR(.17,1.3,.7,1),'#b9783a',-q/4+i*q/4,1.33,0]])])},
 edb_cFener:()=>birles([[Y(.16,.22,.4,10),'#26282c',0,.2,0],[Y(.06,.09,4.6,9),'#2f3238',0,2.5,0],[B(.7,.06,.06),'#2f3238',0,4.5,0],[new T3.CylinderGeometry(.27,.17,.6,6),'#ffe2a0',0,5.15,0],[KON(.34,.3,6),'#26282c',0,5.6,0],[KR(.06),'#26282c',0,5.8,0]]),
 // kukla tiyatrosu
 edb_cKukla:()=>birles([[B(2.9,1.4,1),'#5a6f8a',0,.7,0],[B(2.9,.1,1.1),'#c9a24a',0,1.42,0],[B(.3,2.2,1),'#8f2b2b',-1.3,2.5,0],[B(.3,2.2,1),'#8f2b2b',1.3,2.5,0],[B(3.1,.5,1.1),'#a8342f',0,3.7,0],[mv(new T3.CylinderGeometry(1,1,.3,3).rotateX(-1.571).scale(1.3,.6,1),0,4.2,.2),'#c9a24a'],[B(2.3,2.1,.06),'#8fb0c4',0,2.5,-.45],[B(2.3,.5,.08),'#6f8f5a',0,1.7,-.42],[B(.6,.9,.09),'#9a8a74',.6,2.1,-.4],...[[-.5,'#c8a03a','#3a2416'],[.35,'#7a3a5a','#c79a5a']].flatMap(([x,c,q])=>[[KON(.17,.55,9),c,x,1.78,.12],[KR(.11),'#e2b492',x,2.13,.12],[KR(.115,1,.7,1),q,x,2.18,.1],[B(.34,.06,.06),c,x,1.93,.14],[Y(.006,.006,1.3,4),'#d9d0bc',x-.08,2.85,.12],[Y(.006,.006,1.3,4),'#d9d0bc',x+.08,2.85,.12]])]),
 edb_cSemaver:()=>birles([[Y(.15,.2,.12,12),'#b98a34',0,.06,0],[KR(.24,1,1.3,1,14,11),'#d9a83f',0,.42,0],[Y(.12,.1,.18,12),'#b98a34',0,.8,0],[KR(.11,1,.8,1),'#efe9da',0,.95,0],[Y(.03,.03,.16,7).rotateX(1.571),'#b98a34',0,.3,.27],...[-1,1].map(x=>[mv(TO(.08,.018,10),x*.27,.45,0),'#b98a34'])]),
 // Globe: sahne, iki boyalı direk, göklük, giyinme evi, üç katlı galeri
 edb_cGlobe:()=>{const L=[];const R=12,n=20;for(let i=0;i<n;i++){const a=i/n*6.2832+.157,zz=-Math.cos(a),xx=Math.sin(a);if(zz>.25)continue;const on=zz<-.82;for(let f=0;f<3;f++){const y=f*2.9+.5;L.push([B(3.9,.2,2.3),'#8a6844',xx*(R+.6),y-.1,zz*(R+.6),0,-a+3.1416+0]);if(on)continue;L.push([B(3.9,.85,.14),'#e6dcc0',xx*(R-.4),y+.45,zz*(R-.4),0,-a]);L.push([B(3.9,2.9,.16),'#b9a884',xx*(R+1.8),y+1.3,zz*(R+1.8),0,-a]);L.push([Y(.13,.13,2.9,8),'#4a3322',Math.sin(a+.157)*(R-.35),y+1.35,-Math.cos(a+.157)*(R-.35)])}L.push([mv(B(4.1,.3,3.6),xx*(R+.7),9.3,zz*(R+.7),0,-a,0),'#c2a35a'],[B(4.2,.5,.5),'#a88a48',xx*(R-1),9.1,zz*(R-1),0,-a])}
  L.push([B(11,1.3,6.4),'#6b4a2e',0,.65,-5.6]);for(let i=0;i<14;i++)L.push([B(.77,.06,6.5),ton('#a8814f',.88+.05*(i*3%5)),-5.06+i*.78,1.32,-5.6]);for(let i=0;i<12;i++)L.push([B(.06,1.2,.05),'#4a3322',-5.2+i*.95,.62,-2.38]);
  for(const x of[-3.6,3.6]){L.push([Y(.42,.5,.5,16),'#c9a24a',x,1.6,-3.9],[Y(.33,.36,5.2,18),'#b0503a',x,4.4,-3.9],[Y(.37,.37,.22,18),'#c9a24a',x,4.3,-3.9],[Y(.55,.36,.5,16),'#c9a24a',x,7.1,-3.9])}
  L.push([B(10.4,.35,5.6),'#2f4a7a',0,7.5,-6.2],[mv(B(10.8,.3,3.4),0,8.5,-4.9,.55),'#b0924c'],[mv(B(10.8,.3,3.4),0,8.5,-7.6,-.55),'#b0924c'],...AR(14,i=>[[KR(.1,1,.3,1),'#f0d27a',-4.6+(i%7)*1.5,7.3,-7.6+Math.floor(i/7)*2.6]]),[B(10.4,6.2,.5),'#8a5f3c',0,4.4,-8.8],...[-3.2,3.2].flatMap(x=>[[B(1.9,3.9,.14),'#3a281a',x,3.2,-8.5],[B(1.5,3.5,.18),'#5a3d26',x,3,-8.48]]),[B(2.6,3.9,.2),'#7a2a26',0,3.2,-8.46],[B(9.6,.9,.9),'#a8814f',0,5.7,-8.3],...AR(12,i=>[[Y(.06,.06,.8,7),'#e6d3a0',-4.5+i*.82,5.75,-7.8]]),[B(2.6,1.4,2),'#d9cdb0',0,9.6,-7],[mv(B(1.7,.16,2.3),-.75,10.6,-7,0,0,.6),'#a88a48'],[mv(B(1.7,.16,2.3),.75,10.6,-7,0,0,-.6),'#a88a48'],[Y(.05,.05,2.4,6),'#4a3322',0,12,-7]);return birles(L)},
 edb_cFlama:(c='#a8342f')=>birles([[mv(new T3.PlaneGeometry(1.5,.8,8,1),.75,0,0),c]]),
 // Verona balkonu
 edb_cBalkon:()=>{const L=[[B(9,8.6,.6),'#c98f6a',0,4.3,-1],[B(9.3,.4,1),'#b0744c',0,8.7,-.9],[B(4,.28,1.9),'#e6d9bc',0,3.7,.1],...[-1.5,0,1.5].map(x=>[mv(B(.3,.7,1.1),x,3.25,-.2,-.35),'#cfc0a0']),[B(4.1,.14,.16),'#efe3c8',0,4.95,1],...[-1.98,1.98].map(x=>[B(.14,.14,1.8),'#efe3c8',x,4.95,.1]),...AR(11,i=>[[mv(KR(.1,1,2.2,1,9,9),-1.85+i*.37,4.38,1),'#efe3c8'],[Y(.05,.05,1.1,7),'#efe3c8',-1.85+i*.37,4.4,1]]),[B(1.9,3.3,.2),'#3a2c22',0,5.5,-.7],[Y(.95,.95,.2,20).rotateX(1.571),'#3a2c22',0,7.1,-.7],...[-1,1].map(x=>[B(.22,3.6,.3),'#e6d9bc',x*1.08,5.5,-.66]),...[-3.2,3.2].flatMap(x=>[[B(1,2,.16),'#2f3a44',x,5.6,-.68],[B(1.3,.14,.3),'#e6d9bc',x,4.5,-.6],[B(1.3,.14,.3),'#e6d9bc',x,6.7,-.6]]),[B(1.5,3.2,.2),'#4a3220',2.9,1.6,-.68]];for(let i=0;i<90;i++){const a=i*2.4,x=-3.1+Math.sin(a)*(.35+.5*((i*7%10)/10))+.5*Math.sin(i*.05),y=.2+i*.07;L.push([mv(KR(.2,1,.9,.35,6,5),x,y,-.58,a,0,a),i%3?'#4f7a3f':'#6a9450'])}return birles(L)},
 // yel değirmeni: gövde ve dönen kanat
 edb_cDeg:()=>birles([[Y(1.75,2.05,6,26),'#f0ebdd',0,3,0],[Y(1.8,1.8,.3,26),'#d9cfb8',0,6.1,0],[KON(2,1.9,26),'#5f5040',0,7.2,0],[B(1.2,2.9,.3),'#4a6a8a',0,1.5,1.9],...AR(5,i=>[[B(.36,.42,.3),'#3a3028',Math.sin(i*1.3-2.2)*1.8,4.9,Math.cos(i*1.3-2.2)*1.8,0,i*1.3-2.2]]),[Y(.17,.17,1.6,10).rotateX(1.571),'#5a4028',0,6.3,1.9],[cub([0,6.6,-1.4],[0,.4,-4.6],.12,.14,'#6b4f32')[0],'#6b4f32']]),
 edb_cKanat:()=>birles([[KR(.26),'#4a3322',0,0,.1],...[0,1,2,3].flatMap(i=>{const q=i*1.5708,L=[],ek=(g,c)=>{g.applyMatrix4(new T3.Matrix4().makeRotationZ(q));L.push([g,c])};ek(mv(B(.14,4.9,.12),0,2.45,0),'#5a4028');ek(mv(B(1.05,3.8,.03),.56,2.9,.02),'#efe6cf');for(let j=0;j<7;j++)ek(mv(B(1.1,.05,.07),.56,1.1+j*.6,.03),'#7a5a3a');ek(mv(B(.05,3.8,.07),1.08,2.9,.03),'#7a5a3a');return L})]),
 // kadırga güvertesi (yakın plan)
 edb_cGuverte:(y='')=>{const L=[];for(let i=0;i<9;i++)L.push([B(17,.1,.64),ton('#a8814f',.86+.06*(i*3%5)),0,.0,-2.6+i*.65]);for(const z of[-3.1,3.1]){L.push([B(18,.5,.24),'#7a2f26',0,-.1,z],[B(18,.12,.36),'#c9a24a',0,.2,z]);for(let i=0;i<14;i++)L.push([Y(.06,.06,1,7),'#6b4a2e',-8.2+i*1.26,.6,z]);L.push([B(17.4,.12,.2),'#6b4a2e',0,1.12,z]);for(let i=0;i<14;i++)L.push(cub([-8+i*1.2,.4,z],[-8.5+i*1.2,-1.5,z*2.1],.06,.04,'#b08a58',6),[mv(B(.1,.24,1),-8.6+i*1.2,-1.5,z*2.15,0,0,0),'#b08a58'])}
  L.push([mv(tekneGov(18.5,6.6,2.6),0,-2.5,0),'#6b4228'],[Y(.26,.32,12,12),'#6b4a2e',-1.5,6,-.2],cub([-7,3.5,-.5],[6,11.6,-.5],.16,.1,'#7a5632'),[mv(yelkenU(),-.3,7.2,-.3),'#efe6cf'],[B(3.2,1.1,4.6),'#8a5632',-8,.6,0],[B(3.2,.14,4.8),'#c9a24a',-8,1.2,0],[B(.1,2.8,.1),'#6b4a2e',-9.3,2.4,0]);return birles(L)},
 // sütunlu konak, hastane: gövde, sütunlar, alınlık
 edb_cKonak:(c='#efe9d8',r='#5a7a62',q='0')=>{const L=[[B(15,6.4,5),c,0,3.5,-2.5],[B(15.2,.7,5.2),'#a89c84',0,.35,-2.5],[B(15.4,.35,5.4),'#fbf7ea',0,6.8,-2.5]],ct=new T3.CylinderGeometry(4.6,8.3,1.9,4,1).rotateY(.7854).scale(1.28,1,.5);L.push([mv(ct,0,7.9,-2.5),r],[B(6.6,.5,2.4),'#a89c84',0,.25,1],[B(7,.3,1),'#b8ac94',0,.12,2.5],...[-2.7,-.9,.9,2.7].flatMap(x=>[[Y(.3,.34,5.2,16),'#fbf7ea',x,3.1,1.7],[B(.85,.2,.85),'#fbf7ea',x,5.75,1.7],[B(.85,.2,.85),'#fbf7ea',x,.6,1.7]]),[B(6.8,.6,2.4),'#fbf7ea',0,6.15,.9],[mv(new T3.CylinderGeometry(3.9,3.9,2.3,3).rotateX(-1.571).scale(1,.36,1),0,7.1,.9),c]);
  for(const y of[2.3,5.1])for(const x of[-6.4,-5,-3.9,3.9,5,6.4])if(y<3||1)L.push(...pen(x,y,.72,y<3?1.9:1.2,.02,'#8fa8b4','#fbf7ea'));L.push(...kap(0,.05,1.5,3.6,'#6b4a30'),...[-1.7,1.7].flatMap(x=>pen(x,2.3,.7,1.9,.02,'#8fa8b4','#fbf7ea')));if(q=='1')L.push([B(.06,1.2,.06),'#c9a24a',0,9.4,-2.4],[B(.5,.07,.07),'#c9a24a',0,9.6,-2.4]);return birles(L)},
 // Notre-Dame batı cephesi
 edb_cNotre:()=>{const L=[],C='#c9bea4',Dk='#3a342c';L.push([B(13,12,4),C,0,6,-2],[B(9,10,9),ton(C,.94),0,5,-7.5]);for(const x of[-4.5,4.5]){L.push([B(4,9.5,4),C,x,14,-2],[B(4.4,.5,4.4),ton(C,1.08),x,18.8,-2],...[-.85,.85].flatMap(u=>[[B(.95,6,.3),Dk,x+u,15,.02],[Y(.47,.47,.3,16).rotateX(1.571),Dk,x+u,18,.02],[Y(.1,.1,6.4,8),ton(C,1.1),x+u-.55,15,.16]]),[Y(.1,.1,6.4,8),ton(C,1.1),x+1.4,15,.16],...[-1,1].map(u=>[B(.6,19,.7),ton(C,1.05),x+u*2,9.5,.1])) }
  for(const[x,w,h]of[[-4.5,2.3,4.6],[0,3,5.4],[4.5,2.3,4.6]]){for(let i=0;i<3;i++){const s=1-i*.17;L.push([B(w*s,h*.66,.2),i<2?ton(C,1-.16*i):'#5a4028',x,h*.33,.1+i*.07],[mv(new T3.CylinderGeometry(w*s/2,w*s/2,.2,20).rotateX(1.571).scale(1,1.25,1),x,h*.66,.1+i*.07),i<2?ton(C,1-.16*i):'#8a7a60'])}}
  for(let i=0;i<22;i++)L.push([B(.34,1.15,.24),ton(C,i%2?.8:1.1),-6.1+i*.58,6.7,.1]);L.push([B(13.2,.25,.5),ton(C,1.1),0,5.95,.1],[B(13.2,.25,.5),ton(C,1.1),0,7.45,.1],[Y(1.65,1.65,.3,30).rotateX(1.571),Dk,0,9.6,.05],[TO(1.65,.17,34),ton(C,1.12),0,9.6,.2],[TO(.75,.07,24),ton(C,1.12),0,9.6,.22],...AR(12,i=>[[mv(B(.07,1.6,.1),Math.sin(i*.5236)*.85,9.6+Math.cos(i*.5236)*.85,.2,0,0,-i*.5236),ton(C,1.12)],[KR(.2,1,1,.3),i%2?'#5a7ab0':'#a84a5a',Math.sin(i*.5236+.26)*1.2,9.6+Math.cos(i*.5236+.26)*1.2,.19]]),...[-4.5,4.5].map(x=>[mv(new T3.CylinderGeometry(1.1,1.1,.24,20).rotateX(1.571).scale(1,1.4,1),x,9.4,.05),Dk]));for(let i=0;i<20;i++)L.push([Y(.07,.07,1.3,6),ton(C,1.12),-6.1+i*.64,12.1,.15]);L.push([B(13.3,.3,.7),ton(C,1.1),0,12.9,0],[KON(.5,7,8),'#6f7a80',0,15.5,-7]);return birles(L)},
 // Zafer Takı
 edb_cTak:()=>{const C='#d6cbb0',L=[[B(4,9,5),C,-4,4.5,0],[B(4,9,5),C,4,4.5,0],[B(12,4,5),C,0,11.4,0],[B(12.6,.5,5.6),ton(C,1.06),0,9.3,0],[B(12.6,.5,5.6),ton(C,1.06),0,12.6,0],[mv(new T3.TorusGeometry(2.25,.5,6,22,3.1416),0,7.2,2.4),ton(C,1.08)],[mv(new T3.TorusGeometry(2.25,.5,6,22,3.1416),0,7.2,-2.4),ton(C,1.08)],[B(4.2,2,4.7),C,0,9.9,0]];for(const x of[-4,4])L.push([B(2.6,3.4,.5),ton(C,.88),x,4.2,2.5],...[-.7,0,.7].flatMap((u,i)=>[[B(.4,1.9+i%2*.5,.3),ton(C,1.04),x+u,3.7+i%2*.25,2.78],[KR(.2),ton(C,1.06),x+u,4.95+i%2*.5,2.84],[mv(B(.12,.9,.12),x+u+.2,4.9,2.86,0,0,-.5),ton(C,1.02)]]),[B(2.6,1.5,.2),ton(C,.9),x,7.8,2.5]);return birles(L)},
 edb_cTabut:(c='#4a3220')=>birles([[B(1.1,.5,3.7),c,0,.35,0],[mv(new T3.CylinderGeometry(.4,.6,3.8,4).rotateY(.7854).rotateX(1.571).scale(1.1,.5,1),0,.72,0),ton(c,1.12)],[B(.12,.05,2.2),'#c9a24a',0,.93,-.2],[B(.8,.05,.12),'#c9a24a',0,.93,-.7]]),
 edb_cCenaze:()=>birles([[B(1.8,.18,4.6),'#1d1b1e',0,1.3,0],...[-1,1].flatMap(x=>[-1.4,1.4].flatMap(z=>[[mv(TO(.78,.07,22),x*1,.85,z,0,1.571),'#2a272b'],[mv(Y(.12,.12,.2,9),x*1,.85,z,0,0,1.571),'#3a363b'],...AR(6,i=>[[mv(B(.05,1.5,.05),x*1,.85,z,i*.5236),'#3a363b']])])),...[-1,1].flatMap(x=>[-2,2].map(z=>[Y(.05,.05,2.4,7),'#1d1b1e',x*.8,2.5,z])),[B(1.9,.14,4.5),'#1d1b1e',0,3.7,0],[B(1,.5,3.5),'#5a4230',0,1.65,0],[B(.9,.06,3.6),'#2f2b30',0,1.94,0],[B(.1,.1,3.2),'#2a272b',-.55,1.1,3.7],[B(.1,.1,3.2),'#2a272b',.55,1.1,3.7]]),
 // gar binası ve peron
 edb_cGar:()=>{const L=[[B(13,4.8,4),'#b0603f',0,2.6,-3],[B(13.2,.5,4.2),'#8f8676',0,.3,-3],[mv(B(13.8,.24,2.9),0,5.9,-1.75,.5),'#5a6a62'],[mv(B(13.8,.24,2.9),0,5.9,-4.25,-.5),'#5a6a62'],[B(13,.3,4),'#efe3c8',0,5,-3],...[-5,-2.4,2.4,5].flatMap(x=>pen(x,2.9,1.1,2.1,-.96,'#f0d890','#efe3c8')),...kap(0,-.96,1.6,3.7,'#3f5a4a'),[B(13.6,.16,2.8),'#5a6a62',0,4.35,.4],...[-6,-3,0,3,6].map(x=>[Y(.09,.1,4,9),'#34503f',x,2.1,1.6]),[Y(.5,.5,.16,22).rotateX(1.571),'#f8f3e4',0,5.1,-.7],[TO(.5,.06,22),'#34503f',0,5.1,-.62],[B(.04,.34,.05),'#1d1b1e',.0,5.22,-.6],[B(.26,.04,.05),'#1d1b1e',.1,5.1,-.6]];for(let i=0;i<17;i++)L.push([B(.96,.1,4.6),ton('#8a7050',.86+.05*(i*3%5)),-8+i,.1,.6]);return birles(L)},
 edb_cRay:()=>birles([...AR(34,i=>[[B(.3,.12,2.6),'#5a4430',-16.5+i,.02,0]]),[B(33.5,.14,.12),'#8f9aa2',0,.13,-.95],[B(33.5,.14,.12),'#8f9aa2',0,.13,.95]]),
 // mezarlar
 edb_cMezar:(t='tas')=>birles(t=='yesil'?[[mv(KR(1,1,1,1,20,12).scale(1.05,.42,2.1),0,.1,0),'#5f8a3f'],[mv(KR(1,1,1,1,20,12).scale(1.2,.3,2.3),0,.02,0),'#4f7a35']]:t=='rus'?[[B(2.6,.4,4),'#6a6a70',0,.2,.6],[B(1.9,.5,1.4),'#55555c',0,.6,-.9],[B(1.5,4,1),'#6a6a70',0,2.6,-.9],[B(1.7,.3,1.2),'#55555c',0,4.7,-.9],[B(.14,1.3,.14),'#55555c',0,5.5,-.9],[B(.7,.14,.14),'#55555c',0,5.7,-.9],[mv(KR(.34,1,1.2,1),0,3.5,-.2),'#4a4a50'],[mv(KR(.24,1,1.4,.8),0,3.1,-.12),'#4a4a50'],[mv(KR(.55,1.1,.5,.6),0,2.7,-.3),'#4a4a50'],[B(1,.5,.06),'#c9b27a',0,1.5,-.38]]:t=='slab'?[[B(2.2,.16,4),'#cfc8b6',0,.08,0],[B(1.9,.03,3.7),'#dcd6c6',0,.17,0],...AR(4,i=>[[B(1.4,.012,.07),'#5a5448',0,.19,-.5+i*.24]])]:[[B(1.9,2.5,.34),'#a8a08c',0,1.25,0],[Y(.95,.95,.34,20).rotateX(1.571),'#a8a08c',0,2.5,0],[mv(KR(1,.95,.16,1.8),0,.04,1.9),'#9ab86a'],...AR(4,i=>[[B(1.2,.06,.05),'#6b6454',0,2.3-i*.28,.18]])]),
 edb_cDirek:()=>birles([[Y(.13,.15,4.2,9),'#7a5f40',0,2.1,0],[TO(.17,.04,12).rotateX(1.571),'#cdbb8a',0,2.2,0],[TO(.17,.04,12).rotateX(1.571),'#cdbb8a',0,1.5,0]]),
 edb_cSaban:()=>birles([cub([0,.35,-.2],[-.35,1.9,-1.8],.06,.05,'#7a5632'),cub([0,.35,-.2],[.35,1.9,-1.8],.06,.05,'#7a5632'),cub([0,.5,-.7],[0,1.1,2.6],.08,.06,'#8a6238'),[mv(KON(.25,.9,4),0,.16,.35,1.9),'#8f979e'],cub([-.5,1.2,2.5],[-.55,1.9,5.2],.03,.03,'#5a4028'),cub([.5,1.2,2.5],[.55,1.9,5.2],.03,.03,'#5a4028'),[B(1.1,.08,.08),'#5a4028',0,1.15,2.55]]),
 edb_cSutun:(h='5',k='')=>birles([[B(1.5,.4,1.5),'#d6ccb2',0,.2,0],[Y(.55,.62,+h,16),'#e6ddc6',0,.4+h/2,0],...AR(14,i=>[[B(.07,+h,.07),'#c9bea2',Math.sin(i*.449)*.585,.4+h/2,Math.cos(i*.449)*.585]]),...(k?[[mv(Y(.56,.56,.3,16),.05,.5+ +h,0,.3),'#d6ccb2']]:[[Y(.85,.56,.6,16),'#d6ccb2',0,.7+ +h,0],[B(1.7,.26,1.7),'#e6ddc6',0,1.1+ +h,0]])]),
 edb_cBaskiKagit:()=>birles(AR(9,i=>[[mv(B(.72,.96,.012),-3.2+i*.8,0,Math.sin(i)*.05,.05,0,Math.sin(i*2)*.04),'#f6efdc'],[mv(B(.56,.03,.014),-3.2+i*.8,.3,.01+Math.sin(i)*.05),'#4a3d30'],[mv(B(.56,.34,.014),-3.2+i*.8,-.05,.01+Math.sin(i)*.05),'#a89a84']]).concat([[Y(.015,.015,7.4,5).rotateZ(1.571),'#6b4a2e',0,.5,0]])),
 edb_cYigin:(n='5')=>birles(AR(+n,i=>[[mv(B(.95,.2,.7),Math.sin(i*2)*.06,.1+i*.2,0,0,Math.sin(i*3)*.3),['#6b2a22','#34503f','#2f4460','#8a6a3a','#4a2f3f'][i%5]],[mv(B(.9,.15,.68),.03+Math.sin(i*2)*.06,.1+i*.2,.02,0,Math.sin(i*3)*.3),'#f3ead2']])),
 edb_cKopek:()=>birles([[mv(KR(.34,1,1,1.9,13,10),0,1.05,0),'#1d1a1c'],[mv(KR(.24,1,1,1.1,12,9),0,1.5,.68),'#1d1a1c'],[mv(KR(.14,.9,.8,1.5),0,1.42,.95),'#15120f'],...[-1,1].flatMap(x=>[[mv(KR(.1,.6,1.6,.9),x*.2,1.42,.6),'#15120f'],[KR(.03),'#e8862f',x*.1,1.58,.88],...[-.45,.42].flatMap(z=>[cub([x*.18,.95,z],[x*.19,.05,z+.02],.1,.06,'#1d1a1c'),[mv(KR(.08,1,.6,1.4),x*.19,.05,z+.06),'#15120f']])]),cub([0,1.2,-.6],[0,1.7,-1.05],.08,.05,'#15120f')]),
 edb_cHus:()=>birles([[Y(.05,.07,5,7),'#e9e4d8',0,2.5,0],...AR(9,i=>[[B(.1,.05,.12),'#2a2826',(i%2-.5)*.06,.5+i*.5,.03]]),...AR(46,i=>{const a=i*2.4,r=.3+((i*7)%10)/10*.95;return[[mv(KR(.34,1,.7,1,6,5),Math.cos(a)*r,3.6+((i*3)%11)/11*2.7,Math.sin(a)*r,a,a),['#7fa04a','#93b258','#6a8c3f'][i%3]]]})]),
 edb_cGulum:()=>birles([cub([-.3,.06,0],[.3,.1,.1],.016,.014,'#4f7a3a'),[mv(KR(.13,1,.9,1),.38,.13,.12),'#b8222c'],[mv(KR(.1,1.1,1,1.1),.4,.17,.12),'#d23540'],[mv(KR(.1,1.3,.2,.6),-.02,.1,.12,0,.6),'#5f8a45'],[mv(KR(.09,1.3,.2,.6),.05,.1,-.06,0,-.5),'#5f8a45']]),
 // kasaba kilisesi: taş gövde, kule, sivri külah
 edb_cKilise:()=>{const C='#c4b798',L=[[B(6.2,5,11),C,0,2.5,-3],[mv(B(4.3,.25,11.4),-1.65,6.3,-3,0,0,.72),'#6f6a62'],[mv(B(4.3,.25,11.4),1.65,6.3,-3,0,0,-.72),'#6f6a62'],[mv(new T3.CylinderGeometry(3.6,3.6,10.8,3).rotateX(-1.571).scale(1,.5,1),0,5.9,-3),C],[B(3.2,10,3.2),ton(C,.97),0,5,2.2],[B(3.5,.3,3.5),ton(C,1.1),0,10,2.2],[new T3.ConeGeometry(2.1,7,4).rotateY(.7854),'#77736c',0,13.6,2.2],[B(1.5,2.9,.2),'#4a3322',0,1.45,3.82],[mv(new T3.CylinderGeometry(.75,.75,.2,3).rotateX(-1.571).scale(1.15,1,1),0,3.1,3.82),'#4a3322']];for(const y of[5.6,8.3])L.push([B(.9,1.7,.2),'#33414a',0,y,3.82],[mv(new T3.CylinderGeometry(.52,.52,.2,3).rotateX(-1.571),0,y+1,3.82),'#33414a']);for(const x of[-1,1])for(let i=0;i<4;i++)L.push([B(.2,2.4,1),'#5a7484',x*3.1,2.9,-7.4+i*2.6],[B(.7,4.2,.5),ton(C,.92),x*3.3,2.1,-8.6+i*2.6],[B(.9,.2,3.3),ton(C,1.08),0,0,0]);for(const x of[-1,1])for(const z of[.7,3.7])L.push([B(.5,10.9,.5),ton(C,1.05),x*1.6,5.4,z],[KON(.36,1,4),ton(C,1.05),x*1.6,11.2,z]);return birles(L)},
 edb_cKizak:()=>birles([...[-.8,.8].flatMap(x=>[[B(.12,.14,5),'#5a4028',x,.12,0],[mv(TO(.5,.07,10,1.6),x,.62,2.45,0,-1.571,-1.571),'#5a4028'],...[-1.6,0,1.6].map(z=>[B(.1,.6,.1),'#6b4a30',x,.42,z])]),[B(2,.12,4.4),'#7a5a3a',0,.74,-.2],[B(2,1.2,.14),'#6b4a30',0,1.3,-2.3],...[-1,1].map(x=>[B(.12,.7,3.4),'#6b4a30',x*.95,1.1,-.6]),[mv(KR(.8,1.1,.36,1.5,10,7),0,.95,-.8),'#c9a85a'],[B(1.6,.5,.5),'#5a4a3a',0,1,1.2]]),
 edb_cKagit:()=>birles([[mv(B(.42,.012,.56),0,0,0,.05),'#f8f2e2'],...AR(5,i=>[[B(.3,.004,.018),'#4a3d30',0,.018,.18-i*.08]])]),
 edb_cSepetk:()=>birles([[Y(1,.86,1.7,16),'#8a6a42',0,.85,0],...AR(5,i=>[[TO(.93+i*.018,.06,20).rotateX(1.571),'#a8854f',0,.2+i*.34,0]]),[mv(KR(.95,1,.3,1),0,1.7,0),'#7a5f42']]),
 edb_cDeve:()=>birles([cub([0,0,0],[.05,1.1,.05],.03,.02,'#5f7a3f'),[KR(.16,1,1.05,1),'#6f8a4a',.05,1.2,.05],...AR(26,i=>{const a=i*2.4;return[[mv(KON(.02,.24,4),.05+Math.cos(a)*.07,1.42,.05+Math.sin(a)*.07,Math.sin(a)*.5,0,-Math.cos(a)*.5),'#b04a8a']]}),...AR(7,i=>[[mv(KR(.05,1,.3,3.4,6,5),Math.sin(i*2.1)*.17,.25+i*.11,Math.cos(i*2.1)*.17,-.4,i*2.1),'#6b8a46']]),cub([.1,0,.1],[-.5,.14,.3],.025,.018,'#5f7a3f'),[mv(KR(.11),-.58,.15,.33),'#6b6a3a']]),
 edb_cBank:()=>birles([...AR(4,i=>[[B(3,.07,.2),'#7a5a3a',0,.74,-.3+i*.22]]),...AR(3,i=>[[mv(B(3,.2,.06),0,1.1+i*.28,-.45-i*.05,-.15),'#7a5a3a']]),...[-1.2,1.2].flatMap(x=>[[B(.1,.74,.8),'#34383c',x,.37,0],[mv(B(.1,1.2,.08),x,1.25,-.5,-.15),'#34383c']])]),
 edb_cValiz:()=>birles([[B(1.5,.95,.5),'#7a4a2a',0,.5,0],[B(1.54,.08,.54),'#3a2012',0,.62,0],...[-.45,.45].map(x=>[B(.09,.98,.54),'#3a2012',x,.5,0]),[mv(TO(.16,.035,12,3.14),0,.98,0),'#3a2012']]),
 edb_cSapka:()=>birles([[new T3.CylinderGeometry(.34,.34,.03,20),'#e6d9a8',0,0,0],[KR(.19,1,.8,1),'#e6d9a8',0,.05,0],[new T3.CylinderGeometry(.195,.195,.06,20),'#5a7ab0',0,.05,0]]),
 edb_cMarti:()=>birles([[mv(KR(.12,1,.9,2.4),0,0,0),'#f4f4f0'],[mv(B(.85,.03,.24),.42,.08,0,0,-.15,.22),'#e6e8ea'],[mv(B(.85,.03,.24),-.42,.08,0,0,.15,-.22),'#e6e8ea'],[mv(KON(.03,.12,5),0,0,.33,1.571),'#e0a03a']]),
 edb_cBayrak:()=>birles([[Y(.05,.06,4.6,7),'#6b4a2e',0,2.3,0],[mv(kumasB(2.2,1.3),1.1,3.9,0),'#c0281f']]),
 edb_cCelenk:()=>birles([...AR(22,i=>{const a=i/22*6.283;return[[mv(KR(.15,1,1,.7,7,6),Math.sin(a)*.55,1+Math.cos(a)*.55,0),['#d8445a','#f0e6d8','#e8b83a','#9a5ab0'][i%4]],[mv(KR(.13,1.2,.5,.5,6,5),Math.sin(a+.14)*.66,1+Math.cos(a+.14)*.66,-.05),'#3f6a3a']]}),cub([0,1.2,-.1],[0,0,-.7],.04,.04,'#6b4a2e'),[mv(B(.9,.14,.03),0,.55,.1,0,0,.08),'#f4efe0']]),
 edb_cKulube:()=>{const L=[];for(let i=0;i<11;i++)for(const z of[1.9,-2.1])L.push([Y(.25,.25,6.4,8).rotateZ(1.571),ton('#8a6844',.9+.05*(i%4)),0,.3+i*.44,z]);for(let i=0;i<11;i++)for(const x of[-2.9,2.9])L.push([Y(.25,.25,4.6,8).rotateX(1.571),ton('#8a6844',.88+.05*(i%4)),x,.42+i*.44,-.1]);L.push([B(6,4.8,3.9),'#4a3624',0,2.4,-.1],[B(1.4,3.7,.3),'#5a3d26',-.9,1.9,2.05],[B(1.6,.14,.3),'#3a2818',-.9,3.82,2.1],...pen(1.4,3.4,.9,1,2.1,'#e8c87a','#5a4028'),[mv(B(4.6,.2,5.6),-1.75,6.1,0,0,0,.66),'#6b5a44'],[mv(B(4.6,.2,5.6),1.75,6.1,0,0,0,-.66),'#6b5a44'],[mv(new T3.CylinderGeometry(3.4,3.4,4.2,3).rotateX(-1.571).scale(1,.72,1),0,5.9,-.1),'#7a5c3c'],[B(2.2,.3,1.1),'#8f8676',-.9,.15,2.7]);return birles(L)},
 edb_cDuvarYazi:()=>birles([[B(1.5,1.1,.1),'#b0905e',0,-.35,-.2],...AR(8,i=>[[B([.9,.6,1,.5,1.1,.8,.9,.7][i],.03,.03),'#2f241a',-.5+[.9,.6,1,.5,1.1,.8,.9,.7][i]/2,.03-i*.11,-.14]])]),
 edb_cArsitrav:()=>birles([[B(8.4,.8,1.7),'#e0d6bd',0,8.1,0],[B(8.8,.3,2),'#d0c5aa',0,8.65,0],...AR(9,i=>[[B(.4,.5,.1),'#c9bea2',-3.8+i*.95,8.1,.88]])]),
 edb_cParca:()=>birles([[mv(B(2.2,.8,1.4),0,.38,0,0,0,.03),'#dcd2b8'],[mv(B(2.3,.16,1.5),0,.78,0,0,0,.03),'#e9e0ca'],...AR(7,i=>[[B(.12,.4,.06),'#c4b99c',-.8+i*.27,.38,.72]])]),
 edb_cLimon:()=>birles([[Y(.13,.18,2,8),'#7a6248',0,1,0],...AR(34,i=>{const a=i*2.4,r=.35+((i*7)%10)/10*.9;return[[mv(KR(.38,1,.8,1,7,6),Math.cos(a)*r,2.3+((i*3)%9)/9*1.7,Math.sin(a)*r,a,a),i%2?'#3f6f35':'#548a42']]}),...AR(16,i=>{const a=i*2.4+.4,r=1.25;return[[KR(.12,1,1.2,1,8,6),'#f2d23a',Math.cos(a)*r,2.1+((i*5)%9)/9*1.6,Math.sin(a)*r]]})]),
 edb_cKure:()=>birles([[Y(.5,.6,.16,16),'#4a3322',0,.08,0],[Y(.09,.14,1.1,9),'#5a3d26',0,.7,0],[KR(.62,1,1,1,20,14),'#c9b27a',0,1.95,0],...[0,1,2,3].map(i=>[mv(KR(.34,1.2,.8,.3,8,6),Math.sin(i*1.6)*.42,1.95+Math.cos(i*2.3)*.25,Math.cos(i*1.6)*.42,0,i*1.6),'#8a8a4a']),[TO(.76,.045,26),'#b98f3e',0,1.95,0],[TO(.76,.045,26).rotateX(1.571),'#b98f3e',0,1.95,0]]),
 edb_cYaprak:()=>birles([[mv(KR(.11,1,.16,.7,6,5),0,0,0),'#c98a3a']]),
 edb_cYelkenli:()=>birles([[mv(tekneGov(5.4,1.5,.8),0,-.3,0),'#8a5a34'],[mv(tekneGov(5,1.2,.1),0,.2,0),'#6b4426'],[Y(.06,.08,4.4,8),'#6b4a2e',.4,2.4,0],[mv(B(3,2.6,.04),-.9,2.5,0,0,0,-.1),'#efe6cf'],cub([.4,.7,0],[-2.3,.8,0],.05,.04,'#6b4a2e')]),
 edb_cPosta:()=>birles([[B(2.3,2.5,3),'#c99a2f',0,2.5,0],[B(2.4,1,3.1),'#3a2c20',0,1.7,0],[B(2.5,.2,3.3),'#2a211a',0,3.85,0],...[-1,1].flatMap(x=>[[B(.06,.9,.9),'#8fa8b4',x*1.17,2.95,.1],[B(.05,1.9,1.1),'#a87c22',x*1.16,2.5,.1],[B(.07,.85,.8),'#8fa8b4',x*1.19,2.95,.1],...[-1.5,1.7].flatMap((z,j)=>{const R=j?.75:1;return[[mv(TO(R,.08,24),x*1.35,R+.02,z,0,1.571),'#4a3322'],[mv(Y(.14,.14,.24,10),x*1.35,R,z,0,0,1.571),'#3a2c20'],...AR(5,i=>[[mv(B(.06,R*2,.06),x*1.35,R,z,i*.628),'#6b4a2e']])]})]),[B(1.9,.16,1),'#3a2c20',0,2.3,2.1],[B(1.9,.9,.12),'#3a2c20',0,2.8,1.62],[B(.12,.12,3.4),'#4a3322',0,1,3.6],[B(1.5,.7,1),'#6b4426',0,4.25,-.7],[B(1,.5,.9),'#8a5a34',.1,4.2,.5]]),
 edb_cPansu:()=>birles([[B(7,.5,7),'#8a8272',0,.25,0]])
});
function kumasB(w,h){const g=new T3.PlaneGeometry(w,h,14,3),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*3.2)*.16*(p.getX(i)/w+.5));g.computeVertexNormals();return g}
function tekneGov(L,W,H){const P=[],I=[],n=14;for(let i=0;i<=n;i++){const u=i/n*2-1,w=W*Math.pow(Math.max(0,1-Math.abs(u)**4),.5)+.05;for(const[k,y]of[[-1,H],[-.85,H*.4],[-.3,0],[.3,0],[.85,H*.4],[1,H]])P.push(u*L/2,y,k*w/2)}for(let i=0;i<n;i++)for(let j=0;j<5;j++){const a=i*6+j,b=a+6;I.push(a,a+1,b,b,a+1,b+1)}const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g}
function yelkenU(){const P=[],I=[],n=10;for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const u=i/n,v=j/n,ax=-6.6+u*12.6,ay=-3.7+u*7.8,bx=-5.5+u*9,by=-4.6;const q=v*(1-Math.abs(u-.45)*.3);P.push(lerp(ax,bx,v),lerp(ay,by,v),Math.sin(u*3.14)*Math.sin(v*3.14)*1.1)}for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=i*(n+1)+j,b=a+n+1;I.push(a,a+1,b,b,a+1,b+1)}const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g}
const F=(a,p)=>'kisi_edbc:'+a+(p?':'+p:''),KG=(c,a,y,n='4,2',o='ara=1.7 1.6;olcek=1.68')=>g(c,F(a),y,n,o),HG=(c,t,y,n,a='1.3 1.4')=>g(c,t,y,n,`ara=${a};olcek=2.05`),
OD=(a,o={})=>({z:'tas',duz:()=>.34,boya:()=>'#4f4236',...o,sabit:[['edb_cOda:'+a,[[0,0]],1],...(o.sabit||[])]}),
// oturan kişi: iskemle + masa
MS=(x,z,y,c,o,sc)=>{const a=y*.01745;return[['edb_cMasa:'+(c||'#6b4628')+':'+(o||'mk'),[[x+Math.sin(a)*1.3,z+Math.cos(a)*1.3,y]],1],['edb_cIsk:'+(c||'#6b4628')+(sc?':'+sc:''),[[x-Math.sin(a)*.1,z-Math.cos(a)*.1,y]],1]]},
IS=(x,z,y,c='#6b4628',m)=>['edb_cIsk:'+c+(m?':'+m:''),[[x,z,y]],1],
mumal=(h,L,S)=>{for(const[x,z,y]of L)h.ales(x,z,0,S,.02,y)},ocak=(h,x,S)=>{h.ales(x,-3.6,0,S,.28,.55);h.ales(x,-3.55,0,S,.16,.7)},
KAR=(s,a,b,n=.022)=>{for(let T=a-3.5;T<b;T+=n)s.ekle('kar',{t:T,o:4.6,x:(rnd()-.5)*30,y:9,z:(rnd()-.5)*28,vx:.3*(rnd()-.5),vy:-1.9,r:.34})},
DUM=(s,a,b,x,z,y,r=.6,n=.14,kara=0,vx=.3)=>{const B=r>.65,w=B?5:.8;if(B){r*=.42;n=Math.max(.1,n)}for(let T=a-2;T<b;T+=n)s.ekle('duman',{t:T,o:3,x:x+(rnd()-.5)*w,y:y+(B?rnd()*.8:0),z:z+(rnd()-.5)*w*.5,vx,vy:B?.45:.8,r:r*(.7+rnd()*.6),kara,toz:0})},
dur=(s,h,c,tip,x,y,z,yon=0,b=1,z2)=>oyna(s,h,c,z2??c,tip,1,()=>[x,y,z,yon,b]),
YLZ=(s,h,a,z,n=40)=>oyna(s,h,a,z,'yildizk',n,(i,T)=>[-17+((i*7.3)%34),9.5+((i*3.7)%8),-13-((i*2.9)%5),0,.16+.12*(i%3)+.03*Math.sin(T*2+i)]),
// karışık kalabalık: her kişi başka kılıkta; f(i)=>[x,z,yön]
KLB=(s,h,c,L,n,f,b=1.68,poz=[''])=>{const[a,z]=Array.isArray(c)?c:[c,c];L.forEach((t,j)=>{const I=[];for(let i=j;i<n;i+=L.length)I.push(i);if(I.length)oyna(s,h,a,z,F(t,poz[j%poz.length]),I.length,(q,T,u)=>{const i=I[q],[x,w,y,hz]=f(i,T,u);return[x,s.y(x,w)+(hz?Math.abs(Math.sin(T*5+i))*.06:0),w,y+Math.sin(T*.5+i*2)*4,b*(.94+.03*(i%5))]})})},
SIR=(nx,x0,z0,dx,dz,y)=>i=>[x0+(i%nx)*dx+Math.sin(i*5)*.25,z0+Math.floor(i/nx)*dz+Math.cos(i*7)*.25,y+Math.sin(i*3)*12],
lam=(s,h,a,z,x,y,w,r=1)=>nur(s,h,a,z,T=>[x,y,w],r,'#ffcf7a'),
AGC=[[-13,3,2.6,5,'agac',3],[13,2,2.6,5,'agac',3]],HUS=(L,b=1.15)=>['edb_cHus',L,b];
Object.assign(KISI,{
 greene:DB('#4a3a4a','#3a2a3a','#5a4a5a',{sac:'#8a4a24',st:'dalga',b:'#a8582a',uz:.9,ek:[['koruk'],['pelerin','#2f2434',.7],['konik']],el:'konus'}),
 annes:{g:'elbise',c:'#2f2a2e',kadin:1,sac:'#a8a096',st:'topuz',yas:1,t:'#dcb094',ek:[['kabarik','#2f2a2e',.43],['baslik'],['dus']]},
 susannab:KB('#3f5a5a',{sac:'#7a4c28',w:.43,ek:[['baslik'],['koruk','#fbf8ef',.19]]}),
 heminge:DB('#4a3a2c','#3a2c22','#4a4038',{b:'#a09888',uz:.5,yas:.8,sac:'#a09888',st:'kel',ek:[['dus'],['yan','#a09888']]}),
 condell:DB('#3a4a4a','#2a3838','#4a4a48',{b:'#8a7a68',uz:.4,yas:.7,sac:'#8a7a68',st:'geri',ek:[['koruk']],tut:'kitap'}),
 genc1:{g:'gomlek',gm:'#5a7a9a',pn:'#34405a',sac:'#2a1a12',st:'kivircik'},genc2:{g:'gomlek',gm:'#a85a5a',pn:'#3a3a44',sac:'#3a2416',kadin:1,st:'topuz'},genc3:{g:'ceket',c:'#5a6a4a',pn:'#3a3a44',gm:'#efe9da',sac:'#5a3820',st:'kisa',gz:1}});
const KRK=[['evKarkas',[[-10,-7,24],[-3.4,-9.6,5],[3.6,-9.8,-4],[10.4,-7,-24]],6.6]];
PY('shakespeare',[
 {yer:'Stratford, Henley Sokağı',z:'kuru',orman:AGC,sabit:[...KRK,['pazar',[[-3.6,-1.4,14]],1.75]],
  b:[k(0,'Baba John',F('john'),'-4 .5 50'),k(0,'William',F('wsc'),'-1.9 1.2 285'),KG(0,'londra2','5 -1 300','2,1'),KG(0,'londra1','7 1 270>2.6 -2.4 270','2,1'),k(1,'Gezgin oyuncu',F('oyuncu1','soyle'),'1.3 .2 320'),k(1,'',F('oyuncu2','kalk2'),'3.3 .5 300'),k(1,'William',F('wsc'),'-1.1 2.1 60'),k(1,'',F('john'),'-2.6 1.3 60'),KG(1,'londra2','-4.6 -.4 70','2,1'),KG(1,'londra1','6.4 -.6 290','2,1'),k(2,'Shakespeare',F('wsg'),'-.9 .6 30'),k(2,'Anne Hathaway',F('anneh'),'.9 .6 340'),k(2,'Susanna',F('susanna'),'-2.3 1.7 50')],
  e:[[0,0,'kumasp',[[-3.9,-.9,0,1.75],[-3.1,-.8,20,1.75]],1],[2,2,'besikb',[[-.4,2.9,10],[1.9,2.5,-20]],1]],
  c:[['y',[-2.4,.8],16],['o',[.6,.6],-14],['y',[-.2,1.4],12]],
  ek(s,S,h){for(let q=h.t[1];q<h.t[2];q+=.7)s.duy(q,'davul',.45);DUM(s,0,S,-2.6,-9.4,9,.4);oyna(s,h,0,2,'kuscuk',5,(i,T)=>[-9+((T*1.1+i*3)%20),8.4+Math.sin(T+i)*.5,-5-i,90,.7])}},
 {yer:'Londra, yazı odası',...OD('londra',{sabit:[...MS(.4,-1.4,8),['edb_cYigin:6',[[-3,-3.2,20]],1],['edb_cRaf:2.4:4.2',[[-.9,-3.9,0]],1],['edb_cYigin:3',[[3.4,-3.3,0]],1]]}),
  b:[k(0,'Shakespeare',F('wsy','yaz'),'.4 -1.4 8'),k(0,'Robert Greene',F('greene'),'4.2 .5 290'),k(1,'Shakespeare',F('wsy','yaz'),'.4 -1.4 8'),k(2,'Shakespeare',F('wso','tut'),'-1.9 -.2 50'),k(2,'Oyuncu dostları',F('oyuncu1'),'3.1 -.3 290'),k(2,'',F('horatio'),'2.4 -2.2 330'),k(2,'',F('oyuncu2'),'-3.4 1.2 70')],
  c:[['y',[1.8,-.2],14],['a',[.4,-.6],-14],['y',[.2,-.2],12]],
  ek(s,S,h){ocak(h,-4.6,S);mumal(h,[[-.6,-.1,2.02]],S);}},
 {yer:'Verona, oyunun içinde',z:'avlu',gece:[0,0],orman:[[-10,1,3,6,'agac',3],[10,0,3,6,'agac',3]],sabit:[['edb_cBalkon',[[0,-3.6,0]],1],['evVenedik',[[-9.6,-7.6,18],[9.6,-7.6,-18]],6.6]],
  b:[k(0,'Romeo',F('romeo','kalk'),'-2.3 .3 130'),k(0,'Shakespeare',F('wsy'),'5.6 1.6 300'),k(1,'Montague',F('bey1','uzat'),'-1 1.2 75'),k(1,'Capulet',F('bey2','uzat'),'1.2 1.2 285'),k(1,'Shakespeare',F('wsy'),'5.2 1.8 300'),KG(1,'londra1','-5.4 0 70','2,1')],
  e:[[1,1,'gulb',[],1],[0,1,'edb_cFener',[[-6.4,-.6]],1]].filter(q=>q[3].length),
  c:[['o',[.2,-.6],-24],['y',[.2,1],12]],
  ek(s,S,h){YLZ(s,h,0,0,50);oyna(s,h,0,0,'ayb',1,()=>[6,11,-12,0,1.6]);dur(s,h,0,F('juliet','uzat'),.2,4.18,-3.3,-20,1.75);isik(s,h,0,0,.2,-2.9,1,'#dfe8ff',12,.18);dur(s,h,1,'edb_cGulum',.1,.36,2.6,30,1.2)}},
 {yer:'Stratford, kilise bahçesi',z:'cayir',nehir:{yol:[[-18,8],[-6,9],[5,8.4],[18,9.6]],en:2.6},orman:[[-11,-2,3.4,6,'agac',3.2],[12,-3,3,6,'agac',3.2]],sabit:[['edb_cKilise',[[1.5,-7.4,-14]],1],['edb_cMezar:tas',[[-5.6,-1.6,12],[-7.6,0,16],[6.2,-.8,-14],[8,1,-18]],.8]],
  b:[k(0,'Shakespeare',F('wso'),'-1.4 1.4 60'),k(0,'Anne',F('anneh'),'-2.9 .5 65'),k(0,'Judith',F('judith'),'-2.6 2.3 70'),k(1,'Shakespeare',F('wso','uzat'),'.2 1.4 75'),k(1,'Anne',F('anneh'),'3.4 1 290'),k(1,'Susanna',F('susanna'),'4.5 1.9 285'),k(1,'Judith',F('judith'),'3.9 2.7 290')],
  e:[[0,0,'edb_cMezar:tas',[[.9,1,-40]],.62],[0,0,'edb_cGulum',[[.3,2.1,20,.1]],1]],
  c:[['y',[-.9,1.2],14],['o',[1.4,1.2],-14]],
  ek(s,S,h){yagmur(s,h.t[0],h.t[1],.018);oyna(s,h,1,1,'atgez',1,()=>[-2,.34,1.3,80,2.05]);oyna(s,h,1,1,'kuscuk',6,(i,T)=>[-9+((T*1.3+i*3)%20),8+Math.sin(T+i)*.6,-4-i,90,.7])}},
 {yer:'Globe Tiyatrosu, Londra',z:'kuru',gece:[2,4],duz:(x,z)=>Math.abs(x)<5.5&&z>-8&&z<-1.35?1.66:.34,sabit:[['edb_cGlobe',[[0,1]],1]],
  b:[KG(0,'londra1','-6 2.6 60>-1 2.6 60','2,1'),k(0,'Shakespeare',F('wso','uzat'),'1.6 2.6 300'),k(0,'',F('oyuncu2'),'3.4 2 290'),k(1,'Oyuncular',F('oyuncu1','soyle'),'-1.5 -2.4 30'),k(1,'',F('oyuncu2'),'1.4 -2.7 330'),k(1,'Shakespeare',F('wso'),'4.2 -2.6 320'),k(2,'Hamlet',F('hamlet0','yurek'),'-.9 -2.4 15'),k(2,'Hayalet',F('hayalet','soyle'),'2.4 -5.4 320'),k(3,'Hamlet',F('hamlet','tut'),'-.4 -2.4 25'),k(3,'Horatio',F('horatio'),'1.9 -2.9 310'),k([2,3],'Shakespeare',F('wsy'),'-4.4 -3 60'),k(4,'Kral Lear',F('lear','iki'),'0 -2.4 15'),k(4,'Soytarı',F('soytari'),'-1.9 -2.1 60'),k(4,'Shakespeare',F('wsy'),'4.6 -3 310'),k(5,'Shakespeare',F('wss','kalk'),'0 2.4 20')],
  e:[[0,0,'kereste',[[-4,.8,20],[4.6,.6,-20],[0,4.4,80]],1.1],[0,0,'iskelek',[[-6.4,-1.6,0]],1.6]],
  c:[['o',[0,1.6],12],['k',[0,-.6],-8],['y',[.6,-3],12],['a',[.3,-2.4],-10],['y',[0,-2.8],12],['k',[0,0],-10]],
  ek(s,S,h){const HK=['londra1','londra2','kardes','basimci','anneh','tur1','susannab','bey2'];KLB(s,h,1,HK,18,SIR(6,-4,2.6,1.6,1.5,180));KLB(s,h,5,HK,12,(i,T,q)=>{const a=i/11*2.6-1.3,r=2.5+q*5+i%3;return[Math.sin(a)*r,1+Math.cos(a)*r*.8,a*57,1]},1.68,['','kalk2','']);KAR(s,0,h.t[1]);oyna(s,h,0,0,'kereste',1,(i,T,q)=>[-7+Math.min(1,q*1.6)*5,2.5,2.6,0,.6]);nur(s,h,2,2,()=>[2.4,3.4,-5.4],1.6,'#bcd4ff');YLZ(s,h,2,3,40);yagmur(s,h.t[4],h.t[5],.018);simsek(s,[[h.t[4]+1.2,-9,-9],[h.t[4]+5,9,-10],[h.t[4]+9,-4,-12]]);
   const a=h.t[5]+1;s.duy(a,'top',1);for(let T=a;T<S;T+=.02){const q=rnd()*3.1-1.55,r=11.6;s.ekle('alev',{t:T,o:.9,x:Math.sin(q)*r,y:9.4+rnd()*.6,z:1-Math.cos(q)*r,vy:2.4,r:.55});if(rnd()<.35)s.ekle('duman',{t:T,o:3,x:Math.sin(q)*r,y:10.6,z:1-Math.cos(q)*r,vy:1.8,vx:.8,r:.9,kara:1})}}},
 {yer:'Stratford, Kutsal Üçlü Kilisesi',...OD('kilise',{sabit:[['edb_cMezar:slab',[[0,.4,0]],1],['samdan',[[-3.4,-2.8],[3.4,-2.8]],1.3]]}),
  b:[k(0,'Prospero',F('prospero','soyle'),'-1.4 1 30'),k(0,'Shakespeare',F('wss'),'2.4 -.4 290'),k(1,'Anne',F('annes'),'-1.9 .6 60'),k(1,'Susanna',F('susannab'),'-3.2 -.5 60'),k(1,'Shakespeare’in gölgesi',F('wss'),'2.6 -2.2 320'),k(2,'John Heminges',F('heminge','uzat'),'-1.9 .2 55'),k(2,'Henry Condell',F('condell'),'2.3 .3 300'),k(2,'Shakespeare’in gölgesi',F('wss'),'4.4 -2 310'),k(3,'Hamlet’i oynayan genç',F('hamlet','tut'),'0 -1.4 10'),k(3,'',F('genc1'),'-3 1.8 120'),k(3,'',F('genc2'),'3.2 1.7 240'),k(3,'',F('genc3'),'4.6 .4 265'),k(3,'Shakespeare’in gölgesi',F('wso'),'-4.4 -2 50')],
  e:[[2,2,'edb_cKursu',[[.2,-.9,0]],1],[2,2,'edb_cYigin:1',[[.2,-.95,0,2]],.9]],
  c:[['y',[.2,.4],-12],['y',[-.6,0],12],['y',[.2,0],-12],['y',[0,-.2],10]],
  ek(s,S,h){for(const x of[-3.4,3.4])h.ales(x,-2.8,0,S,.05,3.05);isik(s,h,1,1,0,.6,1.2,'#ffe6ae',10,.7);isik(s,h,3,3,0,-1.4,1,'#fff2cc',10,.6)}}
]);
// at sırtında kişi: at ve binici aynı yolu izler
const ATLI=(s,h,c,at,kisi,f,ab=2.1,dy=1.32)=>{oyna(s,h,c,c,at,1,(i,T,q)=>{const[x,z,y,hz=0]=f(q,T);return[x,s.y(x,z)+Math.abs(Math.sin(T*6))*.14*hz,z,y,ab]});oyna(s,h,c,c,kisi,1,(i,T,q)=>{const[x,z,y,hz=0]=f(q,T),a=y*.01745;return[x-Math.sin(a)*.12,s.y(x,z)+dy+Math.abs(Math.sin(T*6))*.14*hz,z-Math.cos(a)*.12,y,1.75]})};
const ISP=[['evEge',[[-10,-7,24],[9.8,-7.4,-22]],7],['evVenedik',[[-3.4,-9.6,6],[3.6,-9.8,-4]],6.4]],CZR=[['evMagrip',[[-10.4,-4.6,36],[-5.6,-9,14],[.6,-10.4,0],[10.8,-4,-36]],6.4],['evMagrip',[[6.6,-8.8,-18]],5.4]];
PY('cervantes',[
 {yer:'Alcalá ve Madrid sokakları',z:'kuru',gece:[1,1],orman:[[-13,3,2.4,4,'hurmaa',2.4],[13,3,2.4,4,'hurmaa',2.4]],sabit:[...ISP,['kuyu',[[5.4,-1.6]],1.5]],
  b:[k(0,'Cerrah Rodrigo',F('rodrigo','uzat'),'-4.4 .6 90>.6 .8 60','yavas'),k(0,'Miguel',F('mcc'),'-6.4 1.6 90>-1.2 1.8 75','yavas'),KG(0,'catalina','5 1.6 280','1,1'),k(1,'Cervantes',F('mcg'),'-4 -1 80>2.4 1.6 60','yavas'),KG(1,'londra1','-7 -2.6 80','2,1')],
  e:[[1,1,'edb_cFener',[[-3.4,-3.4],[6.6,-3.2]],1],[0,0,'cuval',[[6.8,0],[7.6,.8]],.5]],
  c:[['o',[-.4,.8],14],['o',[1,.4],-14]],
  ek(s,S,h){YLZ(s,h,1,1,40);h.ales(-3.4,-3.4,h.t[1],S,.1,5.4);h.ales(6.6,-3.2,h.t[1],S,.1,5.4);for(let q=h.t[1]+1;q<S;q+=.8)s.duy(q,'kilic',.25)}},
 {yer:'İnebahtı açıkları, Marquesa kadırgası',z:'tas',deniz:()=>6,b:[],
  c:[['y',[1.6,-1.6],12],['y',[1.2,-1.5],-14],['y',[1.6,-1.6],14]],
  ek(s,S,h){const A=T=>Math.sin(T*1.1)*.07,u=(c,tip,x,z,yon,b=1.75,z2)=>oyna(s,h,c,z2??c,tip,1,(i,T)=>[x,1.17+A(T),z,yon,b]);kare(s,T=>{s.su.position.y=.04+Math.sin(T*1.1)*.05});oyna(s,h,0,2,'edb_cGuverte',1,(i,T)=>[0,1.1+A(T),0,0,1]);
   u(0,F('mcs','uzat'),.9,1,30);u(0,F('kardes','soyle'),-1.1,.5,70);u(0,F('mcg'),3.9,-1.2,300);u(0,F('kardes'),5.4,.8,290);u(1,F('mcs','yurek'),1.2,1,15);u(1,F('kardes','uzat'),-.9,.6,60);u(1,F('kardes'),4.4,-.6,300);
   u(2,F('mcg'),.4,1,60);u(2,F('reis','uzat'),2.5,1,290);u(2,F('kardes'),-1.5,.4,60);u(2,F('cezayir'),4.4,-.4,290);u(2,F('cezayir'),5.6,1.3,280);
   oyna(s,h,0,1,'kadirga',5,(i,T,q)=>[-13+i*6.2+Math.sin(T*.1+i),.06+Math.sin(T+i)*.05,-11.5+(i%2)*2.4,80+i*9,.95]);oyna(s,h,2,2,'kadirga',2,(i,T,q)=>[lerp(14,9.4,q)+i*3,.06+Math.sin(T+i)*.05,-7.6-i*3,262,1.25]);
   DUM(s,h.t[1],h.t[2],-4,-7,1.6,1.5,.05);DUM(s,h.t[1],h.t[2],6,-7,1.6,1.5,.05);DUM(s,h.t[1],h.t[2],0,-9,2.6,1.7,.06,1);for(let q=h.t[1]+.4;q<h.t[2];q+=1.3)s.ates(q,-8+rnd()*16,-9,rnd()*6,1.6,0,2.4)}},
 {yer:'Cezayir',z:'kuru',gece:[2,2],deniz:(x,z)=>z-7.4+Math.sin(x*.4)*.4,orman:[[-12.6,1,2,4,'hurmaa',2.6]],sabit:CZR,
  b:[k(0,'Cervantes',F('mct'),'-3 2 80>1 2.4 60','yavas'),KG(0,'cezayir','-6 1 80','2,1'),k(0,'',F('reis','uzat'),'4.8 1 290'),HG(0,'arapli:#3f6a6a','6 -3.4 250','6,3'),HG(0,'koylukadin','-3 -4 20','4,4'),k(1,'Cervantes',F('mct','kalk'),'-1.6 4 60'),k(2,'Cervantes',F('mct','uzat'),'.6 2.4 25'),KG(2,'kardes','-1.7 1.9 50','1,1'),KG(2,'mcs','2.9 1.5 310','1,1'),KG(2,'londra1','-3 .9 60','1,1'),k(3,'Rahip Juan Gil',F('rahip','tut'),'-1.2 2 70'),k(3,'Hasan Paşa',F('cezayir'),'2.9 1 300'),k(3,'Cervantes',F('mct','iki'),'1 2.8 10'),k(3,'',F('reis','tut'),'4.6 2.2 290')],
  e:[[2,2,'magara',[[.4,-4.4,0]],1.5]],
  c:[['o',[0,1.4],12],['o',[1,3.6],-14],['o',[.4,1],12],['y',[.9,1.8],-12]],
  ek(s,S,h){oyna(s,h,1,1,'sandal',1,(i,T,q)=>[lerp(1.8,6,q),.02,lerp(8.2,12,q),40,1.5]);oyna(s,h,1,1,F('kardes','kalk'),1,(i,T,q)=>[lerp(1.8,6,q),.5,lerp(8.2,12,q),240,1.75]);YLZ(s,h,2,2,44);h.ales(-1,2.9,h.t[2],h.t[3],.14,.6);oyna(s,h,3,3,'kadirga',1,(i,T)=>[-6,.02+Math.sin(T)*.05,11.5,70,1.3]);kiv(s,h.t[3]+6,h.t[3]+8,1,2,3,.4,.03,1)}},
 {yer:'Sevilla zindanı',...OD('zindan',{sabit:[IS(-1,-1.6,40,'#5a4630'),['edb_cMasa:#5a4630:m',[[.6,-.2,20]],.96]]}),
  b:[k(0,'Cervantes',F('mco'),'1.4 -2 15'),KG(0,'mct','-4 -1.6 60','2,1'),KG(0,'mct','4.6 -.6 290','1,1'),k(1,'Cervantes',F('mcy','yaz'),'.1 -1.5 20'),k(1,'Don Quijote’nin hayali',F('quijano'),'3.4 -1.4 320')],
  c:[['y',[.4,-.6],12],['y',[1.6,-.4],-12]],
  ek(s,S,h){isik(s,h,0,0,1.6,-1.8,1,'#fff0cf',9,.8);mumal(h,[[-.3,-.05,1.98]],S);nur(s,h,1,1,()=>[3.4,2.4,-1.5],1.8,'#ffe3a8');kiv(s,h.t[1]+1,S,3.4,.6,-1.3,.7,.08,.7)}},
 {yer:'La Mancha, yel değirmenleri',z:'bozkir',tepe:[[0,-10,9,1.6]],orman:[[-13,5,2.4,4,'agac',2.2]],sabit:[['edb_cDeg',[[-7.6,-7,10],[.4,-9.4,0],[8.4,-7.2,-12]],1.05],['evEge',[[-13,-1,60]],5]],
  b:[k(0,'Cervantes',F('mcy'),'5.8 2.4 300'),k(1,'Sancho',F('sancho','kalk2'),'-5.4 2.8 60'),k(2,'Sancho',F('sancho','kalk'),'-4 2.6 70'),k(2,'Çoban',F('mujik2','kalk2'),'6.6 .6 290'),k(3,'Cervantes',F('mcy'),'-6.4 2.6 70')],
  c:[['o',[.4,1.4],14],['o',[-1,-1],-8],['o',[1,1],-12],['o',[0,1.4],12]],
  ek(s,S,h){const Q=[[-7.6,-7,10],[.4,-9.4,0],[8.4,-7.2,-12]];h.ekle('edb_cKanat',Q.map(()=>[0,0,0]),1.05,(i,T,y,k0,r)=>{const[x,z,a]=Q[i],b=a*.01745;r[0]=x+Math.sin(b)*2.8;r[1]=z+Math.cos(b)*2.8;r[2]=b;return[s.y(x,z)+6.62,T*.7+i,1.05]});
   const DQ=F('quijote','mizrak'),DB2=F('quijote','at'),SA=F('sancho','at');ATLI(s,h,0,'atgez',DB2,()=>[0,1.4,35]);ATLI(s,h,1,'atgez',DQ,q=>{const u=sm(0,.62,q);return[lerp(-7,-1.2,u),lerp(3.4,-4,u),lerp(70,25,u),u<1?1:0]});ATLI(s,h,2,'atgez',DQ,(q)=>[lerp(-2.4,.4,q),2.4,70,.5]);ATLI(s,h,3,'atgez',DB2,q=>[lerp(-4,2.2,q),.6,80,.35]);ATLI(s,h,3,'esek',SA,q=>[lerp(-5,1,q),3,80,.3],1.75,.84);
   ATLI(s,h,1,'esek',SA,()=>[-9.4,2.2,70],.01,-9);oyna(s,h,2,2,'koyun',26,(i,T,q)=>{const x=3+(i%7)*1.5+Math.sin(i)*.4-q*3.4,z=-1.6+Math.floor(i/7)*1.4+Math.cos(i*3)*.3;return[x,s.y(x,z)+Math.abs(Math.sin(T*5+i))*.05,z,268+Math.sin(i+T)*14,1.35]});DUM(s,h.t[2],h.t[3],8,-3,.4,.5,.1);
   for(let q=h.t[1]+1;q<h.t[1]+8;q+=.3)s.duy(q,'nal',.5);s.duy(h.t[1]+9,'darbe',.8);puf(s,h.t[1]+9,-1,1,-4.4,18);oyna(s,h,3,3,'gunesb',1,(i,T,q)=>[9,lerp(5,2.4,q),-15,0,1.8])}},
 {yer:'Madrid, Cuesta’nın baskıevi',...OD('madrid'),
  b:[k(0,'Baskı ustası',F('basimci','uzat'),'-4 .6 40'),k(0,'Cervantes',F('mco','tut'),'.9 .8 320'),k(0,'',F('londra1'),'3.4 -1.4 300'),k(1,'Cervantes',F('mcy','yaz'),'1.2 -1 5'),k(1,'',F('basimci'),'-2.6 .4 60'),k(2,'Cervantes',F('mcson','dikyaz'),'.3 -1.3 75','gorun=-1 -1'),k(2,'Catalina',F('catalina','tut'),'3.4 -1.4 290'),k(3,'Cervantes’in gölgesi',F('mco'),'4 -2.4 320'),k(3,'Don Quijote',F('quijotey','kalk'),'-.6 1.2 20'),k(3,'Sancho Panza',F('sancho'),'1.3 1.5 345')].filter(q=>!/gorun=-1 -1/.test(q[4])),
  e:[[0,1,'matbaa',[[-3.4,-1.9,25]],1.2],[3,3,'matbaa',[[-3.8,-2,25]],1.2],[0,1,'edb_cBaskiKagit',[[1.2,-3.5,0,4.6]],1],[3,3,'edb_cBaskiKagit',[[1.2,-3.5,0,4.6]],1],[1,1,'edb_cMasa:#5a3f28:mk',[[1.35,.3,5]],1],[1,1,'edb_cIsk:#5a3f28',[[1.2,-1.1,5]],1],[2,2,'edb_cYatak:#4a3322:#6b2f34',[[.2,-.9,75]],1],[3,3,'edb_cMasa:#5a3f28:k',[[.4,-1.7,0]],1],[0,0,'edb_cYigin:5',[[2.6,2,20]],1],[2,2,'edb_cMasa:#5a3f28:m',[[-3.6,-1.4,40]],.9]],
  c:[['y',[-1.4,.2],12],['y',[.6,0],-12],['y',[1.2,-.4],12],['y',[.2,.9],-10]],
  ek(s,S,h){mumal(h,[],S);dur(s,h,2,F('mcson','dikyaz'),-.9,1.22,-1.2,75,1.75);isik(s,h,3,3,.2,1.2,1.4,'#ffe7b0',9,.25);kiv(s,h.t[3],S,.3,1.4,-1.4,.6,.08,.8);for(let q=h.t[0]+1;q<h.t[1];q+=1.6)s.duy(q,'muhur',.4)}}
]);
const PTB=(z=-9)=>['evMansart',[[-11,z+2.6,26],[-4.4,z,6],[3.2,z-.3,-4],[10.6,z+2.4,-26]],6.8];
PY('dostoyevski',[
 {yer:'Moskova, yoksullar hastanesi',z:'cayir',orman:AGC,sabit:[['edb_cKonak:#e6d3a0:#6b7a6a',[[0,-5.6,0]],.95],HUS([[-9,-1,10],[9.4,-.6,40],[7.4,2.4,80]]),['cit',[[-7,1.6,10],[-9,2,10]],1.6]],
  b:[k(0,'Fyodor',F('dcc'),'.4 2 300'),k(0,'Bir hasta',F('mahk2','uzat'),'-1.3 1.6 65'),k(0,'Doktor babası',F('dbaba'),'4.4 -.8 300'),k(0,'Annesi',F('danne'),'3.2 .8 290'),k(1,'Fyodor',F('dcc','diz'),'-1 2 60'),k(1,'Köylü Marey',F('marey','egil'),'.9 2.2 270')],
  e:[[1,1,'edb_cSaban',[[5.4,2.6,250]],.95]],
  c:[['y',[.4,1.2],14],['y',[.6,1.8],-14]],
  ek(s,S,h){oyna(s,h,1,1,'atgez',1,()=>[8.6,.34,1.6,250,2]);oyna(s,h,0,1,'kuscuk',5,(i,T)=>[-9+((T*1.1+i*3)%20),9+Math.sin(T+i)*.5,-4-i,90,.7])}},
 {yer:'Petersburg, çatı katı odası',...OD('tavan',{sabit:[['edb_cYatak:#5a3d26:#6b6a5a',[[-4.9,-1.4,0]],.95],...MS(.8,-1.8,8,'#6b4a30','mk'),['edb_cYigin:6',[[4.4,-3.2,10]],1],['edb_cYigin:4',[[5.3,-2.6,30]],1]]}),
  b:[k(0,'Dostoyevski',F('dogy','yaz'),'.8 -1.8 8'),k(1,'Dostoyevski',F('dog','tutso'),'1.2 1 300'),k(1,'Nekrasov',F('nekrasov','iki'),'-.5 1.5 110'),k(1,'Grigoroviç',F('grigor','kalk'),'-2.2 .4 80'),k(2,'Dostoyevski',F('dok','kalk2'),'2.6 .4 290'),k(2,'Jandarmalar',F('jandarma','soyle'),'-.6 .8 90'),k(2,'',F('jandarma'),'-2.4 -.3 85'),k(2,'',F('jandarma'),'-2.6 2 80')],
  c:[['y',[.9,-.6],-12],['y',[.2,.9],12],['y',[.4,.6],-12]],
  ek(s,S,h){mumal(h,[[-.2,-.5,2.05]],S);isik(s,h,1,1,2.4,-2.6,1.4,'#e6eeff',9,.5);for(const q of[h.t[1]+.4,h.t[1]+.7,h.t[1]+1,h.t[2]+.3,h.t[2]+.6,h.t[2]+.9])s.duy(q,'darbe',.35)}},
 {yer:'Petersburg, Semyonov Meydanı',z:'kar',sabit:[PTB(-9.6),['edb_cDirek',[[-3.6,-2.6],[0,-2.6],[3.6,-2.6]],1]],
  b:[KG(0,'mkefen','0 -1.6 15','3,3','ara=3.6 1;duzgun;olcek=1.68'),k(0,'Dostoyevski',F('dok'),'3.8 2 300'),KG(0,'mkefen','5.8 2.4 295','2,2','ara=1.4 1.4;olcek=1.68'),KG(0,'kazaskir','-5.4 2.4 60','3,1'),HG(0,'sako','-8 -4 90','8,4'),HG(0,'sako','8.6 -4 270','8,4'),k(1,'Dostoyevski',F('dok','iki'),'.5 1.8 20'),KG(1,'mkefen','-1.3 1.5 50','1,1'),KG(1,'mkefen','2.4 1.4 300','1,1'),HG(1,'sako','-8 -4 90','8,4'),HG(1,'sako','8.6 -4 270','8,4')],
  c:[['o',[.6,.2],-12],['o',[.4,.8],14]],
  ek(s,S,h){KAR(s,0,S);for(let q=.6;q<h.t[1]+4;q+=.22)s.duy(q,'davul',.3);ATLI(s,h,1,'atgez',F('kazasks','at'),q=>{const u=sm(0,.4,q);return[lerp(12,4.6,u),lerp(-1,2.6,u),lerp(280,300,u),u<1?1:0]});for(let T=h.t[1];T<h.t[1]+4;T+=.3)s.duy(T,'nal',.5)}},
 {yer:'Omsk ve Kazak bozkırı',z:'kar',sabit:[['surTomruk',[[-10,-8.4,16],[-5.4,-10,8],[0,-10.6,0],[5.4,-10,-8],[10,-8.4,-16]],3.9],['evIzba',[[-5.4,-5.4,20],[5.8,-5.2,-18]],5.2]],
  b:[k(0,'Dostoyevski',F('dom','tut'),'-.2 1.6 65'),k(0,'Sürgün eşi',F('tobol','tut'),'1.8 1.9 285'),KG(0,'kazaskir','-3.4 0 70','1,1'),k(1,'Dostoyevski',F('dom','uzat'),'-.9 1.6 70'),k(1,'Ali',F('aley'),'1 1.7 300'),KG(1,'mahk','-5 -.8 80>-3.4 -.8 80','2,1'),KG(1,'mahk','5.6 -1.6 300','4,2'),KG(1,'kazaskir','8 1 290','1,1'),k(2,'Dostoyevski',F('dos'),'-.7 1.8 25'),k(2,'Çokan Velihanov',F('cokan'),'.9 1.8 335')],
  e:[[1,1,'kereste',[[3.4,-.4,10]],1.4],[2,2,'cadirKece',[[-7.8,-1.6,24],[8.4,-2,-24]],2.9]],
  c:[['y',[.8,1.4],14],['o',[.2,.6],-12],['y',[.1,1.5],12]],
  ek(s,S,h){KAR(s,0,h.t[2]+2);oyna(s,h,0,0,'edb_cKizak',1,()=>[-4.6,.34,2.6,60,1]);oyna(s,h,0,0,'atgez',1,()=>[-9,.34,-.1,240,.01]);DUM(s,0,h.t[2],-5.2,-5.4,7,.5);DUM(s,0,h.t[2],6,-5.2,7,.5);oyna(s,h,2,2,'atgez',1,()=>[3.9,.34,-3,250,2])}},
 {yer:'Petersburg, Suç ve Ceza’nın sokakları',z:'tas',boya:()=>'#96918a',gece:[1,2],nehir:{yol:[[-18,8.4],[0,8],[18,8.6]],en:3.2},sabit:[PTB(-8.4),['edb_cFener',[[-5.6,-.8],[5.4,-1]],1]],
  b:[k(0,'Dostoyevski',F('dop'),'-3.4 .6 80>.8 1.4 50','yavas'),k(0,'',F('yaskad'),'5.6 1 280'),KG(0,'yasrus','6.8 -1.4 280>3.4 -2 270','1,1'),k(1,'Raskolnikov',F('rask'),'-3 .2 70>.6 1.4 40','yavas'),k(1,'Dostoyevski',F('dooy'),'6.8 1 290'),k(2,'Raskolnikov',F('raskb','dizs'),'-.3 1.8 60'),k(2,'Sonya',F('sonya','tut'),'1.9 1.5 285'),k(2,'Dostoyevski',F('dooy'),'6.4 .2 285'),KG(2,'yasrus','-5 -1.6 70','2,2')],
  c:[['o',[.6,.6],12],['y',[.2,.6],-12],['y',[.8,1.2],12]],
  ek(s,S,h){yagmur(s,0,h.t[1],.018);for(const x of[-5.6,5.4])h.ales(x,x<0?-.8:-1,0,S,.09,5.4);isik(s,h,1,2,-5.4,-.4,1.6,'#ffd98a',6,.5);isik(s,h,1,2,5.4,-.6,1.6,'#ffd98a',6,.5);isik(s,h,2,2,.8,1.8,1.5,'#ffe0a0',8,.5);DUM(s,h.t[1],S,-11,2,.5,.7,.2);DUM(s,h.t[1],S,11,2.4,.5,.7,.2)}},
 {yer:'Petersburg, çalışma odası',...OD('calisma',{gece:[3,3],sabit:[['edb_cRaf:2.6:4.8',[[.4,-3.9,0]],1],['edb_cMasa:#4a3322:lkc',[[1.9,.4,-8]],1],['edb_cIsk:#4a3322:#3a5a44',[[2.1,-1,-8]],1],['edb_cKoltuk:#4a5a44',[[-3.3,-.6,40]],1.05]]}),
  e:[[0,3,'edb_cSemaver',[[2.95,.35,0,1.23]],.62]],
  b:[k(0,'Dostoyevski',F('doo','soyle'),'-1.7 .8 60'),k(0,'Anna Snitkina',F('snity','yaz'),'2 -1 -8'),k(1,'Dostoyevski',F('doo','otur'),'-3.25 -.45 40'),k(1,'Anna',F('snit','tut'),'-1.3 -.5 290'),k(2,'Dostoyevski',F('dooy','yaz'),'2 -1 -8'),k(2,'Dmitri',F('kar1'),'-5.1 -.8 50'),k(2,'Alyoşa',F('kar3'),'-.2 -2.4 15'),k(2,'İvan',F('kar2'),'-1.6 -2 30'),k(3,'Dostoyevski',F('dosny','oku'),'-3.25 -.45 40'),k(3,'Anna',F('snit','uzat'),'-.9 -.1 285'),k(3,'Oğlu Fedya',F('fedya'),'-1.6 1.6 250')],
  c:[['y',[.3,.2],12],['y',[-2.2,0],-12],['y',[-.9,-.6],10],['y',[-2,.3],-10]],
  ek(s,S,h){ocak(h,-4.7,S);lam(s,h,0,3,.97,2.2,.1,.9);nur(s,h,2,2,()=>[-.9,2.6,-2.6],2.4,'#ffdca0');const a=h.t[3];dur(s,h,3,'kitap',-9,-9,-9)}},
 {yer:'Tihvin Mezarlığı, Petersburg',z:'kar',sabit:[['edb_cKonak:#e6c98a:#6b7a6a:1',[[-7,-9.4,18]],.95],['edb_cMezar:rus',[[6.4,-3.4,-14],[9,-1.6,-20]],.7]],orman:[[-13,0,2.6,4,'cam',2.4],[13,2,2.6,4,'cam',2.4],[4,-11,3.4,5,'cam',2.6]],
  b:[KG(0,'yasrus','-6.6 2.2 88>-2.6 2.2 88','2,1','ara=1.6 3;olcek=1.75;yavas'),KG(0,'yasrus','-6.6 .6 88>-2.6 .6 88','2,1','ara=1.6 3;olcek=1.75;yavas'),k(0,'Anna',F('yaskad'),'2.4 2.6 270'),k(1,'Bugünden bir genç',F('genc3b'),'-1.7 1.6 50'),k(1,'Dostoyevski’nin gölgesi',F('doo'),'2.9 .2 310')],
  e:[[1,1,'edb_cMezar:rus',[[.4,-1.2,0]],1.05],[1,1,'edb_cGulum',[[.4,1.8,20,.4]],1.1]],
  c:[['o',[-2,1],12],['y',[.4,.6],-12]],
  ek(s,S,h){KAR(s,0,S);KLB(s,h,0,['ogren','yaskad','parisa','yasrus','sasa','kar2','grigor'],26,(i,T,q)=>[-13+(i%7)*1.9+q*4,-1.2-Math.floor(i/7)*1.4,88,1]);KLB(s,h,0,['parisk','ogren','kar3','mujik2','parisa'],12,(i,T,q)=>[-14+(i%6)*1.9+q*4,4.2+Math.floor(i/6)*1.5,88,1]);oyna(s,h,0,0,'edb_cTabut',1,(i,T,q)=>[lerp(-6.6,-2.6,q)+.2,3.02+Math.sin(T*3)*.03,1.4,88,1.1])}}
]);
Object.assign(KISI,{mahk2:{g:'palto',c:'#a8a290',gm:'#d9d0bc',pn:'#8a8474',sac:'#b0aa9c',st:'kisa',b:'#b0aa9c',uz:.5,yas:1,t:'#d8b498'},kazasks:{g:'ceket',c:'#34503f',pn:'#3a4a42',gm:'#34503f',sac:'#3a2818',by:'orta',ek:[['apolet','#a8342f','#a8342f'],['kepe','#2a4234'],['cizme']],tut:'mektup'},fedya:{g:'gomlek',gm:'#6a7a9a',pn:'#3a3a44',sac:'#8a6238',st:'kisa',boy:.68,ek:[['bluz','#6a7a9a']]},genc3b:{g:'palto',c:'#4a5a78',pn:'#2a2a34',gm:'#d9cdb0',at:'#a8342f',sac:'#3a2416',st:'kivircik',h:'bere',hc:'#a8342f',e:'kitap'}});
const YPK=(z=-6)=>['edb_cKonak:#f4f1e6:#5a7a62',[[0,z,0]],1];
PY('tolstoy',[
 {yer:'Yasnaya Polyana',z:'cayir',orman:[[-12,-7,3,6,'agac',3.2],[12,-7,3,6,'agac',3.2]],sabit:[YPK(-6.4),HUS([[-8.4,-1,10],[-10,2.4,70],[8.6,-.6,40],[10.4,2.6,90],[6.6,-2.6,20]])],
  b:[k(0,'Lev',F('tcc'),'.2 1.8 10'),k(0,'Nikolay',F('tcb0'),'-1.3 1.5 30'),k(0,'Mariya',F('kkiz'),'1.5 1.6 340'),k(0,'Halası',F('gnine'),'2.9 .9 320'),k(1,'Nikolay',F('tcb','kalk'),'-1 1.5 70'),k(1,'Lev',F('tcc'),'.8 1.9 290'),k(1,'',F('kkiz'),'1.7 .9 290'),k(1,'',F('kcoc2'),'2.7 2 285'),k(2,'Tolstoy',F('tog'),'-3 2.6 70>.8 2.4 50','yavas')],
  c:[['o',[.4,.8],12],['y',[.4,1.6],-12],['o',[0,1],12]],
  ek(s,S,h){oyna(s,h,0,2,'kuscuk',6,(i,T)=>[-10+((T*1.1+i*3)%22),10+Math.sin(T+i)*.5,-4-i,90,.7]);isik(s,h,1,1,-.6,1.6,1,'#dfffc0',9,.15)}},
 {yer:'Kafkasya ve Sivastopol',z:'kuru',tepe:[[-9,-11,7,9],[3,-14,7,11],[13,-9,6,7]],boya:(x,z,h)=>h>6?'#f4f6f8':h>2.4?'#8f927e':h>1?'#8f9a62':0,orman:[[-12,1,2.4,5,'cam',2],[12.6,1,2.4,5,'cam',2]],
  b:[k(0,'Tolstoy',F('tosy','yaz'),'.4 .6 15'),k(0,'Ağabeyi Nikolay',F('tosn'),'-2.2 1.4 60'),k(0,'',F('murat'),'4 -.4 300'),k(1,'Tolstoy',F('tosy'),'-.6 1.8 30'),KG(1,'rusask','4.6 .2 230','2,2'),KG(1,'rusask','-6.4 .6 130','2,2')],
  e:[[0,0,'cadirMahruti',[[-4.4,-2.6,20]],3.4],[0,0,'edb_cMasa:#7a5f40:k',[[.72,1.75,15]],.95],[0,0,'edb_cIsk:#7a5f40',[[.38,.5,15]],1],[1,1,'top',[[-4.4,-1.2,180],[1.6,-1.4,180]],2.2],[1,1,'kumt',[[-6.6,-2.4,0],[-2,-2.6,0],[2.4,-2.8,0],[6.6,-2.4,0]],1],[1,1,'bayrak',[],1]].filter(q=>q[3].length&&q[2]!='kumt'),
  c:[['o',[.2,.4],14],['o',[0,.6],-12]],
  ek(s,S,h){oyna(s,h,0,0,'atgez',1,()=>[6,.34,-1.4,250,2.05]);oyna(s,h,1,1,'edb_cSepetk',7,i=>[-7.5+i*2.5,.34,-3.4,i*30,1]);DUM(s,h.t[1],S,-5,-5,1,1.4,.05);DUM(s,h.t[1],S,4,-5,1,1.4,.05);for(let q=h.t[1]+1;q<S;q+=1.7){s.ates(q,-4.4+(Math.floor(q)%2)*6,-2.6,3.14,1.7,20,1.4)}}},
 {yer:'Yasnaya Polyana, konakta bir oda',...OD('koyokul',{gece:[1,1],sabit:[['edb_cRaf:2.6:4.4',[[-1.2,-3.9,0]],1]]}),
  b:[k(0,'Tolstoy',F('too','otur'),'.4 -1.6 10'),k(1,'Sofya',F('sofyay','yaz'),'.9 -1.5 5'),k(1,'Tolstoy',F('too'),'-1.9 -1.4 60'),k(2,'Tolstoy',F('tooy','yaz'),'.9 -1.5 5'),k(2,'Sofya',F('sofya'),'3.9 -1 300')],
  e:[[0,0,'edb_cIsk:#7a5f40',[[.4,-1.65,10]],1],[1,2,'edb_cMasa:#6b4f32:mk',[[1,-.15,5]],1],[1,2,'edb_cIsk:#6b4f32',[[.9,-1.6,5]],1],[1,1,'besikb',[[-3.6,1,30]],1.1],[0,0,'tahta',[[3.4,-2.6,-14]],.9],[2,2,'edb_cYigin:5',[[-2.4,-2.6,10],[3,.8,30],[-2,.9,60]],1]],
  c:[['y',[.4,-.2],12],['y',[.2,-.4],-12],['y',[.6,-.2],12]],
  ek(s,S,h){const C=['kcoc1','kkiz','kcoc2','kcoc1','kkiz','kcoc2'];KLB(s,h,0,C.slice(0,3),6,i=>{const a=(-62+i*26)*.01745,r=3.1;return[.4+Math.sin(a)*r,-1.6+Math.cos(a)*r,a*57.3+180]},1.75,['dizr']);lam(s,h,1,1,.15,2.05,-.4,.8);h.ales(.02,-.3,h.t[1],S,.02,2.05);oyna(s,h,2,2,'edb_cKagit',26,(i,T,q)=>{const u=sm(i*.03,i*.03+.12,q);return[1+Math.sin(i*2.4)*(1+i*.1)*u,lerp(1.7,.42,u)+Math.sin(u*3.1)*.7,.4+Math.cos(i*2.4)*(.8+i*.06)*u,i*50,1*sm(0,.1,u)]})}},
 {yer:'1812: Savaş ve Barış’ın içinde',z:'cayir',tepe:[[-10,-9,6,2.4],[9,-10,7,3]],orman:[[-13,1,2,4,'agac',2.6]],
  b:[k(0,'Prens Andrey',F('andrey','yat'),'-.4 1.4 75'),k(0,'Napolyon',F('napo'),'2.6 .2 300'),k(0,'Tolstoy',F('tooy'),'5.6 1.6 290'),k(1,'Pierre',F('pier','kalk2'),'.2 1.6 20'),k(1,'Tolstoy',F('tooy'),'5.8 1.8 290'),KG(1,'rusask','-2.8 -.6 170','2,2'),KG(1,'rusask','3.4 -1.2 190','2,2')],
  e:[[1,1,'top',[[-1.6,-2.4,180],[2,-2.6,175],[-5.4,-1.8,170]],2.2]],
  c:[['y',[.8,1],12],['o',[.4,.4],-12]],
  ek(s,S,h){oyna(s,h,0,0,'sako',7,i=>[4.6+i*1.1,s.y(4.6+i*1.1,-3.4-i%2),-3.4-i%2,290,2.05]);for(let T=-3;T<h.t[1];T+=.5)s.ekle('duman',{t:T,o:9,x:-14+rnd()*24,y:10+rnd()*2,z:-9-rnd()*5,vx:.5,r:1.6});DUM(s,h.t[1],S,-4,-5,1,1.5,.05);DUM(s,h.t[1],S,4,-6,1,1.5,.05);DUM(s,h.t[1],S,0,-8,1.5,1.8,.06,1);for(let q=h.t[1]+.6;q<S;q+=1.2)s.ates(q,-5+((q*7)%9),-4,3.14,1.7,20,1.4)}},
 {yer:'Yasnaya Polyana tarlaları',z:'bozkir',boya:(x,z,h)=>z>2.2&&z<9?((Math.floor(z*1.6)%2)?'#7a5636':'#8f6a44'):0,orman:[[-13,-6,2.6,5,'agac',3],[13,-6,2.6,5,'agac',3]],sabit:[['evIzba',[[-9,-7,24],[-2.6,-9,6],[4.4,-9,-6]],5],HUS([[10,-2.4,20],[11.6,.4,60]])],
  b:[k(0,'Tolstoy',F('toy','uzat'),'-3 3.4 88>.2 3.4 88','yavas'),k(0,'Köylü',F('mujik'),'4.6 .2 250'),k(1,'Tolstoy',F('toy','tut'),'-3.6 .4 75'),k(1,'Kızı Tatyana',F('sasa','tut'),'-4.8 1.2 75'),k(2,'Tolstoy',F('toyy','oku'),'.2 -.4 15'),k(2,'Konuk',F('kar2','tut'),'2.9 .2 300'),k(3,'Tolstoy',F('toy','egil'),'-.9 1.3 60'),k(3,'Hacı Murat',F('murat'),'4.4 -1.6 300')],
  e:[[0,0,'edb_cSaban',[],1],[1,1,'kazank',[[-2,.9,0]],1.15],[1,1,'edb_cUzun:7',[[3,-.6,0]],1],[2,2,'edb_cMasa:#8a6844:kc',[[.55,.85,15]],.98],[2,2,'edb_cIsk:#8a6844',[[.17,-.5,15]],1],[3,3,'edb_cDeve',[[.3,2,0]],1.3]].filter(q=>q[3].length),
  c:[['o',[1,1.6],12],['o',[.6,.4],-12],['y',[1,0],12],['y',[.8,.8],-12]],
  ek(s,S,h){const X=q=>lerp(-3,.2,q);oyna(s,h,0,0,'edb_cSaban',1,(i,T,q)=>[X(q)+2.1,.24,3.4,88,1]);oyna(s,h,0,0,'atgez',1,(i,T,q)=>[X(q)+6.4,.3+Math.abs(Math.sin(T*2.4))*.05,3.5,88,2.05]);KLB(s,h,1,['mujik','babus','mujik2','kcoc1'],8,i=>[.3+(i%4)*1.7,i<4?-1.95:.75,i<4?0:180],1.75,['sofra']);KLB(s,h,1,['babus','kkiz','mujik2','kcoc2'],6,i=>[-7.6-i*.1+(i%2)*1,2.6-i*.1+Math.floor(i/2)*1.3,60]);DUM(s,h.t[1],h.t[2],-2,.9,2,.35,.12);nur(s,h,3,3,()=>[4.4,2.4,-1.7],1.9,'#ffe3b8');for(const c of[-9,-2.6,4.4])DUM(s,0,S,c,-8,7,.45,.3)}},
 {yer:'Astapovo istasyonu',z:'kar',gece:[1,1],sabit:[['edb_cGar',[[0,-3.8,0]],1],['edb_cRay',[[0,3.6,0]],1],['edb_cFener',[[-7.6,.6],[7.6,.6]],.95]],orman:[[-13,-7,2.6,5,'cam',2.6],[13,-7,2.6,5,'cam',2.6]],
  b:[k(0,'Anna Karenina',F('annak'),'-.6 1 60'),k(0,'Vronski',F('vronski'),'1.8 .9 290'),k(0,'Tolstoy',F('too'),'-4.6 .2 80'),k(1,'Tolstoy',F('top_'),'-3.6 1 75>.6 1.2 60','yavas'),k(1,'Doktor Makovitski',F('doktor'),'-5 .2 75>-1 .2 65','yavas'),k(2,'Sofya',F('sofyas'),'-1.4 .2 200'),k(2,'İstasyon şefi',F('istasyon','tut'),'.6 -.1 300'),KG(2,'gazet','3.6 .7 285','2,2'),k(2,'Kızı Saşa',F('sasa'),'-3 .8 100')],
  c:[['y',[.4,.8],-12],['o',[.6,1],12],['y',[.2,.4],-10]],
  ek(s,S,h){KAR(s,0,S);oyna(s,h,0,0,'lokomotif',1,()=>[9.9,.42,3.6,270,3.2]);oyna(s,h,1,1,'lokomotif',1,(i,T,q)=>[lerp(13,9.9,sm(0,.3,q)),.42,3.6,270,3.2*sm(0,.12,q)]);DUM(s,h.t[1],h.t[2],7,3.6,5.6,.6,.12);DUM(s,0,h.t[1],4.4,3.4,5.6,.6,.1);DUM(s,0,h.t[1],-5,3,.5,.9,.12);DUM(s,0,h.t[1],5,3,.5,.9,.12);h.ales(-7.6,.6,h.t[1],h.t[2],.09,5.1);h.ales(7.6,.6,h.t[1],h.t[2],.09,5.1);isik(s,h,1,1,-7.6,.9,1.5,'#ffd98a',6,.5);isik(s,h,1,1,7.6,.9,1.5,'#ffd98a',6,.5);isik(s,h,2,2,0,-.6,1.2,'#ffe8b8',8,.35)}},
 {yer:'Stari Zakaz Ormanı',z:'cayir',tepe:[[9,-6,6,1.6]],orman:[[-11,-9,4,8,'agac',3.2],[10,-9,4,8,'agac',3.2]],sabit:[HUS([[-4.6,-3.4,10],[-1.6,-5.4,50],[2.8,-4.6,90],[5.6,-2.4,20],[-7.4,-.6,70],[8,1,40],[-9.4,3,20]],1.2),['edb_cMezar:yesil',[[0,.2,18]],1.2]],
  b:[k(0,'Sofya',F('sofyas'),'-2.4 1.6 120'),k(1,'Bir çocuk',F('tcb'),'-1.7 1.9 110'),k(1,'Tolstoy’un gölgesi',F('toy'),'3 -.8 300')],
  c:[['o',[0,.6],12],['y',[.4,.8],-12]],
  ek(s,S,h){KLB(s,h,0,['mujik','babus','ogren','mujik2','yaskad','sasa','kar2'],20,i=>{const a=(-120+i*12.6)*.01745,r=4.4+i%2*1.3;return[Math.sin(a)*r,.4-Math.cos(a)*r*.8+1,0].map((v,j)=>j==2?Math.atan2(-Math.sin(a),Math.cos(a)*.8)*57.3:v)});oyna(s,h,0,1,'kuscuk',5,(i,T)=>[-9+((T*1.1+i*3)%20),9+Math.sin(T+i)*.5,-4-i,90,.7]);isik(s,h,1,1,0,.2,1.7,'#f4ffd0',11,.2)}}
]);
Object.assign(KISI,{tcb0:{...KISI.tcb,tut:0},tosn:{g:'ceket',c:'#4a5648',pn:'#5a6470',gm:'#4a5648',sac:'#5a3c24',by:'palabiyik',ek:[['apolet','#d9b04a','#7a2420'],['cizme'],['kepe','#3a4a38']]},rusask:{g:'ceket',c:'#34503f',pn:'#dfe0d6',gm:'#34503f',sac:'#4a3220',by:'orta',ek:[['apolet','#a8342f','#a8342f'],['kayis'],['kepe','#2a4234'],['cizme']],tut:'tufek'}});
const DNZ2=(x,z)=>-z-8.6+Math.sin(x*.4)*.5;
PY('hugo',[
 {yer:'Paris, Feuillantines bahçesi',z:'cayir',orman:[[-12,-6,3.4,7,'agac',3.2],[12,-6,3.4,7,'agac',3.2],[-13,3,2,3,'agac',3]],sabit:[['evMansart',[[0,-10.6,0]],7],['edb_cSutun:3:k',[[-7,-3.4],[7.4,-3.2]],1],['edb_cSutun:4.6',[[-5,-4.4],[5.2,-4.4]],1],['edb_cBank',[[3.6,-.4,-16]],1]],
  b:[k(0,'Victor',F('hcc','kalk'),'-3 2.4 80>.4 2.2 70','yavas'),k(0,'Ağabeyleri',F('hcoc2'),'-5 1.6 80>-1.4 1.2 75','yavas'),k(0,'Annesi',F('hann','tut'),'2.6 1.4 290'),k(0,'Subay babası',F('hgen'),'4.2 1.6 285'),k(1,'Victor Hugo',F('hugy','oku'),'3.6 -.35 -16'),k(2,'Victor Hugo',F('hug','tut'),'-.8 1.6 70'),k(2,'Adèle Foucher',F('adelg','tut'),'1 1.6 290'),k(2,'',F('parisk'),'4.6 -1 300'),k(2,'',F('klasik'),'-4.4 -.6 60')],
  e:[[0,2,'gulbah',[[-3.6,-1.4,0]],.5]],
  c:[['o',[.6,1],14],['y',[2.6,.2],-12],['y',[.2,1.2],12]],
  ek(s,S,h){oyna(s,h,0,2,'kuscuk',6,(i,T)=>[-10+((T*1.1+i*3)%22),9+Math.sin(T+i)*.5,-4-i,90,.7]);oyna(s,h,2,2,'cicekb',26,(i,T)=>[((i*3.7)%6)-3,7-((T*.9+i*.5)%6.6),1+((i*2.3)%3)-1.5,T*60+i*30,.8])}},
 {yer:'Notre-Dame Katedrali, Paris',z:'tas',boya:()=>'#a39c8c',sabit:[['edb_cNotre',[[0,-5.6,0]],.95],['evMansart',[[-12,-6,40],[12,-6,-40]],6]],
  b:[k(0,'Victor Hugo',F('hug','tut'),'0 1.8 10'),k(0,'Théophile Gautier',F('roman','kalk2'),'2.1 1 300'),k(1,'Quasimodo',F('quasi','diz'),'-.5 1.8 50'),k(1,'Esmeralda',F('esme','tut'),'1.2 1.9 285'),k(1,'Victor Hugo',F('hugy'),'5.6 1.2 290'),k(2,'Victor Hugo',F('hug','soyle'),'-.6 2.2 150'),k(2,'Mimar',F('klasik','tut'),'1.4 1.8 250')],
  e:[[1,1,'edb_cPansu:',[],1],[2,2,'iskelek',[[-4.4,-3.4,0],[4.6,-3.4,0]],2],[2,2,'tas:#c9bea4',[[5.4,.6],[6.6,1.2],[6,2.2]],1]].filter(q=>q[3].length),
  c:[['o',[0,.4],12],['y',[.5,1.2],-12],['o',[0,-2.6],10]],
  ek(s,S,h){KLB(s,h,0,['klasik','klasik2','bey3'],8,i=>[-5.6+(i%4)*1.2,-.4+Math.floor(i/4)*1.5,70],1.68,['kalk','','uzat']);KLB(s,h,0,['roman','grigor','hug2','ogr2'],9,i=>[3.2+(i%4)*1.2,-1+Math.floor(i/4)*1.4,290],1.68,['kalk2','kalk','','iki']);KLB(s,h,1,['tur1','tur2','londra1','basimci','kadin16'],16,i=>{const a=(-105+i*14)*.01745,r=4.8+i%2*1.2;return[Math.sin(a)*r,1-Math.cos(a)*r*.85,Math.atan2(-Math.sin(a),Math.cos(a))*57.3]});KLB(s,h,2,['parisi','mujik2','basimci'],5,i=>[-6.5+i*.9+(i>2?7:0),-1.4+i%2,i>2?300:60],1.68,['uzat','tut'])}},
 {yer:'Villequier, Seine kıyısı',z:'cayir',nehir:{yol:[[-18,-5],[-6,-6],[5,-5.2],[18,-6.4]],en:5},tepe:[[-9,-13,6,3.4],[7,-14,7,4]],orman:[[-12,1,2.6,5,'agac',3],[11,-11,3,5,'agac',2.8]],
  b:[k(0,'Victor Hugo',F('humg','tut'),'.4 1.6 40'),k(0,'',F('parisi'),'3.8 .4 290'),k(1,'Victor Hugo',F('humc','tut'),'-5 3.4 70>-1 1.8 60','yavas')],
  e:[[1,1,'edb_cMezar:tas',[[1.5,1.4,-30],[3.9,-.2,-24]],.85],[0,0,'edb_cMasa:#6b4f32:c',[[3.6,2.4,-20]],.95]],
  c:[['o',[.6,-.4],12],['y',[.2,1.2],-12]],
  ek(s,S,h){oyna(s,h,0,0,'edb_cYelkenli',1,(i,T)=>[-2.8+Math.sin(T*.3)*.5,.05+Math.sin(T*1.3)*.05,-5,20+Math.sin(T*.4)*8,1,1.25]);oyna(s,h,0,0,'edb_cSapka',1,(i,T)=>[-.6+T*.12,.1,-4.4,T*12,1]);oyna(s,h,1,1,'gunesb',1,(i,T,q)=>[-6,lerp(1,6,q),-15,0,1.6]);DUM(s,h.t[1],S,-4,-6,.3,1,.1);DUM(s,h.t[1],S,5,-6,.3,1,.1)}},
 {yer:'Guernsey, Hauteville House',...OD('hauteville',{z:'cayir',boya:(x,z,y)=>z>-5?'#7f9058':0,duz:(x,z)=>z<-5?lerp(.34,-1.2,sm(-5,-7,z)):.34,sabit:[['edb_cRaf:2:1.5',[[-4.6,-3.9,0]],1]]}),
  b:[k(0,'Victor Hugo',F('hum'),'-.4 -.4 30'),k(0,'Juliette Drouet',F('parisk'),'2.6 -.9 310'),k(1,'Victor Hugo',F('huoy','kursu'),'-.2 -1.2 10'),k(2,'Victor Hugo',F('huo','tut'),'-4.2 .2 70'),k(2,'Adèle',F('adele','tut'),'4.6 -.6 290'),k(3,'Victor Hugo',F('huo','uzat'),'-.9 -.6 40'),k(3,'Oğlu Charles',F('charlv','tut'),'2 -.4 290')],
  e:[[0,0,'edb_cValiz',[[-1.9,.2,20],[-2.6,-.9,60]],1],[1,1,'edb_cKursu',[[-.02,-.1,10]],1],[1,1,'edb_cYigin:5',[[2.8,-2.6,20]],1],[2,2,'edb_cUzun:7.4',[[.4,.2,0]],.82],[3,3,'edb_cMasa:#3a2a20:k',[[4.4,-2.4,-10]],1],[3,3,'edb_cKursu',[[-3.6,-2,20]],1]],
  c:[['y',[.6,0],12],['y',[.2,-.2],-12],['y',[.2,.2],12],['y',[.6,0],-12]],
  ek(s,S,h){const C=['tcoc1','tcoc2','tcoc3'];KLB(s,h,2,C,5,i=>[-2+i*1.2,-1.02,0],1.75,['sofra']);KLB(s,h,2,['tcoc2','tcoc3','tcoc1'],5,i=>[-2+i*1.2,1.42,180],1.75,['sofra']);for(let T=-1;T<h.t[1];T+=.014)s.ekle('ok',{t:T,o:.6,x:(rnd()-.5)*28,y:9,z:-6-rnd()*9,vx:-3,vy:-15,r:.5});DUM(s,0,h.t[1],0,-10,6,1.4,.1,1);oyna(s,h,1,3,'edb_cMarti',6,(i,T)=>[-10+((T*1.4+i*3.6)%21),6+Math.sin(T+i)*.6+i%3,-8-i%3,90,1])}},
 {yer:'Paris, Sefiller’in sokakları',z:'tas',boya:()=>'#8f897e',gece:[0,1],sabit:[PTB(-9),['edb_cFener',[[-5.8,-2.4],[6,-2.6]],1]],
  b:[k(0,'Jean Valjean',F('valj','tut'),'-.8 1.6 70'),k(0,'Piskopos Myriel',F('piskop','tut'),'1.1 1.6 290'),k(0,'Victor Hugo',F('huoy'),'5.4 1.2 290'),k(1,'Cosette',F('cos'),'-1.4 2.2 75>.2 2 60','yavas'),k(1,'Jean Valjean',F('valj2','egil'),'2 1.7 275'),k(1,'Victor Hugo',F('huoy'),'5.8 .6 290'),k(2,'Gavroche',F('gavr','kalk'),'-.2 2.4 20'),k(2,'Enjolras',F('enj'),'2 .2 340'),k(2,'Victor Hugo',F('huoy'),'5.8 2.2 290')],
  e:[[0,0,'kapih',[],1],[1,1,'kuyu',[[-4.4,1,0]],1.5],[2,2,'barikatk',[[0,-1.8,0]],1.7],[2,2,'edb_cMasa:#6b4f32:',[[-4,-.4,60]],1],[2,2,'edb_cIsk',[[4.6,-.4,120],[-5.4,1.2,200]],1]].filter(q=>q[3].length),
  c:[['y',[.3,1],12],['y',[.6,1.4],-12],['y',[.4,1.2],10]],
  ek(s,S,h){for(const[x,z]of[[-5.8,-2.4],[6,-2.6]]){h.ales(x,z,h.t[0],h.t[2],.09,5.4);isik(s,h,0,1,x,z+.4,1.5,'#ffd98a',6,.4)}isik(s,h,0,0,.3,1.7,1.5,'#ffe6b0',9,.28);lam(s,h,0,0,.55,2.1,2,.55);isik(s,h,1,1,1,1.9,1.5,'#dfe6ff',9,.25);YLZ(s,h,0,1,40);KLB(s,h,2,['isyan','grigor','ogr2','isyan'],6,i=>[-4.4+i*1.8,-3.4,180],1.68,['uzat','']);oyna(s,h,2,2,'edb_cBayrak',1,(i,T)=>[-1.6,1.7,-2,Math.sin(T*2)*8,1]);DUM(s,h.t[2],S,-3,-5,1,1.2,.07);DUM(s,h.t[2],S,4,-5,1,1.2,.07);for(let q=h.t[2]+2;q<S;q+=1.9)s.duy(q,'tufek',.35)}},
 {yer:'Paris, Zafer Takı',z:'tas',boya:()=>'#a8a090',sabit:[['edb_cTak',[[0,-6.6,0]],1.05],['evMansart',[[-12,-6,40],[12,-6,-40]],6.2]],orman:[[-13,3,1.6,3,'agac',2.8],[13,3,1.6,3,'agac',2.8]],
  b:[k(0,'Victor Hugo',F('huy','kalk'),'0 -.6 10'),k(0,'Torunu Jeanne',F('tcoc2'),'1.4 -.2 340'),k(0,'Torunu Georges',F('tcoc3'),'-1.3 -.2 20'),k(3,'Genç Victor Hugo',F('hug','tut'),'0 1.6 10'),k(3,'Cosette',F('cos2'),'1.6 2 340'),k(3,'Gavroche',F('gavr','kalk'),'-1.6 2 20'),k(3,'Jean Valjean',F('valj2'),'2.9 .9 320'),k(3,'Esmeralda',F('esme'),'-2.9 .8 40')],
  e:[[1,1,'edb_cCenaze',[[0,-4.8,0]],1.1]],
  c:[['o',[0,.6],12],['o',[0,-.8],-12],['o',[0,0],10],['y',[0,1.2],-12]],
  ek(s,S,h){const C=['parisa','parisk','parisi','ogr2','adele','hug2','sasa','charlv','tcoc1'];KLB(s,h,0,C,22,(i,T)=>{const a=(i%2?1:-1)*(.42+(i%11)/10*1),r=4.9+Math.floor(i/11)*1.5;return[Math.sin(a)*r,.4+Math.cos(a)*r*.9,Math.atan2(-Math.sin(a),-Math.cos(a))*57.3]},1.68,['','kalk','']);oyna(s,h,0,0,'cicekb',40,(i,T)=>[((i*3.7)%10)-5,7-((T*1.1+i*.4)%6.6),((i*2.3)%5)-1,T*60+i*30,.9]);
   for(const z of[1,2])KLB(s,h,z,C,40,i=>{const k=i%2?1:-1,j=Math.floor(i/2);return[k*(3.9+(j%2)*1.3+(j%3)*.2),-2+Math.floor(j/2)*1.05,k>0?270:90]});oyna(s,h,1,1,'edb_cCelenk',14,i=>{const k=i%2?1:-1,j=i>>1;return[k*(1.9+(j%2)*.7),.34,-4.6+j*.62,k*-30,.9]});
   oyna(s,h,2,2,'edb_cCenaze',1,(i,T,q)=>[0,.34,lerp(-6,1,q),0,1.1]);for(const x of[-.75,.75])oyna(s,h,2,2,'atgez',1,(i,T,q)=>[x,.34+Math.abs(Math.sin(T*2.6+x))*.05,lerp(-6,1,q)+5.3,0,2]);KLB(s,h,2,['parisa','charlv'],4,(i,T,q)=>[(i%2?1.2:-1.2),lerp(-10,-3.4,q)+Math.floor(i/2)*1.4,0,1]);for(let q=h.t[2];q<h.t[3];q+=1.6)s.duy(q,'davul',.35)}}
]);
Object.assign(KISI,{hcoc2:{g:'gomlek',gm:'#8a6a4a',pn:'#d9d0bc',sac:'#8a5a30',st:'dalga',boy:.74,t:'#e6b898',ek:[['dus']]},adelg:KB('#efe6d6',{sac:'#1f1612',w:.4,ek:[['sal','#a8445a']]}),klasik2:TK('#4a5a4a',{sac:'#d9d5cc',st:'kisa',yas:1,kr:'#15151a',h:'silindir',hc:'#2a2a2a'}),bey3:TK('#6b5a4a',{sac:'#8a8276',st:'geri',yas:.7,by:'pos',kr:'#15151a'}),hug2:TK('#34506b',{pn:'#8a8276',sac:'#8a4a24',st:'uzun',b:'#8a4a24',uz:.4}),ogr2:TK('#5a4a3a',{pn:'#4a5a6a',sac:'#2a1a12',st:'kivircik',by:'ince'}),kadin16:{g:'elbise',c:'#4a5a6a',kadin:1,sac:'#4a2c18',st:'topuz',ek:[['onluk','#efe6d0',.34],['baslik']]},humg:{g:'palto',c:'#2f2b2e',gm:'#f3efe6',sac:'#5a4636',st:'geri',goz:'#5a4a36',gen:1.06,yas:.4,t:'#e0b292',e:'gazete'},humc:{g:'palto',c:'#2f2b2e',gm:'#f3efe6',sac:'#5a4636',st:'geri',goz:'#5a4a36',gen:1.06,yas:.4,t:'#e0b292',at:'#1d1b20',tut:'demet'}});
EL.demet=([x,y,z])=>[...AR(9,i=>{const a=i*2.4,r=.02+i*.008;return[[KR(.03,1,.9,1,7,6),['#b8324a','#8a5aa8','#c8485a'][i%3],x+Math.cos(a)*r,y+.16+i%3*.02,z+.05+Math.sin(a)*r],[mv(KR(.04,1,.3,.6,6,5),x+Math.cos(a+1)*.08,y+.11,z+.05+Math.sin(a+1)*.08,a,a),'#3f6a3a']]}),cub([x,y-.08,z],[x,y+.13,z+.04],.02,.03,'#4f7a3a')];
const KHK=(a=0)=>({z:'cayir',tepe:[[-12,-10,6,4],[12,-11,6,5]],orman:[[-10,-5,4,9,'cam',2.7],[10,-5,4,9,'cam',2.7],[0,-13,4,8,'cam',3]],sabit:[['edb_cKulube',[[0,-4.2,0]],1]]});
PY('goethe',[
 {yer:'Frankfurt, aile evi',...OD('frank',{sabit:[['edb_cIsk:#6b4628:#8a3a3a',[[4.6,-2.6,-30]],1]]}),
  b:[k(0,'Johann',F('gcc','tut'),'-1 1.3 110'),k(0,'Büyükannesi',F('gnine','uzat'),'-2.9 .5 80'),k(0,'Kız kardeşi Cornelia',F('gkiz'),'.2 2.2 150'),k(1,'Goethe',F('gogk'),'-.9 .6 60'),k(1,'Herder',F('herder'),'1.3 .5 300')],
  e:[[0,0,'edb_cKukla',[[1.9,-1.4,-14]],1.05],[1,1,'edb_cMasa:#6b4628:mkc',[[.4,-1.7,0]],1],[1,1,'edb_cYigin:7',[[3.6,-1.6,20]],1],[1,1,'edb_cYigin:4',[[-3,-1.6,60]],1]],
  c:[['y',[.2,.4],12],['y',[.2,.2],-12]],
  ek(s,S,h){ocak(h,-4.9,S);mumal(h,[],S);lam(s,h,0,0,1.9,3.2,-2,1)}},
 {yer:'Wetzlar yakınında bir köy',z:'cayir',orman:[[-12,-2,3,6,'agac',3.4],[12,-2,3,6,'agac',3.4]],sabit:[['evKarkas',[[-8.4,-7.4,22],[-1.6,-9,4],[5.6,-8.4,-10]],6.4],['kuyu',[[6.6,-.6]],1.5]],
  b:[k(0,'Lotte',F('lotte','tut'),'.3 1 10'),k(0,'Goethe',F('gow'),'4.2 .6 290'),k(1,'Goethe',F('gob'),'-.6 1.4 30'),k(1,'Werther gibi giyinenler',F('werther'),'1.9 1 320'),k(1,'',F('wert2'),'3.4 .2 310'),k(1,'',F('wert3'),'-3 .4 50'),k(1,'Lotte',F('lotte0'),'-5.2 -.8 60'),k(1,'Nişanlısı Kestner',F('kestner'),'-6.4 -.4 60')],
  c:[['y',[1,1],12],['o',[.2,.6],-12]],
  ek(s,S,h){KLB(s,h,0,['gkiz','tcoc3','tcoc2','kcoc2g','gkiz2'],6,i=>{const a=(-75+i*30)*.01745,r=1.9+i%2*.4;return[.3+Math.sin(a)*r,1+Math.cos(a)*r,a*57.3+180]},1.75,['uzat','tut'])}},
 {yer:'Ilmenau, Kickelhahn tepesi',...KHK(),gece:[1,1],
  b:[k(0,'Goethe',F('gow'),'-1 2 40'),k(0,'Dük Karl August',F('dukk','uzat'),'1 2.1 320'),k(1,'Goethe',F('gotu','soyle'),'2.5 -.5 205'),k(2,'Goethe',F('gok','otut'),'.2 .9 10')],
  e:[[2,2,'edb_cMasa:#7a5f40:k',[[.45,2.2,10]],.98],[2,2,'edb_cIsk:#7a5f40',[[.18,.8,10]],1],[2,2,'kafat',[[-.5,2.35,20,1.08]],.42],[1,1,'edb_cDuvarYazi',[[2.2,-1.72,0,3]],1]].filter(q=>q[3].length),
  c:[['o',[0,1],12],['y',[1.6,-.2],-26],['y',[.4,1],12]],
  ek(s,S,h){oyna(s,h,0,0,'atgez',2,i=>[4.4+i*1.7,.34,.6-i*.8,250,2.1]);YLZ(s,h,1,1,60);oyna(s,h,1,1,'ayb',1,()=>[-7,11,-13,0,1.5]);isik(s,h,1,1,2.4,-.9,1.1,'#ffdf9a',6,.35);oyna(s,h,0,2,'kuscuk',4,(i,T)=>[-9+((T*1.1+i*3)%20),9+i*.4,-5-i,90,T>h.t[1]&&T<h.t[2]?.01:.7])}},
 {yer:'İtalya, eski Roma kalıntıları',z:'bozkir',tepe:[[-11,-12,6,4],[10,-13,7,3.4]],orman:[[-12,1,2.6,5,'cam',2.6]],sabit:[['edb_cSutun:6.5',[[-2.4,-5.6],[.8,-5.8],[4,-5.6]],1],['edb_cArsitrav',[[.8,-5.7,0]],1],['edb_cSutun:3.4:k',[[-5.6,-4.4],[7,-3.8]],1],['edb_cParca',[[5.4,-.4,30],[-5,-.6,70],[8,1,10]],1],['edb_cLimon',[[-7.4,.6],[8.8,-1.8],[-8.6,-2.6]],1]],
  b:[k(0,'Goethe',F('goi'),'-3.4 1 75>.4 1.6 40','yavas'),k(1,'Goethe',F('goi','otur'),'.2 .8 20'),k(1,'',F('ikiz_'),'3 -.6 290')],
  e:[[0,0,'edb_cPosta',[[7.4,1.4,-60]],1],[1,1,'edb_cParca',[[.1,.55,20]],.95]],
  c:[['o',[.8,.6],12],['o',[.4,.4],-12]],
  ek(s,S,h){oyna(s,h,0,1,'kuscuk',5,(i,T)=>[-9+((T*1.1+i*3)%20),9+Math.sin(T+i)*.5,-5-i,90,.7]);oyna(s,h,1,1,'koyun',6,(i,T)=>[4.6+(i%3)*1.4,.34,-2.4-Math.floor(i/3)*1.2,200+i*40+Math.sin(T*.4+i)*10,1.35])}},
 {yer:'Weimar, Goethe’nin evi',...OD('weimar',{sabit:[['edb_cMasa:#7a5a3a:kc',[[3.3,-1,-14]],1],['edb_cIsk:#7a5a3a:#4a5a6a',[[3.6,-2.3,-14]],1]]}),
  b:[k(0,'Goethe',F('gom','tut'),'-1.3 .7 65'),k(0,'Schiller',F('schil'),'.9 .7 300'),k(1,'Napolyon',F('napog','uzat'),'1.2 .7 295'),k(1,'Goethe',F('gom'),'-1.2 .7 65'),k(1,'',F('hgen'),'3.2 1 290'),k(2,'Goethe',F('gok65','oku'),'-1.6 -.4 35'),k(2,'Hafız’ın hayali',F('hafiz'),'1.3 .3 310')],
  e:[[2,2,'edb_cKoltuk:#5a4a6a',[[-1.65,-.55,35]],1.02]],
  c:[['y',[.3,.4],12],['y',[.5,.4],-12],['y',[.3,.2],12]],
  ek(s,S,h){nur(s,h,2,2,()=>[1.3,2.3,.1],1.9,'#bff0d8');kiv(s,h.t[2]+1,S,1.3,.6,.4,.7,.08,.7);oyna(s,h,0,0,'edb_cKagit',7,(i)=>[-3+i*.9,.42,2+Math.sin(i*3)*.6,i*50,1])}},
 {yer:'Faust’un çalışma odası',...OD('faust',{sabit:[['edb_cRaf:3.4:5.2',[[-3.8,-3.9,0]],1],['edb_cYigin:7',[[-5.4,-1.8,10],[1.4,-3.4,40]],1],['edb_cMasa:#3a2a1c:mk',[[-1.8,-1.4,20]],1],['edb_cKure',[[.3,-3.2,0]],1]].filter(q=>q[1].length)}),
  b:[k(0,'Faust',F('faust','iki'),'.6 .4 15'),k(1,'Faust',F('faust'),'-1 .6 60'),k(1,'Mephisto',F('mefi','tut'),'1.9 .5 300'),k(2,'Faust',F('faustg','uzat'),'-1 .8 70'),k(2,'Gretchen',F('gret'),'1 .9 300'),k(2,'Mephisto',F('mefi'),'4.3 -1.4 300'),k([0,2],'Goethe',F('goyg'),'-4.3 1.2 70')],
  c:[['y',[-.2,.1],12],['y',[.4,.3],-12],['y',[.2,.4],12]],
  ek(s,S,h){mumal(h,[[-2.35,-1.3,2.05]],S);lam(s,h,0,2,-2.3,2.3,-1.2,1.5);const a=h.t[1];oyna(s,h,1,1,'edb_cKopek',1,(i,T)=>[2,.36,.5,290,1.05*(1-sm(a+3.4,a+4,T))]);puf(s,a+3.4,1.9,.8,.5,34,{r:.7,kara:1,o:2.2});kiv(s,a+3.4,a+6,1.9,.5,.5,.6,.02,1.6);s.duy(a+3.4,'top',.7);isik(s,h,1,1,1.9,.5,1,'#ff7a5a',8,.3);isik(s,h,2,2,1,.9,1,'#fff2cf',9,.3);YLZ(s,h,0,0,20)}},
 {yer:'Ilmenau ve Weimar, 1831–1832',z:'cayir',duz:()=>.34,orman:[[-12.5,-8,2.6,6,'cam',2.7],[12.5,-8,2.6,6,'cam',2.7],[0,-14,2.6,5,'cam',2.8]],
  b:[k(0,'Goethe',F('goyp'),'1.1 .2 150'),k(0,'Yol arkadaşı Mahr',F('oduncu'),'-1.6 .8 90'),k(1,'Goethe',F('goyy','yaz'),'.2 -.6 10'),k(2,'Goethe',F('goyb','otur'),'-.1 -.1 15'),k(2,'Gelini Ottilie',F('ottil','uzat'),'-2.2 .2 70')],
  e:[[0,0,'edb_cDuvarYazi',[[2.2,-1.72,0,3]],1],[0,0,'edb_cKulube',[[0,-4.2,0]],1],[1,2,'edb_cOda:weimar',[[0,0,0]],1],[1,1,'edb_cMasa:#7a5a3a:kc',[[.45,.7,10]],.98],[1,1,'edb_cIsk:#7a5a3a:#4a5a6a',[[.18,-.7,10]],1],[2,2,'edb_cKoltuk:#4a5a4a',[[-.15,-.25,15]],1.05],[2,2,'edb_cYigin:5',[[2.2,0,10]],1]],
  c:[['y',[.8,.2],-26],['y',[.4,.2],12],['y',[0,.1],-12]],
  ek(s,S,h){isik(s,h,2,2,-.1,-.1,1.6,'#fff3c8',11,.35);oyna(s,h,0,0,'edb_cYaprak',26,(i,T)=>[((i*3.7)%16)-8,7.4-((T*.8+i*.5)%7),((i*2.3)%9)-3,T*50+i*30,1,Math.sin(T+i)])}}
]);
Object.assign(KISI,{lotte0:{...KISI.lotte,tut:0},wert2:{...KISI.werther,sac:'#2a1a12',ek:[['rokoko','#3a5f94'],['kuyruk','#2a1a12'],['cizme','#3a2618']],e:'kitap'},wert3:{...KISI.werther,sac:'#b0824a',ek:[['rokoko','#3a5f94'],['kuyruk','#b0824a'],['cizme','#3a2618']],e:'kitap'},kcoc2g:{g:'gomlek',gm:'#5a7a5a',pn:'#8a7a5a',sac:'#8a5a30',st:'dalga',boy:.6,t:'#e6b898',ek:[['dus']]},gkiz2:{g:'elbise',c:'#7a9ab8',kadin:1,sac:'#6b4426',st:'topuz',boy:.64,t:'#ecc4a4'},gotu:{...KISI.gob,e:0,tut:'tuy'},ikiz_:{g:'gomlek',gm:'#efe6d0',pn:'#6b5f4c',sac:'#2a1a12',st:'kivircik',h:'hasir',hc:'#d9b86a',as:'#6b4a2c',tut:'degnek'},gok65:{...KISI.gom,sac:'#8a7a64',yas:.8,e:'kitap',ek:[['jabo']]},goyg:{...KISI.goyy,e:'defter'},goyb:{g:'palto',c:'#6b5f52',pn:'#4a4440',gm:'#f3efe6',sac:'#dcd8d0',ks:'#a8a094',st:'geri',burun:1.18,goz:'#3a2416',yas:1,gen:1.06,t:'#deb296'},ottil:KB('#8a7a9a',{sac:'#6b4426',w:.42,ek:[['sal','#efe3c4'],['dusk']]})});
}
