// Species: four forms each make two hundred eighty-eight.
export const rule = { id:'sp-forms', label:'Forms four each', forms:288 };
export function apply(ctx){ return { ...ctx, stamina:ctx.stamina + 6 }; }
