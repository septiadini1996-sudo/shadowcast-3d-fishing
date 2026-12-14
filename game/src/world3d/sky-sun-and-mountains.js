import { makeRng } from '../core/seeded-rng.js';
import { screenPoly } from './polygon-painter-depth.js';
import { ruleById } from '../systems/all-systems-registry.js';
export function sunScreenX(hour){ return 120 + (hour - 7) * 62; }
export function drawSky(ctx, hour, weather){
  const dusk = Math.max(0, (hour - 13) / 5), light = weather?.light ?? .82;
  const sunX = sunScreenX(hour);
  const sunY = 232 - Math.sin((hour - 7) / 11 * Math.PI) * 122;
  const sky = ctx.createLinearGradient(0, 0, 0, 302);
  const stops = dusk > .4
    ? [[0, '#3d3a63'], [.34, '#76597c'], [.62, '#b97872'], [1, '#f9cf92']]
    : [[0, '#5f9fc4'], [.42, '#a9cbc0'], [.76, '#ecd3a0'], [1, '#f8cd8f']];
  for (const [at, color] of stops) sky.addColorStop(at, color);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1024, 302);
  const halo = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 300);
  halo.addColorStop(0, `rgba(255,240,180,${.5 + light * .4})`);
  halo.addColorStop(.18, `rgba(255,204,120,${.24 + light * .28})`);
  halo.addColorStop(1, 'rgba(255,170,90,0)');
  ctx.fillStyle = halo; ctx.fillRect(sunX - 310, sunY - 310, 620, 620);
  drawClouds(ctx, dusk, sunX, weather);
  ctx.save(); ctx.globalAlpha = .35 + light * .65;
  for (const [r, color] of [[27, '#ffe2a08c'], [19, '#fff3c4'], [12, '#fffffaf2']]){
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(sunX, sunY, r, 0, 7); ctx.fill();
  }
  ctx.restore();
  drawRidge(ctx, 280, 72, dusk > .4 ? '#4d4a63e6' : '#52707ae6', 97);
  const haze = ctx.createLinearGradient(0, 210, 0, 302);
  haze.addColorStop(0, 'rgba(248,205,143,0)');
  haze.addColorStop(1, `rgba(240,226,205,${.16 + ruleById('world-ridges').haze * .2
    + (weather?.mist || 0) * .4})`);
  ctx.fillStyle = haze; ctx.fillRect(0, 210, 1024, 92);

}
function drawClouds(ctx, dusk, sunX, weather){
  const rng = makeRng(2026), density = weather?.cloud ?? .55;
  ctx.save();
  for (let i = 0; i < Math.round(7 + density * 11); i++){
    const cx = rng() * 1120 - 50 + (weather?.lean || 0) * 36;
    const cy = 22 + rng() * (120 + density * 70);
    const w = (110 + rng() * 260) * (.8 + density * .45);
    ctx.fillStyle = dusk > .3 ? 'rgba(210,150,140,.42)' : 'rgba(255,250,240,.42)';
    ctx.beginPath(); ctx.ellipse(cx, cy, w * .5, w * .085, 0, 0, 7); ctx.fill();
  }
  ctx.restore();
}
function drawRidge(ctx, base, height, color, seed){
  const rng = makeRng(seed), phase = rng() * 7, phase2 = rng() * 7;
  const pts = [[-20, base]];
  for (let x = -20; x <= 1044; x += 36){
    const t = (x + 20) / 1064;
    const lift = .44 + .34 * Math.sin(t * 5.1 + phase)
      + .2 * Math.sin(t * 11.3 + phase2) + rng() * .07;
    pts.push([x + 18, base - height * Math.max(.16, lift)]);
  }
  pts.push([1044, base]); screenPoly(ctx, pts, color, 1);
}
export function drawBirds(ctx, time){
  const birds = ruleById('feel-birds');
  ctx.save(); ctx.strokeStyle = '#282337b8'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (let i = 0; i < birds.count; i++){
    const x = 640 + i * birds.spacing + Math.sin(time * .4 + i) * 8;
    const y = birds.altitude + (i % 3) * 20 + Math.cos(time * .7 + i) * 3;
    const flap = 5 + Math.sin(time * 5 + i * 2) * 3;
    ctx.beginPath(); ctx.moveTo(x - 11, y + flap);
    ctx.quadraticCurveTo(x - 3, y - 4, x, y);
    ctx.quadraticCurveTo(x + 3, y - 4, x + 11, y + flap); ctx.stroke();
  }
  ctx.restore();
}
