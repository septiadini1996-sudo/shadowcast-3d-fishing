import { spotByName } from '../data/spots-24-shadow-water.js';
import { lureByName } from '../data/lures-48-silhouettes.js';
import { weatherAt } from '../data/hours-12-and-weather-36.js';
import { speciesByName } from '../data/catalogue-of-72-species.js';
import { FORM_KINDS } from '../data/forms-288-from-72-species.js';
import { ruleById } from '../systems/all-systems-registry.js';
// One state object drives play, screenshots and the ledger, so numbers cannot
// drift. Bait is stocked and eaten, gear is owned once, casts spend minutes.
export function createState(){
  return {
    phase:'menu', hour:16, minute:0, day:4, seed:20261214, casts:0,
    spot:spotByName('Reed Fen'), lure:lureByName('Ember Dart'),
    weather:weatherAt(6), bait:'shad',
    baitStock:{ worm:3, corn:2, fly:2, minnow:2, shad:2 },
    ownedGear:['rod-willow'], gearReach:0, gearTension:0,
    caught:0, dayGold:0, purse:ruleById('eco-purse').start, journal:10,
    sound:true, log:[], held:[], pending:null, fight:null,
    ring:0, ringPhaseMs:0, hookWindowMs:0, lastHookOffsetMs:null,
    message:'', codexPage:0, shopNote:'', junk:null, time:0,
  };
}
export function snapshotState(shot){
  const s = createState();
  // Narrative order: BITE 15:00 (caught 2, day 18) -> COVER 16:00 fighting
  // the Sturgeon, still caught 2 / day 18, +210 pending -> LEDGER caught 3,
  // day 228, the same fish sold. Codex reads after the ledger.
  s.caught = 2; s.dayGold = 18; s.purse = 230; s.journal = 12; s.casts = 3;
  s.baitStock.shad = 1;
  s.log = [
    { name:'Silver Roach', form:'Plain', weight:0.4, gold:9, fate:'sold', hour:9 },
    { name:'Reed Perch', form:'Bright', weight:0.8, gold:9, fate:'sold', hour:13 },
  ];
  const sturgeon = speciesByName('Sturgeon');
  s.pending = { species:sturgeon, form:FORM_KINDS[0], name:'Sturgeon',
    weight:11.7, base:sturgeon.price, formPrice:FORM_KINDS[0].price };
  s.fight = { stamina:130, maxStamina:130, tension:30, distance:9.7,
    zone:'SAFE', done:false, snapped:false };
  s.phase = shot === 2 ? 'bite' : shot === 3 ? 'ledger' : shot === 4 ? 'codex' : 'fight';
  if (shot === 2){ s.hour = 15; s.ring = 3; s.ringPhaseMs = 2125; s.fight = null; }
  if (shot === 3 || shot === 4){
    s.caught = 3; s.dayGold = 228; s.purse = 440; s.journal = 13;
    s.log = [...s.log,
      { name:'Sturgeon', form:'Plain', weight:11.7, gold:210, fate:'sold', hour:16 }];
    s.pending = null; s.fight = null;
  }
  return s;
}
