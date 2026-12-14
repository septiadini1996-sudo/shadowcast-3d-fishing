import { SPOT_SYSTEMS } from './spots/spot-systems-registry.js';
import { WEATHER_SYSTEMS } from './weather/weather-systems-registry.js';
import { GEAR_SYSTEMS } from './gear/gear-systems-registry.js';
import { FEEL_SYSTEMS } from './feel/feel-systems-registry.js';
import { DECISION_SYSTEMS } from './decision/decision-systems-registry.js';
import { ECONOMY_SYSTEMS } from './economy/economy-systems-registry.js';
import { WORLD_SYSTEMS } from './world/world-systems-registry.js';
import { SPECIES_SYSTEMS } from './species/species-systems-registry.js';
// 120 rule systems; each category names its real consumer.
const CONSUMERS = {
  spots:'data/spots+logic/shadow+world3d/shore',
  weather:'data/weather+logic/shadow+world3d/sky-water',
  gear:'data/gear-lures+logic/fight+world3d/lure',
  feel:'world3d renderer+hud/gauge',
  decision:'logic/plan+hook+fight+economy',
  economy:'logic/economy+scenes/ledger+hud/top-bar',
  world:'world3d renderer+camera',
  species:'data/catalogue+logic/tip+world3d/fish+codex',
};
function tag(category, list){
  return list.map(mod => ({ ...mod, category, consumer:CONSUMERS[category] }));
}
export const SYSTEMS = [
  ...tag('spots', SPOT_SYSTEMS), ...tag('weather', WEATHER_SYSTEMS),
  ...tag('gear', GEAR_SYSTEMS), ...tag('feel', FEEL_SYSTEMS),
  ...tag('decision', DECISION_SYSTEMS), ...tag('economy', ECONOMY_SYSTEMS),
  ...tag('world', WORLD_SYSTEMS), ...tag('species', SPECIES_SYSTEMS),
];
const BY_ID = new Map(SYSTEMS.map(s => [s.rule.id, s]));
export function systemById(id){ return BY_ID.get(id); }
export function ruleById(id){ const s = BY_ID.get(id); return s ? s.rule : {}; }
export function systemsIn(category){ return SYSTEMS.filter(s => s.category === category); }
export function applySystem(id, ctx){
  const system = BY_ID.get(id);
  if (!system) return { ...ctx };
  return { ...system.apply({ ...ctx }), lastSystem:id, consumer:system.consumer };
}
export function applySystems(ids, ctx){
  let current = { ...ctx };
  for (const id of ids) current = applySystem(id, current);
  return current;
}
export function runAllSystems(ctx){
  let current = { ...ctx };
  for (const system of SYSTEMS) current = system.apply(current);
  return current;
}
export function systemLabels(){ return SYSTEMS.map(s => s.rule.label); }
