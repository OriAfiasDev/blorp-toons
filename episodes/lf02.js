// LF02 — Pip and the Giant Snowball (original 16:9 long-form episode, ~2:16)
// Pip rolls a snowball that grows and grows until it gets away from him, rolls down the yard and flattens Bo's
// snow fort. Pip says sorry, the brothers team up and turn the giant ball into the biggest snowman ever. Mochi
// steals the carrot nose, Pip trades her a fish cracker for it, and a gust of wind puts the snowman's hat on Mochi.
// Value beat (BIBLE rule 7): saying sorry, teamwork, a fair trade.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 220) => ({ text, x, y, w, h: 160, tx, ty });
  const GY = 900, FY = 760;
  const S = { title: 0, out: 8, roll: 24, crash: 46, team: 62, carrot: 84, nose: 104, wind: 120, end: 130 }, DUR = 136;

  const lines = [
    L('pip', 1.2, .8, 'happy', B('❄️', 1300, 560, 1100, 700, 180)),
    L('pip', 10.6, .8, 'laugh', B('❄️😍', 1150, 420, 1000, 580)),
    L('pip', 18.4, .6, 'laugh'),
    L('pip', 26.0, .6, 'focus'), L('pip', 31.0, .7, 'joy'), L('pip', 36.4, .6, 'shock'), L('pip', 39.0, .8, 'scream'), L('pip', 42.0, .6, 'scream'),
    L('bo', 47.0, .7, 'happy', B('🏰😎', 1450, 330, 1350, 480)),
    L('bo', 50.4, .5, 'shock'), L('bo', 52.6, .9, 'angry', B('😤', 1300, 340, 1250, 500, 180)),
    L('pip', 55.0, .9, 'sad', B('🙏😢', 760, 380, 860, 540)),
    L('bo', 58.0, .7, 'happy', B('🤝⛄', 1300, 340, 1250, 500)),
    L('pip', 64.0, .6, 'focus'), L('bo', 66.0, .6, 'focus'), L('bo', 70.4, .5, 'focus'), L('pip', 76.0, .7, 'joy'), L('bo', 80.2, .7, 'laugh'),
    L('pip', 85.6, .6, 'happy', B('🥕', 760, 380, 820, 540, 180)),
    L('mochi', 88.2, .6, 'evil'), L('pip', 89.0, .6, 'shock'), L('pip', 91.4, .5, 'scream'), L('pip', 93.4, .5, 'scream'),
    L('pip', 96.6, .8, 'laugh', B('💡🐟', 760, 380, 820, 540)),
    L('mochi', 99.4, .7, 'meow'), L('mochi', 101.0, .7, 'purr'),
    L('pip', 106.6, .6, 'focus'), L('bo', 107.0, .6, 'nervous'), L('pip', 111.0, .9, 'joy'), L('bo', 111.4, .8, 'laugh'),
    L('pip', 123.4, .6, 'laugh'), L('bo', 123.6, .7, 'laugh'), L('mochi', 124.4, .8, 'purr'),
    L('pip', 131.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 131.6, .6, 'happy'), L('mochi', 132.2, .6, 'meow'),
  ];
  const sfx = [
    { t: 0.1, name: 'whoosh' }, { t: .5, name: 'boing' }, { t: 1.0, name: 'sparkle' }, { t: 3.0, name: 'ding' },
    { t: 7.8, name: 'whoosh' }, { t: 9.0, name: 'creak' }, { t: 10.0, name: 'magic' }, { t: 12.6, name: 'boing' }, { t: 13.3, name: 'thud', p: 1.3 }, { t: 15.0, name: 'zip', p: .6 }, { t: 16.0, name: 'zip', p: .7 }, { t: 18.2, name: 'sparkle' },
    { t: 23.8, name: 'whoosh' }, ...Array.from({ length: 8 }, (_, i) => ({ t: 25 + i * 1.3, name: 'scratch', p: .5 + i * .03 })), { t: 35.0, name: 'drumroll', dur: 1.2 },
    { t: 36.4, name: 'creak' }, { t: 37.0, name: 'boing', p: .7 }, { t: 37.4, name: 'zoom' }, ...[38.2, 39.4, 40.6, 41.8, 43.0].map(t => ({ t, name: 'tiptoe', p: 1.3 })),
    { t: 45.8, name: 'whoosh' }, { t: 47.4, name: 'sparkle' }, { t: 49.6, name: 'zoom' }, { t: 50.4, name: 'crash' }, { t: 50.5, name: 'thud' }, { t: 51.2, name: 'crickets', dur: 1.0 },
    { t: 52.6, name: 'stamp' }, { t: 55.0, name: 'bloop_down' }, { t: 58.0, name: 'ding' }, { t: 58.4, name: 'magic' },
    { t: 61.8, name: 'whoosh' }, { t: 64.0, name: 'scratch', p: .6 }, { t: 66.0, name: 'boing', p: .6 }, { t: 67.0, name: 'thud' }, { t: 70.0, name: 'boing', p: .6 }, { t: 71.0, name: 'thud', p: 1.2 },
    { t: 74.0, name: 'pop' }, { t: 74.6, name: 'pop' }, { t: 75.2, name: 'pop', p: 1.2 }, { t: 76.0, name: 'sparkle' }, { t: 80.0, name: 'ding' },
    { t: 83.8, name: 'whoosh' }, { t: 86.0, name: 'tiptoe' }, { t: 88.0, name: 'zip', p: 1.5 }, { t: 88.4, name: 'scratch' },
    ...[89.6, 90.4, 91.2, 92.0, 92.8, 93.6].map((t, i) => ({ t, name: i % 2 ? 'tiptoe' : 'boing', p: 1.2 })), { t: 94.4, name: 'thud' }, { t: 96.4, name: 'ding' }, { t: 96.6, name: 'magic' },
    { t: 99.2, name: 'pop' }, { t: 100.0, name: 'gulp' }, { t: 100.6, name: 'sparkle' },
    { t: 103.8, name: 'whoosh' }, { t: 105.0, name: 'boing', p: .8 }, { t: 108.6, name: 'pop', p: .8 }, { t: 109.0, name: 'magic' }, { t: 109.2, name: 'sparkle' }, { t: 112.0, name: 'drumroll', dur: 1.0 }, { t: 113.0, name: 'rimshot' },
    { t: 119.8, name: 'whoosh' }, { t: 120.6, name: 'whoosh', p: .6 }, { t: 121.2, name: 'whoosh', p: .7 }, { t: 122.4, name: 'boing', p: 1.3 }, { t: 123.0, name: 'ding' },
    { t: 129.8, name: 'whoosh' }, { t: 130.4, name: 'sparkle' }, { t: 134.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 120, seed: 502, sections: [
    { t0: 0, t1: S.roll, gain: .85 }, { t0: S.roll, t1: 36.4, gain: .8 }, { t0: 36.4, t1: 46, tempo: 1.4, gain: .9 }, { t0: 50.4, t1: 58, style: 'sneaky', gain: .6 },
    { t0: 58, t1: S.carrot, gain: .85 }, { t0: S.carrot, t1: 96.4, style: 'quirky', tempo: 1.2, gain: .85 }, { t0: 96.4, t1: S.wind, gain: .85 }, { t0: S.wind, t1: DUR, gain: .9 }] };

  // ---------- helpers ----------
  function yard(ctx, t, o = {}) {
    const w = o.w || W;
    ctx.fillStyle = '#8fd3ff'; ctx.fillRect(0, 0, w, FY); ctx.fillStyle = '#a9ddff'; ctx.fillRect(0, FY - 300, w, 300);
    for (let i = 0; i < Math.ceil(w / 700); i++) { const x = 200 + i * 700, y = 160 + (i % 2) * 60; ell(ctx, x, y, 120, 46); ctx.fillStyle = '#fff'; ctx.fill(); ell(ctx, x + 70, y - 25, 80, 50); ctx.fill(); }
    for (let i = 0; i < Math.ceil(w / 900) + 1; i++) { ell(ctx, i * 900 + 300, FY - 20, 520, 200); inkFill(ctx, '#eef8ff', 9); }
    for (let x = -20; x < w; x += 120) { rr(ctx, x, FY - 200, 30, 180, 6); inkFill(ctx, '#d9a66b', 7); ell(ctx, x + 15, FY - 202, 22, 10); ctx.fillStyle = '#fff'; ctx.fill(); }
    rr(ctx, -10, FY - 160, w + 20, 24, 6); inkFill(ctx, '#d9a66b', 7);
    if (o.house) { rr(ctx, 60, 200, 520, 560, 0); inkFill(ctx, '#ff9f6b', 10); ctx.beginPath(); ctx.moveTo(30, 210); ctx.lineTo(320, 40); ctx.lineTo(610, 210); ctx.closePath(); inkFill(ctx, '#c65d3b', 10); ell(ctx, 320, 120, 330, 30); ctx.fillStyle = '#fff'; ctx.fill(); rr(ctx, 380, 500, 140, 260, 10); inkFill(ctx, '#8a5a3b', 8); rr(ctx, 120, 360, 180, 140, 10); inkFill(ctx, '#ffe9a8', 8); }
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, FY - 30, w, H - FY + 30); ctx.beginPath(); ctx.moveTo(0, FY - 30); ctx.lineTo(w, FY - 30); inkLine(ctx, 7, 'rgba(27,21,48,.25)');
    ctx.fillStyle = 'rgba(120,170,230,.16)'; for (let i = 0; i < w / 300; i++) { ell(ctx, hash(i + 4) * w, FY + 50 + hash(i + 8) * 120, 140, 20); ctx.fill(); }
    snowfall(ctx, t, 0, 0, w, H, Math.round(40 * w / W), 3);
  }
  function ball(ctx, x, y, r, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ell(ctx, 0, 0, r, r); inkFill(ctx, '#ffffff', Math.max(6, r * .06));
    ctx.beginPath(); ctx.arc(0, 0, r * .7, .3, 1.4); inkLine(ctx, Math.max(4, r * .03), 'rgba(140,190,240,.6)'); ell(ctx, -r * .35, -r * .35, r * .25, r * .18); ctx.fillStyle = '#e3f3ff'; ctx.fill(); ctx.restore();
  }
  function scarfOn(c) { rr(c, -150, -205, 300, 50, 24); inkFill(c, '#ff3d5a', 7); rr(c, 60, -190, 50, 130, 20); inkFill(c, '#ff3d5a', 7); }
  function beanie(c, col = '#3a86ff', dy = 0, w = 150) { c.save(); c.translate(0, dy); c.beginPath(); c.ellipse(0, -330, w, 120, 0, Math.PI, 0); c.closePath(); inkFill(c, col, 8); rr(c, -w - 10, -345, 2 * w + 20, 46, 20); inkFill(c, '#fff', 7); ell(c, 0, -460, 34, 34); inkFill(c, '#fff', 7); c.restore(); }
  function snowman(ctx, x, n, o = {}) { // n: how many balls (1..3), o.nose, o.hat, o.arms
    const rs = [190, 140, 100]; let y = GY - 10; const centers = [];
    for (let i = 0; i < n; i++) { y -= rs[i]; centers.push(y); ball(ctx, x, y, rs[i]); y -= rs[i] * .78; }
    if (n >= 2 && o.arms) for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + s * 120, centers[1]); ctx.lineTo(x + s * 270, centers[1] - 90); ctx.moveTo(x + s * 230, centers[1] - 70); ctx.lineTo(x + s * 250, centers[1] - 120); inkLine(ctx, 12, '#8a5a3b'); }
    if (n >= 2) for (let i = 0; i < 3; i++) { ell(ctx, x, centers[1] - 60 + i * 55, 12, 12); ctx.fillStyle = '#2b2842'; ctx.fill(); }
    if (n === 3) {
      const hy = centers[2];
      for (const s of [-1, 1]) { ell(ctx, x + s * 36, hy - 20, 14, 14); ctx.fillStyle = '#2b2842'; ctx.fill(); }
      for (let i = 0; i < 5; i++) { ell(ctx, x - 44 + i * 22, hy + 40 + Math.sin(i / 4 * Math.PI) * 14, 6, 6); ctx.fill(); }
      if (o.nose) { ctx.beginPath(); ctx.moveTo(x, hy); ctx.lineTo(x + 110, hy + 14); ctx.lineTo(x, hy + 24); ctx.closePath(); inkFill(ctx, '#ff8c1a', 6); }
      if (o.scarf) { rr(ctx, x - 110, hy + 70, 220, 40, 20); inkFill(ctx, '#ff3d5a', 7); rr(ctx, x + 40, hy + 80, 40, 110, 16); inkFill(ctx, '#ff3d5a', 7); }
      if (o.hat) { rr(ctx, x - 120, hy - 112, 240, 26, 8); inkFill(ctx, '#2b2842', 7); rr(ctx, x - 75, hy - 230, 150, 124, 10); inkFill(ctx, '#2b2842', 7); rr(ctx, x - 75, hy - 140, 150, 24, 0); ctx.fillStyle = '#ff3d5a'; ctx.fill(); }
      centers.head = hy;
    }
    return centers;
  }
  function pill(ctx, text, t, t0, t1, w) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(W / 2, 140); ctx.scale(p, p); ctx.rotate(-.03); rr(ctx, -w / 2, -54, w, 108, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 56, { stroke: 10 }); ctx.restore(); }
  const pipWinter = (t, extra) => (c, a, b) => { beanie(c); if (extra) extra(c, a, b); };

  // ---------- scenes ----------
  function title(ctx, t) {
    bgStripes(ctx, '#3a86ff', '#2f74e8', t);
    snowfall(ctx, t, 0, 0, W, H, 60, 9);
    drawChar(ctx, 'pip', { x: keys(t, [[0, -300], [.6, 1100, E.back]]), y: 1000, s: 1.05, expr: 'joy', look: [-.3, -.2], hl: [-170, -330], hr: t > 1 && t < 2.4 ? [200, -440 + Math.sin(t * 16) * 40] : [170, -280], held: pipWinter(t) });
    if (t > 2.2) drawChar(ctx, 'bo', { x: keys(t, [[2.2, 2200], [2.7, 1500, E.out]]), y: 1000, s: .9, expr: 'happy', look: [-1, 0], hl: [-140, -250], hr: [150, -250] });
    if (t > 3.6) drawChar(ctx, 'mochi', { x: 700, y: 1010, s: .8, expr: 'happy', look: [1, 0] });
    caption(ctx, '*Blorp Toons*', 0.2, 170, 120);
    caption(ctx, 'Pip and the *Giant Snowball* ⛄', 1.0, 340, 92);
    drawBubbles(ctx);
  }

  function outScene(ctx, t) {
    yard(ctx, t, { house: true });
    // Pip comes out of the door, sees the snow, jumps in and makes a snow angel
    let x = keys(t, [[8, 450], [10.4, 450], [12.4, 1000, E.out]]), y = GY, rot = 0, expr = 'happy', hl = [-150, -120], hr = [150, -120];
    if (t >= 9.6 && t < 12.4) { expr = 'joy'; hl = [-200, -330]; hr = [200, -330]; y = GY - Math.abs(Math.sin(t * 6)) * 60; }
    if (t >= 12.4 && t < 13.3) { const k = prog(t, 12.4, 13.3); y = GY - Math.sin(k * Math.PI) * 200; rot = -k * Math.PI / 2; expr = 'joy'; }
    if (t >= 13.3) { rot = -Math.PI / 2; y = GY - 20; expr = 'joy'; const a = Math.sin(t * 5) * 60; hl = [-200 - a, -300]; hr = [200 + a, -300]; }
    if (t >= 13.3) { ctx.save(); ctx.globalAlpha = .5; ell(ctx, 1000, GY + 30, 260 + Math.abs(Math.sin(t * 5)) * 60, 60); ctx.fillStyle = '#d7ecff'; ctx.fill(); ctx.restore(); }
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    drawChar(ctx, 'pip', { x: 0, y: 0, s: .95, expr, look: t >= 13.3 ? [0, -1] : [1, -.3], hl, hr, noShadow: rot !== 0, step: t < 9.6 ? t * 3 : 0, held: pipWinter(t) });
    ctx.restore();
    if (t >= 13.3 && t < 13.7) burst(ctx, 1000, GY - 40, 160 * pop(t, 13.3, .2), '#ffffff', 10);
    pill(ctx, 'SNOW DAY! ❄️', t, 9.8, 13.0, 460);
    drawBubbles(ctx);
  }

  function rollScene(ctx, t) {
    // wide yard, the camera follows the growing ball to the right
    const WW = 3840;
    const k = prog(t, 25, 36.4), r = lerp(30, 230, k);
    const bx = t < 36.4 ? lerp(300, 1500, k) : lerp(1500, 3500, E.in(prog(t, 36.4, 45.5)));
    const pan = Math.max(0, Math.min(WW - W, bx - 800));
    ctx.save(); ctx.translate(-pan, 0);
    yard(ctx, t, { w: WW });
    // the trail of snow the ball picked up
    ctx.save(); ctx.globalAlpha = .55; ctx.beginPath(); ctx.moveTo(300, GY + 20); ctx.lineTo(bx, GY + 20); ctx.lineWidth = r * .9; ctx.strokeStyle = '#cfe6ff'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
    ball(ctx, bx, GY - r + 20, r, bx / Math.max(40, r));
    // Pip pushes it, ends up on top, then chases it
    let px, py = GY, expr = 'focus', hl = [120, -200], hr = [150, -150], tilt = .15, look = [1, .3];
    if (t < 35) { px = bx - r - 110; }
    else if (t < 36.4) { px = bx - r - 110; expr = 'joy'; hl = [-150, -330]; hr = [150, -330]; tilt = 0; look = [0, -.3]; }
    else { px = Math.min(bx - 300, lerp(1500 - 340, 3300, prog(t, 37.0, 45.5))); expr = 'shock'; hl = [-120, -300]; hr = [200, -350]; tilt = .1; look = [1, -.2]; }
    drawChar(ctx, 'pip', { x: px, y: py, s: .9, expr, look, hl, hr, tilt, step: t * 3.2, sweat: t >= 31 ? 1 : 0, held: pipWinter(t) });
    if (t >= 36.4) speedLines(ctx, 700, 1000, 1, t);
    if (t >= 36.4 && t < 37.2) mark(ctx, '!', px, 420, 120, 36.4, '#ffe14d', .2);
    ctx.restore();
    pill(ctx, 'BIGGER... BIGGER...', t, 28.0, 33.6, 640);
    pill(ctx, 'COME BACK! 😱', t, 38.0, 45.6, 520);
    drawBubbles(ctx);
  }

  function crashScene(ctx, t) {
    yard(ctx, t);
    const hit = t >= 50.4;
    // Bo's snow fort
    if (!hit) {
      for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { rr(ctx, 1150 + c * 110, GY - 100 - r * 95, 104, 95, 12); inkFill(ctx, r % 2 ? '#eef7ff' : '#ffffff', 7); }
      ctx.beginPath(); ctx.moveTo(1500, GY - 380); ctx.lineTo(1500, GY - 560); inkLine(ctx, 10, '#8a5a3b'); ctx.beginPath(); ctx.moveTo(1500, GY - 560); ctx.lineTo(1610, GY - 520); ctx.lineTo(1500, GY - 480); ctx.closePath(); inkFill(ctx, '#ff3d5a', 7);
    }
    const boY = hit && t < 52.2 ? GY - Math.sin(prog(t, 50.4, 51.4) * Math.PI) * 200 : GY;
    drawChar(ctx, 'bo', { x: hit ? lerp(1400, 1720, Math.min(1, prog(t, 50.4, 51.0))) : 1400, y: boY, s: .95, expr: !hit ? 'happy' : (t < 52.2 ? 'shock' : (t >= 57.6 ? 'happy' : 'angry')), look: hit ? [-1, 0] : [1, -.2],
      hl: t >= 57.8 ? [-230, -260] : [-150, -150], hr: !hit ? [160, -380] : [150, -150], tilt: hit && t < 52.2 ? -.4 : 0, held: (c) => beanie(c, '#2bd47d', -120, 125) });
    if (hit) {
      // the ball sits where the fort was, blocks scattered
      ball(ctx, 1300, GY - 210, 230, .5);
      for (let i = 0; i < 10; i++) { const k = Math.min(1, (t - 50.4) / .8); ctx.save(); ctx.translate(1300 + (hash(i) - .5) * 1100 * k, GY - 60 - Math.sin(k * Math.PI) * 300 * hash(i + 3) + k * 20); ctx.rotate(k * (hash(i + 7) - .5) * 4); rr(ctx, -52, -47, 104, 95, 12); inkFill(ctx, '#ffffff', 7); ctx.restore(); }
    } else if (t >= 49.4) { const k = prog(t, 49.4, 50.4); ball(ctx, lerp(-260, 1300, k), GY - 210, 230, k * 8); speedLines(ctx, 600, 1000, 1, t); }
    if (t >= 50.4 && t < 50.8) burst(ctx, 1300, GY - 200, 260 * pop(t, 50.4, .2), '#ffffff', 12);
    // Pip runs in, says sorry, they shake hands
    if (t >= 53.4) {
      const px = keys(t, [[53.4, -200], [54.6, 760, E.out]]), shake = t >= 58.2;
      drawChar(ctx, 'pip', { x: shake ? 960 : px, y: GY, s: .9, expr: t >= 57.6 ? 'joy' : 'sad', look: [1, -.2], step: t < 54.6 ? t * 3 : 0,
        hl: [-150, -120], hr: shake ? [240, -200] : [120, -200], held: pipWinter(t) });
      if (t >= 57.8) { emo(ctx, '🤝', 1340, GY - 300, 90 * pop(t, 57.8, .3)); }
    }
    pill(ctx, 'OOPS... 😬', t, 51.0, 54.0, 380);
    drawBubbles(ctx);
  }

  function teamScene(ctx, t) {
    yard(ctx, t);
    // build up: base (the giant ball), middle, head, arms, buttons
    const n = t < 66.6 ? 1 : (t < 70.8 ? 2 : 3), arms = t >= 74.0;
    if (t >= 64.4 && t < 66.6) { const k = prog(t, 64.4, 66.6); ball(ctx, lerp(500, 960, Math.min(1, k * 1.2)), lerp(GY - 140, GY - 470, E.out(k)), 140, k * 3); }
    if (t >= 68.4 && t < 70.8) { const k = prog(t, 68.4, 70.8); ball(ctx, lerp(1400, 960, Math.min(1, k * 1.2)), lerp(GY - 100, GY - 805, E.out(k)), 100, -k * 3); }
    snowman(ctx, 960, n, { arms });
    // Bo lifts, Pip rolls
    const lifting = (t >= 64.4 && t < 66.6) || (t >= 68.4 && t < 70.8);
    drawChar(ctx, 'bo', { x: t >= 68.4 && t < 70.8 ? 1380 : 600, y: GY, s: .95, expr: lifting ? 'focus' : (t >= 80 ? 'laugh' : 'happy'), look: [1, -.6], sweat: lifting ? 1 : 0,
      hl: lifting ? [-120, -420] : [-150, -150], hr: lifting ? [120, -420] : (t >= 80 ? [200, -350] : [150, -150]), held: (c) => beanie(c, '#2bd47d', -120, 125) });
    drawChar(ctx, 'pip', { x: t >= 68.4 && t < 70.8 ? 380 : 1400, y: GY, s: .9, expr: t >= 76 ? 'joy' : 'focus', look: [-1, -.4],
      hl: t >= 76 ? [-200, -330] : [-150, -150], hr: t >= 76 ? [200, -330] : [150, -150], held: pipWinter(t) });
    if (t >= 74.0 && t < 75.6) for (let i = 0; i < 3; i++) if (t >= 74.0 + i * .6) burst(ctx, 960, GY - 440 + i * 55, 40 * pop(t, 74.0 + i * .6, .2), '#ffe14d', 6);
    pill(ctx, 'TEAMWORK! 💪', t, 62.6, 66.0, 480);
    pill(ctx, 'ALMOST DONE ⛄', t, 76.0, 84.0, 540);
    drawBubbles(ctx);
  }

  function carrotScene(ctx, t) {
    yard(ctx, t);
    snowman(ctx, 960, 3, { arms: true });
    // Pip brings a carrot; Mochi snatches it from the fence and runs circles; Pip trades a fish cracker
    const stolen = t >= 88.0, traded = t >= 99.6;
    let px = keys(t, [[84, -200], [86.2, 640, E.out]]), py = GY, expr = 'happy', hl = [-150, -150], hr = [170, -300], tilt = 0;
    let mx = 1500, my = FY - 180, mexpr = 'sleepy', mlook = [-1, .3], mflip = false;
    if (stolen && t < 94.4) {
      const a = (t - 88.4) * 2.2; mx = 960 + Math.cos(a) * 520; my = GY + 40 + Math.sin(a) * 60; mexpr = 'joy'; mlook = [Math.sin(a) > 0 ? -1 : 1, 0];
      if (t >= 89.4) { const b = a - .9; px = 960 + Math.cos(b) * 520; py = GY + 40 + Math.sin(b) * 60 - Math.abs(Math.sin(t * 9)) * 30; expr = 'shock'; hr = [200, -300]; tilt = Math.cos(b) * .1; }
    } else if (t >= 94.4) { mx = 1500; my = GY + 30; mexpr = traded ? 'joy' : 'smug'; mlook = [-1, 0]; px = 1150; py = GY; expr = t >= 96.4 ? 'joy' : 'sad'; hr = t >= 98.0 && t < 99.6 ? [300, -150] : [150, -150]; }
    if (t >= 88.0 && t < 88.4) { mx = lerp(1500, 1300, prog(t, 88, 88.4)); my = lerp(FY - 180, GY + 20, prog(t, 88, 88.4)); mexpr = 'evil'; }
    drawChar(ctx, 'mochi', { x: mx, y: my, s: .8, expr: mexpr, look: mlook, noShadow: my < GY, held: null });
    if (stolen && !traded) { ctx.save(); ctx.translate(mx + 50, my - 120); ctx.rotate(.3); ctx.beginPath(); ctx.moveTo(-50, -10); ctx.lineTo(60, 0); ctx.lineTo(-50, 10); ctx.closePath(); inkFill(ctx, '#ff8c1a', 6); ctx.restore(); }
    if (traded && t < 101.5) emo(ctx, '🐟', mx - 40, my - 140, 70);
    drawChar(ctx, 'pip', { x: px, y: py, s: .9, expr, look: [1, -.2], hl, hr, tilt, step: (t < 86.2 || (stolen && t < 94.4 && t >= 89.4)) ? t * 3.4 : 0,
      held: pipWinter(t, (c, a, b) => { if (!stolen || traded) { c.save(); c.translate(b[0] + 10, b[1] - 20); c.rotate(-.5); c.beginPath(); c.moveTo(-50, -10); c.lineTo(60, 0); c.lineTo(-50, 10); c.closePath(); inkFill(c, '#ff8c1a', 6); c.restore(); } else if (t >= 98.0 && t < 99.6) emo(c, '🐟', b[0] + 20, b[1] - 30, 70); }) });
    if (t >= 96.4 && t < 97.6) emo(ctx, '💡', 1150, 420, 140 * pop(t, 96.4, .3));
    if (t >= 89.4 && t < 94.4) speedLines(ctx, 750, 1000, Math.cos((t - 88.4) * 2.2) > 0 ? -1 : 1, t);
    pill(ctx, 'HEY! THAT\'S THE NOSE! 🥕', t, 88.6, 92.6, 760);
    pill(ctx, 'FAIR TRADE 🐟🥕', t, 100.0, 103.8, 560);
    drawBubbles(ctx);
  }

  function noseScene(ctx, t) {
    yard(ctx, t);
    const placed = t >= 108.6;
    const c = snowman(ctx, 960, 3, { arms: true, nose: placed, scarf: t >= 110.4, hat: t >= 110.4 });
    // Pip on Bo's shoulders puts the nose on
    const wob = Math.sin(t * 6) * .04;
    ctx.save(); ctx.translate(1350, GY); ctx.rotate(t < 110 ? wob : 0); ctx.translate(-1350, -GY);
    drawChar(ctx, 'bo', { x: 1350, y: GY, s: .9, expr: t >= 111 ? 'laugh' : 'nervous', look: [-1, -1], sweat: t < 110 ? 1 : 0, hl: [-90, -470], hr: [90, -470], held: (cc) => beanie(cc, '#2bd47d', -120, 125) });
    const reach = Math.min(1, prog(t, 105.4, 108.4));
    drawChar(ctx, 'pip', { x: 1350, y: GY - 410, s: .75, expr: placed ? 'joy' : 'focus', look: [-1, -.3], noShadow: true, hl: placed ? [-250, -320] : [-150 - reach * 260, -230 - reach * 60], hr: [150, -200],
      held: pipWinter(t, (cc, a) => { if (!placed) { cc.save(); cc.translate(a[0] - 30, a[1]); cc.beginPath(); cc.moveTo(-50, -10); cc.lineTo(60, 0); cc.lineTo(-50, 10); cc.closePath(); inkFill(cc, '#ff8c1a', 6); cc.restore(); } }) });
    ctx.restore();
    if (placed && t < 110.4) for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + t * 2; emo(ctx, '✨', 1000 + Math.cos(a) * 140, c.head + Math.sin(a) * 70, 44); }
    if (t >= 110.4) drawChar(ctx, 'mochi', { x: 560, y: GY + 20, s: .8, expr: 'happy', look: [1, -.3] });
    pill(ctx, 'THE BIGGEST SNOWMAN EVER ⛄', t, 111.6, 120.0, 820);
    drawBubbles(ctx);
  }

  function windScene(ctx, t) {
    yard(ctx, t);
    const gust = t >= 120.4, landed = t >= 122.4;
    const c = snowman(ctx, 960, 3, { arms: true, nose: true, scarf: true, hat: !gust });
    drawChar(ctx, 'bo', { x: 1400, y: GY, s: .9, expr: landed ? 'laugh' : (gust ? 'shock' : 'happy'), look: [-1, -.2], hl: [-150, -150], hr: landed ? [200, -350] : [150, -150], held: (cc) => beanie(cc, '#2bd47d', -120, 125) });
    drawChar(ctx, 'pip', { x: 1660, y: GY, s: .85, expr: landed ? 'laugh' : (gust ? 'shock' : 'happy'), look: [-1, -.2], hl: [-150, -150], hr: [150, -150], held: pipWinter(t) });
    drawChar(ctx, 'mochi', { x: 480, y: GY + 20, s: .85, expr: landed ? 'smug' : (gust ? 'shock' : 'happy'), look: [1, -.4] });
    if (gust && t < 122.4) { const k = prog(t, 120.4, 122.4); ctx.save(); ctx.translate(lerp(960, 480, k), lerp(c.head - 170, GY - 250, k) - Math.sin(k * Math.PI) * 260); ctx.rotate(k * 7); rr(ctx, -120, 58, 240, 26, 8); inkFill(ctx, '#2b2842', 7); rr(ctx, -75, -60, 150, 124, 10); inkFill(ctx, '#2b2842', 7); ctx.restore();
      for (let i = 0; i < 6; i++) { const y = 300 + i * 90, x = ((t - 120.4) * 1600 + i * 300) % 2300 - 200; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 120, y - 30, x + 240, y); inkLine(ctx, 6, 'rgba(255,255,255,.8)'); } }
    if (landed) { rr(ctx, 480 - 100, GY - 250, 200, 22, 8); inkFill(ctx, '#2b2842', 7); rr(ctx, 480 - 62, GY - 350, 124, 104, 10); inkFill(ctx, '#2b2842', 7); rr(ctx, 480 - 62, GY - 270, 124, 20, 0); ctx.fillStyle = '#ff3d5a'; ctx.fill();
      for (let i = 0; i < 3; i++) emo(ctx, '💖', 420 + i * 70, 520 - ((t - 122.4 + i * .4) * 90 % 130), 44); }
    pill(ctx, 'NEW HAT 🎩', t, 123.0, 129.6, 440);
    drawBubbles(ctx);
  }

  function endScene(ctx, t) {
    bgStripes(ctx, '#3a86ff', '#2f74e8', t);
    snowfall(ctx, t, 0, 0, W, H, 50, 9);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40], held: (c) => beanie(c, '#2bd47d', -120, 125) });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40], held: pipWinter(t) });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', 130.2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', 131.0, 360, 80);
    drawBubbles(ctx);
  }

  const SCENES = [[S.title, title], [S.out, outScene], [S.roll, rollScene], [S.crash, crashScene], [S.team, teamScene], [S.carrot, carrotScene], [S.nose, noseScene], [S.wind, windScene], [S.end, endScene]];

  window.EPISODE = { id: 'lf02', size: 'landscape', title: 'Pip and the Giant Snowball', duration: DUR, thumbT: 112.2, lines, sfx, music,
    thumb: { t: 40.0, zoom: { z: 1.6, x: 720, y: 600 }, text: 'Too big!', textPos: 'tr' },
    draw(ctx, t) {
      let i = 0; while (i + 1 < SCENES.length && t >= SCENES[i + 1][0]) i++;
      const shake = (t >= 50.4 && t < 50.9) || (t >= 13.3 && t < 13.5) ? 14 : 0;
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake }, () => SCENES[i][1](ctx, t));
      for (const [tc] of SCENES.slice(1)) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
