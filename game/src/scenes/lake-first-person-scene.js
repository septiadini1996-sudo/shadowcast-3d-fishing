import { cameraAt, project } from '../world3d/first-person-camera.js';
import { drawSky, drawBirds } from '../world3d/sky-sun-and-mountains.js';
import { drawWater } from '../world3d/water-plane-perspective.js';
import { drawPineShore, drawReedsAndLilies } from '../world3d/pine-shore-and-reeds.js';
import { drawShadowStrike, drawLure } from '../world3d/shadow-strike-on-water.js';
import { drawFish, drawSplash } from '../world3d/fish-mesh-leaping.js';
import { drawBoatBow } from '../world3d/boat-bow-foreground.js';
import { drawRodAndLine } from '../world3d/rod-reel-and-line.js';
import { shadowTip } from '../logic/shadow-length-from-sun.js';
// One first-person lake, restaged per moment: fight, bite, or calm plan water.
export function drawLake(ctx, state, moment){
  const cam = cameraAt(state.time, state.phase);
  drawSky(ctx, state.hour, state.weather);
  drawBirds(ctx, state.time);
  drawPineShore(ctx, cam, state.spot.kind);
  drawWater(ctx, cam, state.hour, state.time);
  const tip = shadowTip(state.hour, state.spot, state.weather, state.lure, state.gearReach);
  const ring = moment === 'bite' ? state.ring : 2;
  const { lure, tipPoint } = drawShadowStrike(ctx, cam, tip, state.time, ring);
  drawReedsAndLilies(ctx, cam, state.time, state.spot.kind);
  const lurePx = drawLure(ctx, cam, lure, state.lure);
  const tipPx = project(cam, tipPoint.x, 0, tipPoint.z);
  let target = lurePx;
  if (moment === 'fight' && state.pending){
    const leap = Math.sin(state.time * 2.1) * 14;
    const fishX = tipPx.x + 18;
    const fishY = tipPx.y - 78 + leap;
    drawSplash(ctx, tipPx.x + 4, tipPx.y + 4, 52, state.time);
    const mouth = drawFish(ctx, fishX, fishY, 96, state.pending.species, -0.16, state.time);
    target = { x:mouth.mouthX, y:mouth.mouthY };
    drawSplash(ctx, fishX - 96, tipPx.y + 6, 34, state.time + 2);
  }
  if (moment === 'bite'){
    const dip = Math.sin(state.time * 6) * 5;
    ctx.save();
    ctx.fillStyle = '#e2543e';
    ctx.beginPath(); ctx.arc(tipPx.x, tipPx.y - 8 + dip, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(tipPx.x, tipPx.y - 13 + dip, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    target = { x:tipPx.x, y:tipPx.y - 10 + dip };
  }
  drawBoatBow(ctx, state.time);
  const tension = state.fight ? state.fight.tension : 24;
  drawRodAndLine(ctx, target, moment === 'fight' ? tension : 22, state.time);
  return { tip, tipPx, lurePx };
}
