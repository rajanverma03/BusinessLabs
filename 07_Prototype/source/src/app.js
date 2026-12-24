import * as P from './pages.js';import {glb} from './glb.js';import {reviewRoute,reviewInit} from './review.js';
P.A.logo=__LOGO__;P.A.logoRev=__REV__;P.A.img=__IMG__;P.A.size=__SIZE__;P.A.small=__SMALL__;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app'),ov=$('#ov');const off={scan(){},kick(){},step(){},reset(){},pause(){}};let bot=off,path='/',eq={n:0,a:{},e:{}},wf={f:'all',q:''},pf={f:'all',q:''},back=null,cleanup=null;
const store={get(){try{return JSON.parse(localStorage.getItem('bl-enquiry')||'null')}catch{return null}},set(v){try{v?localStorage.setItem('bl-enquiry',JSON.stringify(v)):localStorage.removeItem('bl-enquiry')}catch{}}};
const saved=store.get();if(saved)eq={n:saved.n,a:saved.a,e:{}};
const email=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v||'');
// addresses are plain names: #services--ai, #enquiry--s-ai
const toHash=h=>{const[a,q]=h.split('?');return'#'+(a.replace(/^\//,'').replace(/\//g,'--')||'home')+(q?'--'+q.replace('=','-'):'')};
const fromHash=h=>{h=h.replace(/^#/,'');if(!h||h==='home')return'/';if(h[0]==='/')return h;const m=h.match(/^enquiry--([ps])-(\w+)$/);return m?`/enquiry?${m[1]}=${m[2]}`:'/'+h.replace(/--/g,'/')};
const fixLinks=r=>$$('a[href^="#/"]',r).forEach(a=>a.setAttribute('href',toHash(a.getAttribute('href').slice(1))));
new MutationObserver(()=>{fixLinks(app);fixLinks(ov)}).observe(document.body,{childList:true,subtree:true});

function go(first){const h=fromHash(location.hash),[p,qs]=h.split('?');path=p.replace(/\/$/,'')||'/';const q=new URLSearchParams(qs||'');cleanup?.();cleanup=null;
 if(path==='/enquiry'){if(eq.n===6)eq={n:0,a:{},e:{}};if(q.has('p'))eq.a.detail||=['We do too much by hand. ','Our website does not bring in business. ','We have an idea and no technical team. ','We want to use AI and need to know where. ','Our platform cannot keep up. ','We have quotes but no clear plan. '][+q.get('p')]||'';if(q.has('s')){const m={software:1,ai:4,design:0,commerce:2}[q.get('s')];if(m!=null&&!eq.a.build?.length)eq.a.build=[P.EQ[0].opts[m]]}}
 if(path.startsWith('/work')&&!path.slice(5))wf={f:'all',q:''};pf={f:'all',q:''};
 const rv=reviewRoute(path);const st=path==='/enquiry'?eq:{};const r=rv||P.render(path,st);
 if(!(first&&path==='/'&&app.firstElementChild))app.innerHTML=r.bare?r.html:P.header(path)+r.html+P.footer();fixLinks(app);document.title=r.title==='Business Labs'?'Business Labs website prototype':r.title+' | Business Labs';
 closeOv(true);scrollTo(0,0);if(!first){const t=$('h1',app);if(t){t.tabIndex=-1;t.focus({preventScroll:true});t.style.outline='none'}}
 bot.reset();bot.scan();bot.pause(!!r.nokey);if(r.nokey){document.body.classList.remove('dark');document.documentElement.style.setProperty('--c1','#CDE5F8')}if(!first)bot.kick(.6);if(rv)cleanup=reviewInit(app,path)}
function openOv(kind,html){back=document.activeElement;ov.className='on '+kind;ov.innerHTML=kind==='menu'?`<div class="frame">${html}</div>`:html;fixLinks(ov);document.body.style.overflow='hidden';app.inert=true;bot.pause(true);($('.dlg .row a,.dlg .row button',ov)||$('.x',ov))?.focus()}
function closeOv(quiet){if(!ov.classList.contains('on'))return;ov.className='';ov.innerHTML='';document.body.style.overflow='';app.inert=false;bot.pause(false);if(!quiet)back?.focus()}
const svc=v=>{const b=$('[data-svc]'),p=$('#svc-panel');if(b){b.setAttribute('aria-expanded',v);p.classList.toggle('open',v)}};
function results(kind){const s=kind==='work'?wf:pf,box=$('[data-results]',app);box.innerHTML=kind==='work'?P.workResults(s.f,s.q):P.postResults(s.f,s.q);$$('[data-chips] .chip',app).forEach(b=>{const on=(b.dataset.cat??b.dataset.topic)===s.f;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
function eqDraw(focus=true){store.set(eq.n===6?null:{n:eq.n,a:eq.a});$('[data-eq]').innerHTML=P.enquiryStep(eq.n,eq.a,eq.e);bot.step(eq.n);scrollTo(0,0);if(focus)($('.bad input,.bad textarea',app)||$('h1,.eq-done',app))?.focus({preventScroll:true})}
function eqRead(){const f=$('.eq'),k=P.EQ[eq.n].k,o=P.EQ[eq.n];if(o.opts){const v=$$('input:checked',f).map(i=>i.value);eq.a[k]=o.multi?v:v[0]}else $$('input:not([type=file]),textarea',f).forEach(i=>eq.a[i.name]=i.value.trim())}
function eqCheck(){const k=P.EQ[eq.n].k,a=eq.a,e={};if(P.EQ[eq.n].opts&&!(a[k]&&a[k].length))e[k]=k==='build'?'Choose at least one option, or “Something else, or not sure yet”.':'Choose the option that fits best.';if(k==='detail'&&(a.detail||'').length<20)e.detail='Add a sentence or two, so we can give you a useful reply.';if(k==='contact'){if(!a.name)e.name='Enter your name.';if(!email(a.email))e.email='Enter an email address like name@company.com.'}eq.e=e;return!Object.keys(e).length}
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-svc],[data-menu],[data-close],[data-modal],[data-exit],[data-prob],[data-cat],[data-topic],[data-clear],[data-back],[data-rmfile],[data-again],[data-focus],[data-jump],[data-acc],[data-notes],[data-skip],[data-slide],a[href^="#"]');
 if(!ev.target.closest('.hdr'))svc(false);if(ov.classList.contains('modal')&&ev.target===ov)return closeOv();if(!t)return;const d=t.dataset;
 if('svc'in d)svc(t.getAttribute('aria-expanded')!=='true');
 else if('menu'in d)openOv('menu',P.menu());
 else if('close'in d)closeOv();
 else if(d.modal){closeOv(true);openOv('modal',P.modals[d.modal]())}
 else if('exit'in d){if(eq.n<6&&$('.eq'))eqRead();if(eq.n<6)store.set({n:eq.n,a:eq.a});openOv('modal',P.modals.exit())}
 else if(d.prob){const b=t.closest('[data-problems]');b.innerHTML=P.picker(t.getAttribute('aria-expanded')==='true'?-1:+d.prob);bot.kick(.4);$(`[data-prob="${d.prob}"]`,b).focus({preventScroll:true})}
 else if(d.cat){wf.f=d.cat;results('work')}else if(d.topic){pf.f=d.topic;results('post')}
 else if(d.clear){wf={f:'all',q:''};pf={f:'all',q:''};const i=$('.search input');if(i){i.value='';i.focus()}results(d.clear)}
 else if('back'in d){eqRead();eq.n--;eq.e={};eqDraw()}
 else if(d.rmfile){eqRead();eq.a.files.splice(+d.rmfile,1);eqDraw(false)}
 else if('again'in d)$('[data-cform]').innerHTML=P.contactForm();
 else if(d.focus)$('#'+d.focus)?.focus();
 else if(d.jump)$('#'+d.jump)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 else if('acc'in d){const o=t.getAttribute('aria-expanded')!=='true';t.setAttribute('aria-expanded',o);t.nextElementSibling.hidden=!o}
 else if('notes'in d){const on=document.body.classList.toggle('notes');t.textContent=on?'Hide review notes':'Show review notes';t.setAttribute('aria-pressed',on)}
 else if(d.slide){const r=$('.rail');r.scrollBy({left:+d.slide*($('.proj',r).offsetWidth+20),behavior:'smooth'})}
 else if('skip'in d){ev.preventDefault();const m=$('#main')||app;m.tabIndex=-1;m.focus()}
 else if(t.matches('a')&&t.getAttribute('href')===location.hash){svc(false);scrollTo({top:0,behavior:'smooth'})}});
document.addEventListener('input',ev=>{const t=ev.target;if(t.id==='wq'){wf.q=t.value;results('work')}if(t.id==='pq'){pf.q=t.value;results('post')}});
document.addEventListener('change',ev=>{const t=ev.target;if(t.closest('.opt')){$$('.opt',t.closest('.opts')).forEach(l=>l.classList.toggle('on',$('input',l).checked));bot.kick(.35)}
 if(t.id==='files'){eqRead();eq.a.files||=[];eq.e={};[...t.files].forEach(f=>{if(f.size>10485760)eq.e.files=`${f.name.replace(/[<&]/g,'')} is larger than 10 MB. Choose a smaller file.`;else eq.a.files.push(f.name.replace(/[<&]/g,''))});eqDraw(false)}});
const esc=s=>(s||'').replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
document.addEventListener('submit',ev=>{ev.preventDefault();const f=ev.target;
 if(f.matches('.eq')){eqRead();['detail','name','email','company','phone'].forEach(k=>{if(eq.a[k])eq.a[k]=esc(eq.a[k])});if(eqCheck()){eq.n++}eqDraw()}
 if(f.matches('[data-contact]')){const v={},e={};$$('input,textarea',f).forEach(i=>v[i.name]=esc(i.value.trim()));if(!v['c-name'])e['c-name']='Enter your name.';if(!email(v['c-email']))e['c-email']='Enter an email address like name@company.com.';if(v['c-msg'].length<10)e['c-msg']='Write a short message so we know how to help.';const b=$('[data-cform]');const bad=Object.keys(e).length;b.innerHTML=bad?P.contactForm(v,e):P.contactDone(v['c-name'].split(' ')[0]);$('.summary,.done',b).focus();if(!bad)bot.kick(1)}});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'){if(ov.classList.contains('on'))closeOv();else if($('.svc-panel.open')){svc(false);$('[data-svc]').focus()}}
 if(ev.key==='Tab'&&ov.classList.contains('on')){const f=$$('a,button',ov).filter(e=>e.offsetParent);const i=f.indexOf(document.activeElement);if(ev.shiftKey&&i<=0){ev.preventDefault();f.at(-1).focus()}else if(!ev.shiftKey&&i===f.length-1){ev.preventDefault();f[0].focus()}}});
addEventListener('resize',()=>{if(ov.classList.contains('menu')&&innerWidth>1023)closeOv()});
// a hidden chapter step that receives keyboard focus scrolls into view
document.addEventListener('focusin',e=>{const b=e.target.closest('.beat');if(!b||b.classList.contains('on')||!document.body.classList.contains('live'))return;const c=b.closest('.chap'),i=[...b.parentNode.children].indexOf(b),n=b.parentNode.children.length;scrollTo({top:c.offsetTop+(c.offsetHeight-innerHeight)*(i+.5)/n})});
// without 3D: keep the header readable over whatever is behind it
const head=()=>{if(document.body.classList.contains('live'))return;const n=$$('.night',app).some(e=>{const r=e.getBoundingClientRect();return r.top<50&&r.bottom>50});document.body.classList.toggle('dark',n);document.body.classList.toggle('strip-on',scrollY>60);document.documentElement.style.setProperty('--c1',n?'#06143A':'#EDF5FC')};addEventListener('scroll',head,{passive:true});
addEventListener('hashchange',()=>{go();head()});go(true);
// The 3D layer is an enhancement: every page is complete without it.
// It loads after the page is usable, and only where the device and connection can carry it.
const mq=matchMedia('(prefers-reduced-motion:reduce)'),force=/[?&]3d/.test(location.search);
const slowNet=()=>{const c=navigator.connection;if(c&&(c.saveData||/2g|3g/.test(c.effectiveType||'')))return true;
 const r=performance.getEntriesByType('resource').filter(e=>e.encodedBodySize>4000);if(!r.length)return false;const b=r.reduce((a,e)=>a+e.encodedBodySize,0),t=Math.max(...r.map(e=>e.responseEnd))-Math.min(...r.map(e=>e.requestStart||e.startTime));return b>60000&&b/t<150}; // under about 1.2 Mbit/s
const weak=()=>(navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2);
const seen=k=>{try{return sessionStorage.getItem(k)}catch{return null}},mark=k=>{try{sessionStorage.setItem(k,1)}catch{}};
// leave 3D without losing the reader's place
const stop3d=()=>{if(!document.body.classList.contains('live'))return;const el=$$('[data-scene]',app).filter(e=>e.getBoundingClientRect().top<=innerHeight*.4).pop();document.body.classList.remove('live','dark');bot.stop?.();bot=off;$('#hit').hidden=true;$('#world').style.display='none';el?.scrollIntoView({behavior:'instant'})};
let busy=0;
const start=async()=>{if(busy||document.body.classList.contains('live')||mq.matches||innerHeight<480)return;busy=1;try{const [{story},g]=await Promise.all([import('./story.js'),glb()]);
 const c=$('#world');const s=await story({canvas:c,glb:g,app,hit:$('#hit'),force,onSlow:()=>{mark('bl-still');stop3d()},onAct:k=>{if(k==='cta')setTimeout(()=>location.hash='#enquiry',420);else if(k==='enquiry')$('.eq')?.requestSubmit()}});
 const el=$$('[data-scene]',app).filter(e=>e.getBoundingClientRect().top<=innerHeight*.4).pop(),y=scrollY;document.body.classList.add('live');bot=s;window.__s=s;s.scan();if(y>40)el?.scrollIntoView({behavior:'instant'});c.addEventListener('webglcontextlost',stop3d)}catch(e){console.info('Showing still images:',e.message)}busy=0};
mq.addEventListener('change',()=>mq.matches?stop3d():0);addEventListener('resize',()=>{if(innerHeight<480&&innerWidth>innerHeight)stop3d()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-3d]');if(b){b.querySelector('span').textContent='Loading 3D';start().then(()=>{b.hidden=true})}});
const later=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:2500}):setTimeout(f,300);
const decide=()=>later(()=>{if(force)return start();if(mq.matches||seen('bl-still'))return;if(weak()||slowNet()){const b=$('[data-3d]');if(b&&innerHeight>=480)b.hidden=false;return}start()});
document.readyState==='complete'?decide():addEventListener('load',decide);
