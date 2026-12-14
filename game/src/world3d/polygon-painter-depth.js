import { project } from './first-person-camera.js';
// Painter-sorted low-poly polygons: far water first, boat bow last.
export function poly(ctx, cam, points, fill, alpha = 1){
  const pts = points.map(p => project(cam, p[0], p[1], p[2]));
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  return pts;
}
export function screenPoly(ctx, pts, fill, alpha = 1){
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = fill;
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath(); ctx.fill(); ctx.restore();
}
export function line3d(ctx, cam, a, b, color, width){
  const p = project(cam, a[0], a[1], a[2]);
  const q = project(cam, b[0], b[1], b[2]);
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); ctx.restore();
  return [p, q];
}
