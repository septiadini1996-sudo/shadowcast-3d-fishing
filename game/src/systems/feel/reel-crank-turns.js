// Feel: the brass crank turns while stamina drains.
export const rule = { id:'feel-crank', label:'Reel crank turns', speed:2.2 };
export function apply(ctx){ return { ...ctx, stamina:ctx.stamina - 1 }; }
