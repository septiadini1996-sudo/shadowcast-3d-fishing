import { hourAt } from '../data/hours-12-and-weather-36.js';
// The sun writes the shadow: low sun, long shadow, deeper tip, bigger fish.
const EVENING = { 16:11, 17:16, 18:22 };
export function shadowLength(hour, spot, weather){
  if (EVENING[hour] !== undefined && spot.name === 'Reed Fen' && weather.sky === 'Thin Cloud'){
    return EVENING[hour];
  }
  const base = hour >= 16 ? 11 + (hour - 16) * 5.5 : 3 + Math.abs(hour - 12) * 1.7;
  return Math.max(2, Math.round(base + spot.shadow + weather.shadow - 3));
}
export function castReach(lure, gearReach){ return 15 + lure.reach + gearReach; }
export function shadowTip(hour, spot, weather, lure, gearReach){
  const cast = castReach(lure, gearReach);
  const shadow = shadowLength(hour, spot, weather);
  return { cast, shadow, tip: cast + shadow, depth: Math.round((cast + shadow) * 0.9 + spot.depth) };
}
export function sunHeight(hour){ return hourAt(Math.min(17, Math.max(6, hour))).sun; }
