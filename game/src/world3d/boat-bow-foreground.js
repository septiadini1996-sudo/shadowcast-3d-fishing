import { screenPoly } from './polygon-painter-depth.js';
// The boat bow fills the lower foreground so the camera reads as the angler's eyes.
export function drawBoatBow(ctx, time){
  const bob = Math.sin(time * 0.9) * 3;
  screenPoly(ctx, [[-30,640],[285,505 + bob],[545,488 + bob],[665,640]], '#6e3b2a');
  screenPoly(ctx, [[-30,640],[285,505 + bob],[545,488 + bob],[455,640]], '#8a4a30');
  screenPoly(ctx, [[285,505 + bob],[545,488 + bob],[590,548 + bob],[320,570 + bob]], '#a85f38');
  screenPoly(ctx, [[320,570 + bob],[590,548 + bob],[625,605 + bob],[350,628 + bob]], '#7c452c');
  ctx.save();
  ctx.strokeStyle = '#e8d9b8'; ctx.lineWidth = 7; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(282,509 + bob); ctx.lineTo(547,492 + bob); ctx.lineTo(665,640); ctx.stroke();
  ctx.strokeStyle = 'rgba(60,32,20,0.55)'; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++){
    ctx.beginPath();
    ctx.moveTo(120 + i * 90, 640);
    ctx.lineTo(330 + i * 62, 500 + bob + i * 4);
    ctx.stroke();
  }
  ctx.restore();
  drawCreel(ctx, 120, 548 + bob);
}
function drawCreel(ctx, x, y){
  ctx.save();
  ctx.fillStyle = '#b07a3f';
  ctx.beginPath(); ctx.roundRect(x, y, 118, 74, 12); ctx.fill();
  ctx.strokeStyle = '#7c5226'; ctx.lineWidth = 3;
  for (let i = 1; i < 4; i++){ ctx.beginPath(); ctx.moveTo(x, y + i * 19); ctx.lineTo(x + 118, y + i * 19); ctx.stroke(); }
  for (let i = 1; i < 5; i++){ ctx.beginPath(); ctx.moveTo(x + i * 24, y); ctx.lineTo(x + i * 24, y + 74); ctx.stroke(); }
  ctx.fillStyle = '#5d3d1e';
  ctx.beginPath(); ctx.roundRect(x + 8, y - 12, 102, 20, 9); ctx.fill();
  ctx.restore();
}
