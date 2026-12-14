import { SPECIES } from '../data/catalogue-of-72-species.js';
import { FORM_KINDS } from '../data/forms-288-from-72-species.js';
// Fish strike the shadow tip: tip depth, habitat depth, lure silhouette and
// the bait actually eaten pick the species. No bait, no bait bonus.
export function speciesAtTip(tip, lure, baitKey, rng){
  const scored = SPECIES.map(s => {
    let score = Math.abs(s.depth - tip.depth) * 2
      + Math.abs(s.habitatDepth - tip.depth) * 0.35;
    if (baitKey && s.bait === baitKey) score -= 7;
    if (s.bait === lure.draws) score -= 4;
    if (tip.depth >= 26 && s.rarity >= 5) score -= 5;
    if (tip.depth < 14 && s.rarity >= 5) score += 30;
    return { s, score:score + rng() * 3 };
  }).sort((a, b) => a.score - b.score);
  return scored[0].s;
}
export function formAtTip(tip, rng){
  const roll = rng() + Math.max(0, tip.depth - 18) * 0.02;
  if (roll > 1.25) return FORM_KINDS[3];
  if (roll > 1.02) return FORM_KINDS[2];
  if (roll > 0.78) return FORM_KINDS[1];
  return FORM_KINDS[0];
}
export function weightFor(species, form, rng){
  const base = 0.3 + species.rarity * species.rarity * 0.32;
  return Math.round(base * form.stamina * form.bulk * (0.8 + rng() * 0.55) * 10) / 10;
}
