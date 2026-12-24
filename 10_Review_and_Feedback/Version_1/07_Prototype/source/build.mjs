import fs from 'fs';import {build} from 'esbuild';
const b64=(f,m)=>`data:${m};base64,${fs.readFileSync(f).toString('base64')}`;
const font=(n,f)=>`@font-face{font-family:'${n}';src:url(${b64(`node_modules/@fontsource-variable/${f}/files/${f}-latin-wght-normal.woff2`,'font/woff2')}) format('woff2');font-weight:300 900;font-display:swap}`;
export const fonts=font('Red Hat Display','red-hat-display')+font('Red Hat Text','red-hat-text');
export const css=fs.readFileSync('src/style.css','utf8')+(fs.existsSync('src/review.css')?fs.readFileSync('src/review.css','utf8'):'');
export const logo=b64('../../08_Assets/Logo/Business Labs Logo with text.png','image/png');
export const key=b64('poses/hero.webp','image/webp');
export const frames=Object.fromEntries([0,170,360,480,560,720,900,1250].map(t=>[t,b64(`poses/s_${t}.webp`,'image/webp')]));
if(process.argv[2]==='app'){const r=await build({entryPoints:['src/app.js'],bundle:true,minify:true,format:'iife',write:false,define:{__LOGO__:JSON.stringify(logo),__KEY__:JSON.stringify(key),__FRAMES__:JSON.stringify(frames)}});
 const js=r.outputFiles[0].text.replace(/<\/script/g,'<\\/script');fs.mkdirSync('dist',{recursive:true});
 fs.writeFileSync('dist/index.html',`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Business Labs website prototype</title><meta name="claude:search" content="Clickable website prototype for Business Labs, a digital and technology agency in Hyderabad. Visitors move through home, services, work, about, insights, contact and a step by step project enquiry, with a 3D keycap logo that presses, turns and blinks. Also holds the design system, motion specification and review index. Black, white and blue with keyboard key buttons."><style>${fonts}${css}</style></head><body><a class="skip" href="#main" data-skip>Skip to content</a><div id="app" class="frame"></div><div id="stage" hidden><div class="float"></div><button type="button"></button><span class="cap-l" aria-hidden="true"></span></div><div id="ov"></div><script>${js}</script></body></html>`);console.log('dist',(fs.statSync('dist/index.html').size/1e6).toFixed(2)+'MB')}
