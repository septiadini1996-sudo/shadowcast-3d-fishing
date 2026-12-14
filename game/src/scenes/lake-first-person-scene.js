import { cameraAt, project } from '../world3d/first-person-camera.js';
import { drawSky, drawBirds } from '../world3d/sky-sun-and-mountains.js';
import { drawWater } from '../world3d/water-plane-perspective.js';
import { drawPineShore, drawReedsAndLilies } from '../world3d/pine-shore-and-reeds.js';
import { drawShadowStrike, drawLure } from '../world3d/shadow-strike-on-water.js';
import { drawFish, drawFishShadow, drawSplash } from '../world3d/fish-mesh-leaping.js';
import { drawBoatBow } from '../world3d/boat-bow-foreground.js';
import { drawRodAndLine } from '../world3d/rod-reel-and-line.js';
import { shadowTip } from '../logic/shadow-length-from-sun.js';
import { ruleById } from '../systems/all-systems-registry.js';
// One first-person lake restaged per moment. Painter order far to near:
// sky, reflective water, pine shore, shadow, reeds, fish, bow, rod,
// blurred foreground reeds.
export function drawLake(ctx, state, moment){
  const cam = cameraAt(state.time, state.phase);
  drawSky(ctx, state.hour, state.weather); drawBirds(ctx, state.time);
  drawWater(ctx, cam, state.hour, state.time);
  drawPineShore(ctx, cam, state.spot.kind);
  const tip = shadowTip(state.hour, state.spot, state.weather, state.lure, state.gearReach);
  const { lure, tipPoint } = drawShadowStrike(ctx, cam, tip, state.time,
    moment === 'bite' ? state.ring : 3);
  drawReedsAndLilies(ctx, cam, state.time, state.spot.kind);
  const lurePx = drawLure(ctx, cam, lure, state.lure);
  const tipPx = project(cam, tipPoint.x, 0, tipPoint.z); tipPx.y += 14;
  let target = lurePx;
  if (moment === 'fight' && state.pending){
    const fishX = tipPx.x + 18, fishY = tipPx.y - 88 + Math.sin(state.time * 2.1) * 10;
    drawFishShadow(ctx, fishX - 6, tipPx.y + 10, 92);
    ctx.save(); ctx.globalAlpha = 0.3; // squashed mirrored reflection
    ctx.translate(fishX, tipPx.y + 16); ctx.scale(1, -0.34);
    ctx.translate(-fishX, -(tipPx.y + 16));
    drawFish(ctx, fishX, tipPx.y + 16 + (tipPx.y - fishY) * 0.34, 88,
      state.pending.species, 0.16, state.time, state.pending.form);
    ctx.restore();
    drawSplash(ctx, tipPx.x + 2, tipPx.y + 6, 58, state.time);
    const mouth = drawFish(ctx, fishX, fishY, 88, state.pending.species,
      -0.18, state.time, state.pending.form);
    target = { x:mouth.mouthX, y:mouth.mouthY };
    drawSplash(ctx, fishX - 112, tipPx.y + 10, 38, state.time + 2);
  }
  if (moment === 'bite'){
    const dip = Math.sin(state.time * 6) * 5;
    drawSplash(ctx, tipPx.x, tipPx.y + 4, 34, state.time);
    ctx.save();
    for (const [dy, r, c] of [[-8,10,'#e2543e'],[-14,5.5,'#ffffff']]){
      ctx.fillStyle = c; ctx.beginPath();
      ctx.arc(tipPx.x, tipPx.y + dy + dip, r, 0, 7); ctx.fill();
    }
    ctx.restore();
    target = { x:tipPx.x, y:tipPx.y - 10 + dip };
  }
  drawBoatBow(ctx, state.time);
  drawRodAndLine(ctx, target,
    moment === 'fight' && state.fight ? state.fight.tension : 22, state.time);
  drawForegroundReeds(ctx, state.time);
  return { tip, tipPx, lurePx };
}
function drawForegroundReeds(ctx, time){
  const sway = ruleById('feel-reeds').amp;
  ctx.save(); ctx.lineCap = 'round';
  for (const side of [0, 1]) for (let i = 0; i < 6; i++){
    const baseX = side ? 1024 - i * 13 : i * 13;
    const lean = (side ? -1 : 1) * (26 + i * 9)
      + Math.sin(time * 1.2 + i * 1.7 + side * 3) * sway * 60;
    ctx.strokeStyle = `rgba(24,48,34,${0.34 + i * 0.05})`;
    ctx.lineWidth = 9 - i; ctx.beginPath();
    ctx.moveTo(baseX, 646);
    ctx.quadraticCurveTo(baseX + lean * 0.4, 470, baseX + lean, 300 + i * 26);
    ctx.stroke();
    if (i % 2 === 0){
      ctx.fillStyle = 'rgba(96,64,36,0.55)'; ctx.beginPath();
      ctx.ellipse(baseX + lean, 292 + i * 26, 6, 20, lean / 220, 0, 7); ctx.fill();
    }
  }
  ctx.restore();
}
