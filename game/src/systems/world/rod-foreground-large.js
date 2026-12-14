// World: rod and reel stay large in the first-person frame.
export const rule = { id:'world-rod', label:'Rod foreground large', width:13 };
export function apply(ctx){ return { ...ctx, note:'rod' }; }
