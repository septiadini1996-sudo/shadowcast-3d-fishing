export const rule = { id:'feel-wag', label:'Fish tail wags fight', rate:7, amp:0.07, bend:0.04 };
export function apply(ctx){ return { ...ctx, note:'wagging' }; }
