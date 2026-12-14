import { makeRng } from '../core/seeded-rng.js';
import { screenPoly } from './polygon-painter-depth.js';
import { ruleById } from '../systems/all-systems-registry.js';
// Golden-hour sky: lit cloud strata, hazy ridges; sun x matches water.
export function sunScreenX(hour){ return 120+(hour-7)*62; }
export function drawSky(ctx, hour, weather){
 const dusk=Math.max(0,(hour-13)/5);
 const g=ctx.createLinearGradient(0,0,0,302);
 const stops=dusk>0.4?[[0,'#4d4470'],[0.32,'#7d5f7e'],[0.58,'#b97872'],
   [0.82,'#eda06f'],[1,'#f9cf92']]
  :[[0,'#6fa8c8'],[0.4,'#a9cbc0'],[0.75,'#ecd3a0'],[1,'#f8cd8f']];
 for(const [at,c] of stops) g.addColorStop(at,c);
 ctx.fillStyle=g; ctx.fillRect(0,0,1024,302);
 const sunX=sunScreenX(hour), sunY=232-Math.sin((hour-7)/11*Math.PI)*122;
 const halo=ctx.createRadialGradient(sunX,sunY,4,sunX,sunY,300);
 halo.addColorStop(0,'#fff0b4f2'); halo.addColorStop(0.16,'#ffcc788c');
 halo.addColorStop(0.45,'#ffb06033'); halo.addColorStop(1,'#ffaa5a00');
 ctx.fillStyle=halo; ctx.fillRect(sunX-310,sunY-310,620,620);
 drawClouds(ctx,dusk,sunX);
 for(const [r,c] of [[27,'#ffe2a08c'],[19,'#fff3c4'],[12,'#fffffaf2']]){
  ctx.fillStyle=c; ctx.beginPath(); ctx.arc(sunX,sunY,r,0,7); ctx.fill();
 }
 if(weather.sky==='Rain Veil'||weather.sky==='Overcast'){
  ctx.fillStyle='#5a647852'; ctx.fillRect(0,0,1024,190);
 }
 drawRidge(ctx,262,88,dusk>0.4?'#8a707ab8':'#7a8e8ab8',41);
 drawRidge(ctx,278,58,dusk>0.4?'#685c5ce6':'#607268e6',97);
 const haze=ctx.createLinearGradient(0,226,0,296);
 haze.addColorStop(0,'#f8cd8f00'); haze.addColorStop(0.62,'#f8cd8f61');
 haze.addColorStop(1,'#f8cd8f1f');
 ctx.fillStyle=haze; ctx.fillRect(0,226,1024,70);
}
function drawClouds(ctx, dusk, sunX){
 const rng=makeRng(2026); ctx.save();
 for(let i=0;i<13;i++){
  const cx=rng()*1120-50, cy=26+rng()*150, w=110+rng()*260;
  const lit=Math.max(0,1-Math.abs(cx-sunX)/620);
  for(let layer=0;layer<4;layer++){
   const t=layer/3;
   ctx.fillStyle=dusk>0.3
    ?`rgba(${168+Math.round(lit*72)},${118+Math.round(lit*52)},${128+Math.round(lit*30)},${0.34+t*0.14})`
    :`rgba(255,250,240,${0.3+t*0.14})`;
   ctx.beginPath();
   ctx.ellipse(cx+Math.sin(i*3+layer)*w*0.06,cy+layer*w*0.045,
    w*(0.5-t*0.1),w*(0.085-t*0.018),0,0,7); ctx.fill();
  }
  ctx.strokeStyle=`rgba(255,${214+Math.round(lit*30)},170,${0.35+lit*0.45})`;
  ctx.lineWidth=2.4; ctx.beginPath();
  ctx.ellipse(cx,cy-w*0.02,w*0.47,w*0.075,0,Math.PI*1.08,Math.PI*1.92);
  ctx.stroke();
  ctx.fillStyle='#604c6042'; ctx.beginPath();
  ctx.ellipse(cx,cy+w*0.15,w*0.4,w*0.045,0,0,7); ctx.fill();
 }
 ctx.restore();
}
function drawRidge(ctx, base, height, color, seed){
 const rng=makeRng(seed), pts=[[-20,base]];
 for(let x=-20;x<=1044;x+=54) pts.push([x+27,base-height*(0.35+rng()*0.85)]);
 pts.push([1044,base]); screenPoly(ctx,pts,color,1);
 ctx.save();
 for(let i=1;i<pts.length-1;i+=2){ // faceted slopes
  ctx.fillStyle=i%4===1?'#ffdeb021':'#28243a21';
  ctx.beginPath(); ctx.moveTo(pts[i][0],pts[i][1]);
  ctx.lineTo(pts[i+1][0],pts[i+1][1]);
  ctx.lineTo(pts[i+1][0],base); ctx.lineTo(pts[i][0],base);
  ctx.closePath(); ctx.fill();
 }
 ctx.strokeStyle='#ffe0b080'; ctx.lineWidth=2;
 ctx.beginPath(); ctx.moveTo(pts[0][0],pts[0][1]);
 for(const p of pts.slice(1)) ctx.lineTo(p[0],p[1]);
 ctx.stroke(); ctx.restore();
}
export function drawBirds(ctx, time){
 ctx.save(); ctx.strokeStyle='#282337b8';
 ctx.lineWidth=2.4; ctx.lineCap='round';
 for(let i=0;i<ruleById('feel-birds').count;i++){
  const x=640+i*58+Math.sin(time*0.4+i)*8;
  const y=96+(i%3)*20+Math.cos(time*0.7+i)*3;
  const flap=5+Math.sin(time*5+i*2)*3;
  ctx.beginPath(); ctx.moveTo(x-11,y+flap);
  ctx.quadraticCurveTo(x-3,y-4,x,y);
  ctx.quadraticCurveTo(x+3,y-4,x+11,y+flap); ctx.stroke();
 }
 ctx.restore();
}
