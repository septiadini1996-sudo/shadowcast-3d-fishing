export const rule = { id:'dec-ease', label:'Ease saves line', relief:21, distance:0.7, stamina:1.5 };
export function apply(ctx){ return { ...ctx, tension:ctx.tension - rule.relief }; }
