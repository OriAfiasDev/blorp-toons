// LF18 — Can Pip Escape 6 Rooms? 🗝️ (Pip's Puzzle, format L2, 16:9, ~3:12, genre: puzzle)
// Cold open: big brother Bo has built a cardboard escape game in the living room. Pip runs in, the door slams and
// locks behind him, and Bo pops up on a little screen: six rooms to escape. In each room kids solve the puzzle that
// opens the door along with Pip, with a 5-second countdown: which rope pulls the lever, how many ducks (the code),
// which shadow is Mochi's, which lamp order Pip just saw, which controller is different, and the big maze out.
// Pip bursts out of room 6 to cheers and a trophy, then builds room 7 for Bo, who gets stuck in it straight away.
// Value beat (BIBLE rule 7): stay calm, look closely, and one step at a time you get there.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 150, tx, ty });
  const GY = 1000, DUR = 192;
  const P = [22, 44, 66, 88, 110, 132], HOME = 158, END = 186;
  const SHOW = 6, CD = 11;
  const BX0 = 380, BY0 = 150, BW = 1160, BH = 700;
  const NUMC = ['#ff3d5a', '#3a86ff', '#2bd47d'];
  const ANS = [2, 1, 0, 2, 1, 0];
  const RC = [['#8ecae6', '#7fbcd9'], ['#ffc8dd', '#ffb8d2'], ['#b9fbc0', '#a6f0ae'], ['#ffd6a5', '#ffc98c'], ['#cdb4db', '#bfa3cf'], ['#a0c4ff', '#8fb6f7']];
  const XD = 1720; // the exit door of every room

  const lines = [
    L('bo', 0.4, .7, 'happy', B('🎁🔐', 1300, 420, 1380, 560)), L('pip', 1.8, .6, 'joy'), L('pip', 3.6, .5, 'shock'), L('bo', 6.2, .8, 'laugh'),
    L('pip', 9.0, .6, 'nervous'), L('mochi', 12.6, .5, 'meow'), L('pip', 15.6, .6, 'question'), L('pip', 18.4, .7, 'focus'),
    ...P.flatMap((t0, i) => [L('pip', t0 + 1.2, .6, 'question'), L('pip', t0 + CD + .4, .7, i % 2 ? 'laugh' : 'joy')]),
    L('bo', 159.0, .7, 'joy'), L('mochi', 160.0, .5, 'meow'), L('pip', 162.0, .9, 'laugh'), L('pip', 166.4, .6, 'evil'), L('bo', 171.0, .5, 'shock'), L('bo', 173.0, .6, 'nervous'), L('pip', 175.0, 1.0, 'laugh'), L('mochi', 178.0, .6, 'purr'),
    L('pip', 187.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 187.6, .6, 'happy'), L('mochi', 188.2, .6, 'meow'),
  ];
  const sfx = [
    { t: 0.2, name: 'sparkle' }, { t: 1.6, name: 'tiptoe', p: 1.3 }, { t: 3.0, name: 'slam' }, { t: 3.3, name: 'clicks', p: .7 }, { t: 3.6, name: 'bloop_down' }, { t: 5.0, name: 'whoosh' },
    { t: 5.8, name: 'notif' }, { t: 7.2, name: 'rimshot' }, ...[9.4, 9.8, 10.2].map(t => ({ t, name: 'creak', p: 1.4 })), { t: 12.2, name: 'creak', p: 1.6 }, { t: 12.6, name: 'tiptoe' }, { t: 14.4, name: 'clicks', p: 1.2 }, { t: 18.2, name: 'drumroll', dur: .4 },
    ...P.flatMap((t0, i) => [
      { t: t0 - .2, name: 'whoosh' }, { t: t0 + .3, name: 'pop' }, { t: t0 + SHOW - .4, name: 'drumroll', dur: .3 },
      ...(i === 3 ? [1, 2, 3].map(j => ({ t: t0 + .6 + j * 1.1, name: 'ding', p: .8 + j * .2 })) : []),
      ...[0, 1, 2, 3, 4].map(j => ({ t: t0 + SHOW + j, name: 'tick', p: 1 + j * .06 })),
      { t: t0 + CD, name: 'ding' }, { t: t0 + CD + .1, name: 'sparkle' }, { t: t0 + CD + 2.0, name: 'clicks', p: .8 }, { t: t0 + CD + 2.4, name: 'creak' }, { t: t0 + CD + 3.0, name: i % 2 ? 'boing' : 'magic' },
      ...[0, 1, 2, 3].map(j => ({ t: t0 + 17.4 + j * .5, name: 'tiptoe', p: 1.1 })),
    ]),
    { t: HOME - .2, name: 'whoosh' }, { t: 158.4, name: 'crash', p: 1.3 }, { t: 158.6, name: 'sparkle' }, { t: 159.2, name: 'magic' }, { t: 162.0, name: 'rimshot' },
    { t: 166.2, name: 'scribble' }, { t: 169.6, name: 'tiptoe' }, { t: 170.6, name: 'slam' }, { t: 170.9, name: 'clicks', p: .7 }, { t: 173.0, name: 'creak', p: 1.5 }, { t: 175.0, name: 'rimshot' },
    { t: END - .2, name: 'whoosh' }, { t: END + .4, name: 'sparkle' }, { t: END + 4.6, name: 'rimshot' },
  ];
  const music = { style: 'quirky', bpm: 118, seed: 1818, sections: [
    { t0: 0, t1: 5, style: 'bouncy', gain: .85 }, { t0: 5, t1: P[0], style: 'sneaky', gain: .6 },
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

  function roomBg(ctx, i) {
    const [a, b] = RC[i % RC.length];
    ctx.fillStyle = a; ctx.fillRect(0, 0, W, 790); ctx.fillStyle = b; for (let x = -40; x < W; x += 160) ctx.fillRect(x, 0, 70, 790);
    ctx.fillStyle = '#c98a5b'; ctx.fillRect(0, 790, W, H - 790); ctx.beginPath(); ctx.moveTo(0, 790); ctx.lineTo(W, 790); inkLine(ctx, 8);
  }
  function padlock(ctx, x, y, s = 1, open = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.arc(0, -40 - open * 30, 34, Math.PI, 0); ctx.lineTo(34, -40 - open * 30 + (open ? -10 : 0)); inkLine(ctx, 14, '#b8c2cc');
    rr(ctx, -50, -44, 100, 80, 12); inkFill(ctx, '#ffd23f', 7); ell(ctx, 0, -10, 10, 10); ctx.fillStyle = INK; ctx.fill(); rr(ctx, -4, -6, 8, 22, 3); ctx.fill();
    ctx.restore();
  }
  function exitDoor(ctx, t, t0, i) { // locked until the answer; the lock pops at CD+2, the door opens at CD+2.4
    const k = t - t0, open = k >= CD + 2.4 ? E.out(prog(t, t0 + CD + 2.4, t0 + CD + 3)) : 0;
    door(ctx, XD, 790, 200, 400, '#ffffff', open, { inside: glowIn });
    if (k < CD + 2.6) padlock(ctx, XD + 20, 600 - (k >= CD + 2 ? E.in(prog(t, t0 + CD + 2, t0 + CD + 2.6)) * -400 : 0), .8, k >= CD + 2 ? 1 : 0);
    const p = `Room ${i + 1} of 6`; rr(ctx, XD - 110, 360, 220, 56, 20); inkFill(ctx, '#2b2842', 6); txt(ctx, p, XD, 390, 34, { stroke: 0, col: '#ffd23f' });
  }
  function walkOut(ctx, t, t0) {
    const k = t - t0; if (k < 17) return false;
    const x = lerp(190, 1760, E.in(prog(t, t0 + 17.2, t0 + 21.4)));
    drawChar(ctx, 'pip', { x, y: GY, s: .8 * (1 - .4 * prog(t, t0 + 20, t0 + 21.4)), expr: 'focus', look: [1, 0], mouth: talk('pip'), step: t * 5, hl: [-160, -200], hr: [160, -200] });
    return true;
  }
  function puzzleFrame(ctx, t, t0, i, col, title, hue, drawBoard) {
    roomBg(ctx, i + 1); exitDoor(ctx, t, t0, i);
    if (walkOut(ctx, t, t0)) return drawBubbles(ctx);
    board(ctx, t, t0, col); drawBoard(); boardEnd(ctx);
    pipThink(ctx, t, t0); countdown(ctx, t, t0);
    label(ctx, title, 960, 90, hue, t0 + .4, 52);
    drawBubbles(ctx);
  }
  function shadowChar(ctx, who, x, y, s, o = {}) { ctx.save(); if ('filter' in ctx) ctx.filter = 'brightness(0)'; ctx.globalAlpha = .85; drawChar(ctx, who, { x, y, s, expr: 'meh', look: [0, 0], noShadow: true, ...o }); ctx.restore(); }
  function tv(ctx, x, y, t, face = true) { rr(ctx, x - 120, y - 80, 240, 160, 16); inkFill(ctx, '#2b2842', 8); rr(ctx, x - 104, y - 64, 208, 128, 8); ctx.fillStyle = '#bde0fe'; ctx.fill(); if (face) { ctx.save(); ctx.beginPath(); ctx.rect(x - 104, y - 64, 208, 128); ctx.clip(); drawChar(ctx, 'bo', { x, y: y + 150, s: .42, expr: 'laugh', look: [0, 0], noShadow: true, mouth: talk('bo') }); ctx.restore(); } }

  // ---------- scenes ----------
  function coldOpen(ctx, t) {
    if (t < 4.8) {
      bgRoom(ctx, { wall: '#ffe28a', wall2: '#ffd86b', floor: '#c98a5b', floorY: 790, window: 300 });
      // the cardboard escape house with a sign; its door slams shut behind Pip
      rr(ctx, 900, 300, 760, 490, 10); inkFill(ctx, '#d4a373', 8); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(900, 380 + i * 110); ctx.lineTo(1660, 380 + i * 110); inkLine(ctx, 4, 'rgba(0,0,0,.15)'); }
      rr(ctx, 1000, 220, 560, 110, 20); inkFill(ctx, '#ff3d5a', 8); txt(ctx, 'ESCAPE ROOM', 1280, 280, 64, { stroke: 0, col: '#ffffff' });
      const dOpen = t < 3.0 ? 1 : 0; door(ctx, 1180, 790, 220, 400, '#ffd23f', dOpen, { inside: (c, x, y, w, h) => { c.fillStyle = '#1b1530'; c.fillRect(x - w / 2, y - h, w, h); } });
      if (t >= 3.0) padlock(ctx, 1200, 620, .8, 0);
      drawChar(ctx, 'bo', { x: 1780, y: GY, s: .9, expr: t >= 3.2 ? 'laugh' : 'happy', look: [-1, -.1], mouth: talk('bo'), hl: [-220, -260], hr: [150, -160] });
      if (t < 2.9) { const px = lerp(300, 1180, E.in(prog(t, 1.2, 2.9))); drawChar(ctx, 'pip', { x: px, y: GY, s: .9 * (1 - .3 * prog(t, 2.2, 2.9)), expr: 'joy', look: [1, 0], mouth: talk('pip'), step: t >= 1.2 ? t * 6 : 0, hl: [-170, -300], hr: [170, -300] }); }
      if (t >= 3.0 && t < 4.6) { mark(ctx, '!', 1180, 300, 120, 3.0, '#ffe14d', .2); for (let i = 0; i < 3; i++) emo(ctx, '💥', 1060 + i * 120, 560 + (i % 2) * 60, 56); }
    } else {
      roomBg(ctx, 0);
      // inside room 1: Pip rattles the locked door, Bo appears on a little TV, Mochi slips in through a cat flap
      door(ctx, XD, 790, 200, 400, '#ffffff', 0, {}); padlock(ctx, XD + 20, 600 + (t >= 9.4 && t < 10.6 ? Math.sin(t * 40) * 8 : 0), .8, 0);
      tv(ctx, 960, 260, t, t >= 5.8); if (t >= 5.8 && t < 9) { txt(ctx, '6 ROOMS!', 960, 420, 80 * pop(t, 6.0, .3), { stroke: 12, col: '#ffd23f' }); }
      rr(ctx, 80, 700, 120, 90, 10); inkFill(ctx, '#8d6e63', 6);
      if (t >= 12.2) drawChar(ctx, 'mochi', { x: lerp(140, 520, prog(t, 12.2, 13.4)), y: GY, s: .55, expr: t >= 14.4 ? 'smug' : 'happy', look: [1, 0], step: t < 13.4 ? t * 6 : 0 });
      const rattle = t >= 9.2 && t < 10.8;
      const px = t < 8.6 ? lerp(700, 1500, prog(t, 7.2, 8.6)) : 1500;
      drawChar(ctx, 'pip', { x: rattle ? 1500 + Math.sin(t * 40) * 10 : px, y: GY, s: .9, expr: t < 9.2 ? 'focus' : t < 15 ? 'nervous' : t < 18 ? 'question' : 'focus', look: [t >= 11.6 && t < 15 ? -1 : 1, 0], mouth: talk('pip'), step: t >= 7.2 && t < 8.6 ? t * 6 : 0, sweat: t >= 9 && t < 18 ? 1 : 0,
        hl: rattle ? [160, -220] : t >= 18 ? [-170, -300] : [-150, -150], hr: rattle ? [240, -200] : t >= 18 ? [170, -300] : [150, -150] });
      if (t >= 14.4 && t < 17) emo(ctx, '😼', 520, 700, 70);
      if (t >= 18) label(ctx, 'Escape all 6 rooms! 🔐', 960, 140, '#3a86ff', 18.2, 54);
    }
    if (t >= .6 && t < 4.4) label(ctx, 'Can Pip Escape 6 Rooms? 🗝️', 960, 140, '#9b5de5', .6, 58);
    drawBubbles(ctx);
  }

  function p1(ctx, t, t0) { // which rope pulls the lever? (rope 3)
    puzzleFrame(ctx, t, t0, 0, '#fff4e0', 'Which rope opens the door? 🪢', '#ff5fa2', () => {
      const k = t - t0, ans = k >= CD;
      const S0 = [[560, 300], [560, 500], [560, 700]], E0 = [[1380, 520], [1380, 300], [1380, 720]];
      const C1 = [[1000, 820], [760, 120], [900, 160]], C2 = [[800, 160], [1200, 880], [1100, 860]];
      const curve = (i, n) => { ctx.beginPath(); for (let j = 0; j <= 40 * n; j++) { const s = j / 40, a = 1 - s; const x = a * a * a * S0[i][0] + 3 * a * a * s * C1[i][0] + 3 * a * s * s * C2[i][0] + s * s * s * E0[i][0]; const y = a * a * a * S0[i][1] + 3 * a * a * s * C1[i][1] + 3 * a * s * s * C2[i][1] + s * s * s * E0[i][1]; j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } };
      for (let i = 0; i < 3; i++) { curve(i, 1); inkLine(ctx, 14, '#a0663e'); }
      if (ans) { curve(2, Math.min(1, prog(t, t0 + CD, t0 + CD + 1.6))); inkLine(ctx, 16, '#2bd47d'); }
      S0.forEach(([x, y], i) => num(ctx, i + 1, x - 70, y, ans ? i === 2 : undefined));
      emo(ctx, '🔔', 1440, 520, 76); emo(ctx, '🧦', 1440, 300, 76);
      const pull = ans ? E.back(prog(t, t0 + CD + 1.6, t0 + CD + 2)) : 0;
      rr(ctx, 1420, 660, 60, 120, 10); inkFill(ctx, '#5b6b84', 6); ctx.save(); ctx.translate(1450, 700); ctx.rotate(-.6 + pull * 1.2); rr(ctx, -8, -90, 16, 90, 6); inkFill(ctx, '#ff3d5a', 5); ell(ctx, 0, -96, 18, 18); inkFill(ctx, '#ff3d5a', 5); ctx.restore();
      if (ans) check(ctx, 1450, 690, t, t0 + CD + 1.6, 90);
    });
  }
  function p2(ctx, t, t0) { // how many ducks? the code is 7 (button 2)
    puzzleFrame(ctx, t, t0, 1, '#eaf6ff', 'How many ducks? 🦆', '#3a86ff', () => {
      const k = t - t0, ans = k >= CD;
      const spots = [[500, 260], [700, 420], [980, 240], [1200, 380], [1420, 250], [560, 560], [1320, 560]];
      spots.forEach(([x, y], i) => emo(ctx, '🦆', x, y + Math.sin(t * 2 + i) * 6, 110, i % 2 ? .2 : -.2));
      [6, 7, 8].forEach((n, i) => { const x = 700 + i * 260; rr(ctx, x - 90, 690, 180, 110, 24); inkFill(ctx, ans ? (i === 1 ? '#2bd47d' : '#d9e2ec') : ['#ff9fb2', '#9fd0ff', '#b6f0c2'][i], 8); txt(ctx, String(n), x, 750, 80, { stroke: 10 }); });
      if (ans) { check(ctx, 960, 745, t, t0 + CD, 110); spots.forEach(([x, y], i) => { if (k >= CD + .3 + i * .2) txt(ctx, String(i + 1), x + 40, y - 40, 40, { stroke: 8, col: '#ffd23f' }); }); }
    });
  }
  function p3(ctx, t, t0) { // which shadow is Mochi's? Mochi holds up her right paw and her tail curls (shadow 1)
    puzzleFrame(ctx, t, t0, 2, '#fff4e0', "Which shadow is Mochi's? 🐱", '#2bd47d', () => {
      const k = t - t0, ans = k >= CD;
      drawChar(ctx, 'mochi', { x: 580, y: 720, s: .8, expr: ans ? 'happy' : 'smug', look: [1, 0], noShadow: true, hl: [-110, -60], hr: [210, -190] });
      const poses = [[[-110, -60], [210, -190]], [[-80, -300], [110, -60]], [[-110, -60], [110, -60]]];
      [840, 1130, 1410].forEach((x, i) => { shadowChar(ctx, 'mochi', x, 720, .72, { hl: poses[i][0], hr: poses[i][1] }); num(ctx, i + 1, x, 780, ans ? i === 0 : undefined); });
      if (ans) check(ctx, 840, 560, t, t0 + CD);
    });
  }
  const LAMPS = ['#ff3d5a', '#3a86ff', '#2bd47d']; // flashes in this order: red, blue, green
  function p4(ctx, t, t0) { // memory: which order did the lamps light up? (option 3: red, blue, green)
    puzzleFrame(ctx, t, t0, 3, '#eaf6ff', 'Which order did they light up? 💡', '#ff9f1c', () => {
      const k = t - t0, ans = k >= CD;
      const lit = k >= 1.6 && k < 5.2 ? Math.floor((k - 1.6) / 1.1) : -1;
      // lamps: red at 960, blue at 720, green at 1200 (positions differ from the order)
      const pos = { '#ff3d5a': 960, '#3a86ff': 720, '#2bd47d': 1200 };
      LAMPS.forEach((c, j) => { const x = pos[c], on = lit === j; ell(ctx, x, 300, 70, 70); inkFill(ctx, on ? c : '#c9d3de', 8); if (on) for (let r = 0; r < 8; r++) { const a = r * Math.PI / 4; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 90, 300 + Math.sin(a) * 90); ctx.lineTo(x + Math.cos(a) * 125, 300 + Math.sin(a) * 125); inkLine(ctx, 8, c); } rr(ctx, x - 30, 370, 60, 30, 6); inkFill(ctx, '#5b6b84', 5); });
      const opts = [['#ff3d5a', '#2bd47d', '#3a86ff'], ['#2bd47d', '#3a86ff', '#ff3d5a'], ['#ff3d5a', '#3a86ff', '#2bd47d']];
      opts.forEach((o, i) => { const x = 640 + i * 320; rr(ctx, x - 130, 560, 260, 110, 24); inkFill(ctx, ans && i === 2 ? '#c8f7d4' : '#ffffff', 7); o.forEach((c, j) => { ell(ctx, x - 70 + j * 70, 615, 26, 26); inkFill(ctx, c, 5); }); num(ctx, i + 1, x, 730, ans ? i === 2 : undefined); });
      if (ans) check(ctx, 1280, 615, t, t0 + CD, 150);
    });
  }
  function p5(ctx, t, t0) { // which controller is different? controller 2 is missing its green button
    puzzleFrame(ctx, t, t0, 4, '#fff4e0', 'Which one is different? 🎮', '#9b5de5', () => {
      const k = t - t0, ans = k >= CD;
      [640, 960, 1280].forEach((x, i) => {
        ctx.save(); ctx.translate(x, 480); ctx.scale(2.4, 2.4); rr(ctx, -60, -30, 120, 60, 28); inkFill(ctx, '#5b6b84', 4); ell(ctx, -30, 0, 11, 11); ctx.fillStyle = '#2b2842'; ctx.fill(); ell(ctx, 24, -10, 11, 11); ctx.fillStyle = '#ff3d5a'; ctx.fill(); if (i !== 1) { ell(ctx, 44, 8, 11, 11); ctx.fillStyle = '#2bd47d'; ctx.fill(); } ctx.restore();
        num(ctx, i + 1, x, 700, ans ? i === 1 : undefined);
      });
      if (ans) check(ctx, 960, 480, t, t0 + CD, 170);
    });
  }
  // puzzle 6: the way out (lf08's maze, exit 1)
  const MC = 9, MR = 5, CS = 104, MX = BX0 + (BW - MC * CS) / 2, MY = BY0 + (BH - MR * CS) / 2 + 10;
  const SOL = [[0, 2], [1, 2], [1, 1], [2, 1], [3, 1], [3, 0], [4, 0], [5, 0], [5, 1], [6, 1], [7, 1], [7, 0], [8, 0]];
  const LINKS = []; for (let i = 0; i + 1 < SOL.length; i++) LINKS.push([SOL[i], SOL[i + 1]]);
  [[[1, 2], [1, 3]], [[1, 3], [2, 3]], [[2, 3], [2, 4]], [[2, 4], [3, 4]], [[3, 4], [3, 3]], [[2, 3], [2, 2]], [[3, 1], [3, 2]], [[3, 2], [4, 2]], [[4, 2], [4, 3]], [[4, 3], [5, 3]], [[4, 2], [5, 2]],
   [[6, 1], [6, 2]], [[6, 2], [7, 2]], [[6, 1], [6, 0]], [[0, 2], [0, 3]], [[0, 3], [0, 4]], [[0, 4], [1, 4]], [[2, 1], [2, 0]], [[2, 0], [1, 0]], [[1, 0], [0, 0]], [[0, 0], [0, 1]], [[4, 0], [4, 1]], [[8, 0], [8, 1]],
   [[8, 2], [8, 3]], [[8, 3], [8, 4]], [[8, 4], [7, 4]], [[7, 4], [7, 3]], [[7, 3], [6, 3]], [[6, 3], [6, 4]], [[6, 4], [5, 4]], [[5, 4], [4, 4]]].forEach(l => LINKS.push(l));
  const linked = (a, b) => LINKS.some(([p, q]) => (p[0] === a[0] && p[1] === a[1] && q[0] === b[0] && q[1] === b[1]) || (q[0] === a[0] && q[1] === a[1] && p[0] === b[0] && p[1] === b[1]));
  const EXITS = [0, 2, 4];
  function drawMaze(ctx) {
    rr(ctx, MX - 10, MY - 10, MC * CS + 20, MR * CS + 20, 16); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineCap = 'round';
    for (let c = 0; c < MC; c++) for (let r = 0; r < MR; r++) { const x = MX + c * CS, y = MY + r * CS;
      if (c < MC - 1 && !linked([c, r], [c + 1, r])) { ctx.beginPath(); ctx.moveTo(x + CS, y); ctx.lineTo(x + CS, y + CS); inkLine(ctx, 12, '#3a86ff'); }
      if (r < MR - 1 && !linked([c, r], [c, r + 1])) { ctx.beginPath(); ctx.moveTo(x, y + CS); ctx.lineTo(x + CS, y + CS); inkLine(ctx, 12, '#3a86ff'); } }
    ctx.beginPath(); ctx.moveTo(MX, MY); ctx.lineTo(MX + MC * CS, MY); ctx.moveTo(MX, MY + MR * CS); ctx.lineTo(MX + MC * CS, MY + MR * CS); inkLine(ctx, 14, '#2b2842');
    for (let r = 0; r < MR; r++) { if (r !== 2) { ctx.beginPath(); ctx.moveTo(MX, MY + r * CS); ctx.lineTo(MX, MY + (r + 1) * CS); inkLine(ctx, 14, '#2b2842'); } if (!EXITS.includes(r)) { ctx.beginPath(); ctx.moveTo(MX + MC * CS, MY + r * CS); ctx.lineTo(MX + MC * CS, MY + (r + 1) * CS); inkLine(ctx, 14, '#2b2842'); } }
  }
  const cellC = ([c, r]) => [MX + c * CS + CS / 2, MY + r * CS + CS / 2];
  function p6(ctx, t, t0) {
    puzzleFrame(ctx, t, t0, 5, '#f4f8ff', 'Which way out? 🏁', '#ff5fa2', () => {
      const k = t - t0, ans = k >= CD;
      drawMaze(ctx);
      const ex = MX + MC * CS + 50;
      EXITS.forEach((r, i) => num(ctx, i + 1, ex, MY + r * CS + CS / 2, ans ? i === 0 : undefined));
      let pos = [MX - 40, MY + 2 * CS + CS / 2];
      if (ans) { const u = prog(t, t0 + CD, t0 + CD + 4), f = u * (SOL.length - 1), i = Math.min(SOL.length - 2, Math.floor(f)), a = cellC(SOL[i]), b = cellC(SOL[i + 1]); pos = u >= 1 ? [ex, MY + CS / 2] : [lerp(a[0], b[0], f - i), lerp(a[1], b[1], f - i)];
        ctx.beginPath(); ctx.moveTo(MX - 40, cellC(SOL[0])[1]); const n = Math.floor(f); for (let j = 0; j <= Math.min(n, SOL.length - 1); j++) { const c = cellC(SOL[j]); ctx.lineTo(c[0], c[1]); } ctx.lineTo(pos[0], pos[1]); inkLine(ctx, 10, '#2bd47d'); }
      ell(ctx, pos[0], pos[1], 30, 30); inkFill(ctx, '#ffd23f', 6); for (const s of [-1, 1]) { ell(ctx, pos[0] + s * 9, pos[1] - 4, 4, 6); ctx.fillStyle = INK; ctx.fill(); }
      emo(ctx, '🏆', ex, MY - 40, 60);
    });
  }

  function home(ctx, t) {
    // Pip bursts out of the cardboard house; confetti, Bo gives him a trophy; then Pip builds room 7 for Bo,
    // Bo walks in, the door slams and locks, and Bo's face appears in the little window.
    bgRoom(ctx, { wall: '#ffe28a', wall2: '#ffd86b', floor: '#c98a5b', floorY: 790, window: 300 });
    const party = t < 166;
    rr(ctx, 900, 300, 760, 490, 10); inkFill(ctx, '#d4a373', 8);
    rr(ctx, 1000, 220, 560, 110, 20); inkFill(ctx, party ? '#2bd47d' : '#ff3d5a', 8); txt(ctx, party ? 'ESCAPED!' : 'ROOM 7', 1280, 280, 64, { stroke: 0, col: '#ffffff' });
    const shut = t >= 170.6;
    door(ctx, 1180, 790, 220, 400, '#ffd23f', shut ? 0 : 1, { inside: (c, x, y, w, h) => { c.fillStyle = '#1b1530'; c.fillRect(x - w / 2, y - h, w, h); } });
    if (shut) { padlock(ctx, 1200, 620, .8, 0); rr(ctx, 1100, 430, 160, 100, 10); inkFill(ctx, '#bde0fe', 6); ctx.save(); ctx.beginPath(); ctx.rect(1100, 430, 160, 100); ctx.clip(); drawChar(ctx, 'bo', { x: 1180, y: 700, s: .5, expr: 'nervous', look: [0, 0], noShadow: true, sweat: 1 }); ctx.restore(); }
    if (party) for (let i = 0; i < 40; i++) { const x = (hash(i) * W + t * 40) % W, y = (hash(i + 7) * 900 + t * 120) % 900; rr(ctx, x, y, 14, 8, 2); ctx.fillStyle = ['#ff3d5a', '#ffd23f', '#3a86ff', '#2bd47d'][i % 4]; ctx.fill(); }
    const out = E.back(prog(t, HOME, HOME + .8));
    const px = party ? lerp(1180, 700, out) : 560;
    drawChar(ctx, 'pip', { x: px, y: GY, s: .95, expr: t >= 175 ? 'laugh' : party ? 'joy' : t >= 166 ? 'smug' : 'happy', look: [1, -.2], mouth: talk('pip'), hl: party ? [-200, -330] : [-150, -160], hr: party ? [200, -330] : [150, -160],
      held: party && t >= 159.2 ? (c, a, b) => emo(c, '🏆', b[0], b[1] - 50, 110) : null });
    if (!shut) { const bx = t < 169.6 ? 1620 : lerp(1620, 1180, prog(t, 169.6, 170.5)); drawChar(ctx, 'bo', { x: bx, y: GY, s: .9 * (t >= 170 ? 1 - .3 * prog(t, 170, 170.5) : 1), expr: t < 166 ? 'joy' : 'happy', look: [-1, -.1], mouth: talk('bo'), step: t >= 169.6 ? t * 5 : 0, hl: [-150, -160], hr: [150, -160] }); }
    drawChar(ctx, 'mochi', { x: 230, y: GY, s: .6, expr: t >= 177 ? 'smug' : 'happy', look: [1, 0] });
    if (t >= 158.6 && t < 164) label(ctx, 'ESCAPED! 🎉', 960, 120, '#2bd47d', 158.6, 60);
    if (t >= 166.2 && t < 170) label(ctx, 'Your turn, Bo! 😏', 960, 120, '#ff5fa2', 166.2, 56);
    if (t >= 171 && t < 184) label(ctx, 'Room 7… 🔐', 960, 120, '#9b5de5', 171, 56);
    drawBubbles(ctx);
  }

  function endCard(ctx, t) {
    bgStripes(ctx, '#3a86ff', '#2f76ea', t);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', END + .2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', END + 1.0, 360, 80);
    drawBubbles(ctx);
  }

  const PZ = [p1, p2, p3, p4, p5, p6];
  window.EPISODE = { id: 'lf18', size: 'landscape', title: 'Can Pip Escape 6 Rooms? 🗝️', duration: DUR, thumbT: 9.6, lines, sfx, music,
    thumb: { bg: ['#00b4d8', '#ffd23f'], cx: 700, cy: 600, text: 'Escape!', textPos: 'tl',
      draw(ctx) {
        // a row of six locked doors on the right, Pip big and front-facing on the left
        for (let i = 0; i < 6; i++) { const x = 1860 - i * 140, s = 1 - i * .08; door(ctx, x, 800 - i * 20, 190 * s, 400 * s, DCOL[i % 5], 0, {}); padlock(ctx, x + 10, 640 - i * 16, .6 * s, 0); txt(ctx, String(6 - i), x, 800 - i * 20 - 360 * s, 50 * s, { stroke: 8, col: '#ffffff' }); }
        drawChar(ctx, 'pip', { x: 700, y: 1180, s: 2.3, expr: 'shock', look: [0, 0], hl: [-170, -330], hr: [170, -330] });
        txt(ctx, '6 Rooms', 1400, 330, 110, { stroke: 14, col: '#ffffff', rot: -.05 });
      } },
    draw(ctx, t) {
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake: (t >= 3.0 && t < 3.3) || (t >= 170.6 && t < 170.9) ? 12 : 0 }, () => {
        if (t < P[0]) coldOpen(ctx, t);
        else if (t < HOME) { let i = 0; while (i + 1 < P.length && t >= P[i + 1]) i++; PZ[i](ctx, t, P[i]); }
        else if (t < END) home(ctx, t);
        else endCard(ctx, t);
      });
      for (const tc of [4.8, ...P, HOME, END]) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
