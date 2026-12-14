// Economy: journal counts species toward seventy-two.
export const rule = { id:'eco-journal', label:'Journal species count', total:72 };
export function apply(ctx){ return { ...ctx, note:'journal /72' }; }
