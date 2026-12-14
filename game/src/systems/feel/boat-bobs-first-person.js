// Feel: boat bob keeps first-person alive without nausea.
export const rule = { id:'feel-bob', label:'Boat bobs first person', amp:3 };
export function apply(ctx){ return { ...ctx, note:'bobbing' }; }
