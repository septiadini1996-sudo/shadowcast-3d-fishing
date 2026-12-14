import { SPECIES, MYTHIC } from '../data/catalogue-of-72-species.js';
import { FORMS, FORM_KINDS } from '../data/forms-288-from-72-species.js';
import { LURES, LURE_SHAPES } from '../data/lures-48-silhouettes.js';
import { SPOTS } from '../data/spots-24-shadow-water.js';
import { LAKE_HOURS, WEATHER, weatherAt } from '../data/hours-12-and-weather-36.js';
import { BAITS, GEAR, gearTotals } from '../data/baits-gear-and-shop.js';
import { createState, snapshotState } from '../core/game-state.js';
import { shadowTip, shadowLength } from '../logic/shadow-length-from-sun.js';
import { planMoves, forecastRows, expectedGold } from '../logic/plan-four-moves-with-ev.js';
import { hookWindow, judgeHook, strikeRing, junkOnFailedCast, ringAtPhase,
  hookOffsetMs, RING_PERIOD_MS } from '../logic/hook-window-and-rings.js';
import { staminaFor, safeZone, tensionZone, fightStep } from '../logic/fight-tension-and-stamina.js';
import { priceCatch, settleCatch, sellHeldAtDusk } from '../logic/economy-sell-hold-release.js';
import { applyAction, tickBite } from '../logic/player-actions.js';
import { makeRng } from '../core/seeded-rng.js';
import { SYSTEMS, runAllSystems, applySystem } from '../systems/all-systems-registry.js';
import { WEBGL_LAKE, chooseLakeRenderer } from '../world3d/webgl-lake-renderer.js';
import { waterEnergy } from '../world3d/fish-mesh-leaping.js';
import { RARITY_STYLES, rarityStyle } from '../hud/panels-and-text.js';
const R=[], check=(n,ok)=>R.push([n,Boolean(ok)]), uniq=a=>new Set(a).size;
check('catalogue',SPECIES.length===72&&FORMS.length===288&&LURES.length===48&&SPOTS.length===24&&LAKE_HOURS.length===12&&WEATHER.length===36);
check('hours/mythic',LAKE_HOURS[0].hour===7&&LAKE_HOURS[11].hour===18&&MYTHIC.name==='Sturgeon'&&MYTHIC.price===178&&SPECIES.filter(s=>s.rarity===6).length===1);
check('rarity colours',RARITY_STYLES.length===6
  &&['name','main','pale'].every(k=>uniq(RARITY_STYLES.map(s=>s[k]))===6)
  &&rarityStyle(6).name==='MYTHIC'&&SPECIES.every(s=>rarityStyle(s.rarity).main));
check('forms differ',['price','stamina','window'].every(k=>uniq(FORM_KINDS.map(f=>f[k]))===4)
  &&uniq(FORM_KINDS.map(f=>f.stripes+':'+f.shine))===4
  &&uniq(FORM_KINDS.map(f=>f.pattern+f.eye))===4);
check('lures/weather differ',uniq(LURES.map(l=>l.flash))>20
  &&uniq(LURE_SHAPES.map(s=>s.reach+s.window+s.draws))===4
  &&uniq(LURE_SHAPES.map(s=>s.profile.join(':')+s.action+s.sink))===4
  &&LURES.every(l=>l.profile&&l.action&&Number.isFinite(l.sink))
  &&uniq(WEATHER.map(w=>w.window))===6&&uniq(WEATHER.map(w=>w.price))===6
  &&uniq(WEATHER.map(w=>w.light))===6&&uniq(WEATHER.map(w=>w.gust+':'+w.lean))===6
  &&WEATHER.some(w=>w.rain===1)&&WEATHER.some(w=>w.mist===1));
check('habitat bodies',uniq(SPECIES.map(s=>s.habitat))===6
  &&uniq(SPECIES.map(s=>s.body.join(':')+s.pattern))===6
  &&uniq(SPECIES.map(s=>s.sat+':'+s.light))===6
  &&SPOTS.every(s=>s.cover>0&&Number.isFinite(s.window+s.hue)));
const snap=snapshotState(1),bite=snapshotState(2),ledger=snapshotState(3);
const tip=shadowTip(16,snap.spot,snap.weather,snap.lure,0);
check('tip/staging',tip.cast===18&&tip.shadow===11&&tip.tip===29
  &&bite.caught===2&&bite.dayGold===18&&bite.hour===15&&bite.ring===3
  &&snap.caught===2&&snap.dayGold===18);
