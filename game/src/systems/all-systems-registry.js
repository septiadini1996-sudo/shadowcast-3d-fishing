import { SPOT_SYSTEMS } from './spots/spot-systems-registry.js';
import { WEATHER_SYSTEMS } from './weather/weather-systems-registry.js';
import { GEAR_SYSTEMS } from './gear/gear-systems-registry.js';
import { FEEL_SYSTEMS } from './feel/feel-systems-registry.js';
import { DECISION_SYSTEMS } from './decision/decision-systems-registry.js';
import { ECONOMY_SYSTEMS } from './economy/economy-systems-registry.js';
import { WORLD_SYSTEMS } from './world/world-systems-registry.js';
import { SPECIES_SYSTEMS } from './species/species-systems-registry.js';
// The 120 systems are the rule table: data/logic/renderer read them here,
// each naming its consumer.
const CONSUMERS = {
  spots:'data/spots + logic/shadow + logic/plan',
  weather:'data/hours-weather + logic/shadow + logic/economy',
  gear:'data/baits-gear + data/lures + logic/fight',
  feel:'world3d renderer + hud/tension-gauge',
  decision:'logic/plan + logic/hook + logic/fight + logic/economy',
  economy:'logic/economy + scenes/ledger-shop + hud/top-bar',
  world:'world3d renderer + first-person camera',
  species:'data/catalogue + logic/species-at-tip + scenes/codex',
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
// Run one named system against a gameplay context. The returned context is
// what logic/render actually consumes (shadow, depth, window, ev, tension,
// stamina, note), so a rule change moves a real number in play.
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
