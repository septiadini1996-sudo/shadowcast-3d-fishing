import { poly, line3d } from './polygon-painter-depth.js';
import { makeRng } from '../core/seeded-rng.js';
import { ruleById } from '../systems/all-systems-registry.js';
function pine(ctx, cam, x, z, h, w, shade, rim, seed){
 const rng=makeRng(seed);
 poly(ctx,cam,[[x-0.14,0,z],[x+0.14,0,z],[x+0.08,h*0.3,z],[x-0.08,h*0.3,z]],'#4a3626');
 for(let tier=0;tier<4;tier++){
  const t=tier/3, y0=h*(0.16+t*0.52), y1=h*(0.52+t*0.56);
  const ww=w*(1-t*0.52), lean=(rng()-0.5)*w*0.16, pts=[];
  for(let s=0;s<=5;s++){
   const f=s/5;
   pts.push([x-ww*(1-f*0.82)+lean*f,y0+(y1-y0)*f-(s%2?h*0.035:0),z]);
  }
  for(let s=5;s>=0;s--){
   const f=s/5;
   pts.push([x+ww*(1-f*0.82)+lean*f,y0+(y1-y0)*f-(s%2?h*0.035:0),z]);
  }
  poly(ctx,cam,pts,shade);
  if(rim) line3d(ctx,cam,[x+ww*0.72,y0+h*0.05,z],[x+lean,y1,z],rim,Math.max(1.2,90/z));
 }
}
export function drawPineShore(ctx, cam, spot){
 const kind=typeof spot==='string'?spot:spot.kind;
 const cover=spot.cover??0.45, hue=spot.hue??120;
 const seed=kind.length*131+17, pineRule=ruleById('world-pines');
 let rng=makeRng(seed+900); const far=[];
 for(let i=0;i<64;i++)
  far.push({x:-60+rng()*120,z:66+rng()*9,h:5.5+rng()*5,w:1.3+rng()});
 far.sort((a,b)=>b.z-a.z);
 far.forEach((t,i)=>pine(ctx,cam,t.x,t.z,t.h,t.w,
  `hsla(${hue} 18% 42% / ${0.55+pineRule.haze*0.5})`,null,seed+i*7));
 poly(ctx,cam,[[-58,0,65],[58,0,65],[58,0,52],[-58,0,52]],`hsl(${hue} 24% 27%)`);
 poly(ctx,cam,[[-58,0,56],[58,0,56],[58,0,52],[-58,0,52]],`hsl(${hue} 26% 34%)`);
 poly(ctx,cam,[[-58,0,53.4],[58,0,53.4],[58,0,52],[-58,0,52]],`hsl(${hue} 28% 42%)`);
 rng=makeRng(seed); const mid=[];
 for(let i=0;i<pineRule.trees;i++)
  mid.push({x:-50+rng()*100,z:53+rng()*9,h:4.6+rng()*5.2,w:1.05+rng()*1.05});
 mid.sort((a,b)=>b.z-a.z);
 mid.forEach((t,i)=>pine(ctx,cam,t.x,t.z,t.h,t.w,
  t.z>59?`hsl(${hue} 28% 24%)`:t.z>56.5?`hsl(${hue} 30% 20%)`:`hsl(${hue} 32% 16%)`,
  `rgba(255,205,150,${pineRule.rim})`,seed+300+i*11));
 rng=makeRng(seed+55); const near=[];
 for(let i=0;i<Math.round(8+cover*9);i++)
  near.push({x:(i%2?1:-1)*(18+rng()*14),z:27+rng()*20,h:5.8+rng()*4,w:1.5+rng()});
 near.sort((a,b)=>b.z-a.z);
 near.forEach((t,i)=>pine(ctx,cam,t.x,t.z,t.h,t.w,`hsl(${hue} 34% 13%)`,
  `rgba(255,212,158,${pineRule.rim+0.12})`,seed+700+i*13));
 rng=makeRng(seed+21);
 for(let i=0;i<46;i++){
  const x=-52+rng()*104, z=51.4+rng()*1.4, s=0.35+rng()*0.8;
  poly(ctx,cam,[[x-s,0,z],[x-s*0.4,s*0.55,z],[x+s*0.5,s*0.7,z],[x+s,0,z]],
   rng()>0.5?'#6d6a60':'#5b584f');
  line3d(ctx,cam,[x-s*0.4,s*0.55,z],[x+s*0.5,s*0.7,z],'#ffdcafa6',1.6);
 }
}
export function drawReedsAndLilies(ctx, cam, time, spot, weather){
 const kind=typeof spot==='string'?spot:spot.kind;
 const cover=spot.cover??0.45, hue=spot.hue??120, gust=weather?.gust||0;
 const rng=makeRng(kind.length*57+5);
 for(let c=0;c<Math.round(11+cover*10);c++){
  const cx=(c%2?1:-1)*(7.5+rng()*8.5), cz=5.5+rng()*24;
  poly(ctx,cam,[[cx-0.55,0.02,cz],[cx+0.55,0.02,cz],[cx+0.36,0.02,cz-3],
   [cx-0.36,0.02,cz-3]],'#1c38286b');
  const blades=5+Math.floor(rng()*5);
  for(let b=0;b<blades;b++){
   const x=cx+(rng()-0.5)*1.2, z=cz+(rng()-0.5)*1.8;
   const h=1.05+rng()*1.05;
   const sway=Math.sin(time*(1.3+gust)+c*2+b)*0.1*(1+gust)+(weather?.lean||0)*0.12;
   const bend=(rng()-0.5)*0.24;
   poly(ctx,cam,[[x-0.06,0,z],[x+0.06,0,z],[x+bend*0.5+sway*0.5,h*0.62,z],
    [x+bend+sway,h,z]],z<12?`hsl(${hue} 34% 25%)`:`hsl(${hue} 32% 32%)`);
   line3d(ctx,cam,[x+0.045,0.1,z],[x+bend+sway+0.02,h*0.96,z],
    '#ffd8a08c',Math.max(1,26/z));
   if(rng()>0.42)
    poly(ctx,cam,[[x+bend+sway-0.09,h*0.8,z],[x+bend+sway+0.09,h*0.8,z],
     [x+bend+sway+0.055,h*1.05,z],[x+bend+sway-0.055,h*1.05,z]],'#7a5230');
  }
 }
 const lily=ruleById('world-lily');
 for(let i=0;i<lily.pads;i++){
  const x=(rng()-0.5)*36, z=6+rng()*30;
  if(Math.abs(x)<3.6&&z<21) continue;
  const px=512+(x-cam.x)*cam.focal/z, py=cam.horizon+14+cam.y*cam.focal/z;
  const rx=(0.32+rng()*0.55)*cam.focal/z;
  ctx.save();
  ctx.fillStyle=`rgba(16,40,48,${lily.shadow})`; ctx.beginPath();
  ctx.ellipse(px+rx*0.14,py+rx*0.16,rx,rx*0.3,0,0,7); ctx.fill();
  const grad=ctx.createLinearGradient(px-rx,py,px+rx,py);
  grad.addColorStop(0,z<14?'#35663a':'#44764a');
  grad.addColorStop(0.72,z<14?'#4c8448':'#5b8f58');
  grad.addColorStop(1,'#79a862');
  ctx.fillStyle=grad; ctx.beginPath();
  ctx.ellipse(px,py,rx,rx*0.3,0,0.35,Math.PI*2-0.35);
  ctx.lineTo(px,py); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='#e6f6c88c'; ctx.lineWidth=Math.max(1,16/z); ctx.beginPath();
  ctx.ellipse(px,py,rx*0.92,rx*0.27,0,Math.PI*1.05,Math.PI*1.8); ctx.stroke();
  ctx.strokeStyle='#18342266'; ctx.beginPath();
  for(let v=0;v<4;v++){
   const a=0.7+v*1.35;
   ctx.moveTo(px,py); ctx.lineTo(px+Math.cos(a)*rx*0.9,py+Math.sin(a)*rx*0.27);
  }
  ctx.stroke();
  if(rng()>1-lily.flower){
   ctx.fillStyle='#e8a7bf'; ctx.beginPath();
   ctx.ellipse(px+rx*0.3,py-rx*0.13,rx*0.2,rx*0.15,0,0,7); ctx.fill();
   ctx.fillStyle='#f7d774'; ctx.beginPath();
   ctx.arc(px+rx*0.3,py-rx*0.16,rx*0.07,0,7); ctx.fill();
  }
  ctx.restore();
 }
}
