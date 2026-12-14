import { ruleById } from '../systems/all-systems-registry.js';
// First-person camera at the angler's eyes, low over the boat bow. Focal
// length and eye height come from the world system rules.
export const CAMERA = { x:0, y:ruleById('world-eyes').height, z:0,
  focal:ruleById('world-project').focal, horizon:252, sway:0 };
export function cameraAt(time, phase){
  const sway = phase === 'fight' ? Math.sin(time * 1.7) * 0.05
    : Math.sin(time * 0.6) * 0.03;
  return { ...CAMERA, x:sway, y:CAMERA.y + Math.sin(time * 0.9) * 0.04 };
}
export function project(cam, x, y, z){
  const dz = Math.max(0.35, z - cam.z);
  const scale = cam.focal / dz;
  return { x:512 + (x - cam.x) * scale, y:cam.horizon - (y - cam.y) * scale, scale, z:dz };
}
export function groundPoint(cam, x, z){ return project(cam, x, 0, z); }
