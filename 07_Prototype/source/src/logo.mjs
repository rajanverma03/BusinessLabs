export const MARK=[
 "M186.06 75H254.62L199.72 436.17H130.91Z",
 "M270.84 75C304.7 78.9 331.3 108.4 331.3 143.55A68.4 68.4 0 0 1 262.9 211.93H249.95Z",
 "M248.13 230.17H281A100 100 0 0 1 381 330.17V336.17A100 100 0 0 1 380.07 349.83H229.83Z",
 "M226.9 366.7H376.2A100 100 0 0 1 281 436.17H216.13Z"];
export const EYE={x:283,y:124.5,w:16.5,h:38.43,r:4.8};
export const markSVG=(fg,eye,extra='')=>`${MARK.map(d=>`<path d="${d}" fill="${fg}"/>`).join('')}<rect class="eye" x="${EYE.x}" y="${EYE.y}" width="${EYE.w}" height="${EYE.h}" rx="${EYE.r}" fill="${eye}"/>${extra}`;
