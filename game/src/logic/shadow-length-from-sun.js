import { hourAt, FIRST_HOUR, LAST_HOUR } from '../data/hours-12-and-weather-36.js';
import { applySystems } from '../systems/all-systems-registry.js';
// The sun writes the shadow: low sun, long shadow, deeper tip, bigger fish.
// Sun shadow by hour is one table for every spot; spot and weather rules
// then bend, cut or lengthen it through their system files.
const SUN_SHADOW = { 7:14, 8:10, 9:7, 10:5, 11:4, 12:3, 13:4, 14:6, 15:8,
  16:11, 17:16, 18:22 };
export function shadowLength(hour, spot, weather){
  const clamped = Math.max(FIRST_HOUR, Math.min(LAST_HOUR, hour));
  return Math.max(2, SUN_SHADOW[clamped] + spot.shadow + weather.shadow - 3);
}
export function castReach(lure, gearReach){ return 15 + lure.reach + gearReach; }
export function shadowTip(hour, spot, weather, lure, gearReach){
  const cast = castReach(lure, gearReach);
  const shadow = shadowLength(hour, spot, weather);
  const tip = cast + shadow;
  // Spot and weather systems also move the hook window (willow softens,
  // wind gap shrinks); that bonus is measured here and spent in hookWindow.
  const ctx = applySystems([spot.id, weather.skyId, weather.windId],
    { shadow, depth:0, window:0, ev:0, tension:30, stamina:0 });
  return { cast, shadow, tip, windowBonus:ctx.window,
    depth:Math.round(tip * 0.9 + spot.depth) };
}
export function sunHeight(hour){ return hourAt(hour).sun; }
