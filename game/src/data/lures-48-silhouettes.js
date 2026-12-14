// 48 lures: twelve bodies in four silhouettes. Silhouette changes which species rise.
export const LURE_BODIES = ['Ember','Frog','Minnow','Spoon','Dart','Moth','Cricket','Shad','Beetle','Prawn','Leech','Wasp'];
export const LURE_SHAPES = [
  { key:'dart', label:'Dart', reach:3, window:-30, draws:'minnow' },
  { key:'frog', label:'Frog', reach:1, window:40, draws:'corn' },
  { key:'moth', label:'Moth', reach:0, window:70, draws:'fly' },
  { key:'shad', label:'Shad', reach:2, window:0, draws:'shad' },
];
export const LURES = LURE_BODIES.flatMap((body,bi) => LURE_SHAPES.map((shape,si) => ({
  id: body.toLowerCase() + '-' + shape.key,
  name: body + ' ' + shape.label, body, shape: shape.key,
  reach: shape.reach + (bi % 3), window: shape.window + si * 5,
  draws: shape.draws, price: 8 + bi * 2 + si * 3,
})));
export function lureByName(name){ return LURES.find(l => l.name === name) || LURES[0]; }
