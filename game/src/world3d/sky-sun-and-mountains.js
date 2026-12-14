import { makeRng } from '../core/seeded-rng.js';
import { screenPoly } from './polygon-painter-depth.js';
// Golden-hour sky, low sun disc and two mountain ridges behind the pine shore.
export function drawSky(ctx, hour, weather){
  const dusk = Math.max(0, (hour - 13) / 5);
  const g = ctx.createLinearGradient(0, 0, 0, 300);
  g.addColorStop(0, dusk > 0.4 ? '#7d6aa8' : '#8fc3dd');
  g.addColorStop(0.55, dusk > 0.4 ? '#e8907c' : '#cfe3d8');
  g.addColorStop(1, '#f7c489');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1024, 300);
  const sunX = 150 + (hour - 6) * 62;
  const sunY = 215 - Math.sin((hour - 6) / 11 * Math.PI) * 120;
  const halo = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 130);
  halo.addColorStop(0, 'rgba(255,236,170,0.95)');
  halo.addColorStop(0.25, 'rgba(255,190,110,0.55)');
  halo.addColorStop(1, 'rgba(255,170,90,0)');
  ctx.fillStyle = halo; ctx.fillRect(sunX - 140, sunY - 140, 280, 280);
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath(); ctx.arc(sunX, sunY, 26, 0, Math.PI * 2); ctx.fill();
  if (weather.sky === 'Rain Veil' || weather.sky === 'Overcast'){
    ctx.fillStyle = 'rgba(90,100,120,0.35)'; ctx.fillRect(0, 0, 1024, 190);
  }
  drawRidge(ctx, 252, 58, '#8a7a72', 41);
  drawRidge(ctx, 268, 40, '#6d6a5e', 97);
}
function drawRidge(ctx, base, height, color, seed){
  const rng = makeRng(seed);
  const pts = [[-20, base]];
  for (let x = -20; x <= 1044; x += 74) pts.push([x + 37, base - height * (0.45 + rng() * 0.75)]);
  pts.push([1044, base]);
  screenPoly(ctx, pts, color, 0.85);
}
export function drawBirds(ctx, time){
  ctx.save(); ctx.strokeStyle = 'rgba(40,35,55,0.75)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++){
    const x = 620 + i * 62 + Math.sin(time * 0.4 + i) * 8;
    const y = 92 + (i % 3) * 22 + Math.cos(time * 0.7 + i) * 3;
    const flap = 5 + Math.sin(time * 5 + i * 2) * 3;
    ctx.beginPath();
    ctx.moveTo(x - 11, y + flap); ctx.quadraticCurveTo(x - 3, y - 4, x, y);
    ctx.quadraticCurveTo(x + 3, y - 4, x + 11, y + flap);
    ctx.stroke();
  }
  ctx.restore();
}
