import { makeRng } from '../core/seeded-rng.js';
import { ruleById } from '../systems/all-systems-registry.js';
import { sunScreenX } from './sky-sun-and-mountains.js';

function toneAt(hour, depth, warmth){
 const dusk = Math.max(0, Math.min(1, (hour - 13) / 5)), lift = warmth * 26;
 const far = [222 - dusk * 30, 192 - dusk * 42, 142 - dusk * 22];
 const near = [30 - dusk * 6, 62 - dusk * 10, 70 - dusk * 8];
 const c = far.map((v, i) => Math.round(v + (near[i] - v) * depth
  + lift * [1, 0.72, 0.3][i]));
 return `rgb(${c[0]},${c[1]},${c[2]})`;
}

export function drawWater(ctx, cam, hour, time, weather, spot){
 const top = cam.horizon + 14, light = weather?.light ?? 0.82;
 const gust = weather?.gust ?? 0.08, lean = weather?.lean || 0;
 const cover = spot?.cover ?? 0.45, bands = ruleById('world-bands');
 const sunX = sunScreenX(hour);
 const rowY = z => top + (cam.y * cam.focal) / z;
 ctx.save();

 const sheet = ctx.createLinearGradient(0, top, 0, 640);
 sheet.addColorStop(0, toneAt(hour, 0, light * 0.55));
 sheet.addColorStop(0.1, toneAt(hour, 0.22, light * 0.3));
 sheet.addColorStop(0.34, toneAt(hour, 0.52, light * 0.12));
 sheet.addColorStop(0.68, toneAt(hour, 0.82, 0));
 sheet.addColorStop(1, toneAt(hour, 1, 0));
 ctx.fillStyle = sheet; ctx.fillRect(0, top, 1024, 640 - top);

 const strata = makeRng(918273);
 for (let i = 0; i < 30; i++){
  const depth = Math.pow(i / 29, 1.85);
  const y = top + 2 + depth * (636 - top);
  const thick = 1.5 + depth * 15;
  const warm = Math.max(0, 1 - Math.abs(512 - sunX) / 900);
  const a = (0.075 + depth * 0.12) * bands.reflect * (0.65 + strata() * 0.7);
  const wash = ctx.createLinearGradient(0, y - thick, 0, y + thick);
  const tint = strata() > 0.42
   ? `rgba(255,214,164,${a * (0.5 + warm)})`
   : `rgba(16,34,40,${a * 1.25})`;
  wash.addColorStop(0, 'rgba(0,0,0,0)'); wash.addColorStop(0.5, tint);
  wash.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = wash;
  ctx.fillRect(0, y - thick, 1024, thick * 2);
 }

 const shore = makeRng(13579);
 ctx.lineCap = 'round';
 for (let i = 0; i < 150; i++){
  const edge = shore(), fade = Math.pow(shore(), 2.1), y = top + fade * 30;
  const x = edge < 0.36 ? shore() * 300
   : edge < 0.72 ? 724 + shore() * 300 : shore() * 1024;
  const len = (10 + shore() * 34) * (0.45 + cover * 0.55) * (1 - fade * 0.6);
  ctx.strokeStyle = `rgba(30,48,40,${(0.14 * (1 - fade) + 0.02) * (0.5 + cover * 0.7)})`;
  ctx.lineWidth = 2.5 + shore() * 6; ctx.beginPath(); ctx.moveTo(x, y);
  ctx.quadraticCurveTo(
   x + Math.sin(time * 0.55 + i * 1.7) * 2.4 + lean * 6, y + len * 0.55,
   x + Math.sin(time * 0.8 + i) * 3.6 + lean * 10, y + len);
  ctx.stroke();
 }

 const ripples = makeRng(24680);
 for (let row = 0; row < 52; row++){
  const z = 3.4 + Math.pow(row / 51, 1.55) * 58;
  const y = rowY(z) + Math.sin(time * (0.5 + gust * 0.7) + row * 1.93) * (4 / z);
  if (y > 642 || y < top + 2) continue;
  const near = 1 - row / 51;
  const count = 4 + Math.round(near * 7);
  for (let s = 0; s < count; s++){
   if (ripples() > 0.86) continue;
   const cx = ripples() * 1024;
   if (Math.abs(cx - 512) < 120 && ripples() > 0.55) continue;
   const len = (24 + ripples() * 118) * (0.18 + near * 1.02);
   const glow = Math.max(0, 1 - Math.abs(cx - sunX) / 380);
   ctx.strokeStyle = glow > 0.55 && ripples() > 0.4
    ? `rgba(255,224,170,${(0.24 + glow * 0.5) * light})`
    : ripples() > 0.46
     ? `rgba(242,248,242,${0.13 + near * 0.26})`
     : `rgba(18,38,44,${0.1 + near * 0.18})`;
   ctx.lineWidth = 0.75 + near * 1.85; ctx.beginPath();
   ctx.moveTo(cx - len / 2, y);
   ctx.quadraticCurveTo(cx + lean * 5, y - (0.4 + near * 1.5), cx + len / 2, y);
   ctx.stroke();
  }
 }

 const road = ctx.createLinearGradient(0, top, 0, 640);
 road.addColorStop(0, `rgba(255,224,170,${0.46 * light})`);
 road.addColorStop(0.4, `rgba(255,208,146,${0.2 * light})`);
 road.addColorStop(1, 'rgba(255,200,132,0)');
 ctx.fillStyle = road; ctx.beginPath(); ctx.moveTo(sunX - 34, top);
 ctx.lineTo(sunX + 34, top); ctx.lineTo(sunX + lean * 46 + 215, 640);
 ctx.lineTo(sunX + lean * 46 - 215, 640); ctx.closePath(); ctx.fill();

 const glitter = ruleById('feel-glitter'), sparks = makeRng(97531);
 for (let i = 0; i < glitter.lanes * 1.35; i++){
  const z = 3.6 + Math.pow(sparks(), 1.25) * 56;
  const y = rowY(z) + Math.sin(time * 1.25 + i * 2.3) * (5 / z);
  if (y > 642) continue;
  const t = (y - top) / (640 - top), spread = 10 + t * 118;
  const x = sunX + lean * t * 46 + (sparks() + sparks() - 1) * spread;
  const len = (7 + sparks() * 44) * (0.3 + t * 1.15) * (1 + gust * 0.2);
  ctx.strokeStyle = `rgba(255,${216 + Math.round(sparks() * 26)},158,`
   + `${(0.3 + sparks() * 0.55) * light * glitter.alpha})`;
  ctx.lineWidth = 0.65 + t * 2.1; ctx.beginPath();
  ctx.moveTo(x - len / 2, y); ctx.lineTo(x + len / 2, y); ctx.stroke();
 }

 const pool = ctx.createRadialGradient(sunX, top + 12, 3, sunX, top + 12, 215);
 pool.addColorStop(0, `rgba(255,228,176,${0.52 * light})`);
 pool.addColorStop(0.55, `rgba(255,206,142,${0.14 * light})`);
 pool.addColorStop(1, 'rgba(255,200,132,0)');
 ctx.fillStyle = pool; ctx.beginPath();
 ctx.ellipse(sunX, top + 18, 215, 44, 0, 0, 7); ctx.fill();

 const reeds = makeRng(86420);
 for (let i = 0; i < 34; i++){
  const x = i % 2 ? 1024 - reeds() * 132 : reeds() * 132;
  const y = top + 42 + Math.pow(reeds(), 1.5) * 260;
  const len = 12 + reeds() * 34 * ((y - top) / 320);
  ctx.strokeStyle = `rgba(28,52,42,${0.05 + reeds() * 0.08})`;
  ctx.lineWidth = 1.4 + reeds() * 2.4; ctx.beginPath(); ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + Math.sin(time * 0.8 + i) * 3, y + len * 0.5,
   x + Math.sin(time + i * 1.9) * 4.5, y + len);
  ctx.stroke();
 }

 if (weather?.rain){ const drops = makeRng(11223);
  for (let i = 0; i < 90 * weather.rain; i++){
   const x = drops() * 1024, y = top + 16 + Math.pow(drops(), 1.35) * 320;
   const r = 2.5 + drops() * 12;
   ctx.strokeStyle = 'rgba(228,242,246,0.24)'; ctx.lineWidth = 1;
   ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.22, 0, 0, 7); ctx.stroke();
  } }
 if (weather?.mist){ const fog = ctx.createLinearGradient(0, top, 0, 500);
  fog.addColorStop(0, `rgba(240,234,218,${weather.mist * 0.38})`);
  fog.addColorStop(0.55, `rgba(240,234,218,${weather.mist * 0.13})`);
  fog.addColorStop(1, 'rgba(240,234,218,0)'); ctx.fillStyle = fog;
  ctx.fillRect(0, top, 1024, 500 - top); }
 const shade = ctx.createLinearGradient(0, 462, 0, 640);
 shade.addColorStop(0, 'rgba(8,22,28,0)');
 shade.addColorStop(1, `rgba(8,22,28,${bands.nearDark + 0.1})`);
 ctx.fillStyle = shade; ctx.fillRect(0, 462, 1024, 178); ctx.restore();
}

export function drawRipple(ctx, cam, x, z, radius, alpha){
 const p = { x: 512 + (x - cam.x) * cam.focal / z,
  y: cam.horizon + 14 + cam.y * cam.focal / z };
 const rx = radius * cam.focal / z, flat = ruleById('world-rings').flat;
 ctx.save();
 for (let ring = 0; ring < 3; ring++){
  const rr = rx * (1 - ring * 0.26);
  ctx.lineWidth = Math.max(0.9, 24 / z) * (1 - ring * 0.22);
  ctx.strokeStyle = `rgba(248,252,248,${alpha * 0.62 * (1 - ring * 0.32)})`;
  ctx.beginPath(); ctx.ellipse(p.x, p.y, rr, rr * flat, 0, 0, 7); ctx.stroke();
 }
 ctx.restore(); return p;
}
