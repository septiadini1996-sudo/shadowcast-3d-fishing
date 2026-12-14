import { poly } from './polygon-painter-depth.js';
import { makeRng } from '../core/seeded-rng.js';
import { ruleById } from '../systems/all-systems-registry.js';
// Layered pine shore: hazy far ridge, dark mid forest, near side clusters.
function pine(ctx, cam, x, z, h, w, shade, trunk){
  poly(ctx, cam, [[x-0.13,0,z],[x+0.13,0,z],[x+0.09,h*0.22,z],[x-0.09,h*0.22,z]], trunk);
  for (const [ww, y0, y1] of [[1,0.14,0.62],[0.78,0.4,0.86],[0.52,0.64,1.08]])
    poly(ctx, cam, [[x-w*ww,h*y0,z],[x+w*ww,h*y0,z],[x,h*y1,z]], shade);
}
export function drawPineShore(ctx, cam, spotKind){
  const seed = spotKind.length * 131 + 17;
  let rng = makeRng(seed + 900);
  const far = [];
  for (let i = 0; i < 52; i++)
    far.push({ x:-58 + rng() * 116, z:66 + rng() * 8, h:5.5 + rng() * 4.5, w:1.3 + rng() });
  far.sort((a, b) => b.z - a.z);
  for (const t of far) pine(ctx, cam, t.x, t.z, t.h, t.w,
    'rgba(96,110,96,0.75)', 'rgba(90,74,60,0.7)');
  poly(ctx, cam, [[-56,0,64],[56,0,64],[56,0,53],[-56,0,53]], '#46583f');
  poly(ctx, cam, [[-56,0,55.5],[56,0,55.5],[56,0,53],[-56,0,53]], '#5a6d4a');
  rng = makeRng(seed);
  const mid = [];
  for (let i = 0; i < ruleById('world-pines').trees; i++)
    mid.push({ x:-48 + rng() * 96, z:54 + rng() * 8, h:4.4 + rng() * 4.6,
      w:1.05 + rng() * 0.95 });
  mid.sort((a, b) => b.z - a.z);
  for (const t of mid)
    pine(ctx, cam, t.x, t.z, t.h, t.w,
      t.z > 59 ? '#2c4a38' : t.z > 56.5 ? '#24402f' : '#1d3628', '#4c3828');
  rng = makeRng(seed + 55);
  const near = [];
  for (let i = 0; i < 12; i++)
    near.push({ x:(i % 2 ? 1 : -1) * (19 + rng() * 12), z:30 + rng() * 18,
      h:5.5 + rng() * 3.5, w:1.4 + rng() * 0.9 });
  near.sort((a, b) => b.z - a.z);
  for (const t of near) pine(ctx, cam, t.x, t.z, t.h, t.w, '#1a3024', '#43301f');
}
export function drawReedsAndLilies(ctx, cam, time, spotKind){
  const rng = makeRng(spotKind.length * 57 + 5);
  for (let c = 0; c < 16; c++){ // reed clusters on both banks
    const cx = (c % 2 ? 1 : -1) * (8 + rng() * 8), cz = 6 + rng() * 22;
    const blades = 4 + Math.floor(rng() * 4);
    for (let b = 0; b < blades; b++){
      const x = cx + (rng() - 0.5) * 1.1, z = cz + (rng() - 0.5) * 1.6;
      const h = 1.05 + rng() * 0.95, sway = Math.sin(time * 1.3 + c * 2 + b) * 0.09;
      poly(ctx, cam, [[x-0.055,0,z],[x+0.055,0,z],[x+sway,h,z]],
        z < 12 ? '#2f5c3a' : '#3f6b45');
      if (rng() > 0.45)
        poly(ctx, cam, [[x+sway-0.085,h*0.82,z],[x+sway+0.085,h*0.82,z],
          [x+sway+0.05,h*1.04,z],[x+sway-0.05,h*1.04,z]], '#7a5230');
    }
    poly(ctx, cam, [[cx-0.5,0.02,cz],[cx+0.5,0.02,cz],
      [cx+0.34,0.02,cz-2.6],[cx-0.34,0.02,cz-2.6]], 'rgba(34,64,44,0.35)');
  }
  for (let i = 0; i < ruleById('world-lily').pads; i++){ // lily pads
    const x = (rng() - 0.5) * 34, z = 6.5 + rng() * 28;
    if (Math.abs(x) < 3.6 && z < 21) continue;
    const px = 512 + (x - cam.x) * cam.focal / z;
    const py = cam.horizon + 14 + cam.y * cam.focal / z;
    const rx = (0.32 + rng() * 0.5) * cam.focal / z;
    ctx.save();
    ctx.fillStyle = z < 14 ? '#3e7040' : '#4d7d4a'; ctx.beginPath();
    ctx.ellipse(px, py, rx, rx * 0.3, 0, 0.35, Math.PI * 2 - 0.35);
    ctx.lineTo(px, py); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(214,238,190,0.5)';
    ctx.lineWidth = Math.max(1, 16 / z); ctx.beginPath();
    ctx.ellipse(px, py, rx * 0.92, rx * 0.27, 0, Math.PI * 1.05, Math.PI * 1.75);
    ctx.stroke();
    if (rng() > 0.72){
      ctx.fillStyle = '#e8a7bf'; ctx.beginPath();
      ctx.ellipse(px + rx * 0.3, py - rx * 0.12, rx * 0.2, rx * 0.14, 0, 0, 7);
      ctx.fill();
    }
    ctx.restore();
  }
}
