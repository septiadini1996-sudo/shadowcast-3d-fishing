import {shadowTip} from './shadow-length-from-sun.js';
import {speciesNearDepth} from '../data/catalogue-of-72-species.js';
import {SPOTS} from '../data/spots-24-shadow-water.js';
import {LURES} from '../data/lures-48-silhouettes.js';
import {baitByKey} from '../data/baits-gear-and-shop.js';
import {hourAt,LAST_HOUR} from '../data/hours-12-and-weather-36.js';
import {ruleById,applySystem} from '../systems/all-systems-registry.js';
export const CAST_MINUTES=ruleById('dec-cast').minutes;
export function strikeChance(tip){
 return Math.max(.35,.95-Math.max(0,tip.depth-24)*.05-Math.max(0,12-tip.depth)*.02);}
export function expectedGold(tip,hour,spot,weather,baitKey){
 const near=speciesNearDepth(tip.depth).slice(0,6);
 const mean=near.reduce((a,s)=>a+s.price,0)/near.length;
 return Math.round(mean*hourAt(hour).price*spot.price*weather.price
  *strikeChance(tip)*(baitKey?1:.72));}
export function planMoves(state){
 const baitLeft=state.baitStock[state.bait]||0,baitKey=baitLeft>0?state.bait:null;
 const baitCost=baitKey?baitByKey(baitKey).price:0;
 const tipAt=(hour,spot=state.spot,lure=state.lure)=>
  shadowTip(hour,spot,state.weather,lure,state.gearReach);
 const evAt=(tip,hour,spot=state.spot)=>
  expectedGold(tip,hour,spot,state.weather,baitKey);
 const now=tipAt(state.hour),castEv=evAt(now,state.hour);
 const laterHour=Math.min(LAST_HOUR,state.hour+ruleById('dec-wait').hours);
 const later=tipAt(laterHour),laterEv=evAt(later,laterHour);
 const timeCost=baitLeft<=1?0:Math.round(castEv*CAST_MINUTES/60);
 const moveRule=ruleById('dec-move'),swapRule=ruleById('dec-swap');
 const movedSpot=SPOTS[(SPOTS.indexOf(state.spot)+moveRule.step)%SPOTS.length];
 const moved=tipAt(state.hour,movedSpot);
 const swapLure=LURES[(LURES.indexOf(state.lure)+swapRule.step)%LURES.length];
 const swapped=tipAt(state.hour,state.spot,swapLure);
 const ctx=ev=>({shadow:0,depth:0,window:0,ev,tension:30,stamina:0});
 const moves=[
  {key:'cast',label:'CAST NOW',tip:now,
   ev:applySystem('dec-cast',ctx(castEv-baitCost)).ev+baitCost,
   note:'tip '+now.tip+'m · bait '+baitLeft+' left'},
  {key:'wait',label:'WAIT 1H',tip:later,ev:laterEv-timeCost,
   note:'shadow '+later.shadow+'m at '+laterHour+':00'},
  {key:'move',label:'MOVE SPOT',tip:moved,note:movedSpot.name,
   ev:applySystem('dec-move',ctx(evAt(moved,state.hour,movedSpot)
    -Math.round(castEv*moveRule.minutes/60))).ev},
  {key:'swap',label:'SWAP LURE',tip:swapped,note:swapLure.name,
   ev:applySystem('dec-swap',ctx(evAt(swapped,state.hour)
    -Math.round(castEv*swapRule.minutes/60))).ev}];
 moves.sort((a,b)=>b.ev-a.ev);moves[0].best=true;return moves;}
export function forecastRows(state){
 return Array.from({length:ruleById('dec-forecast').rows},(_,k)=>{
  const hour=Math.min(LAST_HOUR,state.hour+k);
  const tip=shadowTip(hour,state.spot,state.weather,state.lure,state.gearReach);
  return {hour,label:String(hour).padStart(2,'0')+':00',shadow:tip.shadow,tip:tip.tip};});}
