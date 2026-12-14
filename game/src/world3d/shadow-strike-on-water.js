import { poly, line3d } from './polygon-painter-depth.js';
import { drawRipple } from './water-plane-perspective.js';
import { ruleById } from '../systems/all-systems-registry.js';
// The mechanic itself: a soft dark shadow ribbon from lure to tip, rings at the
// strike point. The ribbon widens and fades with distance like a real shadow.
export function lureAndTipPoints(tip){
  const castZ = 6.5 + tip.cast * 0.2;
  const tipZ = castZ + tip.shadow * 0.55;
  return {
    lure:{ x:-0.4, y:0.12, z:castZ },
    tip:{ x:-0.4 + tip.shadow * 0.3, y:0, z:tipZ },
  };
}
export function drawShadowStrike(ctx, cam, tip, time, ring){
  const { lure, tip:tipPoint } = lureAndTipPoints(tip);
  const alpha = ruleById('world-ribbon').alpha;
  const layers = [
    [0.4, 1.45, `rgba(16,26,46,${alpha * 0.5})`],
    [0.27, 1.05, `rgba(13,22,42,${alpha * 0.72})`],
    [0.15, 0.62, `rgba(9,16,34,${alpha})`],
  ];
  for (const [w0, w1, fill] of layers){
    poly(ctx, cam, [
      [lure.x - w0, 0.03, lure.z], [lure.x + w0, 0.03, lure.z],
      [tipPoint.x + w1, 0.03, tipPoint.z], [tipPoint.x - w1, 0.03, tipPoint.z],
    ], fill);
  }
  // Sunlit edge where light spills past the shadow.
  line3d(ctx, cam, [lure.x + 0.3, 0.045, lure.z], [tipPoint.x + 1.05, 0.045, tipPoint.z],
    'rgba(255,216,150,0.55)', 2.2);
  for (let i = 1; i <= 3; i++){
    const pulse = 0.55 + i * 0.5 + Math.sin(time * 2.4 - i) * 0.08;
    drawRipple(ctx, cam, tipPoint.x, tipPoint.z, pulse, ring === i ? 0.95 : 0.42);
  }
  return { lure, tipPoint };
}
export function drawLure(ctx, cam, lurePoint, lure){
  const p = { x:512 + (lurePoint.x - cam.x) * cam.focal / lurePoint.z,
              y:cam.horizon + 14 - (lurePoint.y - cam.y) * cam.focal / lurePoint.z };
  const s = 190 / lurePoint.z;
  ctx.save();
  // Lure shadow blob and wake V on the surface.
  ctx.fillStyle = 'rgba(14,30,42,0.4)';
  ctx.beginPath();
  ctx.ellipse(p.x + s * 0.25, p.y + s * 0.42, s * 1.05, s * 0.26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(240,250,248,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(p.x - s * 0.4, p.y + s * 0.3);
  ctx.lineTo(p.x - s * 1.7, p.y + s * 0.85);
  ctx.moveTo(p.x + s * 0.5, p.y + s * 0.3);
  ctx.lineTo(p.x + s * 1.8, p.y + s * 0.8);
  ctx.stroke();
  ctx.translate(p.x, p.y);
  ctx.rotate(-0.5);
  // Body flash hue and silhouette come from the lure catalogue row.
  const flash = lure && lure.flash !== undefined ? lure.flash : 16;
  ctx.fillStyle = `hsl(${flash} 78% 58%)`;
  ctx.beginPath();
  ctx.moveTo(-s, 0); ctx.lineTo(-s * 0.1, -s * 0.44); ctx.lineTo(s, 0); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = `hsl(${flash} 72% 36%)`;
  ctx.beginPath();
  ctx.moveTo(-s, 0); ctx.lineTo(s, 0); ctx.lineTo(-s * 0.1, s * 0.44); ctx.closePath();
  ctx.fill();
  if (lure && lure.shape === 'frog'){
    ctx.fillStyle = `hsl(${flash} 60% 42%)`;
    ctx.beginPath(); ctx.arc(-s * 0.2, -s * 0.42, s * 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(s * 0.42, -s * 0.4, s * 0.26, 0, Math.PI * 2); ctx.fill();
  }
  if (lure && lure.shape === 'moth'){
    ctx.fillStyle = 'rgba(246,236,215,0.75)';
    ctx.beginPath(); ctx.ellipse(-s * 0.1, -s * 0.55, s * 0.62, s * 0.24, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(s * 0.1, s * 0.55, s * 0.55, s * 0.2, 0.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#ffd166';
  ctx.beginPath(); ctx.arc(s * 0.34, -s * 0.08, s * 0.17, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#26303c';
  ctx.beginPath(); ctx.arc(s * 0.38, -s * 0.08, s * 0.08, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#26303c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(s, 0);
  ctx.quadraticCurveTo(s * 1.5, s * 0.7, s * 1.1, s * 1.15);
  ctx.stroke();
  ctx.restore();
  return p;
}
