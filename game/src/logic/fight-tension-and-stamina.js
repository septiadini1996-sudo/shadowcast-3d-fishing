import { ruleById, applySystem } from '../systems/all-systems-registry.js';
export function staminaFor(species, form){
  const curve = ruleById('sp-stamina').curve;
  return Math.round((18 + species.rarity * species.rarity * curve) * form.stamina);
}
export function safeZone(rarity = 3){
  const [low, high] = ruleById('feel-safe')
    .zones[Math.min(6, Math.max(1, rarity)) - 1];
  return { low, high };
}
export function tensionZone(tension, rarity = 3){
  const danger = ruleById('feel-danger'), safe = safeZone(rarity);
  if (tension >= danger.high || tension <= danger.low) return 'DANGER';
  return tension < safe.low || tension > safe.high ? 'CAUTION' : 'SAFE';
}
export function fightStep(fight, action, rng, gear = 0){
  const gearTension = typeof gear === 'number' ? gear : gear.tension || 0;
  const drag = typeof gear === 'number' ? 1 : gear.drag ?? 1;
  const redHold = typeof gear === 'number' ? 0 : gear.redHold || 0;
  const landing = typeof gear === 'number' ? 0 : gear.landing || 0;
  const next = { ...fight };
  const base = { shadow:0, depth:0, window:0, ev:0,
    tension:fight.tension, stamina:fight.stamina };
  if (action === 'reel'){
    const ruled = applySystem('dec-reel', base);
    next.stamina -= (fight.stamina - ruled.stamina) * (0.75 + rng() * 0.55);
    const climb = (ruled.tension - fight.tension) * (0.75 + rng() * 0.55);
    next.tension += Math.max(3, (climb + gearTension * 0.35) * drag);
    next.distance = Math.max(0, next.distance - ruleById('dec-reel').distance);
  } else {
    const ruled = applySystem('dec-ease', base), ease = ruleById('dec-ease');
    next.stamina -= ease.stamina;
    const relief = (fight.tension - ruled.tension) * (0.8 + rng() * 0.4);
    next.tension -= (relief - gearTension * 0.2) / drag;
    next.distance += ease.distance;
  }
  next.tension = Math.max(0, Math.min(100 + redHold, next.tension));
  next.stamina = Math.max(0, next.stamina);
  next.zone = tensionZone(next.tension, fight.rarity);
  next.done = next.stamina <= 0 || next.distance <= landing;
  next.snapped = next.tension >= 100 + redHold;
  return next;
}
