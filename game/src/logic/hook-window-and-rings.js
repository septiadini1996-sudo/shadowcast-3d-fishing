import { baitByKey } from '../data/baits-gear-and-shop.js';
import { ruleById } from '../systems/all-systems-registry.js';
// Reading the rings in real time: the ring phase advances millisecond by
// millisecond, each ring owns an 850ms segment, and HOOK is judged by the
// signed offset from the strike ring's centre against the printed window.
export const RING_PERIOD_MS = 850;
export function strikeRing(species){
  if (species.depth >= ruleById('dec-ring3').depth) return 3;
  if (species.depth >= ruleById('dec-ring2').depth) return 2;
  return 1;
}
export function ringAtPhase(phaseMs){
  return Math.floor(((phaseMs % (RING_PERIOD_MS * 3)) + RING_PERIOD_MS * 3)
    % (RING_PERIOD_MS * 3) / RING_PERIOD_MS) + 1;
}
export function hookOffsetMs(phaseMs, species){
  const cycle = RING_PERIOD_MS * 3;
  const phase = ((phaseMs % cycle) + cycle) % cycle;
  const centre = (strikeRing(species) - 0.5) * RING_PERIOD_MS;
  let offset = phase - centre;
  if (offset > cycle / 2) offset -= cycle;
  if (offset < -cycle / 2) offset += cycle;
  return Math.round(offset);
}
export function hookWindow(species, form, lure, baitKey, weather, windowBonus = 0){
  let ms = 628 - species.rarity * 55 + lure.window + weather.window
    + form.window + windowBonus;
  if (baitKey && species.bait === baitKey) ms += baitByKey(baitKey).window;
  return Math.max(180, Math.round(ms));
}
export function judgeHook(ring, species, offsetMs, windowMs){
  if (ring !== strikeRing(species)) return { ok:false, why:'wrong ring' };
  if (Math.abs(offsetMs) > windowMs / 2) return { ok:false, why:'late hands' };
  return { ok:true, why:Math.abs(offsetMs) < windowMs / 6 ? 'perfect read' : 'clean hook' };
}
export function junkOnFailedCast(rng){
  return rng() < 0.5
    ? { name:'OLD SANDAL', gold:ruleById('feel-sandal').gold, note:'hooked by the strap' }
    : { name:'LAKE WEED', gold:ruleById('feel-weed').gold, note:'a green wig, no fish' };
}
