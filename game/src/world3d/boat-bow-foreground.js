import { screenPoly } from './polygon-painter-depth.js';
import { ruleById } from '../systems/all-systems-registry.js';
// Boat bow foreground: planked deck in perspective, nails, wet sheen,
// lit gunwale and woven creel. Bob amplitude is the feel system rule.
export function drawBoatBow(ctx, time){
  const bob = Math.sin(time * 0.9) * ruleById('feel-bob').amp;
  const roll = Math.sin(time * 0.65) * 2, bow = [548, 490 + bob + roll];
  screenPoly(ctx, [[-40,640],[250,512 + bob],[420,640]], '#4e2c1e');
  screenPoly(ctx, [[420,640],[560,492 + bob + roll],[690,640]], '#5d3524');
  const tones = ['#8a4f2e','#935834','#7e482a','#9a6038','#774226','#8d5430'];
  for (let i = 0; i < 6; i++)
    screenPoly(ctx, [[-40 + i * 122,640],[82 + i * 122,640],bow], tones[i]);
  ctx.save();
  ctx.strokeStyle = 'rgba(52,28,16,0.6)'; ctx.lineWidth = 3;
  for (let i = 0; i <= 6; i++){
    ctx.beginPath(); ctx.moveTo(-40 + i * 122, 640);
    ctx.lineTo(bow[0], bow[1]); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(70,38,20,0.5)';
  for (const t of [0.3, 0.55, 0.8]){
    ctx.lineWidth = 2 + t * 2; ctx.beginPath();
    ctx.moveTo(-40 + (bow[0] + 40) * t, 640 + (bow[1] - 640) * t);
    ctx.lineTo(692 + (bow[0] - 692) * t, 640 + (bow[1] - 640) * t); ctx.stroke();
  }
  const pool = ctx.createRadialGradient(430, 560 + bob, 20, 430, 560 + bob, 330);
  pool.addColorStop(0, 'rgba(255,205,140,0.22)');
  pool.addColorStop(1, 'rgba(255,205,140,0)');
  ctx.fillStyle = pool; ctx.beginPath();
  ctx.moveTo(-40, 640); ctx.lineTo(bow[0], bow[1]); ctx.lineTo(692, 640);
  ctx.closePath(); ctx.fill();
  ctx.lineJoin = 'round';
  for (const [c, w, dy] of [['#3f2417',15,0],['#e8d9b8',6,-4]]){
    ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath();
    ctx.moveTo(238, 520 + bob + dy); ctx.lineTo(bow[0], bow[1] + dy);
    ctx.lineTo(678 + dy, 640 + dy); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(30,20,14,0.8)'; // nails along seams
  for (let i = 0; i <= 6; i++) for (const t of [0.22, 0.5, 0.78]){
    ctx.beginPath();
    ctx.arc((-40 + i * 122) + (bow[0] + 40 - i * 122) * t,
      640 + (bow[1] - 640) * t, 2.6 - t, 0, 7);
    ctx.fill();
  }
  const sheen = ctx.createLinearGradient(300, 640, bow[0], bow[1]);
  sheen.addColorStop(0, 'rgba(255,214,160,0)');
  sheen.addColorStop(0.7, 'rgba(255,214,160,0.2)');
  sheen.addColorStop(1, 'rgba(255,230,190,0.34)');
  ctx.fillStyle = sheen; ctx.beginPath();
  ctx.moveTo(330, 640); ctx.lineTo(bow[0] - 26, bow[1] + 8);
  ctx.lineTo(bow[0] + 30, bow[1] + 10); ctx.lineTo(520, 640);
  ctx.closePath(); ctx.fill();
  screenPoly(ctx, [[300,578 + bob],[596,556 + bob + roll],[622,592 + bob],
    [326,616 + bob]], '#7c452c');
  screenPoly(ctx, [[300,578 + bob],[596,556 + bob + roll],[604,568 + bob],
    [310,590 + bob]], '#b57a48');
  ctx.restore();
  drawCreel(ctx, 104, 540 + bob);
}
function drawCreel(ctx, x, y){
  ctx.save();
  ctx.fillStyle = 'rgba(30,18,10,0.35)'; ctx.beginPath();
  ctx.ellipse(x + 60, y + 82, 66, 12, 0, 0, 7); ctx.fill();
  const grad = ctx.createLinearGradient(x, y, x + 118, y);
  grad.addColorStop(0, '#8a5c2c'); grad.addColorStop(0.45, '#c08b47');
  grad.addColorStop(1, '#7c5226');
  ctx.fillStyle = grad; ctx.beginPath();
  ctx.roundRect(x, y, 118, 78, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(90,58,24,0.75)'; ctx.lineWidth = 3;
  for (let i = 1; i < 4; i++){
    ctx.beginPath(); ctx.moveTo(x, y + i * 20);
    ctx.lineTo(x + 118, y + i * 20); ctx.stroke();
  }
  for (let i = 1; i < 5; i++){
    ctx.beginPath(); ctx.moveTo(x + i * 24, y);
    ctx.lineTo(x + i * 24, y + 78); ctx.stroke();
  }
  ctx.fillStyle = '#5d3d1e'; ctx.beginPath();
  ctx.roundRect(x + 6, y - 14, 106, 22, 10); ctx.fill();
  ctx.fillStyle = '#8a5c2c'; ctx.beginPath();
  ctx.roundRect(x + 6, y - 14, 106, 9, 5); ctx.fill();
  ctx.restore();
}
