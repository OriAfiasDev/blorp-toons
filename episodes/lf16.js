// LF16 — Pip vs 100 Doors! Which One Is Safe? 🚪 (Pip's Puzzle, format L2, 16:9, ~3:12)
// Cold open: Pip is gaming on the couch, Mochi grabs the controller and runs into the closet. Behind the closet door is
// a long hall of 100 numbered doors. To get the controller back, Pip picks the right door six times, with kids solving
// along: follow the paw prints, which keyhole fits the star key, what number comes next, which door has 5 stars, which
// door matches Bo's colour card, and the big one, find the gold door in a wall of 100 doors. Every wrong door hides a
// silly surprise (snow, a boxing glove on a spring, Mom's shadow, rubber ducks, balloons). Behind the gold door Mochi
// sits on the controller, and Pip gives her a toy so they can both play; Bo joins as player 2.
// Value beat (BIBLE rule 7): look for clues before you choose, and share the fun.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 150, tx, ty });
  const GY = 1000, DUR = 192;
  const P = [22, 44, 66, 88, 110, 132], HOME = 158, END = 186;
  const SHOW = 6, CD = 11; // countdown runs from k=6 to k=11, answer at k=11
  const BX0 = 380, BY0 = 150, BW = 1160, BH = 700; // puzzle board
  const NUMC = ['#ff3d5a', '#3a86ff', '#2bd47d'];
  const DX = [640, 960, 1280], DY = 800; // three doors on the board (bottom centre)
  const ANS = [2, 1, 0, 2, 1]; // answers of puzzles 1-5 (0-based door index)
  const GAG = [0, 2, 1, 0, 1];  // which wrong door shows its surprise in puzzles 1-5

  const lines = [
    L('pip', 0.3, .6, 'focus'), L('mochi', 1.2, .5, 'evil'), L('pip', 2.2, .6, 'shock'), L('pip', 6.4, .7, 'gasp'),
    L('mochi', 9.6, .5, 'meow'), L('pip', 12.8, .6, 'nervous'), L('pip', 18.2, .7, 'focus'),
    ...P.flatMap((t0, i) => [L('pip', t0 + 1.2, .6, 'question'), L('pip', t0 + CD + .4, .7, i % 2 ? 'laugh' : 'joy'), ...(i < 5 ? [L('pip', t0 + CD + 2.8, .5, 'shock')] : [])]),
    L('pip', 160.4, .6, 'joy'), L('mochi', 162.2, .6, 'meow'), L('pip', 165.0, .6, 'question'), L('mochi', 169.4, .6, 'purr'), L('bo', 174.0, .6, 'happy'), L('pip', 176.4, .9, 'laugh'), L('bo', 176.8, .9, 'laugh'),
    L('pip', 187.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 187.6, .6, 'happy'), L('mochi', 188.2, .6, 'meow'),
  ];
  const GAGSFX = ['whoosh', 'boing', 'slam', 'bloop_up', 'pop'];
  const sfx = [
    { t: 0.2, name: 'clicks' }, { t: 1.0, name: 'zip', p: 1.4 }, { t: 1.6, name: 'tiptoe', p: 1.3 }, { t: 2.4, name: 'creak' }, { t: 3.2, name: 'zoom' },
    { t: 5.0, name: 'magic' }, { t: 5.2, name: 'sparkle' }, { t: 8.4, name: 'whoosh', p: .7 }, { t: 9.4, name: 'zip', p: 1.6 }, { t: 9.8, name: 'slam' },
    { t: 11.2, name: 'creak', p: 1.3 }, { t: 12.0, name: 'slam', p: 1.2 }, { t: 13.0, name: 'creak', p: .8 }, { t: 13.8, name: 'slam', p: .9 }, { t: 14.6, name: 'gulp' }, { t: 18.0, name: 'drumroll', dur: .4 },
    ...P.flatMap((t0, i) => [
      { t: t0 - .2, name: 'whoosh' }, { t: t0 + .3, name: 'pop' }, { t: t0 + SHOW - .4, name: 'drumroll', dur: .3 },
      ...[0, 1, 2, 3, 4].map(j => ({ t: t0 + SHOW + j, name: 'tick', p: 1 + j * .06 })),
      { t: t0 + CD, name: 'ding' }, { t: t0 + CD + .1, name: 'creak', p: 1.2 }, { t: t0 + CD + .3, name: 'sparkle' },
      ...(i < 5 ? [{ t: t0 + CD + 2.4, name: 'creak', p: .9 }, { t: t0 + CD + 2.6, name: GAGSFX[i] }, { t: t0 + CD + 4.2, name: 'slam' }] : [{ t: t0 + CD + 2, name: 'magic' }, { t: t0 + CD + 4.2, name: 'zoom' }]),
      ...[0, 1, 2, 3].map(j => ({ t: t0 + 17.4 + j * .5, name: 'tiptoe', p: 1.1 })),
    ]),
    { t: HOME - .2, name: 'whoosh' }, { t: 158.6, name: 'creak' }, { t: 158.8, name: 'sparkle' }, { t: 162.0, name: 'bloop_down' }, { t: 166.0, name: 'pop' }, { t: 167.0, name: 'boing', p: 1.3 },
    { t: 172.8, name: 'whoosh' }, { t: 173.6, name: 'clicks' }, { t: 176.4, name: 'rimshot' },
    { t: END - .2, name: 'whoosh' }, { t: END + .4, name: 'sparkle' }, { t: END + 4.6, name: 'rimshot' },
  ];
  const music = { style: 'quirky', bpm: 122, seed: 1616, sections: [
    { t0: 0, t1: 5, style: 'bouncy', gain: .85 }, { t0: 5, t1: P[0], style: 'sneaky', gain: .6 },
    ...P.flatMap((t0, i) => [{ t0, t1: t0 + SHOW, gain: .6 }, { t0: t0 + SHOW, t1: t0 + CD, style: 'sneaky', gain: .35 }, { t0: t0 + CD, t1: (P[i + 1] || HOME), style: 'bouncy', gain: .85 }]),
    { t0: HOME, t1: DUR, style: 'bouncy', gain: .9 }] };

  // ---------- helpers ----------
  const DCOL = ['#ff5a5f', '#3a86ff', '#2bd47d', '#9b5de5', '#ff9f1c'];
  function hallBg(ctx, t, o = {}) {
    ctx.fillStyle = '#ffd6e8'; ctx.fillRect(0, 0, W, H);
    for (let x = -((o.pan || 0) % 120); x < W; x += 120) { ctx.fillStyle = '#ffc7df'; ctx.fillRect(x, 0, 60, 790); }
    ctx.fillStyle = '#ffe9a8'; ctx.fillRect(0, 790, W, H - 790);
    for (let x = -((o.pan || 0) % 160); x < W + 160; x += 160) for (let r = 0; r < 3; r++) { if ((Math.floor(((o.pan || 0) + x) / 160) + r) % 2) { ctx.fillStyle = '#ffd36e'; ctx.fillRect(x, 790 + r * 100, 160, 100); } }
    ctx.beginPath(); ctx.moveTo(0, 790); ctx.lineTo(W, 790); inkLine(ctx, 8);
  }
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
    const k = t - t0, ans = k >= CD, gag = k >= CD + 2.6 && k < CD + 4.4;
    drawChar(ctx, 'pip', { x: 190, y: GY, s: .75, expr: gag ? 'shock' : ans ? (k < CD + 2.4 ? 'joy' : 'happy') : (k >= SHOW ? 'focus' : 'nervous'), look: [1, -.4], mouth: talk('pip'),
      hl: ans && !gag ? [-180, -320] : [-140, -120], hr: ans && !gag ? [180, -320] : (k >= SHOW ? [70, -170] : [140, -120]), sweat: (k >= SHOW + 3 && !ans) || gag ? 1 : 0 });
  }
  function controller(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -60, -30, 120, 60, 28); inkFill(ctx, '#5b6b84', 6); ell(ctx, -30, 0, 10, 10); ctx.fillStyle = '#2b2842'; ctx.fill(); for (const [a, b, c] of [[28, -10, '#ff3d5a'], [44, 6, '#2bd47d']]) { ell(ctx, a, b, 8, 8); ctx.fillStyle = c; ctx.fill(); } ctx.restore(); }
  function mochiRun(ctx, x, y, s, t) { drawChar(ctx, 'mochi', { x, y, s, expr: 'smug', look: [1, 0], step: t * 8, noShadow: true, held: (c, a, b) => controller(c, b[0], b[1] - 10, .55, -.2) }); }
  // what is behind each door
  const glowIn = (ctx, x, y, w, h) => { ctx.fillStyle = '#fff3b0'; ctx.fillRect(x - w / 2, y - h, w, h); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(x, y - h * .5); ctx.lineTo(x + Math.cos(i) * w, y - h * .5 + Math.sin(i * 1.7) * h); inkLine(ctx, 6, 'rgba(255,210,63,.6)'); } };
  const GAGS = [
    (ctx, x, y, w, h, u) => { ctx.fillStyle = '#e9f4ff'; ctx.fillRect(x - w / 2, y - h, w, h); for (let i = 0; i < 9; i++) { ell(ctx, x - w / 2 + hash(i) * w, y - 40 - hash(i + 4) * h * .5 * u, 60, 50); inkFill(ctx, '#ffffff', 5); } },
    (ctx, x, y, w, h, u) => { ctx.fillStyle = '#2b2842'; ctx.fillRect(x - w / 2, y - h, w, h); const ext = E.back(Math.min(1, u * 2)) * 170; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x - 30 + (i % 2) * 60, y - h * .5 - 30 + i * 12); ctx.lineTo(x - 30 + ((i + 1) % 2) * 60, y - h * .5 - 18 + i * 12); inkLine(ctx, 6, '#b8c2cc'); } ell(ctx, x - ext * .2, y - h * .5, 64, 54); inkFill(ctx, '#ff3d5a', 7); },
    (ctx, x, y, w, h, u) => { ctx.fillStyle = '#ffeec2'; ctx.fillRect(x - w / 2, y - h, w, h); ctx.save(); ctx.translate(x, y + 10); ctx.scale(.62, .62); ctx.translate(-x, -y); drawChar(ctx, 'mom', { x, y, s: .9, noShadow: true }); ctx.restore(); },
    (ctx, x, y, w, h, u) => { ctx.fillStyle = '#9fe0ff'; ctx.fillRect(x - w / 2, y - h, w, h); for (let i = 0; i < 10; i++) emo(ctx, '🦆', x - w * .35 + (i % 4) * w * .23, y - 40 - Math.floor(i / 4) * 70 - u * 20, 56); },
    (ctx, x, y, w, h, u) => { ctx.fillStyle = '#ffd6e8'; ctx.fillRect(x - w / 2, y - h, w, h); for (let i = 0; i < 6; i++) { const bx = x - w * .3 + (i % 3) * w * .3, by = y - 120 - Math.floor(i / 3) * 130 - u * 200; ell(ctx, bx, by, 40, 48); inkFill(ctx, DCOL[i % 5], 5); } },
  ];
  // the three-door board used by puzzles 1-5; o: per-door options, inside: right door glow, gag on the chosen wrong door
  function threeDoors(ctx, t, t0, i, opts) {
    const k = t - t0, ans = k >= CD, a = ANS[i], g = GAG[i];
    DX.forEach((x, d) => {
      const right = d === a, gagD = d === g;
      let open = 0, inside = null;
      if (right && ans) { open = E.out(prog(t, t0 + CD + .1, t0 + CD + .6)); inside = glowIn; }
      if (gagD && k >= CD + 2.4) { const u = prog(t, t0 + CD + 2.4, t0 + CD + 2.8), c = prog(t, t0 + CD + 4.0, t0 + CD + 4.2); open = E.out(u) * (1 - c); const uu = prog(t, t0 + CD + 2.4, t0 + CD + 4); inside = (c2, x2, y2, w2, h2) => GAGS[i](c2, x2, y2, w2, h2, uu); }
      door(ctx, x, DY, 220, 420, opts[d].col || DCOL[d], open, { ...opts[d], inside });
      num(ctx, d + 1, x, DY + 4, ans ? right : undefined);
      if (right && ans && k < CD + 2.4) { const mx = lerp(x, x + 60, prog(t, t0 + CD + .5, t0 + CD + 1.2)); if (k < CD + 1.2) drawChar(ctx, 'mochi', { x: mx, y: DY - 10, s: .38, expr: 'smug', look: [1, 0], noShadow: true }); }
    });
    if (ans) check(ctx, DX[a], DY - 210, t, t0 + CD);
  }
  function walkOut(ctx, t, t0) { // Pip runs through the open door after Mochi to the next puzzle
    const k = t - t0; if (k < 17) return false;
    const x = lerp(-200, 2100, prog(t, t0 + 17.2, t0 + 21.6));
    mochiRun(ctx, x + 380, GY, .55, t);
    drawChar(ctx, 'pip', { x, y: GY, s: .8, expr: 'focus', look: [1, 0], mouth: talk('pip'), step: t * 5, hl: [-160, -200], hr: [160, -200] });
    speedLines(ctx, x - 260, GY - 120, -1, t);
    return true;
  }
  function puzzleFrame(ctx, t, t0, i, col, title, hue, drawBoard) {
    hallBg(ctx, t, { pan: t0 * 30 }); if (walkOut(ctx, t, t0)) return drawBubbles(ctx);
    board(ctx, t, t0, col); drawBoard(); boardEnd(ctx);
    pipThink(ctx, t, t0); countdown(ctx, t, t0);
    label(ctx, title, 960, 90, hue, t0 + .4, 52);
    drawBubbles(ctx);
  }

  // ---------- scenes ----------
  function coldOpen(ctx, t) {
    if (t < 4.8) {
      bgRoom(ctx, { wall: '#7ec8e3', wall2: '#6bb9d6', floor: '#c98a5a', floorY: 790, door: 1620, poster: 300 });
      // TV glow and couch
      rr(ctx, 760, 420, 380, 230, 16); inkFill(ctx, '#2b2842', 8); rr(ctx, 780, 440, 340, 190, 8); ctx.fillStyle = `hsl(${(t * 120) % 360},80%,65%)`; ctx.fill();
      rr(ctx, 260, 780, 620, 150, 40); inkFill(ctx, '#ff7b7b', 8); rr(ctx, 230, 700, 110, 230, 40); inkFill(ctx, '#ff6262', 8);
      const grab = t >= 1.0, run = t >= 1.6, gone = t >= 3.0;
      const mx = !grab ? 330 : !run ? 290 : lerp(290, 1640, prog(t, 1.6, 2.9));
      const drawMochi = () => { if (!gone) { if (grab) mochiRun(ctx, mx, run ? GY : 790, .55, run ? t : 0); else drawChar(ctx, 'mochi', { x: mx, y: 700, s: .55, expr: 'evil', look: [1, 0], noShadow: true }); } };
      // the closet door opens for Mochi and stays open, a glow inside
      const dOpen = t >= 2.4 ? E.out(prog(t, 2.4, 2.8)) : 0;
      door(ctx, 1640, 790, 240, 470, '#ffffff', dOpen, { inside: glowIn });
      const px = t < 3.0 ? 560 : lerp(560, 1700, prog(t, 3.0, 4.6));
      drawChar(ctx, 'pip', { x: px, y: t < 3 ? 900 : GY, s: .9, expr: t < 1.0 ? 'focus' : t < 3 ? 'shock' : 'focus', look: [1, -.1], mouth: talk('pip'), step: t >= 3 ? t * 6 : 0,
        held: !grab ? (c, a, b) => controller(c, b[0], b[1] - 10, .7) : null, hl: [-150, -170], hr: [150, -170] });
      drawMochi();
      if (t >= 3) speedLines(ctx, px - 260, GY - 120, -1, t);
      if (t >= 1.0 && t < 1.6) mark(ctx, '!', 560, 560, 110, 1.0, '#ffe14d', .2);
    } else {
      // the hall of 100 doors: the camera slides along numbered doors, Mochi zips into one of them
      const pan = t < 9 ? E.inOut(prog(t, 4.8, 9)) * 1800 : 1800;
      hallBg(ctx, t, { pan });
      for (let i = 0; i < 12; i++) {
        const x = 300 + i * 300 - pan; if (x < -200 || x > W + 200) continue;
        const n = i < 11 ? i + 1 : 100;
        const flap = [[7, 11.2, 12.0], [8, 13.0, 13.8], [6, 9.4, 9.8]].find(f => f[0] === i);
        const open = flap && t >= flap[1] && t < flap[2] + .2 ? Math.sin(prog(t, flap[1], flap[2] + .2) * Math.PI) : 0;
        door(ctx, x, 790, 200, 400, DCOL[i % 5], open, { label: n, inside: (c, x2, y2, w2, h2) => { c.fillStyle = '#1b1530'; c.fillRect(x2 - w2 / 2, y2 - h2, w2, h2); emo(c, ['👀', '🦆', '❓'][i % 3], x2, y2 - h2 * .5, 70); } });
      }
      if (t >= 5.6 && t < 9.6) mochiRun(ctx, lerp(200, 300 + 6 * 300 - 1800, prog(t, 5.6, 9.4)), GY, .55, t);
      const px = t < 9.8 ? lerp(-200, 560, prog(t, 5.0, 8.0)) : 560;
      const look = t >= 10.6 && t < 15 ? (Math.floor(t * 1.5) % 2 ? 1 : -1) : 1;
      drawChar(ctx, 'pip', { x: px, y: GY, s: .9, expr: t < 9.8 ? 'focus' : t < 16 ? 'nervous' : t < 18 ? 'shock' : 'focus', look: [look, -.2], mouth: talk('pip'), step: t < 8 ? t * 6 : 0, sweat: t >= 10.4 && t < 18 ? 1 : 0,
        hl: t >= 18 ? [-170, -300] : [-150, -150], hr: t >= 18 ? [170, -300] : [150, -150] });
      if (t < 8) speedLines(ctx, px - 260, GY - 120, -1, t);
      if (t >= 14 && t < 18) { const u = prog(t, 14, 14.6); txt(ctx, '100 DOORS?!', 1100, 460, 130 * E.back(u), { stroke: 14, col: '#ffd23f', rot: -.05 }); }
      if (t >= 18) label(ctx, 'Find the right door! 🔍', 960, 140, '#3a86ff', 18.2, 54);
    }
    if (t >= .6 && t < 4.4) label(ctx, 'Pip vs 100 Doors! 🚪', 960, 140, '#9b5de5', .6, 58);
    drawBubbles(ctx);
  }

  function p1(ctx, t, t0) { // follow the paw prints (door 3)
    puzzleFrame(ctx, t, t0, 0, '#fff4e0', 'Follow the paw prints! 🐾', '#ff5fa2', () => {
      threeDoors(ctx, t, t0, 0, [{}, {}, {}]);
      // prints zig-zag from the left, pass doors 1 and 2, end at door 3
      for (let j = 0; j < 12; j++) { const u = j / 11, x = lerp(470, DX[2], u), y = u < .8 ? 250 + Math.sin(u * Math.PI * 4) * 40 : lerp(250, 345, (u - .8) / .2); const vis = Math.min(1, Math.max(0, (t - t0 - .6) * 4 - j * .25)); if (vis > 0) emo(ctx, '🐾', x, y, 66, j % 2 ? .3 : -.3, vis); }
    });
  }
  function p2(ctx, t, t0) { // which keyhole fits the star key? (door 2)
    puzzleFrame(ctx, t, t0, 1, '#eaf6ff', 'Which door fits the key? 🔑', '#3a86ff', () => {
      threeDoors(ctx, t, t0, 1, [{ hole: 'heart' }, { hole: 'star' }, { hole: 'circle' }]);
      // the star key, big, at the top of the board
      const ky = 250 + Math.sin(t * 3) * 8; ctx.save(); ctx.translate(960, ky); rr(ctx, -10, -14, 150, 28, 8); inkFill(ctx, '#ffd23f', 6); rr(ctx, 100, 10, 18, 30, 4); inkFill(ctx, '#ffd23f', 5);
      ctx.translate(-50, 0); ctx.fillStyle = '#ffd23f'; shape(ctx, 'star', 62); inkFill(ctx, '#ffd23f', 7); ctx.restore();
    });
  }
  function p3(ctx, t, t0) { // what number comes next? 2 4 6 ? -> 8 (door 1)
    puzzleFrame(ctx, t, t0, 2, '#fff4e0', 'What comes next? 🔢', '#2bd47d', () => {
      threeDoors(ctx, t, t0, 2, [{ label: 8 }, { label: 7 }, { label: 9 }]);
      rr(ctx, 700, 210, 520, 110, 24); inkFill(ctx, '#2b2842', 8);
      txt(ctx, '2   4   6   ?', 960, 270, 76, { stroke: 0, col: '#ffd23f' });
    });
  }
  function p4(ctx, t, t0) { // which door has exactly 5 stars? (door 3)
    puzzleFrame(ctx, t, t0, 3, '#eaf6ff', 'Which door has 5 stars? ⭐', '#ff9f1c', () => {
      threeDoors(ctx, t, t0, 3, [{ stars: 4 }, { stars: 6 }, { stars: 5 }]);
    });
  }
  function p5(ctx, t, t0) { // Bo pops out with a colour card: red, blue, red -> door 2
    puzzleFrame(ctx, t, t0, 4, '#fff4e0', "Match Bo's colours! 🎨", '#9b5de5', () => {
      threeDoors(ctx, t, t0, 4, [{ col: '#ffd6a5', stripes: ['#3a86ff', '#ff3d5a', '#3a86ff'] }, { col: '#ffd6a5', stripes: ['#ff3d5a', '#3a86ff', '#ff3d5a'] }, { col: '#ffd6a5', stripes: ['#ff3d5a', '#ff3d5a', '#3a86ff'] }]);
      const k = t - t0, up = E.back(prog(t, t0 + .5, t0 + 1.1));
      drawChar(ctx, 'bo', { x: 1478, y: 560 + (1 - up) * 300, s: .42, expr: k >= CD ? 'joy' : 'happy', look: [-1, 0], noShadow: true, hl: [-120, -200], hr: [110, -230] });
      ctx.save(); ctx.translate(960, 262 + (1 - up) * 300); rr(ctx, -70, -100, 140, 200, 12); inkFill(ctx, '#ffffff', 6); ['#ff3d5a', '#3a86ff', '#ff3d5a'].forEach((c, j) => { rr(ctx, -50, -80 + j * 58, 100, 42, 6); inkFill(ctx, c, 4); }); ctx.restore();
    });
  }
  // puzzle 6: a wall of 100 doors; one gold door with a star (column 7, row 6)
  const GC = 10, GR = 10, GW = 100, GH = 62, GX = BX0 + (BW - GC * GW) / 2, GYB = BY0 + 30, GOLD = [6, 5];
  function p6(ctx, t, t0) {
    hallBg(ctx, t, { pan: t0 * 30 });
    const k = t - t0, ans = k >= CD;
    if (k >= 17) {
      // zoom into the gold door: it grows to full size and swings open
      const z = E.inOut(prog(t, t0 + 17, t0 + 20.5));
      const x = lerp(GX + GOLD[0] * GW + GW / 2, 960, z), y = lerp(GYB + GOLD[1] * GH + GH, 900, z), w = lerp(60, 380, z), h = lerp(50, 720, z);
      door(ctx, x, y, w, h, '#ffd23f', k >= 20.5 ? E.out(prog(t, t0 + 20.5, t0 + 21.6)) : 0, { inside: glowIn });
      if (z > .9) emo(ctx, '⭐', x, y - h * .78, 90);
      drawChar(ctx, 'pip', { x: 360, y: GY, s: .85, expr: 'joy', look: [1, -.3], mouth: talk('pip'), hl: [-180, -300], hr: [180, -300] });
      return drawBubbles(ctx);
    }
    board(ctx, t, t0, '#f4f8ff');
    for (let r = 0; r < GR; r++) for (let c = 0; c < GC; c++) {
      const gold = c === GOLD[0] && r === GOLD[1], x = GX + c * GW + GW / 2, y = GYB + r * GH + GH;
      const col = gold ? '#ffd23f' : DCOL[Math.floor(hash(r * 13 + c * 7 + 3) * 4)];
      rr(ctx, x - 22, y - 54, 44, 52, 4); inkFill(ctx, col, 4); ell(ctx, x + 12, y - 26, 4, 4); ctx.fillStyle = '#ffd23f'; ctx.fill();
      if (gold) emo(ctx, '⭐', x, y - 40, 18);
    }
    if (ans) { const gx = GX + GOLD[0] * GW + GW / 2, gy = GYB + GOLD[1] * GH + GH - 28; const p = E.back(prog(t, t0 + CD, t0 + CD + .4)); ctx.save(); ctx.translate(gx, gy); ctx.scale(p, p); ell(ctx, 0, 0, 64, 64); ctx.lineWidth = 12; ctx.strokeStyle = '#2bd47d'; ctx.stroke(); ctx.restore();
      for (let i = 0; i < 6; i++) { const a = t * 2 + i; emo(ctx, '✨', gx + Math.cos(a) * 90, gy + Math.sin(a) * 90, 36); } }
    boardEnd(ctx);
    pipThink(ctx, t, t0); countdown(ctx, t, t0);
    label(ctx, 'Find the gold door! 🌟', 960, 90, '#ff9f1c', t0 + .4, 52);
    drawBubbles(ctx);
  }

  function home(ctx, t) {
    // behind the gold door: a cosy room. Mochi sits on the controller and won't move; Pip gives her a toy wand,
    // they both play, and Bo walks in with a second controller: player 2.
    bgRoom(ctx, { wall: '#ffe28a', wall2: '#ffd86b', floor: '#c98a5a', floorY: 790, window: 1500 });
    rr(ctx, 1080, 420, 380, 230, 16); inkFill(ctx, '#2b2842', 8); rr(ctx, 1100, 440, 340, 190, 8); ctx.fillStyle = t >= 173.6 ? `hsl(${(t * 120) % 360},80%,65%)` : '#3a3f5c'; ctx.fill();
    const toy = t >= 166, play = t >= 167;
    const mx = play ? 860 + Math.sin(t * 3) * 120 : 860;
    if (!play) controller(ctx, 860, GY - 10, .8);
    drawChar(ctx, 'mochi', { x: mx, y: play ? GY - Math.abs(Math.sin(t * 6)) * 120 : GY - 30, s: .6, expr: play ? 'happy' : t >= 162 ? 'smug' : 'meh', look: [-1, -.2], noShadow: play });
    const inDoor = prog(t, HOME, HOME + 1.8);
    const px = lerp(-200, 460, E.out(inDoor));
    drawChar(ctx, 'pip', { x: px, y: GY, s: .9, expr: t >= 176.4 ? 'laugh' : play ? 'joy' : t >= 164 ? 'question' : 'happy', look: [1, -.1], mouth: talk('pip'), step: inDoor < 1 ? t * 5 : 0,
      held: t >= 173.6 ? (c, a, b) => controller(c, b[0], b[1] - 10, .7) : null,
      hl: [-150, -170], hr: toy && t < 173.6 ? [200 + Math.sin(t * 3) * 40, -330] : [150, -170] });
    if (toy && t < 173.6) { const hx = px + 200 * .9 + Math.sin(t * 3) * 36, hy = GY - 330 * .9; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(hx + 120, hy - 60, mx, GY - 260 - Math.abs(Math.sin(t * 6)) * 60); inkLine(ctx, 5, '#5b6b84'); emo(ctx, '🪶', mx, GY - 250 - Math.abs(Math.sin(t * 6)) * 60, 60); }
    if (t >= 172.8) { const bx = lerp(2100, 1560, E.out(prog(t, 172.8, 174))); drawChar(ctx, 'bo', { x: bx, y: GY, s: .9, expr: t >= 176.8 ? 'laugh' : 'happy', look: [-1, -.1], mouth: talk('bo'), step: t < 174 ? t * 5 : 0, held: (c, a, b) => controller(c, b[0], b[1] - 10, .7), hl: [-150, -170], hr: [150, -170] }); }
    if (t >= 167 && t < 172) label(ctx, 'Your turn, Mochi! 🐱', 960, 140, '#ff5fa2', 167.2, 54);
    if (t >= 174.4 && t < 184) label(ctx, 'Player 2! 🎮', 960, 140, '#3a86ff', 174.4, 56);
    drawBubbles(ctx);
  }

  function endCard(ctx, t) {
    bgStripes(ctx, '#ff5fa2', '#f04f93', t);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', END + .2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', END + 1.0, 360, 80);
    drawBubbles(ctx);
  }

  const PZ = [p1, p2, p3, p4, p5, p6];
  window.EPISODE = { id: 'lf16', size: 'landscape', title: 'Pip vs 100 Doors! Which One Is Safe? 🚪', duration: DUR, thumbT: 9.0, lines, sfx, music,
    thumb: { bg: ['#7b2ff7', '#ffd23f'], cx: 700, cy: 620, text: '100 Doors!', textPos: 'tl',
      draw(ctx) {
        // a fan of doors behind Pip on the right, Pip big and front-facing on the left
        for (let i = 0; i < 6; i++) { const x = 1880 - i * 150, s = 1 - i * .1; door(ctx, x, 760 - i * 30, 200 * s, 420 * s, DCOL[i % 5], i === 2 ? .6 : 0, { label: [100, 99, 37, 12, 7, 1][i], inside: glowIn }); }
        drawChar(ctx, 'pip', { x: 720, y: 1180, s: 2.3, expr: 'shock', look: [0, 0], hl: [-170, -330], hr: [170, -330] });
        emo(ctx, '❓', 1130, 430, 150, .2);
      } },
    draw(ctx, t) {
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake: P.slice(0, 5).some(t0 => t >= t0 + CD + 2.6 && t < t0 + CD + 2.9) ? 10 : 0 }, () => {
        if (t < P[0]) coldOpen(ctx, t);
        else if (t < HOME) { let i = 0; while (i + 1 < P.length && t >= P[i + 1]) i++; PZ[i](ctx, t, P[i]); }
        else if (t < END) home(ctx, t);
        else endCard(ctx, t);
      });
      for (const tc of [4.8, ...P, HOME, END]) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