check('ledger staging',ledger.caught===3&&ledger.dayGold===228&&ledger.purse===440&&ledger.journal===13&&ledger.log.reduce((a,r)=>a+r.gold,0)===228);
check('shadow/forecast',shadowLength(18,snap.spot,snap.weather)>tip.shadow&&forecastRows(snap).map(r=>r.hour+':'+r.shadow).join(',')==='16:11,17:16,18:22');
const moves=planMoves(snap);
check('plan cast best',moves.length===4&&moves[0].key==='cast'
  &&moves.find(m=>m.key==='wait').ev>40&&moves.find(m=>m.key==='wait').ev<moves[0].ev);
check('empty bait lowers EV',(()=>{const b=snapshotState(1);b.baitStock.shad=0;
  return planMoves(b).find(m=>m.key==='cast').ev<moves[0].ev;})());
const win=hookWindow(MYTHIC,FORM_KINDS[0],snap.lure,'shad',snap.weather,tip.windowBonus);
check('window440',strikeRing(MYTHIC)===3&&win===440
  &&win>hookWindow(MYTHIC,FORM_KINDS[0],snap.lure,'worm',snap.weather,tip.windowBonus)
  &&hookWindow(MYTHIC,FORM_KINDS[0],snap.lure,null,snap.weather,tip.windowBonus)<win);
check('ring phase',ringAtPhase(0)===1&&ringAtPhase(RING_PERIOD_MS)===2
  &&ringAtPhase(RING_PERIOD_MS*2)===3&&hookOffsetMs(2125,MYTHIC)===0
  &&hookOffsetMs(1700,MYTHIC)===-425);
check('judge/junk',!judgeHook(1,MYTHIC,0,win).ok&&!judgeHook(3,MYTHIC,300,win).ok
  &&judgeHook(3,MYTHIC,0,win).ok&&junkOnFailedCast(makeRng(3)).gold===0);
check('stamina/zones',staminaFor(MYTHIC,FORM_KINDS[0])===130
  &&staminaFor(MYTHIC,FORM_KINDS[3])>130&&tensionZone(30)==='SAFE'
  &&tensionZone(70)==='CAUTION'&&tensionZone(15)==='CAUTION'
  &&tensionZone(95)==='DANGER'&&tensionZone(4)==='DANGER');
check('SAFE narrows',[1,2,3,4,5,6].map(r=>safeZone(r).high-safeZone(r).low).join()
  ==='56,49,42,35,28,22'&&safeZone(6).low===31&&safeZone(6).high===53
  &&tensionZone(42,6)==='SAFE'&&tensionZone(30,6)==='CAUTION'
  &&tensionZone(20,1)==='SAFE'&&snap.fight.tension===42&&snap.fight.rarity===6);
const rng=makeRng(99);
let fight=fightStep({stamina:130,tension:30,distance:9.7},'reel',rng);
check('reel/ease/gear',fight.stamina<130&&fight.tension>30
  &&fightStep(fight,'ease',rng).tension<fight.tension
  &&fightStep({stamina:130,tension:30,distance:9.7},'reel',makeRng(7),-24).tension
  <fightStep({stamina:130,tension:30,distance:9.7},'reel',makeRng(7),0).tension);
let guard=0;
while(!fight.done&&!fight.snapped&&guard++<60)
  fight=fightStep(fight,fight.tension>68?'ease':'reel',rng);
check('fight landed',fight.done&&!fight.snapped);
check('gear drag/net',(()=>{const t=gearTotals(['rod-carbon','line-braid','net-deep']);
  const calm=fightStep({stamina:130,tension:30,distance:9.7},'reel',makeRng(7),t);
  const plain=fightStep({stamina:130,tension:30,distance:9.7},'reel',makeRng(7),0);
  return t.drag===0.82&&t.redHold===8&&t.landing===1.8&&calm.tension<plain.tension
    &&fightStep({stamina:4,tension:30,distance:3.2},'reel',makeRng(7),t).done;})());
check('price210',priceCatch(snap.pending,16,snap.spot,snap.weather)===210
  &&priceCatch(snap.pending,16,snap.spot,weatherAt(18))!==210
  &&priceCatch(snap.pending,16,SPOTS[3],snap.weather)!==210);
const sell=snapshotState(1);settleCatch(sell,'sell');
const hold=snapshotState(1);settleCatch(hold,'hold');
check('sell/hold',sell.dayGold===228&&sell.caught===3&&!sell.pending
  &&sellHeldAtDusk(hold)>210&&sellHeldAtDusk(hold)===0);
