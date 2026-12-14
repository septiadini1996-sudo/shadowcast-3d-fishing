import { createState, snapshotState } from './core/game-state.js';
import { drawCover } from './scenes/cover-shadow-strike-fight.js';
import { drawBite } from './scenes/bite-read-the-rings.js';
import { drawLedger } from './scenes/ledger-shop-day-worth.js';
import { drawCodex } from './scenes/codex-visible-catalogue.js';
import { drawMenu, drawHelp } from './scenes/main-menu-over-lake.js';
import { drawCaught, drawPlan } from './scenes/caught-sell-hold-release.js';
import { applyAction, tickBite } from './logic/player-actions.js';
import { cue, ensureAudio } from './audio/lake-synth-cues.js';
import { SYSTEMS } from './systems/all-systems-registry.js';
import { createLakeRenderer } from './world3d/webgl-lake-renderer.js';
// SHADOWCAST 3D: fish strike the shadow, never the lure.
const canvas = document.getElementById('lake');
const ctx = canvas.getContext('2d');
const lakeRenderer = createLakeRenderer(document.getElementById('gl'),
  () => render());
const params = new URLSearchParams(location.search);
const shot = Number(params.get('shot') || 0);
const state = shot >= 1 && shot <= 4 ? snapshotState(shot) : createState();
if (shot) state.time = 2.35;
let buttons = [];
function render(){
  buttons = [];
  const moment = state.phase === 'bite' || state.phase === 'help' ? 'bite'
    : state.phase === 'fight' || state.phase === 'caught'
      || state.phase === 'menu' ? 'fight' : 'calm';
  state.webgl = lakeRenderer.draw(state, moment);
  ctx.clearRect(0, 0, 1024, 640);
  if (state.phase === 'menu') drawMenu(ctx, state, buttons);
  else if (state.phase === 'help') drawHelp(ctx, state, buttons);
  else if (state.phase === 'codex') drawCodex(ctx, state, buttons);
  else if (state.phase === 'ledger') drawLedger(ctx, state, buttons);
  else if (state.phase === 'bite') drawBite(ctx, state, buttons);
  else if (state.phase === 'caught') drawCaught(ctx, state, buttons);
  else if (state.phase === 'fight') drawCover(ctx, state, buttons);
  else drawPlan(ctx, state, buttons);
}
function act(action){
  ensureAudio(state);
  const sound = applyAction(state, action);
  if (sound) cue(sound, state);
  render();
}
canvas.addEventListener('pointerdown', event => {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * 1024 / rect.width;
  const y = (event.clientY - rect.top) * 640 / rect.height;
  const hit = [...buttons].reverse().find(b => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
  if (hit) act(hit.action);
});
window.addEventListener('keydown', event => {
  const key = event.key.toLowerCase();
  if (key === ' '){
    event.preventDefault();
    if (state.phase === 'bite') act('hook');
    else if (state.phase === 'fight') act('reel');
    else if (state.phase === 'menu') act('start');
    else if (state.phase === 'plan') act('cast');
  }
  if (key === 'e' && state.phase === 'fight') act('ease');
  if (key === 'w' && state.phase === 'plan') act('wait');
  if (key === 'm' && state.phase === 'plan') act('move');
  if (key === 's' && state.phase === 'plan') act('swap');
  if (key === 'c') act('codex');
  if (key === 'l') act('ledger');
  if (key === 'enter' && state.phase === 'ledger') act('next-day');
  if (key === 'escape') act('menu');
});
let last = performance.now();
function frame(now){
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot){
    state.time += dt;
    tickBite(state, dt);
    render();
  }
  requestAnimationFrame(frame);
}
window.addEventListener('resize', () => {
  lakeRenderer.resize();
  render();
});
render();
requestAnimationFrame(frame);
window.__shadowcast = { state, act, systems:SYSTEMS.length,
  webgl:lakeRenderer,
  consumers:[...new Set(SYSTEMS.map(s => s.consumer))] };
