export const rule = { id:'lure-moth', label:'Moth lure soft landing', reach:0, window:70,
  profile:[0.72,0.42,0.2,0.12], action:'flutter', sink:0.02 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 70, depth:ctx.depth - 1 }; }