const play=createState();applyAction(play,'start');applyAction(play,'cast');
check('cast eats bait',play.phase==='bite'&&play.baitStock.shad===1
  &&play.minute===20&&play.hookWindowMs>0);
play.ringPhaseMs=(strikeRing(play.pending.species)-0.5)*RING_PERIOD_MS;
tickBite(play,0.001);applyAction(play,'hook');
check('timed hook',play.phase==='fight'&&Math.abs(play.lastHookOffsetMs)<=play.hookWindowMs/2);
const late=createState();applyAction(late,'start');applyAction(late,'cast');
late.ringPhaseMs=strikeRing(late.pending.species)===1?RING_PERIOD_MS:0;
applyAction(late,'hook');
const bare=createState();bare.baitStock.shad=0;
applyAction(bare,'start');applyAction(bare,'cast');
check('wrong ring/bare',late.phase==='plan'&&late.junk.gold===0
  &&bare.phase==='bite'&&bare.pending.baitUsed===null);
const shop=createState();applyAction(shop,'buy:rod-carbon');
check('gear owned',shop.gearReach===2&&shop.gearTension===-6&&shop.purse===92);
applyAction(shop,'buy:rod-carbon');
check('no rebuy',shop.purse===92&&shop.shopNote.includes('already owned'));
shop.purse=500;applyAction(shop,'buy:rod-longshadow');
check('rod replaces',shop.gearReach===4&&shop.gearTension===-12
  &&gearTotals(['rod-willow','line-braid','reel-brass']).tension===-18&&GEAR.length===6);
const baitShop=createState();applyAction(baitShop,'buy-bait:shad');
check('bait rebought',baitShop.baitStock.shad===3&&baitShop.purse===212-BAITS[4].price);
const waiter=createState();waiter.hour=17;applyAction(waiter,'wait');
const at18=waiter.hour===18;applyAction(waiter,'wait');
check('wait bounds',at18&&waiter.hour===18&&waiter.phase==='ledger');
const a=makeRng(42),b=makeRng(42);
check('seed replay',[a(),a(),a()].join()===[b(),b(),b()].join());
check('120 systems',SYSTEMS.length===120&&uniq(SYSTEMS.map(s=>s.category))===8
  &&SYSTEMS.every(s=>s.consumer&&s.rule.id));
const ctx={shadow:11,depth:26,window:300,ev:90,tension:30,stamina:130,hoursLeft:3};
check('every system applies',SYSTEMS.every(s=>{
  const out=applySystem(s.rule.id,ctx);
  return JSON.stringify(out)!==JSON.stringify(ctx)&&out.consumer===s.consumer;
})&&Number.isFinite(runAllSystems(ctx).ev));
check('renderer params',['feel-glitter','feel-splash','feel-wag','feel-bob','feel-reeds',
  'feel-birds','world-bands','world-pines','world-ridges','world-golden','world-ribbon',
  'world-fish','world-lily','world-rod'].every(id=>{
  const s=SYSTEMS.find(x=>x.rule.id===id);
  return s&&Object.values(s.rule).every(v=>typeof v!=='number'||Number.isFinite(v));}));
check('spot/EV wiring',shadowTip(16,SPOTS.find(s=>s.id==='willow-bend'),
  snap.weather,snap.lure,0).windowBonus>tip.windowBonus
  &&expectedGold(tip,16,snap.spot,weatherAt(18),'shad')
  !==expectedGold(tip,16,snap.spot,snap.weather,'shad'));
check('webgl water/fallback',WEBGL_LAKE.features.length===9
  &&['waterNormal','shoreColor','sun','fog','ghost'].every(s=>WEBGL_LAKE.fragment.includes(s))
  &&chooseLakeRenderer(true,false)&&!chooseLakeRenderer(false,false)
  &&!chooseLakeRenderer(true,true));
check('water settles',waterEnergy(0)>waterEnergy(0.6)
  &&waterEnergy(0.6)>waterEnergy(2)&&snap.castAt<snap.hookAt);
check('visible systems rich',applySystem('world-fish',ctx).wet>0
  &&applySystem('world-pines',ctx).pineLayers===4
  &&applySystem('feel-splash',ctx).wake>0
  &&applySystem('feel-glitter',ctx).sunRoad>0
  &&uniq(FORM_KINDS.map(f=>f.eye+f.pattern+f.bulk))===4);
const failed=R.filter(([,ok])=>!ok);
console.log('SELFTEST '+(R.length-failed.length)+'/'+R.length+' PASS');
for(const [name] of failed)console.log('FAIL '+name);
if(failed.length)process.exit(1);
