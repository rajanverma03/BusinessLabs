import {createKey} from './key3d.js';
// One keycap for the whole site. It starts in a page's slot (home, about) and docks as you scroll.
export function companion(stage,rest,onPress){
 const mq=matchMedia('(prefers-reduced-motion:reduce)');const float=stage.querySelector('.float'),btn=stage.querySelector('button'),lab=stage.querySelector('.cap-l');
 let key=null,canvas=null,size=0,buf=0,cur='',seen=new Set(),last=0,ioK=null,ioR=null,blinkT=0,enabled=true;
 const low=()=>mq.matches||(navigator.deviceMemory&&navigator.deviceMemory<=2)||navigator.connection?.saveData;
 const still=()=>{key?.dispose();key=null;float.innerHTML='';const i=new Image();i.src=rest;i.alt='';float.append(i);stage.dataset.mode='still'};
 const boot=()=>{if(low())return still();try{canvas=document.createElement('canvas');key=createKey(canvas,{size:480});buf=480;float.innerHTML='';float.append(canvas);stage.dataset.mode='3d';canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();still()})}catch(e){still()}};
 // cheap version of the sequence for the still image: a press only
 const cssPress=()=>{if(!mq.matches)float.firstChild?.animate([{transform:'none'},{transform:'translateY(4%) scale(.93)'},{transform:'none'}],{duration:320,easing:'ease-out'})};
 const compact=()=>innerWidth<1024;
 const place=()=>{const slot=document.querySelector('#app [data-slot]'),dock=document.querySelector('#app [data-dock]');let d;
  if(compact()&&dock){const r=dock.getBoundingClientRect(),s=74;d={x:r.left+r.width/2-s/2,y:r.top+r.height/2-s/2,s}}else{const s=136;d={x:document.documentElement.clientWidth-s,y:innerHeight-s-22,s}}
  let t=1,o=d;if(slot){const r=slot.getBoundingClientRect();const h=slot.offsetHeight,top=r.top+scrollY;const start=compact()?Math.max(0,top-innerHeight*.35):0,end=compact()?top+h*.45:top+h*.75;t=Math.min(1,Math.max(0,(scrollY-start)/(end-start)));t=t*t*(3-2*t);o={x:r.left,y:r.top,s:r.width}}
  const s=o.s+(d.s-o.s)*t,x=o.x+(d.x-o.x)*t,y=o.y+(d.y-o.y)*t;stage.style.transform=`translate3d(${x}px,${y}px,0)`;if(Math.abs(s-size)>.3){size=s;stage.style.width=stage.style.height=s+'px'}
  const docked=t>.98;stage.classList.toggle('docked',docked);stage.classList.toggle('top',compact());
  if(key&&!key.busy()){const want=docked?(compact()?120:180):480;if(want!==buf&&(docked||t<.6)){buf=want;key.resize(want)}}};
 const play=async(kind='full')=>{last=performance.now();if(!key){cssPress();return}if(kind==='full')await key.full();else await key[kind]()};
 const setLabel=n=>{cur=n;lab.textContent=n;const nx=nextSec();btn.setAttribute('aria-label',nx?`Go to next section: ${nx.dataset.key}`:'Back to top')};
 const secs=()=>[...document.querySelectorAll('#app [data-key]')];
 const nextSec=()=>secs().find(s=>s.getBoundingClientRect().top>130);
 btn.onclick=()=>{const n=nextSec();play('press');onPress?.();const b=mq.matches?'auto':'smooth';n?scrollTo({top:n.getBoundingClientRect().top+scrollY-84,behavior:b}):scrollTo({top:0,behavior:b})};
 let vy=0,ly=0,lt=0;
 const onScroll=()=>{const n=performance.now();vy=Math.abs(scrollY-ly)/Math.max(1,n-lt);ly=scrollY;lt=n;place()};
 addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',place);
 const enter=el=>{const n=el.dataset.key;if(n===cur)return;const first=cur==='';setLabel(n);if(first||!enabled)return;
  const now=performance.now();if(now-last<1800)return;          // calm: never back to back
  if(vy>4){play('blink');return}                                // skimming: only a blink
  if(!seen.has(el)){seen.add(el);play('full')}else play('press')}; // full turn once per section
 const idle=()=>{clearTimeout(blinkT);blinkT=setTimeout(()=>{if(key&&!document.hidden&&!key.busy())key.blink();idle()},4200+Math.random()*4200)};
 mq.addEventListener('change',()=>{boot();place()});
 boot();idle();
 return{place,play,scan(){ioK?.disconnect();ioR?.disconnect();cur='';seen=new Set();
   ioK=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)enter(e.target)}),{rootMargin:'-38% 0px -60% 0px'});secs().forEach(s=>ioK.observe(s));
   const rv=[...document.querySelectorAll('#app .rv')];ioR=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');ioR.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
   rv.forEach(e=>{if(e.getBoundingClientRect().top>innerHeight*.9&&!mq.matches)e.classList.add('wait');ioR.observe(e)});
   size=0;place()},show:v=>{stage.classList.toggle('away',!v);btn.tabIndex=v?0:-1;btn.style.pointerEvents=v?'':'none'}}}
