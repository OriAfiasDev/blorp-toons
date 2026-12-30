// EP36 — Types of kids at BEDTIME 😴 (F2 types)
// "Just 5 more minutes" plays under the blanket until the clock jumps two hours; the Water Asker gets up for water three
// times; the Instant Sleeper falls asleep standing up mid-yawn; and the last type is Mochi, who takes the whole pillow
// and pushes Pip off the bed.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 160, tx, ty });
  const lines = [
    L('pip', 0.5, .7, 'happy', B('🛏️🌙', 830, 980, 680, 1150, 220)),
    L('pip', 3.0, .7, 'whisper'), L('pip', 5.8, .5, 'shock'),
    L('kid1', 7.8, .5, 'question'), L('kid1', 9.4, .5, 'question'), L('kid1', 11.0, .5, 'question'),
    L('bo', 12.8, .8, 'happy'),
    L('mochi', 17.6, .5, 'purr'), L('pip', 19.2, .5, 'shock'), L('mochi', 20.4, .6, 'purr'),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 0.9, name: 'sparkle' },
    { t: 2.3, name: 'whoosh' }, ...[2.8, 3.1, 3.4, 3.7, 4.0, 4.3].map(t => ({ t, name: 'clicks', p: 1.2 })), { t: 5.0, name: 'rewind' }, { t: 5.8, name: 'tick' }, { t: 6.2, name: 'trombone', p: 1.3 },
    { t: 7.1, name: 'whoosh' }, ...[7.6, 9.2, 10.8].map(t => ({ t, name: 'tiptoe' })), ...[8.6, 10.2, 11.6].map(t => ({ t, name: 'gulp' })),
    { t: 11.9, name: 'whoosh' }, { t: 13.6, name: 'bloop_down', p: .6 }, { t: 14.2, name: 'sparkle', p: .6 }, { t: 16.0, name: 'rimshot' },
    { t: 16.7, name: 'whoosh' }, { t: 17.4, name: 'tiptoe', p: 1.3 }, { t: 18.4, name: 'boing', p: .8 }, { t: 19.0, name: 'thud' }, { t: 20.6, name: 'rimshot' },
  ];
  const music = { style: 'sneaky', bpm: 96, seed: 36, sections: [{ t0: 0, t1: 2.4, style: 'bouncy', gain: .85 }, { t0: 2.4, t1: 7.2, gain: .5 }, { t0: 7.2, t1: 12.0, style: 'quirky', gain: .6 }, { t0: 12.0, t1: 16.8, gain: .4 }, { t0: 16.8, t1: 21.6, style: 'quirky', gain: .6 }] };
  const SEG = [2.4, 7.2, 12.0, 16.8, 21.6];

  function bedroom(ctx, t, o = {}) {
    bgRoom(ctx, { wall: '#3b2f7a', wall2: '#352a70', floor: '#8a5a3b', floorY: 1250, window: 760, night: true });
    clock(ctx, 230, 1050, 80, o.clock !== undefined ? o.clock : 21 * 60);
  }
  function bed(ctx, x, y, blanket = true) { // the bed frame and pillow; draw the blanket after the sleeper with blanketOver()
    rr(ctx, x - 300, y - 150, 600, 150, 20); inkFill(ctx, '#c97f45', 8); rr(ctx, x - 320, y - 300, 40, 300, 12); inkFill(ctx, '#c97f45', 8);
    rr(ctx, x - 280, y - 200, 560, 70, 20); inkFill(ctx, '#ffffff', 7);
  }
  function blanketOver(ctx, x, y, glow = 0) { rr(ctx, x - 260, y - 230, 540, 130, 40); inkFill(ctx, '#3a86ff', 8); for (let i = 0; i < 4; i++) { ell(ctx, x - 180 + i * 120, y - 170, 18, 18); ctx.fillStyle = '#ffd23f'; ctx.fill(); } if (glow) { ctx.save(); ctx.globalAlpha = glow * .6; ell(ctx, x, y - 235, 160, 26); ctx.fillStyle = '#9ff0ff'; ctx.fill(); ctx.restore(); } }
  function pill(ctx, text, t, t0, t1, w = 520) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -w / 2, -58, w, 116, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 60, { stroke: 10 }); ctx.restore(); }

  function fiveMore(ctx, t) {
    const late = t >= 5.0;
    bedroom(ctx, t, { clock: late ? 23 * 60 + 30 : 21 * 60 + Math.floor((t - 2.4) * 2) });
    bed(ctx, 560, 1480);
    drawChar(ctx, 'pip', { x: 560, y: 1310, s: .85, expr: late ? (t >= 5.8 ? 'shock' : 'sleepy') : 'focus', look: [0, .4], mouth: talk('pip'), noShadow: true, hl: [-110, -40], hr: [110, -40],
      held: (c, a, b) => { rr(c, b[0] - 70, b[1] - 60, 140, 70, 24); inkFill(c, '#2b2842', 6); ell(c, b[0] - 35, b[1] - 25, 12, 12); c.fillStyle = '#ff3d5a'; c.fill(); ell(c, b[0] + 35, b[1] - 25, 12, 12); c.fillStyle = '#2bd47d'; c.fill(); } });
    blanketOver(ctx, 560, 1480, .5 + Math.sin(t * 8) * .15);
    pill(ctx, '5 MORE MINUTES... 🎮', t, 2.8, 5.0, 600);
    if (late) { txt(ctx, '2 HOURS LATER', 540, 720, 70 * pop(t, 5.0, .3), { stroke: 12, col: '#ffd23f' }); }
    drawBubbles(ctx);
  }

  function water(ctx, t) {
    bedroom(ctx, t, { clock: 21 * 60 + 20 });
    // Kip walks out and back with a glass three times; the glasses pile up on the shelf
    bed(ctx, 640, 1480);
    const k = (t - 7.2) % 1.6, n = Math.min(3, Math.floor((t - 7.2) / 1.6) + (k > 1.2 ? 1 : 0));
    const walking = k < 1.2, kx = walking ? (k < .6 ? lerp(420, -200, k / .6) : lerp(-200, 420, (k - .6) / .6)) : 420;
    for (let i = 0; i < n; i++) emo(ctx, '🥛', 860 + i * 70, 1190, 70);
    rr(ctx, 780, 1210, 260, 20, 6); inkFill(ctx, '#c97f45', 6);
    drawChar(ctx, KID1, { x: t < 11.2 ? kx : 420, y: 1480, s: .95, expr: t >= 11.2 ? 'smug' : 'happy', look: [walking && k < .6 ? -1 : 1, .1], mouth: talk('kid1'), step: walking && t < 11.2 ? t * 6 : 0, hl: [-150, -150], hr: t >= 11.2 ? [230, -260] : [150, -150],
      held: walking && k >= .6 ? (c, a, b) => emo(c, '🥛', b[0] + 10, b[1] - 30, 70) : null });
    txt(ctx, `x${Math.max(1, n)}`, 880, 1060, 90, { stroke: 12, col: '#ffd23f', rot: .1 });
    pill(ctx, 'CAN I HAVE WATER? 🥛', t, 7.6, 12.0, 620);
    drawBubbles(ctx);
  }

  function instant(ctx, t) {
    bedroom(ctx, t, { clock: 20 * 60 + 30 });
    bed(ctx, 640, 1480);
    // Bo yawns and falls asleep standing up, halfway to the bed
    const asleep = t >= 13.6;
    drawChar(ctx, 'bo', { x: 420, y: 1480, s: .95, expr: asleep ? 'sleepy' : 'happy', look: [1, 0], mouth: asleep ? 0 : talk('bo'), tilt: asleep ? Math.sin(t * 1.5) * .06 : 0, hl: asleep ? [-140, -60] : [-200, -330], hr: asleep ? [140, -60] : [200, -330] });
    if (asleep) for (let i = 0; i < 3; i++) { const q = ((t * .6 + i / 3) % 1); emo(ctx, '💤', 500 + q * 90, 1000 - q * 160, 60, 0, 1 - q); }
    pill(ctx, 'ASLEEP IN 1 SECOND 😴', t, 14.2, 16.8, 620);
    drawBubbles(ctx);
  }

  function cat(ctx, t) {
    bedroom(ctx, t, { clock: 22 * 60 });
    bed(ctx, 560, 1480);
    const pushed = t >= 18.6, fall = prog(t, 18.6, 19.1);
    // Mochi lies on the pillow and stretches; Pip slides off the bed onto the floor
    drawChar(ctx, 'pip', { x: lerp(620, 900, fall), y: lerp(1310, 1560, fall), s: .85, expr: pushed ? 'shock' : 'sleepy', look: [-1, -.2], mouth: talk('pip'), noShadow: true, tilt: pushed ? .3 * (1 - fall) : 0, hl: pushed ? [-200, -300] : [-120, -150], hr: pushed ? [200, -300] : [120, -150] });
    if (!pushed || fall < .5) blanketOver(ctx, 560, 1480);
    const stretch = t >= 17.8 && t < 18.8 ? Math.sin(prog(t, 17.8, 18.8) * Math.PI) : 0;
    drawChar(ctx, 'mochi', { x: t < 17.4 ? lerp(100, 380, prog(t, 16.8, 17.4)) : 380, y: t < 17.4 ? 1480 : 1290, s: .7, expr: t >= 19.4 ? 'smug' : 'happy', look: [1, 0], noShadow: t >= 17.4, hl: [-120, -60], hr: [120 + stretch * 200, -60 - stretch * 40] });
    if (pushed && fall >= .5) blanketOver(ctx, 520, 1480);
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep36', title: 'Types of kids at BEDTIME 😴', duration: 21.6, thumbT: 19.4, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#3b2f7a', '#352a70', t);
        drawChar(ctx, 'pip', { x: 540, y: 1640, s: 1.35, expr: 'happy', look: [0, -.3], mouth: talk('pip'), hl: [-160, -330], hr: [160, -330], held: (c) => emo(c, '🌙', 0, -480, 130) });
        caption(ctx, 'Types of kids at *BEDTIME* 😴', 0.1, 520, 92);
        drawBubbles(ctx);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        cam(ctx, { z: 1.28, x: 540, y: 1140, shake: (i === 3 && t > 19.0 && t < 19.3) ? 14 : 0 }, () => [fiveMore, water, instant, cat][i](ctx, t));
        const names = [['JUST 5 MORE MINUTES', '#3a86ff'], ['THE WATER ASKER', '#2bd47d'], ['THE INSTANT SLEEPER', '#ff9f1c'], ['THE CAT', '#9b5de5']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 230, names[i][1], t0 + .05, 60);
        if (t > 20.6) caption(ctx, 'Which one are *YOU?* 🤔', 20.6, 1450, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), INK);
    } };
})();
