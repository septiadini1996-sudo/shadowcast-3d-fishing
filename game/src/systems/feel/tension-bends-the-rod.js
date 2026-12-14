export const rule = { id:'feel-bend', label:'Tension bends the rod', bend:1.15 };
export function apply(ctx){ return { ...ctx, note:'bend ' + Math.round(ctx.tension * rule.bend) }; }
