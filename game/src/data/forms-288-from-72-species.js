import { SPECIES } from './catalogue-of-72-species.js';
// Every species wears four forms: 72 x 4 = 288 catchable forms with real modifiers.
export const FORM_KINDS = [
  { key:'plain', label:'Plain', price:1.0, stamina:1.0, window:0 },
  { key:'bright', label:'Bright', price:1.25, stamina:1.1, window:-20 },
  { key:'old', label:'Old', price:1.5, stamina:1.35, window:-45 },
  { key:'shadow', label:'Shadow', price:1.9, stamina:1.6, window:-80 },
];
export const FORMS = SPECIES.flatMap(s => FORM_KINDS.map(f => ({
  id: s.id + '-' + f.key, species: s.name, form: f.label,
  price: Math.round(s.price * f.price), stamina: f.stamina, window: f.window,
})));
export function formOf(speciesName, formLabel){
  return FORMS.find(f => f.species === speciesName && f.form === formLabel) || FORMS[0];
}
