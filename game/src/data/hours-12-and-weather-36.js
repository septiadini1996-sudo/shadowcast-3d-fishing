import { ruleById, systemsIn } from '../systems/all-systems-registry.js';
const DUSK = ruleById('eco-dusk').bonus;
const MORNING = ruleById('eco-morning').bonus;
export const FIRST_HOUR = 7;
export const LAST_HOUR = 18;
export const LAKE_HOURS = Array.from({ length:12 }, (_, i) => {
  const hour = FIRST_HOUR + i;
  return {
    hour, label:String(hour).padStart(2, '0') + ':00',
    sun:Math.sin((hour - FIRST_HOUR) / 11 * Math.PI),
    shadow:Math.round(3 + Math.abs(hour - 12.5) * 2.2),
    price:hour >= 16 ? DUSK : hour <= 9 ? MORNING : 1.0,
  };
});
const weatherRules = systemsIn('weather').map(s => s.rule);
const title = id => id.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
export const SKIES = weatherRules.slice(0, 6).map(r => ({
  id:r.id, name:title(r.id), shadow:r.shadow, price:r.price,
  light:r.light, cloud:r.cloud, rain:r.rain, mist:r.mist,
}));
export const WINDS = weatherRules.slice(6).map(r => ({
  id:r.id, name:title(r.id), shadow:r.shadow, window:r.window,
  gust:r.gust, lean:r.lean,
}));
export const WEATHER = SKIES.flatMap(sky => WINDS.map(wind => ({
  id:sky.id + '-' + wind.id, name:sky.name + ' · ' + wind.name,
  sky:sky.name, wind:wind.name, skyId:sky.id, windId:wind.id,
  shadow:sky.shadow + wind.shadow, price:sky.price, window:wind.window,
  light:sky.light, cloud:sky.cloud, rain:sky.rain, mist:sky.mist,
  gust:wind.gust, lean:wind.lean,
})));
export function hourAt(hour){
  return LAKE_HOURS.find(h => h.hour === hour)
    || LAKE_HOURS[Math.max(0, Math.min(11, hour - FIRST_HOUR))];
}
export function weatherAt(index){ return WEATHER[((index % 36) + 36) % 36]; }
