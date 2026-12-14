import { ruleById } from '../systems/all-systems-registry.js';
export function drawFish(ctx, x, y, size, species, angle, time, form){
 const tint=form?form.tint:0, S=size, bodyShape=species?.body||[1,1,1,1];
 const hue=((species?species.hue:210)+tint+360)%360;
 const sat=species?.sat||36, light=species?.light||0;
 const mythic=species&&species.rarity>=6&&!tint;
 const back=mythic?'#2e3a2c':`hsl(${hue} ${sat}% ${21+light}%)`;
 const flank=mythic?'#4c5c44':`hsl(${hue} ${sat+2}% ${35+light}%)`;
 const low=mythic?'#7d8c6c':`hsl(${hue} ${sat}% ${52+light}%)`;
 const belly=mythic?'#e3e6cf':`hsl(${hue} ${sat+6}% ${77+light}%)`;
 const fin=mythic?'#58644ae0':`hsla(${(hue+16)%360} ${sat+6}% ${29+light}% / 0.88)`;
 const finL=mythic?'#9cac84cc':`hsla(${(hue+16)%360} ${sat+8}% ${50+light}% / 0.8)`;
 ctx.save(); ctx.translate(x,y); ctx.rotate(angle);
 ctx.scale(bodyShape[0],bodyShape[1]*(form?form.bulk:1));
 const wagRule=ruleById('feel-wag');
 const wag=Math.sin(time*wagRule.rate)*S*wagRule.amp*bodyShape[2];
 const bend=Math.sin(time*wagRule.rate+0.7)*S*wagRule.bend;
 const tail=bodyShape[2];
 ctx.fillStyle=fin; ctx.beginPath();
 ctx.moveTo(-S*0.9,wag*0.5);
 ctx.quadraticCurveTo(-S*(0.9+0.34*tail),-S*0.34*tail+wag,-S*(0.9+0.62*tail),-S*0.58*tail+wag);
 ctx.quadraticCurveTo(-S*(0.9+0.4*tail),-S*0.16+wag,-S*(0.9+0.36*tail),wag);
 ctx.quadraticCurveTo(-S*(0.9+0.3*tail),S*0.18+wag,-S*(0.9+0.44*tail),S*0.4*tail+wag);
 ctx.quadraticCurveTo(-S*1.12,S*0.24+wag,-S*0.9,S*0.1+wag*0.5);
 ctx.closePath(); ctx.fill();
 ctx.strokeStyle='#18241c66'; ctx.lineWidth=Math.max(1,S*0.016);
 for(let i=0;i<6;i++){ // tail rays
  ctx.beginPath(); ctx.moveTo(-S*0.94,wag*0.5);
  ctx.quadraticCurveTo(-S*1.2,wag+(i-2.5)*S*0.09,
   -S*(1.3+(i<2?0.16:0)),wag+(i-2.5)*S*0.17); ctx.stroke();
 }
 const body=()=>{
  ctx.beginPath(); ctx.moveTo(-S*0.96,wag*0.45);
  ctx.quadraticCurveTo(-S*0.6,-S*0.36+bend,-S*0.05,-S*0.42);
  ctx.quadraticCurveTo(S*0.48,-S*0.44,S*0.86,-S*0.24);
  ctx.quadraticCurveTo(S*1.08,-S*0.1,S*1.14,S*0.01);
  ctx.quadraticCurveTo(S*0.98,S*0.1,S*0.82,S*0.16);
  ctx.quadraticCurveTo(S*0.45,S*0.4,-S*0.1,S*0.41);
  ctx.quadraticCurveTo(-S*0.68,S*0.37+bend,-S*0.96,S*0.12+wag*0.45);
  ctx.closePath();
 };
 ctx.save(); ctx.translate(S*0.035,S*0.1); body(); // underside plane
 ctx.fillStyle=mythic?'#222c1e':`hsl(${hue} 34% 15%)`; ctx.fill(); ctx.restore();
 const grad=ctx.createLinearGradient(0,-S*0.46,0,S*0.46);
 grad.addColorStop(0,back); grad.addColorStop(0.3,flank);
 grad.addColorStop(0.62,low); grad.addColorStop(0.86,belly);
 grad.addColorStop(1,mythic?'#f2f0dc':`hsl(${hue} 46% 86%)`);
 body(); ctx.fillStyle=grad; ctx.fill();
 ctx.save(); body(); ctx.clip();
 const pattern=species?.pattern||'mottle';
 for(let i=0;i<130;i++){
  const px=-S+((i*73)%200)/100*S, py=-S*0.42+((i*41)%80)/100*S;
  ctx.fillStyle=i%3?'#14201829':'#f0f4dc21'; ctx.beginPath();
  if(pattern==='bars'&&i<42) ctx.ellipse(-S*0.72+(i%7)*S*0.24,py,S*0.035,S*0.16,0.25,0,7);
  else if(pattern==='stripe'&&i<36) ctx.ellipse(px,(i%3-1)*S*0.13,S*0.09,S*0.018,0,0,7);
  else if(pattern==='bands'&&i<48) ctx.ellipse(-S*0.8+(i%8)*S*0.23,py,S*0.05,S*0.13,-0.2,0,7);
  else if(pattern==='spots'&&i<72) ctx.arc(px,py,S*(0.025+(i%4)*0.008),0,7);
  else ctx.ellipse(px,py,S*(0.02+(i%5)*0.008),S*0.014,0.4,0,7);
  ctx.fill();
 }
 const facets=[['#fff0c82e',-0.95,-0.4,-0.3,-0.44,-0.5,0.02,-0.96,0.1],
  ['#ffffff1f',-0.3,-0.44,0.34,-0.42,0.14,0,-0.5,0.02],
  ['#0a181433',0.34,-0.42,0.92,-0.2,0.68,0.14,0.14,0],
  ['#ffffff1a',-0.5,0.02,0.14,0,0.28,0.4,-0.52,0.36],
  ['#0a181421',0.14,0,0.68,0.14,0.42,0.4,0.28,0.4]];
 for(const f of facets){
  ctx.fillStyle=f[0]; ctx.beginPath();
  ctx.moveTo(f[1]*S,f[2]*S); ctx.lineTo(f[3]*S,f[4]*S);
  ctx.lineTo(f[5]*S,f[6]*S); ctx.lineTo(f[7]*S,f[8]*S);
  ctx.closePath(); ctx.fill();
 }
 if(form?.pattern==='flash'){
  ctx.fillStyle='#fff0be38'; ctx.beginPath();
  ctx.ellipse(S*0.08,-S*0.12,S*0.82,S*0.2,-0.08,0,7); ctx.fill();
 }
 if(form&&form.stripes){
  ctx.strokeStyle=form.pattern==='flash'?'#fff0bebf':'#121e1a80';
  ctx.lineWidth=Math.max(1.6,S*0.035);
  for(let i=0;i<form.stripes;i++){
   const px=-S*0.55+i*S*0.26;
   ctx.beginPath(); ctx.moveTo(px,-S*0.34);
   ctx.quadraticCurveTo(px+S*0.08,0,px,S*0.34); ctx.stroke();
   if(form.pattern==='scars'){ ctx.beginPath(); ctx.moveTo(px+S*0.05,-S*0.2);
    ctx.lineTo(px-S*0.04,S*0.12); ctx.stroke(); }
  }
 }
 if(form?.pattern==='veil'){
  const veil=ctx.createLinearGradient(-S,0,S,0);
  veil.addColorStop(0,'#10182c66'); veil.addColorStop(0.65,'#26365c38');
  veil.addColorStop(1,'#10182c59'); ctx.fillStyle=veil;
  ctx.fillRect(-S,-S*0.46,S*2.2,S*0.92);
 }
 const shine=form?form.shine:0.35, rim=ruleById('world-fish').rim;
 ctx.lineCap='round';
 ctx.strokeStyle=`rgba(255,246,214,${0.2+shine*0.45+rim*0.22})`;
 ctx.lineWidth=Math.max(2,S*(0.035+shine*0.04));
 ctx.beginPath(); ctx.moveTo(-S*0.78,-S*0.3+bend);
 ctx.quadraticCurveTo(S*0.05,-S*0.47,S*0.86,-S*0.22); ctx.stroke();
 ctx.strokeStyle='#ffcd9659'; ctx.lineWidth=Math.max(1.4,S*0.02);
 ctx.beginPath(); ctx.moveTo(-S*0.7,S*0.3+bend);
 ctx.quadraticCurveTo(S*0.1,S*0.44,S*0.8,S*0.16); ctx.stroke();
 ctx.restore();
 const finScale=bodyShape[3];
 ctx.fillStyle=fin; ctx.beginPath();
 ctx.moveTo(-S*0.52,-S*0.34);
 ctx.quadraticCurveTo(-S*0.3,-S*(0.34+0.32*finScale),-S*0.02,-S*(0.34+0.28*finScale));
 ctx.quadraticCurveTo(S*0.1,-S*0.44,S*0.02,-S*0.36);
 ctx.closePath(); ctx.fill();
 ctx.strokeStyle='#14221c73'; ctx.lineWidth=Math.max(1,S*0.016);
 for(let i=0;i<6;i++){
  ctx.beginPath(); ctx.moveTo(-S*0.44+i*S*0.09,-S*0.36);
  ctx.lineTo(-S*0.32+i*S*0.07,-S*0.6); ctx.stroke();
 }
 for(const [fill,pts] of [[finL,[[0.44,0.14],[0.08,0.56],[-0.14,0.62],[0.14,0.3],[0.3,0.1]]],
   [fin,[[-0.08,0.38],[-0.3,0.64],[0.1,0.42]]],
   [fin,[[-0.62,0.3],[-0.84,0.52],[-0.44,0.38]]]]){
  ctx.fillStyle=fill; ctx.beginPath(); ctx.moveTo(pts[0][0]*S,pts[0][1]*S);
  for(const p of pts.slice(1)) ctx.lineTo(p[0]*S,p[1]*S);
  ctx.closePath(); ctx.fill();
 }
 if(mythic){ // scutes: dorsal, lateral, ventral rows
  for(const [rowY,n,x0,s0] of [[-0.33,8,-0.82,0.068],[0.02,7,-0.72,0.05],[0.34,6,-0.6,0.042]]){
   for(let i=0;i<n;i++){
    const px=(x0+i*0.22)*S, mid=Math.abs(i-(n-1)/2);
    const py=rowY*S+mid*S*0.008, s=S*(s0-mid*0.005);
    ctx.fillStyle='#e2e8d0eb'; ctx.beginPath();
    ctx.moveTo(px,py-s); ctx.lineTo(px+s*1.45,py);
    ctx.lineTo(px,py+s); ctx.lineTo(px-s*1.45,py);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle='#48564099'; ctx.beginPath();
    ctx.moveTo(px,py-s); ctx.lineTo(px+s*1.4,py); ctx.lineTo(px,py);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle='#fffaf0e6'; ctx.beginPath();
    ctx.arc(px-s*0.3,py-s*0.35,Math.max(1,s*0.22),0,7); ctx.fill();
   }
  }
  ctx.strokeStyle='#344030d9'; ctx.lineCap='round';
  for(let i=0;i<4;i++){ // barbels
   ctx.lineWidth=Math.max(1.4,S*0.02);
   ctx.beginPath(); ctx.moveTo(S*(0.86+i*0.05),S*0.1);
   ctx.quadraticCurveTo(S*(0.8+i*0.05),S*0.3,
    S*(0.72+i*0.06)+Math.sin(time*5+i)*2,S*0.44); ctx.stroke();
  }
 }
 ctx.strokeStyle='#101c188c'; ctx.lineWidth=Math.max(1.6,S*0.03); // gill
 ctx.beginPath(); ctx.moveTo(S*0.6,-S*0.34);
 ctx.quadraticCurveTo(S*0.44,0,S*0.6,S*0.3); ctx.stroke();
 ctx.strokeStyle='#ffe6be66'; ctx.lineWidth=Math.max(1.2,S*0.018);
 ctx.beginPath(); ctx.moveTo(S*0.64,-S*0.32);
 ctx.quadraticCurveTo(S*0.49,0,S*0.64,S*0.28); ctx.stroke();
 for(const [ex,ey,r,c] of [[0.78,-0.15,0.082,form?.eye||'#f4e9c8'],[0.79,-0.15,0.053,'#10151c'],
   [0.81,-0.18,0.02,'#ffffff']]){
  ctx.fillStyle=c; ctx.beginPath(); ctx.arc(S*ex,S*ey,S*r,0,7); ctx.fill();
 }
 ctx.strokeStyle='#10151cd9'; ctx.lineWidth=Math.max(1.6,S*0.03);
 ctx.beginPath(); ctx.arc(S*0.92,S*0.09,S*0.1,0.4,2.4); ctx.stroke();
 ctx.fillStyle='#f5fcfcd9'; // streaming droplets
 for(let i=0;i<14;i++){
  ctx.beginPath();
  ctx.arc(-S*1.05+i*S*0.15,S*0.44+((i*37)%6)*S*0.06+Math.sin(time*6+i)*2,
   Math.max(1.3,S*0.02),0,7); ctx.fill();
 }
 ctx.restore();
 return {mouthX:x+Math.cos(angle)*S*1.1,mouthY:y+Math.sin(angle)*S*1.1};
}
export function drawFishShadow(ctx, x, y, size){
 ctx.save(); ctx.fillStyle='#0c20306b'; ctx.beginPath();
 ctx.ellipse(x,y,size*1.25,size*0.17,-0.06,0,7); ctx.fill();
 ctx.fillStyle=`rgba(255,214,150,${ruleById('world-fish').reflect*0.55})`;
 ctx.beginPath();
 ctx.ellipse(x+size*0.12,y+3,size*0.95,size*0.1,-0.06,0,7); ctx.fill();
 ctx.restore();
}
export function drawSplash(ctx, x, y, size, time){
 ctx.save(); ctx.lineCap='round';
 const splash=ruleById('feel-splash');
 ctx.fillStyle='rgba(240,250,248,0.28)'; ctx.beginPath();
 ctx.ellipse(x,y+3,size*0.82,size*0.17,0,0,7); ctx.fill();
 ctx.strokeStyle='rgba(250,253,252,0.75)'; ctx.lineWidth=2;
 ctx.beginPath(); ctx.ellipse(x,y+2,size*0.66,size*0.13,0,Math.PI*1.05,Math.PI*1.95);
 ctx.stroke();
 const drops=Math.round(splash.drops*0.7);
 for(let i=0;i<drops;i++){
  const a=-Math.PI*(0.1+i/(drops+1)*0.8);
  const len=size*splash.crown*(0.3+((i*37)%10)/16)*(0.92+Math.sin(time*6+i)*0.08);
  const ex=x+Math.cos(a)*len, ey=y+Math.sin(a)*len*0.72;
  ctx.strokeStyle='rgba(245,252,252,0.5)'; ctx.lineWidth=1.7;
  ctx.beginPath(); ctx.moveTo(x+Math.cos(a)*size*0.3,y-2);
  ctx.quadraticCurveTo(x+Math.cos(a)*len*0.7,y+Math.sin(a)*len*0.62,ex,ey);
  ctx.stroke();
  ctx.fillStyle='rgba(250,253,253,0.92)'; ctx.beginPath();
  ctx.arc(ex,ey,1.5+(i%3)*0.7,0,7); ctx.fill();
 }
 for(const [r,a] of [[1.0,0.5],[1.42,0.3],[1.85,0.16]].slice(0,splash.rings)){
  ctx.strokeStyle=`rgba(245,252,252,${a})`; ctx.lineWidth=1.9;
  ctx.beginPath(); ctx.ellipse(x,y+5,size*r,size*r*0.2,0,0,7); ctx.stroke();
 }
 ctx.restore();
}
