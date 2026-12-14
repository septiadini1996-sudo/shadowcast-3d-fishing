// 12 lake hours move the sun; 36 weather turns are six skies crossed with six winds.
export const LAKE_HOURS = [6,7,8,9,10,11,12,13,14,15,16,17].map(hour => ({
  hour, label: String(hour).padStart(2,'0') + ':00',
  sun: Math.sin((hour - 6) / 11 * Math.PI),
  shadow: Math.round(3 + Math.abs(hour - 12) * 2.2),
  price: hour >= 16 ? 1.18 : hour <= 8 ? 1.08 : 1.0,
}));
export const SKIES = [
  ['Clear',2,1.05],['Thin Cloud',1,1.0],['Overcast',-2,0.95],
  ['Golden Break',3,1.15],['Rain Veil',-3,1.1],['Mist',-1,1.12],
];
export const WINDS = [
  ['Calm',0,0],['Breath',1,10],['Crosswind',-1,-20],
  ['Tailwind',2,15],['Headwind',-2,-35],['Gust Front',1,-50],
];
export const WEATHER = SKIES.flatMap(([sky,shadow,price]) =>
  WINDS.map(([wind,bend,window]) => ({
    id: sky.toLowerCase().replaceAll(' ','-') + '-' + wind.toLowerCase(),
    name: sky + ' · ' + wind, sky, wind, shadow: shadow + bend, price, window,
  })));
export function hourAt(hour){ return LAKE_HOURS.find(h => h.hour === hour) || LAKE_HOURS[10]; }
export function weatherAt(index){ return WEATHER[((index % 36) + 36) % 36]; }
