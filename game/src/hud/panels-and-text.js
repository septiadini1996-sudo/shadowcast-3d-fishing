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
const RARITY_ROWS=[
 ['COMMON','#8fa6b8','#43586b','#e7edf2'],['UNCOMMON','#35a862','#17603a','#dff3e4'],
 ['RARE','#2f7fe0','#174f96','#dbeafe'],['EPIC','#8b5cf6','#5525a8','#ede4ff'],
 ['LEGENDARY','#f06a2a','#9a3412','#ffe3d3'],['MYTHIC','#f5b301','#7c4a03','#fff0b8']];
export const RARITY_STYLES=RARITY_ROWS.map(([name,main,deep,pale])=>({name,main,deep,pale}));
export function rarityStyle(r=1){return RARITY_STYLES[Math.min(6,Math.max(1,r))-1];}
function rarityFill(ctx,x,w,r){if(r!==6)return rarityStyle(r).main;
 const g=ctx.createLinearGradient(x,0,x+w,0);
 g.addColorStop(0,'#f5b301');g.addColorStop(.34,'#ff7ab6');
 g.addColorStop(.67,'#7dd3fc');g.addColorStop(1,'#f5b301');return g;}
export function rarityCard(ctx,x,y,w,h,r,dark=false){const s=rarityStyle(r);ctx.save();
 ctx.shadowColor=s.main;ctx.shadowBlur=r>=5?16:8;
 ctx.fillStyle=dark?'rgba(24,30,44,.90)':s.pale;
 ctx.beginPath();ctx.roundRect(x,y,w,h,13);ctx.fill();ctx.shadowBlur=0;
 ctx.strokeStyle=rarityFill(ctx,x,w,r);ctx.lineWidth=r>=5?3:2;ctx.stroke();
 ctx.fillStyle=rarityFill(ctx,x,w,r);ctx.beginPath();ctx.roundRect(x,y,7,h,4);ctx.fill();
 ctx.restore();}
export function rarityBadge(ctx,x,y,r){const s=rarityStyle(r),label=r+'★ '+s.name;
 ctx.save();ctx.font='900 13px Georgia,serif';const w=ctx.measureText(label).width+22;
 ctx.shadowColor=s.main;ctx.shadowBlur=r>=5?12:5;ctx.fillStyle=rarityFill(ctx,x,w,r);
 ctx.beginPath();ctx.roundRect(x,y,w,28,14);ctx.fill();ctx.shadowBlur=0;
 ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=1.2;ctx.stroke();ctx.restore();
 text(ctx,label,x+w/2,y+15,13,r===6?'#3d2700':'#fff','center','900');return w;}
export function rarityLegend(ctx,x,y){RARITY_STYLES.forEach((s,i)=>{const bx=x+i*49;
 ctx.save();ctx.fillStyle=rarityFill(ctx,bx,43,i+1);ctx.beginPath();
 ctx.roundRect(bx,y,43,24,12);ctx.fill();ctx.restore();
 text(ctx,(i+1)+'★',bx+21.5,y+13,12,i===5?'#3d2700':'#fff','center','900');});}
export function stars(ctx, x, y, rarity, size = 17){
  const total = Math.max(5, rarity);
  let filled = '', empty = '';
  for (let i = 0; i < total; i++){ if (i < rarity) filled += '★'; else empty += '☆'; }
  text(ctx, filled, x, y, size, rarityStyle(rarity).main, 'left', '900');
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
