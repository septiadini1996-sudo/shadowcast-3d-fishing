// Synthesized lake ambience and cues; starts on first interaction, toggleable.
let ctx = null;
let master = null;
export function ensureAudio(state){
  if (!state.sound || ctx) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.16;
  master.connect(ctx.destination);
  ambientPad();
}
function tone(freq, dur, type, gain, slideTo){
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type; osc.frequency.value = freq;
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + dur);
  g.gain.setValueAtTime(gain, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  osc.connect(g); g.connect(master);
  osc.start(); osc.stop(ctx.currentTime + dur);
}
function ambientPad(){
  tone(196, 6, 'sine', 0.05, 185);
  tone(294, 6, 'sine', 0.03, 277);
  setTimeout(() => { if (ctx) ambientPad(); }, 5800);
}
export function cue(name, state){
  if (!state.sound) return;
  ensureAudio(state);
  if (name === 'cast') tone(520, 0.35, 'sine', 0.12, 180);
  if (name === 'bite'){ tone(880, 0.16, 'square', 0.07); setTimeout(() => tone(1174, 0.2, 'square', 0.07), 120); }
  if (name === 'hook') tone(330, 0.3, 'triangle', 0.16, 660);
  if (name === 'splash') tone(240, 0.4, 'sawtooth', 0.05, 90);
  if (name === 'coin'){ tone(988, 0.14, 'square', 0.06); setTimeout(() => tone(1318, 0.22, 'square', 0.06), 110); }
  if (name === 'snap') tone(1400, 0.12, 'sawtooth', 0.1, 220);
}
