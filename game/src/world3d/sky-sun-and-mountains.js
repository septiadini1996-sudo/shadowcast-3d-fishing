import { makeRng } from '../core/seeded-rng.js';
import { screenPoly } from './polygon-painter-depth.js';
import { ruleById } from '../systems/all-systems-registry.js';
// Golden-hour sky; sun x matches the water reflection column (07-18).
export function sunScreenX(hour){ return 120 + (hour - 7) * 62; }
export function drawSky(ctx, hour, weather){
  const dusk = Math.max(0, (hour - 13) / 5);
  const g = ctx.createLinearGradient(0, 0, 0, 300);
  g.addColorStop(0, dusk > 0.4 ? '#6f5f9e' : '#7fb6d6');
  g.addColorStop(0.45, dusk > 0.4 ? '#c97e7e' : '#bcd9d2');
  g.addColorStop(0.8, '#f2b183'); g.addColorStop(1, '#f8cd8f');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1024, 302);
  const sunX = sunScreenX(hour);
  const sunY = 232 - Math.sin((hour - 7) / 11 * Math.PI) * 122;
  const halo = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 170);
  halo.addColorStop(0, 'rgba(255,238,175,0.95)');
  halo.addColorStop(0.22, 'rgba(255,196,112,0.55)');
  halo.addColorStop(1, 'rgba(255,170,90,0)');
  ctx.fillStyle = halo; ctx.fillRect(sunX - 180, sunY - 180, 360, 360);
  drawClouds(ctx, hour, dusk);
  for (const [r, c] of [[25,'#fff3c4'],[17,'rgba(255,255,240,0.9)']]){
    ctx.fillStyle = c; ctx.beginPath(); ctx.arc(sunX, sunY, r, 0, 7); ctx.fill();
  }
  if (weather.sky === 'Rain Veil' || weather.sky === 'Overcast'){
    ctx.fillStyle = 'rgba(90,100,120,0.32)'; ctx.fillRect(0, 0, 1024, 190);
  }
  drawRidge(ctx, 258, 74, dusk > 0.4 ? 'rgba(122,102,110,0.85)' : 'rgba(110,128,128,0.85)', 41);
  drawRidge(ctx, 272, 48, dusk > 0.4 ? 'rgba(96,86,80,0.95)' : 'rgba(88,104,96,0.95)', 97);
  const haze = ctx.createLinearGradient(0, 238, 0, 292);
  haze.addColorStop(0, 'rgba(248,205,143,0)');
  haze.addColorStop(0.65, 'rgba(248,205,143,0.34)');
  haze.addColorStop(1, 'rgba(248,205,143,0.1)');
  ctx.fillStyle = haze; ctx.fillRect(0, 238, 1024, 54);
}
function drawClouds(ctx, hour, dusk){
  const rng = makeRng(2026);
  ctx.save();
  for (let i = 0; i < 9; i++){
    const cx = rng() * 1080 - 30, cy = 34 + rng() * 118, w = 90 + rng() * 190;
    ctx.fillStyle = Math.abs(cx - sunScreenX(hour)) < 320 && dusk > 0.3
      ? 'rgba(255,196,150,0.5)' : 'rgba(255,250,240,0.42)';
    for (let puff = 0; puff < 5; puff++){
      ctx.beginPath();
      ctx.ellipse(cx + (puff - 2) * w * 0.2, cy + Math.sin(puff * 1.7 + i) * 6,
        w * (0.2 + (puff % 3) * 0.05), w * 0.075, 0, 0, 7);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(120,96,110,0.2)'; ctx.beginPath();
    ctx.ellipse(cx, cy + w * 0.07, w * 0.42, w * 0.055, 0, 0, 7); ctx.fill();
  }
  ctx.restore();
}
function drawRidge(ctx, base, height, color, seed){
  const rng = makeRng(seed), pts = [[-20, base]];
  for (let x = -20; x <= 1044; x += 62)
    pts.push([x + 31, base - height * (0.4 + rng() * 0.8)]);
  pts.push([1044, base]);
  screenPoly(ctx, pts, color, 1);
  ctx.save(); ctx.strokeStyle = 'rgba(255,220,170,0.4)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]);
  ctx.stroke(); ctx.restore();
}
export function drawBirds(ctx, time){
  ctx.save();
  ctx.strokeStyle = 'rgba(40,35,55,0.72)';
  ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (let i = 0; i < ruleById('feel-birds').count; i++){
    const x = 640 + i * 58 + Math.sin(time * 0.4 + i) * 8;
    const y = 96 + (i % 3) * 20 + Math.cos(time * 0.7 + i) * 3;
    const flap = 5 + Math.sin(time * 5 + i * 2) * 3;
    ctx.beginPath(); ctx.moveTo(x - 11, y + flap);
    ctx.quadraticCurveTo(x - 3, y - 4, x, y);
    ctx.quadraticCurveTo(x + 3, y - 4, x + 11, y + flap); ctx.stroke();
  }
  ctx.restore();
}
