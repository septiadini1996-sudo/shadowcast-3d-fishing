// Economy: the ledger shows what the day was worth.
export const rule = { id:'eco-ledger', label:'Ledger day worth', rows:3 };
export function apply(ctx){ return { ...ctx, note:ctx.ev + ' GOLD' }; }
