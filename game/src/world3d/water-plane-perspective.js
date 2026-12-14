import { makeRng } from '../core/seeded-rng.js';
import { ruleById } from '../systems/all-systems-registry.js';
import { sunScreenX } from './sky-sun-and-mountains.js';
export function drawWater(ctx, cam, hour, time, weather){
  const top = cam.horizon + 14, light = weather?.light ?? .82;
  const gust = weather?.gust ?? .08, lean = weather?.lean || 0;
  const sunX = sunScreenX(hour), rowY = z => top + cam.y * cam.focal / z;
  ctx.save();
  const sheet = ctx.createLinearGradient(0, top, 0, 640);
  sheet.addColorStop(0, hour > 14 ? '#e8bd8e' : '#bcd8d2');
  sheet.addColorStop(.35, '#6f9296'); sheet.addColorStop(1, '#123a4c');
  ctx.fillStyle = sheet; ctx.fillRect(0, top, 1024, 640 - top);
  const road = ctx.createLinearGradient(0, top, 0, 640);
  road.addColorStop(0, `rgba(255,224,170,${.44 * light})`);
  road.addColorStop(1, 'rgba(255,200,132,0)');
  ctx.fillStyle = road; ctx.beginPath();
  ctx.moveTo(sunX - 36, top); ctx.lineTo(sunX + 36, top);
  ctx.lineTo(sunX + lean * 44 + 220, 640);
  ctx.lineTo(sunX + lean * 44 - 220, 640); ctx.closePath(); ctx.fill();
  const rng = makeRng(24680); ctx.lineCap = 'round';
  for (let row = 0; row < 48; row++){
    const z = 3.4 + Math.pow(row / 47, 1.55) * 58;
    const y = rowY(z) + Math.sin(time * (.5 + gust) + row * 1.9) * 4 / z;
    if (y < top + 2 || y > 642) continue;
    const near = 1 - row / 47;
    for (let s = 0; s < 4 + near * 7; s++){
      if (rng() > .86) continue;
      const cx = rng() * 1024, len = (24 + rng() * 118) * (.18 + near);
      const glow = Math.max(0, 1 - Math.abs(cx - sunX) / 380);
      ctx.strokeStyle = glow > .55
        ? `rgba(255,224,170,${(.2 + glow * .45) * light})`
        : `rgba(235,246,244,${.1 + near * .22})`;
      ctx.lineWidth = .75 + near * 1.7; ctx.beginPath();
      ctx.moveTo(cx - len / 2, y);
      ctx.quadraticCurveTo(cx + lean * 5, y - near, cx + len / 2, y);
      ctx.stroke();
    }
  }
  const shade = ctx.createLinearGradient(0, 462, 0, 640);
  shade.addColorStop(0, 'rgba(8,22,32,0)');
  shade.addColorStop(1, `rgba(8,22,32,${ruleById('world-bands').nearDark + .1})`);
  ctx.fillStyle = shade; ctx.fillRect(0, 462, 1024, 178); ctx.restore();
}
export function drawRipple(ctx, cam, x, z, radius, alpha){
  const p = { x: 512 + (x - cam.x) * cam.focal / z,
    y: cam.horizon + 14 + cam.y * cam.focal / z };
  const rx = radius * cam.focal / z, flat = ruleById('world-rings').flat;
  ctx.save();
  for (let ring = 0; ring < 3; ring++){
    const rr = rx * (1 - ring * .26);
    ctx.lineWidth = Math.max(.9, 24 / z) * (1 - ring * .22);
    ctx.strokeStyle = `rgba(248,252,248,${alpha * .62 * (1 - ring * .32)})`;
    ctx.beginPath(); ctx.ellipse(p.x, p.y, rr, rr * flat, 0, 0, 7); ctx.stroke();
  }
  ctx.restore(); return p;
}
