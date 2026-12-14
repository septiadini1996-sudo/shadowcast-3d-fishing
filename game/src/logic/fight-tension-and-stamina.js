import { ruleById, applySystem } from '../systems/all-systems-registry.js';
// The fight: reel drains stamina and climbs tension, ease gives line back.
// Owned gear tension (rod/line/reel/net) calms every climb and deepens
// every ease, so shop gear is felt in the hands, not only in the ledger.
export function staminaFor(species, form){
  const curve = ruleById('sp-stamina').curve;
  return Math.round((18 + species.rarity * species.rarity * curve) * form.stamina);
}
export function tensionZone(tension){
  const danger = ruleById('feel-danger');
  const safe = ruleById('feel-safe');
  if (tension >= danger.high || tension <= danger.low) return 'DANGER';
  if (tension >= safe.high || tension <= safe.low) return 'CAUTION';
  return 'SAFE';
}
export function fightStep(fight, action, rng, gearTension = 0){
  const next = { ...fight };
  const base = { shadow:0, depth:0, window:0, ev:0,
    tension:fight.tension, stamina:fight.stamina };
  if (action === 'reel'){
    const ruled = applySystem('dec-reel', base);
    next.stamina -= (fight.stamina - ruled.stamina) * (0.75 + rng() * 0.55);
    const climb = (ruled.tension - fight.tension) * (0.75 + rng() * 0.55);
    next.tension += Math.max(3, climb + gearTension * 0.35);
    next.distance = Math.max(0, next.distance - 1.6);
  } else {
    const ruled = applySystem('dec-ease', base);
    next.stamina -= 1.5;
    const relief = (fight.tension - ruled.tension) * (0.8 + rng() * 0.4);
    next.tension -= relief - gearTension * 0.2;
    next.distance += 0.7;
  }
  next.tension = Math.max(0, Math.min(100, next.tension));
  next.stamina = Math.max(0, next.stamina);
  next.zone = tensionZone(next.tension);
  next.done = next.stamina <= 0 || next.distance <= 0;
  next.snapped = next.tension >= 100;
  return next;
}
