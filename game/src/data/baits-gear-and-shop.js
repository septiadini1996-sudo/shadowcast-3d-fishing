import { ruleById } from '../systems/all-systems-registry.js';
// Baits and gear. Worm and Silver Shad windows/prices come from their gear
// system rules; every bait is stocked, eaten on cast and rebought in shop.
// Gear is owned once: reach/tension come from the gear rule files.
const worm = ruleById('bait-worm');
const shad = ruleById('bait-shad');
export const BAITS = [
  { key:'worm', label:'Worm', price:worm.price, window:worm.window },
  { key:'corn', label:'Sweet Corn', price:2, window:110 },
  { key:'fly', label:'Dry Fly', price:3, window:130 },
  { key:'minnow', label:'Live Minnow', price:4, window:140 },
  { key:'shad', label:'Silver Shad', price:shad.price, window:shad.window },
];
const GEAR_ROWS = [
  ['rod-willow','Willow Rod','rod'], ['rod-carbon','Carbon Rod','rod'],
  ['rod-longshadow','Longshadow Rod','rod'], ['line-braid','Braid Line 16kg','line'],
  ['reel-brass','Brass Reel','reel'], ['net-deep','Deep Landing Net','net'],
];
export const GEAR = GEAR_ROWS.map(([id, name, kind]) => {
  const rule = ruleById(id);
  return { id, name, kind, price:rule.price, reach:rule.reach, tension:rule.tension };
});
export function baitByKey(key){ return BAITS.find(b => b.key === key) || BAITS[0]; }
export function gearById(id){ return GEAR.find(g => g.id === id) || GEAR[0]; }
// Owned gear folds into one reach/tension pair; a rod replaces the old rod
// instead of stacking, line/reel/net add their own calm.
export function gearTotals(ownedIds){
  let reach = 0, tension = 0, bestRodReach = 0, bestRodTension = 0;
  for (const id of ownedIds){
    const item = gearById(id);
    if (item.kind === 'rod'){
      if (item.reach >= bestRodReach){ bestRodReach = item.reach; bestRodTension = item.tension; }
    } else { reach += item.reach; tension += item.tension; }
  }
  return { reach:reach + bestRodReach, tension:tension + bestRodTension };
}
