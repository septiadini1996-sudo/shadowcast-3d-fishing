import { systemsIn } from '../systems/all-systems-registry.js';
const KINDS = ['reed','stone','lily','basin','birch','cliff','pine','jetty',
  'silt','heron','dam','willow','gravel','mist','chapel','ferry','otter',
  'pool','sand','alder','moon','wind','still','trench'];
function title(id){
  return id.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
}
export const SPOTS = systemsIn('spots').map((system, i) => ({
  id:system.rule.id, name:title(system.rule.id), kind:KINDS[i],
  shadow:system.rule.shadow, depth:system.rule.depth, price:system.rule.price,
  cover:system.rule.cover ?? 0.45, window:system.rule.window ?? 0,
  hue:system.rule.hue ?? 120 + i * 5, label:system.rule.label,
}));
export function spotByName(name){ return SPOTS.find(s => s.name === name) || SPOTS[0]; }
export function spotById(id){ return SPOTS.find(s => s.id === id) || SPOTS[0]; }
