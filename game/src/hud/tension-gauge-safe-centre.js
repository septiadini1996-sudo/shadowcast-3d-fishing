import { panel, text } from './panels-and-text.js';
import { tensionZone } from '../logic/fight-tension-and-stamina.js';
// Tension gauge: red DANGER at both ends, yellow CAUTION, green SAFE in the centre.
export function drawTensionGauge(ctx, fight){
  const x = 30, y = 82, w = 300, h = 64;
  panel(ctx, x, y, w, h, 0.85);
  const zone = tensionZone(fight.tension);
  text(ctx, 'TENSION ' + Math.round(fight.tension) + '% · ' + zone, x + w / 2, y + 17, 17,
    zone === 'SAFE' ? '#9fe8a8' : zone === 'CAUTION' ? '#ffd166' : '#ff8a75', 'center');
  const gx = x + 18, gw = w - 36, gy = y + 32;
  const stops = [[0,'#d64541'],[0.16,'#e9b44c'],[0.3,'#58b368'],[0.7,'#58b368'],[0.84,'#e9b44c'],[1,'#d64541']];
  const grad = ctx.createLinearGradient(gx, 0, gx + gw, 0);
  for (const [at,color] of stops) grad.addColorStop(at, color);
  ctx.save();
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.roundRect(gx, gy, gw, 14, 7); ctx.fill();
  const nx = gx + gw * fight.tension / 100;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.roundRect(nx - 3, gy - 5, 6, 24, 3); ctx.fill();
  ctx.strokeStyle = '#26303c'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
  text(ctx, 'DANGER', gx + 24, y + 56, 11, '#ff9d8a', 'center');
  text(ctx, 'SAFE', gx + gw / 2, y + 56, 11, '#9fe8a8', 'center');
  text(ctx, 'DANGER', gx + gw - 24, y + 56, 11, '#ff9d8a', 'center');
}
export function drawStamina(ctx, fight, species){
  const x = 700, y = 152, w = 310;
  panel(ctx, x, y, w, 58, 0.82);
  text(ctx, species.name.toUpperCase() + ' STAMINA', x + 16, y + 17, 15, '#f3d9a4');
  text(ctx, Math.ceil(fight.stamina) + '/' + fight.maxStamina, x + w - 16, y + 17, 16, '#ffffff', 'right');
  const frac = fight.stamina / fight.maxStamina;
  ctx.save();
  ctx.fillStyle = 'rgba(10,14,22,0.65)';
  ctx.beginPath(); ctx.roundRect(x + 16, y + 32, w - 32, 13, 7); ctx.fill();
  ctx.fillStyle = frac > 0.4 ? '#58b368' : '#e9b44c';
  ctx.beginPath(); ctx.roundRect(x + 16, y + 32, Math.max(13, (w - 32) * frac), 13, 7); ctx.fill();
  ctx.restore();
}
