export const rule = { id:'world-pines', label:'Pine shore depth', trees:64,
  layers:4, haze:0.36, rim:0.62, fog:0.28, variation:0.24 };
export function apply(ctx){
  return { ...ctx, pineLayers:rule.layers, pineFog:rule.fog,
    pineVariation:rule.variation, note:'layered pine shore' };
}
