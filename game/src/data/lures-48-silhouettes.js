import { ruleById } from '../systems/all-systems-registry.js';
// 48 lures: twelve bodies in four silhouettes. Silhouette reach/window come
// from the gear system rules; each body adds its own flash hue, weight and
// price, so bodies differ in the water and in the codex, not only in name.
export const LURE_BODIES = ['Ember','Frog','Minnow','Spoon','Dart','Moth',
  'Cricket','Shad','Beetle','Prawn','Leech','Wasp'];
const SHAPE_ROWS = [
  ['dart','Dart','minnow'], ['frog','Frog','corn'],
  ['moth','Moth','fly'], ['shad','Shad','shad'],
];
export const LURE_SHAPES = SHAPE_ROWS.map(([key, label, draws]) => {
  const rule = ruleById('lure-' + key);
  return { key, label, draws, reach:rule.reach, window:rule.window };
});
export const LURES = LURE_BODIES.flatMap((body, bi) => LURE_SHAPES.map((shape, si) => ({
  id:body.toLowerCase() + '-' + shape.key,
  name:body + ' ' + shape.label, body, shape:shape.key, draws:shape.draws,
  reach:shape.reach + (bi % 3),
  window:shape.window + ((bi * 7 + si * 5) % 17) - 8,
  flash:(bi * 31 + si * 47) % 360,
  weight:6 + ((bi * 3 + si * 2) % 9),
  price:8 + bi * 2 + si * 3,
})));
export function lureByName(name){ return LURES.find(l => l.name === name) || LURES[0]; }
