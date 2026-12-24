// Turns scroll position into scene states for the 3D world.
import {createWorld,NAMES} from './world.js';
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},R=Math.PI/180;
const K=[-24,20,-14],zero=()=>({x:0,y:0,size:200,rx:K[0]*R,ry:K[1]*R,rz:K[2]*R,ex:0,build:6,press:0,bo:0,bs:300,bx:0,by:0,order:0,wide:1,lx:0,ly:0,ty:0,os:0,ox:0,oy:0,o0:0,o1:0,o2:0,o3:0,o4:0,co:0,c0:255,c1:255,c2:255});
const SKY=[205,229,248],MIST=[237,245,252],WHITE=[255,255,255],NIGHT=[6,20,58];
export async function story({canvas,glb,app,hit,onAct,force,onSlow}){
 const small=innerWidth<700,W=await createWorld(canvas,glb,{small,strict:!force});let vw=innerWidth,vh=innerHeight,cur=null,secs=[],raf=0,last=0,press=0,pv=0,spin=0,spinT=0,eye=1,eyeT=-1,nextBlink=2500,burst=0,holdOrder=0,mx=0,my=0,wx=99,wy=99,active=null,act=null,paused=false,slow=0,frames=0,scale=1,ct=0,stepT=null;
 const size=()=>{vw=document.documentElement.clientWidth;vh=innerHeight;W.resize(vw,vh)};
 const scan=()=>{secs=[...app.querySelectorAll('[data-scene]')].map(el=>({el,k:el.dataset.scene,spot:el.querySelector('[data-spot]'),obj:el.querySelector('[data-obj]'),beats:[...el.querySelectorAll('.beat')],ticks:[...el.querySelectorAll('.ticks i')],bi:0}));active=null;cur=null};
 const rot=(s,x,y,z)=>{s.rx=x*R;s.ry=y*R;s.rz=z*R},bg=(s,c)=>{[s.c0,s.c1,s.c2]=c};
 function state(q,r){const s=zero(),h=r.height,p=h>vh*1.4?cl(-r.top/(h-vh)):cl((vh-r.top)/(vh+h)),n=q.beats.length;
  if(q.spot){const b=q.spot.getBoundingClientRect();s.x=b.left+b.width/2;s.y=b.top+b.height/2;s.size=Math.min(b.width,b.height)*.74}else{s.x=vw+200;s.y=vh*.5;s.size=140}
  s.bx=s.x;s.by=s.y;s.bs=s.size*.9;const wide=vw>1000;s.p=p;
  switch(q.k){
   case'hero':bg(s,SKY);s.bo=1;s.wide=wide?1:.62;s.bs=s.size*.8;s.lx=wide?vw*.565:0;if(!wide)s.ly=q.el.querySelector('h1').getBoundingClientRect().top-24;break;
   case'pass':bg(s,WHITE);if(q.el.classList.contains('mist'))bg(s,MIST);break;
   case'problem':{bg(s,SKY);const o=ss(.38,.78,p);s.bo=1;s.order=o;s.wide=wide?1.15:.6;s.bs=s.size;s.lx=wide?vw*.47:0;if(!wide)s.ly=vh*.62;rot(s,K[0]-20*o,K[1]-4*o,K[2]+4*o);s.press=ss(.86,.92,p)-ss(.94,1,p);break}
   case'services':{bg(s,MIST);const f=p*n;rot(s,-58,0,0);const b=q.obj.getBoundingClientRect();s.ox=b.left+b.width/2;s.oy=b.top+b.height/2;s.os=Math.min(b.width,b.height)*.78;for(let i=0;i<5;i++){const d=Math.abs(f-(i+.5));s['o'+i]=(i===0&&f<.5)||(i===4&&f>4.5)?1:1-ss(.34,.5,d)}const e=Math.abs(f-Math.round(f));s.press=f>.4&&f<4.6?1-ss(.0,.2,e):0;break}
   case'object':{bg(s,SKY);rot(s,-58,0,0);const b=q.obj.getBoundingClientRect();s.ox=b.left+b.width/2;s.oy=b.top+b.height/2;s.os=Math.min(b.width,b.height)*.92;s['o'+NAMES.indexOf(q.el.dataset.object)]=1;break}
   case'work':bg(s,WHITE);break;
   case'ai':bg(s,NIGHT);s.co=1;rot(s,-20,26,0);s.press=ss(.5,.56,p)-ss(.68,.76,p);break;
   case'why':bg(s,WHITE);rot(s,K[0],-30+60*p,K[2]);break;
   case'build':{bg(s,MIST);const f=p*6;{const i=Math.min(4,Math.floor(f));s.build=i<1?1:i+ss(0,.4,f>=5?1:f-i)}s.ex=1-ss(4.6,5.3,f);s.size*=.8;s.y+=s.size*.12*s.ex;const e=ss(4.6,5.6,f);rot(s,-52+28*e,20*e,-32+18*e);s.press=ss(5.35,5.55,f)-ss(5.65,5.9,f);break}
   case'quote':bg(s,WHITE);rot(s,-14,28,6);break;case'side':bg(s,WHITE);rot(s,-24,-26,10);break;
   case'cta':bg(s,SKY);rot(s,-30,0,0);s.bo=1;s.wide=wide?1.7:.7;s.bs=s.size*.62;s.ty=q.el.querySelector('h2').getBoundingClientRect().bottom+30;s.ly=q.el.querySelector('.fin-b').getBoundingClientRect().top-26;break;
   case'enquiry':{bg(s,SKY);const m=+(stepT??q.el.dataset.step),e=m>=5?1:0;s.build=Math.min(6,m+1.02);s.ex=m>=6?0:.75;rot(s,-46+22*(m>=6),20*(m>=6),-28+14*(m>=6));break}
   case'dead':bg(s,SKY);rot(s,-24,30,152);break;
   default:bg(s,SKY)}
  if(n&&r.top<vh&&r.bottom>0){const i=Math.min(n-1,Math.floor(p*n));if(i!==q.bi||!q.init){q.init=1;q.bi=i;q.beats.forEach((b,j)=>b.classList.toggle('on',j===i));q.ticks.forEach((b,j)=>b.classList.toggle('on',j<=i))}}
  return s}
 const kick=(a=1)=>{pv=Math.max(pv,9*a);burst=Math.max(burst,a);eyeT=.32};
 function frame(now){raf=requestAnimationFrame(frame);if(paused||document.hidden)return;const dt=Math.min(.05,(now-last)/1000||.016);last=now;const t=now/1000;
  if(++frames>20&&!force){slow=Math.max(0,slow+(dt>.034?1:-.5));if(slow>40){slow=0;if(scale>.6){scale*=.75;W.setDpr(scale)}else{cancelAnimationFrame(raf);paused=true;return onSlow?.()}}}
  const mid=vh*.5,band=vh*.34;let i=-1;const rc=secs.map(q=>q.el.getBoundingClientRect());for(let j=0;j<secs.length;j++)if(rc[j].top<=mid&&(j===0||scrollY>vh*.1||rc[j].top<=vh*.2))i=j;if(i<0)i=0;if(!secs.length)return;
  let s=state(secs[i],rc[i]);const nx=secs[i+1],pr=secs[i-1];let w=0,o=null;if(nx&&rc[i+1].top<mid+band){w=.5*(1-ss(0,band,rc[i+1].top-mid))*(i?1:ss(0,vh*.22,scrollY));o=state(nx,rc[i+1])}else if(pr&&rc[i].top>mid-band){w=.5*(1-ss(0,band,mid-rc[i].top));o=state(pr,rc[i-1])}
  if(o&&w>0){for(const k of['lx','ly','ty'])if(!s[k]||!o[k])o[k]=s[k]=s[k]||o[k];if(!s.os){s.ox=o.ox;s.oy=o.oy}if(!o.os){o.ox=s.ox;o.oy=s.oy}const cw=0;if(Math.abs(s.x-o.x)<vw*.12&&Math.abs(s.y-o.y)<vh*4&&(s.co||o.co))s.x+=Math.sin(Math.PI*w)*vw*(vw>1000?.54:.36);for(const k in s)if(k!=='p')s[k]+=(o[k]-s[k])*(k==='c0'||k==='c1'||k==='c2'?cw:k==='co'?(s.co>o.co?Math.min(1,w*2.4):0):w)}
  if(secs[i]!==active){const f=active;active=secs[i];act=active.k;if(f&&!active.seen&&['quote','why','side','cta','page'].includes(act)){spinT=1;}active.seen=1;eyeT=.32;label()}
  if(!cur)cur={...s};const a=1-Math.exp(-dt*9),b=1-Math.exp(-dt*22);for(const k in s)cur[k]+=(s[k]-cur[k])*(k==='lx'||k==='ly'||k==='ty'?1:k==='x'||k==='y'||k==='ox'||k==='oy'||k==='bx'||k==='by'?b:a);
  // hand press is a small spring on top of the scripted press
  pv+=(-press*170-pv*15)*dt;press+=pv*dt*6;if(Math.abs(press)<.001&&Math.abs(pv)<.01)press=0;burst*=Math.exp(-dt*2.2);if(spinT>0){spinT=Math.max(0,spinT-dt/1.1);const u=1-spinT;spin=(1-Math.pow(1-u,3))*Math.PI*2}else spin=0;
  nextBlink-=dt*1000;if(nextBlink<0){eyeT=.24;nextBlink=3200+Math.random()*4200}if(eyeT>0){eyeT-=dt;eye=1-Math.sin(Math.PI*cl(1-eyeT/.3))*.94}else eye=1;holdOrder=Math.max(0,holdOrder-dt);const hold=act==='hero'||act==='cta'?ss(0,.7,Math.min(holdOrder,3.4-holdOrder)*1.4):0;
  mx+=((ptr.x/vw-.5)*2-mx)*.06;my+=((ptr.y/vh-.5)*2-my)*.06;const[px,py]=W.px(ptr.x,ptr.y);wx+=(px-wx)*.2;wy+=(py-wy)*.2;ct+=dt*(cur.co>.2?.03:0);
  const d={...cur,ry:cur.ry+spin,press:cl(cur.press+press,-.3,1.3),eye,burst:burst*(1-hold),order:Math.max(cur.order,hold),mx,my,wx,wy,ct,o:1,obj:[cur.o0,cur.o1,cur.o2,cur.o3,cur.o4]};if(hold>.01){d.rx+=(-44*R-d.rx)*hold;d.ry+=(16*R-d.ry)*hold;d.rz+=(-10*R-d.rz)*hold}
  document.documentElement.style.setProperty('--c1',`rgb(${cur.c0|0},${cur.c1|0},${cur.c2|0})`);document.body.classList.toggle('dark',cur.c0<120);document.body.classList.toggle('strip-on',scrollY>60&&!(active.beats.length&&rc[i].top<=0&&rc[i].bottom>=vh));const vis=cur.x>-300&&cur.x<vw+150&&cur.y>-400&&cur.y<vh+400||cur.bo>.02;if(vis){canvas.style.opacity=1;W.draw(d,t)}else canvas.style.opacity=0;
  const hs=cur.size*1.02;hit.hidden=!(cur.x>0&&cur.x<vw&&cur.y>40&&cur.y<vh+60&&cur.size>90);if(!hit.hidden){hit.style.width=hit.style.height=hs+'px';hit.style.transform=`translate3d(${cur.x-hs/2}px,${cur.y-hs/2}px,0)`}}
 const LAB={hero:'Press to bring order',services:'Next service',ai:'Approve the reply',cta:'Start a project',build:'Next stage',problem:'Keep going',enquiry:'Continue'};
 const label=()=>{const l=LAB[act]||'Say hello';hit.setAttribute('aria-label',l);hit.firstElementChild.textContent=l};
 const go=()=>{const q=active;if(!q)return;const n=q.beats.length,r=q.el.getBoundingClientRect(),step=(q.el.offsetHeight-vh)/n;scrollTo({top:scrollY+r.top+Math.min(q.el.offsetHeight,step*(q.bi+1.5)),behavior:'smooth'})};
 hit.addEventListener('click',()=>{kick(1);if(act==='hero')holdOrder=3.4;else if(['services','build','problem','ai'].includes(act))setTimeout(go,180);else onAct?.(act)});
 const ptr={x:vw/2,y:vh/2};addEventListener('pointermove',e=>{ptr.x=e.clientX;ptr.y=e.clientY},{passive:true});let ow=0;addEventListener('resize',()=>{if(innerWidth!==ow||Math.abs(innerHeight-vh)>120){ow=innerWidth;size()}});
 size();raf=requestAnimationFrame(frame);
 return{stop(){cancelAnimationFrame(raf);paused=true;hit.hidden=true;W.dispose()},scan,kick,step(n){stepT=n;kick(.8);if(n>=6)spinT=1},reset(){stepT=null},pause(v){paused=v;hit.style.visibility=v?'hidden':''},get act(){return act},get order(){return cur?.order},get state(){return cur}}}
