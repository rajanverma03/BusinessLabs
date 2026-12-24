import fs from 'fs';import crypto from 'crypto';import zlib from 'zlib';import {build} from 'esbuild';
const b64=(f,m)=>`data:${m};base64,${fs.readFileSync(f).toString('base64')}`;
const font=(n,f)=>`@font-face{font-family:'${n}';src:url(${b64(`node_modules/@fontsource-variable/${f}/files/${f}-latin-wght-normal.woff2`,'font/woff2')}) format('woff2');font-weight:300 900;font-display:swap}`;
export const fonts=font('Red Hat Display','red-hat-display')+font('Red Hat Text','red-hat-text');
export const css=fs.readFileSync('src/style.css','utf8');
export const logo=b64('../../08_Assets/Logo/Business Labs Logo with text.png','image/png');
export const logoRev=b64('logo-rev.png','image/png');
export const img=Object.fromEntries(fs.readdirSync('img').filter(f=>f.endsWith('.webp')).map(f=>[f.slice(0,-5),b64('img/'+f,'image/webp')]));
const defs={__LOGO__:'window.D.logo',__REV__:'window.D.logoRev',__IMG__:'window.D.img',__SIZE__:'window.D.size',__SMALL__:'window.D.small',__GLB__:'window.D.glb'};
const meta='<meta name="claude:search" content="Clickable 3D website prototype for Business Labs, a digital and technology agency in Hyderabad. A glass and blue keycap carrying the logo leads visitors through a scroll story, five services, work, AI, about, insights, contact and a step by step project enquiry. Sky blue, white and navy. Also holds the design system and motion notes.">';
const shell=(head,body,home='')=>`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Business Labs website prototype</title>${head}</head><body><a class="skip" href="#main" data-skip>Skip to content</a><div id="sky"></div><canvas id="world" aria-hidden="true"></canvas><button type="button" id="hit" hidden><span></span></button><div id="app" class="frame">${home}</div><div id="ov"></div>${body}</body></html>`;
// one file that opens anywhere, without a server
if(process.argv[2]==='app'){const r=await build({entryPoints:['src/app.js'],bundle:true,minify:true,format:'iife',write:false,define:defs});
 const js=r.outputFiles[0].text.replace(/<\/script/g,'<\\/script'),D=JSON.stringify({logo,logoRev,img,size:{},small:{},glb:b64('kit.min.glb','application/octet-stream')});fs.mkdirSync('dist',{recursive:true});
 fs.writeFileSync('dist/index.html',shell(`${meta}<style>${fonts}${css}</style>`,`<script>window.D=${D}</script><script>${js}</script>`));console.log('dist',(fs.statSync('dist/index.html').size/1e6).toFixed(2)+'MB')}
// the fast version for a web server: small files, loaded when needed
if(process.argv[2]==='site'){const O='site';fs.rmSync(O,{recursive:true,force:true});fs.mkdirSync(O+'/a',{recursive:true});const h=b=>crypto.createHash('sha256').update(b).digest('hex').slice(0,8);
 const put=(f,n,e)=>{const b=fs.readFileSync(f),u=`a/${n}.${h(b)}.${e}`;fs.writeFileSync(`${O}/${u}`,b);return u};
 const dim=JSON.parse(fs.readFileSync('web/size.json')),D={logo:put('web/logo.webp','logo','webp'),logoRev:put('web/logo-rev.webp','logo-light','webp'),img:{},size:dim,small:{heroscene:put('web/heroscene-640.webp','heroscene-640','webp')},glb:put('kit.min.glb','key','glb')};
 for(const n of Object.keys(dim))D.img[n]=put(`web/${n}.webp`,n,'webp');
 const F=k=>put(`node_modules/@fontsource-variable/${k}/files/${k}-latin-wght-normal.woff2`,k,'woff2'),fd=F('red-hat-display'),ft=F('red-hat-text'),ff=(n,u)=>`@font-face{font-family:'${n}';src:url(${u}) format('woff2');font-weight:300 900;font-display:swap}`;
 const r=await build({entryPoints:['src/app.js'],bundle:true,minify:true,format:'esm',splitting:true,outdir:O+'/a',entryNames:'[name].[hash]',chunkNames:'[name].[hash]',metafile:true,define:defs,target:'es2020'});
 const app=Object.entries(r.metafile.outputs).find(([,v])=>v.entryPoint==='src/app.js')[0].replace(O+'/','');
 await build({entryPoints:['src/pages.js'],bundle:true,format:'esm',outfile:'out/home.mjs',logLevel:'error'});const P=await import('./out/home.mjs?'+Date.now());Object.assign(P.A,D);const home=P.page('/').replace(/href="#\/([^"]*)"/g,(_,x)=>{const[a,q]=x.split('?');return`href="#${a.replace(/\//g,'--')||'home'}${q?'--'+q.replace('=','-'):''}"`});
 const min=(await build({stdin:{contents:css,loader:'css'},minify:true,write:false})).outputFiles[0].text;
 fs.writeFileSync(O+'/index.html',shell(`<meta name="description" content="Business Labs plans, designs and engineers software, platforms and AI tools."><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#BFDDF5"><link rel="icon" href="${put('web/icon.svg','icon','svg')}" type="image/svg+xml"><link rel="preload" href="${fd}" as="font" type="font/woff2" crossorigin><style>${ff('Red Hat Display',fd)}${ff('Red Hat Text',ft)}${min}</style>`,`<script>window.D=${JSON.stringify(D)}</script><script type="module" src="${app}"></script>`,home));
 fs.writeFileSync(O+'/robots.txt','User-agent: *\nDisallow: /\n');
 for(const f of fs.readdirSync(O+'/a'))if(/js$/.test(f))console.log(f,Math.round(zlib.brotliCompressSync(fs.readFileSync(`${O}/a/${f}`)).length/1024)+' KB');console.log('index.html',Math.round(zlib.brotliCompressSync(fs.readFileSync(O+'/index.html')).length/1024)+' KB compressed')}
