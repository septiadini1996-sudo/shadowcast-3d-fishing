// World: lily pads shrink with depth across the plane.
export const rule = { id:'world-lily', label:'Lily pads depth', pads:30 };
export function apply(ctx){ return { ...ctx, note:'lilies' }; }
