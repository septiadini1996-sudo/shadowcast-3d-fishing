// A volumetric low-poly fish: faceted flanks, forked tail, dorsal scutes, wet shine.
// Built from shaded planes so it turns in the light instead of reading as a sticker.
export function drawFish(ctx, x, y, size, species, angle, time){
  const hue = species ? species.hue : 210;
  const mythic = species && species.rarity >= 6;
  const back = mythic ? '#3d4a3a' : `hsl(${hue} 34% 26%)`;
  const flank = mythic ? '#4e5d46' : `hsl(${hue} 36% 38%)`;
  const lowFlank = mythic ? '#78866a' : `hsl(${hue} 34% 52%)`;
  const belly = mythic ? '#cfd4bd' : `hsl(${hue} 40% 72%)`;
  const fin = mythic ? '#6d7a5c' : `hsl(${(hue + 16) % 360} 40% 34%)`;
  const finLight = mythic ? '#93a07c' : `hsl(${(hue + 16) % 360} 42% 48%)`;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const wag = Math.sin(time * 7) * size * 0.055;
  const bend = Math.sin(time * 7 + 0.7) * size * 0.03;

  // Forked tail, two lobes with a notch, trailing the body bend.
  ctx.fillStyle = fin;
  ctx.beginPath();
  ctx.moveTo(-size * 0.92, wag * 0.5);
  ctx.quadraticCurveTo(-size * 1.22, -size * 0.3 + wag, -size * 1.42, -size * 0.44 + wag);
  ctx.quadraticCurveTo(-size * 1.24, -size * 0.05 + wag, -size * 1.3, wag);
  ctx.quadraticCurveTo(-size * 1.22, size * 0.2 + wag, -size * 1.38, size * 0.42 + wag);
  ctx.quadraticCurveTo(-size * 1.16, size * 0.24 + wag, -size * 0.92, size * 0.1 + wag * 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = finLight;
  ctx.beginPath();
  ctx.moveTo(-size * 0.95, wag * 0.5);
  ctx.quadraticCurveTo(-size * 1.18, -size * 0.18 + wag, -size * 1.34, -size * 0.36 + wag);
  ctx.quadraticCurveTo(-size * 1.14, wag, -size * 0.95, size * 0.06 + wag * 0.5);
  ctx.closePath();
  ctx.fill();

  // Body silhouette, deep at the shoulder and tapering to the tail wrist.
  const bodyPath = () => {
    ctx.beginPath();
    ctx.moveTo(-size * 0.98, wag * 0.45);
    ctx.quadraticCurveTo(-size * 0.55, -size * 0.4 + bend, size * 0.08, -size * 0.42);
    ctx.quadraticCurveTo(size * 0.62, -size * 0.4, size * 0.94, -size * 0.13);
    ctx.quadraticCurveTo(size * 1.06, size * 0.02, size * 0.94, size * 0.14);
    ctx.quadraticCurveTo(size * 0.55, size * 0.38, -size * 0.08, size * 0.4);
    ctx.quadraticCurveTo(-size * 0.68, size * 0.36 + bend, -size * 0.98, size * 0.12 + wag * 0.45);
    ctx.closePath();
  };
  const grad = ctx.createLinearGradient(0, -size * 0.45, 0, size * 0.45);
  grad.addColorStop(0, back);
  grad.addColorStop(0.38, flank);
  grad.addColorStop(0.72, lowFlank);
  grad.addColorStop(1, belly);
  bodyPath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Facet planes clipped to the body: light catches each plane differently.
  ctx.save();
  bodyPath();
  ctx.clip();
  const facets = [
    ['rgba(255,240,200,0.20)', -0.9, -0.42, -0.25, -0.42, -0.45, 0.05, -0.95, 0.1],
    ['rgba(255,255,255,0.13)', -0.25, -0.42, 0.35, -0.4, 0.15, 0.02, -0.45, 0.05],
    ['rgba(10,24,20,0.20)', 0.35, -0.4, 0.95, -0.14, 0.7, 0.16, 0.15, 0.02],
    ['rgba(255,255,255,0.10)', -0.45, 0.05, 0.15, 0.02, 0.3, 0.4, -0.5, 0.36],
    ['rgba(10,24,20,0.14)', 0.15, 0.02, 0.7, 0.16, 0.45, 0.4, 0.3, 0.4],
  ];
  for (const f of facets){
    ctx.fillStyle = f[0];
    ctx.beginPath();
    ctx.moveTo(f[1] * size, f[2] * size);
    ctx.lineTo(f[3] * size, f[4] * size);
    ctx.lineTo(f[5] * size, f[6] * size);
    ctx.lineTo(f[7] * size, f[8] * size);
    ctx.closePath();
    ctx.fill();
  }
  // Lateral line and scale arcs.
  ctx.strokeStyle = 'rgba(240,248,240,0.4)';
  ctx.lineWidth = Math.max(1.2, size * 0.022);
  ctx.beginPath();
  ctx.moveTo(-size * 0.9, wag * 0.4);
  ctx.quadraticCurveTo(0, -size * 0.02, size * 0.8, -size * 0.02);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(18,30,26,0.28)';
  for (let row = 0; row < 3; row++){
    for (let i = 0; i < 7; i++){
      const px = -size * 0.62 + i * size * 0.2 + (row % 2) * size * 0.09;
      const py = -size * 0.2 + row * size * 0.2;
      ctx.beginPath();
      ctx.arc(px, py, size * 0.085, 0.25, Math.PI - 0.25);
      ctx.stroke();
    }
  }
  // Wet shine along the back.
  ctx.strokeStyle = 'rgba(255,246,214,0.75)';
  ctx.lineWidth = Math.max(2, size * 0.045);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-size * 0.72, -size * 0.3 + bend);
  ctx.quadraticCurveTo(size * 0.05, -size * 0.44, size * 0.72, -size * 0.24);
  ctx.stroke();
  ctx.restore();

  // Dorsal fin with ray lines, set into the back.
  ctx.fillStyle = fin;
  ctx.beginPath();
  ctx.moveTo(-size * 0.28, -size * 0.38);
  ctx.quadraticCurveTo(size * 0.02, -size * 0.68, size * 0.3, -size * 0.62);
  ctx.quadraticCurveTo(size * 0.42, -size * 0.42, size * 0.34, -size * 0.34);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(20,34,28,0.45)';
  ctx.lineWidth = Math.max(1, size * 0.018);
  for (let i = 0; i < 5; i++){
    ctx.beginPath();
    ctx.moveTo(-size * 0.18 + i * size * 0.12, -size * 0.38);
    ctx.lineTo(-size * 0.05 + i * size * 0.1, -size * 0.6);
    ctx.stroke();
  }
  // Pectoral fin sweeping back from the gill.
  ctx.fillStyle = finLight;
  ctx.beginPath();
  ctx.moveTo(size * 0.42, size * 0.16);
  ctx.quadraticCurveTo(size * 0.1, size * 0.52, -size * 0.08, size * 0.58);
  ctx.quadraticCurveTo(size * 0.16, size * 0.3, size * 0.3, size * 0.12);
  ctx.closePath();
  ctx.fill();
  // Pelvic fin.
  ctx.fillStyle = fin;
  ctx.beginPath();
  ctx.moveTo(-size * 0.12, size * 0.38);
  ctx.lineTo(-size * 0.3, size * 0.62);
  ctx.lineTo(size * 0.06, size * 0.42);
  ctx.closePath();
  ctx.fill();

  // Sturgeon scutes: raised diamond plates down the back and flank.
  if (mythic){
    for (let i = 0; i < 7; i++){
      const px = -size * 0.78 + i * size * 0.24;
      const py = -size * 0.3 + Math.abs(i - 3) * size * 0.012;
      const s = size * (0.075 - Math.abs(i - 3) * 0.006);
      ctx.fillStyle = 'rgba(222,228,205,0.9)';
      ctx.beginPath();
      ctx.moveTo(px, py - s);
      ctx.lineTo(px + s * 1.25, py);
      ctx.lineTo(px, py + s);
      ctx.lineTo(px - s * 1.25, py);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(70,84,64,0.55)';
      ctx.beginPath();
      ctx.moveTo(px, py - s);
      ctx.lineTo(px + s * 1.25, py);
      ctx.lineTo(px, py);
      ctx.closePath();
      ctx.fill();
    }
    for (let i = 0; i < 6; i++){
      const px = -size * 0.62 + i * size * 0.24;
      const s = size * 0.045;
      ctx.fillStyle = 'rgba(230,234,217,0.85)';
      ctx.beginPath();
      ctx.moveTo(px, -s);
      ctx.lineTo(px + s * 1.3, 0);
      ctx.lineTo(px, s);
      ctx.lineTo(px - s * 1.3, 0);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Gill plate, eye with catchlight, and an open mouth at the line.
  ctx.strokeStyle = 'rgba(16,28,24,0.55)';
  ctx.lineWidth = Math.max(1.6, size * 0.03);
  ctx.beginPath();
  ctx.moveTo(size * 0.56, -size * 0.32);
  ctx.quadraticCurveTo(size * 0.42, 0, size * 0.56, size * 0.3);
  ctx.stroke();
  ctx.fillStyle = '#f4e9c8';
  ctx.beginPath(); ctx.arc(size * 0.74, -size * 0.14, size * 0.085, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#10151c';
  ctx.beginPath(); ctx.arc(size * 0.75, -size * 0.14, size * 0.055, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(size * 0.77, -size * 0.17, size * 0.02, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(16,21,28,0.8)';
  ctx.lineWidth = Math.max(1.6, size * 0.032);
  ctx.beginPath();
  ctx.arc(size * 0.93, size * 0.03, size * 0.11, 0.5, 2.5);
  ctx.stroke();
  ctx.restore();
  return { mouthX:x + Math.cos(angle) * size * 1.02, mouthY:y + Math.sin(angle) * size * 1.02 };
}
export function drawFishShadow(ctx, x, y, size){
  ctx.save();
  ctx.fillStyle = 'rgba(14,34,44,0.4)';
  ctx.beginPath();
  ctx.ellipse(x, y, size * 1.15, size * 0.16, -0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,214,150,0.16)';
  ctx.beginPath();
  ctx.ellipse(x + size * 0.1, y + 3, size * 0.9, size * 0.1, -0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
export function drawSplash(ctx, x, y, size, time){
  ctx.save();
  ctx.lineCap = 'round';
  // Crown sheet: a translucent fan of water behind the droplets.
  ctx.fillStyle = 'rgba(235,248,248,0.28)';
  ctx.beginPath();
  ctx.moveTo(x - size * 0.85, y);
  ctx.quadraticCurveTo(x - size * 0.4, y - size * 0.95, x, y - size * 0.55);
  ctx.quadraticCurveTo(x + size * 0.42, y - size * 1.0, x + size * 0.85, y);
  ctx.quadraticCurveTo(x, y + size * 0.16, x - size * 0.85, y);
  ctx.fill();
  for (let i = 0; i < 17; i++){
    const a = -Math.PI * (0.05 + i / 18 * 0.9);
    const len = size * (0.4 + ((i * 37) % 10) / 13) * (0.92 + Math.sin(time * 6 + i) * 0.08);
    const ex = x + Math.cos(a) * len;
    const ey = y + Math.sin(a) * len * 0.78;
    ctx.strokeStyle = 'rgba(245,252,252,0.8)';
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.fillStyle = 'rgba(250,253,253,0.95)';
    ctx.beginPath(); ctx.arc(ex, ey, 2.2 + (i % 3), 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(245,252,252,0.65)';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.ellipse(x, y + 3, size * 0.95, size * 0.2, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(245,252,252,0.4)';
  ctx.beginPath(); ctx.ellipse(x, y + 5, size * 1.3, size * 0.27, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}
