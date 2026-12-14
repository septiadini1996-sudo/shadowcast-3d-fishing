// A low-poly fish built from shaded facets, leaping at the shadow tip.
export function drawFish(ctx, x, y, size, species, angle, time){
  const hue = species ? species.hue : 210;
  const body = species && species.rarity >= 6 ? 'hsl(100 18% 36%)' : `hsl(${hue} 32% 34%)`;
  const belly = `hsl(${hue} 38% 62%)`;
  const fin = `hsl(${(hue + 18) % 360} 38% 40%)`;
  ctx.save();
  ctx.translate(x, y); ctx.rotate(angle);
  const wag = Math.sin(time * 7) * size * 0.05;
  ctx.fillStyle = fin;
  ctx.beginPath();
  ctx.moveTo(-size * 0.95, wag); ctx.lineTo(-size * 1.35, -size * 0.34 + wag);
  ctx.lineTo(-size * 1.28, size * 0.3 + wag); ctx.closePath(); ctx.fill();
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(-size, wag * 0.4);
  ctx.quadraticCurveTo(-size * 0.35, -size * 0.42, size * 0.45, -size * 0.3);
  ctx.quadraticCurveTo(size * 0.95, -size * 0.12, size, size * 0.04);
  ctx.quadraticCurveTo(size * 0.6, size * 0.34, -size * 0.1, size * 0.36);
  ctx.quadraticCurveTo(-size * 0.7, size * 0.3, -size, wag * 0.4);
  ctx.fill();
  ctx.fillStyle = belly;
  ctx.beginPath();
  ctx.moveTo(-size * 0.8, size * 0.16);
  ctx.quadraticCurveTo(0, size * 0.42, size * 0.82, size * 0.12);
  ctx.quadraticCurveTo(0, size * 0.24, -size * 0.8, size * 0.16);
  ctx.fill();
  ctx.fillStyle = fin;
  ctx.beginPath();
  ctx.moveTo(-size * 0.15,-size * 0.34); ctx.lineTo(size * 0.22,-size * 0.58);
  ctx.lineTo(size * 0.42,-size * 0.26); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(size * 0.18,size * 0.24); ctx.lineTo(size * 0.02,size * 0.55);
  ctx.lineTo(size * 0.44,size * 0.3); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(240,248,248,0.55)'; ctx.lineWidth = Math.max(1.4, size * 0.03);
  for (let i = 0; i < 4; i++){
    const px = -size * 0.55 + i * size * 0.34;
    ctx.beginPath(); ctx.moveTo(px,-size * 0.26); ctx.quadraticCurveTo(px + size * 0.1,0,px,size * 0.27); ctx.stroke();
  }
  if (species && species.rarity >= 6){
    ctx.fillStyle = '#d8dee2';
    for (let i = 0; i < 6; i++){
      const px = -size * 0.72 + i * size * 0.27;
      ctx.beginPath(); ctx.arc(px,-size * 0.18,size * 0.05,0,Math.PI * 2); ctx.fill();
    }
  }
  ctx.fillStyle = '#10151c';
  ctx.beginPath(); ctx.arc(size * 0.72,-size * 0.1,size * 0.07,0,Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(size * 0.75,-size * 0.13,size * 0.025,0,Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(16,21,28,0.7)'; ctx.lineWidth = Math.max(1.4, size * 0.035);
  ctx.beginPath(); ctx.arc(size * 0.9,size * 0.05,size * 0.12,0.4,2.4); ctx.stroke();
  ctx.restore();
  return { mouthX:x + Math.cos(angle) * size, mouthY:y + Math.sin(angle) * size };
}
export function drawSplash(ctx, x, y, size, time){
  ctx.save(); ctx.strokeStyle = 'rgba(245,252,252,0.75)'; ctx.lineCap = 'round';
  for (let i = 0; i < 11; i++){
    const a = -Math.PI * (0.08 + i / 15 * 0.84);
    const len = size * (0.35 + ((i * 37) % 10) / 16) * (0.9 + Math.sin(time * 6 + i) * 0.1);
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len * 0.72); ctx.stroke();
    ctx.fillStyle = 'rgba(245,252,252,0.95)';
    ctx.beginPath(); ctx.arc(x + Math.cos(a) * len, y + Math.sin(a) * len * 0.72, 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
