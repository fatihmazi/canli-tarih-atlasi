// 1299 öncesi ve MEB programından tamamlanan olaylar. Veri olay.py ile üretilir.
{const K=KLP,D=180,{tp,duz,ele,EV,cim}=K,{sm,cl,lerp,rnd}=Maket;
const flama=(d,c1,c2)=>{const f=q=>/^sancak[OM]/.test(q)?'flama:'+(q.includes(':')?c2:c1):q;d.sabit=d.sabit.map(q=>[f(q[0]),...q.slice(1)]);d.birlik=d.birlik.map(b=>({...b,tip:f(b.tip)}));return d};
const cols=x=>x.split('/').map(l=>l.split(',').map(p=>p.trim().split(' ').map(Number)));
const uz=(L)=>{let a=1e9,b=-1e9,c=1e9,e=-1e9;L.flat().forEach(([x,y])=>{a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);e=Math.max(e,y)});return[(a+b)/2,(c+e)/2,Math.max((b-a)*.8,(e-c)*1.25)]};
const DVR=['#34608f','#8f231c'];
const kur=(y,ad,sah,yz,buyuk)=>{const kod=sah[0],g=sah.slice(2),eski=y<1299,yeni=y>=1908,er2=y>=1826,sfr=yz.length>1?14:10;let d;
 const yazi=yz.map((q,i)=>[i?sfr*.5:0,q[0],q[1]]);
 if(kod=='M'){const[a,b,f='']=g.split(';'),A=a.split(','),B=b.split(',');d=K.meydan(ad,yazi,{sure:sfr+2,biz:A,rakip:B,kazan:!f.includes('k'),top:f.includes('T')?1:0,rtop:f.includes('T')?1:0,topt:yeni?'sahratopu':'top',tufek:f.includes('t')?1:0,nm:f.includes('o')&&0||36,da:/fil/.test(b)?10:24,dm:36,renk:y<1200&&/fil|22282c/.test(b)?(x,z)=>(x*.6+z)%8>4?'#d9c08a':'#cfb47c':undefined});if(eski||!/S/.test(''))flama(d,DVR[0],DVR[1])}
 else if(kod=='K'){const[a,b,f='']=g.split(';');d=K.kusat(ad,yazi,{sure:sfr,asker:a,savunan:b,okcu:y>1500?'nizam:#3f6b45:#2b2b2b':'okcu',tufek:y>1500?1:0,top:f.includes('T')?1:0,deniz:f.includes('d')?'kadirga':0,bayrak:'#34608f'});if(eski)flama(d,'#34608f','#34608f');d.efekt=(e0=>s=>{e0(s);if(eski)s.birim.filter(q=>/^sancakO/.test(q.tip)).forEach(q=>{s.ic.remove(q.m);q.m=Maket.kume('flama:#34608f',q.n);q.tip='flama:#34608f';s.ic.add(q.m)})})(d.efekt)}
 else if(kod=='D'){const[a,b]=g.split(';');d=K.deniz(ad,yazi,{sure:sfr,biz:a,rakip:b});if(y<1400){const f=d.efekt;d.efekt=s=>{s.ates=(t,x,z,y)=>s.okat(t,x,z,y);f(s)}}}
 else if(kod=='C'){const[n,c]=g.split(';');d=K.culus(ad,n,yz[0][1],{bas:yz[0][0],renk:c,asker:y<600?'atliokcu:#8a6238':'mizrak:'+c,sure:sfr});d.yazi=yazi;d.birlik=d.birlik.map(b=>({...b,tip:b.tip.replace(/^(padisah|vezir)/,'hakan')}));if(y<600){const b=d.birlik.filter(b=>/^as/.test(b.ad));b.forEach(q=>{q.n=9;q.ara=[2,2.2];q.at=1})}flama(d,c,c)}
 else if(kod=='A'||kod=='F'){const[b,t,t1,t2,...m]=g.split('~');const ek={giris:yz[0][1],bas:yz[0][0],baslik:b,tarih:t,madde:m,taraf:[t1,t2],renk:kod=='F'?['#c3342b','#34608f']:['#c3342b','#34608f']};
  if(kod=='A')d=K.antlasma(ad,{...ek,karsi:yeni?'lider':er2?'nizam':'vezir'});else d=K.ferman(ad,{...ek,halk:y<0?'antik':er2?'kalabalik':'koylu'});
  if(yz[1])d.yazi=[[0,...yz[0]],[d.par.kap-.2,...yz[1]]],d.sure+=4,d.kam[d.kam.length-1][0]=d.sure;
  const tur=y<0?'antik':eski?'hakan':yeni?'lider':null;if(tur)d.birlik=d.birlik.map(b=>({...b,tip:b.tip.replace(/^vezir/,tur)}));
  if(eski||(kod=='A'&&yeni&&!/Türk|TBMM|İstanbul|Temsil/.test(t1+t2)))d.birlik=d.birlik.map(b=>({...b,tip:b.tip.replace(/^(yeniceri|nizam|piyade.*)$/,eski?'mizrak:#8a6238':'er')}));else if(yeni)d.birlik=d.birlik.map(b=>({...b,tip:b.tip.replace(/^yeniceri$/,'er:#8a7a52:#6f6240')}));
  if(eski||kod=='A')flama(d,ek.renk[0],ek.renk[1])}
 else if(kod=='Y'){const m=g.split(';').map(q=>{const[a,x,z,r,s]=q.split(',');return[a,+x,+z,+r,+s||1]});d=K.yapi(ad,yazi,{sure:sfr,m,h:6});if(y<1000)d.birlik=d.birlik.map(b=>b.ad=='us'?{...b,tip:'antik'}:b);if(y<-3000)d.birlik=d.birlik.filter(b=>b.ad!='tas'),d.sabit=d.sabit.filter(q=>q[0]!='ev')}
 else if(kod=='H'){let tip='',[...r]=[...g.split('/')];const L=r.map(q=>{const[p,t]=q.split(';');if(t&&t!='-'&&!tip)tip=t;return cols(p)[0]}),c=uz(L),gz=/karaka|kadirga|zirhli/.test(tip);if(tip.includes('+'))tip=tip.split('+');const b=cl(c[2]*1.5,34,170);d={olay:ad,sure:sfr};K.yol(ad,yazi,{sure:sfr,tip,say:tip?(gz?3:5):0,ara:Array.isArray(tip)?.36:.8,boy:cl(b/70,.5,1.7),en:cl(b/220,.18,.6),kesik:!!tip,renk:gz?'#2b4a7a':'#8f231c',yollar:L,kam:[[0,L[0][0][0]*.5+c[0]*.5,L[0][0][1]*.5+c[1]*.5-3,b*.8],[sfr,c[0],c[1]-4,b]]});d=SAHNE_[SAHNE_.length-1]}
 else if(kod=='X'){const L=cols(g),c=uz(L),b=cl(c[2]*1.6,30,120);K.yol(ad,yazi,{sure:sfr,tip:'',yollar:L,renk:'#3a3532',en:cl(b/200,.16,.4),kam:[[0,c[0],c[1]-2,b*.8],[sfr,c[0],c[1]-2,b]]});d=SAHNE_[SAHNE_.length-1]}
 else if(kod=='N'){let fl='';const L=g.split('/').map(q=>{const[p,f]=q.split(';');if(f)fl+=f;return cols(p)[0]}),c=uz(L),b=cl(c[2]*1.7,26,150);d={olay:ad,sure:sfr+1,yazi,muzik:'huzun',tip:'',yollar:L,kesik:false,renk:'#d99a1e',en:cl(b/260,.1,.42),isik:fl.includes('s')?null:L[0].at(-1),kam:[[0,c[0],c[1]-1.5,b*.85],[sfr+1,c[0]*.4+L[0].at(-1)[0]*.6,c[1]*.4+L[0].at(-1)[1]*.6-1,b*.95]]};if(fl.includes('g'))d.gece=[-2,-1,sfr+5,sfr+6];K.yol(ad,yazi,d);d=SAHNE_[SAHNE_.length-1]}
 else if(kod=='L'){d=K.ders(ad,yazi,g||'lider',[],[['samdan',[[-4,-3],[1,-3]],1]],sfr);if(!er2)d.birlik=d.birlik.map(b=>b.ad=='o'?{...b,tip:y<0?'antik':'koylu'}:b)}
 else if(kod=='R')d=K.kursu(ad,yazi,{sure:sfr});
 else if(kod=='V')d=K.yurt(ad,yazi,{sure:sfr});
 else if(kod=='I'){const[a,f='']=g.split(';'),[p,q]=a.split(',');d=K.isyan(ad,yazi,{sure:sfr,tip:p,karsi:q,bastir:f.includes('b'),sessiz:f.includes('n')?1:0,hedef:f.includes('e')||f.includes('b')?'oba':'saray',muzik:f.includes('n')?'mehter':'hucum'});if(y<0)d.sabit=[['oba',EV(7,8,13,12),1.1],['agac',EV(18,8,13.6,33),1.3]]}
 else if(kod=='Z'){d=K.deprem(ad,yazi,{sure:sfr,cokme:1,tohum:55});d.birlik=d.birlik.map(b=>b.ad=='cm'?{...b,tip:'kilise'}:b)}
 else if(kod=='S'){const[a,f='']=g.split(';'),[p,q]=a.split(',');d=K.siper(ad,yazi,{sure:sfr,biz:p,rakip:q,kazan:!f.includes('k')})}
 d.yil=Math.floor(y);return d};
