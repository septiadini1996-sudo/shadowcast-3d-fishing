import { makeRng } from '../core/seeded-rng.js';
// Living first-person water: a warm sun lane, broken wavelets and depth-dark glass.
// No longitudinal grid: every mark is a short horizontal wavelet whose length,
// thickness and spacing grow toward the camera, so the plane reads as depth.
export function drawWater(ctx, cam, hour, time){
  const horizon = cam.horizon + 14;
  const dusk = hour >= 16;
  const base = ctx.createLinearGradient(0, horizon, 0, 640);
  if (dusk){
    base.addColorStop(0, '#b98a68');
    base.addColorStop(0.14, '#7d7f6d');
    base.addColorStop(0.38, '#4a6d6e');
    base.addColorStop(1, '#27484e');
  } else {
    base.addColorStop(0, '#a8c8bd');
    base.addColorStop(0.2, '#6f9a94');
    base.addColorStop(0.55, '#47767c');
    base.addColorStop(1, '#2c525c');
  }
  ctx.save();
  ctx.fillStyle = base;
  ctx.fillRect(0, horizon, 1024, 640 - horizon);

  // Broad depth-dark patches drifting under the surface.
  const rngPatch = makeRng(4242);
  for (let i = 0; i < 26; i++){
    const z = 7 + rngPatch() * 48;
    const y = horizon + (cam.y * cam.focal) / z;
    const x = (rngPatch() - 0.5) * 1150 + 512;
    const rx = 90 + rngPatch() * 260 * (18 / z);
    ctx.fillStyle = `rgba(18,42,52,${0.05 + rngPatch() * 0.08})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, Math.max(3, rx * 0.075), 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // The sun lane: a broken column of warm light under the low sun.
  const sunX = 150 + (hour - 6) * 62;
  const lane = ctx.createLinearGradient(0, horizon, 0, 640);
  lane.addColorStop(0, dusk ? 'rgba(255,190,110,0.3)' : 'rgba(255,240,190,0.18)');
  lane.addColorStop(1, 'rgba(255,170,90,0)');
  ctx.fillStyle = lane;
  ctx.beginPath();
  ctx.moveTo(sunX - 34, horizon);
  ctx.lineTo(sunX + 34, horizon);
  ctx.lineTo(sunX + 230, 640);
  ctx.lineTo(sunX - 230, 640);
  ctx.closePath();
  ctx.fill();

  // Wavelets: hundreds of short broken strokes, denser and longer near camera.
  const rng = makeRng(777);
  ctx.lineCap = 'round';
  for (let i = 0; i < 430; i++){
    const z = 3.2 + Math.pow(rng(), 1.35) * 54;
    const y = horizon + (cam.y * cam.focal) / z + Math.sin(time * 1.4 + i * 1.7) * (10 / z);
    if (y > 642) continue;
    const spread = 240 + z * 26;
    const x = 512 + (rng() - 0.5) * spread * 2;
    if (x < -80 || x > 1104) continue;
    const len = (10 + rng() * 34) * (16 / z);
    const inLane = Math.abs(x - sunX) < 60 + (640 - y) * 0.42;
    const warm = dusk && inLane;
    const alpha = Math.min(0.7, 0.12 + 7 / z) * (0.5 + rng() * 0.5);
    ctx.strokeStyle = warm
      ? `rgba(255,${196 + Math.round(rng() * 34)},128,${alpha})`
      : `rgba(224,242,238,${alpha * 0.72})`;
    ctx.lineWidth = Math.max(0.8, 30 / z);
    const wob = Math.sin(time * 2 + i) * len * 0.08;
    ctx.beginPath();
    ctx.moveTo(x - len / 2, y);
    ctx.quadraticCurveTo(x, y - Math.max(1, 8 / z), x + len / 2 + wob, y);
    ctx.stroke();
  }

  // A few long dark troughs between wave rows for volume.
  const rngTrough = makeRng(991);
  for (let i = 0; i < 90; i++){
    const z = 5 + Math.pow(rngTrough(), 1.2) * 44;
    const y = horizon + (cam.y * cam.focal) / z + 3;
    if (y > 640) continue;
    const x = 512 + (rngTrough() - 0.5) * (300 + z * 30) * 2;
    const len = (30 + rngTrough() * 70) * (15 / z);
    ctx.strokeStyle = `rgba(16,38,48,${Math.min(0.4, 5 / z)})`;
    ctx.lineWidth = Math.max(1, 36 / z);
    ctx.beginPath();
    ctx.moveTo(x - len / 2, y);
    ctx.quadraticCurveTo(x, y + Math.max(1.2, 10 / z), x + len / 2, y);
    ctx.stroke();
  }
  ctx.restore();
}
export function drawRipple(ctx, cam, x, z, radius, alpha){
  const p = { x:512 + (x - cam.x) * cam.focal / z, y:cam.horizon + 14 + cam.y * cam.focal / z };
  const rx = radius * cam.focal / z;
  ctx.save();
  for (let ring = 0; ring < 3; ring++){
    const rr = rx * (1 - ring * 0.24);
    ctx.strokeStyle = `rgba(245,252,250,${alpha * (1 - ring * 0.28)})`;
    ctx.lineWidth = Math.max(1.2, 34 / z) * (1 - ring * 0.2);
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, rr, rr * 0.23, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  return p;
}
