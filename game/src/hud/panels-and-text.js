// Slim translucent panels that stay out of the water and read at thumbnail size.
export function panel(ctx, x, y, w, h, alpha = 0.82){
  ctx.save();
  ctx.fillStyle = `rgba(24,30,44,${alpha})`;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,160,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
}
export function text(ctx, value, x, y, size, color = '#f7efdd', align = 'left', weight = '700'){
  ctx.save();
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px Georgia, serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
  ctx.restore();
}
export function chip(ctx, x, y, label, fill = '#f3d9a4', color = '#2c2119'){
  ctx.save();
  ctx.font = '700 15px Georgia, serif';
  const w = ctx.measureText(label).width + 24;
  ctx.fillStyle = fill;
  ctx.beginPath(); ctx.roundRect(x, y, w, 30, 15); ctx.fill();
  ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + 16);
  ctx.restore();
  return w;
}
export function stars(ctx, x, y, rarity, size = 17){
  const total = Math.max(5, rarity);
  let filled = '', empty = '';
  for (let i = 0; i < total; i++){ if (i < rarity) filled += '★'; else empty += '☆'; }
  text(ctx, filled, x, y, size, '#e8a91c');
  if (empty){
    ctx.save(); ctx.font = `700 ${size}px Georgia, serif`;
    const w = ctx.measureText(filled).width; ctx.restore();
    text(ctx, empty, x + w, y, size, '#b9ac93');
  }
  return filled + empty;
}
export function bar(ctx, x, y, w, h, fraction, fill){
  ctx.save();
  ctx.fillStyle = 'rgba(10,14,22,0.65)';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill();
  ctx.fillStyle = fill;
  ctx.beginPath(); ctx.roundRect(x, y, Math.max(h, w * Math.max(0, Math.min(1, fraction))), h, h / 2); ctx.fill();
  ctx.restore();
}
