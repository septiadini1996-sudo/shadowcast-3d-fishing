import { SPECIES } from './catalogue-of-72-species.js';
import { ruleById } from '../systems/all-systems-registry.js';
// Every species wears four forms: 72 x 4 = 288. Forms differ in price,
// stamina, hook window AND in the frame: Bright shines, Old grows scar
// stripes and bulk, Shadow darkens toward the water it strikes from.
const TOP = ruleById('eco-forms').top;
export const FORM_KINDS = [
  { key:'plain', label:'Plain', price:1.0, stamina:1.0, window:0,
    shine:0.35, bulk:1.0, tint:0, stripes:0 },
  { key:'bright', label:'Bright', price:1.25, stamina:1.1, window:-20,
    shine:0.95, bulk:0.96, tint:18, stripes:2 },
  { key:'old', label:'Old', price:1.5, stamina:1.35, window:-45,
    shine:0.2, bulk:1.14, tint:-14, stripes:5 },
  { key:'shadow', label:'Shadow', price:TOP, stamina:1.6, window:-80,
    shine:0.55, bulk:1.05, tint:160, stripes:3 },
];
export const FORMS = SPECIES.flatMap(s => FORM_KINDS.map(f => ({
  id:s.id + '-' + f.key, species:s.name, form:f.label,
  price:Math.round(s.price * f.price), stamina:f.stamina, window:f.window,
  shine:f.shine, bulk:f.bulk, tint:f.tint, stripes:f.stripes,
})));
export function formOf(speciesName, formLabel){
  return FORMS.find(f => f.species === speciesName && f.form === formLabel) || FORMS[0];
}
