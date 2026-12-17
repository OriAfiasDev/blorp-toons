// EP13 — 5 minutes of GAMING vs 5 minutes of WAITING (F1 relatable skit, gaming / time)
// Mom gives Pip 5 more minutes of games: the timer flies from 5:00 to 0:00 in a blink. Later Mom says
// dinner is in 5 minutes: the timer crawls (4:59 ... 4:58) and Pip grows cobwebs. Bo brings the plates,
// they set the table together and the time flies again. Value beat: helping makes the wait go fast.
// Loop: Mochi is already eating from Pip's plate.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const DUR = 15.0, FAST0 = 1.6, FAST1 = 3.4, CUT = 6.4, BO = 10.6, SET0 = 11.2, SET1 = 12.5, DINNER = 12.6, MOCHI = 13.7;
  const MB = (text, o = {}) => Object.assign({ text, x: 720, y: 780, w: 260, h: 180, tx: 900, ty: 1000 }, o);
  const PB = (text, o = {}) => Object.assign({ text, x: 380, y: 1000, w: 210, h: 165, tx: 520, ty: 1200 }, o);
  const lines = [
    L('mom', 0.35, .9, 'talk', MB('5️⃣ ⏰')),
    L('pip', 1.15, .4, 'happy'),
    L('mom', 3.5, .7, 'angry', MB('⏰❗', { shout: true })),
    L('pip', 4.15, .5, 'shock', PB('❓', { shout: true })),
    L('pip', 4.8, .6, 'question', PB('🙏')),
    L('pip', 5.6, .6, 'sad'),
    L('mom', 6.7, .9, 'happy', MB('🍝 5️⃣ ⏰', { x: 760, y: 700, ty: 940 })),
    L('pip', 7.45, .4, 'happy'),
    L('pip', 8.6, .7, 'sad'),
    L('pip', 9.6, .8, 'whisper'),
    L('bo', BO + .25, .6, 'talk', { text: '🤝', x: 330, y: 760, w: 200, h: 160, tx: 230, ty: 960 }),
    L('pip', BO + .75, .4, 'gasp'),
    L('pip', 12.9, .5, 'laugh'), L('bo', 12.95, .5, 'laugh'),
    L('mochi', MOCHI + .1, .5, 'purr'),
    L('pip', 14.1, .5, 'shock'),
  ];
  const TIMES = [7.4, 8.4, 9.4, 10.4];
  const sfx = [
    { t: 0.05, name: 'clicks', dur: 1.4, g: .5 }, { t: .3, name: 'whoosh', p: .8 }, { t: 1.15, name: 'ding', p: 1.2 },
    { t: FAST0, name: 'zoom' }, { t: FAST0 + .05, name: 'clicks', dur: 1.8, g: .8 }, { t: FAST0 + .1, name: 'rewind', dur: 1.7, g: .5 },
    { t: FAST1, name: 'buzzer' }, { t: 3.5, name: 'whoosh', p: .8 }, { t: 4.15, name: 'scratch' }, { t: 5.55, name: 'switch' }, { t: 5.6, name: 'bloop_down' },
    { t: 6.1, name: 'whoosh', p: .6 }, { t: 6.65, name: 'whoosh', p: .8 }, { t: 7.45, name: 'pop', p: 1.2 },
    ...TIMES.map((t) => ({ t, name: 'tick' })), { t: 8.0, name: 'tick', g: .5 }, { t: 9.0, name: 'tick', g: .5 }, { t: 10.0, name: 'tick', g: .5 },
    { t: 9.3, name: 'crickets', dur: 1.2 }, { t: 9.5, name: 'melt', g: .6 },
    { t: BO, name: 'whoosh' }, { t: BO + .75, name: 'boing' }, { t: SET0, name: 'zoom', p: 1.1 },
    ...[0, 1, 2, 3].map((i) => ({ t: SET0 + .15 + i * .3, name: 'pop', p: 1 + i * .1 })), { t: SET1, name: 'ding' },
    { t: DINNER + .1, name: 'sparkle' }, { t: DINNER + .15, name: 'magic', g: .6 }, { t: 13.1, name: 'hit', g: .6 },
    { t: MOCHI, name: 'pop', p: 1.4 }, { t: MOCHI + .3, name: 'gulp' }, { t: 14.4, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 124, seed: 13, sections: [{ t0: 0, t1: FAST0, gain: .7 }, { t0: FAST0, t1: FAST1, tempo: 1.7, gain: .9 }, { t0: SET0, t1: SET1, tempo: 1.6, gain: .9 }, { t0: DINNER, t1: DUR, gain: .85 }] };

  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  function timerLeft(t) { // seconds left on the on-screen timer
    if (t < FAST0) return 300;
    if (t < CUT) return Math.max(0, 300 * (1 - prog(t, FAST0, FAST1)));
    if (t < SET0) { let n = 300; for (const tt of TIMES) if (t >= tt + .5) n -= 1; return n; }
    return Math.max(0, 297 * (1 - prog(t, SET0, SET1)));
  }
  function timerPill(ctx, t) {
    const show = (t >= .9 && t < CUT) || (t >= 7.3 && t < DINNER + .3); if (!show) return;
    const left = timerLeft(t), urgent = left <= 0;
    const p = pop(t, t < CUT ? .9 : 7.3, .25), wob = (t >= FAST0 && t < FAST1) || (t >= SET0 && t < SET1) ? Math.sin(t * 40) * .05 : 0;
    ctx.save(); ctx.translate(540, 520); ctx.rotate(wob); ctx.scale(p, p);
    rr(ctx, -190, -62, 380, 124, 34); inkFill(ctx, urgent ? '#ff3d5a' : '#2b2842', 9);
    txt(ctx, '⏱ ' + mmss(left), 0, 6, 76, { stroke: 10 }); ctx.restore();
    if ((t >= FAST0 && t < FAST1) || (t >= SET0 && t < SET1)) { txt(ctx, '▶▶', 800, 520, 70, { stroke: 9, col: '#ffe14d' }); }
  }

  function screen(t) {
    return (c, w, h) => {
      const off = t >= 5.6;
      if (off) { c.fillStyle = '#16122b'; c.fillRect(0, 0, w, h); if (t < 5.8) { c.fillStyle = '#fff'; c.fillRect(0, h / 2 - 4 * (1 - prog(t, 5.6, 5.8)) * 20, w, 8); } return; }
      const fast = t >= FAST0 && t < FAST1, sp = fast ? 9 : 2;
      c.fillStyle = '#3a2d7a'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 9; i++) { const x = ((i * 130 - t * 120 * sp) % (w + 130) + w + 130) % (w + 130) - 65; rr(c, x, h * .62 - (i % 3) * 30, 70, 120, 8); c.fillStyle = '#6c5ce7'; c.fill(); }
      c.fillStyle = '#2bd47d'; c.fillRect(0, h * .82, w, h * .18);
      drawChar(c, 'pip', { x: w * .3, y: h * .84 - Math.abs(Math.sin(t * sp * 1.5)) * 50, s: .24, noShadow: true, mouth: 0, blink: 0, expr: 'joy', look: [1, 0] });
      for (let i = 0; i < 4; i++) { const x = ((w * .9 - i * 110 - t * 90 * sp) % w + w) % w; emo(c, '⭐', x, h * .35 + (i % 2) * 40, 40); }
      txt(c, 'LEVEL ' + (fast ? 3 + Math.floor(prog(t, FAST0, FAST1) * 6) : (t >= FAST1 ? 9 : 3)), w / 2, 44, 34, { stroke: 7 });
    };
  }

  function gameRoom(ctx, t) {
    bgRoom(ctx, { wall: '#6c8cff', wall2: '#5f7ef0', floor: '#c98a5b', poster: 170 });
    monitor(ctx, 300, 820, 500, 320, screen(t));
    rr(ctx, 120, 1000, 360, 30, 8); inkFill(ctx, '#8a5a3b', 8);
    // beanbag
    ell(ctx, 560, 1830, 250, 120); inkFill(ctx, '#ff4f6d', 11);
    const fast = t >= FAST0 && t < FAST1, mash = fast ? noise1(t * 30, 2) * 12 : (t < FAST0 ? noise1(t * 12, 2) * 4 : 0);
    let expr = 'focus', look = [-1, -.4], hl = [-80, -120 + mash], hr = [80, -120 - mash], held = (c, a, b) => controller(c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 8, .95, 0);
    if (t >= 1.15 && t < FAST0) expr = 'joy';
    if (fast) expr = 'joy';
    if (t >= FAST1) { expr = 'shock'; look = [1, -.3]; }
    if (t >= 4.8) { expr = 'nervous'; hl = [-70, -260]; hr = [70, -260]; held = null; }
    if (t >= 5.55) { expr = 'sad'; look = [-.6, .4]; hl = [-120, -60]; hr = [120, -60]; }
    drawChar(ctx, 'pip', { x: 560, y: 1760, s: 1.2, noFeet: true, expr, look, hl, hr, held, sweat: t >= FAST1 && t < 5.5 ? 1 : 0,
      squash: t >= FAST1 && t < FAST1 + .2 ? -.1 : 0 });
    if (t >= 5.6) controller(ctx, 340, 1880, .9, .5);
    if (fast) { speedLines(ctx, 1350, 1900, -1, t); for (let i = 0; i < 6; i++) emo(ctx, '💨', 820 + i * 30, 1500 + i * 60, 60, 0, .7); }
    // Mom in the doorway on the right
    const momY = t < 3.0 ? keys(t, [[0, 2500], [.3, 1560, E.out], [1.4, 1560], [1.7, 2500, E.in]]) : keys(t, [[3.35, 2500], [3.6, 1560, E.out]]);
    if (t < 1.7 || t >= 3.35) drawChar(ctx, 'mom', { x: 990, y: momY, s: 1.0, look: [-.8, 0], tilt: t >= 4.8 && t < 5.5 ? Math.sin(t * 14) * .05 : 0 });
    if (t >= 3.5 && t < 4.6) mark(ctx, '!', 820, 1100, 110, 3.5, '#ffe14d', .2);
  }

  function table(ctx) {
    rr(ctx, 40, 1500, W - 80, 50, 14); inkFill(ctx, '#fff3d6', 11);
    rr(ctx, 80, 1550, W - 160, 230, 0); inkFill(ctx, '#e39b5c', 11);
    for (let x = 160; x < W - 120; x += 190) { ctx.beginPath(); ctx.moveTo(x, 1560); ctx.lineTo(x, 1770); inkLine(ctx, 6, 'rgba(27,21,48,.25)'); }
    ctx.fillStyle = '#c47a3e'; ctx.fillRect(0, 1780, W, H - 1780);
  }

  function kitchen(ctx, t) {
    bgRoom(ctx, { wall: '#7fd1b9', wall2: '#6cc4aa', floor: '#c47a3e', window: 800 });
    // cupboards
    rr(ctx, 60, 280, 380, 300, 14); inkFill(ctx, '#f6d28b', 10); ctx.beginPath(); ctx.moveTo(250, 290); ctx.lineTo(250, 570); inkLine(ctx, 7);
    const waiting = t < BO + .6;
    const sag = waiting ? keys(t, [[7.6, 0], [8.5, .5], [9.3, 1]]) : 0;
    let expr = 'happy', look = [.4, -.6];
    if (t >= 7.9) expr = 'meh';
    if (t >= 8.6) { expr = 'sad'; look = [0, -1]; }
    if (t >= 9.3) expr = 'sleepy';
    if (t >= BO + .7) { expr = 'shock'; look = [-1, 0]; }
    if (t >= SET0) { expr = 'joy'; look = [-.5, 0]; }
    if (t >= MOCHI + .3) { expr = 'shock'; look = [1, .3]; }
    const drum = t >= 7.6 && t < 8.6 ? Math.abs(Math.sin(t * 22)) * 18 : 0;
    const highFive = t >= 12.95 && t < 13.45;
    // Pip behind the table (left of centre)
    drawChar(ctx, 'pip', { x: 560, y: 1530 + sag * 50, s: 1.2, noFeet: true, expr, look, tilt: sag * .15,
      hl: highFive ? [-200, -430] : (t >= SET0 && t < SET1 ? [-150, -300] : [-150, -200 + drum]), hr: t < 8.6 ? [150, -190 - drum] : (highFive ? [160, -260] : [150, -190]),
      held: t >= 7.4 && t < BO + .7 ? (c, a, b) => emo(c, '🍴', b[0] + 10, b[1] - 50, 80, .3) : null });
    if (t >= 9.3 && t < BO + .7) { emo(ctx, '🕸️', 440, 1080, 130, -.2, prog(t, 9.3, 9.7)); emo(ctx, '🕸️', 700, 1130, 100, .3, prog(t, 9.6, 10.0)); emo(ctx, '💤', 740, 1000 - (t * 40) % 60, 80); }
    // Bo brings the plates from the left
    if (t >= BO) {
      const bx = keys(t, [[BO, -260], [BO + .35, 230, E.out]]);
      drawChar(ctx, 'bo', { x: bx, y: 1540, s: 1.05, noFeet: true, expr: t >= 12.9 ? 'laugh' : (t >= SET0 ? 'joy' : 'happy'), look: [1, -.2], mouth: talk('bo'),
        hl: [-150, -250], hr: highFive ? [170, -430] : [150, -250],
        held: t < SET0 ? (c, a, b) => { for (let i = 0; i < 4; i++) emo(c, '🍽️', (a[0] + b[0]) / 2, a[1] - 40 - i * 34, 110); } : null });
      if (highFive) burst(ctx, 390, 1080, 90 * pop(t, 12.95, .2), '#ffe14d', 10);
    }
    // Mochi
    table(ctx);
    if (t < MOCHI && t >= CUT) { drawChar(ctx, 'mochi', { x: 940, y: 1510, s: .6, expr: 'sleepy', look: [-1, 0], noShadow: true }); }
    // plates flying onto the table while they set it
    const SPOTS = [200, 420, 660, 880];
    SPOTS.forEach((x, i) => { const st = SET0 + .15 + i * .3; if (t < st) return; const p = Math.min(prog(t, st, st + .25), 1);
      emo(ctx, '🍽️', lerp(260, x, p), lerp(1350, 1505, p) - Math.sin(p * Math.PI) * 260, 120); });
    if (t >= SET0 && t < SET1) { speedLines(ctx, 1200, 1500, 1, t); }
    // Mom with dinner
    if (t >= 6.4 && t < 8.0) drawChar(ctx, 'mom', { x: 960, y: keys(t, [[6.4, 2500], [6.7, 1560, E.out], [7.6, 1560], [8.0, 2500, E.in]]), s: 1.0, look: [-.8, 0] });
    if (t >= DINNER) {
      const k = pop(t, DINNER, .35); emo(ctx, '🍝', 800, 1440, 200 * k);
      if (t < MOCHI + .4) for (let i = 0; i < 5; i++) emo(ctx, '✨', 660 + i * 70, 1290 + Math.sin(t * 6 + i) * 20, 56);
    }
    if (t >= MOCHI) { const k = pop(t, MOCHI, .3);
      drawChar(ctx, 'mochi', { x: 820, y: 1500, s: .7 * k, expr: 'smug', look: [-.4, .2], noShadow: true });
      emo(ctx, '🍝', 820, 1520, 150); emo(ctx, '😋', 950, 1250, 80 * k); }
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep13', title: '5 minutes of GAMING vs 5 minutes of WAITING ⏰😩', duration: DUR, thumbT: 9.9, lines, sfx, music,
    draw(ctx, t) {
      let shake = 0; if ((t >= FAST1 && t < FAST1 + .25) || (t >= MOCHI && t < MOCHI + .3)) shake = 12;
      const z = t >= 9.2 && t < BO ? keys(t, [[9.2, 1], [10.0, 1.12, E.inOut]]) : 1;
      cam(ctx, { z, x: 560, y: 1450, shake }, () => (t < CUT ? gameRoom(ctx, t) : kitchen(ctx, t)));
      timerPill(ctx, t);
      if (t < CUT) caption(ctx, '*5 minutes* of GAMING 🎮', 0.0, 260, 96, CUT);
      else if (t < SET0) caption(ctx, '*5 minutes* of WAITING 🍝', CUT + .1, 260, 96, SET0);
      else if (t < DINNER) caption(ctx, 'Helping = time *FLIES* ⚡', SET0, 260, 92, DINNER);
      else caption(ctx, 'Time is *WEIRD* ⏰😅', DINNER, 260, 96);
      whipe(ctx, prog(t, 6.05, 6.75));
      if (t >= FAST1 && t < FAST1 + .08) flash(ctx, .4, '#ff3d5a');
    } };
})();