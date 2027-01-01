import fcntl,time,os
def _kilit():
    while True:
        for i in(1,2,3):
            f=open(f'/tmp/kilit{i}','w')
            try:fcntl.flock(f,fcntl.LOCK_EX|fcntl.LOCK_NB);return f
            except OSError:f.close()
        time.sleep(1)
_K=_kilit()
# modelleri tek tek, üç çeyrek açıdan, kendi ışığıyla yakından çizer
import asyncio,sys,base64
from playwright.async_api import async_playwright
JS="""([L,az,az2])=>{const W=480,H=420,K=Math.min(L.length,4),S=Math.ceil(L.length/K),r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W*K,H*S);r.shadowMap.enabled=true;r.setScissorTest(true);r.toneMapping=THREE.ACESFilmicToneMapping;
L=L.filter(t=>{try{Maket.kume(t,1);return 1}catch(e){console.error("YOK",t,e.message);return 0}});L.forEach((t,i)=>{const s=new THREE.Scene();s.background=new THREE.Color('#d9ccb0');const q=Maket.kume(t,1);q.geometry.computeBoundingBox();const b=q.geometry.boundingBox,m=new THREE.Mesh(q.geometry,new THREE.MeshStandardMaterial({vertexColors:true,side:2,roughness:.85}));m.castShadow=true;m.receiveShadow=true;s.add(m);
let c=b.getCenter(new THREE.Vector3()),d=b.getSize(new THREE.Vector3()).length();if(az2){c.y=b.max.y-az2;c.x=0;c.z=0;d=.62}const z=new THREE.Mesh(new THREE.PlaneGeometry(40,40).rotateX(-1.5708),new THREE.MeshStandardMaterial({color:'#c9b58a'}));z.receiveShadow=true;s.add(z);s.add(new THREE.HemisphereLight('#fff6e0','#8a7a60',.9));const g=new THREE.DirectionalLight('#fff0d0',1.7);g.position.set(4,7,5);g.castShadow=true;g.shadow.mapSize.set(2048,2048);g.shadow.normalBias=.06*d/5;const C=g.shadow.camera;C.left=C.bottom=-d;C.right=C.top=d;C.far=d*9;g.position.multiplyScalar(d/5);C.updateProjectionMatrix();s.add(g);
const k=new THREE.PerspectiveCamera(28,W/H,.1,100),a=az*Math.PI/180;k.position.set(c.x+Math.sin(a)*d*1.9,c.y+d*.45,c.z+Math.cos(a)*d*1.9);k.lookAt(c);const x=(i%K)*W,y=(S-1-Math.floor(i/K))*H;r.setViewport(x,y,W,H);r.setScissor(x,y,W,H);r.render(s,k)});return r.domElement.toDataURL('image/jpeg',.9)}"""
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=await b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print(m.text) if 'YOK' in m.text else None);await g.add_init_script('window.__dur=1');await g.goto('http://localhost:8123/index.html');await g.wait_for_function('window.__a')
    d=await g.evaluate(JS,[sys.argv[1].split(),float(sys.argv[3]) if len(sys.argv)>3 else 50,float(sys.argv[4]) if len(sys.argv)>4 else 0]);open(sys.argv[2],'wb').write(base64.b64decode(d.split(',')[1]));await b.close()
asyncio.run(m())
