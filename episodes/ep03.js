// EP03 — Me sneaking to play at 2AM
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const lines = [
    L('pip', 5.25, .35, 'gasp'),
    L('pip', 7.1, 1.0, 'shush', { text: '🤫', x: 330, y: 930, w: 230, h: 180, tx: 400, ty: 1130 }),
    L('mochi', 8.3, .6, 'evil'),
    L('pip', 9.3, .9, 'whisper', { text: '🙏❌', x: 300, y: 930, w: 280, h: 180, tx: 400, ty: 1130 }),
    L('mom', 11.9, 1.3, 'angry', { text: '😠!!', x: 640, y: 560, w: 330, h: 220, tx: 850, ty: 760, shout: true, size: 96 }),
    L('pip', 13.6, .8, 'angry', { text: '👉🐱', x: 330, y: 930, w: 280, h: 180, tx: 400, ty: 1130 }),
    L('mochi', 14.6, .5, 'purr'),
    L('pip', 16.0, .7, 'laugh'),
    L('mochi', 20.3, .7, 'meow'),
  ];
  const steps = [.5, 1.0, 1.5, 2.6, 3.1, 3.6, 4.6, 5.0];
  const sfx = [
    ...steps.map((t, i) => ({ t, name: 'tiptoe', p: 1 + (i % 2) * .15 })),
    { t: 2.0, name: 'creak' }, { t: 4.1, name: 'creak', p: .8 },
    { t: 5.2, name: 'boing', p: 1.3 }, { t: 8.5, name: 'drumroll', dur: 2.0, g: .7 },
    { t: 10.5, name: 'whoosh', p: .6 }, { t: 10.9, name: 'crash' }, { t: 11.25, name: 'switch' }, { t: 11.6, name: 'zoom' },
    ...[12.0, 12.4, 12.8, 13.2].map(t => ({ t, name: 'thud', p: .7, g: .6 })),
    { t: 14.5, name: 'magic' }, { t: 15.6, name: 'gulp' },
    { t: 17.4, name: 'whoosh' }, { t: 17.9, name: 'clicks', dur: 2.2, g: .6 }, { t: 20.25, name: 'boing' }, { t: 20.9, name: 'switch' },
  ];
  const music = { style: 'sneaky', bpm: 96, seed: 7, sections: [{ t0: 0, t1: 10.9, cut: true, gain: .95 }, { t0: 17.5, t1: 20.9, cut: true, gain: .7 }] };

  function hall(ctx, t) {
    const lit = t >= 11.3;
    bgHall(ctx, {});
    // door on the right
    rr(ctx, 790, 740, 300, 760, [14, 14, 0, 0]); inkFill(ctx, lit ? '#fff3b0' : '#2a2050', 12);
    // vase & cat on shelf
    const push = keys(t, [[8.6, 0], [10.4, 1]]); const fall = prog(t, 10.5, 10.9);
    if (t < 10.9) vase(ctx, 760 + push * 150 + fall * 60, 820 + fall * fall * 680, push * .12 + fall * 2.2);
    else vase(ctx, 900, 1560, 0, true);
    const catOn = t >= 5.0 && t < 13.9;
    if (catOn) drawChar(ctx, 'mochi', { x: 650, y: 822, s: .7, expr: t >= 8.2 ? 'evil' : 'meh', look: [-1, .2], glow: lit ? undefined : '#c6ff4a', noShadow: true,
      hr: t >= 8.6 && t < 10.6 ? [100 + push * 120, -60] : undefined, hl: t >= 8.6 && t < 10.6 ? [-70, -40] : undefined });
    // mom
    if (t >= 11.5) { const y = keys(t, [[11.5, 2400], [11.75, 1500, E.out]]); ctx.save(); ctx.translate(0, 0); drawChar(ctx, 'mom', { x: 930, y, s: 1.0, look: [t >= 14.2 && t < 14.9 ? -1 : -.6, 0] }); ctx.restore();
      ell(ctx, 870, 1500 - Math.max(0, Math.sin(t * 14)) * 22, 60, 22); ctx.fillStyle = '#140f26'; ctx.fill(); }
    // sleeping cat (innocent)
    if (t >= 14.4 && t < 17.4) { drawChar(ctx, 'mochi', { x: 740, y: 1680, s: .7, expr: 'sleepy', lid: 1, look: [0, 0] }); emo(ctx, '😇', 740, 1400 + bob(t, 1, 8), 110 * pop(t, 14.5, .3)); txt(ctx, 'z', 860 + Math.sin(t * 2) * 10, 1420 - ((t * 60) % 120), 60, { col: '#fff' }); }
    // pip
    const x = keys(t, [[0, -160], [1.9, 220], [2.6, 220], [4.0, 380], [4.1, 380], [5.0, 420]]);
    let expr = 'nervous', look = [.6, 0], sq = 0, sw = 0, hl = [-80, -125], hr = [80, -125], held = (c) => controller(c, 0, -115, .95);
    const stepPh = t < 5.1 ? (t * 2) % 1 : 0; const lift = t < 5.1 && !(t > 1.9 && t < 2.6) && !(t > 4.0 && t < 4.6) ? Math.sin(stepPh * Math.PI) * 40 : 0;
    if (t < 5.1) { expr = 'focus'; sq = -Math.sin(stepPh * Math.PI) * .06; }
    if ((t > 2.0 && t < 2.6) || (t > 4.1 && t < 4.6)) { expr = 'shock'; sw = 1; look = [Math.sin(t * 9) > 0 ? -1 : 1, 0]; }
    if (t >= 5.2 && t < 7.0) { expr = 'shock'; look = [1, -.6]; sq = t < 5.45 ? -.18 : 0; sw = 1; }
    if (t >= 7.0) { expr = 'nervous'; look = [1, -.6]; hl = [-120, -220]; hr = [60, -260]; held = null; }
    if (t >= 9.2 && t < 10.5) { expr = 'nervous'; sw = 1; hl = [-170, -230]; hr = [170, -230]; held = null; }
    if (t >= 10.6) { expr = 'shock'; look = [.8, 0]; sw = 0; hl = [-80, -125]; hr = [80, -125]; held = (c) => controller(c, 0, -115, .95); }
    if (t >= 13.5 && t < 15.5) { expr = 'angry'; look = [1, .3]; hr = [250, -170]; hl = [-90, -125]; held = (c, a) => controller(c, -60, -110, .95, .3); }
    if (t >= 15.5) { expr = 'nervous'; look = [1, -.2]; sw = 1; hl = [-60, -40]; hr = [60, -40]; held = null; }
    drawChar(ctx, 'pip', { x, y: 1660 - lift, s: 1.25, expr, look, squash: sq, sweat: sw, hl, hr, held, blush: t >= 15.5 ? 1 : 0 });
    if (t > 2.0 && t < 2.7) mark(ctx, '!', x + 210, 1150, 130, 2.02, '#ffe14d', .2);
    if (t > 4.1 && t < 4.8) mark(ctx, '!', x + 210, 1150, 130, 4.12, '#ffe14d', .2);
    if (t > 2.0 && t < 2.5) txt(ctx, 'CREAK', x, 1760, 70 * pop(t, 2.0, .2), { col: '#ffe14d', rot: -.1 });
    if (t > 4.1 && t < 4.6) txt(ctx, 'CREAK', x, 1760, 70 * pop(t, 4.1, .2), { col: '#ffe14d', rot: .1 });
    if (!lit) { nightTint(ctx, .42); lightCone(ctx, x, 1450, 420, .22, '150,220,255'); lightCone(ctx, 650, 822 - 150, 170, t >= 5.0 && t < 11 ? .3 : 0, '200,255,80'); vignette(ctx, .55); }
    if (t >= 10.9 && t < 11.4) { const k = prog(t, 10.9, 11.4); ctx.save(); ctx.globalAlpha = 1 - k; burst(ctx, 900, 1530, 180 + k * 80, '#ffe14d', 12, t); emo(ctx, '💥', 900, 1520, 200); ctx.restore(); }
    drawBubbles(ctx);
  }

  function bedroom(ctx, t) {
    bgRoom(ctx, { window: 230, poster: 880, night: true, wall: '#4a3f99', wall2: '#433890' });
    // bed
    rr(ctx, 60, 1180, 120, 520, 20); inkFill(ctx, '#b07a4f', 11); rr(ctx, 900, 1300, 120, 400, 20); inkFill(ctx, '#b07a4f', 11);
    rr(ctx, 120, 1420, 860, 180, 40); inkFill(ctx, '#e8e4f5', 11);
    rr(ctx, 150, 1300, 260, 140, 60); inkFill(ctx, '#ffffff', 10);
    drawChar(ctx, 'pip', { x: 320, y: 1475, s: .95, expr: t >= 20.3 ? 'shock' : 'focus', look: t >= 19.2 ? [1, -.6] : [.4, .8], noArms: true, glow: undefined, noShadow: true });
    // blanket with glow
    ctx.beginPath(); ctx.moveTo(140, 1450); ctx.bezierCurveTo(250, 1350, 420, 1330, 560, 1380); ctx.bezierCurveTo(700, 1300, 850, 1360, 980, 1420); ctx.lineTo(990, 1640); ctx.lineTo(130, 1640); ctx.closePath(); inkFill(ctx, '#ff6fa0', 11);
    ctx.save(); ctx.clip(); for (let i = 0; i < 6; i++) { ell(ctx, 200 + i * 150, 1500 + (i % 2) * 60, 40, 40); ctx.fillStyle = '#ff92b9'; ctx.fill(); } ctx.restore();
    const gl = .55 + .25 * Math.abs(Math.sin(t * 7)) * (t < 20.3 ? 1 : 0);
    lightCone(ctx, 380, 1470, 330, gl, '140,230,255');
    drawChar(ctx, 'mochi', { x: 700, y: 1360, s: .7, expr: t >= 20.25 ? 'laugh' : 'meh', look: [-1, .5], glow: t < 20.3 ? '#c6ff4a' : undefined, noShadow: true });
    if (t >= 18.8 && t < 20.2) { const p = pop(t, 18.8, .25); bubble(ctx, 250, 1060, 220, 170, 310, 1300, '🤫', p); }
    if (t < 20.9) { nightTint(ctx, .5); vignette(ctx, .6); }
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep03', title: 'Me sneaking to play at 2AM 🎮🌙', duration: 21.6, lines, sfx, music,
    draw(ctx, t) {
      if (t < 17.5) {
        const z = keys(t, [[0, 1.12], [5.2, 1.12], [5.4, 1.28, E.out], [7.0, 1.28], [7.4, 1.12], [10.8, 1.12], [11.0, 1.0, E.out], [11.5, 1.0], [13.4, 1.08], [13.6, 1.0]]);
        const cx = keys(t, [[0, 460], [5.0, 460], [5.4, 560, E.out], [7.4, 600], [10.8, 640], [11.0, 540]]);
        const cy = keys(t, [[0, 1260], [5.0, 1260], [5.4, 1210, E.out], [7.0, 1210], [7.4, 1200], [10.8, 1200], [11.0, 960]]);
        cam(ctx, { z, x: cx, y: cy, shake: (t > 10.9 && t < 11.3) ? 24 : 0 }, () => hall(ctx, t));
        caption(ctx, 'Me sneaking to play at *2AM* 🎮', 0.0, 270, 92, 5.0);
        if (t >= 11.3 && t < 11.45) flash(ctx, .8);
      } else {
        cam(ctx, { z: t >= 20.3 ? 1.08 : 1, shake: t > 20.3 && t < 20.6 ? 14 : 0 }, () => bedroom(ctx, t));
        caption(ctx, '*Plan B* 😎', 17.75, 300, 110, 20.2);
        if (t >= 20.9) { flash(ctx, prog(t, 20.9, 21.0) * .95, '#fff6c9'); }
      }
      iris(ctx, t >= 17.0 && t < 17.5 ? prog(t, 17.0, 17.5) : (t >= 17.5 && t < 17.9 ? 1 - prog(t, 17.5, 17.9) : 0), 420, 1300);
    } };
})();
