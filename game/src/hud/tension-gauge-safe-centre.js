import { panel, text } from './panels-and-text.js';
import { tensionZone } from '../logic/fight-tension-and-stamina.js';
// Tension gauge exactly as Cio ordered: DANGER red at both ends, CAUTION yellow
// on both sides, SAFE green in the centre, needle and percentage printed.
// Zone edges match the logic: danger 0-8 and 82-100, caution 8-22 and 62-82.
export function drawTensionGauge(ctx, fight){
  const x = 24, y = 82, w = 296, h = 72;
  panel(ctx, x, y, w, h, 0.86);
  const zone = tensionZone(fight.tension);
  text(ctx, 'TENSION ' + Math.round(fight.tension) + '% · ' + zone, x + w / 2, y + 17, 17,
    zone === 'SAFE' ? '#9fe8a8' : zone === 'CAUTION' ? '#ffd166' : '#ff8a75', 'center');
  const gx = x + 16, gw = w - 32, gy = y + 32;
  const stops = [
    [0, '#d64541'], [0.08, '#d64541'],
    [0.085, '#e9b44c'], [0.22, '#e9b44c'],
    [0.225, '#58b368'], [0.62, '#58b368'],
    [0.625, '#e9b44c'], [0.82, '#e9b44c'],
    [0.825, '#d64541'], [1, '#d64541'],
  ];
  const grad = ctx.createLinearGradient(gx, 0, gx + gw, 0);
  for (const [at, color] of stops) grad.addColorStop(at, color);
  ctx.save();
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.roundRect(gx, gy, gw, 15, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(10,16,24,0.55)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  const nx = gx + gw * Math.max(0, Math.min(100, fight.tension)) / 100;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.roundRect(nx - 3, gy - 6, 6, 27, 3); ctx.fill();
  ctx.strokeStyle = '#26303c';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();
  const labels = [['DANGER', '#ff9d8a'], ['CAUTION', '#ffd166'], ['SAFE', '#9fe8a8'],
    ['CAUTION', '#ffd166'], ['DANGER', '#ff9d8a']];
  ctx.save();
  ctx.font = '700 10.5px Georgia, serif';
  const widths = labels.map(([word]) => ctx.measureText(word).width);
  ctx.restore();
  const gap = 9;
  let lx = gx + (gw - widths.reduce((a, b) => a + b, 0) - gap * 4) / 2;
  labels.forEach(([word, color], i) => {
    text(ctx, word, lx, y + 60, 10.5, color);
    lx += widths[i] + gap;
  });
}
export function drawStamina(ctx, fight, species){
  const x = 712, y = 148, w = 288;
  panel(ctx, x, y, w, 56, 0.84);
  text(ctx, species.name.toUpperCase() + ' STAMINA', x + 16, y + 17, 15, '#f3d9a4');
  text(ctx, Math.ceil(fight.stamina) + '/' + fight.maxStamina, x + w - 16, y + 17, 16, '#ffffff', 'right');
  const frac = Math.max(0, Math.min(1, fight.stamina / fight.maxStamina));
  ctx.save();
  ctx.fillStyle = 'rgba(10,14,22,0.65)';
  ctx.beginPath(); ctx.roundRect(x + 16, y + 32, w - 32, 13, 7); ctx.fill();
  ctx.fillStyle = frac > 0.4 ? '#58b368' : '#e9b44c';
  ctx.beginPath(); ctx.roundRect(x + 16, y + 32, Math.max(13, (w - 32) * frac), 13, 7); ctx.fill();
  ctx.restore();
}
