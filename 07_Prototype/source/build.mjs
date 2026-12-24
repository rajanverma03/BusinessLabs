import fs from 'fs';import {build} from 'esbuild';
const b64=(f,m)=>`data:${m};base64,${fs.readFileSync(f).toString('base64')}`;
const font=(n,f)=>`@font-face{font-family:'${n}';src:url(${b64(`node_modules/@fontsource-variable/${f}/files/${f}-latin-wght-normal.woff2`,'font/woff2')}) format('woff2');font-weight:300 900;font-display:swap}`;
export const fonts=font('Red Hat Display','red-hat-display')+font('Red Hat Text','red-hat-text');
export const css=fs.readFileSync('src/style.css','utf8');
export const logo=b64('../../08_Assets/Logo/Business Labs Logo with text.png','image/png');
export const logoRev=b64('logo-rev.png','image/png');
export const img=Object.fromEntries(fs.readdirSync('img').filter(f=>f.endsWith('.webp')).map(f=>[f.slice(0,-5),b64('img/'+f,'image/webp')]));
if(process.argv[2]==='app'){const r=await build({entryPoints:['src/app.js'],bundle:true,minify:true,format:'iife',write:false,define:{__LOGO__:'window.D.logo',__REV__:'window.D.logoRev',__IMG__:'window.D.img',__GLB__:'window.D.glb'}});
 const js=r.outputFiles[0].text.replace(/<\/script/g,'<\\/script'),D=JSON.stringify({logo,logoRev,img,glb:b64('kit.glb','application/octet-stream')});fs.mkdirSync('dist',{recursive:true});
 const meta='<meta name="claude:search" content="Clickable 3D website prototype for Business Labs, a digital and technology agency in Hyderabad. A glass and blue keycap carrying the logo leads visitors through a scroll story, five services, work, AI, about, insights, contact and a step by step project enquiry. Sky blue, white and navy. Also holds the design system and motion notes.">';
 fs.writeFileSync('dist/index.html',`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Business Labs website prototype</title>${meta}<style>${fonts}${css}</style></head><body><a class="skip" href="#main" data-skip>Skip to content</a><div id="sky"></div><canvas id="world" aria-hidden="true"></canvas><button type="button" id="hit" hidden><span></span></button><div id="app" class="frame"></div><div id="ov"></div><script>window.D=${D}</script><script>${js}</script></body></html>`);console.log('dist',(fs.statSync('dist/index.html').size/1e6).toFixed(2)+'MB')}
