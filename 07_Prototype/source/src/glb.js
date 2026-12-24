// the 3D model: a file on the website, packed inside the page in the single-file prototype
export const glb=async()=>__GLB__.startsWith('data:')?Uint8Array.from(atob(__GLB__.split(',')[1]),x=>x.charCodeAt(0)).buffer:(await fetch(__GLB__)).arrayBuffer();
