import { poly } from './polygon-painter-depth.js';
import { makeRng } from '../core/seeded-rng.js';
// Low-poly pine shore at real depth, plus reed and lily beds near the boat.
export function drawPineShore(ctx, cam, spotKind){
  poly(ctx, cam, [[-52,0,62],[52,0,62],[52,0,54],[-52,0,54]], '#5d7052');
  const rng = makeRng(spotKind.length * 131 + 17);
  const trees = [];
  for (let i = 0; i < 64; i++){
    const x = -44 + rng() * 88;
    const z = 55 + rng() * 7;
    trees.push({ x, z, h: 4.6 + rng() * 4.4, w: 1.1 + rng() * 0.9 });
  }
  trees.sort((a,b) => b.z - a.z);
  for (const t of trees){
    const shade = t.z > 59 ? '#2e4d3a' : '#23402f';
    poly(ctx, cam, [[t.x - t.w,0,t.z],[t.x + t.w,0,t.z],[t.x,t.h,t.z]], shade);
    poly(ctx, cam, [[t.x - t.w * 0.68,t.h * 0.34,t.z],[t.x + t.w * 0.68,t.h * 0.34,t.z],[t.x,t.h * 1.12,t.z]], shade);
    poly(ctx, cam, [[t.x - 0.14,0,t.z],[t.x + 0.14,0,t.z],[t.x + 0.1,0.9,t.z],[t.x - 0.1,0.9,t.z]], '#5a4030');
  }
}
export function drawReedsAndLilies(ctx, cam, time, spotKind){
  const rng = makeRng(spotKind.length * 57 + 5);
  for (let i = 0; i < 26; i++){
    const side = i % 2 ? 1 : -1;
    const x = side * (5.5 + rng() * 7);
    const z = 6 + rng() * 20;
    const sway = Math.sin(time * 1.3 + i) * 0.08;
    poly(ctx, cam, [[x - 0.05,0,z],[x + 0.05,0,z],[x + sway,1.5 + rng(),z]], '#3f6b45');
    poly(ctx, cam, [[x + sway - 0.09,1.35,z],[x + sway + 0.09,1.35,z],[x + sway,1.75,z]], '#7a5230');
  }
  for (let i = 0; i < 30; i++){
    const x = (rng() - 0.5) * 30;
    const z = 7 + rng() * 26;
    if (Math.abs(x) < 3.4 && z < 20) continue;
    const r = 0.45 + rng() * 0.7;
    poly(ctx, cam, [[x - r,0.03,z],[x,0.03,z + r * 0.5],[x + r,0.03,z],[x,0.03,z - r * 0.5]], '#4d7d4a', 0.92);
  }
}
