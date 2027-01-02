// LF20 — The Floor Is Lava! Can Pip Cross 6 Rooms? 🌋 (Pip's Puzzle, format L2, 16:9, ~3:12, genre: puzzle)
// Cold open: Bo shouts the floor is lava (the pretend game) just as Pip reaches for the last cookie in the kitchen
// far away; Pip leaps onto a cushion and the floor turns to glowing pretend lava. To reach the cookie he crosses six
// rooms on cushions and stepping stones, and kids pick the safe path with him: the path with no gaps, the stones in
// number order, only green stones, the fewest jumps, the path that reaches the kitchen, and the big lava maze. The
// cookie is there, Mochi is sitting on it; Pip breaks it in three and shares. Then Bo shouts it again, at Bo.
// Value beat (BIBLE rule 7): look before you leap, and share the prize.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 150, tx, ty });
  const GY = 1000, DUR = 192;
  const P = [22, 44, 66, 88, 110, 132], HOME = 158, END = 186;
  const SHOW = 6, CD = 11;
  const BX0 = 380, BY0 = 150, BW = 1160, BH = 700;
  const NUMC = ['#ff3d5a', '#3a86ff', '#2bd47d'];
  const ANS = [1, 2, 0, 1, 0, 2];
  const RC = [['#ffd6a5', '#ffc98c'], ['#bde0fe', '#acd3f7'], ['#caffbf', '#b6f0aa'], ['#ffc8dd', '#ffb8d2'], ['#cdb4db', '#bfa3cf'], ['#fdffb6', '#f3f59e'], ['#a0c4ff', '#8fb6f7']];

  const lines = [
    L('pip', 0.4, .6, 'happy', B('🍪', 760, 380, 700, 520, 160)), L('bo', 2.0, 1.0, 'scream'), L('pip', 3.2, .5, 'shock'), L('pip', 5.6, .6, 'nervous'), L('bo', 8.4, .8, 'laugh'),
    L('pip', 11.0, .6, 'question'), L('mochi', 13.6, .5, 'meow'), L('pip', 16.0, .6, 'focus'), L('pip', 19.0, .7, 'joy'),
    ...P.flatMap((t0, i) => [L('pip', t0 + 1.2, .6, 'question'), L('pip', t0 + CD + .4, .7, i % 2 ? 'laugh' : 'joy')]),
    L('pip', 159.0, .6, 'joy'), L('mochi', 161.0, .6, 'evil'), L('pip', 163.0, .6, 'sad'), L('pip', 166.0, .8, 'happy', B('🍪🤝', 700, 360, 760, 500)), L('mochi', 168.0, .6, 'purr'), L('bo', 169.0, .6, 'happy'),
    L('pip', 172.0, 1.0, 'scream'), L('bo', 173.2, .6, 'shock'), L('pip', 176.0, 1.0, 'laugh'),
    L('pip', 187.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 187.6, .6, 'happy'), L('mochi', 188.2, .6, 'meow'),
  ];
  const sfx = [
    { t: 0.2, name: 'sparkle' }, { t: 2.0, name: 'buzzer' }, { t: 3.0, name: 'boing' }, { t: 3.4, name: 'magic' }, { t: 3.6, name: 'bloop_up', p: .6 }, ...[5, 6.2, 7.4].map(t => ({ t, name: 'bloop_up', p: .5 })), { t: 8.4, name: 'rimshot' },
    { t: 10.4, name: 'whoosh' }, { t: 12.6, name: 'boing', p: 1.3 }, { t: 14.0, name: 'boing', p: 1.4 }, { t: 18.2, name: 'drumroll', dur: .4 },
    ...P.flatMap((t0, i) => [
      { t: t0 - .2, name: 'whoosh' }, { t: t0 + .3, name: 'pop' }, { t: t0 + SHOW - .4, name: 'drumroll', dur: .3 },
      ...[0, 1, 2, 3, 4].map(j => ({ t: t0 + SHOW + j, name: 'tick', p: 1 + j * .06 })),
      { t: t0 + CD, name: 'ding' }, { t: t0 + CD + .1, name: 'sparkle' }, { t: t0 + CD + 2.6, name: i % 2 ? 'boing' : 'magic' },
      ...[0, 1, 2, 3].map(j => ({ t: t0 + 17.4 + j * .7, name: 'boing', p: 1.2 + j * .1 })),
    ]),
    { t: HOME - .2, name: 'whoosh' }, { t: 158.6, name: 'ding' }, { t: 161.0, name: 'bloop_down' }, { t: 164.6, name: 'crash', p: 1.6 }, { t: 166.0, name: 'sparkle' },
    { t: 171.8, name: 'buzzer' }, { t: 172.4, name: 'boing' }, { t: 173.2, name: 'boing', p: .8 }, { t: 176.0, name: 'rimshot' },
    { t: END - .2, name: 'whoosh' }, { t: END + .4, name: 'sparkle' }, { t: END + 4.6, name: 'rimshot' },
  ];
  const music = { style: 'quirky', bpm: 120, seed: 2020, sections: [
    { t0: 0, t1: 2, style: 'bouncy', gain: .85 }, { t0: 2, t1: P[0], style: 'sneaky', gain: .6 },
    ...P.flatMap((t0, i) => [{ t0, t1: t0 + SHOW, gain: .6 }, { t0: t0 + SHOW, t1: t0 + CD, style: 'sneaky', gain: .35 }, { t0: t0 + CD, t1: (P[i + 1] || HOME), style: 'bouncy', gain: .85 }]),
    { t0: HOME, t1: DUR, style: 'bouncy', gain: .9 }] };

  // ---------- helpers ----------
  const DCOL = ['#ff5a5f', '#3a86ff', '#2bd47d', '#9b5de5', '#ff9f1c'];
  const glowIn = (ctx, x, y, w, h) => { ctx.fillStyle = '#fff3b0'; ctx.fillRect(x - w / 2, y - h, w, h); };
  // a door standing on y (bottom), centre x. open 0..1 swings the panel; inside(ctx) draws what is behind it.
  function door(ctx, x, y, w, h, col, open = 0, o = {}) {
    rr(ctx, x - w / 2 - 16, y - h - 16, w + 32, h + 16, 10); inkFill(ctx, '#7a4a2b', 8);
    rr(ctx, x - w / 2, y - h, w, h, 6); ctx.fillStyle = o.glow ? '#fff3b0' : '#1b1530'; ctx.fill();
    if (open > 0 && o.inside) { ctx.save(); rr(ctx, x - w / 2, y - h, w, h, 6); ctx.clip(); o.inside(ctx, x, y, w, h); ctx.restore(); }
    const sw = 1 - open * .85; // panel squashes toward the left hinge
    ctx.save(); ctx.translate(x - w / 2, 0); ctx.scale(sw, 1); ctx.translate(-(x - w / 2), 0);
    rr(ctx, x - w / 2, y - h, w, h, 6); inkFill(ctx, col, 7);
    rr(ctx, x - w / 2 + w * .14, y - h + h * .08, w * .72, h * .36, 6); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fill();
    rr(ctx, x - w / 2 + w * .14, y - h * .48, w * .72, h * .38, 6); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fill();
    if (o.stripes) o.stripes.forEach((c, i) => { rr(ctx, x - w / 2 + w * .14, y - h + h * (.1 + i * .11), w * .72, h * .08, 4); inkFill(ctx, c, 4); });
    if (o.stars) for (let i = 0; i < o.stars; i++) { ctx.save(); ctx.translate(x - w * .27 + (i % 3) * w * .27, y - h * .84 + Math.floor(i / 3) * h * .16); shape(ctx, 'star', w * .13); inkFill(ctx, '#ffd23f', 5); ctx.restore(); }
    if (o.label !== undefined) { rr(ctx, x - w * .3, y - h * .97, w * .6, h * .15, 8); inkFill(ctx, '#ffffff', 5); txt(ctx, String(o.label), x, y - h * .89, h * .12, { stroke: 0, col: INK }); }
    if (o.hole) { ctx.save(); ctx.translate(x, y - h * .74); ell(ctx, 0, 0, w * .3, w * .3); inkFill(ctx, '#ffffff', 6); ctx.fillStyle = INK; shape(ctx, o.hole, w * .2); ctx.fill(); ctx.restore(); }
    ell(ctx, x + w * .36, y - h * .42, w * .05, w * .05); inkFill(ctx, '#ffd23f', 4);
    ctx.restore();
  }
  function shape(ctx, s, r) {
    ctx.beginPath();
    if (s === 'circle') ctx.arc(0, 0, r, 0, Math.PI * 2);
    else if (s === 'star') { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); }
    else if (s === 'heart') { ctx.moveTo(0, r * .9); ctx.bezierCurveTo(-r * 1.4, -r * .1, -r * .6, -r * 1.2, 0, -r * .45); ctx.bezierCurveTo(r * .6, -r * 1.2, r * 1.4, -r * .1, 0, r * .9); }
    else if (s === 'square') ctx.rect(-r * .8, -r * .8, r * 1.6, r * 1.6);
  }
  function board(ctx, t, t0, col = '#eaf6ff') { const p = E.back(prog(t, t0, t0 + .4)); ctx.save(); ctx.translate(BX0 + BW / 2, BY0 + BH / 2); ctx.scale(p, p); ctx.translate(-(BX0 + BW / 2), -(BY0 + BH / 2)); rr(ctx, BX0 + 14, BY0 + 18, BW, BH, 40); ctx.fillStyle = INK; ctx.fill(); rr(ctx, BX0, BY0, BW, BH, 40); inkFill(ctx, col, 12); return p; }
  function boardEnd(ctx) { ctx.restore(); }
  function num(ctx, n, x, y, hi) { ell(ctx, x, y, 40, 40); inkFill(ctx, hi === undefined ? NUMC[n - 1] : (hi ? '#2bd47d' : '#b8c2cc'), 8); txt(ctx, String(n), x, y + 4, 50, { stroke: 8 }); }
  function countdown(ctx, t, t0) {
    const k = t - t0; if (k < SHOW || k >= CD) return;
    const n = 5 - Math.floor(k - SHOW), f = (k - SHOW) % 1, p = 1 + .25 * (1 - Math.min(1, f * 4));
    ctx.save(); ctx.translate(1730, 270); ctx.scale(p, p);
    ell(ctx, 0, 0, 110, 110); inkFill(ctx, n <= 2 ? '#ff3d5a' : '#ffe14d', 12);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 96, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - f)); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill();
    txt(ctx, String(n), 0, 8, 130, { stroke: 14 }); ctx.restore();
  }
  function check(ctx, x, y, t, t0, r = 150) { const p = E.back(prog(t, t0, t0 + .35)); if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ell(ctx, 0, 0, r, r * 1.5); ctx.lineWidth = 16; ctx.strokeStyle = '#2bd47d'; ctx.stroke(); ctx.restore(); }
  function pipThink(ctx, t, t0) {
    const k = t - t0, ans = k >= CD, gag = false;
    drawChar(ctx, 'pip', { x: 190, y: GY, s: .75, expr: gag ? 'shock' : ans ? (k < CD + 2.4 ? 'joy' : 'happy') : (k >= SHOW ? 'focus' : 'nervous'), look: [1, -.4], mouth: talk('pip'),
      hl: ans && !gag ? [-180, -320] : [-140, -120], hr: ans && !gag ? [180, -320] : (k >= SHOW ? [70, -170] : [140, -120]), sweat: (k >= SHOW + 3 && !ans) || gag ? 1 : 0 });
  }
  function controller(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -60, -30, 120, 60, 28); inkFill(ctx, '#5b6b84', 6); ell(ctx, -30, 0, 10, 10); ctx.fillStyle = '#2b2842'; ctx.fill(); for (const [a, b, c] of [[28, -10, '#ff3d5a'], [44, 6, '#2bd47d']]) { ell(ctx, a, b, 8, 8); ctx.fillStyle = c; ctx.fill(); } ctx.restore(); }
  function mochiRun(ctx, x, y, s, t) { drawChar(ctx, 'mochi', { x, y, s, expr: 'smug', look: [1, 0], step: t * 8, noShadow: true, held: (c, a, b) => controller(c, b[0], b[1] - 10, .55, -.2) }); }


  // ---------- lava helpers ----------
  function lava(ctx, t, y0 = 790) { // the pretend-lava floor: orange, glowing, with slow bubbles
    const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, '#ff6a00'); g.addColorStop(1, '#ffb703'); ctx.fillStyle = g; ctx.fillRect(0, y0, W, H - y0);
    for (let i = 0; i < 14; i++) { const x = (hash(i) * W + t * 20 * (hash(i + 2) - .5)) % W, q = (t * .5 + hash(i + 5)) % 1; ell(ctx, (x + W) % W, y0 + 40 + hash(i + 9) * 240, 14 + q * 22, 8 + q * 12); ctx.fillStyle = `rgba(255,236,170,${1 - q})`; ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(0, y0); ctx.lineTo(W, y0); inkLine(ctx, 8);
  }
  function roomBg(ctx, i, t, floorLava = true) {
    const [a, b] = RC[i % RC.length];
    ctx.fillStyle = a; ctx.fillRect(0, 0, W, 790); ctx.fillStyle = b; for (let x = -40; x < W; x += 160) ctx.fillRect(x, 0, 70, 790);
    if (floorLava) lava(ctx, t); else { ctx.fillStyle = '#c98a5b'; ctx.fillRect(0, 790, W, H - 790); ctx.beginPath(); ctx.moveTo(0, 790); ctx.lineTo(W, 790); inkLine(ctx, 8); }
  }
  function cushion(ctx, x, y, w = 170, col = '#9b5de5') { rr(ctx, x - w / 2, y - 30, w, 60, 26); inkFill(ctx, col, 7); ctx.beginPath(); ctx.moveTo(x - w / 2 + 20, y); ctx.lineTo(x + w / 2 - 20, y); inkLine(ctx, 3, 'rgba(0,0,0,.2)'); }
  function stone(ctx, x, y, r = 44, col = '#b8c2cc', label) { ell(ctx, x, y, r, r * .8); inkFill(ctx, col, 6); ell(ctx, x - r * .3, y - r * .3, r * .25, r * .16); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill(); if (label !== undefined) txt(ctx, String(label), x, y + 4, r * .9, { stroke: 7 }); }
  function cookie(ctx, x, y, s = 1) { ell(ctx, x, y, 50 * s, 50 * s); inkFill(ctx, '#d4a373', 6); for (let i = 0; i < 5; i++) { ell(ctx, x + Math.cos(i * 1.3) * 24 * s, y + Math.sin(i * 1.9) * 22 * s, 7 * s, 7 * s); ctx.fillStyle = '#5b3a1e'; ctx.fill(); } }
  function exitPad(ctx, t, t0, i) { // a doorway on the far right; the room counter above it
    rr(ctx, 1640, 380, 200, 410, 10); inkFill(ctx, '#2b2842', 7); rr(ctx, 1656, 396, 168, 394, 6); ctx.fillStyle = '#fff3b0'; ctx.fill();
    cushion(ctx, 1740, 800, 180, '#2bd47d');
    const p = `Room ${i + 1} of 6`; rr(ctx, 1630, 300, 220, 56, 20); inkFill(ctx, '#2b2842', 6); txt(ctx, p, 1740, 330, 34, { stroke: 0, col: '#ffd23f' });
  }
  function walkOut(ctx, t, t0) { // Pip hops across four cushions to the doorway
    const k = t - t0; if (k < 17) return false;
    const xs = [190, 560, 930, 1300, 1740];
    [560, 930, 1300].forEach((x, i) => cushion(ctx, x, 800, 170, ['#ff5fa2', '#3a86ff', '#ffd23f'][i]));
    const u = Math.min(3.999, Math.max(0, (t - t0 - 17.2) / .7)), j = Math.floor(u), f = u - j;
    const x = lerp(xs[j], xs[j + 1], f), y = 770 - Math.sin(f * Math.PI) * 220;
    drawChar(ctx, 'pip', { x, y, s: .75, expr: 'joy', look: [1, 0], mouth: talk('pip'), noShadow: true, hl: [-180, -300], hr: [180, -300] });
    return true;
  }
  function puzzleFrame(ctx, t, t0, i, col, title, hue, drawBoard) {
    roomBg(ctx, i + 1, t); exitPad(ctx, t, t0, i);
    cushion(ctx, 190, 800, 200, '#ff9f1c');
    if (walkOut(ctx, t, t0)) return drawBubbles(ctx);
    board(ctx, t, t0, col); drawBoard(); boardEnd(ctx);
    pipThinkLava(ctx, t, t0); countdown(ctx, t, t0);
    label(ctx, title, 960, 90, hue, t0 + .4, 52);
    drawBubbles(ctx);
  }
  function pipThinkLava(ctx, t, t0) {
    const k = t - t0, ans = k >= CD;
    drawChar(ctx, 'pip', { x: 190, y: 775, s: .72, expr: ans ? (k < CD + 3 ? 'joy' : 'happy') : (k >= SHOW ? 'focus' : 'nervous'), look: [1, -.4], mouth: talk('pip'), noShadow: true,
      hl: ans ? [-180, -320] : [-140, -120], hr: ans ? [180, -320] : (k >= SHOW ? [70, -170] : [140, -120]), sweat: k >= SHOW + 3 && !ans ? 1 : 0 });
  }
  // three paths of stones across a lava board, left start pads, right goal; rows at these y
  const ROWS = [300, 500, 700], SX = 560, EX = 1360;
  function lavaBoard(ctx, t) { rr(ctx, BX0 + 40, BY0 + 60, BW - 80, BH - 110, 30); const g = ctx.createLinearGradient(0, BY0, 0, BY0 + BH); g.addColorStop(0, '#ff6a00'); g.addColorStop(1, '#ffb703'); ctx.fillStyle = g; ctx.fill(); for (let i = 0; i < 10; i++) { const q = (t * .6 + hash(i)) % 1; ell(ctx, BX0 + 80 + hash(i + 1) * (BW - 160), BY0 + 100 + hash(i + 3) * (BH - 200), 10 + q * 14, 6 + q * 8); ctx.fillStyle = `rgba(255,236,170,${1 - q})`; ctx.fill(); } }
  function rowHi(ctx, y, t, t0) { const p = E.back(prog(t, t0, t0 + .35)); if (p <= 0) return; ctx.save(); ctx.translate(960, y); ctx.scale(p, p); rr(ctx, -500, -62, 1000, 124, 50); ctx.lineWidth = 14; ctx.strokeStyle = '#2bd47d'; ctx.stroke(); ctx.restore(); }
  function startGoal(ctx, ans, a) { ROWS.forEach((y, i) => { num(ctx, i + 1, SX - 90, y, ans ? i === a : undefined); }); rr(ctx, EX + 50, BY0 + 100, 90, BH - 200, 20); inkFill(ctx, '#2bd47d', 6); emo(ctx, '🏁', EX + 95, BY0 + BH / 2, 60); }

  // ---------- scenes ----------
  function coldOpen(ctx, t) {
    if (t < 10) {
      const lv = t >= 3.4;
      roomBg(ctx, 0, t, lv);
      if (lv) { const u = prog(t, 3.4, 4.4); ctx.save(); ctx.globalAlpha = u; lava(ctx, t); ctx.restore(); }
      // a far kitchen doorway with the cookie jar on a stool, the couch and cushions
      rr(ctx, 1560, 360, 300, 430, 10); inkFill(ctx, '#2b2842', 7); rr(ctx, 1576, 376, 268, 414, 6); ctx.fillStyle = '#e0fbfc'; ctx.fill(); rr(ctx, 1650, 600, 120, 190, 10); inkFill(ctx, '#a0663e', 6); cookie(ctx, 1710, 560, 1);
      rr(ctx, 160, 700, 520, 120, 36); inkFill(ctx, '#ff7b7b', 8); rr(ctx, 130, 620, 90, 200, 30); inkFill(ctx, '#ff6262', 8);
      [820, 1080, 1340].forEach((x, i) => cushion(ctx, x, 800, 160, ['#9b5de5', '#3a86ff', '#ffd23f'][i]));
      const jump = t >= 3.0, px = jump ? 420 : lerp(700, 900, prog(t, 0, 2.0));
      drawChar(ctx, 'pip', { x: px, y: jump ? 700 - Math.sin(prog(t, 3.0, 3.6) * Math.PI) * 180 : GY, s: .85, expr: t < 2 ? 'happy' : t < 5 ? 'shock' : 'nervous', look: [1, -.2], mouth: talk('pip'), noShadow: jump, sweat: t >= 4.4 ? 1 : 0, hl: jump ? [-200, -330] : [-150, -160], hr: jump ? [200, -330] : [150, -160] });
      drawChar(ctx, 'bo', { x: 1080, y: 770, s: .8, expr: t < 2 ? 'evil' : t < 8 ? 'laugh' : 'happy', look: [-1, -.1], mouth: talk('bo'), noShadow: true, hl: [-200, -330], hr: [200, -330] });
      if (t >= 2.0 && t < 6) txt(ctx, 'THE FLOOR IS LAVA!', 960, 260, 110 * pop(t, 2.0, .3), { stroke: 14, col: '#ffd23f', rot: -.04 });
    } else {
      // the long way to the kitchen: six rooms of pretend lava, seen in one wide shot, the cookie at the end
      roomBg(ctx, 6, t); const pan = E.inOut(prog(t, 10, 15)) * 900;
      ctx.save(); ctx.translate(-pan, 0);
      for (let r = 0; r < 6; r++) { const x0 = 300 + r * 420; rr(ctx, x0, 300, 20, 490, 6); inkFill(ctx, '#2b2842', 4); txt(ctx, String(r + 1), x0 + 210, 360, 60, { stroke: 10, col: '#ffffff' }); cushion(ctx, x0 + 210, 800, 140, ['#9b5de5', '#3a86ff', '#ffd23f', '#ff5fa2', '#2bd47d', '#ff9f1c'][r]); }
      rr(ctx, 2700, 360, 300, 430, 10); inkFill(ctx, '#2b2842', 7); rr(ctx, 2716, 376, 268, 414, 6); ctx.fillStyle = '#e0fbfc'; ctx.fill(); cookie(ctx, 2850, 560, 1.2);
      if (t >= 12.6) drawChar(ctx, 'mochi', { x: 2850, y: 700 - (t < 13.2 ? Math.sin(prog(t, 12.6, 13.2) * Math.PI) * 160 : 0), s: .5, expr: 'smug', look: [-1, 0], noShadow: true });
      ctx.restore();
      drawChar(ctx, 'pip', { x: 250, y: 775, s: .8, expr: t < 16 ? 'nervous' : t < 18.6 ? 'focus' : 'joy', look: [1, -.2], mouth: talk('pip'), noShadow: true, sweat: t < 16 ? 1 : 0, hl: t >= 18.6 ? [-180, -320] : [-150, -160], hr: t >= 18.6 ? [180, -320] : [150, -160] });
      cushion(ctx, 250, 800, 200, '#ff9f1c');
      if (t >= 15.2) label(ctx, 'Cross 6 rooms! 🔥', 960, 140, '#ff3d5a', 15.2, 56);
    }
    if (t >= .6 && t < 2) label(ctx, 'The Floor Is Lava! 🌋', 960, 140, '#ff6a00', .6, 58);
    drawBubbles(ctx);
  }

  function p1(ctx, t, t0) { // which path has no gaps? (path 2)
    puzzleFrame(ctx, t, t0, 0, '#fff4e0', 'Which path has no gaps? 🪨', '#ff5fa2', () => {
      const k = t - t0, ans = k >= CD; lavaBoard(ctx, t); startGoal(ctx, ans, 1);
      const gaps = [[3], [], [1, 4]];
      ROWS.forEach((y, r) => { for (let j = 0; j < 6; j++) if (!gaps[r].includes(j)) stone(ctx, SX + j * 150, y, 46, ans && r === 1 ? '#c8f7d4' : '#b8c2cc'); });
      if (ans) rowHi(ctx, ROWS[1], t, t0 + CD);
    });
  }
  function p2(ctx, t, t0) { // follow the numbers 1-5 (path 3)
    puzzleFrame(ctx, t, t0, 1, '#eaf6ff', 'Follow the numbers! 🔢', '#3a86ff', () => {
      const k = t - t0, ans = k >= CD; lavaBoard(ctx, t); startGoal(ctx, ans, 2);
      const seq = [[1, 2, 4, 5, 6], [1, 3, 2, 4, 5], [1, 2, 3, 4, 5]];
      ROWS.forEach((y, r) => seq[r].forEach((n, j) => stone(ctx, SX + 40 + j * 180, y, 50, ans && r === 2 ? '#c8f7d4' : '#d9e2ec', n)));
      if (ans) rowHi(ctx, ROWS[2], t, t0 + CD);
    });
  }
  function p3(ctx, t, t0) { // only green stones are safe (path 1)
    puzzleFrame(ctx, t, t0, 2, '#fff4e0', 'Only green stones! 🟢', '#2bd47d', () => {
      const k = t - t0, ans = k >= CD; lavaBoard(ctx, t); startGoal(ctx, ans, 0);
      const cols = [['g', 'g', 'g', 'g', 'g'], ['g', 'g', 'r', 'g', 'g'], ['g', 'r', 'g', 'g', 'r']];
      ROWS.forEach((y, r) => cols[r].forEach((c, j) => stone(ctx, SX + 40 + j * 180, y, 50, c === 'g' ? '#2bd47d' : '#ff3d5a')));
      if (ans) rowHi(ctx, ROWS[0], t, t0 + CD);
    });
  }
  function p4(ctx, t, t0) { // fewest jumps: path 1 has 7 stones, path 2 has 4, path 3 has 6 (path 2)
    puzzleFrame(ctx, t, t0, 3, '#eaf6ff', 'Fewest jumps? 🦘', '#ff9f1c', () => {
      const k = t - t0, ans = k >= CD; lavaBoard(ctx, t); startGoal(ctx, ans, 1);
      const n = [7, 4, 6];
      ROWS.forEach((y, r) => { for (let j = 0; j < n[r]; j++) stone(ctx, SX + 20 + j * (720 / (n[r] - 1)), y, 38, ans && r === 1 ? '#c8f7d4' : '#b8c2cc', ans ? j + 1 : undefined); });
      if (ans) rowHi(ctx, ROWS[1], t, t0 + CD);
    });
  }
  function p5(ctx, t, t0) { // which stepping path reaches the kitchen? tangled stone trails (path 1)
    puzzleFrame(ctx, t, t0, 4, '#fff4e0', 'Which path reaches the cookie? 🍪', '#9b5de5', () => {
      const k = t - t0, ans = k >= CD; lavaBoard(ctx, t);
      const S0 = [[560, 300], [560, 500], [560, 700]], E0 = [[1380, 700], [1380, 300], [1380, 500]];
      const C1 = [[1000, 120], [820, 880], [850, 260]], C2 = [[900, 900], [1150, 120], [1050, 760]];
      const pt = (i, s) => { const a = 1 - s; return [a * a * a * S0[i][0] + 3 * a * a * s * C1[i][0] + 3 * a * s * s * C2[i][0] + s * s * s * E0[i][0], a * a * a * S0[i][1] + 3 * a * a * s * C1[i][1] + 3 * a * s * s * C2[i][1] + s * s * s * E0[i][1]]; };
      for (let i = 0; i < 3; i++) for (let j = 0; j <= 16; j++) { const [x, y] = pt(i, j / 16); stone(ctx, x, y, 18, ans && i === 0 ? '#2bd47d' : '#d9e2ec'); }
      S0.forEach(([x, y], i) => num(ctx, i + 1, x - 70, y, ans ? i === 0 : undefined));
      cookie(ctx, 1450, 700, .8); emo(ctx, '🧦', 1450, 300, 70); emo(ctx, '🦆', 1450, 500, 70);
      if (ans) check(ctx, 1450, 700, t, t0 + CD, 90);
    });
  }
  // the big maze (puzzle 6): lf08's maze flipped top to bottom; the way out is exit 3 (bottom right)
  const MC = 9, MR = 5, CS = 104, MX = BX0 + (BW - MC * CS) / 2, MY = BY0 + (BH - MR * CS) / 2 + 10;
  const F = ([c, r]) => [c, MR - 1 - r];
  const SOL = [[0, 2], [1, 2], [1, 1], [2, 1], [3, 1], [3, 0], [4, 0], [5, 0], [5, 1], [6, 1], [7, 1], [7, 0], [8, 0]].map(F);
  const LINKS = [];
  for (let i = 0; i + 1 < SOL.length; i++) LINKS.push([SOL[i], SOL[i + 1]]);
  [[[1, 2], [1, 3]], [[1, 3], [2, 3]], [[2, 3], [2, 4]], [[2, 4], [3, 4]], [[3, 4], [3, 3]], [[2, 3], [2, 2]], [[3, 1], [3, 2]], [[3, 2], [4, 2]], [[4, 2], [4, 3]], [[4, 3], [5, 3]], [[4, 2], [5, 2]],
   [[6, 1], [6, 2]], [[6, 2], [7, 2]], [[6, 1], [6, 0]], [[0, 2], [0, 3]], [[0, 3], [0, 4]], [[0, 4], [1, 4]], [[2, 1], [2, 0]], [[2, 0], [1, 0]], [[1, 0], [0, 0]], [[0, 0], [0, 1]], [[4, 0], [4, 1]], [[8, 0], [8, 1]],
   [[8, 2], [8, 3]], [[8, 3], [8, 4]], [[8, 4], [7, 4]], [[7, 4], [7, 3]], [[7, 3], [6, 3]], [[6, 3], [6, 4]], [[6, 4], [5, 4]], [[5, 4], [4, 4]]].forEach(([a, b]) => LINKS.push([F(a), F(b)]));
  const linked = (a, b) => LINKS.some(([p, q]) => (p[0] === a[0] && p[1] === a[1] && q[0] === b[0] && q[1] === b[1]) || (q[0] === a[0] && q[1] === a[1] && p[0] === b[0] && p[1] === b[1]));
  const EXITS = [0, 2, 4]; // exit rows on the right edge; exit 3 (row 4) is the way out
  function drawMaze(ctx) {
    rr(ctx, MX - 10, MY - 10, MC * CS + 20, MR * CS + 20, 16); ctx.fillStyle = '#fff3e0'; ctx.fill();
    ctx.lineCap = 'round';
    for (let c = 0; c < MC; c++) for (let r = 0; r < MR; r++) {
      const x = MX + c * CS, y = MY + r * CS;
      if (c < MC - 1 && !linked([c, r], [c + 1, r])) { ctx.beginPath(); ctx.moveTo(x + CS, y); ctx.lineTo(x + CS, y + CS); inkLine(ctx, 12, '#ff6a00'); }
      if (r < MR - 1 && !linked([c, r], [c, r + 1])) { ctx.beginPath(); ctx.moveTo(x, y + CS); ctx.lineTo(x + CS, y + CS); inkLine(ctx, 12, '#ff6a00'); }
    }
    ctx.beginPath(); ctx.moveTo(MX, MY); ctx.lineTo(MX + MC * CS, MY); ctx.moveTo(MX, MY + MR * CS); ctx.lineTo(MX + MC * CS, MY + MR * CS); inkLine(ctx, 14, '#2b2842');
    for (let r = 0; r < MR; r++) { if (r !== 2) { ctx.beginPath(); ctx.moveTo(MX, MY + r * CS); ctx.lineTo(MX, MY + (r + 1) * CS); inkLine(ctx, 14, '#2b2842'); } if (!EXITS.includes(r)) { ctx.beginPath(); ctx.moveTo(MX + MC * CS, MY + r * CS); ctx.lineTo(MX + MC * CS, MY + (r + 1) * CS); inkLine(ctx, 14, '#2b2842'); } }
  }
  const cellC = ([c, r]) => [MX + c * CS + CS / 2, MY + r * CS + CS / 2];


  function p6(ctx, t, t0) { // the big lava maze: which exit? (exit 3)
    puzzleFrame(ctx, t, t0, 5, '#fff3e0', 'Which way to the kitchen? 🔥', '#ff3d5a', () => {
      const k = t - t0, ans = k >= CD;
      drawMaze(ctx);
      const ex = MX + MC * CS + 50;
      EXITS.forEach((r, i) => num(ctx, i + 1, ex, MY + r * CS + CS / 2, ans ? i === 2 : undefined));
      let pos = [MX - 40, MY + 2 * CS + CS / 2];
      if (ans) { const u = prog(t, t0 + CD, t0 + CD + 4), f = u * (SOL.length - 1), i = Math.min(SOL.length - 2, Math.floor(f)), a = cellC(SOL[i]), b = cellC(SOL[i + 1]); pos = u >= 1 ? [ex, MY + 4 * CS + CS / 2] : [lerp(a[0], b[0], f - i), lerp(a[1], b[1], f - i)];
        ctx.beginPath(); ctx.moveTo(MX - 40, cellC(SOL[0])[1]); const n = Math.floor(f); for (let j = 0; j <= Math.min(n, SOL.length - 1); j++) { const c = cellC(SOL[j]); ctx.lineTo(c[0], c[1]); } ctx.lineTo(pos[0], pos[1]); inkLine(ctx, 10, '#2bd47d'); }
      ell(ctx, pos[0], pos[1], 30, 30); inkFill(ctx, '#ffd23f', 6); for (const s of [-1, 1]) { ell(ctx, pos[0] + s * 9, pos[1] - 4, 4, 6); ctx.fillStyle = INK; ctx.fill(); }
      cookie(ctx, ex, MY + MR * CS + 40, .6);
    });
  }

  function home(ctx, t) {
    // the kitchen: Pip lands; Mochi is sitting on the cookie; Pip breaks it in three; then Pip shouts it at Bo
    roomBg(ctx, 2, t, t >= 171.8);
    if (t >= 171.8) { const u = prog(t, 171.8, 172.8); ctx.save(); ctx.globalAlpha = u; lava(ctx, t); ctx.restore(); }
    rr(ctx, 860, 600, 260, 190, 10); inkFill(ctx, '#a0663e', 6);
    const broken = t >= 164.6;
    if (!broken) cookie(ctx, 990, 560, 1.2); else for (let i = 0; i < 3; i++) { const x = [540, 990, 1400][i], y = [700, 560, 700][i]; const u = E.out(prog(t, 164.6, 165.4)); cookie(ctx, lerp(990, x, u), lerp(560, y - 120, u), .6); }
    drawChar(ctx, 'mochi', { x: broken ? 1400 : 990, y: broken ? 800 : 520, s: .5, expr: t >= 168 ? 'happy' : 'smug', look: [-1, 0], noShadow: !broken });
    const inx = lerp(-200, 540, E.out(prog(t, HOME, HOME + 1.2)));
    drawChar(ctx, 'pip', { x: inx, y: t >= 171.8 ? 770 - Math.sin(prog(t, 172.2, 172.8) * Math.PI) * 160 : GY, s: .9, expr: t >= 176 ? 'laugh' : t >= 171.8 ? 'evil' : t >= 166 ? 'happy' : t >= 163 ? 'sad' : 'joy', look: [1, -.2], mouth: talk('pip'), noShadow: t >= 171.8, hl: [-150, -160], hr: t >= 171.8 ? [200, -330] : [150, -160] });
    if (t >= 171.8) cushion(ctx, 540, 800, 200, '#ff9f1c');
    const bx = t < 168.4 ? 2100 : lerp(2100, 1700, E.out(prog(t, 168.4, 169.4)));
    drawChar(ctx, 'bo', { x: bx, y: t >= 173 ? GY - Math.abs(Math.sin(t * 9)) * 60 : GY, s: .9, expr: t >= 173 ? 'shock' : 'happy', look: [-1, -.1], mouth: talk('bo'), sweat: t >= 173 ? 1 : 0, hl: t >= 173 ? [-200, -330] : [-150, -160], hr: t >= 173 ? [200, -330] : [150, -160] });
    if (t >= 158.6 && t < 163) label(ctx, 'Made it! 🎉', 960, 120, '#2bd47d', 158.6, 58);
    if (t >= 166 && t < 171) label(ctx, 'Share the cookie 🍪', 960, 120, '#ff9f1c', 166, 54);
    if (t >= 172 && t < 178) txt(ctx, 'THE FLOOR IS LAVA!', 960, 260, 100 * pop(t, 172, .3), { stroke: 14, col: '#ffd23f', rot: .04 });
    drawBubbles(ctx);
  }

  function endCard(ctx, t) {
    bgStripes(ctx, '#ff6a00', '#f05f00', t);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', END + .2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', END + 1.0, 360, 80);
    drawBubbles(ctx);
  }

  const PZ = [p1, p2, p3, p4, p5, p6];
  window.EPISODE = { id: 'lf20', size: 'landscape', title: 'The Floor Is Lava! Can Pip Cross 6 Rooms? 🌋', duration: DUR, thumbT: 5.0, lines, sfx, music,
    thumb: { bg: ['#ff3d00', '#ffb703'], cx: 700, cy: 560, text: 'Floor is lava!', textPos: 'tl',
      draw(ctx) {
        lava(ctx, 0, 860);
        [1150, 1450, 1750].forEach((x, i) => cushion(ctx, x, 880, 220, ['#9b5de5', '#3a86ff', '#2bd47d'][i]));
        cookie(ctx, 1750, 760, 1.2);
        drawChar(ctx, 'pip', { x: 640, y: 1180, s: 2.1, expr: 'shock', look: [0, 0], hl: [-170, -330], hr: [170, -330] });
      } },
    draw(ctx, t) {
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake: (t >= 2.0 && t < 2.3) || (t >= 171.8 && t < 172.1) ? 12 : 0 }, () => {
        if (t < P[0]) coldOpen(ctx, t);
        else if (t < HOME) { let i = 0; while (i + 1 < P.length && t >= P[i + 1]) i++; PZ[i](ctx, t, P[i]); }
        else if (t < END) home(ctx, t);
        else endCard(ctx, t);
      });
      for (const tc of [10, ...P, HOME, END]) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
