import { panel, text } from './panels-and-text.js';
export function drawPlanBanner(ctx, state, tip, moves){
  const best = moves.find(m => m.best) || moves[0];
  panel(ctx, 362, 74, 418, 60, 0.82);
  text(ctx, 'PLAN: CAST ' + tip.cast + 'm + SHADOW ' + tip.shadow + 'm = TIP ' + tip.tip + 'm',
    571, 95, 18, '#ffffff', 'center');
  text(ctx, 'Fish strike the shadow · BEST ' + best.label + ' EV ' + best.ev,
    571, 119, 14, '#ffd166', 'center');
}
export function drawForecast(ctx, rows){
  const labels = ['NOW', 'NEXT', 'THEN'];
  const line = rows.map((row, i) => labels[i] + ' ' + row.label + ' '
    + row.shadow + 'm').join('  ·  ');
  panel(ctx, 382, 140, 368, 27, 0.76);
  text(ctx, 'SHADOW  ' + line, 566, 155, 11.5, '#f3d9a4', 'center');
}
export function drawMoveButtons(ctx, moves, buttons){
  const labels = { cast:'CAST NOW', wait:'WAIT 1H', move:'MOVE SPOT', swap:'SWAP LURE' };
  const fills = { cast:'#ffd166', wait:'#bfe3c8', move:'#cfe0f2', swap:'#f2c9c0' };
  let x = 24;
  for (const key of ['cast','wait','move','swap']){
    const move = moves.find(m => m.key === key);
    const w = 138;
    const b = { x, y:578, w, h:46, action:key };
    buttons.push(b);
    ctx.save();
    ctx.fillStyle = fills[key];
    ctx.beginPath(); ctx.roundRect(x, 578, w, 46, 13); ctx.fill();
    if (move.best){ ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.4; ctx.stroke(); }
    ctx.restore();
    text(ctx, labels[key], x + w / 2, 594, 16, '#2c2119', 'center');
    text(ctx, 'EV ' + move.ev + (move.best ? ' ★ BEST' : ''), x + w / 2, 613, 13, '#5d4630', 'center');
    x += w + 12;
  }
}
