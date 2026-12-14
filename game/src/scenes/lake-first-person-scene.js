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
// First-person lake per moment, warm photographic grade under the HUD.
export function drawLake(ctx, state, moment){
 const cam=cameraAt(state.time,state.phase);
 drawSky(ctx,state.hour,state.weather); drawBirds(ctx,state.time);
 drawWater(ctx,cam,state.hour,state.time);
 drawPineShore(ctx,cam,state.spot.kind);
 const tip=shadowTip(state.hour,state.spot,state.weather,state.lure,state.gearReach);
 const {lure,tipPoint}=drawShadowStrike(ctx,cam,tip,state.time,
  moment==='bite'?state.ring:3);
 drawReedsAndLilies(ctx,cam,state.time,state.spot.kind);
 const lurePx=drawLure(ctx,cam,lure,state.lure);
 const tipPx=project(cam,tipPoint.x,0,tipPoint.z); tipPx.y+=14;
 let target=lurePx;
 if(moment==='fight'&&state.pending){
  const fishX=tipPx.x+22, fishY=tipPx.y-102+Math.sin(state.time*2.1)*10;
  drawFishShadow(ctx,fishX-6,tipPx.y+12,104);
  for(let slice=0;slice<7;slice++){ // sliced ripple reflection
   ctx.save(); ctx.globalAlpha=0.34-slice*0.038;
   ctx.beginPath(); ctx.rect(fishX-190,tipPx.y+14+slice*11,380,11); ctx.clip();
   ctx.translate(fishX+Math.sin(state.time*2.4+slice*1.6)*(2+slice*1.6),tipPx.y+16);
   ctx.scale(1,-0.36); ctx.translate(-fishX,-(tipPx.y+16));
   drawFish(ctx,fishX,tipPx.y+16+(tipPx.y-fishY)*0.36,100,
    state.pending.species,0.16,state.time,state.pending.form);
   ctx.restore();
  }
  drawSplash(ctx,tipPx.x+2,tipPx.y+6,64,state.time);
  const mouth=drawFish(ctx,fishX,fishY,100,state.pending.species,
   -0.18,state.time,state.pending.form);
  target={x:mouth.mouthX,y:mouth.mouthY};
  drawSplash(ctx,fishX-128,tipPx.y+12,42,state.time+2);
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
 drawForegroundReeds(ctx,state.time); grade(ctx,state.hour);
 return {tip,tipPx,lurePx};
}
function grade(ctx, hour){
 ctx.save();
 if(hour>=15){
  const wash=ctx.createLinearGradient(1024,0,0,640);
  wash.addColorStop(0,`rgba(255,176,102,${0.05+(hour-15)*0.03})`);
  wash.addColorStop(0.55,'#ffb06600'); wash.addColorStop(1,'#18204014');
  ctx.fillStyle=wash; ctx.fillRect(0,0,1024,640);
 }
 const vig=ctx.createRadialGradient(512,310,300,512,320,760);
 vig.addColorStop(0,'#0a0e1c00'); vig.addColorStop(1,'#0a0e1c57');
 ctx.fillStyle=vig; ctx.fillRect(0,0,1024,640); ctx.restore();
}
function drawForegroundReeds(ctx, time){
 const sway=ruleById('feel-reeds').amp;
 ctx.save(); ctx.lineCap='round';
 ctx.shadowColor='#142c20cc'; ctx.shadowBlur=7;
 for(const side of [0,1]) for(let i=0;i<7;i++){
  const baseX=side?1024-i*14:i*14;
  const lean=(side?-1:1)*(30+i*10)+Math.sin(time*1.2+i*1.7+side*3)*sway*60;
  ctx.strokeStyle=`rgba(22,46,32,${0.4+i*0.05})`;
  ctx.lineWidth=10-i; ctx.beginPath(); ctx.moveTo(baseX,650);
  ctx.quadraticCurveTo(baseX+lean*0.4,470,baseX+lean,292+i*27); ctx.stroke();
  ctx.strokeStyle='#ffd8a047'; ctx.lineWidth=2;
  ctx.beginPath(); ctx.moveTo(baseX+3,650);
  ctx.quadraticCurveTo(baseX+lean*0.4+3,470,baseX+lean+3,292+i*27); ctx.stroke();
  if(i%2===0){
   ctx.fillStyle='#60402499'; ctx.beginPath();
   ctx.ellipse(baseX+lean,284+i*27,6.5,21,lean/220,0,7); ctx.fill();
  }
 }
 ctx.restore();
}
