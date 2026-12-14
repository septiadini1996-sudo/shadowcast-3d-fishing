import { ruleById } from '../systems/all-systems-registry.js';
// Volumetric low-poly fish: faceted flanks, dark underside plane for
// thickness, forked tail, dorsal scutes, form markings, wet shine.
export function drawFish(ctx, x, y, size, species, angle, time, form){
  const tint = form ? form.tint : 0;
  const hue = ((species ? species.hue : 210) + tint + 360) % 360;
  const mythic = species && species.rarity >= 6 && !tint;
  const back = mythic ? '#33402f' : `hsl(${hue} 36% 22%)`;
  const flank = mythic ? '#4e5d46' : `hsl(${hue} 38% 36%)`;
  const low = mythic ? '#7d8c6e' : `hsl(${hue} 36% 52%)`;
  const belly = mythic ? '#dde2ca' : `hsl(${hue} 42% 76%)`;
  const fin = mythic ? '#5f7050' : `hsl(${(hue + 16) % 360} 42% 30%)`;
  const finLight = mythic ? '#9cab84' : `hsl(${(hue + 16) % 360} 44% 50%)`;
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
  ctx.scale(1, form ? form.bulk : 1);
  const rate = ruleById('feel-wag').rate;
  const wag = Math.sin(time * rate) * size * 0.06;
  const bend = Math.sin(time * rate + 0.7) * size * 0.035;
  const S = size;
  // Forked tail, two lobes trailing the bend.
  ctx.fillStyle = fin; ctx.beginPath();
  ctx.moveTo(-S * 0.92, wag * 0.5);
  ctx.quadraticCurveTo(-S * 1.22, -S * 0.3 + wag, -S * 1.42, -S * 0.44 + wag);
  ctx.quadraticCurveTo(-S * 1.24, -S * 0.05 + wag, -S * 1.3, wag);
  ctx.quadraticCurveTo(-S * 1.22, S * 0.2 + wag, -S * 1.38, S * 0.42 + wag);
  ctx.quadraticCurveTo(-S * 1.16, S * 0.24 + wag, -S * 0.92, S * 0.1 + wag * 0.5);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = finLight; ctx.beginPath();
  ctx.moveTo(-S * 0.95, wag * 0.5);
  ctx.quadraticCurveTo(-S * 1.18, -S * 0.18 + wag, -S * 1.34, -S * 0.36 + wag);
  ctx.quadraticCurveTo(-S * 1.14, wag, -S * 0.95, S * 0.06 + wag * 0.5);
  ctx.closePath(); ctx.fill();
  const bodyPath = () => {
    ctx.beginPath();
    ctx.moveTo(-S * 0.98, wag * 0.45);
    ctx.quadraticCurveTo(-S * 0.55, -S * 0.4 + bend, S * 0.08, -S * 0.42);
    ctx.quadraticCurveTo(S * 0.62, -S * 0.4, S * 0.94, -S * 0.13);
    ctx.quadraticCurveTo(S * 1.06, S * 0.02, S * 0.94, S * 0.14);
    ctx.quadraticCurveTo(S * 0.55, S * 0.38, -S * 0.08, S * 0.4);
    ctx.quadraticCurveTo(-S * 0.68, S * 0.36 + bend, -S * 0.98, S * 0.12 + wag * 0.45);
    ctx.closePath();
  };
  ctx.save(); ctx.translate(S * 0.03, S * 0.09); bodyPath(); // underside plane
  ctx.fillStyle = mythic ? '#26301f' : `hsl(${hue} 34% 16%)`; ctx.fill(); ctx.restore();
  const grad = ctx.createLinearGradient(0, -S * 0.45, 0, S * 0.45);
  grad.addColorStop(0, back); grad.addColorStop(0.34, flank);
  grad.addColorStop(0.68, low); grad.addColorStop(1, belly);
  bodyPath(); ctx.fillStyle = grad; ctx.fill();
  ctx.save(); bodyPath(); ctx.clip(); // rim light + facet planes
  ctx.strokeStyle = 'rgba(255,214,150,0.85)';
  ctx.lineWidth = Math.max(2, S * 0.05); ctx.beginPath();
  ctx.moveTo(-S * 0.9, -S * 0.3 + bend);
  ctx.quadraticCurveTo(S * 0.05, -S * 0.5, S * 0.92, -S * 0.16); ctx.stroke();
  const facets = [
    ['rgba(255,240,200,0.20)',-0.9,-0.42,-0.25,-0.42,-0.45,0.05,-0.95,0.1],
    ['rgba(255,255,255,0.13)',-0.25,-0.42,0.35,-0.4,0.15,0.02,-0.45,0.05],
    ['rgba(10,24,20,0.20)',0.35,-0.4,0.95,-0.14,0.7,0.16,0.15,0.02],
    ['rgba(255,255,255,0.10)',-0.45,0.05,0.15,0.02,0.3,0.4,-0.5,0.36],
    ['rgba(10,24,20,0.14)',0.15,0.02,0.7,0.16,0.45,0.4,0.3,0.4]];
  for (const f of facets){
    ctx.fillStyle = f[0]; ctx.beginPath();
    ctx.moveTo(f[1] * S, f[2] * S); ctx.lineTo(f[3] * S, f[4] * S);
    ctx.lineTo(f[5] * S, f[6] * S); ctx.lineTo(f[7] * S, f[8] * S);
    ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(240,248,240,0.4)';
  ctx.lineWidth = Math.max(1.2, S * 0.022); ctx.beginPath();
  ctx.moveTo(-S * 0.9, wag * 0.4);
  ctx.quadraticCurveTo(0, -S * 0.02, S * 0.8, -S * 0.02); ctx.stroke();
  if (form && form.stripes){ // Bright shine stripes / Old scars
    ctx.strokeStyle = form.key === 'bright' ? 'rgba(255,240,190,0.75)' : 'rgba(18,30,26,0.5)';
    ctx.lineWidth = Math.max(1.6, S * 0.035);
    for (let i = 0; i < form.stripes; i++){
      const px = -S * 0.55 + i * S * 0.26;
      ctx.beginPath(); ctx.moveTo(px, -S * 0.34);
      ctx.quadraticCurveTo(px + S * 0.08, 0, px, S * 0.34); ctx.stroke();
    }
  }
  if (form && form.key === 'shadow'){
    ctx.fillStyle = 'rgba(16,24,44,0.34)';
    ctx.fillRect(-S, -S * 0.45, S * 2, S * 0.9);
  }
  const shine = form ? form.shine : 0.35;
  ctx.strokeStyle = `rgba(255,246,214,${0.35 + shine * 0.55})`;
  ctx.lineWidth = Math.max(2, S * (0.03 + shine * 0.035)); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-S * 0.72, -S * 0.3 + bend);
  ctx.quadraticCurveTo(S * 0.05, -S * 0.44, S * 0.72, -S * 0.24); ctx.stroke();
  ctx.restore();
  ctx.save(); ctx.fillStyle = 'rgba(245,252,252,0.85)'; // trailing droplets
  for (let i = 0; i < 9; i++){
    ctx.beginPath();
    ctx.arc(-S * 0.8 + i * S * 0.2,
      S * 0.42 + ((i * 37) % 5) * S * 0.07 + Math.sin(time * 6 + i) * 2,
      Math.max(1.4, S * 0.022), 0, 7);
    ctx.fill();
  }
  ctx.restore();
  ctx.fillStyle = fin; ctx.beginPath(); // dorsal fin + rays
  ctx.moveTo(-S * 0.28, -S * 0.38);
  ctx.quadraticCurveTo(S * 0.02, -S * 0.68, S * 0.3, -S * 0.62);
  ctx.quadraticCurveTo(S * 0.42, -S * 0.42, S * 0.34, -S * 0.34);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,34,28,0.45)';
  ctx.lineWidth = Math.max(1, S * 0.018);
  for (let i = 0; i < 5; i++){
    ctx.beginPath();
    ctx.moveTo(-S * 0.18 + i * S * 0.12, -S * 0.38);
    ctx.lineTo(-S * 0.05 + i * S * 0.1, -S * 0.6); ctx.stroke();
  }
  ctx.fillStyle = finLight; ctx.beginPath(); // pectoral fin
  ctx.moveTo(S * 0.42, S * 0.16);
  ctx.quadraticCurveTo(S * 0.1, S * 0.52, -S * 0.08, S * 0.58);
  ctx.quadraticCurveTo(S * 0.16, S * 0.3, S * 0.3, S * 0.12);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = fin; ctx.beginPath(); // pelvic fin
  ctx.moveTo(-S * 0.12, S * 0.38); ctx.lineTo(-S * 0.3, S * 0.62);
  ctx.lineTo(S * 0.06, S * 0.42); ctx.closePath(); ctx.fill();
  if (mythic){ // sturgeon scutes, two rows of diamond plates
    for (let row = 0; row < 2; row++){
      const n = row ? 6 : 7;
      for (let i = 0; i < n; i++){
        const px = (row ? -0.62 : -0.78) * S + i * S * 0.24;
        const py = row ? 0 : -S * 0.3 + Math.abs(i - 3) * S * 0.012;
        const s = row ? S * 0.045 : S * (0.075 - Math.abs(i - 3) * 0.006);
        ctx.fillStyle = row ? 'rgba(230,234,217,0.85)' : 'rgba(222,228,205,0.9)';
        ctx.beginPath();
        ctx.moveTo(px, py - s); ctx.lineTo(px + s * 1.3, py);
        ctx.lineTo(px, py + s); ctx.lineTo(px - s * 1.3, py);
        ctx.closePath(); ctx.fill();
        if (!row){
          ctx.fillStyle = 'rgba(70,84,64,0.55)'; ctx.beginPath();
          ctx.moveTo(px, py - s); ctx.lineTo(px + s * 1.25, py);
          ctx.lineTo(px, py); ctx.closePath(); ctx.fill();
        }
      }
    }
  }
  ctx.strokeStyle = 'rgba(16,28,24,0.55)'; // gill, eye, mouth
  ctx.lineWidth = Math.max(1.6, S * 0.03); ctx.beginPath();
  ctx.moveTo(S * 0.56, -S * 0.32);
  ctx.quadraticCurveTo(S * 0.42, 0, S * 0.56, S * 0.3); ctx.stroke();
  for (const [ex, ey, r, c] of [[0.74,-0.14,0.085,'#f4e9c8'],
      [0.75,-0.14,0.055,'#10151c'], [0.77,-0.17,0.02,'#ffffff']]){
    ctx.fillStyle = c; ctx.beginPath();
    ctx.arc(S * ex, S * ey, S * r, 0, 7); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(16,21,28,0.8)';
  ctx.lineWidth = Math.max(1.6, S * 0.032); ctx.beginPath();
  ctx.arc(S * 0.93, S * 0.03, S * 0.11, 0.5, 2.5); ctx.stroke();
  ctx.restore();
  return { mouthX:x + Math.cos(angle) * S * 1.02, mouthY:y + Math.sin(angle) * S * 1.02 };
}
export function drawFishShadow(ctx, x, y, size){
  ctx.save();
  ctx.fillStyle = 'rgba(14,34,44,0.4)'; ctx.beginPath();
  ctx.ellipse(x, y, size * 1.15, size * 0.16, -0.06, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,214,150,0.16)'; ctx.beginPath();
  ctx.ellipse(x + size * 0.1, y + 3, size * 0.9, size * 0.1, -0.06, 0, 7); ctx.fill();
  ctx.restore();
}
export function drawSplash(ctx, x, y, size, time){
  ctx.save(); ctx.lineCap = 'round';
  ctx.fillStyle = 'rgba(235,248,248,0.28)'; ctx.beginPath(); // crown sheet
  ctx.moveTo(x - size * 0.85, y);
  ctx.quadraticCurveTo(x - size * 0.4, y - size * 0.95, x, y - size * 0.55);
  ctx.quadraticCurveTo(x + size * 0.42, y - size, x + size * 0.85, y);
  ctx.quadraticCurveTo(x, y + size * 0.16, x - size * 0.85, y); ctx.fill();
  const drops = ruleById('feel-splash').drops + 3;
  for (let i = 0; i < drops; i++){
    const a = -Math.PI * (0.05 + i / (drops + 1) * 0.9);
    const len = size * (0.4 + ((i * 37) % 10) / 13) * (0.92 + Math.sin(time * 6 + i) * 0.08);
    const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len * 0.78;
    ctx.strokeStyle = 'rgba(245,252,252,0.8)'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.fillStyle = 'rgba(250,253,253,0.95)'; ctx.beginPath();
    ctx.arc(ex, ey, 2.2 + (i % 3), 0, 7); ctx.fill();
  }
  for (const [r, a] of [[0.95,0.65],[1.3,0.4]]){
    ctx.strokeStyle = `rgba(245,252,252,${a})`; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(x, y + 4, size * r, size * r * 0.21, 0, 0, 7); ctx.stroke();
  }
  ctx.restore();
}
