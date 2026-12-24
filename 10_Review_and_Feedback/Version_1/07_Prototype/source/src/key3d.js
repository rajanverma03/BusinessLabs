import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshStandardMaterial,MeshLambertMaterial,MeshBasicMaterial,CanvasTexture,SRGBColorSpace,HemisphereLight,DirectionalLight,PlaneGeometry,ShapeGeometry,Shape,DoubleSide,LinearMipmapLinearFilter} from 'three';
import {MARK,EYE} from './logo.mjs';
export const BLUE='#1B4DFF';
const N=14; // points per corner
function ring(h,r,z){const p=[];const c=h-r;[[c,c,0],[-c,c,1],[-c,-c,2],[c,-c,3]].forEach(([x,y,q])=>{for(let i=0;i<=N;i++){const a=(q+i/N)*Math.PI/2;p.push([x+r*Math.cos(a),y+r*Math.sin(a),z])}});return p}
function loft(rings,capBottom){const pos=[],uv=[],idx=[],n=rings[0].length;
  rings.forEach(R=>R.forEach(([x,y,z])=>{pos.push(x,y,z);uv.push(x/2+.5,y/2+.5)}));
  for(let k=0;k<rings.length-1;k++)for(let i=0;i<n;i++){const a=k*n+i,b=k*n+(i+1)%n,c=a+n,d=b+n;idx.push(a,b,d,a,d,c)}
  const cz=rings.at(-1)[0][2],t=pos.length/3;pos.push(0,0,cz);uv.push(.5,.5);const L=(rings.length-1)*n;for(let i=0;i<n;i++)idx.push(L+i,L+(i+1)%n,t);
  if(capBottom){const b=pos.length/3;rings[0].forEach(([x,y,z])=>{pos.push(x,y,z);uv.push(0,0)});pos.push(0,0,rings[0][0][2]);uv.push(0,0);for(let i=0;i<n;i++)idx.push(b+(i+1)%n,b+i,b+n)}
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('uv',new Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
const TOP=.83,TH=.66; // half-width and height of the top face
const dish=d=>TH-.045*(1-d*d);
function capGeo(){const R=[];R.push(ring(1,.27,0));R.push(ring(.995,.27,.05));for(let i=1;i<=6;i++){const t=i/7;R.push(ring(1-.135*Math.pow(t,.8),.27,.05+t*(TH-.13)))}
  for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;R.push(ring(.862-.05*(1-Math.cos(a)),.25-.01*i/8,TH-.075+.075*Math.sin(a)))}
  for(let i=1;i<=9;i++){const d=1-i/10;R.push(ring(.812*d,.24*d,dish(d)))}return loft(R,true)}
function tex(){const S=1024,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,S,S);
  const h=.775*S/2,r=.215*S/2;x.strokeStyle=BLUE;x.lineWidth=S*.0105;x.beginPath();x.roundRect(S/2-h,S/2-h,2*h,2*h,r);x.stroke();
  const k=2*TOP*S/2/512*1.06;x.translate(S/2,S/2);x.scale(k,k);x.translate(-256,-255.6);x.fillStyle='#000';MARK.forEach(d=>x.fill(new Path2D(d)));
  const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=8;t.minFilter=LinearMipmapLinearFilter;return t}
function eyeMesh(){const k=2*TOP/512*1.06,w=EYE.w*k/2,h=EYE.h*k/2,r=EYE.r*k,s=new Shape();s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);
  const m=new Mesh(new ShapeGeometry(s,8),new MeshBasicMaterial({color:'#fff'}));m.position.set((EYE.x+EYE.w/2-256)*k,-(EYE.y+EYE.h/2-255.6)*k,TH-.018);return m}
