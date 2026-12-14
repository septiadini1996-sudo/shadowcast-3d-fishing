import { SPOT_SYSTEMS } from './spots/spot-systems-registry.js';
import { WEATHER_SYSTEMS } from './weather/weather-systems-registry.js';
import { GEAR_SYSTEMS } from './gear/gear-systems-registry.js';
import { FEEL_SYSTEMS } from './feel/feel-systems-registry.js';
import { DECISION_SYSTEMS } from './decision/decision-systems-registry.js';
import { ECONOMY_SYSTEMS } from './economy/economy-systems-registry.js';
import { WORLD_SYSTEMS } from './world/world-systems-registry.js';
import { SPECIES_SYSTEMS } from './species/species-systems-registry.js';
// Every one-task system in the game, aggregated and exercised by the selftest.
export const SYSTEMS = [
  ...SPOT_SYSTEMS, ...WEATHER_SYSTEMS, ...GEAR_SYSTEMS, ...FEEL_SYSTEMS,
  ...DECISION_SYSTEMS, ...ECONOMY_SYSTEMS, ...WORLD_SYSTEMS, ...SPECIES_SYSTEMS,
];
export function runAllSystems(ctx){
  let current = { ...ctx };
  for (const system of SYSTEMS) current = system.apply(current);
  return current;
}
export function systemLabels(){ return SYSTEMS.map(s => s.rule.label); }
