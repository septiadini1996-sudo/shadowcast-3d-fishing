// The fight: reel to drain stamina, ease when tension climbs toward the red.
export function staminaFor(species, form){
  return Math.round((18 + species.rarity * species.rarity * 3.1) * form.stamina);
}
export function tensionZone(tension){
  if (tension >= 82 || tension <= 8) return 'DANGER';
  if (tension >= 62 || tension <= 22) return 'CAUTION';
  return 'SAFE';
}
export function fightStep(fight, action, rng){
  const next = { ...fight };
  if (action === 'reel'){
    next.stamina -= 7 + rng() * 5;
    next.tension += 13 + rng() * 9;
    next.distance = Math.max(0, next.distance - 1.6);
  } else {
    next.stamina -= 1.5;
    next.tension -= 17 + rng() * 8;
    next.distance += 0.7;
  }
  next.tension = Math.max(0, Math.min(100, next.tension));
  next.stamina = Math.max(0, next.stamina);
  next.zone = tensionZone(next.tension);
  next.done = next.stamina <= 0 || next.distance <= 0;
  next.snapped = next.tension >= 100;
  return next;
}
