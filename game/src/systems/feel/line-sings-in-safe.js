// Feel: in SAFE the line is taut and singing, never slack theatre.
export const rule = { id:'feel-line', label:'Line sings in SAFE', sag:4 };
export function apply(ctx){ return { ...ctx, note:ctx.tension > 25 ? 'singing' : 'slack' }; }
