import json,base64,random,re
import numpy as np, mapbox_earcut as ec
from shapely.geometry import shape,box,Polygon,Point
from shapely.strtree import STRtree
from PIL import Image
def polys(g):
  if g.geom_type=='Polygon':return [g]
  return [p for q in getattr(g,'geoms',[]) for p in polys(q)]
def tri(g,step,V,I,rid):
  x0,y0,x1,y1=g.bounds
  for ix in range(int(np.floor(x0/step)),int(np.ceil(x1/step))):
    for iy in range(int(np.floor(y0/step)),int(np.ceil(y1/step))):
      c=g.intersection(box(ix*step,iy*step,(ix+1)*step,(iy+1)*step))
      for p in polys(c):
        if p.area<1e-5:continue
        rings=[list(p.exterior.coords)[:-1]]+[list(r.coords)[:-1] for r in p.interiors]
        v=np.array([q for r in rings for q in r]);e=np.cumsum([len(r) for r in rings]).astype(np.uint32)
        t=ec.triangulate_float64(v,e);b=len(V)
        V+= [(a,o,rid) for a,o in v];
        t=np.array(t).reshape(-1,3)
        for a,b1,c1 in t:
          (ax,ay),(bx,by),(cx,cy)=v[a],v[b1],v[c1]
          if (bx-ax)*(cy-ay)-(by-ay)*(cx-ax)<0:b1,c1=c1,b1
          I+=[b+int(a),b+int(b1),b+int(c1)]
def pk(V,I):
  a=np.array(V);return dict(p=base64.b64encode(np.round(a[:,:2]*180).astype('<i2').tobytes()).decode(),r=base64.b64encode(a[:,2].astype('<u2').tobytes()).decode(),i=base64.b64encode(np.array(I,'<u4').tobytes()).decode())
S=json.load(open('simp.json'));V=[];I=[]
for i,f in enumerate(S['f']):tri(shape(f['geometry']).buffer(0),2,V,I,i)
E=[]
def seg(p,A,B):
  for a,b in zip(p,p[1:]):
    n=max(1,int(max(abs(a[0]-b[0]),abs(a[1]-b[1]))/2)+1)
    for k in range(n):E.append([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n,a[0]+(b[0]-a[0])*(k+1)/n,a[1]+(b[1]-a[1])*(k+1)/n,A,B])
for e in S['e']:seg(e['p'],e['o'][0],e['o'][1] if len(e['o'])>1 else 65535)
L=json.load(open('land.json'));LV=[];LI=[];LE=[]
fe=L.get('features') or [L]
for f in fe:
  for p in polys(shape(f['geometry']).buffer(0)):
    tri(p,4,LV,LI,0)
    for r in [p.exterior,*p.interiors]:LE+=[(a,b) for a,b in zip(r.coords,list(r.coords)[1:])]
def e64(E):
  a=np.array(E);return dict(p=base64.b64encode(np.round(a[:,:4]*180).astype('<i2').tobytes()).decode(),o=base64.b64encode(a[:,4:].astype('<u2').tobytes()).decode() if a.shape[1]>4 else '')
# dağlar
im=np.array(Image.open('node_modules/three-globe/example/img/earth-topology.png').convert('L')).astype(float);H,W=im.shape;print(W,H,im.max())
random.seed(3);M=[]
regs=[shape(f['geometry']).buffer(0) for f in S['f'] if f['properties']['k'][-1] not in 'xyhmb'];st=STRtree(regs)
cand=[(random.uniform(-12,64),random.uniform(12,58)) for _ in range(26000)]
el=lambda x,y:im[min(H-1,int((90-y)/180*H)),int((x+180)/360*W)%W]
print('ornek',[(n,el(*c)) for n,c in dict(alp=(10.5,46.6),kafkas=(43,43),anadolu=(33,39),agri=(44.3,39.7),toros=(35,37.8),mora=(22.3,37),macar=(20,47)).items()])
from PIL import ImageFilter
bl=np.array(Image.fromarray(im.astype('uint8')).filter(ImageFilter.GaussianBlur(9))).astype(float)
bel=lambda x,y:bl[min(H-1,int((90-y)/180*H)),int((x+180)/360*W)%W]
cand=[c for c in cand if el(*c)>34 and el(*c)-bel(*c)>7 and (c[1]>30 or el(*c)>60)]
cand.sort(key=lambda c:-el(*c))
for x,y in cand:
  h=el(x,y)
  if all((x-a)**2*.6+(y-b)**2>.42**2 for a,b,*_ in M):
    k=st.query(Point(x,y),predicate='within');M.append([round(x,2),round(y,2),round(min(1,(h-25)/120),2),int(k[0]) if len(k) else -1])
  if len(M)>900:break
print('dağ',len(M))
Image.fromarray(im.astype('uint8')).save('site/relief.jpg',quality=80)
json.dump(dict(reg=[f['properties']['k'] for f in S['f']],top=pk(V,I),edge=e64(E),land=pk(LV,LI),ledge=e64(LE),mt=M),open('site/geo.json','w'),separators=(',',':'))
print(len(V),len(I)//3,len(E),len(LV),len(LI)//3,len(LE))
