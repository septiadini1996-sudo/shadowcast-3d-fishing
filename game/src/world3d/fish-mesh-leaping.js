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
 for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(-S*0.94,wag*0.5);
  ctx.quadraticCurveTo(-S*1.2,wag+(i-2.5)*S*0.09,-S*(1.3+(i<2?0.16:0)),wag+(i-2.5)*S*0.17);ctx.stroke();}
 const body=()=>{ctx.beginPath();ctx.moveTo(-S*.96,wag*.45);
  ctx.quadraticCurveTo(-S*.6,-S*.36+bend,-S*.05,-S*.42);
  ctx.quadraticCurveTo(S*.48,-S*.44,S*.86,-S*.24);ctx.quadraticCurveTo(S*1.08,-S*.1,S*1.14,S*.01);
  ctx.quadraticCurveTo(S*.98,S*.1,S*.82,S*.16);ctx.quadraticCurveTo(S*.45,S*.4,-S*.1,S*.41);
  ctx.quadraticCurveTo(-S*.68,S*.37+bend,-S*.96,S*.12+wag*.45);ctx.closePath();};
 ctx.save();ctx.translate(S*0.035,S*0.1);body();
 ctx.fillStyle=mythic?'#222c1e':`hsl(${hue} 34% 15%)`;ctx.fill();ctx.restore();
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
 const facets=[['#fff0c82e',-0.95,-0.4,-0.3,-0.44,-0.5,0.02,-0.96,0.1],['#ffffff1f',-0.3,-0.44,0.34,-0.42,0.14,0,-0.5,0.02],['#0a181433',0.34,-0.42,0.92,-0.2,0.68,0.14,0.14,0],['#ffffff1a',-0.5,0.02,0.14,0,0.28,0.4,-0.52,0.36],['#0a181421',0.14,0,0.68,0.14,0.42,0.4,0.28,0.4]];
 for(const f of facets){ctx.fillStyle=f[0];ctx.beginPath();ctx.moveTo(f[1]*S,f[2]*S);
  ctx.lineTo(f[3]*S,f[4]*S);ctx.lineTo(f[5]*S,f[6]*S);ctx.lineTo(f[7]*S,f[8]*S);ctx.closePath();ctx.fill();}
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
 const fishRule=ruleById('world-fish');
 const shine=form?form.shine:0.35, rim=fishRule.rim;
 const wet=ctx.createLinearGradient(-S,-S*0.46,S,S*0.46);
 wet.addColorStop(0,`rgba(255,214,150,${fishRule.wet*0.24})`);
 wet.addColorStop(0.48,'rgba(255,255,255,0)');
 wet.addColorStop(1,`rgba(18,48,58,${fishRule.atmosphere})`);
 ctx.fillStyle=wet; ctx.fillRect(-S,-S*0.48,S*2.2,S*0.96);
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
 if(mythic){
  for(const [rowY,n,x0,s0] of [[-0.33,8,-0.82,0.068],[0.02,7,-0.72,0.05],[0.34,6,-0.6,0.042]]){
   for(let i=0;i<n;i++){const px=(x0+i*0.22)*S,mid=Math.abs(i-(n-1)/2);
    const py=rowY*S+mid*S*0.008,s=S*(s0-mid*0.005);
    ctx.fillStyle='#d7dec4c9';ctx.beginPath();ctx.moveTo(px,py-s);ctx.lineTo(px+s*1.45,py);
    ctx.lineTo(px,py+s);ctx.lineTo(px-s*1.45,py);ctx.closePath();ctx.fill();
    ctx.fillStyle='#48564099';ctx.beginPath();ctx.moveTo(px,py-s);ctx.lineTo(px+s*1.4,py);ctx.lineTo(px,py);ctx.closePath();ctx.fill();
    ctx.fillStyle='#fffaf0e6';ctx.beginPath();ctx.arc(px-s*0.3,py-s*0.35,Math.max(1,s*0.22),0,7);ctx.fill();}
  }
  ctx.strokeStyle='#344030d9'; ctx.lineCap='round';
  for(let i=0;i<4;i++){
   ctx.lineWidth=Math.max(1.4,S*0.02);
   ctx.beginPath(); ctx.moveTo(S*(0.86+i*0.05),S*0.1);
   ctx.quadraticCurveTo(S*(0.8+i*0.05),S*0.3,
    S*(0.72+i*0.06)+Math.sin(time*5+i)*2,S*0.44); ctx.stroke();
  }
 }
 ctx.strokeStyle='#101c188c'; ctx.lineWidth=Math.max(1.6,S*0.03);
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
 ctx.restore();
 return {mouthX:x+Math.cos(angle)*S*1.1,mouthY:y+Math.sin(angle)*S*1.1};
}
export function drawFishShadow(ctx, x, y, size){
 const rule=ruleById('world-fish');
 ctx.save(); ctx.fillStyle=`rgba(8,30,42,${rule.shadow})`; ctx.beginPath();
 ctx.ellipse(x,y,size*1.25,size*0.17,-0.06,0,7); ctx.fill();
 ctx.fillStyle=`rgba(255,214,150,${ruleById('world-fish').reflect*0.55})`;
 ctx.beginPath();
 ctx.ellipse(x+size*0.12,y+3,size*0.95,size*0.1,-0.06,0,7); ctx.fill();
 ctx.restore();
}
export function waterEnergy(age){ return Math.exp(-Math.max(0,age)*1.45); }
export function drawWaterEvent(ctx,x,y,size,age,strength=1){
 if(age<0||age>3.2) return;
 const rule=ruleById('feel-splash'), ease=1-Math.exp(-age*2.4);
 const settle=Math.exp(-age*rule.settle), wake=rule.wake;
 ctx.save(); ctx.lineCap='round';
 for(let i=0;i<4;i++){
  const local=age-i*0.24; if(local<0) continue;
  const grow=1-Math.exp(-local*1.65), r=size*(0.42+grow*(1.55+i*0.34));
  const alpha=strength*(0.68-i*0.12)*Math.exp(-local*rule.settle)
   *(0.72+wake*0.28);
  ctx.strokeStyle=`rgba(244,252,250,${alpha})`;
  ctx.lineWidth=Math.max(1,2.7-i*0.4-grow*0.7);
  ctx.beginPath(); ctx.ellipse(x,y+4+i*2,r,r*0.19,0,0,7); ctx.stroke();
 }
 const crown=Math.sin(Math.min(age/0.72,1)*Math.PI)*strength;
 if(crown>0.03){
  ctx.strokeStyle=`rgba(250,253,252,${0.8*crown})`; ctx.lineWidth=2.2;
  ctx.beginPath();
  ctx.ellipse(x,y+1,size*(0.48+ease*0.34),size*0.11*(0.6+crown),
   0,Math.PI*1.04,Math.PI*1.96); ctx.stroke();
 }
 const drops=Math.round(rule.drops*0.72*strength);
 for(let i=0;i<drops;i++){
  const seed=(i*37%13)/13, delay=seed*0.1, t=age-delay;
  if(t<0||t>1.05) continue;
  const vx=(i/(drops-1)-0.5)*size*1.55;
  const vy=-size*rule.crown*(0.72+seed*0.62)*strength;
  const px=x+vx*t, py=y+vy*t+size*1.72*t*t;
  if(py>y+7) continue;
  const alpha=Math.max(0,0.92-t*0.72)*strength;
  ctx.strokeStyle=`rgba(238,250,250,${alpha*0.5})`; ctx.lineWidth=1.25;
  ctx.beginPath(); ctx.moveTo(px-vx*0.045,py-(vy+size*3.44*t)*0.045);
  ctx.lineTo(px,py); ctx.stroke();
  ctx.fillStyle=`rgba(252,254,253,${alpha})`; ctx.beginPath();
  ctx.arc(px,py,1.15+(i%3)*0.55,0,7); ctx.fill();
 }
 ctx.restore();
}
export function drawSplash(ctx,x,y,size,time){
 drawWaterEvent(ctx,x,y,size,time%2.8,0.9);
}
