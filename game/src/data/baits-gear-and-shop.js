// Baits, rods and shop stock. The right bait widens the hook window and is eaten.
export const BAITS = [
  { key:'worm', label:'Worm', price:2, window:120 },
  { key:'corn', label:'Sweet Corn', price:2, window:120 },
  { key:'fly', label:'Dry Fly', price:3, window:120 },
  { key:'minnow', label:'Live Minnow', price:4, window:120 },
  { key:'shad', label:'Silver Shad', price:6, window:160 },
];
export const GEAR = [
  { id:'rod-willow', name:'Willow Rod', kind:'rod', price:40, reach:0, tension:0 },
  { id:'rod-carbon', name:'Carbon Rod', kind:'rod', price:120, reach:2, tension:-6 },
  { id:'rod-longshadow', name:'Longshadow Rod', kind:'rod', price:260, reach:4, tension:-12 },
  { id:'line-braid', name:'Braid Line 16kg', kind:'line', price:55, reach:1, tension:-8 },
  { id:'reel-brass', name:'Brass Reel', kind:'reel', price:80, reach:0, tension:-10 },
  { id:'net-deep', name:'Deep Landing Net', kind:'net', price:65, reach:0, tension:-4 },
];
export function baitByKey(key){ return BAITS.find(b => b.key === key) || BAITS[0]; }
export function gearById(id){ return GEAR.find(g => g.id === id) || GEAR[0]; }
