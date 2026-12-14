import { ruleById } from '../systems/all-systems-registry.js';
// Bent rod, brass reel, gloved hand and a living line to the fish.
export function drawRodAndLine(ctx, target, tension, time){
  const grip = { x:138, y:648 };
  const bend = 30 + tension * ruleById('feel-bend').bend;
  const tip = { x:442 - bend * 0.34, y:146 + bend * 0.3 };
  const mid = { x:282 - bend * 0.18, y:356 + bend * 0.16 };
  const curve = t => {
    const a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
    return { x:a * grip.x + b * mid.x + c * tip.x, y:a * grip.y + b * mid.y + c * tip.y };
  };
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 14; i++){ // tapering blank, warm lit edge
    const p = curve(i / 14), q = curve((i + 1) / 14);
    ctx.strokeStyle = '#241a12'; ctx.lineWidth = 15 - i * 0.85;
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,205,150,0.5)';
    ctx.lineWidth = Math.max(1.2, 4.5 - i * 0.28);
    ctx.beginPath(); ctx.moveTo(p.x - 3, p.y); ctx.lineTo(q.x - 2, q.y); ctx.stroke();
  }
  for (const t of [0.34, 0.52, 0.68, 0.82, 0.93]){ // guides shrink to tip
    const p = curve(t), r = 11 - t * 6.5;
    ctx.strokeStyle = '#c9a86a'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(p.x + r * 0.7, p.y + r * 0.55, r, 0, 7); ctx.stroke();
  }
  const gripTop = curve(0.17);
  ctx.strokeStyle = '#c9a86a'; ctx.lineWidth = 21; // cork grip
  ctx.beginPath(); ctx.moveTo(grip.x - 6, grip.y);
  ctx.lineTo(gripTop.x, gripTop.y); ctx.stroke();
  ctx.strokeStyle = 'rgba(110,76,40,0.65)'; ctx.lineWidth = 3;
  for (let i = 1; i < 5; i++){
    const p = curve(i * 0.035);
    ctx.beginPath(); ctx.moveTo(p.x - 9, p.y + 4);
    ctx.lineTo(p.x + 9, p.y - 4); ctx.stroke();
  }
  drawReel(ctx, grip.x + 74, grip.y - 116, time);
  drawGlovedHand(ctx, curve(0.1), curve(0.2));
  const sag = Math.max(3, 44 - tension * 0.42); // taut line, sag at rest
  for (const [c, w] of [['rgba(70,90,100,0.45)',3.6],['rgba(252,253,252,0.95)',2.2]]){
    ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath();
    ctx.moveTo(tip.x, tip.y);
    ctx.quadraticCurveTo((tip.x + target.x) / 2, (tip.y + target.y) / 2 + sag,
      target.x, target.y);
    ctx.stroke();
  }
  ctx.restore();
  return tip;
}
function drawReel(ctx, x, y, time){
  ctx.save();
  ctx.fillStyle = 'rgba(24,16,10,0.35)'; ctx.beginPath();
  ctx.ellipse(x + 6, y + 40, 42, 10, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#26303c'; ctx.beginPath();
  ctx.arc(x, y, 37, 0, 7); ctx.fill();
  const spool = ctx.createRadialGradient(x - 10, y - 12, 4, x, y, 34);
  spool.addColorStop(0, '#e8cf96'); spool.addColorStop(0.55, '#c9a86a');
  spool.addColorStop(1, '#8a6c3c');
  ctx.fillStyle = spool; ctx.beginPath(); ctx.arc(x, y, 28, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(90,66,32,0.6)'; ctx.lineWidth = 2;
  for (const r of [22, 17, 12]){
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  }
  ctx.fillStyle = '#26303c'; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill();
  ctx.fillStyle = '#f4e2b0'; ctx.beginPath(); ctx.arc(x - 3, y - 3, 3, 0, 7); ctx.fill();
  const a = time * ruleById('feel-crank').speed; // crank + wooden knob
  ctx.strokeStyle = '#26303c'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(a) * 46, y + Math.sin(a) * 46); ctx.stroke();
  const kx = x + Math.cos(a) * 52, ky = y + Math.sin(a) * 52;
  const knob = ctx.createRadialGradient(kx - 3, ky - 3, 2, kx, ky, 12);
  knob.addColorStop(0, '#c47a48'); knob.addColorStop(1, '#7c4526');
  ctx.fillStyle = knob; ctx.beginPath(); ctx.arc(kx, ky, 11, 0, 7); ctx.fill();
  ctx.restore();
}
function drawGlovedHand(ctx, low, high){
  const dx = high.x - low.x, dy = high.y - low.y;
  const len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
  const px = -uy, py = ux;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = '#33415c'; ctx.lineWidth = 34; // sleeve cuff
  ctx.beginPath(); ctx.moveTo(low.x - ux * 34, low.y - uy * 34 + 16);
  ctx.lineTo(low.x, low.y + 8); ctx.stroke();
  ctx.fillStyle = '#7a4a34'; ctx.beginPath(); // palm behind grip
  ctx.ellipse(low.x + px * 10, low.y + py * 10, 30, 38,
    Math.atan2(uy, ux) + Math.PI / 2, 0, 7);
  ctx.fill();
  for (let i = 0; i < 4; i++){ // finger bands over the cork
    const t = 0.12 + i * 0.22, cx = low.x + dx * t, cy = low.y + dy * t;
    ctx.strokeStyle = i % 2 ? '#8a563c' : '#96603f'; ctx.lineWidth = 15;
    ctx.beginPath(); ctx.moveTo(cx - px * 17, cy - py * 17);
    ctx.quadraticCurveTo(cx + px * 4, cy + py * 4 - 6, cx + px * 18, cy + py * 18);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,214,160,0.5)'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - px * 15, cy - py * 15 - 5);
    ctx.quadraticCurveTo(cx, cy - 10, cx + px * 16, cy + py * 16 - 5); ctx.stroke();
  }
  ctx.strokeStyle = '#8a563c'; ctx.lineWidth = 16; // thumb
  ctx.beginPath(); ctx.moveTo(low.x + px * 22, low.y + py * 22 + 12);
  ctx.quadraticCurveTo(high.x + px * 24, high.y + py * 24,
    high.x + px * 8, high.y + py * 8 - 8);
  ctx.stroke(); ctx.restore();
}
