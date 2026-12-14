import { screenPoly } from './polygon-painter-depth.js';
// The boat bow fills the lower foreground: planked deck in perspective, a lit
// gunwale rail and a woven creel, so the camera reads as the angler's eyes.
export function drawBoatBow(ctx, time){
  const bob = Math.sin(time * 0.9) * 3;
  const roll = Math.sin(time * 0.65) * 2;
  // Hull sides falling away from the deck.
  screenPoly(ctx, [[-40, 640], [250, 512 + bob], [420, 640]], '#4e2c1e');
  screenPoly(ctx, [[420, 640], [560, 492 + bob + roll], [690, 640]], '#5d3524');
  // Deck planks converging to the bow point.
  const bow = [548, 490 + bob + roll];
  const plankTones = ['#8a4f2e', '#935834', '#7e482a', '#9a6038', '#774226', '#8d5430'];
  for (let i = 0; i < 6; i++){
    const x0 = -40 + i * 122;
    const x1 = x0 + 122;
    screenPoly(ctx, [[x0, 640], [x1, 640], bow], plankTones[i]);
  }
  // Plank seams and cross battens.
  ctx.save();
  ctx.strokeStyle = 'rgba(52,28,16,0.6)';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 6; i++){
    ctx.beginPath();
    ctx.moveTo(-40 + i * 122, 640);
    ctx.lineTo(bow[0], bow[1]);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(70,38,20,0.5)';
  for (const t of [0.3, 0.55, 0.8]){
    const y = 640 + (bow[1] - 640) * t;
    const left = -40 + (bow[0] + 40) * t;
    const right = 692 + (bow[0] - 692) * t;
    ctx.lineWidth = 2 + t * 2;
    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(right, y);
    ctx.stroke();
  }
  // Warm light pooling on the deck from the low sun.
  const pool = ctx.createRadialGradient(430, 560 + bob, 20, 430, 560 + bob, 330);
  pool.addColorStop(0, 'rgba(255,205,140,0.22)');
  pool.addColorStop(1, 'rgba(255,205,140,0)');
  ctx.fillStyle = pool;
  ctx.beginPath();
  ctx.moveTo(-40, 640);
  ctx.lineTo(bow[0], bow[1]);
  ctx.lineTo(692, 640);
  ctx.closePath();
  ctx.fill();
  // Gunwale rails with a lit top edge.
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#3f2417';
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.moveTo(238, 520 + bob);
  ctx.lineTo(bow[0], bow[1]);
  ctx.lineTo(678, 640);
  ctx.stroke();
  ctx.strokeStyle = '#e8d9b8';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(238, 516 + bob);
  ctx.lineTo(bow[0], bow[1] - 4);
  ctx.lineTo(672, 636);
  ctx.stroke();
  // Bench seat across the deck.
  screenPoly(ctx, [[300, 578 + bob], [596, 556 + bob + roll], [622, 592 + bob], [326, 616 + bob]], '#7c452c');
  screenPoly(ctx, [[300, 578 + bob], [596, 556 + bob + roll], [604, 568 + bob], [310, 590 + bob]], '#b57a48');
  ctx.restore();
  drawCreel(ctx, 104, 540 + bob);
}
function drawCreel(ctx, x, y){
  ctx.save();
  ctx.fillStyle = 'rgba(30,18,10,0.35)';
  ctx.beginPath();
  ctx.ellipse(x + 60, y + 82, 66, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  const grad = ctx.createLinearGradient(x, y, x + 118, y);
  grad.addColorStop(0, '#8a5c2c');
  grad.addColorStop(0.45, '#c08b47');
  grad.addColorStop(1, '#7c5226');
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.roundRect(x, y, 118, 78, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(90,58,24,0.75)';
  ctx.lineWidth = 3;
  for (let i = 1; i < 4; i++){
    ctx.beginPath(); ctx.moveTo(x, y + i * 20); ctx.lineTo(x + 118, y + i * 20); ctx.stroke();
  }
  for (let i = 1; i < 5; i++){
    ctx.beginPath(); ctx.moveTo(x + i * 24, y); ctx.lineTo(x + i * 24, y + 78); ctx.stroke();
  }
  ctx.fillStyle = '#5d3d1e';
  ctx.beginPath(); ctx.roundRect(x + 6, y - 14, 106, 22, 10); ctx.fill();
  ctx.fillStyle = '#8a5c2c';
  ctx.beginPath(); ctx.roundRect(x + 6, y - 14, 106, 9, 5); ctx.fill();
  ctx.restore();
}
