// Deterministic seeded random so replays and screenshots are identical.
export function makeRng(seed){
  let s = (seed >>> 0) || 1;
  return function next(){
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
export function rngRange(rng, low, high){ return low + rng() * (high - low); }
export function rngPick(rng, rows){ return rows[Math.floor(rng() * rows.length) % rows.length]; }
export function hashText(text){
  let h = 2166136261;
  for (const ch of text){ h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
