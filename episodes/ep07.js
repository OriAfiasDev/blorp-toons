// EP07 — Ranking homework excuses (F5 ranking, Pip + teacher, Bo + Mochi cameo)
// Pip tries three excuses on the teacher (dog ate it: he has a CAT / WiFi down: it was on paper / did it in a
// dream). Each gets a tier stamp. S tier: he actually did it, with big brother Bo helping. Value beat: Bo helps.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (x, y, w, h, tx, ty, text, o = {}) => Object.assign({ x, y, w, h, tx, ty, text }, o);
  const DUR = 19.0;
  const SEG = [2.4, 6.4, 10.4, 14.4, DUR];
  const TEACH = { kind: 'tall', color: '#ff9f68', shade: '#e07b45', shoe: '#3a2d5c', acc: ['curl'], expr: 'meh' };
  const PB = (text, t, o = {}) => B(440, 1010, 270, 180, 360, 1230, text, o);
  const TB = (text) => B(700, 1000, 250, 170, 780, 1200, text);
  const dreamDone = (c) => { paper(c, 0, 0, .55, -.08, (cc) => { for (let i = 0; i < 4; i++) { cc.beginPath(); cc.moveTo(-70, -80 + i * 40); cc.lineTo(70, -80 + i * 40); inkLine(cc, 7, '#3a5bd9'); } emo(cc, '✅', 50, 90, 70); }); emo(c, '✨', -110, -60, 50); emo(c, '✨', 110, 50, 44); };
  const lines = [
    L('pip', 1.0, .5, 'gasp'),
    L('pip', 2.7, .9, 'talk', PB('🐶📄', 2.7)),
    L('mochi', 3.65, .5, 'meow'),
    L('teacher', 4.3, .7, 'question', TB('🐱❓')),
    L('pip', 6.7, .9, 'talk', PB('📶❌', 6.7)),
    L('teacher', 8.0, .7, 'talk'),
    L('pip', 8.55, .35, 'shock'),
    L('pip', 10.7, 1.2, 'happy', B(450, 980, 300, 260, 360, 1230, dreamDone, { hold: 1.0 })),
    L('teacher', 12.2, .8, 'laugh'),
    L('bo', 15.0, .6, 'talk'),
    L('pip', 16.1, .5, 'happy'),
    L('pip', 17.4, .6, 'laugh'), L('bo', 17.45, .6, 'laugh'),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.4, name: 'pop' }, { t: 1.1, name: 'gulp' },
    { t: 2.3, name: 'whoosh' }, { t: 3.55, name: 'boing' }, { t: 4.2, name: 'crickets', dur: .7, g: .7 }, { t: 5.0, name: 'stamp' }, { t: 5.05, name: 'buzzer', g: .6 },
    { t: 6.3, name: 'whoosh' }, { t: 6.6, name: 'clicks', dur: 1.0, g: .4 }, { t: 7.95, name: 'pop', p: .8 }, { t: 8.5, name: 'zoom' }, { t: 9.0, name: 'stamp' }, { t: 9.05, name: 'trombone', g: .7 },
    { t: 10.3, name: 'whoosh' }, { t: 10.7, name: 'magic', g: .7 }, { t: 12.15, name: 'rimshot', g: .6 }, { t: 13.0, name: 'stamp' }, { t: 13.05, name: 'ding' },
    { t: 14.3, name: 'whoosh' }, { t: 14.6, name: 'scribble', dur: 1.3 }, { t: 16.0, name: 'pop', p: 1.2 }, { t: 16.6, name: 'hit' }, { t: 16.62, name: 'sparkle' },
    { t: 17.1, name: 'drumroll', dur: .4, g: .6 }, { t: 17.5, name: 'stamp' }, { t: 17.55, name: 'magic' }, { t: 18.4, name: 'rimshot' },
  ];
  const music = { style: 'quirky', bpm: 116, seed: 7, sections: [{ t0: 0, t1: 8.5, gain: .85 }, { t0: 8.5, t1: 9.4, cut: true }, { t0: 9.5, t1: 14.4, gain: .85 }, { t0: 14.4, t1: 19.0, gain: .9 }] };

  const TIERS = [['D', 'THE DOG ATE IT', '#ff3d5a'], ['C', 'THE WIFI WAS DOWN', '#ff9f1c'], ['B', 'I DID IT IN A DREAM', '#3a86ff'], ['S', 'DOING IT WITH BO', '#f5b82e']];
  const STAMP = [5.0, 9.0, 13.0, 17.5];

  function stamp(ctx, letter, col, t0, x, y) {
    if (T < t0) return; const p = keys(T, [[t0, 2.4], [t0 + .14, 1, E.out]]);
    ctx.save(); ctx.translate(x, y); ctx.rotate(-.18); ctx.scale(p, p);
    ell(ctx, 0, 0, 120, 120); inkFill(ctx, col, 12); ell(ctx, 0, 0, 96, 96); inkLine(ctx, 7, 'rgba(255,255,255,.8)');
    txt(ctx, letter, 0, 8, 150, { stroke: 24 });
    ctx.restore();
    if (letter === 'S') for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + T * 1.5; emo(ctx, '✨', x + Math.cos(a) * 190, y + Math.sin(a) * 190, 60); }
  }
  function blankSheet(c) { txt(c, 'HOMEWORK', 0, -100, 34, { stroke: 0, col: INK }); }
  function doneSheet(fill) { return (c) => { txt(c, 'HOMEWORK', 0, -100, 34, { stroke: 0, col: INK }); for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-80, -50 + i * 40); c.lineTo(-80 + 160 * clamp(fill * 5 - i), -50 + i * 40); inkLine(c, 7, '#3a5bd9'); } if (fill >= 1) emo(c, '✅', 60, 95, 64); }; }
  const spinScreen = (cc) => { cc.fillStyle = '#2b2842'; cc.fillRect(-40, -70, 80, 140); spinner(cc, 0, 0, 22, T); };

  function teacher(ctx, t, expr, extra = {}) {
    drawChar(ctx, TEACH, Object.assign({ x: 790, y: 1700, s: 1.05, expr, look: [-1, 0], mouth: talk('teacher') }, extra));
  }

  function dog(ctx, t) {
    bgClass(ctx, { boardText: 'HOMEWORK? 📚' });
    const caught = t >= 4.1;
    drawChar(ctx, 'pip', { x: 330, y: 1700, s: 1.25, expr: caught ? 'nervous' : 'smug', sweat: caught ? 1 : 0, look: caught ? [.6, .2] : [1, -.3],
      hr: [170, -260], hl: [-170, -90] });
    if (t >= 3.55) { const y = keys(t, [[3.55, 2200], [3.8, 1720, E.back]]);
      drawChar(ctx, 'mochi', { x: 120, y, s: .75, expr: 'happy', look: [1, -.4], hr: [60, -170], hl: [-60, -120],
        held: (c, hl, hr) => paper(c, hr[0] + 20, hr[1] - 40, .45, .3) }); }
    teacher(ctx, t, caught ? 'meh' : 'focus', { look: caught ? [-1, .3] : [-1, 0] });
    if (t > 4.1 && t < 5.0) mark(ctx, '?', 960, 1100, 120, 4.15, '#ffe14d', .2);
    drawBubbles(ctx);
  }
  function wifiSeg(ctx, t) {
    bgClass(ctx, { boardText: 'HOMEWORK? 📚' });
    const shocked = t >= 8.5;
    drawChar(ctx, 'pip', { x: 330, y: 1700, s: 1.25, expr: shocked ? 'shock' : 'sad', squash: shocked && t < 8.75 ? -.12 : 0, look: shocked ? [1, -.3] : [.6, -.4], sweat: shocked ? 1 : 0,
      hr: [130, -230], hl: [-170, -90], held: (c, hl, hr) => phone(c, hr[0] + 5, hr[1] - 70, .95, .1, '#2b2842', 0, spinScreen) });
    const up = t >= 7.9;
    teacher(ctx, t, up ? 'smug' : 'meh', { hl: up ? [-60, -520] : undefined,
      held: up ? (c, hl, hr) => paper(c, hl[0] - 10, hl[1] - 120, .8 * pop(t, 7.9, .25), -.1, doneSheet(0)) : null });
    if (t > 8.5 && t < 9.4) mark(ctx, '!', 120, 1080, 140, 8.52, '#ffe14d', -.2);
    drawBubbles(ctx);
  }
  function dream(ctx, t) {
    bgClass(ctx, { boardText: 'HOMEWORK? 📚' });
    drawChar(ctx, 'pip', { x: 330, y: 1700, s: 1.25, expr: t < 12.0 ? 'sleepy' : 'happy', look: [.5, -.6], blush: t >= 12.0 ? .8 : 0,
      hr: [150, -120], hl: [-150, -120] });
    if (t >= 10.5 && t < 12.0) for (let i = 0; i < 3; i++) emo(ctx, '💤', 160 + i * 40, 1180 - ((t * 120 + i * 90) % 260), 50 + i * 10, 0, .9);
    teacher(ctx, t, t >= 12.1 ? 'laugh' : 'meh', { look: [-1, -.2] });
    if (t >= 12.15 && t < 13.0) emo(ctx, '😂', 930, 1080, 110 * pop(t, 12.15, .3));
    drawBubbles(ctx);
  }
  function teamwork(ctx, t) {
    bgRoom(ctx, { wall: '#ffb86b', wall2: '#ffa84f', window: 800, floorY: 1480 });
    const writing = t >= 14.6 && t < 16.0, done = t >= 16.0;
    const fill = prog(t, 14.6, 16.0);
    const high5 = t >= 16.5 && t < 17.1;
    // big brother Bo points at the page and helps
    drawChar(ctx, 'bo', { x: 790, y: 1720, s: 1.15, expr: done ? 'happy' : 'focus', look: [-1, .5], mouth: talk('bo'),
      hl: high5 ? [-230, -420] : (done ? [-200, -200] : [-250, -230 + Math.sin(t * 5) * 10]), hr: [140, -150] });
    drawChar(ctx, 'pip', { x: 330, y: 1720, s: 1.3, expr: done ? 'joy' : 'focus', look: done ? [.6, -.6] : [.3, .7], blush: done ? .8 : 0,
      hl: high5 ? [180, -360] : [-150, -150], hr: done ? [160, -330] : [120 + (writing ? Math.sin(t * 40) * 30 : 0), -120],
      held: (c, hl, hr) => paper(c, done ? hr[0] + 20 : 170, done ? hr[1] - 150 : -240, done ? .9 : .8, done ? .08 : 0, doneSheet(fill)) });
    if (high5) burst(ctx, 560, 1240, 130 * pop(t, 16.55, .2), '#ffe14d', 12);
    if (t >= 17.8) drawChar(ctx, 'mochi', { x: 560, y: keys(t, [[17.8, 2200], [18.05, 1760, E.back]]), s: .7, expr: 'happy', look: [0, -1] });
    if (t >= 17.9) emo(ctx, '⭐', 560, 1440, 70 * pop(t, 17.9, .3));
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep07', title: 'Ranking homework EXCUSES 📚😅', duration: DUR, thumbT: 17.7, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#ffcf3f', '#ffbf1f', t);
        drawChar(ctx, 'pip', { x: 430, y: 1650, s: 1.3, expr: 'nervous', sweat: 1, look: [.5, -.3], hl: [-170, -120], hr: [190, -250],
          held: (c, hl, hr) => paper(c, hr[0] + 95, hr[1] - 90, 1.0, .12 + Math.sin(t * 30) * .03, blankSheet) });
        caption(ctx, 'Ranking homework *EXCUSES* 📚', 0.0, 470, 118);
        emo(ctx, '😅', 880, 900, 160 * pop(t, .9, .3), .2);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const st = STAMP[i];
        const punch = (i < 3 ? 1.12 : 1) * (t > st && t < st + .3 ? 1.06 : 1);
        cam(ctx, { z: punch, x: 540, y: i < 3 ? 1330 : 1100, shake: t > st && t < st + .2 ? 14 : 0 }, () => [dog, wifiSeg, dream, teamwork][i](ctx, t));
        label(ctx, TIERS[i][1], 540, 175, TIERS[i][2], SEG[i] + .05, 66);
        stamp(ctx, TIERS[i][0], TIERS[i][2], st, i === 3 ? 540 : 880, i === 3 ? 520 : 880);
        if (i === 3) caption(ctx, '*S* tier: *TEAMWORK* 🤝', 17.6, 1780, 92);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18));
    } };
})();
