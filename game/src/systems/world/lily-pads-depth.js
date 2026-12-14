export const rule = { id:'world-lily', label:'Lily pads depth', pads:30, flower:0.3, shadow:0.35 };
export function apply(ctx){ return { ...ctx, note:'lilies' }; }
