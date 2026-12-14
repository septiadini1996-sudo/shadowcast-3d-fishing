import { spotByName } from '../data/spots-24-shadow-water.js';
import { lureByName } from '../data/lures-48-silhouettes.js';
import { weatherAt } from '../data/hours-12-and-weather-36.js';
import { speciesByName } from '../data/catalogue-of-72-species.js';
import { FORM_KINDS } from '../data/forms-288-from-72-species.js';
// One state object drives play, screenshots and the ledger, so numbers cannot drift.
export function createState(){
  return {
    phase:'menu', hour:16, day:4, seed:20261214,
    spot:spotByName('Reed Fen'), lure:lureByName('Ember Dart'),
    weather:weatherAt(6), bait:'shad', gearReach:0, gearTension:0,
    caught:0, dayGold:0, purse:212, journal:10, sound:true,
    log:[], held:[], pending:null, fight:null, ring:0, message:'',
    codexPage:0, shopNote:'', junk:null, time:0,
  };
}
export function snapshotState(shot){
  const s = createState();
  s.caught = 3; s.dayGold = 228; s.purse = 440; s.journal = 13;
  s.log = [
    { name:'Silver Roach', form:'Plain', weight:0.4, gold:9, fate:'sold', hour:9 },
    { name:'Reed Perch', form:'Bright', weight:0.8, gold:9, fate:'sold', hour:13 },
    { name:'Sturgeon', form:'Plain', weight:11.7, gold:210, fate:'sold', hour:16 },
  ];
  const sturgeon = speciesByName('Sturgeon');
  s.pending = { species:sturgeon, form:FORM_KINDS[0], name:'Sturgeon', weight:11.7, base:178, formPrice:1 };
  s.fight = { stamina:130, maxStamina:130, tension:30, distance:9.7, zone:'SAFE', done:false, snapped:false };
  s.phase = shot === 2 ? 'bite' : shot === 3 ? 'ledger' : shot === 4 ? 'codex' : 'fight';
  if (shot === 2){ s.hour = 15; s.caught = 2; s.dayGold = 18; s.ring = 2; }
  return s;
}
