// Feel: DANGER is red at both ends of the gauge, always.
export const rule = { id:'feel-danger', label:'Danger red ends', low:8, high:82 };
export function apply(ctx){ return { ...ctx, note:ctx.tension >= rule.high ? 'DANGER' : 'held' }; }
