// Bent rod, brass reel and a living line from the angler's hands to the fish.
// Foreground scale sells first person: cork grip low, guides shrinking to the tip.
export function drawRodAndLine(ctx, target, tension, time){
  const grip = { x:138, y:648 };
  const bend = 34 + tension * 1.05;
  const tip = { x:442 - bend * 0.34, y:146 + bend * 0.3 };
  const mid = { x:282 - bend * 0.18, y:356 + bend * 0.16 };
  const curve = t => {
    const a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
    return { x:a * grip.x + b * mid.x + c * tip.x, y:a * grip.y + b * mid.y + c * tip.y };
  };
  ctx.save();
  ctx.lineCap = 'round';
  // Rod blank in tapering segments, dark with a warm lit edge.
  for (let i = 0; i < 14; i++){
    const p = curve(i / 14);
    const q = curve((i + 1) / 14);
    ctx.strokeStyle = '#241a12';
    ctx.lineWidth = 15 - i * 0.85;
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,205,150,0.5)';
    ctx.lineWidth = Math.max(1.2, 4.5 - i * 0.28);
    ctx.beginPath(); ctx.moveTo(p.x - 3, p.y); ctx.lineTo(q.x - 2, q.y); ctx.stroke();
  }
  // Line guides shrinking toward the tip.
  for (const t of [0.34, 0.52, 0.68, 0.82, 0.93]){
    const p = curve(t);
    const r = 11 - t * 6.5;
    ctx.strokeStyle = '#c9a86a';
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(p.x + r * 0.7, p.y + r * 0.55, r, 0, Math.PI * 2); ctx.stroke();
  }
  // Cork grip over the blank base.
  const gripTop = curve(0.17);
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 21;
  ctx.beginPath(); ctx.moveTo(grip.x - 6, grip.y); ctx.lineTo(gripTop.x, gripTop.y); ctx.stroke();
  ctx.strokeStyle = 'rgba(110,76,40,0.65)';
  ctx.lineWidth = 3;
  for (let i = 1; i < 5; i++){
    const p = curve(i * 0.035);
    ctx.beginPath();
    ctx.moveTo(p.x - 9, p.y + 4);
    ctx.lineTo(p.x + 9, p.y - 4);
    ctx.stroke();
  }
  drawReel(ctx, grip.x + 74, grip.y - 116, time);
  // The line: taut under tension, sagging when the fish rests.
  const sag = Math.max(3, 44 - tension * 0.42);
  ctx.strokeStyle = 'rgba(70,90,100,0.45)';
  ctx.lineWidth = 3.6;
  ctx.beginPath();
  ctx.moveTo(tip.x, tip.y);
  ctx.quadraticCurveTo((tip.x + target.x) / 2, (tip.y + target.y) / 2 + sag, target.x, target.y);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(252,253,252,0.95)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(tip.x, tip.y);
  ctx.quadraticCurveTo((tip.x + target.x) / 2, (tip.y + target.y) / 2 + sag, target.x, target.y);
  ctx.stroke();
  ctx.restore();
  return tip;
}
function drawReel(ctx, x, y, time){
  ctx.save();
  ctx.fillStyle = 'rgba(24,16,10,0.35)';
  ctx.beginPath(); ctx.ellipse(x + 6, y + 40, 42, 10, 0, 0, Math.PI * 2); ctx.fill();
  // Spool body with wound line and a brass rim catching the sun.
  ctx.fillStyle = '#26303c';
  ctx.beginPath(); ctx.arc(x, y, 37, 0, Math.PI * 2); ctx.fill();
  const spool = ctx.createRadialGradient(x - 10, y - 12, 4, x, y, 34);
  spool.addColorStop(0, '#e8cf96');
  spool.addColorStop(0.55, '#c9a86a');
  spool.addColorStop(1, '#8a6c3c');
  ctx.fillStyle = spool;
  ctx.beginPath(); ctx.arc(x, y, 28, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(90,66,32,0.6)';
  ctx.lineWidth = 2;
  for (const r of [22, 17, 12]){
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = '#26303c';
  ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f4e2b0';
  ctx.beginPath(); ctx.arc(x - 3, y - 3, 3, 0, Math.PI * 2); ctx.fill();
  // Crank arm and wooden knob, turning with the fight.
  const a = time * 2.2;
  ctx.strokeStyle = '#26303c';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(a) * 46, y + Math.sin(a) * 46);
  ctx.stroke();
  const knob = { x:x + Math.cos(a) * 52, y:y + Math.sin(a) * 52 };
  const knobGrad = ctx.createRadialGradient(knob.x - 3, knob.y - 3, 2, knob.x, knob.y, 12);
  knobGrad.addColorStop(0, '#c47a48');
  knobGrad.addColorStop(1, '#7c4526');
  ctx.fillStyle = knobGrad;
  ctx.beginPath(); ctx.arc(knob.x, knob.y, 11, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
