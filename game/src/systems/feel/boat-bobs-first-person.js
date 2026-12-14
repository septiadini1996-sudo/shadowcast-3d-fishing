export const rule = { id:'feel-bob', label:'Boat bobs first person', amp:3, roll:2, sheen:0.34 };
export function apply(ctx){ return { ...ctx, note:'bobbing' }; }
