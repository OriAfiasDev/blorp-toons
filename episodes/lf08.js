// LF08 — Can Pip Escape the Snow Maze? 🧩 (Pip's Puzzle, format L2, 16:9, ~3:12)
// Cold open: Mochi steals the snowman's carrot and runs into a giant snow maze. Pip chases her through six puzzles that
// kids solve along with him, each with a 5-second countdown: which igloo hides Mochi, which shadow is Mochi's, which key
// opens the gate, which tangled path leads to Mochi, what changed on the snowman, and the big maze with three exits.
// Every answer shows Mochi again, who runs one puzzle further. At the end Pip gets out, carries Mochi home, and big
// brother Bo is waiting with hot cocoa... which Mochi drinks first.
// Value beat (BIBLE rule 7): look carefully, think before you run.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 150, tx, ty });
  const GY = 1000, DUR = 192;
  const P = [22, 44, 66, 88, 110, 132], HOME = 158, END = 186;
  const SHOW = 6, CD = 11; // countdown runs from k=6 to k=11, answer at k=11
  const BX0 = 380, BY0 = 150, BW = 1160, BH = 700; // puzzle board
  const NUMC = ['#ff3d5a', '#3a86ff', '#2bd47d'];

  const lines = [
    L('pip', 0.4, .6, 'joy'), L('mochi', 2.6, .5, 'evil'), L('pip', 3.4, .6, 'shock', B('🥕❗', 900, 300, 760, 470)),
    L('pip', 9.2, .6, 'question'), L('pip', 13.4, .5, 'shock'), L('mochi', 14.0, .5, 'meow'), L('pip', 17.4, .7, 'cry'),
    ...P.flatMap((t0, i) => [L('pip', t0 + 1.2, .6, 'question'), L('pip', t0 + CD + .4, .7, i % 2 ? 'laugh' : 'joy'), L('mochi', t0 + CD + 1.4, .5, i === 5 ? 'purr' : 'meow')]),
    L('pip', 161.0, .7, 'happy'), L('bo', 163.0, .7, 'happy', B('☕', 1500, 360, 1420, 500, 160)), L('pip', 170.6, .5, 'shock'), L('mochi', 171.0, .6, 'purr'), L('pip', 172.6, 1.0, 'laugh'), L('bo', 173.0, 1.0, 'laugh'),
    L('pip', 187.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 187.6, .6, 'happy'), L('mochi', 188.2, .6, 'meow'),
  ];
  const sfx = [
    { t: 0.2, name: 'pop' }, { t: 1.2, name: 'sparkle' }, { t: 2.4, name: 'zip', p: 1.4 }, { t: 3.0, name: 'boing', p: 1.2 }, { t: 3.4, name: 'zoom' },
    { t: 5.2, name: 'whoosh' }, ...[5.6, 6.0, 6.4, 6.8].map(t => ({ t, name: 'tiptoe' })), { t: 8.4, name: 'whoosh', p: .7 }, { t: 11.0, name: 'tiptoe' }, { t: 13.2, name: 'boing', p: 1.5 }, { t: 14.0, name: 'zip', p: 1.6 }, { t: 16.8, name: 'slam' }, { t: 17.0, name: 'thud', p: .8 }, { t: 18.0, name: 'trombone', p: 1.2 },
    ...P.flatMap((t0, i) => [
      { t: t0 - .2, name: 'whoosh' }, { t: t0 + .3, name: 'pop' }, { t: t0 + SHOW - .4, name: 'drumroll', dur: .3 },
      ...[0, 1, 2, 3, 4].map(j => ({ t: t0 + SHOW + j, name: 'tick', p: 1 + j * .06 })),
      { t: t0 + CD, name: 'ding' }, { t: t0 + CD + .1, name: 'sparkle' }, { t: t0 + CD + 1.2, name: i % 2 ? 'boing' : 'magic' }, { t: t0 + CD + 2.4, name: 'zip', p: 1.5 },
      ...[0, 1, 2, 3].map(j => ({ t: t0 + 17.4 + j * .5, name: 'tiptoe', p: 1.1 })),
    ]),
    { t: HOME - .2, name: 'whoosh' }, { t: 159.0, name: 'zoom', p: .6 }, { t: 160.4, name: 'thud' }, { t: 163.0, name: 'steam' }, { t: 166.0, name: 'tiptoe' }, { t: 169.4, name: 'gulp' }, { t: 169.9, name: 'gulp', p: 1.2 }, { t: 170.4, name: 'bloop_up' }, { t: 172.6, name: 'rimshot' },
    { t: END - .2, name: 'whoosh' }, { t: END + .4, name: 'sparkle' }, { t: END + 4.6, name: 'rimshot' },
  ];
  const music = { style: 'quirky', bpm: 116, seed: 808, sections: [
    { t0: 0, t1: P[0], style: 'bouncy', gain: .85 },
    ...P.flatMap((t0, i) => [{ t0, t1: t0 + SHOW, gain: .6 }, { t0: t0 + SHOW, t1: t0 + CD, style: 'sneaky', gain: .35 }, { t0: t0 + CD, t1: (P[i + 1] || HOME), style: 'bouncy', gain: .85 }]),
    { t0: HOME, t1: DUR, style: 'bouncy', gain: .9 }] };

  // ---------- helpers ----------
  function snowBg(ctx, t, walls = true) {
    ctx.fillStyle = '#bfe6ff'; ctx.fillRect(0, 0, W, 780);
    ctx.fillStyle = '#f4f8ff'; ctx.fillRect(0, 780, W, H - 780);
    if (walls) for (let i = 0; i < 6; i++) { const x = -60 + i * 380; rr(ctx, x, 440, 300, 360, 40); inkFill(ctx, '#ffffff', 8); rr(ctx, x + 20, 470, 260, 30, 12); ctx.fillStyle = '#d6ecff'; ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(0, 790); ctx.lineTo(W, 790); inkLine(ctx, 6, 'rgba(27,21,48,.2)');
    snowfall(ctx, t, 0, 0, W, H, 30, 8);
  }
  function board(ctx, t, t0, col = '#eaf6ff') { const p = E.back(prog(t, t0, t0 + .4)); ctx.save(); ctx.translate(BX0 + BW / 2, BY0 + BH / 2); ctx.scale(p, p); ctx.translate(-(BX0 + BW / 2), -(BY0 + BH / 2)); rr(ctx, BX0 + 14, BY0 + 18, BW, BH, 40); ctx.fillStyle = INK; ctx.fill(); rr(ctx, BX0, BY0, BW, BH, 40); inkFill(ctx, col, 12); return p; }
  function boardEnd(ctx) { ctx.restore(); }
  function num(ctx, n, x, y, hi) { ell(ctx, x, y, 44, 44); inkFill(ctx, hi === undefined ? NUMC[n - 1] : (hi ? '#2bd47d' : '#b8c2cc'), 8); txt(ctx, String(n), x, y + 4, 56, { stroke: 8 }); }
  function countdown(ctx, t, t0) {
    const k = t - t0; if (k < SHOW || k >= CD) return;
    const n = 5 - Math.floor(k - SHOW), f = (k - SHOW) % 1, p = 1 + .25 * (1 - Math.min(1, f * 4));
    ctx.save(); ctx.translate(1730, 270); ctx.scale(p, p);
    ell(ctx, 0, 0, 110, 110); inkFill(ctx, n <= 2 ? '#ff3d5a' : '#ffe14d', 12);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 96, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - f)); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill();
    txt(ctx, String(n), 0, 8, 130, { stroke: 14 }); ctx.restore();
  }
  function check(ctx, x, y, t, t0) { const p = E.back(prog(t, t0, t0 + .35)); if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ell(ctx, 0, 0, 160, 160); ctx.lineWidth = 16; ctx.strokeStyle = '#2bd47d'; ctx.stroke(); ctx.restore(); }
  function pipThink(ctx, t, t0, o = {}) {
    const k = t - t0, ans = k >= CD;
    drawChar(ctx, 'pip', { x: 190, y: GY, s: .75, expr: ans ? (k < CD + 3 ? 'joy' : 'happy') : (k >= SHOW ? 'focus' : 'nervous'), look: [1, -.4], mouth: talk('pip'),
      hl: ans ? [-180, -320] : [-140, -120], hr: ans ? [180, -320] : (k >= SHOW ? [70, -170] : [140, -120]), sweat: k >= SHOW + 3 && !ans ? 1 : 0, ...o });
  }
  function walkOut(ctx, t, t0) { // Pip runs after Mochi to the next puzzle
    const k = t - t0; if (k < 17) return false;
    const x = lerp(-200, 2100, prog(t, t0 + 17.2, t0 + 21.6));
    drawChar(ctx, 'mochi', { x: x + 380, y: GY, s: .6, expr: 'smug', look: [1, 0], step: t * 5 });
    drawChar(ctx, 'pip', { x, y: GY, s: .8, expr: 'focus', look: [1, 0], mouth: talk('pip'), step: t * 5, hl: [-160, -200], hr: [160, -200] });
    speedLines(ctx, x - 260, GY - 120, -1, t);
    return true;
  }
  function igloo(ctx, x, y, r) { ctx.beginPath(); ctx.moveTo(x - r, y); ctx.arc(x, y, r, Math.PI, 0); ctx.closePath(); inkFill(ctx, '#ffffff', 9); for (let i = 1; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x - Math.sqrt(r * r - (r * i / 3) ** 2), y - r * i / 3); ctx.lineTo(x + Math.sqrt(r * r - (r * i / 3) ** 2), y - r * i / 3); inkLine(ctx, 5, 'rgba(27,21,48,.25)'); } ctx.beginPath(); ctx.moveTo(x - 42, y); ctx.arc(x, y - 20, 42, Math.PI, 0); ctx.lineTo(x + 42, y); ctx.closePath(); inkFill(ctx, '#2b2842', 6); }
  function paw(ctx, x, y, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ell(ctx, 0, 0, 14, 11); ctx.fillStyle = '#7a8aa0'; ctx.fill(); for (let i = -1; i <= 1; i++) { ell(ctx, i * 10, -15, 5, 6); ctx.fill(); } ctx.restore(); }
  function starPath(ctx, x, y, R, r, n = 5) { ctx.beginPath(); for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, rr2 = i % 2 ? r : R; ctx.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } ctx.closePath(); }
  function key(ctx, x, y, shape, col) {
    rr(ctx, x - 12, y, 24, 170, 8); inkFill(ctx, col, 6); rr(ctx, x + 6, y + 120, 36, 18, 4); inkFill(ctx, col, 5); rr(ctx, x + 6, y + 150, 26, 18, 4); inkFill(ctx, col, 5);
    if (shape === 'circle') { ell(ctx, x, y - 30, 56, 56); inkFill(ctx, col, 8); }
    else if (shape === 'star') { starPath(ctx, x, y - 34, 70, 32); inkFill(ctx, col, 8); }
    else { ctx.beginPath(); ctx.moveTo(x, y - 100); ctx.lineTo(x + 62, y + 6); ctx.lineTo(x - 62, y + 6); ctx.closePath(); inkFill(ctx, col, 8); }
  }
  function snowman(ctx, x, y, s, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ell(ctx, 0, 0, 120, 110); inkFill(ctx, '#fff', 8); ell(ctx, 0, -170, 90, 82); inkFill(ctx, '#fff', 8); ell(ctx, 0, -300, 66, 62); inkFill(ctx, '#fff', 8);
    for (const by of [-200, -150]) { ell(ctx, 0, by, 9, 9); ctx.fillStyle = INK; ctx.fill(); }
    if (o.button3 !== false) { ell(ctx, 0, -110, 9, 9); ctx.fillStyle = INK; ctx.fill(); }
    for (const ex of [-22, 22]) { ell(ctx, ex, -315, 8, 10); ctx.fillStyle = INK; ctx.fill(); }
    if (o.nose !== false) { ctx.beginPath(); ctx.moveTo(-4, -298); ctx.lineTo(60, -290); ctx.lineTo(-4, -282); ctx.closePath(); inkFill(ctx, '#ff9f1c', 5); }
    rr(ctx, -80, -250, 160, 26, 10); inkFill(ctx, o.scarf || '#ff3d5a', 6);
    rr(ctx, -70, -370, 140, 22, 6); inkFill(ctx, '#2b2842', 6); rr(ctx, -44, -450, 88, 84, 8); inkFill(ctx, '#2b2842', 6);
    ctx.beginPath(); ctx.moveTo(-90, -170); ctx.lineTo(-170, -230); ctx.moveTo(90, -170); ctx.lineTo(170, -230); inkLine(ctx, 10, '#8a5a3b');
    ctx.restore();
  }
  // big maze (puzzle 6): 9 x 5 cells; passages listed as joined cell pairs
  const MC = 9, MR = 5, CS = 104, MX = BX0 + (BW - MC * CS) / 2, MY = BY0 + (BH - MR * CS) / 2 + 10;
  const SOL = [[0, 2], [1, 2], [1, 1], [2, 1], [3, 1], [3, 0], [4, 0], [5, 0], [5, 1], [6, 1], [7, 1], [7, 0], [8, 0]];
  const LINKS = [];
  for (let i = 0; i + 1 < SOL.length; i++) LINKS.push([SOL[i], SOL[i + 1]]);
  [[[1, 2], [1, 3]], [[1, 3], [2, 3]], [[2, 3], [2, 4]], [[2, 4], [3, 4]], [[3, 4], [3, 3]], [[2, 3], [2, 2]], [[3, 1], [3, 2]], [[3, 2], [4, 2]], [[4, 2], [4, 3]], [[4, 3], [5, 3]], [[4, 2], [5, 2]],
   [[6, 1], [6, 2]], [[6, 2], [7, 2]], [[6, 1], [6, 0]], [[0, 2], [0, 3]], [[0, 3], [0, 4]], [[0, 4], [1, 4]], [[2, 1], [2, 0]], [[2, 0], [1, 0]], [[1, 0], [0, 0]], [[0, 0], [0, 1]], [[4, 0], [4, 1]], [[8, 0], [8, 1]],
   [[8, 2], [8, 3]], [[8, 3], [8, 4]], [[8, 4], [7, 4]], [[7, 4], [7, 3]], [[7, 3], [6, 3]], [[6, 3], [6, 4]], [[6, 4], [5, 4]], [[5, 4], [4, 4]]].forEach(l => LINKS.push(l));
  const linked = (a, b) => LINKS.some(([p, q]) => (p[0] === a[0] && p[1] === a[1] && q[0] === b[0] && q[1] === b[1]) || (q[0] === a[0] && q[1] === a[1] && p[0] === b[0] && p[1] === b[1]));
  const EXITS = [0, 2, 4]; // exit rows on the right edge; exit 1 (row 0) is the way out
  function drawMaze(ctx) {
    rr(ctx, MX - 10, MY - 10, MC * CS + 20, MR * CS + 20, 16); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.lineCap = 'round';
    for (let c = 0; c < MC; c++) for (let r = 0; r < MR; r++) {
      const x = MX + c * CS, y = MY + r * CS;
      if (c < MC - 1 && !linked([c, r], [c + 1, r])) { ctx.beginPath(); ctx.moveTo(x + CS, y); ctx.lineTo(x + CS, y + CS); inkLine(ctx, 12, '#3a86ff'); }
      if (r < MR - 1 && !linked([c, r], [c, r + 1])) { ctx.beginPath(); ctx.moveTo(x, y + CS); ctx.lineTo(x + CS, y + CS); inkLine(ctx, 12, '#3a86ff'); }
    }
    ctx.beginPath(); ctx.moveTo(MX, MY); ctx.lineTo(MX + MC * CS, MY); ctx.moveTo(MX, MY + MR * CS); ctx.lineTo(MX + MC * CS, MY + MR * CS); inkLine(ctx, 14, '#2b2842');
    // left border with the entrance at row 2, right border with exits at rows 0, 2, 4
    for (let r = 0; r < MR; r++) { if (r !== 2) { ctx.beginPath(); ctx.moveTo(MX, MY + r * CS); ctx.lineTo(MX, MY + (r + 1) * CS); inkLine(ctx, 14, '#2b2842'); } if (!EXITS.includes(r)) { ctx.beginPath(); ctx.moveTo(MX + MC * CS, MY + r * CS); ctx.lineTo(MX + MC * CS, MY + (r + 1) * CS); inkLine(ctx, 14, '#2b2842'); } }
  }
  const cellC = ([c, r]) => [MX + c * CS + CS / 2, MY + r * CS + CS / 2];

  // ---------- scenes ----------
  function coldOpen(ctx, t) {
    // the snowman and the maze entrance; the carrot gag; the chase in
    const inside = t >= 8.6;
    if (!inside) {
      snowBg(ctx, t, false);
      rr(ctx, 1240, 320, 680, 480, 30); inkFill(ctx, '#ffffff', 10); rr(ctx, 1470, 520, 220, 280, [110, 110, 0, 0]); inkFill(ctx, '#bcd9f2', 8);
      rr(ctx, 1420, 230, 320, 100, 18); inkFill(ctx, '#3a86ff', 8); txt(ctx, 'MAZE 🧩', 1580, 284, 56, { stroke: 8 });
      snowman(ctx, 520, 980, 1.0, { nose: t < 2.6 });
      const mx = t < 2.4 ? 760 : t < 3.2 ? lerp(760, 560, prog(t, 2.4, 3.0)) : lerp(560, 1580, prog(t, 3.4, 5.4));
      const my = t >= 2.4 && t < 3.2 ? GY - Math.sin(prog(t, 2.4, 3.0) * Math.PI) * 300 : GY;
      if (t < 6.2) drawChar(ctx, 'mochi', { x: mx, y: my, s: .7, expr: t < 2.4 ? 'evil' : 'smug', look: t < 3.2 ? [-1, -.3] : [1, 0], step: t >= 3.4 ? t * 6 : 0, held: t >= 2.8 ? (c, a, b) => { c.save(); c.translate(b[0], b[1] - 20); c.beginPath(); c.moveTo(-10, -12); c.lineTo(70, 0); c.lineTo(-10, 12); c.closePath(); inkFill(c, '#ff9f1c', 5); c.restore(); } : null });
      const px = t < 5.2 ? 280 : lerp(280, 1580, prog(t, 5.2, 8.0));
      drawChar(ctx, 'pip', { x: px, y: GY, s: .9, expr: t < 2.6 ? 'joy' : t < 5.2 ? 'shock' : 'focus', look: t < 2.6 ? [1, -.2] : [1, 0], mouth: talk('pip'), step: t >= 5.2 ? t * 6 : 0,
        hl: t < 2.6 ? [-180, -300] : [-160, -200], hr: t < 2.6 ? [180, -300] : [160, -200] });
      if (t >= 5.2) speedLines(ctx, px - 260, GY - 120, -1, t);
      if (t >= 3.4 && t < 3.9) mark(ctx, '!', 300, 620, 110, 3.4, '#ffe14d', .2);
    } else {
      snowBg(ctx, t, true);
      // inside: Pip looks left and right, Mochi peeks out and darts off, Pip runs into a wall
      const look = t < 12 ? (Math.floor(t * 1.5) % 2 ? 1 : -1) : 1;
      const run = t >= 14.6 && t < 16.8, fell = t >= 16.8;
      const px = run ? lerp(900, 1500, prog(t, 14.6, 16.8)) : fell ? 1500 : 900;
      if (t >= 12.8 && t < 14.8) drawChar(ctx, 'mochi', { x: t < 14.0 ? 1620 : lerp(1620, 2100, prog(t, 14.0, 14.8)), y: GY, s: .65, expr: 'smug', look: [-1, 0], step: t >= 14 ? t * 6 : 0, held: (c, a, b) => { c.save(); c.translate(b[0], b[1] - 20); c.beginPath(); c.moveTo(-10, -12); c.lineTo(70, 0); c.lineTo(-10, 12); c.closePath(); inkFill(c, '#ff9f1c', 5); c.restore(); } });
      drawChar(ctx, 'pip', { x: px, y: GY, s: .9, expr: fell ? 'cry' : run ? 'focus' : t >= 13.2 ? 'shock' : 'nervous', look: [look, 0], mouth: talk('pip'), step: run ? t * 6 : 0, tilt: fell ? -.25 : 0,
        hl: fell ? [-200, -60] : [-160, -200], hr: fell ? [200, -60] : [160, -200], sweat: !run && !fell ? 1 : 0 });
      if (run) speedLines(ctx, px - 260, GY - 120, -1, t);
      if (fell) { for (let i = 0; i < 3; i++) emo(ctx, '⭐', 1500 + Math.cos(t * 5 + i * 2) * 140, 640 + Math.sin(t * 5 + i * 2) * 30, 50); for (let i = 0; i < 8; i++) { ell(ctx, 1500 + (hash(i) - .5) * 300, 720 + hash(i + 4) * 100, 30, 22); ctx.fillStyle = '#fff'; ctx.fill(); } }
      if (t < 12) emo(ctx, '❓', 900 + look * 160, 560, 70);
    }
    if (t >= .6 && t < 4.2) label(ctx, 'Can Pip Escape the Snow Maze? 🧩', 960, 90, '#3a86ff', .6, 54);
    drawBubbles(ctx);
  }

  function p1(ctx, t, t0) { // which igloo? paw prints lead to igloo 3
    snowBg(ctx, t); if (walkOut(ctx, t, t0)) return drawBubbles(ctx);
    const k = t - t0, ans = k >= CD;
    board(ctx, t, t0, '#eaf6ff');
    const xs = [620, 960, 1300];
    for (const x of xs) igloo(ctx, x, 640, 150);
    for (let i = 0; i < 24; i++) { const u = i / 23; let x, y, r; if (u < .7) { x = lerp(430, 1180, u / .7); y = 800; r = 0; } else { const v = (u - .7) / .3; x = lerp(1180, 1300, v); y = lerp(800, 650, v); r = -1.2 * v; } paw(ctx, x + (i % 2 ? 0 : 10), y + (i % 2 ? 12 : -12), r + Math.PI / 2); }
    xs.forEach((x, i) => num(ctx, i + 1, x, 430, ans ? i === 2 : undefined));
    if (ans) { const p = E.back(prog(t, t0 + CD, t0 + CD + .5)); drawChar(ctx, 'mochi', { x: 1300, y: 640 - p * 30, s: .6 * p + .01, expr: 'smug', look: [-1, 0], noShadow: true }); check(ctx, 1300, 560, t, t0 + CD); }
    boardEnd(ctx);
    pipThink(ctx, t, t0); countdown(ctx, t, t0);
    label(ctx, 'Which igloo? 🧊', 960, 90, '#3a86ff', t0 + .4, 52);
    drawBubbles(ctx);
  }

  function p2(ctx, t, t0) { // which shadow is Mochi's? Mochi has her right paw up
    snowBg(ctx, t); if (walkOut(ctx, t, t0)) return drawBubbles(ctx);
    const k = t - t0, ans = k >= CD;
    board(ctx, t, t0, '#fff4e0');
    drawChar(ctx, 'mochi', { x: 590, y: 720, s: .85, expr: ans ? 'joy' : 'smug', look: [1, 0], noShadow: true, hl: [-170, -340], hr: [130, -70] });
    const poses = [[[-130, -70], [130, -70]], [[-170, -340], [130, -70]], [[-170, -340], [170, -340]]];
    [860, 1130, 1400].forEach((x, i) => {
      ctx.save(); if ('filter' in ctx) ctx.filter = 'brightness(0)'; ctx.globalAlpha = .85;
      drawChar(ctx, 'mochi', { x, y: 690, s: .6, expr: 'meh', look: [0, 0], noShadow: true, hl: poses[i][0], hr: poses[i][1] });
      ctx.restore();
      num(ctx, i + 1, x, 770, ans ? i === 1 : undefined);
    });
    if (ans) check(ctx, 1130, 560, t, t0 + CD);
    boardEnd(ctx);
    pipThink(ctx, t, t0); countdown(ctx, t, t0);
    label(ctx, "Which shadow is Mochi's? 🐱", 960, 90, '#9b5de5', t0 + .4, 52);
    drawBubbles(ctx);
  }

  function p3(ctx, t, t0) { // which key opens the star lock?
    snowBg(ctx, t); if (walkOut(ctx, t, t0)) return drawBubbles(ctx);
    const k = t - t0, ans = k >= CD;
    board(ctx, t, t0, '#e9fbef');
    const open = ans ? E.out(prog(t, t0 + CD + .6, t0 + CD + 1.6)) : 0;
    // the gate with a star lock
    rr(ctx, 760, 210, 400, 300, 18); inkFill(ctx, '#bcd9f2', 9);
    for (const s of [-1, 1]) { ctx.save(); ctx.translate(960 + s * 200, 360); ctx.scale(1 - open * .85, 1); rr(ctx, s > 0 ? -200 : 0, -140, 200, 280, 10); inkFill(ctx, '#8a5a3b', 8); ctx.restore(); }
    if (open > .5) drawChar(ctx, 'mochi', { x: 960, y: 500, s: .5, expr: 'smug', look: [0, 0], noShadow: true });
    if (open < .3) { rr(ctx, 900, 310, 120, 120, 14); inkFill(ctx, '#ffe14d', 7); starPath(ctx, 960, 368, 36, 16); ctx.fillStyle = INK; ctx.fill(); }
    [['circle', '#ff9f1c'], ['star', '#ffd23f'], ['tri', '#9aa4b1']].forEach(([s, c], i) => { const x = 700 + i * 260; key(ctx, x, 600, s, c); num(ctx, i + 1, x - 90, 800, ans ? i === 1 : undefined); });
    if (ans) check(ctx, 960, 580, t, t0 + CD);
    boardEnd(ctx);
    pipThink(ctx, t, t0); countdown(ctx, t, t0);
    label(ctx, 'Which key? 🔑', 960, 90, '#2bd47d', t0 + .4, 52);
    drawBubbles(ctx);
  }

  function p4(ctx, t, t0) { // tangled paths: which start leads to Mochi?
    snowBg(ctx, t); if (walkOut(ctx, t, t0)) return drawBubbles(ctx);
    const k = t - t0, ans = k >= CD;
    board(ctx, t, t0, '#eaf6ff');
    const S0 = [[560, 280], [560, 500], [560, 720]], E0 = [[1380, 720], [1380, 280], [1380, 500]]; // start i ends at E0[i]; start 3 ends at Mochi (500)
    const C1 = [[900, 820], [800, 100], [820, 380]], C2 = [[1000, 120], [1150, 760], [1100, 900]];
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(S0[i][0], S0[i][1]); ctx.bezierCurveTo(C1[i][0], C1[i][1], C2[i][0], C2[i][1], E0[i][0], E0[i][1]); inkLine(ctx, 16, '#5b6b84'); }
    if (ans) { const u = Math.min(1, prog(t, t0 + CD, t0 + CD + 1.6)); ctx.beginPath(); for (let j = 0; j <= 40 * u; j++) { const s = j / 40, a = 1 - s; const x = a * a * a * S0[2][0] + 3 * a * a * s * C1[2][0] + 3 * a * s * s * C2[2][0] + s * s * s * E0[2][0]; const y = a * a * a * S0[2][1] + 3 * a * a * s * C1[2][1] + 3 * a * s * s * C2[2][1] + s * s * s * E0[2][1]; j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } inkLine(ctx, 18, '#2bd47d'); }
    S0.forEach(([x, y], i) => num(ctx, i + 1, x - 70, y, ans ? i === 2 : undefined));
    snowman(ctx, 1450, 320, .28); emo(ctx, '🧊', 1450, 720, 90);
    drawChar(ctx, 'mochi', { x: 1450, y: 560, s: .42, expr: ans ? 'smug' : 'happy', look: [-1, 0], noShadow: true });
    if (ans) check(ctx, 1450, 500, t, t0 + CD + 1.6);
    boardEnd(ctx);
    pipThink(ctx, t, t0); countdown(ctx, t, t0);
    label(ctx, 'Which path? 〰️', 960, 90, '#ff9f1c', t0 + .4, 52);
    drawBubbles(ctx);
  }

  function p5(ctx, t, t0) { // spot what changed: the right snowman has no carrot nose
    snowBg(ctx, t); if (walkOut(ctx, t, t0)) return drawBubbles(ctx);
    const k = t - t0, ans = k >= CD;
    board(ctx, t, t0, '#fff4e0');
    ctx.beginPath(); ctx.moveTo(960, 190); ctx.lineTo(960, 820); inkLine(ctx, 8, 'rgba(27,21,48,.3)');
    snowman(ctx, 680, 800, .95, {}); snowman(ctx, 1240, 800, .95, { nose: false });
    if (ans) { check(ctx, 1260, 520, t, t0 + CD); drawChar(ctx, 'mochi', { x: 1440, y: 800, s: .55, expr: 'smug', look: [-1, 0], noShadow: true, held: (c, a, b) => { c.save(); c.translate(b[0], b[1] - 20); c.beginPath(); c.moveTo(-10, -12); c.lineTo(70, 0); c.lineTo(-10, 12); c.closePath(); inkFill(c, '#ff9f1c', 5); c.restore(); } }); }
    boardEnd(ctx);
    pipThink(ctx, t, t0); countdown(ctx, t, t0);
    label(ctx, 'What changed? 👀', 960, 90, '#ff5fa2', t0 + .4, 52);
    drawBubbles(ctx);
  }

  function p6(ctx, t, t0) { // the big maze: which exit leads out?
    snowBg(ctx, t);
    const k = t - t0, ans = k >= CD;
    if (k >= 20.4) { // out of the maze: Pip hugs Mochi
      const p = prog(t, t0 + 20.4, t0 + 21.4);
      drawChar(ctx, 'pip', { x: 820, y: GY, s: .95, expr: 'joy', look: [1, -.2], mouth: talk('pip'), hl: [-180, -300], hr: [190, -120] });
      drawChar(ctx, 'mochi', { x: 1090, y: GY, s: .6, expr: 'happy', look: [-1, 0], noShadow: true });
      for (let i = 0; i < 3; i++) { const q = ((t * .8 + i / 3) % 1); emo(ctx, '💛', 930 + (i - 1) * 60, 600 - q * 160, 50, 0, (1 - q) * p); }
      label(ctx, 'OUT! 🎉', 960, 90, '#2bd47d', t0 + 20.5, 60);
      return drawBubbles(ctx);
    }
    board(ctx, t, t0, '#f4f8ff');
    drawMaze(ctx);
    // start (Pip) at the left entrance, numbered exits on the right; Mochi waits past exit 1
    const ex = MX + MC * CS + 50;
    EXITS.forEach((r, i) => num(ctx, i + 1, ex, MY + r * CS + CS / 2, ans ? i === 0 : undefined));
    let pos = [MX - 40, MY + 2 * CS + CS / 2];
    if (ans) { const u = prog(t, t0 + CD, t0 + CD + 4), f = u * (SOL.length - 1), i = Math.min(SOL.length - 2, Math.floor(f)), a = cellC(SOL[i]), b = cellC(SOL[i + 1]); pos = u >= 1 ? [ex, MY + CS / 2] : [lerp(a[0], b[0], f - i), lerp(a[1], b[1], f - i)];
      ctx.beginPath(); ctx.moveTo(MX - 40, cellC(SOL[0])[1]); const n = Math.floor(f); for (let j = 0; j <= Math.min(n, SOL.length - 1); j++) { const c = cellC(SOL[j]); ctx.lineTo(c[0], c[1]); } ctx.lineTo(pos[0], pos[1]); inkLine(ctx, 10, '#2bd47d'); }
    ell(ctx, pos[0], pos[1], 30, 30); inkFill(ctx, '#ffd23f', 6); for (const s of [-1, 1]) { ell(ctx, pos[0] + s * 9, pos[1] - 4, 4, 6); ctx.fillStyle = INK; ctx.fill(); }
    emo(ctx, '🐱', ex, MY - 40, 60);
    boardEnd(ctx);
    pipThink(ctx, t, t0); countdown(ctx, t, t0);
    if (k < 20.4) label(ctx, 'Which exit? 🚪', 960, 90, '#3a86ff', t0 + .4, 52);
    drawBubbles(ctx);
  }

  function home(ctx, t) {
    // living room, Bo with two mugs; Mochi drinks Pip's cocoa first
    ctx.fillStyle = '#ffd1a1'; ctx.fillRect(0, 0, W, 760); ctx.fillStyle = '#f2c48d'; for (let x = -40; x < W; x += 200) ctx.fillRect(x, 0, 90, 760);
    rr(ctx, 1380, 300, 380, 340, 18); inkFill(ctx, '#bfe6ff', 10); snowfall(ctx, t, 1380, 300, 380, 340, 16, 4);
    ctx.fillStyle = '#c98a5b'; ctx.fillRect(0, 760, W, H - 760); rr(ctx, -10, 740, W + 20, 30, 0); inkFill(ctx, '#f4efe2', 8);
    rr(ctx, 620, 640, 680, 40, 12); inkFill(ctx, '#e39b5c', 8); for (const s of [-1, 1]) { rr(ctx, 960 + s * 290 - 12, 680, 24, 220, 6); inkFill(ctx, '#c97f45', 6); }
    const inDoor = prog(t, HOME, HOME + 2.4);
    drawChar(ctx, 'pip', { x: lerp(-200, 560, E.out(inDoor)), y: 900, s: .95, expr: t >= 172.4 ? 'laugh' : t >= 170.4 ? 'shock' : 'happy', look: [1, -.2], mouth: talk('pip'), step: inDoor < 1 ? t * 4 : 0, hl: t >= 172.4 ? [-200, -330] : [-150, -150], hr: t >= 172.4 ? [200, -330] : [150, -150] });
    drawChar(ctx, 'bo', { x: 1360, y: 900, s: .9, expr: t >= 172.8 ? 'laugh' : 'happy', look: [-1, -.2], mouth: talk('bo'), hl: [-150, -150], hr: [150, -150] });
    // two mugs on the table; Mochi hops up and drinks from Pip's
    emo(ctx, '☕', 860, 610, 80); emo(ctx, '☕', 1080, 610, 80);
    const mx = t < 166 ? lerp(-100, 760, prog(t, HOME + .6, HOME + 3)) : t < 168.4 ? lerp(760, 900, prog(t, 166, 168.4)) : 900, my = t < 166 ? 900 : t < 168.4 ? lerp(900, 640, prog(t, 166, 168.4)) - Math.sin(prog(t, 166, 168.4) * Math.PI) * 120 : 640;
    drawChar(ctx, 'mochi', { x: mx, y: my, s: .55, expr: t >= 170.4 ? 'smug' : t >= 169 ? 'joy' : 'happy', look: [1, .4], noShadow: true });
    if (t >= 170.4) { ell(ctx, mx + 4, my - 108, 30, 10); ctx.fillStyle = '#fff'; ctx.fill(); }
    if (t >= 174 && t < 184) label(ctx, 'Home! ☕', 960, 90, '#ff9f1c', 174, 56);
    drawBubbles(ctx);
  }

  function endCard(ctx, t) {
    bgStripes(ctx, '#3a86ff', '#2f76ee', t); snowfall(ctx, t, 0, 0, W, H, 30, 3);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', END + .2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', END + 1.0, 360, 80);
    drawBubbles(ctx);
  }

  const PZ = [p1, p2, p3, p4, p5, p6];
  window.EPISODE = { id: 'lf08', size: 'landscape', title: 'Can Pip Escape the Snow Maze? 🧩', duration: DUR, thumbT: 135.2, lines, sfx, music,
    thumb: { t: 135.2, zoom: { z: 1.25, x: 880, y: 560 }, text: 'Which way?', textPos: 'tl' },
    draw(ctx, t) {
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake: (t >= 16.8 && t < 17.1) ? 12 : 0 }, () => {
        if (t < P[0]) coldOpen(ctx, t);
        else if (t < HOME) { let i = 0; while (i + 1 < P.length && t >= P[i + 1]) i++; PZ[i](ctx, t, P[i]); }
        else if (t < END) home(ctx, t);
        else endCard(ctx, t);
      });
      for (const tc of [...P, HOME, END]) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
