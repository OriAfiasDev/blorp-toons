// LF21 — Pip's Slime Keeps Growing! 🟢 (original 16:9 long-form episode, L1, problem-style title, ~3:00, genre: giant)
// Follow-up of lf14 (bubble gum, 261 views at 43 h, over twice the median original; RUNBOOK 5d 1f): the same shape,
// something small that grows out of control, a problem-first title with one emoji and a zoomed "Too big!" thumbnail.
// Cold open: Pip opens a MAGIC SLIME kit that says one drop of water, pours the whole cup, and the slime grows before
// the title is gone. It swallows his toys, fills his room, oozes down the hall into Bo's room, rolls after Mochi and
// sticks her paws, and bounces Bo right back when he pushes it. Mom's shadow looks in. Pip finds the SHRINK drops in
// the box, one drop at a time it shrinks back and lets the toys go, and the brothers share three little slime balls.
// Value beat (BIBLE rule 7): read the instructions, and fix your mess step by step.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 220) => ({ text, x, y, w, h: 160, tx, ty });
  const GY = 900, FY = 760, DUR = 180;
  const S = { room: 0, grow: 20, hall: 44, chase: 66, bo: 88, idea: 108, shrink: 128, play: 148, end: 174 };
  const SL = '#7bdc5c', SL2 = '#5cc13d';

  const lines = [
    L('pip', 0.4, .6, 'happy'), L('pip', 2.6, .5, 'shock'), L('pip', 5.0, .7, 'laugh'), L('mochi', 9.0, .5, 'angry'), L('pip', 12.6, .6, 'nervous'), L('pip', 16.4, .8, 'scream'),
    L('pip', 24.0, .7, 'laugh'), L('pip', 30.0, .6, 'shock'), L('pip', 36.0, .7, 'nervous'), L('mochi', 40.0, .5, 'meow'),
    L('bo', 48.0, .7, 'happy'), L('bo', 52.0, .6, 'shock'), L('bo', 56.0, .8, 'scream'), L('pip', 60.0, .6, 'nervous'),
    L('mochi', 68.0, .6, 'scream'), L('mochi', 74.0, .6, 'angry'), L('pip', 78.0, .6, 'shock'), L('mochi', 82.0, .6, 'angry'),
    L('bo', 90.0, .6, 'focus'), L('bo', 94.0, .7, 'shock'), L('pip', 96.0, .7, 'laugh'), L('pip', 102.0, .5, 'nervous'), L('bo', 102.2, .5, 'nervous'),
    L('pip', 110.0, .6, 'question'), L('pip', 115.0, .8, 'joy', B('💧➖', 700, 330, 640, 480)), L('bo', 120.0, .6, 'happy'),
    L('pip', 131.0, .6, 'focus'), L('pip', 136.0, .6, 'joy'), L('mochi', 140.0, .6, 'purr'), L('bo', 143.0, .7, 'joy'),
    L('pip', 151.0, .7, 'happy', B('🟢🤝', 640, 330, 700, 480)), L('bo', 154.0, .6, 'joy'), L('mochi', 160.0, .6, 'meow'), L('pip', 165.0, .9, 'laugh'), L('bo', 165.4, .9, 'laugh'),
    L('pip', 175.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 175.6, .6, 'happy'), L('mochi', 176.2, .6, 'meow'),
  ];
  const GLOOP = (t, p = 1) => ({ t, name: 'bloop_up', p });
  const sfx = [
    { t: 0.2, name: 'pop' }, { t: 1.4, name: 'gulp', p: 1.3 }, { t: 2.0, name: 'magic' }, GLOOP(2.4, 1.2), GLOOP(3.6, 1.0), GLOOP(5.0, .9), GLOOP(6.6, .8), GLOOP(8.4, .7), { t: 9.0, name: 'scratch' }, GLOOP(10.4, .6), GLOOP(12.4, .55), { t: 16.4, name: 'heartbeat' },
    { t: 19.8, name: 'whoosh' }, ...[22, 24, 26, 28].map((t, i) => ({ t, name: 'gulp', p: 1.2 - i * .1 })), { t: 30.0, name: 'creak' }, GLOOP(32, .5), { t: 34, name: 'crash', p: .7 }, GLOOP(36, .45),
    { t: 43.8, name: 'whoosh' }, { t: 46.0, name: 'creak', p: .8 }, GLOOP(48, .5), { t: 52.0, name: 'gulp', p: .8 }, { t: 56.0, name: 'boing', p: .7 }, { t: 58.0, name: 'trombone', p: 1.2 },
    { t: 65.8, name: 'whoosh' }, ...[67, 68, 69, 70].map(t => ({ t, name: 'tiptoe', p: 1.5 })), GLOOP(70, .5), { t: 72.2, name: 'thud', p: 1.2 }, { t: 74.0, name: 'bloop_down', p: .8 }, { t: 82.0, name: 'scratch', p: 1.2 },
    { t: 87.8, name: 'whoosh' }, { t: 92.0, name: 'boing', p: .6 }, { t: 93.0, name: 'zoom', p: .8 }, { t: 93.6, name: 'thud' }, { t: 96.0, name: 'rimshot' }, { t: 100.0, name: 'heartbeat' }, { t: 101.0, name: 'creak' },
    { t: 107.8, name: 'whoosh' }, { t: 110.0, name: 'scribble' }, { t: 114.6, name: 'ding' }, { t: 115.0, name: 'sparkle' },
    { t: 127.8, name: 'whoosh' }, ...[130, 133, 136, 139].map((t, i) => ({ t, name: 'bloop_down', p: .7 + i * .15 })), ...[131, 134, 137].map(t => ({ t, name: 'magic', p: 1.2 })), { t: 140.4, name: 'pop' }, { t: 143.0, name: 'sparkle' },
    { t: 147.8, name: 'whoosh' }, { t: 152.0, name: 'scribble', p: 1.3 }, ...[156, 157, 158, 159, 160, 161].map((t, i) => ({ t, name: 'boing', p: 1.2 + (i % 3) * .2 })), { t: 165.0, name: 'rimshot' },
    { t: 173.8, name: 'whoosh' }, { t: 174.4, name: 'sparkle' }, { t: 178.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 116, seed: 2121, sections: [
    { t0: 0, t1: 8, gain: .85 }, { t0: 8, t1: S.hall, style: 'quirky', gain: .8 }, { t0: S.hall, t1: S.bo, tempo: 1.25, gain: .9 }, { t0: S.bo, t1: S.idea, style: 'sneaky', gain: .6 },
    { t0: S.idea, t1: S.play, style: 'quirky', gain: .8 }, { t0: S.play, t1: DUR, gain: .9 }] };

  // ---------- helpers ----------
  function pipRoom(ctx, t) { bgRoom(ctx, { wall: '#ffd6a5', wall2: '#ffc98c', floor: '#c98a5b', floorY: FY, window: 1400, poster: 300 }); }
  function boRoom(ctx, t) { bgRoom(ctx, { wall: '#a0c4ff', wall2: '#8fb6f7', floor: '#c98a5b', floorY: FY, window: 600 }); rr(ctx, 1300, 420, 340, 220, 14); inkFill(ctx, '#2b2842', 8); rr(ctx, 1318, 438, 304, 184, 8); ctx.fillStyle = '#5ee0ff'; ctx.fill(); }
  // a wobbly slime blob sitting on the floor: centre x, floor y, width w, height h; alpha lets toys inside show
  function slime(ctx, t, x, y, w, h, a = .9) {
    if (w < 4) return;
    ctx.save(); ctx.globalAlpha = a; ctx.beginPath();
    const n = 40;
    for (let i = 0; i <= n; i++) { const u = i / n, ang = Math.PI * u, wob = 1 + Math.sin(t * 3 + u * 9) * .035; const px = x - Math.cos(ang) * w / 2 * wob, py = y - Math.sin(ang) * h * wob; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.closePath(); ctx.fillStyle = SL; ctx.fill(); ctx.globalAlpha = 1; ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
    ctx.globalAlpha = .55; ell(ctx, x - w * .22, y - h * .72, w * .09, h * .07); ctx.fillStyle = '#ffffff'; ctx.fill(); ell(ctx, x + w * .25, y - h * .4, w * .04, h * .04); ctx.fill();
    ctx.globalAlpha = .35; for (let i = 0; i < 6; i++) { const q = (t * .4 + hash(i)) % 1; ell(ctx, x + (hash(i + 3) - .5) * w * .7, y - 20 - q * h * .8, 10 + hash(i) * 10, 10 + hash(i) * 10); ctx.fillStyle = SL2; ctx.fill(); }
    ctx.restore();
  }
  function kit(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -90, -120, 180, 120, 12); inkFill(ctx, '#9b5de5', 7); txt(ctx, 'MAGIC', 0, -84, 34, { stroke: 0, col: '#ffffff' }); txt(ctx, 'SLIME', 0, -44, 34, { stroke: 0, col: '#ffd23f' }); ctx.restore(); }
  function toysIn(ctx, t, x, y, w, h, n) { ctx.save(); ctx.globalAlpha = .75; const e = ['🧸', '🚗', '🎮', '⚽', '🦆', '📚']; for (let i = 0; i < n; i++) emo(ctx, e[i % e.length], x + (hash(i + 20) - .5) * w * .6, y - h * (.2 + hash(i + 30) * .55) + Math.sin(t * 2 + i) * 10, 90, Math.sin(t + i) * .4); ctx.restore(); }
  const gw = (t, t0, t1, a, b) => lerp(a, b, E.inOut(prog(t, t0, t1)));

  // ---------- scenes ----------
  function room(ctx, t) {
    pipRoom(ctx, t);
    rr(ctx, 560, 700, 300, 24, 6); inkFill(ctx, '#a0663e', 6);
    kit(ctx, 640, 700, .8);
    // the cup: tipped over the slime at 1.4
    const w = t < 1.4 ? 60 : gw(t, 1.6, 17, 80, 1100), h = t < 1.4 ? 30 : gw(t, 1.6, 17, 40, 560), sx = lerp(760, 1060, prog(t, 4, 14));
    slime(ctx, t, t < 4 ? 760 : sx, t < 4 ? 700 : FY, w, h);
    toysIn(ctx, t, sx, FY, w, h, t >= 8 ? Math.min(4, Math.floor((t - 8) / 1.5) + 1) : 0);
    const px = t < 12 ? 400 : lerp(400, 260, prog(t, 12, 14));
    drawChar(ctx, 'pip', { x: px, y: GY, s: .9, expr: t < 2.4 ? 'happy' : t < 4 ? 'shock' : t < 8 ? 'laugh' : t < 12 ? 'happy' : t < 16 ? 'nervous' : 'shock', look: [1, -.2], mouth: talk('pip'), sweat: t >= 12 ? 1 : 0,
      hl: t >= 16 ? [-200, -330] : [-150, -160], hr: t < 1.8 ? [230, -250] : t >= 16 ? [200, -330] : [150, -160], held: t < 1.8 ? (c, a, b) => { c.save(); c.translate(b[0], b[1]); c.rotate(t >= 1.2 ? 1.6 : 0); rr(c, -26, -50, 52, 60, 8); inkFill(c, '#bde0fe', 5); c.restore(); } : null });
    if (t >= 8.6) drawChar(ctx, 'mochi', { x: 1700, y: GY - (t >= 8.6 && t < 9.2 ? Math.sin(prog(t, 8.6, 9.2) * Math.PI) * 160 : 0), s: .55, expr: 'angry', look: [-1, 0] });
    if (t >= .6 && t < 3.2) label(ctx, "Pip's Slime Keeps Growing! 🟢", 960, 120, '#2bd47d', .6, 56);
    if (t >= 0 && t < 1.6) { rr(ctx, 520, 470, 260, 80, 14); inkFill(ctx, '#ffffff', 5); txt(ctx, '1 drop 💧', 650, 512, 40, { stroke: 0, col: INK }); }
    if (t >= 16.2) label(ctx, 'Too big! 😱', 960, 120, '#ff3d5a', 16.2, 58);
    drawBubbles(ctx);
  }
  function grow(ctx, t) {
    pipRoom(ctx, t);
    const w = gw(t, 20, 38, 1100, 1900), h = gw(t, 20, 38, 560, 620);
    slime(ctx, t, 960, FY, w, h);
    toysIn(ctx, t, 960, FY, w, h, 6);
    // Pip rides on top, bouncing
    const top = FY - h, px = 760 + Math.sin(t * .8) * 200;
    drawChar(ctx, 'pip', { x: px, y: top + 170 - Math.abs(Math.sin(t * 3)) * 50, s: .8, expr: t < 28 ? 'laugh' : t < 34 ? 'shock' : 'nervous', look: [0, -.2], mouth: talk('pip'), noShadow: true, hl: [-200, -330], hr: [200, -330] });
    if (t >= 38) drawChar(ctx, 'mochi', { x: 1800, y: 420, s: .45, expr: 'shock', look: [-1, 0], noShadow: true });
    if (t >= 30 && t < 36) label(ctx, 'It ate my toys! 🧸', 960, 120, '#ff9f1c', 30, 54);
    drawBubbles(ctx);
  }
  function hall(ctx, t) {
    // the slime oozes into Bo's room from the left; Bo is gaming, the slime swallows his chair and the TV
    boRoom(ctx, t);
    const w = gw(t, 44, 60, 200, 1700), x = lerp(-100, 760, E.inOut(prog(t, 44, 60))), h = gw(t, 44, 60, 300, 560);
    const chairIn = t >= 52;
    if (!chairIn) { rr(ctx, 1040, 640, 160, 30, 8); inkFill(ctx, '#ff5a5f', 6); }
    drawChar(ctx, 'bo', { x: t < 52 ? 1120 : lerp(1120, 1700, prog(t, 52, 56)), y: t < 52 ? 820 : GY, s: .85, expr: t < 50 ? 'happy' : t < 54 ? 'shock' : 'nervous', look: [t < 50 ? 1 : -1, -.1], mouth: talk('bo'), step: t >= 52 && t < 56 ? t * 6 : 0, sweat: t >= 52 ? 1 : 0,
      hl: t >= 54 ? [-200, -330] : [-150, -160], hr: t >= 54 ? [200, -330] : [150, -160] });
    if (chairIn) emo(ctx, '🪑', x + 200, FY - 200, 90, Math.sin(t) * .3);
    slime(ctx, t, x, FY, w, h);
    toysIn(ctx, t, x, FY, w, h, 3);
    drawChar(ctx, 'pip', { x: x - 100, y: FY - h + 180 - Math.abs(Math.sin(t * 3)) * 40, s: .7, expr: 'nervous', look: [1, -.2], mouth: talk('pip'), noShadow: true, hl: [-200, -330], hr: [200, -330], sweat: 1 });
    if (t >= 56 && t < 62) label(ctx, 'Not my room! 😫', 960, 120, '#3a86ff', 56, 54);
    drawBubbles(ctx);
  }
  function chase(ctx, t) {
    // the slime rolls after Mochi across the living room; her paws stick to it and she slides along on top
    bgRoom(ctx, { wall: '#caffbf', wall2: '#b6f0aa', floor: '#c98a5b', floorY: FY, window: 960 });
    const x = lerp(-200, 1100, E.inOut(prog(t, 66, 76)));
    const stuck = t >= 72.2;
    const mx = stuck ? x + 250 : lerp(300, 1400, prog(t, 66.6, 72));
    slime(ctx, t, x, FY, 900, 560);
    drawChar(ctx, 'mochi', { x: stuck ? x + 200 : mx, y: stuck ? FY - 480 + Math.sin(t * 3) * 8 : GY, s: .6, expr: stuck ? 'angry' : 'shock', look: [stuck ? -1 : 1, 0], step: !stuck ? t * 9 : 0, noShadow: stuck });
    if (!stuck) speedLines(ctx, mx - 200, GY - 80, -1, t);
    drawChar(ctx, 'pip', { x: 1600, y: GY, s: .85, expr: t < 78 ? 'shock' : 'nervous', look: [-1, -.1], mouth: talk('pip'), hl: [-200, -330], hr: [200, -330], sweat: 1 });
    if (t >= 74 && t < 80) label(ctx, 'Sticky! 🐾', 960, 120, '#9b5de5', 74, 56);
    drawBubbles(ctx);
  }
  function boScene(ctx, t) {
    // Bo pushes the slime back: it wobbles, then boings him across the room; Mom's shadow looks in
    bgRoom(ctx, { wall: '#caffbf', wall2: '#b6f0aa', floor: '#c98a5b', floorY: FY, window: 960, door: 250 });
    const push = t >= 90 && t < 92.6, boing = prog(t, 92.6, 93.6);
    const sq = push ? 1 - Math.sin(prog(t, 90, 92.6) * Math.PI) * .1 : 1;
    slime(ctx, t, 1250, FY, 900 * (2 - sq), 560 * sq);
    drawChar(ctx, 'mochi', { x: 1450, y: FY - 540 * sq + 60, s: .6, expr: 'angry', look: [-1, 0], noShadow: true });
    const bx = t < 92.6 ? 760 : lerp(760, 420, E.out(boing)), by = t < 92.6 ? GY : GY - Math.sin(boing * Math.PI) * 260;
    drawChar(ctx, 'bo', { x: bx, y: by, s: .85, expr: t < 90 ? 'focus' : t < 92.6 ? 'focus' : t < 96 ? 'shock' : 'nervous', look: [1, -.1], mouth: talk('bo'), noShadow: t >= 92.6 && boing < 1, tilt: push ? .2 : 0, hl: push ? [220, -200] : [-150, -160], hr: push ? [240, -150] : [150, -160] });
    drawChar(ctx, 'pip', { x: 660, y: GY, s: .85, expr: t >= 96 && t < 100 ? 'laugh' : 'nervous', look: [1, -.1], mouth: talk('pip'), hl: [-150, -160], hr: [150, -160] });
    if (t >= 100 && t < 106) { const u = Math.min(prog(t, 100, 100.6), 1 - prog(t, 105.4, 106)); drawChar(ctx, 'mom', { x: lerp(-260, 40, u), y: GY, s: .85, look: [1, .2] }); }
    if (t >= 93.6 && t < 98) label(ctx, 'BOING! 💥', 960, 120, '#ff3d5a', 93.6, 56);
    if (t >= 101 && t < 106) label(ctx, 'Uh-oh… 😬', 960, 120, '#9b5de5', 101, 54);
    drawBubbles(ctx);
  }
  function idea(ctx, t) {
    // Pip reads the back of the box: a second little bottle, SHRINK drops, one drop at a time
    pipRoom(ctx, t);
    slime(ctx, t, 1350, FY, 1000, 600);
    drawChar(ctx, 'mochi', { x: 1500, y: FY - 540, s: .5, expr: 'meh', look: [-1, 0], noShadow: true });
    kit(ctx, 500, 700, 1.4);
    rr(ctx, 380, 300, 400, 200, 16); inkFill(ctx, '#ffffff', 6);
    txt(ctx, 'TOO BIG?', 580, 350, 44, { stroke: 0, col: '#ff3d5a' }); txt(ctx, 'SHRINK 💧 x1', 580, 420, 40, { stroke: 0, col: INK });
    const bottle = t >= 114.6;
    drawChar(ctx, 'pip', { x: 760, y: GY, s: .9, expr: t < 114.6 ? 'question' : 'joy', look: [-1, -.3], mouth: talk('pip'), hl: [-220, -260], hr: bottle ? [180, -330] : [150, -160],
      held: bottle ? (c, a, b) => { rr(c, b[0] - 20, b[1] - 60, 40, 60, 8); inkFill(c, '#3a86ff', 5); rr(c, b[0] - 8, b[1] - 80, 16, 22, 4); inkFill(c, '#ffffff', 4); } : null });
    drawChar(ctx, 'bo', { x: 1000, y: GY, s: .85, expr: t >= 120 ? 'happy' : 'nervous', look: [-1, -.2], mouth: talk('bo'), hl: [-150, -160], hr: [150, -160] });
    if (t >= 115 && t < 122) label(ctx, 'Shrink drops! 💧', 960, 120, '#3a86ff', 115, 56);
    drawBubbles(ctx);
  }
  function shrink(ctx, t) {
    // one drop, a poof, the slime shrinks a size and spits out a toy; four drops, back to a small ball
    pipRoom(ctx, t);
    const step = Math.min(4, Math.floor(Math.max(0, t - 130) / 3) + (t >= 130 ? 1 : 0));
    const sizes = [[1000, 600], [760, 460], [520, 320], [300, 190], [120, 80]];
    const [w0, h0] = sizes[Math.max(0, step - 1)] || sizes[0], [w1, h1] = sizes[step];
    const u = t >= 130 ? E.back(Math.min(1, ((t - 130) % 3) / .6)) : 0;
    const w = step ? lerp(w0, w1, u) : sizes[0][0], h = step ? lerp(h0, h1, u) : sizes[0][1];
    const out = ['🧸', '🚗', '🎮', '⚽'];
    for (let i = 0; i < step; i++) { const q = Math.min(1, (t - (130 + i * 3)) / .8); emo(ctx, out[i], lerp(1250, 500 + i * 140, E.out(q)), FY - 40 - Math.sin(q * Math.PI) * 240, 80); }
    slime(ctx, t, 1250, FY, w, h);
    if (t < 140.4) drawChar(ctx, 'mochi', { x: 1300, y: FY - h + 60, s: .5, expr: 'meh', look: [-1, 0], noShadow: true });
    else drawChar(ctx, 'mochi', { x: lerp(1300, 1600, prog(t, 140.4, 141.2)), y: GY - Math.sin(prog(t, 140.4, 141.2) * Math.PI) * 180, s: .5, expr: 'happy', look: [1, 0] });
    drawChar(ctx, 'pip', { x: 860, y: GY, s: .9, expr: t >= 136 ? 'joy' : 'focus', look: [1, -.2], mouth: talk('pip'), hl: [-150, -160], hr: [210, -300],
      held: (c, a, b) => { rr(c, b[0] - 20, b[1] - 60, 40, 60, 8); inkFill(c, '#3a86ff', 5); } });
    if (t >= 130 && ((t - 130) % 3) < .5) { ell(ctx, 1250, FY - h * .6, 30, 40); ctx.fillStyle = '#3a86ff'; ctx.fill(); for (let i = 0; i < 6; i++) emo(ctx, '✨', 1250 + Math.cos(i) * (w * .4), FY - h * .5 + Math.sin(i * 2) * h * .3, 40); }
    drawChar(ctx, 'bo', { x: 360, y: GY, s: .85, expr: t >= 143 ? 'joy' : 'happy', look: [1, -.2], mouth: talk('bo'), hl: t >= 143 ? [-200, -330] : [-150, -160], hr: t >= 143 ? [200, -330] : [150, -160] });
    if (t >= 130.2 && t < 134) label(ctx, 'One drop at a time 💧', 960, 120, '#3a86ff', 130.2, 54);
    drawBubbles(ctx);
  }
  function play(ctx, t) {
    // the small slime is cut into three balls: Pip, Bo and Mochi each bounce one
    pipRoom(ctx, t);
    const split = t >= 152;
    if (!split) slime(ctx, t, 960, FY, 120, 80);
    const who = [['pip', 520], ['bo', 1400], ['mochi', 960]];
    if (split) who.forEach(([w, x], i) => { const y = FY - 30 - Math.abs(Math.sin(t * 4 + i)) * 200; ell(ctx, x + (w === 'mochi' ? 0 : w === 'pip' ? 170 : -170), y, 52, 46); inkFill(ctx, SL, 6); });
    drawChar(ctx, 'pip', { x: 520, y: GY, s: .9, expr: t >= 165 ? 'laugh' : 'joy', look: [1, -.3], mouth: talk('pip'), hl: [-150, -160], hr: [190, -240] });
    drawChar(ctx, 'bo', { x: 1400, y: GY, s: .9, expr: t >= 165 ? 'laugh' : 'joy', look: [-1, -.3], mouth: talk('bo'), hl: [-190, -240], hr: [150, -160] });
    drawChar(ctx, 'mochi', { x: 960, y: GY, s: .6, expr: t >= 160 ? 'happy' : 'focus', look: [0, -.4] });
    if (t >= 152 && t < 160) label(ctx, 'One for everyone! 🤝', 960, 120, '#2bd47d', 152, 56);
    if (t >= 166 && t < 173) label(ctx, 'Small is better 😄', 960, 120, '#ff9f1c', 166, 54);
    drawBubbles(ctx);
  }
  function endCard(ctx, t) {
    bgStripes(ctx, '#2bd47d', '#22c06f', t);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', S.end + .2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', S.end + 1.0, 360, 80);
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'lf21', size: 'landscape', title: "Pip's Slime Keeps Growing! 🟢", duration: DUR, thumbT: 33.0, lines, sfx, music,
    thumb: { bg: ['#2bd47d', '#c6ff7a'], cx: 1300, cy: 500, text: 'Too big!', textPos: 'tl',
      draw(ctx) {
        slime(ctx, 0, 1380, 1080, 1300, 900, .95);
        toysIn(ctx, 1, 1380, 1080, 1300, 900, 5);
        drawChar(ctx, 'mochi', { x: 1560, y: 300, s: .8, expr: 'shock', look: [-1, 0], noShadow: true });
        drawChar(ctx, 'pip', { x: 560, y: 1180, s: 2.1, expr: 'shock', look: [1, 0], hl: [-170, -330], hr: [170, -330] });
      } },
    draw(ctx, t) {
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake: (t >= 93.4 && t < 93.8) ? 12 : (t >= 16 && t < 17 ? 4 : 0) }, () => {
        if (t < S.grow) room(ctx, t);
        else if (t < S.hall) grow(ctx, t);
        else if (t < S.chase) hall(ctx, t);
        else if (t < S.bo) chase(ctx, t);
        else if (t < S.idea) boScene(ctx, t);
        else if (t < S.shrink) idea(ctx, t);
        else if (t < S.play) shrink(ctx, t);
        else if (t < S.end) play(ctx, t);
        else endCard(ctx, t);
      });
      for (const tc of [S.grow, S.hall, S.chase, S.bo, S.idea, S.shrink, S.play, S.end]) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
