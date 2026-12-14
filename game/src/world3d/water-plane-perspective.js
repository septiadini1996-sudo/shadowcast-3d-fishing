import { makeRng } from '../core/seeded-rng.js';
import { ruleById } from '../systems/all-systems-registry.js';
import { sunScreenX } from './sky-sun-and-mountains.js';
// Flat low-poly faceted plane, hour-coloured; ripple lines pack to the
// horizon, gold streaks fake the sun, dark foreground, quiet field.
export function drawWater(ctx, cam, hour, time, weather, spot){
 const horizon=cam.horizon+14, dusk=hour>=16, sunX=sunScreenX(hour);
 const light=weather?.light??0.82, gust=weather?.gust??0.08;
 const lean=weather?.lean||0, cover=spot?.cover??0.45;
 const bandRule=ruleById('world-bands');
 ctx.save();
 const base=ctx.createLinearGradient(0,horizon,0,640);
 const stops=dusk?[[0,'#e0b183'],[0.07,'#bb9478'],[0.2,'#7d8474'],
   [0.42,'#4f6d6b'],[0.7,'#2f505c'],[1,'#122b3a']]
  :[[0,'#f4e2b6'],[0.12,'#b9c8ae'],[0.38,'#779da0'],[0.7,'#45747f'],[1,'#1d4656']];
 for(const [at,c] of stops) base.addColorStop(at,c);
 ctx.fillStyle=base; ctx.fillRect(0,horizon,1024,640-horizon);
 const rows=24, rngF=makeRng(20261214);
 const rowY=z=>horizon+(cam.y*cam.focal)/z;
 for(let r=0;r<rows;r++){
  const zFar=58*Math.pow(0.855,r), zNear=58*Math.pow(0.855,r+1);
  const yFar=rowY(Math.max(zFar,3.4)), yNear=rowY(Math.max(zNear,3.2));
  if(yNear<horizon+2) continue;
  const cells=11+r*2, depthT=r/(rows-1);
  for(let c=0;c<cells;c++){
   const x0=c/cells*1024, x1=(c+1)/cells*1024;
   const midX=(x0+x1)/2;
   const sunWarm=Math.max(0,1-Math.abs(midX-sunX-lean*30)/430);
   const jitter=(rngF()-0.5)*0.022;
   const warm=0.035+depthT*0.07+sunWarm*0.15*light+jitter;
   const cool=0.075-depthT*0.045+(1-sunWarm)*0.025-jitter;
   ctx.fillStyle=rngF()>0.5
    ?`rgba(255,${196+Math.round(sunWarm*34)},138,${warm*bandRule.reflect*1.15})`
    :`rgba(18,48,64,${cool})`;
   ctx.beginPath();
   if((r+c)%2){ ctx.moveTo(x0,yFar); ctx.lineTo(x1,yFar); ctx.lineTo(x0,yNear); }
   else{ ctx.moveTo(x1,yFar); ctx.lineTo(x1,yNear); ctx.lineTo(x0,yNear); }
   ctx.closePath(); ctx.fill();
  }
 }
 const rngPine=makeRng(606); ctx.lineCap='round';
 for(let i=0;i<110;i++){
  const x=rngPine()*1024;
  if(Math.abs(x-sunX)<90) continue;
  const depth=Math.pow(rngPine(),1.7);
  const y=horizon+1+depth*24, len=(8+rngPine()*26)*(0.5+cover*0.6);
  ctx.strokeStyle=`rgba(26,50,40,${(0.1*(1-depth)+0.02)*(0.55+cover*0.6)})`;
  ctx.lineWidth=2+rngPine()*5;
  ctx.beginPath(); ctx.moveTo(x,y);
  ctx.quadraticCurveTo(x+Math.sin(time*0.8+i)*3+lean*7,y+len*0.55,
   x+Math.sin(time+i*1.7)*5+lean*11,y+len); ctx.stroke();
 }
 const rngRip=makeRng(4711);
 for(let r=0;r<44;r++){
  const z=3.6+Math.pow(r/43,1.6)*56;
  const y=rowY(z)+Math.sin(time*(0.7+gust)+r*1.31)*(5/z);
  if(y>640||y<horizon+3) continue;
  const near=1-r/43;
  const segs=3+Math.round(near*5);
  for(let s=0;s<segs;s++){
   if(rngRip()>0.78) continue;
   const cx=rngRip()*1024;
   const len=(26+rngRip()*120)*(0.24+near*0.95);
   const sunWarm=Math.max(0,1-Math.abs(cx-sunX)/460);
   ctx.strokeStyle=sunWarm>0.45&&rngRip()>0.35
    ?`rgba(255,${206+Math.round(sunWarm*30)},142,${(0.2+sunWarm*0.45)*light})`
    :`rgba(232,246,240,${0.09+near*0.24})`;
   ctx.lineWidth=0.7+near*1.9;
   ctx.beginPath(); ctx.moveTo(cx-len/2,y);
   ctx.quadraticCurveTo(cx,y-(0.6+near*2.2),cx+len/2,y); ctx.stroke();
  }
 }
 const rng=makeRng(777), glitter=ruleById('feel-glitter');
 for(let i=0;i<glitter.lanes*1.6;i++){
  const z=3.8+Math.pow(rng(),1.3)*54;
  const y=rowY(z)+Math.sin(time*1.6+i)*(6/z);
  if(y>642) continue;
  const t=(y-horizon)/(640-horizon);
  const x=sunX+lean*t*52+(rng()+rng()-1)*(12+t*130);
  const len=(9+rng()*56)*(0.35+t*1.2)*(1+gust*0.25);
  ctx.strokeStyle=`rgba(255,${210+Math.round(rng()*32)},146,${(0.3+rng()*0.55)*light*glitter.alpha})`;
  ctx.lineWidth=0.8+t*2.6; ctx.beginPath();
  ctx.moveTo(x-len/2,y); ctx.lineTo(x+len/2,y); ctx.stroke();
 }
 const pool=ctx.createRadialGradient(sunX,horizon+16,4,sunX,horizon+16,240);
 pool.addColorStop(0,`rgba(255,220,160,${0.42*light})`);
 pool.addColorStop(0.5,`rgba(255,196,128,${0.16*light})`);
 pool.addColorStop(1,'rgba(255,190,110,0)');
 ctx.fillStyle=pool; ctx.beginPath();
 ctx.ellipse(sunX,horizon+22,240,52,0,0,7); ctx.fill();
 const rngReed=makeRng(4242);
 for(let i=0;i<56;i++){
  const x=i%2?1024-rngReed()*170:rngReed()*170;
  const y=horizon+30+Math.pow(rngReed(),1.5)*280;
  const len=14+rngReed()*42*((y-horizon)/320);
  ctx.strokeStyle=`rgba(30,62,44,${0.08+rngReed()*0.12})`;
  ctx.lineWidth=1.5+rngReed()*2.8; ctx.beginPath(); ctx.moveTo(x,y);
  ctx.quadraticCurveTo(x+Math.sin(time+i)*4,y+len*0.5,
   x+Math.sin(time*1.3+i*2)*6,y+len); ctx.stroke();
 }
 if(weather?.rain){ const rngRain=makeRng(5150);
  for(let i=0;i<110*weather.rain;i++){ const x=rngRain()*1024;
   const y=horizon+18+Math.pow(rngRain(),1.35)*330, r=3+rngRain()*15;
   ctx.strokeStyle='rgba(225,242,248,0.3)'; ctx.lineWidth=1.1;
   ctx.beginPath(); ctx.ellipse(x,y,r,r*0.24,0,0,7); ctx.stroke(); } }
 if(weather?.mist){ const fog=ctx.createLinearGradient(0,horizon,0,520);
  fog.addColorStop(0,`rgba(238,232,216,${weather.mist*0.4})`);
  fog.addColorStop(0.55,`rgba(238,232,216,${weather.mist*0.15})`);
  fog.addColorStop(1,'rgba(238,232,216,0)');
  ctx.fillStyle=fog; ctx.fillRect(0,horizon,1024,520-horizon); }
 const near=ctx.createLinearGradient(0,478,0,640);
 near.addColorStop(0,'#081a2400');
 near.addColorStop(1,`rgba(7,24,34,${bandRule.nearDark+0.08})`);
 ctx.fillStyle=near; ctx.fillRect(0,478,1024,162); ctx.restore();
}
export function drawRipple(ctx, cam, x, z, radius, alpha){
 const p={x:512+(x-cam.x)*cam.focal/z,y:cam.horizon+14+cam.y*cam.focal/z};
 const rx=radius*cam.focal/z, flat=ruleById('world-rings').flat;
 ctx.save();
 for(let ring=0;ring<3;ring++){
  const rr=rx*(1-ring*0.24);
  ctx.lineWidth=Math.max(1.1,30/z)*(1-ring*0.2);
  ctx.strokeStyle=`rgba(245,252,250,${alpha*0.8*(1-ring*0.3)})`;
  ctx.beginPath(); ctx.ellipse(p.x,p.y,rr,rr*flat,0,0,7); ctx.stroke();
 }
 ctx.restore(); return p;
}
