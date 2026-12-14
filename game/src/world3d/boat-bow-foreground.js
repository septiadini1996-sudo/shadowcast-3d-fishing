import { screenPoly } from './polygon-painter-depth.js';
import { ruleById } from '../systems/all-systems-registry.js';
// Boat bow: grained deck, hull walls, wet sheen, rod shadow, creel.
export function drawBoatBow(ctx, time){
 const bob=Math.sin(time*0.9)*ruleById('feel-bob').amp;
 const roll=Math.sin(time*0.65)*2, bow=[548,488+bob+roll];
 screenPoly(ctx,[[-40,640],[238,516+bob],[300,640]],'#3d2317');
 screenPoly(ctx,[[692,640],bow,[760,640]],'#452818');
 const tones=['#8a4f2e','#935834','#7e482a','#9a6038','#774226','#8d5430'];
 for(let i=0;i<6;i++)
  screenPoly(ctx,[[-40+i*122,640],[82+i*122,640],bow],tones[i]);
 ctx.save(); ctx.lineCap='round';
 for(let i=0;i<6;i++) for(let g=0;g<3;g++){ // grain
  const x0=-18+i*122+g*34;
  ctx.strokeStyle=`rgba(58,32,18,${0.28+g*0.08})`; ctx.lineWidth=1.6;
  ctx.beginPath(); ctx.moveTo(x0,640);
  ctx.quadraticCurveTo(x0+(bow[0]-x0)*0.45+Math.sin(i*3+g)*7,
   640+(bow[1]-640)*0.45,bow[0],bow[1]+4); ctx.stroke();
 }
 ctx.strokeStyle='#2e180ea6'; ctx.lineWidth=3;
 for(let i=0;i<=6;i++){
  ctx.beginPath(); ctx.moveTo(-40+i*122,640); ctx.lineTo(bow[0],bow[1]); ctx.stroke();
 }
 for(const t of [0.3,0.55,0.8]){
  ctx.strokeStyle='#46261480'; ctx.lineWidth=2+t*2;
  ctx.beginPath(); ctx.moveTo(-40+(bow[0]+40)*t,640+(bow[1]-640)*t);
  ctx.lineTo(692+(bow[0]-692)*t,640+(bow[1]-640)*t); ctx.stroke();
 }
 for(const [kx,ky,kr] of [[210,596,7],[392,566,6],[520,600,8],[300,620,6]]){
  ctx.strokeStyle='#341c108c'; ctx.lineWidth=2;
  for(const r of [kr,kr*0.55]){
   ctx.beginPath(); ctx.ellipse(kx,ky+bob,r*1.5,r,0.3,0,7); ctx.stroke();
  }
 }
 ctx.fillStyle='#1c120cd9'; // nails
 for(let i=0;i<=6;i++) for(const t of [0.22,0.5,0.78]){
  ctx.beginPath();
  ctx.arc((-40+i*122)+(bow[0]+40-i*122)*t,640+(bow[1]-640)*t,2.6-t,0,7);
  ctx.fill();
 }
 const pool=ctx.createRadialGradient(430,556+bob,20,430,556+bob,340);
 pool.addColorStop(0,'#ffcd8c3d'); pool.addColorStop(1,'#ffcd8c00');
 ctx.fillStyle=pool; ctx.beginPath();
 ctx.moveTo(-40,640); ctx.lineTo(bow[0],bow[1]); ctx.lineTo(692,640);
 ctx.closePath(); ctx.fill();
 ctx.strokeStyle='#ffe2b447'; // wet sheen streaks
 for(let i=0;i<7;i++){
  ctx.lineWidth=2+i*0.5; ctx.beginPath();
  ctx.moveTo(300+i*34,640); ctx.lineTo(bow[0]-30+i*9,bow[1]+12); ctx.stroke();
 }
 ctx.strokeStyle='#1e120c57'; ctx.lineWidth=13; // rod shadow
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
 ctx.strokeStyle='#341c1080'; ctx.lineWidth=2;
 for(let i=1;i<4;i++){
  ctx.beginPath(); ctx.moveTo(296+i*76,580+bob-i*5);
  ctx.lineTo(322+i*76,618+bob-i*6); ctx.stroke();
 }
 for(const r of [30,22,14]){ // rope coil
  ctx.strokeStyle=r===22?'#a8834f':'#8a6c3c'; ctx.lineWidth=6;
  ctx.beginPath(); ctx.ellipse(452,606+bob,r*1.35,r*0.62,0.12,0,7); ctx.stroke();
 }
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
 ctx.strokeStyle='#ffe0af80'; ctx.lineWidth=2.4;
 ctx.beginPath(); ctx.moveTo(x+112,y+6); ctx.lineTo(x+112,y+72); ctx.stroke();
 ctx.fillStyle='#5d3d1e'; ctx.beginPath();
 ctx.roundRect(x+6,y-14,106,22,10); ctx.fill();
 ctx.fillStyle='#a87c42'; ctx.beginPath();
 ctx.roundRect(x+6,y-14,106,9,5); ctx.fill();
 ctx.restore();
}
