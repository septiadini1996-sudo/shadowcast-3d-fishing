import { poly, line3d } from './polygon-painter-depth.js';
import { makeRng } from '../core/seeded-rng.js';
// The lake as a perspective plane: depth bands, sun glitter and moving ripple lanes.
export function drawWater(ctx, cam, hour, time){
  const bands = 26;
  for (let i = bands - 1; i >= 0; i--){
    const z0 = 2.2 + Math.pow(i / bands, 1.7) * 58;
    const z1 = 2.2 + Math.pow((i + 1) / bands, 1.7) * 58;
    const t = i / bands;
    const warm = hour >= 15 ? 1 : 0.35;
    const r = Math.round(58 + t * 120 * warm);
    const g = Math.round(112 + t * 62);
    const b = Math.round(128 - t * 18);
    poly(ctx, cam, [[-46,0,z1],[46,0,z1],[46,0,z0],[-46,0,z0]], `rgb(${r},${g},${b})`);
  }
  for (let lane = -6; lane <= 6; lane++){
    line3d(ctx, cam, [lane * 1.4, 0.015, 3], [lane * 7.5, 0.015, 58],
      'rgba(235,248,248,0.06)', 1.2);
  }
  const rng = makeRng(777);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 130; i++){
    const z = 4 + rng() * 46;
    const x = (rng() - 0.5) * (10 + z * 1.15);
    const len = 0.35 + rng() * 1.5;
    const drift = Math.sin(time * 0.8 + i) * 0.08;
    const gold = hour >= 15 && Math.abs(x - 4) < 7;
    line3d(ctx, cam, [x + drift, 0.02, z], [x + len + drift, 0.02, z],
      gold ? 'rgba(255,205,130,0.75)' : 'rgba(220,240,240,0.4)', Math.max(1, 26 / z));
  }
  ctx.restore();
}
export function drawRipple(ctx, cam, x, z, radius, alpha){
  const p = { x:512 + (x - cam.x) * cam.focal / z, y:cam.horizon + cam.y * cam.focal / z };
  const rx = radius * cam.focal / z;
  ctx.save();
  ctx.strokeStyle = `rgba(240,250,250,${alpha})`;
  ctx.lineWidth = Math.max(1.2, 30 / z);
  ctx.beginPath(); ctx.ellipse(p.x, p.y, rx, rx * 0.24, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  return p;
}
