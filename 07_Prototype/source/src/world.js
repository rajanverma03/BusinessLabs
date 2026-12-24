// The live 3D world: one key, a field of small blocks, five service objects, and a stream of cards.
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
const C=h=>new T.Color(h),mix=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
export const NAMES=['software','ai','design','commerce','consulting'];
const RAD=Math.PI/180,ROT={software:[-18,28,4],ai:[-10,10,0],design:[-14,24,-4],commerce:[10,-26,4],consulting:[-24,20,-6]};
function studio(r){ // soft boxes on a pale sky, baked once into an environment map
 const s=new T.Scene();s.background=C('#a9cdea');const box=(x,y,z,w,h,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:C(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 box(-4,5,5,5,5,'#ffffff',6);box(6,2,4,2,6,'#eaf5ff',3.5);box(0,-6,2,8,3,'#1c86ff',1.6);box(0,7,-3,9,3,'#ffffff',2.4);box(-7,0,-2,2,7,'#7cc4ff',2);
 const p=new T.PMREMGenerator(r),t=p.fromScene(s,.035).texture;p.dispose();return t}
function grad(g,ax,lo,hi,st){const p=g.attributes.position,a=new Float32Array(p.count*3),v=new T.Vector3(),cs=st.map(([k,h])=>[k,C(h)]),c=new T.Color();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const t=cl(((ax===3?v.y-v.x:v.getComponent(ax))-lo)/(hi-lo));let j=0;while(j<cs.length-2&&t>cs[j+1][0])j++;c.copy(cs[j][1]).lerp(cs[j+1][1],cl((t-cs[j][0])/(cs[j+1][0]-cs[j][0])));a.set([c.r,c.g,c.b],i*3)}g.setAttribute('color',new T.BufferAttribute(a,3))}
const G1=[[0,'#0052dc'],[.5,'#0a82f8'],[1,'#2cb8ff']];
function glassMat(){const m=new T.MeshPhysicalMaterial({color:'#dff0ff',transparent:true,opacity:.07,roughness:.02,metalness:0,envMapIntensity:1.5,clearcoat:1,clearcoatRoughness:.02,depthWrite:false,side:T.FrontSide});
 m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`float fr=pow(1.-abs(dot(normalize(vViewPosition),normal)),1.9);outgoingLight=mix(outgoingLight,vec3(.03,.30,.95),smoothstep(.15,.8,fr)*.85);float lum=dot(outgoingLight,vec3(.33));diffuseColor.a=clamp(diffuseColor.a+fr*.95+smoothstep(.75,1.8,lum)*.6,0.,.95);
 #include <opaque_fragment>`)};return m}
