// Silver Shad bait: widest window, eaten on the cast.
export const rule = { id:'bait-shad', label:'Silver Shad bait window', window:160, price:6 };
export function apply(ctx){ return { ...ctx, window:ctx.window + 160 }; }
