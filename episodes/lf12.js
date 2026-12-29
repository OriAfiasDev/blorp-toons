// LF12 — Can Pip Get the Party Ready by Midnight? 🧩 (Pip's Puzzle, format L2, 16:9, ~3:12)
// Cold open: New Year's Eve, an hour to midnight. Mochi jumps into the party box and runs off with it on four paws.
// Pip chases her through the house and six puzzles that kids solve along with him, each with a 5-second countdown:
// which gift box hides the party hats (a shell game), which string leads to the balloon, which shadow is Bo's, which
// clock says midnight, what changed on the cake, and the big maze to the party room. Every answer gets one party thing
// back. At midnight the whole family counts down together, and Mochi wears the biggest party hat.
// Value beat (BIBLE rule 7): watch carefully, and keep going until the job is done.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 150, tx, ty });
  const GY = 1000, DUR = 192;
  const P = [22, 44, 66, 88, 110, 132], HOME = 158, END = 186;
  const SHOW = 6, CD = 11; // countdown runs from k=6 to k=11, answer at k=11
  const BX0 = 380, BY0 = 150, BW = 1160, BH = 700; // puzzle board
  const NUMC = ['#ff3d5a', '#3a86ff', '#2bd47d'];

  const lines = [
    L('pip', 0.4, .6, 'joy', B('🥳🎉', 560, 420, 400, 560)), L('mochi', 2.6, .5, 'evil'), L('pip', 3.6, .6, 'shock'),
    L('pip', 9.2, .6, 'question'), L('pip', 13.4, .5, 'shock'), L('mochi', 14.0, .5, 'meow'), L('pip', 17.4, .7, 'cry'),
    ...P.flatMap((t0, i) => [L('pip', t0 + 1.2, .6, 'question'), L('pip', t0 + CD + .4, .7, i % 2 ? 'laugh' : 'joy'), L('mochi', t0 + CD + 1.4, .5, i === 5 ? 'purr' : 'meow')]),
    L('bo', 160.6, .6, 'happy'), L('pip', 163.6, .7, 'joy'), L('pip', 167.0, .5, 'scream'), L('bo', 167.2, .5, 'scream'), L('pip', 172.0, 1.0, 'laugh'), L('bo', 172.4, 1.0, 'laugh'), L('mochi', 176.0, .6, 'purr'),
    L('pip', 187.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 187.6, .6, 'happy'), L('mochi', 188.2, .6, 'meow'),
  ];
  const sfx = [
    { t: 0.2, name: 'pop' }, { t: 1.2, name: 'sparkle' }, { t: 2.4, name: 'bloop_down' }, { t: 3.2, name: 'boing', p: 1.4 }, { t: 3.6, name: 'zoom' },
    { t: 5.2, name: 'whoosh' }, ...[4.2, 4.5, 4.8, 5.1, 5.4].map(t => ({ t, name: 'tiptoe', p: 1.3 })), { t: 8.4, name: 'whoosh', p: .7 }, { t: 11.0, name: 'tiptoe' }, { t: 13.2, name: 'boing', p: 1.5 }, { t: 14.0, name: 'zip', p: 1.6 }, { t: 16.8, name: 'slam' }, { t: 17.0, name: 'thud', p: .8 }, { t: 18.0, name: 'trombone', p: 1.2 },
    ...P.flatMap((t0, i) => [
      { t: t0 - .2, name: 'whoosh' }, { t: t0 + .3, name: 'pop' }, { t: t0 + SHOW - .4, name: 'drumroll', dur: .3 },
      ...(i === 0 ? [1.6, 2.6, 3.6, 4.6].map(j => ({ t: t0 + j, name: 'whoosh', p: 1.3 })) : []),
      ...[0, 1, 2, 3, 4].map(j => ({ t: t0 + SHOW + j, name: 'tick', p: 1 + j * .06 })),
      { t: t0 + CD, name: 'ding' }, { t: t0 + CD + .1, name: 'sparkle' }, { t: t0 + CD + 1.2, name: i % 2 ? 'boing' : 'magic' }, { t: t0 + CD + 2.4, name: 'zip', p: 1.5 },
      ...[0, 1, 2, 3].map(j => ({ t: t0 + 17.4 + j * .5, name: 'tiptoe', p: 1.1 })),
    ]),
    { t: HOME - .2, name: 'whoosh' }, { t: 160.4, name: 'ding' }, ...[162, 163, 164, 165, 166].map((t, i) => ({ t, name: 'tick', p: 1 + i * .1 })), { t: 167.0, name: 'crash', p: 1.4 }, { t: 167.1, name: 'sparkle' }, { t: 167.3, name: 'magic' }, { t: 170.0, name: 'pop', p: .8 }, { t: 172.0, name: 'rimshot' }, { t: 175.6, name: 'boing', p: 1.3 },
    { t: END - .2, name: 'whoosh' }, { t: END + .4, name: 'sparkle' }, { t: END + 4.6, name: 'rimshot' },
  ];
  const music = { style: 'quirky', bpm: 118, seed: 1212, sections: [
    { t0: 0, t1: P[0], style: 'bouncy', gain: .85 },
    ...P.flatMap((t0, i) => [{ t0, t1: t0 + SHOW, gain: .6 }, { t0: t0 + SHOW, t1: t0 + CD, style: 'sneaky', gain: .35 }, { t0: t0 + CD, t1: (P[i + 1] || HOME), style: 'bouncy', gain: .85 }]),
    { t0: HOME, t1: 166.8, style: 'sneaky', gain: .5 }, { t0: 166.8, t1: DUR, style: 'bouncy', gain: .95 }] };

  // ---------- helpers ----------
  function partyBg(ctx, t, o = {}) {
    bgRoom(ctx, { wall: '#3b2f7a', wall2: '#352a70', floor: '#8a5a3b', floorY: 790, window: o.window, night: true, door: o.door });
    // streamers and a garland of little flags across the top
    for (let i = 0; i < 26; i++) { const x = i * 80 + 20, y = 40 + Math.sin(i * .9) * 14; ctx.beginPath(); ctx.moveTo(x - 30, y); ctx.lineTo(x + 30, y); ctx.lineTo(x, y + 52); ctx.closePath(); ctx.fillStyle = ['#ff3d5a', '#ffd23f', '#3a86ff', '#2bd47d', '#ff9fc6'][i % 5]; ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(0, 34); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, 34 + Math.sin(x / 80) * 14); inkLine(ctx, 4, 'rgba(255,255,255,.6)');
    if (o.confetti) for (let i = 0; i < 40; i++) { const x = (hash(i) * W + t * 40 * (hash(i + 3) - .5)) % W, y = (hash(i + 7) * 900 + t * (80 + hash(i) * 80)) % 900; rr(ctx, x, y, 14, 8, 2); ctx.fillStyle = ['#ff3d5a', '#ffd23f', '#3a86ff', '#2bd47d'][i % 4]; ctx.fill(); }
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
  function partyBox(ctx, x, y, s = 1, lid = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(ctx, -110, -150, 220, 150, 10); inkFill(ctx, '#ff9fc6', 8); rr(ctx, -18, -150, 36, 150, 4); inkFill(ctx, '#ffd23f', 5);
    ctx.save(); ctx.translate(0, -150 - lid * 60); ctx.rotate(-lid * .3); rr(ctx, -124, -40, 248, 44, 10); inkFill(ctx, '#ff5fa2', 8); rr(ctx, -18, -40, 36, 44, 4); inkFill(ctx, '#ffd23f', 5); ctx.restore();
    ctx.restore();
  }
  function walkOut(ctx, t, t0) { // Pip runs after the box (Mochi inside) to the next puzzle
    const k = t - t0; if (k < 17) return false;
    const x = lerp(-200, 2100, prog(t, t0 + 17.2, t0 + 21.6));
    partyBox(ctx, x + 380, GY - Math.abs(Math.sin(t * 12)) * 20, .7, .25); for (const s of [-1, 1]) { ell(ctx, x + 380 + s * 50 + Math.sin(t * 20 + s) * 10, GY + 4, 20, 12); inkFill(ctx, '#c6b6f6', 5); }
    drawChar(ctx, 'pip', { x, y: GY, s: .8, expr: 'focus', look: [1, 0], mouth: talk('pip'), step: t * 5, hl: [-160, -200], hr: [160, -200] });
    speedLines(ctx, x - 260, GY - 120, -1, t);
    return true;
  }
  function partyHat(ctx, x, y, s = 1, col = '#3a86ff', rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(0, -130); ctx.lineTo(50, 0); ctx.closePath(); inkFill(ctx, col, 6); for (let i = 1; i < 4; i++) { ell(ctx, -30 + i * 15, -i * 30, 8, 8); ctx.fillStyle = '#ffd23f'; ctx.fill(); } ell(ctx, 0, -134, 16, 16); inkFill(ctx, '#ffd23f', 5); ctx.restore(); }
  function balloon(ctx, x, y, col, r = 60) { ell(ctx, x, y, r * .85, r); inkFill(ctx, col, 7); ctx.beginPath(); ctx.moveTo(x - 10, y + r + 10); ctx.lineTo(x, y + r - 4); ctx.lineTo(x + 10, y + r + 10); ctx.closePath(); inkFill(ctx, col, 4); ell(ctx, x - r * .3, y - r * .4, r * .16, r * .24); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); }
  function gift(ctx, x, y, col, lift = 0) { ctx.save(); ctx.translate(x, y - lift); rr(ctx, -110, -180, 220, 180, 12); inkFill(ctx, col, 8); rr(ctx, -16, -180, 32, 180, 4); inkFill(ctx, '#ffd23f', 5); rr(ctx, -122, -210, 244, 44, 10); inkFill(ctx, col, 8); rr(ctx, -16, -210, 32, 44, 4); inkFill(ctx, '#ffd23f', 5); for (const s of [-1, 1]) { ell(ctx, s * 34, -224, 34, 18); inkFill(ctx, '#ffd23f', 5); } ctx.restore(); }
  function cake(ctx, x, y, o = {}) {
    rr(ctx, x - 190, y - 160, 380, 160, 24); inkFill(ctx, '#ffd1a1', 8); rr(ctx, x - 190, y - 170, 380, 60, 24); inkFill(ctx, '#ff9fc6', 7);
    for (let i = 0; i < 6; i++) { ell(ctx, x - 160 + i * 64, y - 112, 22, 22); ctx.fillStyle = '#ff9fc6'; ctx.fill(); }
    const cs = o.candles === undefined ? 3 : o.candles; for (let i = 0; i < cs; i++) { const cx = x - 80 + i * 80; rr(ctx, cx - 10, y - 250, 20, 80, 4); inkFill(ctx, ['#3a86ff', '#2bd47d', '#ffd23f'][i], 5); ell(ctx, cx, y - 268, 12, 18); ctx.fillStyle = '#ff9f1c'; ctx.fill(); }
    if (o.cherry !== false) { ell(ctx, x + 120, y - 196, 26, 26); inkFill(ctx, '#ff3d5a', 6); ctx.beginPath(); ctx.moveTo(x + 120, y - 220); ctx.quadraticCurveTo(x + 130, y - 260, x + 150, y - 262); inkLine(ctx, 5, '#2b8a3e'); }
  }
  function shadowChar(ctx, who, x, y, s, hl, hr) { ctx.save(); if ('filter' in ctx) ctx.filter = 'brightness(0)'; ctx.globalAlpha = .85; drawChar(ctx, who, { x, y, s, expr: 'meh', look: [0, 0], noShadow: true, hl, hr }); ctx.restore(); }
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
    rr(ctx, MX - 10, MY - 10, MC * CS + 20, MR * CS + 20, 16); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.lineCap = 'round';
    for (let c = 0; c < MC; c++) for (let r = 0; r < MR; r++) {
      const x = MX + c * CS, y = MY + r * CS;
      if (c < MC - 1 && !linked([c, r], [c + 1, r])) { ctx.beginPath(); ctx.moveTo(x + CS, y); ctx.lineTo(x + CS, y + CS); inkLine(ctx, 12, '#9b5de5'); }
      if (r < MR - 1 && !linked([c, r], [c, r + 1])) { ctx.beginPath(); ctx.moveTo(x, y + CS); ctx.lineTo(x + CS, y + CS); inkLine(ctx, 12, '#9b5de5'); }
    }
    ctx.beginPath(); ctx.moveTo(MX, MY); ctx.lineTo(MX + MC * CS, MY); ctx.moveTo(MX, MY + MR * CS); ctx.lineTo(MX + MC * CS, MY + MR * CS); inkLine(ctx, 14, '#2b2842');
    for (let r = 0; r < MR; r++) { if (r !== 2) { ctx.beginPath(); ctx.moveTo(MX, MY + r * CS); ctx.lineTo(MX, MY + (r + 1) * CS); inkLine(ctx, 14, '#2b2842'); } if (!EXITS.includes(r)) { ctx.beginPath(); ctx.moveTo(MX + MC * CS, MY + r * CS); ctx.lineTo(MX + MC * CS, MY + (r + 1) * CS); inkLine(ctx, 14, '#2b2842'); } }
  }
  const cellC = ([c, r]) => [MX + c * CS + CS / 2, MY + r * CS + CS / 2];

  // ---------- scenes ----------
  function coldOpen(ctx, t) {
    const inside = t >= 8.6;
    if (!inside) {
      partyBg(ctx, t, { window: 1500 });
      clock(ctx, 960, 300, 100, 11 * 60);
      rr(ctx, 520, 760, 420, 34, 10); inkFill(ctx, '#e39b5c', 8); for (const s of [-1, 1]) { rr(ctx, 730 + s * 170 - 10, 794, 20, 200, 6); inkFill(ctx, '#c97f45', 6); }
      // the party box on the table; Mochi hops in at 2.4 and the box runs off on four paws at 3.4
      const bx = t < 3.4 ? 730 : lerp(730, 2100, prog(t, 3.6, 6.4)), by = t < 3.4 ? 760 : GY - Math.abs(Math.sin(t * 12)) * 20;
      if (t < 2.4) { partyHat(ctx, 690, 640, .6, '#3a86ff', -.2); partyHat(ctx, 760, 630, .6, '#ff3d5a', .2); }
      partyBox(ctx, bx, by, .9, t >= 2.4 && t < 3.0 ? .5 : 0);
      if (t >= 3.4) for (const s of [-1, 1]) { ell(ctx, bx + s * 60 + Math.sin(t * 20 + s) * 12, by + 4, 22, 13); inkFill(ctx, '#c6b6f6', 5); }
      if (t < 2.6) drawChar(ctx, 'mochi', { x: t < 2.0 ? 1050 : lerp(1050, 760, prog(t, 2.0, 2.4)), y: t < 2.0 ? GY : GY - Math.sin(prog(t, 2.0, 2.6) * Math.PI) * 300, s: .6, expr: 'evil', look: [-1, -.2], noShadow: t >= 2.0 });
      const px = t < 5.2 ? 260 : lerp(260, 1900, prog(t, 5.2, 8.4));
      drawChar(ctx, 'pip', { x: px, y: GY, s: .9, expr: t < 2.6 ? 'joy' : t < 5.2 ? 'shock' : 'focus', look: [1, -.1], mouth: talk('pip'), step: t >= 5.2 ? t * 6 : 0,
        hl: t < 2.6 ? [-180, -300] : [-160, -200], hr: t < 2.6 ? [180, -300] : [160, -200] });
      if (t >= 5.2) speedLines(ctx, px - 260, GY - 120, -1, t);
      if (t >= 3.6 && t < 4.1) mark(ctx, '!', 260, 620, 110, 3.6, '#ffe14d', .2);
    } else {
      partyBg(ctx, t, { door: 1700 });
      const look = t < 12 ? (Math.floor(t * 1.5) % 2 ? 1 : -1) : 1;
      const run = t >= 14.6 && t < 16.8, fell = t >= 16.8;
      const px = run ? lerp(900, 1500, prog(t, 14.6, 16.8)) : fell ? 1500 : 900;
      if (t >= 12.8 && t < 14.8) { const bx = t < 14.0 ? 1620 : lerp(1620, 2100, prog(t, 14.0, 14.8)); partyBox(ctx, bx, GY, .7, t < 14 ? .35 : 0); if (t < 14) drawChar(ctx, 'mochi', { x: bx, y: GY - 120, s: .45, expr: 'smug', look: [-1, 0], noShadow: true }); }
      drawChar(ctx, 'pip', { x: px, y: GY, s: .9, expr: fell ? 'cry' : run ? 'focus' : t >= 13.2 ? 'shock' : 'nervous', look: [look, 0], mouth: talk('pip'), step: run ? t * 6 : 0, tilt: fell ? -.25 : 0,
        hl: fell ? [-200, -60] : [-160, -200], hr: fell ? [200, -60] : [160, -200], sweat: !run && !fell ? 1 : 0 });
      if (run) speedLines(ctx, px - 260, GY - 120, -1, t);
      if (fell) { for (let i = 0; i < 3; i++) emo(ctx, '⭐', 1500 + Math.cos(t * 5 + i * 2) * 140, 640 + Math.sin(t * 5 + i * 2) * 30, 50); for (let i = 0; i < 5; i++) balloon(ctx, 1350 + i * 70, 860 + (i % 2) * 30, ['#ff3d5a', '#3a86ff', '#2bd47d', '#ffd23f', '#ff9fc6'][i], 34); }
      if (t < 12) emo(ctx, '❓', 900 + look * 160, 560, 70);
    }
    if (t >= .6 && t < 4.2) label(ctx, 'Can Pip Get the Party Ready? 🧩', 960, 140, '#9b5de5', .6, 54);
    drawBubbles(ctx);
  }

  // puzzle 1: shell game. The hats go under the middle gift, then four swaps; they end under gift 1.
  const SW = [[1, 2], [0, 1], [0, 2], [1, 2]], SX = [620, 960, 1300], GC = ['#ff5fa2', '#3a86ff', '#2bd47d'];
  function slotsAt(k) { // returns [slot of gift 0, 1, 2] and per-gift offset during a swap
    const slot = [0, 1, 2], off = [[0, 0], [0, 0], [0, 0]];
    SW.forEach(([a, b], i) => {
      const s0 = 1.6 + i, u = Math.max(0, Math.min(1, k - s0));
      const ga = slot.indexOf(a), gb = slot.indexOf(b);
      if (k >= s0 + 1) { slot[ga] = b; slot[gb] = a; }
      else if (k > s0) { const e = E.inOut(u), dx = (SX[b] - SX[a]) * e; off[ga] = [dx, -Math.sin(e * Math.PI) * 90]; off[gb] = [-dx, Math.sin(e * Math.PI) * 60]; }
    });
    return { slot, off };
  }
  function p1(ctx, t, t0) {
    partyBg(ctx, t); if (walkOut(ctx, t, t0)) return drawBubbles(ctx);
    const k = t - t0, ans = k >= CD;
    board(ctx, t, t0, '#fff4e0');
    const { slot, off } = slotsAt(k);
    const final = slot[1]; // slot of the gift with the hats
    for (let g = 0; g < 3; g++) {
      const x = SX[slot[g]] + off[g][0], y = 720 + off[g][1];
      let lift = 0;
      if (g === 1 && k >= .4 && k < 1.5) lift = Math.sin(prog(t, t0 + .4, t0 + 1.5) * Math.PI) * 220;
      if (ans && g === 1) lift = E.back(prog(t, t0 + CD, t0 + CD + .5)) * 230;
      if (g === 1 && lift > 0) { partyHat(ctx, x - 40, y, .55, '#ff3d5a', -.2); partyHat(ctx, x + 40, y, .55, '#3a86ff', .2); }
      gift(ctx, x, y, GC[g], lift);
    }
    SX.forEach((x, i) => num(ctx, i + 1, x, 790, ans ? i === final : undefined));
    if (ans) check(ctx, SX[final], 600, t, t0 + CD);
    boardEnd(ctx);
    pipThink(ctx, t, t0); countdown(ctx, t, t0);
    label(ctx, 'Where are the party hats? 🎁', 960, 90, '#ff5fa2', t0 + .4, 52);
    drawBubbles(ctx);
  }

  function p2(ctx, t, t0) { // tangled strings: which one leads to the balloon? (string 2)
    partyBg(ctx, t); if (walkOut(ctx, t, t0)) return drawBubbles(ctx);
    const k = t - t0, ans = k >= CD;
    board(ctx, t, t0, '#eaf6ff');
    const S0 = [[560, 280], [560, 500], [560, 720]], E0 = [[1380, 720], [1380, 500], [1380, 280]];
    const C1 = [[1000, 100], [820, 880], [850, 300]], C2 = [[900, 900], [1150, 120], [1050, 620]];
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(S0[i][0], S0[i][1]); ctx.bezierCurveTo(C1[i][0], C1[i][1], C2[i][0], C2[i][1], E0[i][0], E0[i][1]); inkLine(ctx, 14, '#5b6b84'); }
    if (ans) { const i = 1, u = Math.min(1, prog(t, t0 + CD, t0 + CD + 1.6)); ctx.beginPath(); for (let j = 0; j <= 40 * u; j++) { const s = j / 40, a = 1 - s; const x = a * a * a * S0[i][0] + 3 * a * a * s * C1[i][0] + 3 * a * s * s * C2[i][0] + s * s * s * E0[i][0]; const y = a * a * a * S0[i][1] + 3 * a * a * s * C1[i][1] + 3 * a * s * s * C2[i][1] + s * s * s * E0[i][1]; j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } inkLine(ctx, 16, '#2bd47d'); }
    S0.forEach(([x, y], i) => num(ctx, i + 1, x - 70, y, ans ? i === 1 : undefined));
    // ends: a sock, the balloon, a shoe
    emo(ctx, '🧦', 1440, 720, 80); emo(ctx, '👟', 1440, 280, 80);
    const fly = ans ? E.out(prog(t, t0 + CD + 1.6, t0 + CD + 3)) * 60 : 0;
    ctx.beginPath(); ctx.moveTo(1380, 500); ctx.lineTo(1440, 430 - fly); inkLine(ctx, 4, '#5b6b84'); balloon(ctx, 1440, 360 - fly, '#ff3d5a', 64);
    if (ans) check(ctx, 1440, 380 - fly, t, t0 + CD + 1.6);
    boardEnd(ctx);
    pipThink(ctx, t, t0); countdown(ctx, t, t0);
    label(ctx, 'Which string has the balloon? 🎈', 960, 90, '#3a86ff', t0 + .4, 52);
    drawBubbles(ctx);
  }

  function p3(ctx, t, t0) { // which shadow is Bo's? Bo holds up his LEFT hand (the side nearest number 1)
    partyBg(ctx, t); if (walkOut(ctx, t, t0)) return drawBubbles(ctx);
    const k = t - t0, ans = k >= CD;
    board(ctx, t, t0, '#fff4e0');
    drawChar(ctx, 'bo', { x: 600, y: 760, s: .7, expr: ans ? 'joy' : 'happy', look: [1, 0], noShadow: true, hl: [-160, -340], hr: [130, -90] });
    const poses = [[[-130, -90], [130, -90]], [[-130, -90], [160, -340]], [[-160, -340], [130, -90]]];
    [880, 1130, 1380].forEach((x, i) => { shadowChar(ctx, 'bo', x, 720, .52, poses[i][0], poses[i][1]); num(ctx, i + 1, x, 790, ans ? i === 2 : undefined); });
    if (ans) check(ctx, 1380, 560, t, t0 + CD);
    boardEnd(ctx);
    pipThink(ctx, t, t0); countdown(ctx, t, t0);
    label(ctx, "Which shadow is Bo's? 👤", 960, 90, '#2bd47d', t0 + .4, 52);
    drawBubbles(ctx);
  }

  function p4(ctx, t, t0) { // which clock says midnight? (clock 2)
    partyBg(ctx, t); if (walkOut(ctx, t, t0)) return drawBubbles(ctx);
    const k = t - t0, ans = k >= CD;
    board(ctx, t, t0, '#eaf6ff');
    const times = [6 * 60, 0, 12 * 60 + 30];
    [640, 960, 1280].forEach((x, i) => { clock(ctx, x, 470, 130, times[i]); num(ctx, i + 1, x, 700, ans ? i === 1 : undefined); });
    rr(ctx, 760, 760, 400, 60, 20); inkFill(ctx, '#2b2842', 6); txt(ctx, '12:00', 960, 794, 46, { stroke: 0, col: '#ffd23f' });
    if (ans) check(ctx, 960, 470, t, t0 + CD);
    boardEnd(ctx);
    pipThink(ctx, t, t0); countdown(ctx, t, t0);
    label(ctx, 'Which clock says midnight? 🕛', 960, 90, '#ff9f1c', t0 + .4, 52);
    drawBubbles(ctx);
  }

  function p5(ctx, t, t0) { // what changed? the right cake has no cherry (Mochi has it)
    partyBg(ctx, t); if (walkOut(ctx, t, t0)) return drawBubbles(ctx);
    const k = t - t0, ans = k >= CD;
    board(ctx, t, t0, '#fff4e0');
    ctx.beginPath(); ctx.moveTo(960, 190); ctx.lineTo(960, 820); inkLine(ctx, 8, 'rgba(27,21,48,.3)');
    cake(ctx, 680, 720, {}); cake(ctx, 1240, 720, { cherry: false });
    if (ans) { check(ctx, 1360, 520, t, t0 + CD); drawChar(ctx, 'mochi', { x: 1430, y: 800, s: .45, expr: 'smug', look: [-1, 0], noShadow: true, held: (c, a, b) => { ell(c, b[0], b[1] - 20, 22, 22); inkFill(c, '#ff3d5a', 5); } }); }
    boardEnd(ctx);
    pipThink(ctx, t, t0); countdown(ctx, t, t0);
    label(ctx, 'What changed? 👀', 960, 90, '#ff5fa2', t0 + .4, 52);
    drawBubbles(ctx);
  }

  function p6(ctx, t, t0) { // the big maze: which door leads to the party room? (exit 3)
    partyBg(ctx, t);
    const k = t - t0, ans = k >= CD;
    if (k >= 20.4) {
      const p = prog(t, t0 + 20.4, t0 + 21.4);
      partyHat(ctx, 820, GY - 330, .7, '#ff3d5a', -.1);
      drawChar(ctx, 'pip', { x: 820, y: GY, s: .95, expr: 'joy', look: [1, -.2], mouth: talk('pip'), hl: [-180, -300], hr: [190, -120] });
      drawChar(ctx, 'mochi', { x: 1090, y: GY, s: .6, expr: 'happy', look: [-1, 0], noShadow: true });
      partyBox(ctx, 1300, GY, .7, .5);
      for (let i = 0; i < 3; i++) { const q = ((t * .8 + i / 3) % 1); emo(ctx, '💛', 930 + (i - 1) * 60, 600 - q * 160, 50, 0, (1 - q) * p); }
      label(ctx, 'GOT IT! 🎉', 960, 90, '#2bd47d', t0 + 20.5, 60);
      return drawBubbles(ctx);
    }
    board(ctx, t, t0, '#f4f8ff');
    drawMaze(ctx);
    const ex = MX + MC * CS + 50;
    EXITS.forEach((r, i) => num(ctx, i + 1, ex, MY + r * CS + CS / 2, ans ? i === 2 : undefined));
    let pos = [MX - 40, MY + 2 * CS + CS / 2];
    if (ans) { const u = prog(t, t0 + CD, t0 + CD + 4), f = u * (SOL.length - 1), i = Math.min(SOL.length - 2, Math.floor(f)), a = cellC(SOL[i]), b = cellC(SOL[i + 1]); pos = u >= 1 ? [ex, MY + 4 * CS + CS / 2] : [lerp(a[0], b[0], f - i), lerp(a[1], b[1], f - i)];
      ctx.beginPath(); ctx.moveTo(MX - 40, cellC(SOL[0])[1]); const n = Math.floor(f); for (let j = 0; j <= Math.min(n, SOL.length - 1); j++) { const c = cellC(SOL[j]); ctx.lineTo(c[0], c[1]); } ctx.lineTo(pos[0], pos[1]); inkLine(ctx, 10, '#2bd47d'); }
    ell(ctx, pos[0], pos[1], 30, 30); inkFill(ctx, '#ffd23f', 6); for (const s of [-1, 1]) { ell(ctx, pos[0] + s * 9, pos[1] - 4, 4, 6); ctx.fillStyle = INK; ctx.fill(); }
    emo(ctx, '🎉', ex, MY + MR * CS + 40, 60);
    boardEnd(ctx);
    pipThink(ctx, t, t0); countdown(ctx, t, t0);
    label(ctx, 'Which door to the party? 🚪', 960, 90, '#9b5de5', t0 + .4, 52);
    drawBubbles(ctx);
  }

  function party(ctx, t) {
    // midnight: everyone in hats, the clock ticks to 12, confetti and HAPPY NEW YEAR; Mochi takes the biggest hat
    const boom = t >= 167;
    partyBg(ctx, t, { window: 1560, confetti: boom });
    clock(ctx, 960, 300, 110, Math.min(720, 715 + Math.floor(Math.max(0, t - 161))) % 720);
    if (t >= 161 && t < 167) txt(ctx, String(Math.max(1, 5 - Math.floor(t - 161))), 960, 520, 140 * (1 + .2 * (1 - ((t - 161) % 1))), { stroke: 14, col: '#ffd23f' });
    if (boom) { txt(ctx, 'HAPPY NEW YEAR!', 960, 520, 110 * pop(t, 167, .3), { stroke: 14, col: '#ffd23f' }); for (let i = 0; i < 2; i++) burst(ctx, 300 + i * 1320, 260, 90 * pop(t, 167 + i * .2, .3), ['#ff3d5a', '#2bd47d'][i], 10); }
    const inDoor = prog(t, HOME, HOME + 2.2);
    partyHat(ctx, lerp(-200, 520, E.out(inDoor)), GY - 345, 1.0, '#ff3d5a', -.1);
    drawChar(ctx, 'pip', { x: lerp(-200, 520, E.out(inDoor)), y: GY, s: .95, expr: boom ? (t >= 171.8 ? 'laugh' : 'joy') : 'happy', look: [1, -.2], mouth: talk('pip'), step: inDoor < 1 ? t * 4 : 0, hl: boom ? [-200, -330] : [-150, -150], hr: boom ? [200, -330] : [150, -150] });
    partyHat(ctx, 1400, GY - 445, 1.0, '#3a86ff', .1);
    drawChar(ctx, 'bo', { x: 1400, y: GY, s: .9, expr: boom ? 'laugh' : 'happy', look: [-1, -.2], mouth: talk('bo'), hl: boom ? [-200, -380] : [-150, -150], hr: boom ? [200, -380] : [150, -150] });
    // Mochi in the biggest hat
    const mx = 960, my = GY;
    drawChar(ctx, 'mochi', { x: mx, y: my, s: .6, expr: t >= 175.6 ? 'smug' : 'happy', look: [0, -.2], noShadow: false });
    if (t >= 175.4) partyHat(ctx, mx, my - 195 - (1 - pop(t, 175.4, .3)) * 200, 1.15, '#ffd23f', 0);
    if (t >= 176 && t < 184) label(ctx, 'Party ready! 🥳', 960, 140, '#ff9f1c', 176, 56);
    drawBubbles(ctx);
  }

  function endCard(ctx, t) {
    bgStripes(ctx, '#9b5de5', '#8a4fd6', t);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', END + .2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', END + 1.0, 360, 80);
    drawBubbles(ctx);
  }

  const PZ = [p1, p2, p3, p4, p5, p6];
  window.EPISODE = { id: 'lf12', size: 'landscape', title: 'Can Pip Get the Party Ready by Midnight? 🧩', duration: DUR, thumbT: 22.95, lines, sfx, music,
    thumb: { t: 22.95, zoom: { z: 1.3, x: 800, y: 560 }, text: 'Which one?', textPos: 'tl' },
    draw(ctx, t) {
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake: (t >= 16.8 && t < 17.1) ? 12 : (t >= 167 && t < 167.4 ? 14 : 0) }, () => {
        if (t < P[0]) coldOpen(ctx, t);
        else if (t < HOME) { let i = 0; while (i + 1 < P.length && t >= P[i + 1]) i++; PZ[i](ctx, t, P[i]); }
        else if (t < END) party(ctx, t);
        else endCard(ctx, t);
      });
      for (const tc of [...P, HOME, END]) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