function block(){const N=20,ring=(h,z,n=4)=>Array.from({length:N},(_,i)=>{const a=i/N*Math.PI*2,c=Math.cos(a),s=Math.sin(a);return[h*Math.sign(c)*Math.abs(c)**(2/n),h*Math.sign(s)*Math.abs(s)**(2/n),z]});
 const R=[ring(.2,-.17),ring(.25,-.16),ring(.275,-.11),ring(.275,.0),ring(.262,.1),ring(.235,.155),ring(.18,.17)],p=[],ix=[];R.forEach(r=>r.forEach(q=>p.push(...q)));for(let j=0;j<R.length-1;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N;ix.push(a,b,b+N,a,b+N,a+N)}const t=p.length/3;p.push(0,0,.172,0,0,-.17);const L=(R.length-1)*N;for(let i=0;i<N;i++)ix.push(L+i,L+(i+1)%N,t,(i+1)%N,i,t+1);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g}
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(7);
export async function createWorld(canvas,glb,{small=false,dpr=Math.min(small?1.5:1.75,devicePixelRatio||1),preserve=false,strict=false}={}){
 const r=new T.WebGLRenderer({canvas,alpha:true,antialias:!small||(devicePixelRatio||1)<2,powerPreference:'high-performance',failIfMajorPerformanceCaveat:strict,preserveDrawingBuffer:preserve});r.setPixelRatio(dpr);r.toneMapping=T.NoToneMapping;
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.1,60);cam.position.z=12;sc.environment=studio(r);sc.environmentIntensity=.62;
 const sun=new T.DirectionalLight('#ffffff',1.55);sun.position.set(-3,5,7);sc.add(sun);const rim=new T.DirectionalLight('#4db2ff',.9);rim.position.set(4,-3,2);sc.add(rim);
 const std=(o)=>new T.MeshStandardMaterial({roughness:.42,metalness:0,...o});
 const MAT={White:std({color:'#f6faff'}),Blue:std({vertexColors:true}),FlatBlue:std({color:'#0b6bf2'}),Pale:std({color:'#b5daf8'}),Sky:std({color:'#8cc8f5'}),Ink:new T.MeshLambertMaterial({color:'#05070d',envMap:null}),Navy:std({color:'#0c1f4e',roughness:.35}),Glass:glassMat(),Housing:std({vertexColors:true,roughness:.4,envMapIntensity:.8}),Rim:new T.MeshPhysicalMaterial({color:'#0a62ee',roughness:.08,transparent:true,opacity:.82,envMapIntensity:1.3,clearcoat:1}),Cap:std({vertexColors:true,roughness:.34,envMapIntensity:.85})};
 const kit=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(glb,'');const key=new T.Group(),kp={},objs={};NAMES.forEach(n=>{objs[n]=new T.Group();objs[n].visible=false;sc.add(objs[n])});sc.add(key);
 kit.scene.updateMatrixWorld(true);
 [...kit.scene.children].forEach(function f(m){if(!m.isMesh){[...m.children].forEach(f);return}const[o,k]=m.name.split('__');const g=m.geometry.clone();if(g.attributes.position.normalized||!(g.attributes.position.array instanceof Float32Array)){const p=g.attributes.position,a=new Float32Array(p.count*3),v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);v.toArray(a,i*3)}g.setAttribute('position',new T.BufferAttribute(a,3))}else g.applyMatrix4(m.matrixWorld);
  if(k==='Blue')grad(g,1,-1.2,1.2,G1);if(k==='Housing')grad(g,3,-1.3,1.3,[[0,'#0050d2'],[.5,'#0088f5'],[1,'#14b4ff']]);if(k==='Cap')grad(g,2,.3,1.12,[[0,'#0a5cf0'],[.3,'#3e9bff'],[.62,'#e6f2ff'],[1,'#ffffff']]);
  let mt=k==='Ink'&&o!=='key'?MAT.Navy:MAT[k];if(o==='key'&&k==='White')mt=new T.MeshBasicMaterial({color:'#ffffff'});const x=new T.Mesh(g,mt);if(k==='Glass')x.renderOrder=5;if(k==='Rim')x.renderOrder=6;if(o==='key'){kp[k]=x;key.add(x)}else{objs[o].add(x)}});
 // eye scales around its own centre
 kp.White.geometry.computeBoundingBox();const ec=kp.White.geometry.boundingBox.getCenter(new T.Vector3());kp.White.geometry.translate(-ec.x,-ec.y,-ec.z);
 // blocks
 const n=small?44:78,cells=[];for(let y=-4;y<=4;y++)for(let x=-9;x<=9;x++)if(!(Math.abs(x)<=1&&Math.abs(y)<=1))cells.push([x,y,Math.hypot(x*.8,y*1.25)+rnd()*.6]);cells.sort((a,b)=>a[2]-b[2]);const pal=['#f6faff','#f6faff','#e6f2fd','#8cc8f5','#f6faff','#0b74f4','#f6faff','#b5daf8','#ffffff','#0a5fe8'];
 const bm=std({color:'#ffffff'}),bl=new T.InstancedMesh(block(),bm,n);bl.frustumCulled=false;sc.add(bl);const B=cells.slice(0,n).map(([x,y],i)=>{bl.setColorAt(i,C(pal[i%10]));const a=rnd()*6.283,d=1.7+rnd()*3.2;return{g:new T.Vector3(x*.64,y*.64,-.34),c:new T.Vector3(Math.cos(a)*d*1.25,Math.sin(a)*d*.78,-3+rnd()*4),q:new T.Quaternion().setFromEuler(new T.Euler(rnd()*6,rnd()*6,rnd()*6)),ph:rnd()*6.28,v:new T.Vector3(),o:new T.Vector3()}});
 // paper cards for the AI chapter
 const nc=small?10:16,cg=(()=>{const s=new T.Shape(),w=.36,h=.46,q=.06;s.moveTo(-w+q,-h);s.lineTo(w-q,-h);s.quadraticCurveTo(w,-h,w,-h+q);s.lineTo(w,h-q);s.quadraticCurveTo(w,h,w-q,h);s.lineTo(-w+q,h);s.quadraticCurveTo(-w,h,-w,h-q);s.lineTo(-w,-h+q);s.quadraticCurveTo(-w,-h,-w+q,-h);return new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:6})})();
 const cards=new T.Group();sc.add(cards);const K=Array.from({length:nc},(_,i)=>{const g=new T.Group();g.add(new T.Mesh(cg,i%4===1?MAT.Sky:MAT.White));[[.3,.26,'Navy'],[.46,.1,'Pale'],[.4,-.03,'Pale']].forEach(([w,y,m])=>{const b=new T.Mesh(new T.BoxGeometry(w,.045,.02),MAT[m]);b.position.set(-.24+w/2,y,.05);g.add(b)});cards.add(g);return{g,u:i/nc,y:(rnd()-.5)*2.6,z:(rnd()-.5)*2,r:[rnd()*3-1.5,rnd()*3-1.5,rnd()*3-1.5]}});
 let W=1,H=1;const vh=2*12*Math.tan(13*RAD);const resize=(w,h)=>{W=w;H=h;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
 const px=(x,y)=>[(x/W-.5)*vh*W/H,(.5-y/H)*vh]; // screen pixels to world units at z=0
 const M=new T.Matrix4(),q=new T.Quaternion(),q2=new T.Quaternion(),v=new T.Vector3(),v2=new T.Vector3(),sv=new T.Vector3(),e=new T.Euler();
 // s: current scene state, all values already smoothed by the caller
 function draw(s,t){const u=vh/H,[kx,ky]=px(s.x,s.y),k=s.size*u/2.7,fl=s.float??1;
  key.position.set(kx,ky+Math.sin(t*.9)*.05*k*fl,s.z||0);key.scale.setScalar(Math.max(.0001,k*(1-.05*s.press)));e.set(s.rx+Math.sin(t*.7)*.03*fl+(s.my||0)*.18,s.ry+Math.sin(t*.55)*.05*fl+(s.mx||0)*.26,s.rz+Math.sin(t*.4)*.02*fl);key.quaternion.setFromEuler(e);key.visible=s.o>.01;
  const x=s.ex||0,b=s.build??6,d=-.24*s.press,ap=i=>ss(i-1,i,b); // build 0..5: housing, cap, symbol, glass appear in turn
  const drop=(i,g)=>g*x+(1-ap(i))*1.6;const put=(m,z,a)=>{m.position.z=z;m.scale.setScalar(Math.max(.0001,a));m.visible=a>.02};
  put(kp.Housing,-.5*x,ap(1));put(kp.Cap,d+.15*x+(1-ap(2))*1.2,ap(2));put(kp.Ink,d+.55*x+(1-ap(3))*1.2,ap(3));put(kp.Glass,d+1.05*x+(1-ap(4))*1.4,ap(4));put(kp.Rim,kp.Glass.position.z,ap(4));
  kp.White.visible=ap(3)>.02;kp.White.position.set(ec.x*ap(3),ec.y*ap(3),ec.z+kp.Ink.position.z);kp.White.scale.set(ap(3),Math.max(.06,s.eye)*ap(3),ap(3));
  // blocks: scattered -> keyboard around the key
  bl.visible=s.bo>.01;if(bl.visible){const bs=s.bs*u/3.1;q2.setFromEuler(e.set(s.rx*s.order,s.ry*s.order,s.rz*s.order));const[cx,cy]=px(s.bx,s.by);B.forEach((p,i)=>{const o=ss(cl(i/n*.45),cl(i/n*.45)+.55,s.order);v.copy(p.c);v.x*=s.wide||1;v.x+=Math.sin(t*.3+p.ph)*.18;v.y+=Math.cos(t*.26+p.ph)*.2;v2.copy(p.g).applyQuaternion(q2);v2.z+=Math.sin(o*Math.PI)*.8;v.lerp(v2,o);
    if(s.burst>.001)v.addScaledVector(sv.copy(v).normalize(),s.burst*1.1);const dx=cx+v.x*bs-(s.wx??99),dy=cy+v.y*bs-(s.wy??99),dd=Math.hypot(dx,dy);if(dd<1.1&&s.order<.6){const f=(1.1-dd)*.35;p.o.lerp(sv.set(dx/dd*f,dy/dd*f,0),.12)}else p.o.multiplyScalar(.93);
    q.setFromAxisAngle(sv.set(.5,.7,.2).normalize(),t*.18+p.ph).multiply(p.q).slerp(q2,o);v.multiplyScalar(bs).add(sv.set(cx,cy,0)).add(p.o);if(s.lx>0){const L=px(s.lx,0)[0];if(v.x<L)v.x+=(L-v.x)*(1.6+.4*Math.sin(p.ph))*(1-o)}if(s.ly>0){const L=px(0,s.ly)[1];if(v.y<L)v.y+=(L-v.y)*(1.5+.4*Math.sin(p.ph))*(1-o)}if(s.ty>0){const L=px(0,s.ty)[1];if(v.y>L)v.y+=(L-v.y)*(1.4+.4*Math.sin(p.ph))*(1-o)}M.compose(v,q,sv.setScalar(Math.max(.0001,bs*cl(s.bo*1.6-i/n*.6))));bl.setMatrixAt(i,M)});bl.instanceMatrix.needsUpdate=true}
  // service objects rise out of the key
  const[ox,oy]=px(s.ox||0,s.oy||0),os=(s.os||0)*u/2.5;NAMES.forEach((nm,i)=>{const a=s.obj?s.obj[i]:0,g=objs[nm];g.visible=a>.01;if(!g.visible)return;const z=ROT[nm];g.position.set(ox,oy-(1-a)*(s.rise??.9)*os+Math.sin(t*.8+i)*.05*os,(a-1)*.6);g.scale.setScalar(os*a);g.rotation.set(z[0]*RAD+(s.my||0)*.15,z[1]*RAD+Math.sin(t*.5)*.14+(s.mx||0)*.3+(1-a)*1.6,z[2]*RAD)});
  // cards: messy in, stacked out
  cards.visible=s.co>.01;if(cards.visible){const cs=s.size*u/3.1*1.05,half=vh*W/H/2;K.forEach((c,i)=>{const p=(c.u+t*.035+s.ct)%1,g=c.g,left=p<.5;if(left){const f=p/.5;g.position.set(mix(-half-1,kx-.9*cs,f),ky+c.y*(1-ss(.5,1,f))*cs*.8,c.z*(1-f));g.rotation.set(c.r[0]*(1-f),c.r[1]*(1-f)+.5*f,c.r[2]*(1-f));g.scale.setScalar(cs*(1-ss(.8,1,f)*.8)*s.co)}else{const f=(p-.5)/.5;g.position.set(mix(kx+.9*cs,half+1.2,f),ky+Math.sin(f*3)*.05,.1);g.rotation.set(0,-.95,0);g.scale.setScalar(cs*ss(0,.12,f)*s.co)}})}
  r.render(sc,cam)}
 return{draw,resize,px,setDpr:k=>{r.setPixelRatio(dpr*k);r.setSize(W,H,false)},vh:()=>vh,dispose(){r.dispose()},info:()=>r.info.render}}
