import { cameraAt, project } from '../world3d/first-person-camera.js';
import { drawSky, drawBirds } from '../world3d/sky-sun-and-mountains.js';
import { drawWater } from '../world3d/water-plane-perspective.js';
import { drawPineShore, drawReedsAndLilies } from '../world3d/pine-shore-and-reeds.js';
import { drawShadowStrike, drawLure } from '../world3d/shadow-strike-on-water.js';
import { drawFish, drawFishShadow, drawSplash } from '../world3d/fish-mesh-leaping.js';
import { drawBoatBow } from '../world3d/boat-bow-foreground.js';
import { drawRodAndLine } from '../world3d/rod-reel-and-line.js';
import { shadowTip } from '../logic/shadow-length-from-sun.js';
import { ruleById } from '../systems/all-systems-registry.js';
export function drawLake(ctx, state, moment){
 const cam=cameraAt(state.time,state.phase);
 if(!state.webgl){
  drawSky(ctx,state.hour,state.weather);
  drawWater(ctx,cam,state.hour,state.time,state.weather,state.spot);
  drawPineShore(ctx,cam,state.spot);
 }
 drawBirds(ctx,state.time);
 const tip=shadowTip(state.hour,state.spot,state.weather,state.lure,state.gearReach);
 const {lure,tipPoint}=drawShadowStrike(ctx,cam,tip,state.time,
  moment==='bite'?state.ring:3,state.weather);
 if(!state.webgl) drawReedsAndLilies(ctx,cam,state.time,state.spot,state.weather);
 const lurePx=drawLure(ctx,cam,lure,state.lure,state.time);
 const tipPx=project(cam,tipPoint.x,0,tipPoint.z); tipPx.y+=14;
 let target=lurePx;
 if(moment==='fight'&&state.pending){
  const fishX=tipPx.x+26, fishY=tipPx.y-74+Math.sin(state.time*2.1)*8;
  drawFishShadow(ctx,fishX-6,tipPx.y+12,96);
  ctx.save(); ctx.globalAlpha=0.34;
  drawFish(ctx,fishX+14,tipPx.y+30,88,state.pending.species,
   0.1,state.time+1.4,state.pending.form);
  ctx.restore();
  const reflect=ruleById('world-fish').reflect;
  for(let slice=0;slice<6;slice++){
   ctx.save(); ctx.globalAlpha=reflect*0.8-slice*0.04;
   ctx.beginPath(); ctx.rect(fishX-180,tipPx.y+14+slice*10,360,10); ctx.clip();
   ctx.translate(fishX+Math.sin(state.time*2.4+slice*1.6)*(2+slice*1.8),tipPx.y+16);
   ctx.scale(1,-0.32); ctx.translate(-fishX,-(tipPx.y+16));
   drawFish(ctx,fishX,tipPx.y+16+(tipPx.y-fishY)*0.32,94,
    state.pending.species,0.16,state.time,state.pending.form);
   ctx.restore();
  }
  drawSplash(ctx,tipPx.x+2,tipPx.y+6,44,state.time);
  const mouth=drawFish(ctx,fishX,fishY,94,state.pending.species,
   -0.16,state.time,state.pending.form);
  target={x:mouth.mouthX,y:mouth.mouthY};
  drawSplash(ctx,fishX-118,tipPx.y+12,28,state.time+2);
 }
 if(moment==='bite'){
  const dip=Math.sin(state.time*6)*5;
  drawSplash(ctx,tipPx.x,tipPx.y+4,38,state.time);
  ctx.save();
  for(const [dy,r,c] of [[-8,10,'#e2543e'],[-14,5.5,'#ffffff']]){
   ctx.fillStyle=c; ctx.beginPath();
   ctx.arc(tipPx.x,tipPx.y+dy+dip,r,0,7); ctx.fill();
  }
  ctx.restore(); target={x:tipPx.x,y:tipPx.y-10+dip};
 }
 drawBoatBow(ctx,state.time);
 drawRodAndLine(ctx,target,
  moment==='fight'&&state.fight?state.fight.tension:22,state.time);
 drawForegroundReeds(ctx,state.time,state.weather);
 if(!state.webgl) grade(ctx,state.hour,state.weather);
 return {tip,tipPx,lurePx};
}
function grade(ctx, hour, weather){
 const mood=ruleById('world-golden'), light=weather?.light??0.82;
 ctx.save();
 if(hour>=15){
  const wash=ctx.createLinearGradient(1024,0,0,640);
  wash.addColorStop(0,`rgba(255,176,102,${mood.wash*light+(hour-15)*0.025})`);
  wash.addColorStop(0.55,'#ffb06600'); wash.addColorStop(1,'#18204014');
  ctx.fillStyle=wash; ctx.fillRect(0,0,1024,640);
 }
 if(light<0.75){ ctx.fillStyle=`rgba(42,54,78,${(0.75-light)*0.32})`;
  ctx.fillRect(0,0,1024,640); }
 const vig=ctx.createRadialGradient(512,310,300,512,320,760);
 vig.addColorStop(0,'#0a0e1c00');
 vig.addColorStop(1,`rgba(10,14,28,${mood.vignette})`);
 ctx.fillStyle=vig; ctx.fillRect(0,0,1024,640); ctx.restore();
}
function drawForegroundReeds(ctx, time, weather){
 const reeds=ruleById('feel-reeds'), gust=weather?.gust||0;
 ctx.save(); ctx.lineCap='round';
 ctx.shadowColor='#142c20cc'; ctx.shadowBlur=reeds.blur;
 for(const side of [0,1]) for(let i=0;i<5;i++){
  const baseX=side?1024-i*13:i*13;
  const lean=(side?-1:1)*(26+i*9)
   +Math.sin(time*(1.2+gust)+i*1.7+side*3)*reeds.amp*60*(1+gust)
   +(weather?.lean||0)*18;
  ctx.strokeStyle=`rgba(22,46,32,${0.34+i*0.05})`;
  ctx.lineWidth=8-i; ctx.beginPath(); ctx.moveTo(baseX,650);
  ctx.quadraticCurveTo(baseX+lean*0.4,470,baseX+lean,292+i*27); ctx.stroke();
  ctx.strokeStyle=`rgba(255,216,160,${reeds.rim})`; ctx.lineWidth=2;
  ctx.beginPath(); ctx.moveTo(baseX+3,650);
  ctx.quadraticCurveTo(baseX+lean*0.4+3,470,baseX+lean+3,292+i*27); ctx.stroke();
  if(i%2===0){
   ctx.fillStyle='#60402499'; ctx.beginPath();
   ctx.ellipse(baseX+lean,284+i*27,6.5,21,lean/220,0,7); ctx.fill();
  }
 }
 ctx.restore();
}
