import { screenPoly } from './polygon-painter-depth.js';
import { ruleById } from '../systems/all-systems-registry.js';
export function drawBoatBow(ctx, time){
 const bobRule=ruleById('feel-bob');
 const bob=Math.sin(time*0.9)*bobRule.amp;
 const roll=Math.sin(time*0.65)*bobRule.roll, bow=[548,488+bob+roll];
 screenPoly(ctx,[[-40,640],[238,516+bob],[300,640]],'#3d2317');
 screenPoly(ctx,[[692,640],bow,[760,640]],'#452818');
 const tones=['#8a4f2e','#935834','#7e482a','#9a6038','#774226','#8d5430'];
 for(let i=0;i<6;i++)
  screenPoly(ctx,[[-40+i*122,640],[82+i*122,640],bow],tones[i]);
 ctx.save(); ctx.lineCap='round';
 ctx.strokeStyle='#2e180ea6'; ctx.lineWidth=3;
 for(let i=0;i<=6;i++){
  ctx.beginPath(); ctx.moveTo(-40+i*122,640); ctx.lineTo(bow[0],bow[1]); ctx.stroke();
 }
 for(const t of [0.3,0.55,0.8]){
  ctx.strokeStyle='#46261480'; ctx.lineWidth=2+t*2;
  ctx.beginPath(); ctx.moveTo(-40+(bow[0]+40)*t,640+(bow[1]-640)*t);
  ctx.lineTo(692+(bow[0]-692)*t,640+(bow[1]-640)*t); ctx.stroke();
 }
 const pool=ctx.createRadialGradient(430,556+bob,20,430,556+bob,340);
 pool.addColorStop(0,`rgba(255,205,140,${bobRule.sheen})`);
 pool.addColorStop(1,'#ffcd8c00');
 ctx.fillStyle=pool; ctx.beginPath();
 ctx.moveTo(-40,640); ctx.lineTo(bow[0],bow[1]); ctx.lineTo(692,640);
 ctx.closePath(); ctx.fill();
 ctx.strokeStyle='#1e120c57'; ctx.lineWidth=13;
 ctx.beginPath(); ctx.moveTo(120,640);
 ctx.quadraticCurveTo(300,560+bob,470,512+bob); ctx.stroke();
 ctx.lineJoin='round';
 for(const [c,w,dy] of [['#38200f',16,0],['#6e4426',9,-3],['#e8d9b8',4,-7]]){
  ctx.strokeStyle=c; ctx.lineWidth=w; ctx.beginPath();
  ctx.moveTo(232,522+bob+dy); ctx.lineTo(bow[0],bow[1]+dy);
  ctx.lineTo(684+dy,640+dy); ctx.stroke();
 }
 screenPoly(ctx,[[296,580+bob],[600,558+bob+roll],[626,594+bob],[322,618+bob]],'#774126');
 screenPoly(ctx,[[296,580+bob],[600,558+bob+roll],[608,570+bob],[306,592+bob]],'#bc814e');
 ctx.restore(); drawCreel(ctx,100,538+bob);
}
function drawCreel(ctx, x, y){
 ctx.save();
 ctx.fillStyle='#1e120a61'; ctx.beginPath();
 ctx.ellipse(x+60,y+84,68,12,0,0,7); ctx.fill();
 const grad=ctx.createLinearGradient(x,y,x+118,y);
 grad.addColorStop(0,'#7c5226'); grad.addColorStop(0.45,'#c08b47');
 grad.addColorStop(0.8,'#9a6c34'); grad.addColorStop(1,'#6e4822');
 ctx.fillStyle=grad; ctx.beginPath(); ctx.roundRect(x,y,118,78,12); ctx.fill();
 ctx.strokeStyle='#5a3a18bf'; ctx.lineWidth=3;
 for(let i=1;i<4;i++){
  ctx.beginPath(); ctx.moveTo(x,y+i*20); ctx.lineTo(x+118,y+i*20); ctx.stroke();
 }
 for(let i=1;i<5;i++){
  ctx.beginPath(); ctx.moveTo(x+i*24,y); ctx.lineTo(x+i*24,y+78); ctx.stroke();
 }
 ctx.fillStyle='#5d3d1e'; ctx.beginPath();
 ctx.roundRect(x+6,y-14,106,22,10); ctx.fill();
 ctx.fillStyle='#a87c42'; ctx.beginPath();
 ctx.roundRect(x+6,y-14,106,9,5); ctx.fill();
 ctx.restore();
}
