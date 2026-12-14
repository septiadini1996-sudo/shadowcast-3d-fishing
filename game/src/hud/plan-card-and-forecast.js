import { panel, text } from './panels-and-text.js';
// The decision printed before commit: best move large, forecast beside it.
export function drawPlanBanner(ctx, state, tip, moves){
  const best = moves.find(m => m.best) || moves[0];
  panel(ctx, 342, 76, 446, 66, 0.88);
  text(ctx, 'PLAN: CAST ' + tip.cast + 'm + SHADOW ' + tip.shadow + 'm = TIP ' + tip.tip + 'm',
    565, 98, 19, '#ffffff', 'center');
  text(ctx, 'Fish strike the shadow · BEST ' + best.label + ' EV ' + best.ev,
    565, 124, 15, '#ffd166', 'center');
}
export function drawForecast(ctx, rows){
  const x = 736, y = 252;
  rows.forEach((row, i) => {
    panel(ctx, x, y + i * 40, 274, 34, i === 0 ? 0.9 : 0.78);
    const label = i === 0 ? 'NOW' : i === 1 ? 'NEXT' : 'THEN';
    text(ctx, label + ' ' + row.label + ' · SHADOW ' + row.shadow + 'm · TIP ' + row.tip + 'm',
      x + 137, y + i * 40 + 18, 14.5, i === 0 ? '#ffffff' : '#e8dfc8', 'center');
  });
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
