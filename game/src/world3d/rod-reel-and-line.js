// Bent rod, brass reel and a living line from the angler's hands to the fish.
export function drawRodAndLine(ctx, target, tension, time){
  const grip = { x:150, y:640 };
  const bend = 40 + tension * 1.15;
  const tip = { x:430 - bend * 0.35, y:150 + bend * 0.32 };
  const mid = { x:285 - bend * 0.2, y:360 + bend * 0.18 };
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = '#2c2119'; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(grip.x, grip.y);
  ctx.quadraticCurveTo(mid.x, mid.y, tip.x, tip.y); ctx.stroke();
  ctx.strokeStyle = '#57402c'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(grip.x + 4, grip.y);
  ctx.quadraticCurveTo(mid.x + 3, mid.y, tip.x, tip.y); ctx.stroke();
  ctx.strokeStyle = '#c9a86a'; ctx.lineWidth = 17;
  ctx.beginPath(); ctx.moveTo(grip.x - 8, grip.y); ctx.lineTo(grip.x + 34, grip.y - 92); ctx.stroke();
  drawReel(ctx, grip.x + 62, grip.y - 108, time);
  ctx.strokeStyle = 'rgba(250,252,252,0.92)'; ctx.lineWidth = 2.4;
  const sag = Math.max(4, 46 - tension * 0.42);
  ctx.beginPath(); ctx.moveTo(tip.x, tip.y);
  ctx.quadraticCurveTo((tip.x + target.x) / 2, (tip.y + target.y) / 2 + sag, target.x, target.y);
  ctx.stroke();
  ctx.restore();
  return tip;
}
function drawReel(ctx, x, y, time){
  ctx.save();
  ctx.fillStyle = '#26303c';
  ctx.beginPath(); ctx.arc(x, y, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9a86a';
  ctx.beginPath(); ctx.arc(x, y, 25, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#26303c';
  ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill();
  const a = time * 2.2;
  ctx.strokeStyle = '#26303c'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(a) * 42, y + Math.sin(a) * 42); ctx.stroke();
  ctx.fillStyle = '#8a4a30';
  ctx.beginPath(); ctx.arc(x + Math.cos(a) * 46, y + Math.sin(a) * 46, 9, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
