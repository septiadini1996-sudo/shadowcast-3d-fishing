import { poly, line3d } from './polygon-painter-depth.js';
import { drawRipple } from './water-plane-perspective.js';
import { ruleById } from '../systems/all-systems-registry.js';
export function lureAndTipPoints(tip, weather){
 const castZ=6.5+tip.cast*0.2, tipZ=castZ+tip.shadow*0.55;
 const bend=ruleById('world-ribbon').bend+(weather?.lean||0)*0.22;
 return {lure:{x:-0.4,y:0.12,z:castZ},tip:{x:-0.4+tip.shadow*bend,y:0,z:tipZ}};
}
export function drawShadowStrike(ctx, cam, tip, time, ring, weather){
 const {lure,tip:tipPoint}=lureAndTipPoints(tip,weather);
 const ribbon=ruleById('world-ribbon'), alpha=ribbon.alpha;
 for(const [w0,w1,a] of [[0.46,1.6,alpha*0.32],[0.34,1.2,alpha*0.55],
   [0.22,0.82,alpha*0.8],[0.13,0.52,alpha]])
  poly(ctx,cam,[[lure.x-w0,0.03,lure.z],[lure.x+w0,0.03,lure.z],
   [tipPoint.x+w1,0.03,tipPoint.z],[tipPoint.x-w1,0.03,tipPoint.z]],
   `rgba(10,18,38,${a})`);
 line3d(ctx,cam,[lure.x+0.34,0.045,lure.z],[tipPoint.x+1.16,0.045,tipPoint.z],
  `rgba(255,216,150,${ribbon.edge})`,2.4);
 line3d(ctx,cam,[lure.x-0.34,0.045,lure.z],[tipPoint.x-1.16,0.045,tipPoint.z],
  `rgba(180,220,230,${ribbon.edge*0.55})`,1.8);
 for(let i=1;i<=3;i++){
  const pulse=0.55+i*0.5+Math.sin(time*2.4-i)*0.08;
  drawRipple(ctx,cam,tipPoint.x,tipPoint.z,pulse,ring===i?0.95:0.42);
 }
 return {lure,tipPoint};
}
export function drawLure(ctx, cam, lurePoint, lure, time=0){
 const p={x:512+(lurePoint.x-cam.x)*cam.focal/lurePoint.z,
  y:cam.horizon+14-(lurePoint.y-cam.y)*cam.focal/lurePoint.z};
 const s=190/lurePoint.z, profile=lure?.profile||[1,0.5,0.5,0.16];
 const action=lure?.action||'swim', sink=lure?.sink??0.3;
 const bob=action==='hop'?Math.abs(Math.sin(time*4))*s*0.22
  :action==='flutter'?Math.sin(time*7)*s*0.1:Math.sin(time*3)*s*0.05;
 p.y+=sink*s*0.18-bob;
 ctx.save();
 ctx.fillStyle='#0e1e2a6b'; ctx.beginPath();
 ctx.ellipse(p.x+s*0.25,p.y+s*0.42,s*1.05*profile[0],s*0.26,0,0,Math.PI*2); ctx.fill();
 ctx.strokeStyle='#f0faf88c'; ctx.lineWidth=2; ctx.beginPath();
 const wake=action==='dart'?2.2:action==='hop'?1.25:1.7;
 ctx.moveTo(p.x-s*0.4,p.y+s*0.3); ctx.lineTo(p.x-s*wake,p.y+s*0.85);
 ctx.moveTo(p.x+s*0.5,p.y+s*0.3); ctx.lineTo(p.x+s*(wake+0.1),p.y+s*0.8);
 ctx.stroke();
 ctx.translate(p.x,p.y);
 ctx.rotate(action==='dart'?-0.68:action==='hop'?-0.22:-0.5);
 const flash=lure?.flash??16, L=s*profile[0], D=s*profile[1];
 const grad=ctx.createLinearGradient(0,-D,0,D);
 grad.addColorStop(0,`hsl(${flash} 84% 68%)`);
 grad.addColorStop(0.5,`hsl(${flash} 78% 54%)`);
 grad.addColorStop(1,`hsl(${flash} 72% 34%)`);
 ctx.fillStyle=grad; ctx.beginPath();
 ctx.moveTo(-L,0); ctx.quadraticCurveTo(-L*0.1,-D,L,0);
 ctx.quadraticCurveTo(-L*0.1,D,-L,0); ctx.closePath(); ctx.fill();
 ctx.fillStyle=`hsla(${(flash+28)%360} 76% 42% / 0.9)`; ctx.beginPath();
 ctx.moveTo(-L*0.92,0); ctx.lineTo(-L*(1+profile[2]*0.55),-D*0.72);
 ctx.lineTo(-L*(0.82+profile[2]*0.3),0); ctx.lineTo(-L*(1+profile[2]*0.45),D*0.62);
 ctx.closePath(); ctx.fill();
 ctx.strokeStyle='#fff4d6cc'; ctx.lineWidth=2; ctx.beginPath();
 ctx.moveTo(-L*0.8,-D*0.28);
 ctx.quadraticCurveTo(0,-D*0.82,L*0.8,-D*0.2); ctx.stroke();
 if(lure?.shape==='frog'){
  ctx.fillStyle=`hsl(${flash} 60% 42%)`;
  for(const [ex,ey,r] of [[-0.2,-0.72,0.3],[0.42,-0.68,0.26]]){
   ctx.beginPath(); ctx.arc(L*ex,D*ey,s*r,0,Math.PI*2); ctx.fill(); }
  ctx.strokeStyle=`hsl(${flash} 55% 30%)`; ctx.lineWidth=3;
  for(const side of [-1,1]){ ctx.beginPath(); ctx.moveTo(-L*0.55,D*0.55*side);
   ctx.quadraticCurveTo(-L*1.05,D*0.9*side,-L*1.28,D*0.55*side); ctx.stroke(); }
 }
 if(lure?.shape==='moth'){
  const flap=Math.sin(time*9)*0.18;
  ctx.fillStyle='#f6ecd7bf';
  ctx.beginPath(); ctx.ellipse(-L*0.1,-D*(1+flap),L*0.62,D*0.48,-0.5,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(L*0.1,D*(1-flap),L*0.55,D*0.4,0.5,0,Math.PI*2); ctx.fill();
 }
 ctx.fillStyle='#ffd166'; ctx.beginPath();
 ctx.arc(L*0.34,-D*0.16,s*profile[3],0,Math.PI*2); ctx.fill();
 ctx.fillStyle='#26303c'; ctx.beginPath();
 ctx.arc(L*0.38,-D*0.16,s*profile[3]*0.48,0,Math.PI*2); ctx.fill();
 ctx.strokeStyle='#26303c'; ctx.lineWidth=2; ctx.beginPath();
 ctx.moveTo(L,0); ctx.quadraticCurveTo(L*1.5,D*1.35,L*1.1,D*2.2); ctx.stroke();
 ctx.restore(); return p;
}
