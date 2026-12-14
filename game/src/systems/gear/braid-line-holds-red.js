// Braid line: holds longer in the red before it snaps.
export const rule = { id:'line-braid', label:'Braid line holds red', reach:1, tension:-8, price:55 };
export function apply(ctx){ return { ...ctx, stamina:ctx.stamina + 4 }; }
