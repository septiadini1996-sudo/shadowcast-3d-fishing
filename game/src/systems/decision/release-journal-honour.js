export const rule = { id:'dec-release', label:'Release journal honour', gold:0, journal:1 };
export function apply(ctx){ return { ...ctx, ev:0, note:'journal +1' }; }
