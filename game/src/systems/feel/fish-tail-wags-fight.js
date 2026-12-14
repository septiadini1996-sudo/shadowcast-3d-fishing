// Feel: tail wag sells the fight in motion and in stills.
export const rule = { id:'feel-wag', label:'Fish tail wags fight', rate:7 };
export function apply(ctx){ return { ...ctx, note:'wagging' }; }
