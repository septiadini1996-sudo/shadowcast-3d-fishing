import { poly } from './polygon-painter-depth.js';
import { makeRng } from '../core/seeded-rng.js';
// Layered pine shore: hazy far ridge, dark mid forest, near side clusters that
// frame the first-person view, with tree reflections streaking the water edge.
function pine(ctx, cam, x, z, h, w, shade, trunk){
  poly(ctx, cam, [[x - 0.13, 0, z], [x + 0.13, 0, z], [x + 0.09, h * 0.22, z], [x - 0.09, h * 0.22, z]], trunk);
  poly(ctx, cam, [[x - w, h * 0.14, z], [x + w, h * 0.14, z], [x, h * 0.62, z]], shade);
  poly(ctx, cam, [[x - w * 0.78, h * 0.4, z], [x + w * 0.78, h * 0.4, z], [x, h * 0.86, z]], shade);
  poly(ctx, cam, [[x - w * 0.52, h * 0.64, z], [x + w * 0.52, h * 0.64, z], [x, h * 1.08, z]], shade);
}
export function drawPineShore(ctx, cam, spotKind){
  const seed = spotKind.length * 131 + 17;
  // Far hazy ridge of pines, washed by distance.
  let rng = makeRng(seed + 900);
  const far = [];
  for (let i = 0; i < 52; i++){
    far.push({ x:-58 + rng() * 116, z:66 + rng() * 8, h:5.5 + rng() * 4.5, w:1.3 + rng() });
  }
  far.sort((a, b) => b.z - a.z);
  for (const t of far) pine(ctx, cam, t.x, t.z, t.h, t.w, 'rgba(96,110,96,0.75)', 'rgba(90,74,60,0.7)');
  // Shore ground band the forest stands on.
  poly(ctx, cam, [[-56, 0, 64], [56, 0, 64], [56, 0, 53], [-56, 0, 53]], '#46583f');
  poly(ctx, cam, [[-56, 0, 55.5], [56, 0, 55.5], [56, 0, 53], [-56, 0, 53]], '#5a6d4a');
  // Mid forest, dark and dense.
  rng = makeRng(seed);
  const mid = [];
  for (let i = 0; i < 74; i++){
    mid.push({ x:-48 + rng() * 96, z:54 + rng() * 8, h:4.4 + rng() * 4.6, w:1.05 + rng() * 0.95 });
  }
  mid.sort((a, b) => b.z - a.z);
  for (const t of mid){
    const shade = t.z > 59 ? '#2c4a38' : t.z > 56.5 ? '#24402f' : '#1d3628';
    pine(ctx, cam, t.x, t.z, t.h, t.w, shade, '#4c3828');
  }
  // Near side clusters: big pines at both frame edges pull the eye into depth.
  rng = makeRng(seed + 55);
  const near = [];
  for (let i = 0; i < 12; i++){
    const side = i % 2 ? 1 : -1;
    near.push({ x:side * (19 + rng() * 12), z:30 + rng() * 18, h:5.5 + rng() * 3.5, w:1.4 + rng() * 0.9 });
  }
  near.sort((a, b) => b.z - a.z);
  for (const t of near) pine(ctx, cam, t.x, t.z, t.h, t.w, '#1a3024', '#43301f');
  // Reflections: broken vertical streaks under the shore line.
  ctx.save();
  ctx.lineCap = 'round';
  const rngRef = makeRng(seed + 300);
  for (let i = 0; i < 110; i++){
    const x = rngRef() * 1024;
    const y = 280 + Math.pow(rngRef(), 1.6) * 34;
    const len = 4 + rngRef() * 10 * ((y - 270) / 60);
    ctx.strokeStyle = `rgba(30,54,42,${0.07 + rngRef() * 0.13})`;
    ctx.lineWidth = 1.6 + rngRef() * 2.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rngRef() - 0.5) * 4, y + len);
    ctx.stroke();
  }
  ctx.restore();
}
export function drawReedsAndLilies(ctx, cam, time, spotKind){
  const rng = makeRng(spotKind.length * 57 + 5);
  // Reed clusters hugging both banks, taller and thicker near the camera.
  for (let c = 0; c < 16; c++){
    const side = c % 2 ? 1 : -1;
    const cx = side * (8 + rng() * 8);
    const cz = 6 + rng() * 22;
    const blades = 4 + Math.floor(rng() * 4);
    for (let b = 0; b < blades; b++){
      const x = cx + (rng() - 0.5) * 1.1;
      const z = cz + (rng() - 0.5) * 1.6;
      const h = 1.05 + rng() * 0.95;
      const sway = Math.sin(time * 1.3 + c * 2 + b) * 0.09;
      const shade = z < 12 ? '#2f5c3a' : '#3f6b45';
      poly(ctx, cam, [[x - 0.055, 0, z], [x + 0.055, 0, z], [x + sway, h, z]], shade);
      if (rng() > 0.45){
        poly(ctx, cam, [[x + sway - 0.085, h * 0.82, z], [x + sway + 0.085, h * 0.82, z],
          [x + sway + 0.05, h * 1.04, z], [x + sway - 0.05, h * 1.04, z]], '#7a5230');
      }
    }
    // Reed reflection smudge.
    poly(ctx, cam, [[cx - 0.5, 0.02, cz], [cx + 0.5, 0.02, cz],
      [cx + 0.34, 0.02, cz - 2.6], [cx - 0.34, 0.02, cz - 2.6]], 'rgba(34,64,44,0.35)');
  }
  // Lily pads as ellipses with a notch and a lit rim, sized by depth.
  for (let i = 0; i < 34; i++){
    const x = (rng() - 0.5) * 34;
    const z = 6.5 + rng() * 28;
    if (Math.abs(x) < 3.6 && z < 21) continue;
    const p = { x:512 + (x - cam.x) * cam.focal / z, y:cam.horizon + 14 + cam.y * cam.focal / z };
    const rx = (0.32 + rng() * 0.5) * cam.focal / z;
    ctx.save();
    ctx.fillStyle = z < 14 ? '#3e7040' : '#4d7d4a';
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, rx, rx * 0.3, 0, 0.35, Math.PI * 2 - 0.35);
    ctx.lineTo(p.x, p.y);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(214,238,190,0.5)';
    ctx.lineWidth = Math.max(1, 16 / z);
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, rx * 0.92, rx * 0.27, 0, Math.PI * 1.05, Math.PI * 1.75);
    ctx.stroke();
    if (rng() > 0.72){
      ctx.fillStyle = '#e8a7bf';
      ctx.beginPath();
      ctx.ellipse(p.x + rx * 0.3, p.y - rx * 0.12, rx * 0.2, rx * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