function shadowTex(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.shadowColor='rgba(8,18,60,1)';x.shadowBlur=44;x.shadowOffsetX=1000;x.beginPath();x.roundRect(68-1000,68,120,120,30);x.fill();return new CanvasTexture(c)}
export const REST={rx:-.43,ry:-.36,rz:.06};
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out=t=>1-Math.pow(1-t,3),seg=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));
export const DUR=1250;
// t in ms -> pose. Press 0-170, held to 230, rotate 200-860, blink 800-1010, settle to 1250
export function sequence(t,o={}){const down=out(seg(t,0,170)),up=ease(seg(t,230,480));const land=Math.sin(Math.PI*seg(t,860,1250))*.16;
  const eye=1-Math.sin(Math.PI*seg(t,790,1010));
  return{press:down*(1-up)+land,rot:o.noRotate?0:ease(seg(t,210,880)),eye:Math.max(.07,eye),lift:Math.sin(Math.PI*seg(t,230,1000))}}
export function createKey(canvas,{size=480,dpr=Math.min(2,window.devicePixelRatio||1),preserve=false}={}){
  const r=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:preserve});r.setPixelRatio(dpr);r.setSize(size,size,false);
  const sc=new Scene(),cam=new PerspectiveCamera(24,1,.1,50);cam.position.z=8.2;
  sc.add(new HemisphereLight('#ffffff','#b9c4e6',1.75));const k=new DirectionalLight('#fff',1.9);k.position.set(-2.4,4.2,5);sc.add(k);const f=new DirectionalLight('#9db4ff',.55);f.position.set(4,-2,1.5);sc.add(f);
  const root=new Group(),cap=new Group();sc.add(root);root.add(cap);
  cap.add(new Mesh(capGeo(),new MeshLambertMaterial({map:tex()})));const eye=eyeMesh();cap.add(eye);
  const stem=new Mesh(loft([ring(.72,.2,-.27),ring(.72,.2,.02)],true),new MeshStandardMaterial({color:'#0b1433',roughness:.8}));root.add(stem);
  const base=new Mesh(loft([ring(1.0,.3,-.35),ring(1.035,.31,-.33),ring(1.035,.31,-.27),ring(1.01,.3,-.25)],true),new MeshStandardMaterial({color:BLUE,roughness:.45}));root.add(base);
  const sh=new Mesh(new PlaneGeometry(4.6,4.6),new MeshBasicMaterial({map:shadowTex(),transparent:true,depthWrite:false,opacity:.34}));sh.position.z=-1.6;sc.add(sh);
  const pose=(p={})=>{const{press=0,rot=0,eye:e=1,lift=0,tx=0,ty=0}=p;cap.position.z=.02-.2*press;eye.scale.y=e;
    const flat=Math.sin(Math.PI*rot);root.rotation.set(REST.rx*(1-.35*press)+tx,REST.ry*(1-.35*press)+rot*Math.PI*2+ty,REST.rz);root.position.z=-.28*press+.3*lift;root.position.y=.06*lift;
    sh.position.set(.2+.05*lift,-.42-.12*lift,-1.6);sh.rotation.set(REST.rx*.4,REST.ry*.4,REST.rz);const s=1-.09*press+.05*lift;sh.scale.set(s*(1-.45*flat),s,1);sh.material.opacity=.34+.14*press-.12*lift;r.render(sc,cam)};
  let raf=0,done=null;const stop=()=>{cancelAnimationFrame(raf);if(done){done();done=null}};
  const run=(dur,fn)=>{stop();return new Promise(res=>{done=res;const t0=performance.now();const step=n=>{const t=Math.min(dur,Math.max(0,n-t0));pose(fn(t));if(t<dur)raf=requestAnimationFrame(step);else{pose();done=null;res()}};raf=requestAnimationFrame(step)})};
  pose();
  return{pose,stop,el:canvas,resize:s=>{r.setSize(s,s,false);pose()},busy:()=>!!done,
    full:(sp=1)=>run(DUR/sp,t=>sequence(t*sp)),press:()=>run(420,t=>({press:out(seg(t,0,120))*(1-ease(seg(t,150,420)))})),blink:()=>run(240,t=>({eye:Math.max(.07,1-Math.sin(Math.PI*t/240))})),
    dispose:()=>{stop();r.dispose()}}}
