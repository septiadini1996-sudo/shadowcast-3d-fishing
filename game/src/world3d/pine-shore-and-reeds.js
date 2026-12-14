import { poly, line3d } from './polygon-painter-depth.js';
import { makeRng } from '../core/seeded-rng.js';
import { ruleById } from '../systems/all-systems-registry.js';
function pine(ctx, cam, x, z, h, w, shade, rim, seed){
  const rng = makeRng(seed), lean = (rng() - .5) * w * .3;
  poly(ctx, cam, [[x - .12, 0, z], [x + .12, 0, z],
    [x + lean * .35 + .05, h * .34, z], [x + lean * .35 - .05, h * .34, z]], '#463322');
  for (let tier = 0; tier < 6; tier++){
    const t = tier / 5, y0 = h * (.1 + t * .58), y1 = h * (.44 + t * .58);
    const ww = w * (1 - t * .62) * (.92 + rng() * .16), cx = x + lean * t, pts = [];
    for (let s = 0; s <= 7; s++){
      const f = s / 7;
      pts.push([cx - ww * (1 - f * .86), y0 + (y1 - y0) * f - (s % 2 ? h * .045 : h * .012), z]);
    }
    for (let s = 7; s >= 0; s--){
      const f = s / 7;
      pts.push([cx + ww * (1 - f * .86), y0 + (y1 - y0) * f - (s % 2 ? h * .045 : h * .012), z]);
    }
    poly(ctx, cam, pts, shade);
    if (rim && tier > 1) line3d(ctx, cam, [cx + ww * .66, y0 + h * .04, z],
      [cx + lean * .2, y1 - h * .03, z], rim, Math.max(1.1, 80 / z));
  }
}
export function drawPineShore(ctx, cam, spot){
  const kind = typeof spot === 'string' ? spot : spot.kind;
  const cover = spot.cover ?? .45, hue = spot.hue ?? 120;
  const seed = kind.length * 131 + 17, rule = ruleById('world-pines');
  poly(ctx, cam, [[-60, 0, 66], [60, 0, 66], [60, 0, 52], [-60, 0, 52]], `hsl(${hue} 22% 29%)`);
  let rng = makeRng(seed);
  const mid = [];
  for (let i = 0; i < rule.trees; i++){
    let x = -54 + rng() * 108;
    if (Math.abs(x) < 13) x = Math.sign(x || 1) * (13 + rng() * 9);
    mid.push({ x, z: 54 + rng() * 9, h: 4.2 + rng() * 4.8, w: .95 + rng() * .95 });
  }
  mid.sort((a, b) => b.z - a.z).forEach((t, i) =>
    pine(ctx, cam, t.x, t.z, t.h, t.w,
      `hsl(${hue + i % 3 * 4} 28% ${t.z > 60 ? 26 : t.z > 57 ? 21 : 16}%)`,
      `rgba(255,205,150,${rule.rim})`, seed + 300 + i * 11));
  rng = makeRng(seed + 55);
  Array.from({ length: Math.round(7 + cover * 8) }, (_, i) => ({
    x: (i % 2 ? 1 : -1) * (21 + rng() * 13), z: 30 + rng() * 19,
    h: 4.8 + rng() * 3.4, w: 1.25 + rng() * .85,
  })).sort((a, b) => b.z - a.z).forEach((t, i) =>
    pine(ctx, cam, t.x, t.z, t.h, t.w, `hsl(${hue} 36% 14%)`,
      `rgba(255,212,158,${rule.rim + .14})`, seed + 700 + i * 13));
}
export function drawReedsAndLilies(ctx, cam, time, spot, weather){
  const kind = typeof spot === 'string' ? spot : spot.kind;
  const cover = spot.cover ?? .45, hue = spot.hue ?? 120, gust = weather?.gust || 0;
  const rng = makeRng(kind.length * 57 + 5);
  for (let c = 0; c < Math.round(11 + cover * 10); c++){
    const cx = (c % 2 ? 1 : -1) * (7.5 + rng() * 8.5), cz = 5.5 + rng() * 24;
    for (let b = 0; b < 5 + Math.floor(rng() * 5); b++){
      const x = cx + (rng() - .5) * 1.2, z = cz + (rng() - .5) * 1.8;
      const h = 1.05 + rng() * 1.05;
      const sway = Math.sin(time * (1.3 + gust) + c * 2 + b) * .1 * (1 + gust)
        + (weather?.lean || 0) * .12;
      const bend = (rng() - .5) * .24;
      poly(ctx, cam, [[x - .06, 0, z], [x + .06, 0, z],
        [x + bend * .5 + sway * .5, h * .62, z], [x + bend + sway, h, z]],
        z < 12 ? `hsl(${hue} 34% 25%)` : `hsl(${hue} 32% 32%)`);

    }
  }
  const lily = ruleById('world-lily');
  for (let i = 0; i < lily.pads; i++){
    const x = (rng() - .5) * 36, z = 6 + rng() * 30;
    if (Math.abs(x) < 3.6 && z < 21) continue;
    const px = 512 + (x - cam.x) * cam.focal / z;
    const py = cam.horizon + 14 + cam.y * cam.focal / z;
    const rx = (.32 + rng() * .55) * cam.focal / z;
    ctx.fillStyle = z < 14 ? '#477d46' : '#5b8f58';
    ctx.beginPath();
    ctx.ellipse(px, py, rx, rx * .3, 0, .35, Math.PI * 2 - .35);
    ctx.lineTo(px, py); ctx.closePath(); ctx.fill();
  }
}
