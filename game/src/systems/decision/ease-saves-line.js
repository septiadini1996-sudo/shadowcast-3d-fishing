// Decision: EASE saves the line and gives distance back.
export const rule = { id:'dec-ease', label:'Ease saves line', relief:21 };
export function apply(ctx){ return { ...ctx, tension:ctx.tension - rule.relief }; }
