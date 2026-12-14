import { systemsIn } from '../systems/all-systems-registry.js';
// 24 spots built from the 24 spot-system rules: each rule file is the spot's
// shadow, depth and price, so editing a rule moves the real water.
const KINDS = ['reed','stone','lily','basin','birch','cliff','pine','jetty',
  'silt','heron','dam','willow','gravel','mist','chapel','ferry','otter',
  'pool','sand','alder','moon','wind','still','trench'];
function title(id){
  return id.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
}
export const SPOTS = systemsIn('spots').map((system, i) => ({
  id:system.rule.id, name:title(system.rule.id), kind:KINDS[i],
  shadow:system.rule.shadow, depth:system.rule.depth, price:system.rule.price,
  label:system.rule.label,
}));
export function spotByName(name){ return SPOTS.find(s => s.name === name) || SPOTS[0]; }
export function spotById(id){ return SPOTS.find(s => s.id === id) || SPOTS[0]; }
