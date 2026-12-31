// LF17 — Pip and the Super Magnet (original 16:9 long-form episode, L1, series-style title, ~3:00, genre: gadget)
// Cold open: Pip opens a box with a big red SUPER MAGNET, and a spoon flies across the room and sticks to it before the
// title is gone. Keys, coins, a toy car and a fork follow. Pip turns the dial to MAX: pots and pans fly out of the kitchen
// into a huge clanking ball, the magnet drags Pip across the floor and SLAMS him onto the fridge. Mochi's bell collar
// pulls her up next to him; Bo tries to pull Pip off and gets stuck by his watch; Mom's shadow looks in. Mochi paws the
// dial to OFF and everything crashes to the floor. Pip uses the magnet on LOW to pick up every spoon in seconds, Bo finds
// his lost toy robot under the couch, and they end with a magnet fishing game where Mochi catches the biggest fish.
// Value beat (BIBLE rule 7): powerful tools need care, and used kindly they help everyone.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 220) => ({ text, x, y, w, h: 160, tx, ty });
  const GY = 900, FY = 760, DUR = 180;
  const S = { open: 0, max: 20, drag: 42, fridge: 64, bo: 86, off: 108, clean: 128, fish: 148, end: 174 };
  const FX = 1640; // the fridge

  const lines = [
    L('pip', 0.4, .6, 'happy'), L('pip', 2.0, .5, 'shock'), L('pip', 4.6, .7, 'laugh'), L('pip', 9.0, .6, 'joy'), L('mochi', 12.6, .5, 'meow'), L('pip', 16.4, .7, 'laugh'),
    L('pip', 22.4, .6, 'question'), L('pip', 27.0, .6, 'evil'), L('pip', 31.6, .6, 'shock'), L('pip', 36.6, .7, 'nervous'),
    L('pip', 44.4, .7, 'scream'), L('pip', 50.0, .6, 'nervous'), L('pip', 56.4, .8, 'scream'), L('mochi', 60.0, .5, 'meow'),
    L('pip', 66.4, .6, 'nervous'), L('mochi', 70.4, .6, 'angry'), L('pip', 74.0, .6, 'sad'), L('mochi', 79.0, .5, 'evil'),
    L('bo', 88.6, .8, 'laugh'), L('bo', 93.0, .6, 'focus'), L('bo', 97.4, .7, 'shock'), L('pip', 98.0, .6, 'laugh'), L('pip', 102.4, .5, 'nervous'), L('bo', 102.6, .5, 'nervous'),
    L('mochi', 110.0, .6, 'meow'), L('pip', 114.6, .5, 'whisper'), L('mochi', 116.0, .5, 'purr'), L('pip', 119.0, .6, 'scream'), L('bo', 119.2, .6, 'scream'), L('pip', 123.0, .9, 'laugh'),
    L('pip', 130.0, .6, 'happy'), L('pip', 136.0, .6, 'joy'), L('bo', 140.0, .6, 'shock'), L('bo', 143.0, .8, 'joy', B('🤖💛', 1300, 330, 1340, 480)),
    L('pip', 150.4, .6, 'happy'), L('bo', 155.0, .6, 'happy'), L('mochi', 162.0, .6, 'meow'), L('pip', 166.0, .7, 'shock'), L('bo', 166.2, .7, 'shock'), L('pip', 168.6, .9, 'laugh'), L('mochi', 170.0, .6, 'purr'),
    L('pip', 175.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 175.6, .6, 'happy'), L('mochi', 176.2, .6, 'meow'),
  ];
  const CLANK = (t, p = 1) => ({ t, name: 'clicks', p });
  const sfx = [
    { t: 0.2, name: 'scratch' }, { t: 0.9, name: 'sparkle' }, { t: 1.6, name: 'whoosh', p: 1.6 }, CLANK(2.0), { t: 4.0, name: 'whoosh', p: 1.5 }, CLANK(4.4), { t: 6.6, name: 'whoosh', p: 1.4 }, CLANK(7.0, 1.2),
    { t: 9.6, name: 'zip', p: 1.3 }, CLANK(10.2, .9), { t: 12.4, name: 'tiptoe' }, { t: 13.6, name: 'whoosh', p: 1.6 }, CLANK(14.0, 1.3), { t: 16.4, name: 'rimshot' },
    { t: 19.8, name: 'whoosh' }, { t: 24.0, name: 'switch' }, { t: 26.0, name: 'switch' }, { t: 28.0, name: 'magic' }, { t: 28.2, name: 'zoom' }, ...[30, 31, 32, 33, 34, 35].map((t, i) => CLANK(t, .7 + i * .06)), { t: 36.2, name: 'heartbeat' },
    { t: 41.8, name: 'whoosh' }, { t: 43.0, name: 'zoom' }, ...[44, 45, 46, 47, 48].map(t => ({ t, name: 'crash', p: 1.3 })), { t: 50.0, name: 'zip', p: .8 }, { t: 53.0, name: 'zoom', p: .9 }, { t: 56.0, name: 'zip', p: .7 }, { t: 60.4, name: 'whoosh', p: .7 },
    { t: 63.8, name: 'whoosh' }, { t: 64.4, name: 'slam' }, { t: 64.6, name: 'crash' }, { t: 68.0, name: 'ding', p: 1.6 }, { t: 69.2, name: 'zip', p: 1.6 }, { t: 70.0, name: 'thud', p: 1.3 }, { t: 74.6, name: 'trombone', p: 1.2 }, ...[77, 78, 79].map(t => ({ t, name: 'whoosh', p: 1.5 })),
    { t: 85.8, name: 'whoosh' }, { t: 86.4, name: 'creak' }, { t: 88.6, name: 'rimshot' }, ...[92, 93, 94, 95].map(t => ({ t, name: 'creak', p: 1.2 })), { t: 96.6, name: 'zip', p: .7 }, { t: 97.0, name: 'slam' }, { t: 101.4, name: 'creak', p: .8 }, { t: 102.0, name: 'heartbeat' },
    { t: 107.8, name: 'whoosh' }, { t: 112.0, name: 'tiptoe' }, { t: 115.0, name: 'switch' }, { t: 116.0, name: 'bloop_down' }, { t: 117.0, name: 'crash', p: .9 }, { t: 117.4, name: 'crash', p: 1.2 }, { t: 118.0, name: 'thud' }, { t: 120.0, name: 'thud', p: .8 }, { t: 123.0, name: 'rimshot' },
    { t: 127.8, name: 'whoosh' }, ...Array.from({ length: 8 }, (_, i) => CLANK(131 + i * .5, 1 + i * .04)), { t: 136.0, name: 'ding' }, { t: 139.0, name: 'zip' }, { t: 140.0, name: 'clicks', p: .8 }, { t: 141.0, name: 'magic' }, { t: 143.0, name: 'sparkle' },
    { t: 147.8, name: 'whoosh' }, { t: 152.0, name: 'bloop_up' }, { t: 156.0, name: 'pop' }, { t: 160.0, name: 'pop', p: 1.2 }, { t: 163.0, name: 'drumroll', dur: 1.2 }, { t: 165.4, name: 'zoom' }, { t: 166.0, name: 'boing', p: .8 }, { t: 168.6, name: 'rimshot' },
    { t: 173.8, name: 'whoosh' }, { t: 174.4, name: 'sparkle' }, { t: 178.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 120, seed: 1717, sections: [
    { t0: 0, t1: S.max, gain: .85 }, { t0: S.max, t1: S.drag, style: 'quirky', gain: .8 }, { t0: S.drag, t1: S.fridge, tempo: 1.3, gain: .95 }, { t0: S.fridge, t1: S.off, style: 'sneaky', gain: .6 },
    { t0: S.off, t1: S.clean, style: 'quirky', gain: .85 }, { t0: S.clean, t1: DUR, gain: .9 }] };

  // ---------- helpers ----------
  function room(ctx, t, o = {}) {
    bgRoom(ctx, { wall: '#ffb4a2', wall2: '#ffa08a', floor: '#c98a5b', floorY: FY, poster: 260, window: 900 });
    // kitchen corner: counter with pots on the right of the fridge, shelf of pans
    rr(ctx, 1830, 520, 200, 240, 8); inkFill(ctx, '#e8d8c0', 8);
    fridge(ctx, FX, FY, o.fridgeMagnets !== false);
    rr(ctx, 60, 600, 300, 24, 6); inkFill(ctx, '#a0663e', 6);
  }
  function fridge(ctx, x, y, mags = true) {
    rr(ctx, x - 150, y - 560, 300, 560, 24); inkFill(ctx, '#f4f8ff', 8);
    ctx.beginPath(); ctx.moveTo(x - 150, y - 360); ctx.lineTo(x + 150, y - 360); inkLine(ctx, 6);
    for (const yy of [y - 460, y - 240]) { rr(ctx, x - 120, yy - 40, 16, 80, 6); inkFill(ctx, '#b8c2cc', 5); }
    if (mags) { emo(ctx, '🍕', x + 60, y - 480, 46); emo(ctx, '⭐', x - 20, y - 430, 40); emo(ctx, '🍎', x + 70, y - 260, 46); }
  }
  function magnet(ctx, x, y, s = 1, rot = 0, glow = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    if (glow > 0) for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(0, -96, 60 + i * 30 + (T * 120 % 30), Math.PI * 1.15, Math.PI * 1.85); inkLine(ctx, 6, `rgba(255,225,77,${glow * (.8 - i * .25)})`); }
    ctx.beginPath(); ctx.arc(0, 0, 70, Math.PI, 0, false); ctx.lineTo(70, -96 + 96); ctx.lineWidth = 52; ctx.strokeStyle = INK; ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.moveTo(-70, -90); ctx.lineTo(-70, 0); ctx.arc(0, 0, 70, Math.PI, 0, true); ctx.lineTo(70, -90); ctx.lineWidth = 58; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 44; ctx.strokeStyle = '#ff3d5a'; ctx.stroke();
    for (const sx of [-70, 70]) { rr(ctx, sx - 26, -128, 52, 40, 6); inkFill(ctx, '#d9e2ec', 6); }
    ctx.restore();
  }
  // metal things
  function item(ctx, kind, x, y, s = 1, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    if (kind === 'spoon') { rr(ctx, -6, -10, 12, 80, 6); inkFill(ctx, '#cfd8e3', 4); ell(ctx, 0, -24, 22, 30); inkFill(ctx, '#e4ebf3', 5); }
    else if (kind === 'fork') { rr(ctx, -6, -10, 12, 80, 6); inkFill(ctx, '#cfd8e3', 4); for (const dx of [-14, -4, 6, 16]) { rr(ctx, dx - 3, -54, 6, 46, 3); inkFill(ctx, '#cfd8e3', 3); } }
    else if (kind === 'coin') { ell(ctx, 0, 0, 22, 22); inkFill(ctx, '#ffd23f', 5); }
    else if (kind === 'keys') { ell(ctx, 0, 0, 18, 18); inkLine(ctx, 7, '#b8c2cc'); rr(ctx, 10, -6, 54, 12, 4); inkFill(ctx, '#ffd23f', 4); rr(ctx, -60, 4, 50, 12, 4); inkFill(ctx, '#cfd8e3', 4); }
    else if (kind === 'car') { rr(ctx, -50, -30, 100, 40, 12); inkFill(ctx, '#3a86ff', 5); for (const dx of [-28, 28]) { ell(ctx, dx, 12, 14, 14); inkFill(ctx, INK, 3); } }
    else if (kind === 'pan') { ell(ctx, 0, 0, 70, 70); inkFill(ctx, '#5b6b84', 7); ell(ctx, 0, 0, 52, 52); ctx.fillStyle = '#3e4a5e'; ctx.fill(); rr(ctx, 60, -10, 90, 20, 8); inkFill(ctx, INK, 4); }
    else if (kind === 'pot') { rr(ctx, -70, -50, 140, 100, 20); inkFill(ctx, '#b8c2cc', 7); rr(ctx, -84, -60, 168, 22, 8); inkFill(ctx, '#d9e2ec', 6); for (const sx of [-1, 1]) { rr(ctx, sx * 84 - 12, -34, 24, 16, 6); inkFill(ctx, INK, 3); } }
    else if (kind === 'robot') { rr(ctx, -40, -60, 80, 90, 14); inkFill(ctx, '#9ad1d4', 6); rr(ctx, -30, -110, 60, 50, 12); inkFill(ctx, '#9ad1d4', 6); for (const dx of [-12, 12]) { ell(ctx, dx, -86, 7, 7); ctx.fillStyle = INK; ctx.fill(); } }
    ctx.restore();
  }
  // a thing that flies from (x0,y0) at t0 and sticks to the magnet tip (tx,ty) at t0+d, then rides along at offset (ox,oy)
  function fly(ctx, t, kind, x0, y0, t0, d, tx, ty, ox, oy, s = 1, rot = 0) {
    if (t < t0) { item(ctx, kind, x0, y0, s, rot); return; }
    const u = E.in(Math.min(1, (t - t0) / d));
    item(ctx, kind, lerp(x0, tx + ox, u), lerp(y0, ty + oy, u) - Math.sin(u * Math.PI) * 60, s, rot + u * 3);
  }
  // Pip holding the magnet out; returns the magnet tip in world coordinates
  function pipMag(ctx, t, x, y, s, o = {}) {
    const hr = o.hr || [210, -230], mx = x + hr[0] * s, my = y + hr[1] * s;
    drawChar(ctx, 'pip', { x, y, s, expr: o.expr || 'happy', look: o.look || [1, -.1], mouth: talk('pip'), step: o.step || 0, tilt: o.tilt || 0, sweat: o.sweat || 0, hl: o.hl || [-150, -160], hr,
      heldFront: (c, a, b) => magnet(c, b[0] + 70, b[1], .9, Math.PI / 2, o.glow || 0) });
    return [mx + (70 + 120) * s, my];
  }

  // ---------- scenes ----------
  function open(ctx, t) {
    room(ctx, t);
    // the box with the lid off
    rr(ctx, 260, 780, 220, 140, 10); inkFill(ctx, '#ffd23f', 8); txt(ctx, 'SUPER', 370, 830, 40, { stroke: 0, col: '#ff3d5a' });
    const pt = pipMag(ctx, t, 640, GY, .95, { expr: t < 1.6 ? 'happy' : t < 2.8 ? 'shock' : 'joy', glow: .3 });
    const [tx, ty] = pt;
    // spoon from the table at the window, keys from the hook, coins from a jar, the toy car, a fork
    fly(ctx, t, 'spoon', 1220, 720, 1.6, .5, tx, ty, 0, -30, 1, 1.2);
    fly(ctx, t, 'keys', 1400, 380, 4.0, .5, tx, ty, 20, 20);
    for (let i = 0; i < 4; i++) fly(ctx, t, 'coin', 1500 + i * 30, 740, 6.6 + i * .1, .5, tx, ty, -20 + i * 14, 40 + i * 8);
    fly(ctx, t, 'car', 1300, 880, 9.6, .7, tx, ty, 40, -50, .8);
    if (t >= 12 && t < 14) drawChar(ctx, 'mochi', { x: 1200, y: GY, s: .55, expr: 'meh', look: [-1, 0] });
    fly(ctx, t, 'fork', 1260, 820, 13.6, .45, tx, ty, -30, 60, 1, .5);
    if (t >= 14 && t < 20) drawChar(ctx, 'mochi', { x: 1200, y: GY - Math.sin(prog(t, 14, 14.6) * Math.PI) * 200, s: .55, expr: 'shock', look: [-1, 0] });
    if (t >= 2.0 && t < 2.5) mark(ctx, '!', 620, 520, 110, 2.0, '#ffe14d', .2);
    if (t >= .6 && t < 3.0) label(ctx, 'Pip and the Super Magnet 🧲', 960, 120, '#ff3d5a', .6, 56);
    if (t >= 16 && t < 19.6) label(ctx, 'It works! 🧲', 960, 120, '#3a86ff', 16.2, 54);
    drawBubbles(ctx);
  }
  function stuckBall(ctx, t, tx, ty, n) { // the growing ball of metal things around the magnet tip
    const kinds = ['spoon', 'fork', 'pan', 'pot', 'coin', 'keys', 'spoon', 'pan', 'fork', 'pot', 'car', 'coin'];
    for (let i = 0; i < n; i++) { const a = i * 2.4, r = 40 + (i % 4) * 26; item(ctx, kinds[i % kinds.length], tx + Math.cos(a) * r, ty + Math.sin(a) * r * .8, kinds[i % kinds.length] === 'pan' || kinds[i % kinds.length] === 'pot' ? .6 : .9, a); }
  }
  function max(ctx, t) {
    room(ctx, t);
    // the dial on the magnet's box: LOW ... MAX
    const d = t < 24 ? 0 : t < 26 ? .5 : 1;
    ctx.save(); ctx.translate(380, 520); ell(ctx, 0, 0, 90, 90); inkFill(ctx, '#ffffff', 8); txt(ctx, 'MAX', 0, -40, 34, { stroke: 0, col: '#ff3d5a' }); txt(ctx, 'LOW', 0, 50, 30, { stroke: 0, col: '#2b8a3e' });
    ctx.rotate(-Math.PI / 2 + d * Math.PI * .8 + (t >= 28 ? Math.sin(t * 40) * .05 : 0)); rr(ctx, -8, -76, 16, 80, 6); inkFill(ctx, '#ff3d5a', 4); ctx.restore();
    const [tx, ty] = pipMag(ctx, t, 640, GY, .95, { expr: t < 26 ? 'question' : t < 30 ? 'joy' : t < 34 ? 'shock' : 'nervous', glow: t >= 28 ? 1 : .3, sweat: t >= 34 ? 1 : 0, hl: t < 26 ? [-200, -330] : [-150, -160] });
    stuckBall(ctx, t, tx, ty, 5);
    // more things whoosh in from the kitchen, one each second after MAX
    const ks = ['spoon', 'fork', 'spoon', 'keys', 'fork', 'coin', 'spoon', 'fork'];
    ks.forEach((k, i) => { const t0 = 29.6 + i * .8; if (t >= t0) fly(ctx, t, k, 1900, 560, t0, .5, tx, ty, Math.cos(i * 2.1) * 90, Math.sin(i * 2.1) * 70, .9, i); });
    if (t >= 29 && t < 34) speedLines(ctx, 1400, 600, -1, t);
    if (t >= 28.2 && t < 32) label(ctx, 'MAX POWER! ⚡', 960, 120, '#ff9f1c', 28.2, 56);
    if (t >= 36) label(ctx, 'Uh-oh… 😬', 960, 120, '#9b5de5', 36.2, 54);
    drawBubbles(ctx);
  }
  function drag(ctx, t) {
    // pots and pans fly out of the kitchen and the magnet drags Pip across the floor toward the fridge
    room(ctx, t);
    const sl = t < 50 ? 0 : E.inOut(prog(t, 50, 62));
    const x = lerp(300, 1180, sl), wob = Math.sin(t * 14) * 8;
    const [tx, ty] = pipMag(ctx, t, x, GY, .95, { expr: t < 50 ? 'shock' : 'scream' === 'x' ? 'shock' : 'nervous', glow: 1, tilt: t >= 50 ? .25 + wob * .01 : .1, sweat: 1, hl: [-220, -60], step: t >= 50 ? t * 3 : 0 });
    const n = Math.min(16, 7 + Math.floor(Math.max(0, t - 43) * 1.4));
    stuckBall(ctx, t, tx, ty, n);
    ['pot', 'pan', 'pot', 'pan', 'pan'].forEach((k, i) => { const t0 = 43.4 + i; if (t >= t0 && t < t0 + .7) fly(ctx, t, k, 1930, 600, t0, .6, tx, ty, 0, 0, .7, i); });
    if (t >= 50) { speedLines(ctx, x - 300, GY - 140, -1, t); for (let i = 0; i < 4; i++) emo(ctx, '💨', x - 220 - i * 60, GY - 20, 50, 0, .7); }
    if (t >= 44 && t < 48) label(ctx, 'Too strong!! 😱', 960, 120, '#ff3d5a', 44.2, 56);
    if (t >= 58) drawChar(ctx, 'mochi', { x: 560, y: GY, s: .55, expr: 'shock', look: [1, 0] });
    drawBubbles(ctx);
  }
  // Pip flat on the fridge door, the ball of metal around him; Mochi stuck by her bell collar
  function onFridge(ctx, t, o = {}) {
    const px = FX - 60, py = FY - 60;
    magnet(ctx, FX + 90, 430, .7, 0, o.glow === undefined ? 1 : o.glow);
    if (o.ball !== false) stuckBall(ctx, t, FX + 70, 250, 14);
    drawChar(ctx, 'pip', { x: px, y: py, s: .8, expr: o.expr || 'nervous', look: [-1, 0], mouth: talk('pip'), noShadow: true, tilt: 0, hl: [-200, -260], hr: [187, -250], sweat: o.sweat || 0 });
    if (o.mochi) drawChar(ctx, 'mochi', { x: FX + 100, y: FY - 70, s: .5, expr: o.mochiExpr || 'angry', look: [-1, 0], noShadow: true });
    if (o.mochi) { ell(ctx, FX + 100, FY - 120, 16, 16); inkFill(ctx, '#ffd23f', 5); }
    return [px, py];
  }
  function fridgeScene(ctx, t) {
    room(ctx, t, { fridgeMagnets: false });
    const slam = t < 64.6;
    if (slam) { const x = lerp(1180, FX - 40, prog(t, 64, 64.5)); pipMag(ctx, t, x, GY, .9, { expr: 'shock', glow: 1, tilt: .3 }); }
    else {
      const mochiUp = t >= 69.2;
      onFridge(ctx, t, { mochi: mochiUp, mochiExpr: t < 72 ? 'shock' : 'angry', sweat: 1 });
      if (!mochiUp) drawChar(ctx, 'mochi', { x: lerp(900, FX + 100, prog(t, 67.8, 69.2)), y: lerp(GY, FY - 70, prog(t, 68.6, 69.2)), s: .5, expr: 'shock', look: [1, 0] });
      // the fridge magnets fly onto the big magnet too
      [['🍕', FX + 60, FY - 480], ['⭐', FX - 20, FY - 430], ['🍎', FX + 70, FY - 260]].forEach(([e, x, y], i) => { const t0 = 76.8 + i; const u = E.in(prog(t, t0, t0 + .5)); if (t < 84) emo(ctx, e, lerp(x, FX + 60 + (i - 1) * 50, u), lerp(y, FY - 540, u), 46); });
      if (t >= 64.6 && t < 65.2) for (let i = 0; i < 8; i++) emo(ctx, '💥', FX - 200 + i * 60, FY - 400 + (i % 2) * 80, 50);
    }
    if (t >= 72 && t < 80) label(ctx, 'Stuck! 🧲', 960, 120, '#ff3d5a', 72.2, 56);
    drawBubbles(ctx);
  }
  function boScene(ctx, t) {
    room(ctx, t, { fridgeMagnets: false });
    const stuck = t >= 97;
    const [px, py] = onFridge(ctx, t, { mochi: true, expr: t >= 98 && t < 101 ? 'laugh' : 'nervous', sweat: 1 });
    const bx = t < 87.4 ? lerp(-200, 1000, prog(t, 86, 87.4)) : stuck ? FX - 280 : 1180 + Math.sin(t * 8) * (t >= 92 ? 20 : 0);
    const by = stuck ? FY - 30 : GY;
    drawChar(ctx, 'bo', { x: bx, y: by, s: .85, expr: t < 92 ? 'laugh' : t < 97 ? 'focus' : t < 101 ? 'shock' : 'nervous', look: [1, 0], mouth: talk('bo'), step: t < 87.4 ? t * 5 : 0, noShadow: stuck, tilt: stuck ? -.2 : t >= 92 ? -.15 : 0,
      hl: t >= 92 ? [220, -230] : [-150, -160], hr: t >= 92 ? [250, -200] : [150, -160], sweat: t >= 92 ? 1 : 0 });
    if (t >= 92 && t < 97) { ctx.beginPath(); ctx.moveTo(bx + 230 * .85, by - 210 * .85); ctx.lineTo(px - 150, py - 180); inkLine(ctx, 0); }
    if (stuck) { ell(ctx, bx + 250 * .85, by - 200 * .85, 18, 14); inkFill(ctx, '#cfd8e3', 5); }
    // Mom's shadow looks in through the doorway (uh-oh), then leaves
    if (t >= 101 && t < 106.6) { const u = Math.min(prog(t, 101, 101.6), 1 - prog(t, 106, 106.6)); drawChar(ctx, 'mom', { x: lerp(-260, 200, u), y: GY, s: .8, look: [1, .2] }); }
    if (t >= 97.2 && t < 101) label(ctx, 'Bo too?! 😂', 960, 120, '#3a86ff', 97.2, 56);
    drawBubbles(ctx);
  }
  function offScene(ctx, t) {
    room(ctx, t, { fridgeMagnets: false });
    const off = t >= 116, fall = prog(t, 116, 117.2);
    if (!off) {
      onFridge(ctx, t, { mochi: true, mochiExpr: t < 112 ? 'angry' : 'smug', sweat: 1, expr: t >= 114 ? 'question' : 'nervous' });
      drawChar(ctx, 'bo', { x: FX - 280, y: FY - 30, s: .85, expr: 'nervous', look: [1, 0], noShadow: true, tilt: -.2, hl: [-150, -160], hr: [250, -200] });
      // the dial is on the magnet: Mochi stretches a paw to it
      if (t >= 112) { const u = prog(t, 112, 115); ctx.beginPath(); ctx.moveTo(FX + 120, FY - 110); ctx.lineTo(lerp(FX + 120, FX + 70, u), lerp(FY - 110, FY - 340, u)); inkLine(ctx, 14, '#c6b6f6'); }
      if (t >= 115 && t < 116) label(ctx, 'OFF! 👆', 960, 120, '#2bd47d', 115, 56);
    } else {
      // everything drops: a heap on the floor; Pip, Bo and Mochi land on top, laughing
      const ky = (y0) => lerp(y0, GY - 20, E.bounce ? E.bounce(fall) : E.out(fall));
      const kinds = ['pot', 'pan', 'spoon', 'fork', 'coin', 'keys', 'car', 'pan', 'pot', 'spoon', 'fork', 'coin', 'spoon', 'fork'];
      kinds.forEach((k, i) => item(ctx, k, FX - 260 + (i % 7) * 70, ky(FY - 460 + (i % 3) * 30) - Math.floor(i / 7) * 50, k === 'pot' || k === 'pan' ? .6 : .9, i * 1.3));
      magnet(ctx, FX - 380, ky(FY - 420) - 20, .7, .6, 0);
      const land = t >= 118;
      drawChar(ctx, 'pip', { x: FX - 180, y: land ? GY - 70 : ky(FY - 200), s: .8, expr: t >= 122.6 ? 'laugh' : t >= 119 ? 'shock' : 'nervous', look: [0, -.2], mouth: talk('pip'), noShadow: true, hl: [-200, -300], hr: [200, -300] });
      drawChar(ctx, 'bo', { x: FX - 420, y: land ? GY - 40 : ky(FY - 120), s: .82, expr: t >= 122.6 ? 'laugh' : 'shock', look: [1, -.2], mouth: talk('bo'), noShadow: true, hl: [-200, -300], hr: [200, -300] });
      drawChar(ctx, 'mochi', { x: FX + 40, y: GY, s: .5, expr: t >= 120 ? 'smug' : 'shock', look: [-1, 0] });
      if (t >= 117 && t < 117.6) for (let i = 0; i < 6; i++) emo(ctx, '💥', FX - 400 + i * 90, GY - 80 - (i % 2) * 60, 56);
    }
    drawBubbles(ctx);
  }
  function clean(ctx, t) {
    // LOW power: Pip sweeps the magnet over the floor and every spoon jumps up in a line; Bo checks under the couch
    room(ctx, t);
    rr(ctx, 1080, 760, 520, 120, 36); inkFill(ctx, '#7a9cff', 8); rr(ctx, 1080, 700, 90, 180, 30); inkFill(ctx, '#6b8cf0', 8); rr(ctx, 1510, 700, 90, 180, 30); inkFill(ctx, '#6b8cf0', 8);
    const sweep = prog(t, 130, 136), px = lerp(240, 820, sweep);
    const [tx, ty] = pipMag(ctx, t, px, GY, .9, { expr: t >= 136 ? 'joy' : 'focus', glow: .4, hr: [210, -60], step: sweep > 0 && sweep < 1 ? t * 4 : 0 });
    for (let i = 0; i < 12; i++) { const x0 = 300 + i * 50, picked = px + 200 > x0 && t >= 130; if (!picked) item(ctx, i % 2 ? 'fork' : 'spoon', x0, GY - 10, .8, Math.PI / 2); else item(ctx, i % 2 ? 'fork' : 'spoon', tx + Math.cos(i * 2) * 40, ty - 20 - (i % 4) * 14, .7, i); }
    // Bo takes the magnet at 138 and slides it under the couch: his lost toy robot comes out
    if (t >= 138) {
      drawChar(ctx, 'bo', { x: 1720, y: GY, s: .85, expr: t >= 140 ? 'joy' : 'focus', look: [-1, .2], mouth: talk('bo'), hl: [-260, -40], hr: [150, -160] });
      magnet(ctx, 1500, GY - 40, .5, -Math.PI / 2, .3);
      const u = E.out(prog(t, 139, 140.4)); item(ctx, 'robot', lerp(1300, 1460, u), GY - 20 - Math.sin(u * Math.PI) * 120, .9, 0);
      if (t >= 141) for (let i = 0; i < 3; i++) { const q = (t * .8 + i / 3) % 1; emo(ctx, '💛', 1600 + (i - 1) * 60, 560 - q * 160, 50, 0, 1 - q); }
    }
    if (t >= 130.4 && t < 136) label(ctx, 'LOW power ✨', 960, 120, '#2bd47d', 130.4, 54);
    if (t >= 141 && t < 147) label(ctx, 'Found it! 🤖', 960, 120, '#3a86ff', 141, 56);
    drawBubbles(ctx);
  }
  function fish(ctx, t) {
    // a magnet fishing game: paper fish with paper clips in a blue tub; Mochi hooks the biggest fish
    bgRoom(ctx, { wall: '#9fd8ff', wall2: '#8ccdf7', floor: '#c98a5b', floorY: FY, window: 1500 });
    rr(ctx, 560, 700, 800, 200, 60); inkFill(ctx, '#3a86ff', 10); rr(ctx, 590, 720, 740, 60, 30); ctx.fillStyle = '#7ec8ff'; ctx.fill();
    const fishC = ['#ff9f1c', '#2bd47d', '#ff5fa2', '#ffd23f'];
    const caught = [t >= 156, t >= 160, false, false];
    for (let i = 0; i < 4; i++) if (!caught[i]) { const x = 680 + i * 170 + Math.sin(t * 2 + i) * 20; ell(ctx, x, 750, 50, 26); inkFill(ctx, fishC[i], 6); ctx.beginPath(); ctx.moveTo(x - 50, 750); ctx.lineTo(x - 80, 730); ctx.lineTo(x - 80, 770); ctx.closePath(); inkFill(ctx, fishC[i], 5); }
    const rod = (x, y, dir, tipx, tipy, has) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tipx, tipy - 300); inkLine(ctx, 8, '#a0663e'); ctx.beginPath(); ctx.moveTo(tipx, tipy - 300); ctx.lineTo(tipx, tipy); inkLine(ctx, 3, '#5b6b84'); magnet(ctx, tipx, tipy + 30, .25, Math.PI, 0); if (has) { ell(ctx, tipx, tipy + 80, 50, 26); inkFill(ctx, has, 6); } };
    drawChar(ctx, 'pip', { x: 360, y: GY, s: .85, expr: t >= 168.6 ? 'laugh' : t >= 166 ? 'shock' : 'joy', look: [1, -.1], mouth: talk('pip'), hl: [-150, -160], hr: [180, -260] });
    rod(360 + 180 * .85, GY - 260 * .85, 1, 700 + Math.sin(t) * 30, t >= 156 && t < 158 ? 600 : 690, t >= 156 ? fishC[0] : null);
    drawChar(ctx, 'bo', { x: 1560, y: GY, s: .85, expr: t >= 168.6 ? 'laugh' : t >= 166 ? 'shock' : 'happy', look: [-1, -.1], mouth: talk('bo'), hl: [-180, -260], hr: [150, -160] });
    rod(1560 - 180 * .85, GY - 260 * .85, -1, 1220 + Math.sin(t * 1.2) * 30, t >= 160 && t < 162 ? 600 : 690, t >= 160 ? fishC[1] : null);
    // Mochi with a tiny rod pulls up a GIANT fish
    const big = prog(t, 165.4, 166.6);
    ctx.beginPath(); ctx.moveTo(1120, 600); ctx.lineTo(lerp(1000, 960, big), lerp(700, 330, E.back(big))); inkLine(ctx, 4, '#5b6b84');
    drawChar(ctx, 'mochi', { x: 1150, y: 706, s: .55, expr: t >= 166.6 ? 'smug' : 'focus', look: [0, .3], noShadow: true });
    if (t >= 163) { const y = lerp(760, 420, E.back(big)); ell(ctx, 900, y, 230 * (.4 + big * .6), 110 * (.4 + big * .6)); inkFill(ctx, '#9b5de5', 8); ell(ctx, 820, y - 20, 14, 14); ctx.fillStyle = INK; ctx.fill(); if (big > .9) emo(ctx, '⭐', 1000, y - 60, 60); }
    if (t >= 150 && t < 156) label(ctx, 'Magnet fishing! 🎣', 960, 120, '#ff9f1c', 150.2, 56);
    if (t >= 166.6 && t < 173.6) label(ctx, 'Mochi wins! 🏆', 960, 120, '#ff5fa2', 166.8, 56);
    drawBubbles(ctx);
  }
  function endCard(ctx, t) {
    bgStripes(ctx, '#ff3d5a', '#ee2f4c', t);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', S.end + .2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', S.end + 1.0, 360, 80);
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'lf17', size: 'landscape', title: 'Pip and the Super Magnet', duration: DUR, thumbT: 46.0, lines, sfx, music,
    thumb: { bg: ['#ff3d5a', '#ffd23f'], cx: 760, cy: 560, text: 'Super magnet!', textPos: 'tl',
      draw(ctx) {
        const [tx, ty] = pipMag(ctx, 46, 620, 1200, 2.0, { expr: 'shock', glow: 1, look: [0, 0], hl: [-180, -300], hr: [200, -330] });
        ['pot', 'pan', 'spoon', 'fork', 'pan', 'keys', 'spoon'].forEach((k, i) => item(ctx, k, tx + 80 + (i % 4) * 150, ty - 160 + Math.floor(i / 4) * 240 + (i % 2) * 40, k === 'pot' || k === 'pan' ? 1.1 : 1.6, i * .9));
      } },
    draw(ctx, t) {
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake: (t >= 64.4 && t < 64.8) || (t >= 117 && t < 117.5) ? 14 : (t >= 44 && t < 49 ? 4 : 0) }, () => {
        if (t < S.max) open(ctx, t);
        else if (t < S.drag) max(ctx, t);
        else if (t < S.fridge) drag(ctx, t);
        else if (t < S.bo) fridgeScene(ctx, t);
        else if (t < S.off) boScene(ctx, t);
        else if (t < S.clean) offScene(ctx, t);
        else if (t < S.fish) clean(ctx, t);
        else if (t < S.end) fish(ctx, t);
        else endCard(ctx, t);
      });
      for (const tc of [S.max, S.drag, S.fridge, S.bo, S.off, S.clean, S.fish, S.end]) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
