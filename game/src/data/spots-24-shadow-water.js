// 24 spots. Each bends, cuts or lengthens the lure shadow in its own way.
const ROWS = [
  ['Reed Fen',2,0,'reed'],['Stone Point',0,1,'stone'],['Lily Shallows',-1,0,'lily'],
  ['Deep Basin',3,2,'basin'],['Birch Inlet',1,0,'birch'],['Cliff Shade',-2,1,'cliff'],
  ['Pine Mirror',2,1,'pine'],['Old Jetty',0,0,'jetty'],['Silt Shelf',1,-1,'silt'],
  ['Heron Roost',2,0,'heron'],['Broken Dam',-1,2,'dam'],['Willow Bend',1,1,'willow'],
  ['Gravel Bar',0,-1,'gravel'],['Mist Hollow',2,1,'mist'],['Sunken Chapel',3,2,'chapel'],
  ['Ferry Crossing',-2,0,'ferry'],['Otter Run',1,0,'otter'],['Black Pool',3,1,'pool'],
  ['Sand Spit',0,-1,'sand'],['Alder Tunnel',-1,1,'alder'],['Moon Bay',2,2,'moon'],
  ['Wind Gap',-2,-1,'wind'],['Still Backwater',1,0,'still'],['Sturgeon Trench',4,3,'trench'],
];
export const SPOTS = ROWS.map((r,i) => ({
  id:'spot-' + i, name:r[0], shadow:r[1], depth:r[2], kind:r[3],
  price: 1 + (i % 5) * 0.04,
}));
export function spotByName(name){ return SPOTS.find(s => s.name === name) || SPOTS[0]; }
