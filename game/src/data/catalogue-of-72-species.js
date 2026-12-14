import { SHALLOW_SPECIES } from './species-shallows.js';
import { RIVER_SPECIES } from './species-river.js';
import { DEEP_SPECIES } from './species-deep.js';
import { NIGHT_SPECIES } from './species-night.js';
import { RARE_SPECIES } from './species-rare.js';
import { MARSH_SPECIES } from './species-marsh.js';
import { ruleById } from '../systems/all-systems-registry.js';
// The 72 species. Habitat depth/count come from the species system rules and
// bias where each family rises; hue and favourite bait ride into the mesh
// and the hook window.
const HABITATS = [
  ['Shallows','sp-shallows',SHALLOW_SPECIES], ['River Mouth','sp-river',RIVER_SPECIES],
  ['Deep Basin','sp-deep',DEEP_SPECIES], ['Night Water','sp-night',NIGHT_SPECIES],
  ['Rare Water','sp-rare',RARE_SPECIES], ['Marsh','sp-marsh',MARSH_SPECIES],
];
export const SPECIES = HABITATS.flatMap(([habitat, ruleId, rows]) => {
  const rule = ruleById(ruleId);
  return rows.slice(0, rule.count).map((r, i) => ({
    id:habitat.toLowerCase().replaceAll(' ', '-') + '-' + i,
    name:r[0], rarity:r[1], depth:r[2], bait:r[3], price:r[4], hue:r[5],
    habitat, habitatDepth:rule.depth,
  }));
});
export const MYTHIC = SPECIES.find(s => s.rarity === ruleById('feel-mythic').stars);
export function speciesByName(name){ return SPECIES.find(s => s.name === name); }
export function speciesNearDepth(depth){
  return [...SPECIES].sort((a, b) => Math.abs(a.depth - depth) - Math.abs(b.depth - depth));
}
