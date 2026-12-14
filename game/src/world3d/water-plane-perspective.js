import { makeRng } from '../core/seeded-rng.js';
import { ruleById } from '../systems/all-systems-registry.js';
import { sunScreenX } from './sky-sun-and-mountains.js';
// Photographic water: mirrored sky/shore, shattered sun glitter, wavelets.
export function drawWater(ctx, cam, hour, time){
 const horizon=cam.horizon+14, dusk=hour>=16, sunX=sunScreenX(hour);
 const base=ctx.createLinearGradient(0,horizon,0,640);
 const stops=dusk?[[0,'#c99a7c'],[0.05,'#9a7f74'],[0.13,'#64726e'],
   [0.3,'#45666a'],[0.58,'#2f545e'],[1,'#17333f']]
  :[[0,'#e8d9b8'],[0.1,'#a8bfb2'],[0.32,'#6d979b'],[0.65,'#40707c'],[1,'#214a58']];
 for(const [at,c] of stops) base.addColorStop(at,c);
 ctx.save(); ctx.fillStyle=base; ctx.fillRect(0,horizon,1024,640-horizon);
 const bands=ruleById('world-bands').bands*3;
 for(let i=0;i<bands;i++){ // wave-face strata
  const z=3.6+Math.pow(i/bands,1.65)*62, y=horizon+(cam.y*cam.focal)/z;
  const yN=horizon+(cam.y*cam.focal)/(3.6+Math.pow((i+1)/bands,1.65)*62);
  const wave=Math.sin(i*2.39+Math.sin(i*0.71)*2.2);
  ctx.fillStyle=wave>0.15?`rgba(255,222,178,${0.028+wave*0.045})`
   :`rgba(12,34,48,${0.03-wave*0.05})`;
  ctx.fillRect(0,yN,1024,Math.max(1,y-yN));
 }
 const rngPine=makeRng(606); ctx.lineCap='round';
 for(let i=0;i<260;i++){ // mirrored pine smears
  const x=rngPine()*1024, depth=Math.pow(rngPine(),1.7);
  const y=horizon+2+depth*74, len=6+rngPine()*30*(0.35+depth);
  ctx.strokeStyle=`rgba(22,46,38,${0.16*(1-depth)+0.03})`;
  ctx.lineWidth=2+rngPine()*6; ctx.beginPath(); ctx.moveTo(x,y);
  ctx.quadraticCurveTo(x+Math.sin(time*0.9+i)*4,y+len*0.55,
   x+Math.sin(time+i*1.7)*6,y+len); ctx.stroke();
 }
 const rngSky=makeRng(3131);
 for(let i=0;i<42;i++){ // mirrored clouds
  const z=9+Math.pow(rngSky(),1.4)*52;
  const y=horizon+(cam.y*cam.focal)/z, x=rngSky()*1024;
  const rx=(60+rngSky()*240)*(17/z);
  ctx.fillStyle=Math.abs(x-sunX)<340?`rgba(255,198,146,${0.04+rngSky()*0.075})`
   :`rgba(158,148,190,${0.03+rngSky()*0.05})`;
  ctx.beginPath();
  ctx.ellipse(x+Math.sin(time*0.6+i)*7,y,rx,Math.max(2,rx*0.04),0,0,7); ctx.fill();
 }
 for(let i=0;i<30;i++){ // sun column core
  const t=i/29, y=horizon+8+Math.pow(t,1.55)*(640-horizon-18);
  ctx.fillStyle=`rgba(255,${188+Math.round(t*28)},112,${0.1-t*0.055})`;
  ctx.beginPath();
  ctx.ellipse(sunX+Math.sin(time*1.4+i*1.9)*(3+t*16),y,18+t*190,2.5+t*10,0,0,7);
  ctx.fill();
 }
 const rng=makeRng(777);
 for(let i=0;i<ruleById('feel-glitter').lanes*2;i++){ // shattered glints
  const z=3.8+Math.pow(rng(),1.25)*54;
  const y=horizon+(cam.y*cam.focal)/z+Math.sin(time*1.7+i)*(7/z);
  if(y>642) continue;
  const x=sunX+(rng()+rng()-1)*(26+(640-y)*0.3), len=(6+rng()*46)*(14/z);
  ctx.strokeStyle=`rgba(255,${208+Math.round(rng()*34)},142,${0.22+rng()*0.58})`;
  ctx.lineWidth=Math.max(1,24/z); ctx.beginPath(); ctx.moveTo(x-len/2,y);
  ctx.quadraticCurveTo(x,y-Math.max(1,6/z),x+len/2,y); ctx.stroke();
 }
 const rngWave=makeRng(991);
 for(let i=0;i<150;i++){ // crest-and-trough wavelets
  const z=4.2+Math.pow(rngWave(),1.2)*52;
  const y=horizon+(cam.y*cam.focal)/z+3;
  if(y>640) continue;
  const x=512+(rngWave()-0.5)*(300+z*31)*2;
  const len=(30+rngWave()*110)*(14/z), lift=Math.max(1.2,10/z);
  ctx.strokeStyle=`rgba(14,38,50,${Math.min(0.34,5/z)})`;
  ctx.lineWidth=Math.max(1,36/z); ctx.beginPath(); ctx.moveTo(x-len/2,y+lift);
  ctx.quadraticCurveTo(x,y+lift*2,x+len/2,y+lift); ctx.stroke();
  ctx.strokeStyle=`rgba(232,246,240,${Math.min(0.34,4.6/z)})`;
  ctx.beginPath(); ctx.moveTo(x-len/2,y);
  ctx.quadraticCurveTo(x,y-lift,x+len/2,y); ctx.stroke();
 }
 const rngReed=makeRng(4242);
 for(let i=0;i<90;i++){ // reed reflections at the edges
  const x=i%2?1024-rngReed()*190:rngReed()*190;
  const y=horizon+26+Math.pow(rngReed(),1.5)*300;
  const len=14+rngReed()*44*((y-horizon)/330);
  ctx.strokeStyle=`rgba(30,62,44,${0.1+rngReed()*0.16})`;
  ctx.lineWidth=1.6+rngReed()*3; ctx.beginPath(); ctx.moveTo(x,y);
  ctx.quadraticCurveTo(x+Math.sin(time+i)*5,y+len*0.5,
   x+Math.sin(time*1.3+i*2)*7,y+len); ctx.stroke();
 }
 const near=ctx.createLinearGradient(0,500,0,640);
 near.addColorStop(0,'#081a2400'); near.addColorStop(1,'#081a2461');
 ctx.fillStyle=near; ctx.fillRect(0,500,1024,140); ctx.restore();
}
export function drawRipple(ctx, cam, x, z, radius, alpha){
 const p={x:512+(x-cam.x)*cam.focal/z,y:cam.horizon+14+cam.y*cam.focal/z};
 const rx=radius*cam.focal/z, flat=ruleById('world-rings').flat;
 ctx.save();
 for(let ring=0;ring<3;ring++){
  const rr=rx*(1-ring*0.24);
  ctx.lineWidth=Math.max(1.2,34/z)*(1-ring*0.2);
  ctx.strokeStyle=`rgba(12,34,48,${alpha*0.35*(1-ring*0.28)})`;
  ctx.beginPath(); ctx.ellipse(p.x,p.y+2.5,rr,rr*flat,0,0,7); ctx.stroke();
  ctx.strokeStyle=`rgba(245,252,250,${alpha*(1-ring*0.28)})`;
  ctx.beginPath(); ctx.ellipse(p.x,p.y,rr,rr*flat,0,0,7); ctx.stroke();
 }
 ctx.restore(); return p;
}
