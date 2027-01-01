// Perdeli filmler: uzun hayat hikâyeleri. Her perdenin kendi mekânı, ışığı ve çekimi vardır; perdeler karartmayla birbirine bağlanır.
// PERDELI('Hz. Nuh ve',[{yer:'Cudi Dağı', ...FM seçenekleri}], {soz:[[söz,kaynak]]})
const PYM=(()=>{const{sm,cl,lerp,rnd}=Maket,T3=THREE,{birles,B,Y,K,KON}=Maket.ic,M=Maket.model,KR=(r,k=1,n=10)=>new T3.SphereGeometry(r,n,8).scale(1,k,1),TO=(R,r,n=14,a=6.3)=>new T3.TorusGeometry(R,r,6,n,a);
const kare=(s,f)=>{const o=s.d.kare;s.d.kare=(q,T)=>{o&&o(q,T);f(T,q)}};
// bölüm aralığında 0→1→0 görünürlük
const ara=(h,a,z=a)=>{const t0=h.t[a],t1=z>=h.N-1?h.t[h.N]+99:h.t[z+1];return T=>sm(t0,t0+1,T)*(1-sm(t1-.9,t1,T))};
const isMat=(renk,k=1)=>new T3.ShaderMaterial({transparent:true,depthWrite:false,side:T3.DoubleSide,blending:T3.AdditiveBlending,uniforms:{a:{value:0},c:{value:new T3.Color(renk)}},vertexShader:'varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 p;uniform float a;uniform vec3 c;void main(){gl_FragColor=vec4(c,a*${k==1?'pow(1.-abs(p.y-.18)/.82,1.3)*.5':'pow(max(0.,1.-length(p*2.-1.)),1.6)'});}`});
// gökten inen ışık: [bölüm, son bölüm, x, z, yarıçap, renk]
const isik=(s,h,a,z,x,w,r=1.3,renk='#ffd98a',yuk=11,guc=1)=>{const g=new T3.Mesh(new T3.CylinderGeometry(r*.55,r*1.15,yuk,26,1,true),isMat(renk)),d=new T3.Mesh(new T3.CircleGeometry(r*2.1,32),isMat(renk,2));const y=Math.max(0,s.y(x,w));g.position.set(x,y+yuk/2,w);d.rotation.x=-1.5708;d.position.set(x,y+.08,w);g.frustumCulled=d.frustumCulled=false;g.renderOrder=7;d.renderOrder=6;s.ic.add(g,d);const f=ara(h,a,z);kare(s,T=>{const v=f(T)*(.85+.15*Math.sin(T*1.7))*guc;g.visible=d.visible=v>.01;g.material.uniforms.a.value=v;d.material.uniforms.a.value=v*.9});
 const t0=h.t[a],t1=Math.min(h.t[h.N],h.t[z+1]??1e9);for(let T=t0;T<t1;T+=.11)s.ekle('kivilcim',{t:T,o:2.4,x:x+(rnd()-.5)*r*1.6,y:y+5+rnd()*2,z:w+(rnd()-.5)*r*1.6,vy:-1.9,r:.07})};
// parlayan halka (varlığını ışıkla anlatmak için): konum işlevi (T)=>[x,y,z]
const nur=(s,h,a,z,yer,r=1.2,renk='#fff0bf')=>{const m=new T3.Mesh(new T3.PlaneGeometry(r*3.4,r*3.4),isMat(renk,2));m.frustumCulled=false;m.renderOrder=8;m.onBeforeRender=(R,S,c)=>{m.parent.updateWorldMatrix(true,false);const q=new T3.Quaternion().setFromRotationMatrix(m.parent.matrixWorld).invert();m.quaternion.copy(q.multiply(c.quaternion))};s.ic.add(m);const f=ara(h,a,z);kare(s,T=>{const v=f(T);m.visible=v>.01;const p=yer(T);m.position.set(p[0],p[1],p[2]);m.scale.setScalar(1+.06*Math.sin(T*2.3));m.material.uniforms.a.value=v*1.1})};
const su=(s,f)=>kare(s,(T,q)=>{q.su.position.y=f(T)});
const yagmur=(s,a,b,n=.016,ac=-1.4)=>{for(let T=a;T<b;T+=n)s.ekle('ok',{t:T,o:.55,x:(rnd()-.5)*30,y:9,z:(rnd()-.5)*30,vx:ac,vy:-16,vz:0,r:.5});for(let T=a+.3;T<b;T+=1.1)s.duy(T,'su',.45)};
const simsek=(s,L)=>{for(const[t,x,z]of L){const P=[];let X=x,Z=z,y=13;while(y>0){const nx=X+(rnd()-.5)*2,nz=Z+(rnd()-.5)*1.2,ny=y-1.1-rnd()*1.2;P.push(new T3.Vector3(X,y,Z),new T3.Vector3(nx,ny,nz));X=nx;Z=nz;y=ny}const G=[];for(let i=0;i<P.length;i+=2){const a=P[i],b=P[i+1],u=a.distanceTo(b),g=new T3.CylinderGeometry(.07,.1,u,5);g.applyQuaternion(new T3.Quaternion().setFromUnitVectors(new T3.Vector3(0,1,0),b.clone().sub(a).normalize()));g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);G.push(new T3.Mesh(g,new T3.MeshBasicMaterial({color:'#f4f6ff'})))}const gr=new T3.Group();gr.add(...G);s.ic.add(gr);const fl=new T3.Mesh(new T3.CircleGeometry(15,30),isMat('#cfdcff',2));fl.rotation.x=-1.57;fl.position.set(x,.5,z);s.ic.add(fl);kare(s,T=>{const d=T-t,v=d>=0&&d<.5&&(d<.12||d>.2&&d<.34);gr.visible=v;fl.visible=d>=0&&d<.6;fl.material.uniforms.a.value=fl.visible?.9*(1-d/.6):0});s.duy(t+.15,'top',1)}};
// serbest hareketli eşya: f(i,T,q,t0)=>[x,y,z,yön°,boy,yatış]; q bölüm içindeki ilerleme
const oyna=(s,h,a,z,tip,n,f)=>{const t0=h.t[a],t1=h.t[z+1],son=z>=h.N-1,ilk=a==0;h.ekle(tip,Array.from({length:n},()=>[0,0,0]),1,(i,T,y,k,r)=>{const g=(ilk?1:sm(t0-.3,t0+.4,T))*(son?1:1-sm(t1-.3,t1+.1,T));if(g<=0)return[-60,0,.0001];const p=f(i,T,cl((T-t0)/(t1-t0)),t0);r[0]=p[0];r[1]=p[2];r[2]=(p[3]||0)*.01745;return[p[1],p[5]||0,(p[4]??1)*g]})};
const puf=(s,T,x,y,z,n=14,k={})=>{for(let i=0;i<n;i++)s.ekle('duman',{t:T+rnd()*.3,o:1.4+rnd(),x:x+(rnd()-.5),y:y+rnd()*.6,z:z+(rnd()-.5),vx:(rnd()-.5)*3,vy:.8+rnd(),vz:(rnd()-.5)*3,r:.3+rnd()*.25,...k})};
const kiv=(s,a,b,x,y,z,r=1,n=.05,vy=.9)=>{for(let T=a;T<b;T+=n)s.ekle('kivilcim',{t:T,o:1.3,x:x+(rnd()-.5)*2*r,y:y+rnd()*.4,z:z+(rnd()-.5)*2*r,vy,r:.075})};
return{kare,ara,isik,nur,su,yagmur,simsek,oyna,puf,kiv}})();
const PERDELI=(ad,P,o={})=>{const nz=x=>x.replace(/’/g,"'"),e=[...SAHNE_,...(typeof SAHNE!='undefined'?SAHNE:[])].find(s=>nz(s.olay).startsWith(nz(ad)));if(!e){console.warn('perdeli: sahne yok',ad);return}
 const lat=e.lat??(e.durak&&e.durak[0][0]),lon=e.lon??(e.durak&&e.durak[0][1]),L=[],yazi=[],kay=[],zt={};let t=0;
 const sak={kun:e.kun,kay:e.kay,soz:e.soz};
 P.forEach((p,i)=>{const g={olay:'__perde__',yil:e.yil,lat,lon};SAHNE_.push(g);const y=p.y.map((q,j)=>{const r=[q[0],q[1],q[2]||'o',q[3],q[4],j?0:i?1.6:0];return r});
  FM('__perde__',{...p,y});SAHNE_.splice(SAHNE_.indexOf(g),1);g.olay=e.olay;
  L.push({a:t,b:t+g.sure,d:g,yer:p.yer||''});g.yazi.forEach((q,j)=>{yazi.push([t+q[0],q[1],q[2],q[3]]);kay.push(p.y[j][5]||'');if(p.y[j][6])zt[q[1]]=p.y[j][6]});t+=g.sure});
 const bul=T=>{let i=0;while(i<L.length-1&&T>=L[i].b)i++;return L[i]};
 for(const k of Object.keys(e))if(k!='olay'&&k!='yil')delete e[k];
 Object.assign(e,{lat,lon,sure:t,R:17,olcek:.29,muzik:o.muzik||'huzun',yuk:()=>.3,yazi,kaynak:kay,zt,cenk:1,sakin:1,birlik:[],sabit:[],kam:[[0,0,0,38,38],[t,0,0,38,38]],perdeler:L,bulP:bul,...(sak.kun?sak:{}),
  sars:T=>{const p=bul(T);return p.d.sars?p.d.sars(T-p.a):0},
  geceF:T=>{const p=bul(T),g=p.d.gece,q=T-p.a;return g?Maket.sm(g[0],g[1],q)*(1-Maket.sm(g[2],g[3],q)):0},
  karart:T=>{let k=0;for(let i=1;i<L.length;i++){const a=L[i].a;k=Math.max(k,Maket.sm(a-.7,a,T)*(1-Maket.sm(a+1.1,a+1.9,T)))}return k},
  perdeAd:T=>{for(let i=1;i<L.length;i++)if(T>L[i].a-.5&&T<L[i].a+1.9)return L[i].yer;return''}});
 if(o.soz)e.mesaj=o.soz;return e};
// oynatıcı: o anki perdenin maketini gösterir, sırası gelince kurar
class PerdeSahne{constructor(d){this.d=d;this.g=new THREE.Group();this.i=-1;this.S=[];this.gec(0)}
 gec(T){const P=this.d.perdeler,p=this.d.bulP(T),i=P.indexOf(p);if(i!==this.i){if(this.o)this.o.g.visible=false;let s=this.S[i];if(!s){s=this.S[i]=new Maket.Sahne(p.d);this.g.add(s.g);/* eski perdeler bellekten düşer */const j=this.S.findIndex((q,j)=>q&&Math.abs(j-i)>1);if(j>=0){const e=this.S[j];this.g.remove(e.g);e.g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.isInstancedMesh)o.dispose()});(e.d.birlik||[]).forEach(b=>{b.m=b.u=null});e.d.kare=undefined;delete this.S[j]}}
   s.g.visible=true;this.o=s;this.i=i;const bos=[];for(let k=0;k<i;k++)for(const y of P[k].d.yazi)bos.push([[P[k].a+y[0],0,0,30,20,0],[P[k].b,0,0,30,20,0]]);this.plan=[...bos,...s.plan.map(([a,b])=>[[a[0]+p.a,...a.slice(1)],[b[0]+p.a,...b.slice(1)]])]}return p}
 get birim(){return this.o.birim}y(x,z){return this.o.y(x,z)}merkez(b,T){return this.o.merkez(b,T-this.d.perdeler[this.i].a)}
 sesle(a,b){const p=this.gec(b);this.o.sesle(Math.max(-1,a-p.a),b-p.a)}
 ciz(T){const p=this.gec(T);this.o.ciz(T-p.a)}}
