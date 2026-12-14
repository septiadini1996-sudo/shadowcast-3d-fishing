import { SHALLOW_SPECIES } from './species-shallows.js';
import { RIVER_SPECIES } from './species-river.js';
import { DEEP_SPECIES } from './species-deep.js';
import { NIGHT_SPECIES } from './species-night.js';
import { RARE_SPECIES } from './species-rare.js';
import { MARSH_SPECIES } from './species-marsh.js';
// The full catalogue of 72 species, each with rarity, tip depth, bait, price and colour.
const HABITATS = [
  ['Shallows',SHALLOW_SPECIES],['River Mouth',RIVER_SPECIES],['Deep Basin',DEEP_SPECIES],
  ['Night Water',NIGHT_SPECIES],['Rare Water',RARE_SPECIES],['Marsh',MARSH_SPECIES],
];
export const SPECIES = HABITATS.flatMap(([habitat,rows]) => rows.map((r,i) => ({
  id: habitat.toLowerCase().replaceAll(' ','-') + '-' + i,
  name: r[0], rarity: r[1], depth: r[2], bait: r[3], price: r[4], hue: r[5], habitat,
})));
export const MYTHIC = SPECIES.find(s => s.rarity === 6);
export function speciesByName(name){ return SPECIES.find(s => s.name === name); }
export function speciesNearDepth(depth){
  return [...SPECIES].sort((a,b) => Math.abs(a.depth-depth) - Math.abs(b.depth-depth));
}
