import { poly, line3d } from './polygon-painter-depth.js';
import { drawRipple } from './water-plane-perspective.js';
// The mechanic itself: a dark shadow ribbon from lure to tip, rings at the strike point.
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
  const w0 = 0.22, w1 = 0.85;
  poly(ctx, cam, [
    [lure.x - w0,0.03,lure.z],[lure.x + w0,0.03,lure.z],
    [tipPoint.x + w1,0.03,tipPoint.z],[tipPoint.x - w1,0.03,tipPoint.z],
  ], 'rgba(18,28,48,0.62)');
  poly(ctx, cam, [
    [lure.x - w0 * 0.5,0.04,lure.z],[lure.x + w0 * 0.5,0.04,lure.z],
    [tipPoint.x + w1 * 0.45,0.04,tipPoint.z],[tipPoint.x - w1 * 0.45,0.04,tipPoint.z],
  ], 'rgba(10,16,34,0.55)');
  line3d(ctx, cam, [lure.x,0.05,lure.z], [tipPoint.x,0.05,tipPoint.z], 'rgba(255,220,150,0.5)', 2);
  for (let i = 1; i <= 3; i++){
    const pulse = 0.55 + i * 0.5 + Math.sin(time * 2.4 - i) * 0.08;
    drawRipple(ctx, cam, tipPoint.x, tipPoint.z, pulse, ring === i ? 0.95 : 0.45);
  }
  return { lure, tipPoint };
}
export function drawLure(ctx, cam, lurePoint, lure){
  const p = { x:512 + (lurePoint.x - cam.x) * cam.focal / lurePoint.z,
              y:cam.horizon - (lurePoint.y - cam.y) * cam.focal / lurePoint.z };
  const s = 190 / lurePoint.z;
  ctx.save();
  ctx.translate(p.x, p.y); ctx.rotate(-0.5);
  ctx.fillStyle = '#e2543e';
  ctx.beginPath(); ctx.moveTo(-s,0); ctx.lineTo(0,-s * 0.42); ctx.lineTo(s,0); ctx.lineTo(0,s * 0.42);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd166';
  ctx.beginPath(); ctx.arc(0,0,s * 0.2,0,Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#26303c'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(s,0); ctx.quadraticCurveTo(s * 1.5,s * 0.7,s * 1.1,s * 1.15); ctx.stroke();
  ctx.restore();
  return p;
}
