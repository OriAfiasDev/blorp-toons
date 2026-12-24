// EP27 — When the game UPDATE takes forever 🎮 (F1 gaming / home)
// Pip unwraps a new game and the TV says UPDATING 1%. Days and seasons fly past the window, cobwebs grow on Pip,
// the bar stops at 99%... and when it finally says PRESS START, Pip is fast asleep. Mochi walks over the
// controller, the game starts, and she's the one playing.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const BAR = 1.4, WAIT = 2.4, STUCK = 7.0, DONE = 8.6, TWIST = 9.8, DUR = 14.0;
  const lines = [
    L('pip', 0.3, .7, 'joy', { text: '🎮😍', x: 520, y: 780, w: 220, h: 160, tx: 660, ty: 960 }),
    L('pip', BAR + .2, .5, 'shock'),
    L('pip', 3.4, .5, 'meh'), L('pip', 5.2, .6, 'sleepy'),
    L('pip', STUCK + .3, .7, 'nervous'),
    L('mochi', TWIST + .5, .6, 'meow'),
    L('pip', 11.4, .5, 'shock'),
    L('pip', 12.2, 1.0, 'cry'),
  ];
  const sfx = [
    { t: 0.0, name: 'scratch' }, { t: 0.3, name: 'sparkle' }, { t: BAR, name: 'switch' }, { t: BAR + .2, name: 'notif', p: .8 },
    ...[2.6, 3.4, 4.2, 5.0, 5.8, 6.6].map((t, i) => ({ t, name: 'whoosh', p: .6 + i * .05 })), { t: 4.6, name: 'tick' }, { t: 5.6, name: 'tick' },
    { t: STUCK, name: 'drumroll', dur: 1.4 }, { t: DONE, name: 'ding' }, { t: DONE + .2, name: 'sparkle' }, { t: DONE + .6, name: 'crickets', dur: .8 },
    { t: TWIST, name: 'tiptoe' }, { t: TWIST + .5, name: 'clicks', dur: .4 }, { t: TWIST + .7, name: 'magic' }, { t: TWIST + 1.0, name: 'zoom' }, { t: 11.4, name: 'boing', p: .8 }, { t: 12.2, name: 'trombone' }, { t: 13.4, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 118, seed: 27, sections: [{ t0: 0, t1: BAR, gain: .85 }, { t0: BAR, t1: STUCK, style: 'quirky', tempo: 1.5, gain: .7 }, { t0: STUCK, t1: TWIST, style: 'sneaky', gain: .5 }, { t0: TWIST, t1: DUR, gain: .9 }] };
  const GY = 1450;
  const SEASONS = ['❄️', '🌸', '☀️', '🍂', '❄️'];

  function pct(t) { if (t < BAR) return 0; if (t < WAIT) return 1; if (t < STUCK) return Math.round(lerp(1, 99, (t - WAIT) / (STUCK - WAIT))); if (t < DONE) return 99; return 100; }
  function room(ctx, t) {
    bgRoom(ctx, { wall: '#7b6cf6', wall2: '#6a5ae0', floor: '#c98a5b', floorY: 1250 });
    // window: day and night flip by fast while waiting, the seasons change at the sill
    const spin = t >= WAIT && t < STUCK ? (t - WAIT) * 2.2 : 0;
    const night = Math.sin(spin * Math.PI) < 0;
    rr(ctx, 620, 440, 300, 260, 14); inkFill(ctx, night ? '#1f2b6b' : '#8fe3ff', 10);
    if (spin) { const a = spin * Math.PI; emo(ctx, night ? '🌙' : '☀️', 770 + Math.cos(a) * 90, 560 - Math.abs(Math.sin(a)) * 80, 60); }
    else ell(ctx, 720, 560, 60, 26), ctx.fillStyle = '#fff', ctx.fill();
    const si = t < WAIT ? 0 : Math.min(4, Math.floor((t - WAIT) / (STUCK - WAIT) * 5));
    emo(ctx, SEASONS[si], 700, 670, 46); emo(ctx, SEASONS[si], 840, 668, 46);
    ctx.beginPath(); ctx.moveTo(770, 440); ctx.lineTo(770, 700); ctx.moveTo(620, 570); ctx.lineTo(920, 570); inkLine(ctx, 10);
    rr(ctx, 600, 695, 340, 26, 8); inkFill(ctx, '#f4efe2', 8);
    // TV on the left
    monitor(ctx, 330, 880, 360, 230, (c, w, h) => {
      c.fillStyle = '#1e1640'; c.fillRect(0, 0, w, h);
      if (t < BAR) { txt(c, 'NEW GAME!', w / 2, h / 2, 40, { stroke: 6, col: '#ffe14d' }); return; }
      if (t < TWIST + .7) {
        if (t < DONE) { txt(c, 'UPDATING...', w / 2, 70, 34, { stroke: 6, col: '#fff' }); bar(c, 24, h - 90, w - 48, 52, pct(t) / 100, '#2bd47d', pct(t) + '%'); }
        else txt(c, 'PRESS START', w / 2, h / 2, 40, { stroke: 6, col: '#ffe14d' });
      } else { c.fillStyle = '#2bd47d'; c.fillRect(0, h * .6, w, h * .4); emo(c, '🏎️', w * .3 + Math.sin(t * 3) * 40, h * .6, 70); emo(c, '🏁', w * .8, h * .35, 50); }
    });
  }
  function couch(ctx, front) {
    if (!front) { rr(ctx, 560, 1150, 440, 190, 50); inkFill(ctx, '#ff6b81', 10); }
    else { rr(ctx, 520, 1320, 520, 130, 40); inkFill(ctx, '#ff7f92', 10); rr(ctx, 500, 1250, 90, 200, 40); inkFill(ctx, '#e8566c', 9); rr(ctx, 960, 1250, 90, 200, 40); inkFill(ctx, '#e8566c', 9); }
  }

  function scene(ctx, t) {
    room(ctx, t);
    couch(ctx, false);
    const asleep = t >= 5.6 && t < 11.4, holding = t < 5.6;
    const expr = t < BAR ? 'joy' : t < WAIT ? 'shock' : t < 5.2 ? 'meh' : t < STUCK ? 'sleepy' : t < 7.8 ? 'nervous' : asleep ? 'sleepy' : t < 12.0 ? 'shock' : 'cry';
    drawChar(ctx, 'pip', { x: 780, y: 1400, s: .95, noFeet: true, noShadow: true, expr, look: asleep ? [0, .3] : [-1, -.1], mouth: talk('pip'), tilt: asleep ? -.3 : 0,
      hl: holding ? [-60, -100] : [-150, -60], hr: holding ? [60, -100] : [150, -60], sweat: t >= STUCK && t < DONE ? 1 : 0,
      held: holding ? (c, a, b) => controller(c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, .7, 0) : null });
    couch(ctx, true);
    // cobwebs and dust grow while he waits
    if (t >= 4.0 && t < 11.4) { const k = Math.min(1, prog(t, 4.0, 7.6)); emo(ctx, '🕸️', 610, 1110, 110 * k, 0, .9); emo(ctx, '🕸️', 960, 1130, 90 * k, .4, .9); }
    if (asleep) for (let i = 0; i < 2; i++) { const k = ((t - 5.6) * .6 + i / 2) % 1; emo(ctx, '💤', 880 + k * 100, 1060 - k * 160, 50, 0, 1 - k); }
    // the controller drops to the floor when he falls asleep; Mochi walks over it at the twist
    const cx = 640, cy = 1470;
    if (!holding) controller(ctx, cx, cy, .8, .15);
    if (t >= TWIST) {
      const mx = keys(t, [[TWIST, 1100], [TWIST + .5, cx + 10, E.out]]);
      drawChar(ctx, 'mochi', { x: mx, y: cy + 20, s: .8, expr: t >= 11.0 ? 'smug' : 'happy', look: t >= TWIST + .7 ? [-1, -.4] : [-1, .3], step: t < TWIST + .5 ? t * 3 : 0 });
      if (t >= TWIST + .5 && t < TWIST + 1.0) burst(ctx, cx, cy - 40, 90 * pop(t, TWIST + .5, .2), '#ffe14d', 8);
    }
    if (t >= DONE && t < DONE + .8) for (let i = 0; i < 5; i++) emo(ctx, '✨', 200 + i * 70, 720 + Math.sin(t * 8 + i) * 20, 40);
    if (t >= STUCK && t < DONE) { const p = pop(t, STUCK, .3); ctx.save(); ctx.translate(540, 760); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -200, -56, 400, 112, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, '99%... 😩', 0, 4, 60, { stroke: 10 }); ctx.restore(); }
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep27', title: 'When the game UPDATE takes forever 🎮', duration: DUR, thumbT: 7.2, lines, sfx, music,
    draw(ctx, t) {
      cam(ctx, { z: 1.28, x: 540, y: 1100, shake: t >= 11.4 && t < 11.6 ? 12 : 0 }, () => scene(ctx, t));
      if (t < TWIST) caption(ctx, 'When the game *UPDATE* takes forever 🎮', 0.0, 250, 86, TWIST);
      else caption(ctx, '*MOCHI* pressed START 😼', TWIST, 250, 92);
    } };
})();
