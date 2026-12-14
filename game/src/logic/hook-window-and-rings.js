import { baitByKey } from '../data/baits-gear-and-shop.js';
// Reading the rings: shallow fish strike ring 1, deep fish wait for ring 2 or 3.
export function strikeRing(species){ return species.depth >= 24 ? 3 : species.depth >= 14 ? 2 : 1; }
export function hookWindow(species, form, lure, baitKey, weather){
  let ms = 620 - species.rarity * 55 + lure.window + weather.window + form.window;
  if (species.bait === baitKey) ms += baitByKey(baitKey).window;
  return Math.max(180, Math.round(ms));
}
export function judgeHook(ring, species, offsetMs, windowMs){
  if (ring !== strikeRing(species)) return { ok:false, why:'wrong ring' };
  if (Math.abs(offsetMs) > windowMs / 2) return { ok:false, why:'late hands' };
  return { ok:true, why: Math.abs(offsetMs) < windowMs / 6 ? 'perfect read' : 'clean hook' };
}
export function junkOnFailedCast(rng){
  return rng() < 0.5
    ? { name:'OLD SANDAL', gold:0, note:'hooked by the strap' }
    : { name:'LAKE WEED', gold:0, note:'a green wig, no fish' };
}
