import { makeRng } from '../core/seeded-rng.js';
import { ruleById } from '../systems/all-systems-registry.js';
import { sunScreenX } from './sky-sun-and-mountains.js';
// Reflective first-person water: sky, sun lane and pine shore mirrored in
// broken bands that widen toward camera. No uniform dash grid.
export function drawWater(ctx, cam, hour, time){
  const horizon = cam.horizon + 14, dusk = hour >= 16, sunX = sunScreenX(hour);
  const base = ctx.createLinearGradient(0, horizon, 0, 640);
  const stops = dusk
    ? [[0,'#a87f6d'],[0.08,'#6f7a72'],[0.24,'#4d6d6e'],[0.58,'#386068'],[1,'#21444d']]
    : [[0,'#cfe0d2'],[0.18,'#8fb4a8'],[0.5,'#527f82'],[1,'#2a525c']];
  for (const [at, c] of stops) base.addColorStop(at, c);
  ctx.save(); ctx.fillStyle = base; ctx.fillRect(0, horizon, 1024, 640 - horizon);
  const rngSky = makeRng(3131);
  for (let i = 0; i < 34; i++){ // mirrored sky bands
    const z = 16 + Math.pow(rngSky(), 1.5) * 46;
    const y = horizon + (cam.y * cam.focal) / z, x = rngSky() * 1024;
    const rx = 70 + rngSky() * 220 * (20 / z);
    ctx.fillStyle = Math.abs(x - sunX) < 330
      ? `rgba(255,196,140,${0.03 + rngSky() * 0.06})`
      : `rgba(150,140,180,${0.025 + rngSky() * 0.045})`;
    ctx.beginPath();
    ctx.ellipse(x + Math.sin(time * 0.7 + i) * 6, y, rx, Math.max(2.5, rx * 0.045), 0, 0, 7);
    ctx.fill();
  }
  const bands = ruleById('world-bands').bands;
  for (let i = 0; i < bands; i += 2){ // perspective depth bands
    const y0 = horizon + (cam.y * cam.focal) / (4 + Math.pow((i + 1) / bands, 1.7) * 58);
    const y1 = horizon + (cam.y * cam.focal) / (4 + Math.pow(i / bands, 1.7) * 58);
    ctx.fillStyle = `rgba(255,230,190,${0.025 + (i / bands) * 0.03})`;
    ctx.fillRect(0, y0, 1024, Math.max(1, y1 - y0));
  }
  const rngPine = makeRng(606); ctx.lineCap = 'round';
  for (let i = 0; i < 150; i++){ // pine reflection smears
    const x = rngPine() * 1024, y = horizon + 4 + Math.pow(rngPine(), 1.8) * 46;
    const len = 5 + rngPine() * 15 * ((y - horizon) / 52);
    ctx.strokeStyle = `rgba(26,50,40,${0.05 + rngPine() * 0.1})`;
    ctx.lineWidth = 2 + rngPine() * 4;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x + Math.sin(time + i) * 3, y + len); ctx.stroke();
  }
  for (let i = 0; i < 26; i++){ // sun reflection column
    const t = i / 25, y = horizon + 16 + Math.pow(t, 1.6) * (640 - horizon - 30);
    ctx.fillStyle = `rgba(255,${186 + Math.round(t * 30)},110,${0.085 - t * 0.045})`;
    ctx.beginPath();
    ctx.ellipse(sunX + Math.sin(time * 1.6 + i * 1.9) * (4 + t * 14), y,
      22 + t * 175, 3 + t * 9, 0, 0, 7);
    ctx.fill();
  }
  const rng = makeRng(777);
  for (let i = 0; i < ruleById('feel-glitter').lanes; i++){ // glitter in lane
    const z = 4 + Math.pow(rng(), 1.3) * 52;
    const y = horizon + (cam.y * cam.focal) / z + Math.sin(time * 1.8 + i) * (8 / z);
    if (y > 642) continue;
    const x = sunX + (rng() - 0.5) * 2 * (34 + (640 - y) * 0.34);
    const len = (8 + rng() * 40) * (15 / z);
    ctx.strokeStyle = `rgba(255,${205 + Math.round(rng() * 36)},140,${0.25 + rng() * 0.5})`;
    ctx.lineWidth = Math.max(1, 26 / z);
    ctx.beginPath(); ctx.moveTo(x - len / 2, y);
    ctx.quadraticCurveTo(x, y - Math.max(1, 7 / z), x + len / 2, y); ctx.stroke();
  }
  const rngWave = makeRng(991);
  for (let i = 0; i < 120; i++){ // sparse broad wavelets
    const z = 4.5 + Math.pow(rngWave(), 1.25) * 50;
    const y = horizon + (cam.y * cam.focal) / z + 3;
    if (y > 640) continue;
    const x = 512 + (rngWave() - 0.5) * (320 + z * 30) * 2;
    const len = (36 + rngWave() * 90) * (15 / z);
    ctx.strokeStyle = rngWave() > 0.45
      ? `rgba(16,40,50,${Math.min(0.32, 4.5 / z)})`
      : `rgba(226,244,238,${Math.min(0.3, 4 / z)})`;
    ctx.lineWidth = Math.max(1, 34 / z);
    ctx.beginPath(); ctx.moveTo(x - len / 2, y);
    ctx.quadraticCurveTo(x, y + Math.max(1.2, 9 / z), x + len / 2, y); ctx.stroke();
  }
  const near = ctx.createLinearGradient(0, 520, 0, 640);
  near.addColorStop(0, 'rgba(10,28,38,0)'); near.addColorStop(1, 'rgba(10,28,38,0.34)');
  ctx.fillStyle = near; ctx.fillRect(0, 520, 1024, 120); ctx.restore();
}
export function drawRipple(ctx, cam, x, z, radius, alpha){
  const p = { x:512 + (x - cam.x) * cam.focal / z,
    y:cam.horizon + 14 + cam.y * cam.focal / z };
  const rx = radius * cam.focal / z, flat = ruleById('world-rings').flat;
  ctx.save();
  for (let ring = 0; ring < 3; ring++){
    const rr = rx * (1 - ring * 0.24);
    ctx.strokeStyle = `rgba(245,252,250,${alpha * (1 - ring * 0.28)})`;
    ctx.lineWidth = Math.max(1.2, 34 / z) * (1 - ring * 0.2);
    ctx.beginPath(); ctx.ellipse(p.x, p.y, rr, rr * flat, 0, 0, 7); ctx.stroke();
  }
  ctx.restore();
  return p;
}
