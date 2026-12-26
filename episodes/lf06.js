// LF06 — Pip and the Science Fair Volcano (original 16:9 long-form episode, ~2:16)
// Pip and Bo build a volcano for the school science fair. The first try only goes "pfft". While they read the
// book, Mochi knocks the whole box of baking soda into the crater and the volcano erupts all over the kitchen.
// The brothers laugh, clean up together just before Mom comes in, and at the fair a careful, measured eruption
// wins them first place. Back home, Mochi has the ribbon.
// Value beat (BIBLE rule 7): try again calmly, clean up your own mess, and measure carefully.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 220) => ({ text, x, y, w, h: 160, tx, ty });
  const GY = 900, FY = 760, TY = 640, VX = 960;
  const S = { title: 0, idea: 8, build: 24, fizzle: 44, boom: 60, clean: 80, fair: 100, home: 116, end: 130 }, DUR = 136;
  const KIDA = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const KIDB = { kind: 'round', color: '#ff9fc6', shade: '#f27fae', shoe: '#333', acc: [] };

  const lines = [
    L('pip', 1.2, .8, 'happy', B('🌋', 1300, 560, 1100, 700, 180)),
    L('pip', 10.0, .7, 'joy', B('🔬❓', 700, 330, 620, 480)), L('pip', 12.4, .7, 'joy'), L('bo', 15.6, .8, 'happy', B('🌋💡', 1420, 300, 1340, 450)),
    L('pip', 27.0, .6, 'focus'), L('bo', 30.0, .6, 'focus'), L('pip', 36.0, .6, 'laugh'), L('bo', 40.6, .8, 'laugh'),
    L('pip', 45.6, .6, 'joy'), L('pip', 49.4, .9, 'sad'), L('bo', 50.4, .6, 'meh'), L('bo', 55.0, .6, 'focus'),
    L('mochi', 62.6, .5, 'purr'), L('mochi', 64.4, .5, 'evil'), L('pip', 66.4, .6, 'shock'), L('bo', 66.6, .6, 'shock'), L('pip', 69.6, .7, 'scream'), L('pip', 72.4, 1.0, 'laugh'), L('bo', 72.8, 1.0, 'laugh'), L('mochi', 74.0, .6, 'purr'),
    L('pip', 83.0, .6, 'focus'), L('bo', 86.0, .6, 'focus'), L('pip', 93.2, .4, 'shock'), L('mom', 94.0, .8, 'talk'), L('pip', 96.0, .6, 'nervous'),
    L('pip', 103.0, .6, 'focus'), L('pip', 106.0, .8, 'joy'), L('kid1', 108.0, .7, 'laugh'), L('bo', 111.4, .9, 'laugh'), L('pip', 111.8, .8, 'joy'),
    L('pip', 118.4, .6, 'happy'), L('mochi', 120.6, .7, 'purr'), L('pip', 122.0, .9, 'laugh'), L('bo', 122.4, .8, 'laugh'),
    L('pip', 131.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 131.6, .6, 'happy'), L('mochi', 132.2, .6, 'meow'),
  ];
  const sfx = [
    { t: 0.1, name: 'whoosh' }, { t: .5, name: 'boing' }, { t: 1.0, name: 'sparkle' }, { t: 3.0, name: 'ding' },
    { t: 7.8, name: 'whoosh' }, { t: 9.4, name: 'tiptoe' }, { t: 12.2, name: 'ding' }, { t: 12.4, name: 'magic' }, { t: 15.2, name: 'scribble' }, { t: 16.0, name: 'sparkle' },
    { t: 23.8, name: 'whoosh' }, ...Array.from({ length: 6 }, (_, i) => ({ t: 26 + i * 1.4, name: 'scratch', p: .7 + i * .05 })), ...Array.from({ length: 4 }, (_, i) => ({ t: 35 + i * 1.2, name: 'scribble' })), { t: 40.4, name: 'sparkle' },
    { t: 43.8, name: 'whoosh' }, { t: 45.4, name: 'pop', p: .8 }, { t: 46.4, name: 'gulp', p: 1.3 }, { t: 47.4, name: 'steam', p: 1.6 }, { t: 49.4, name: 'trombone', p: 1.2 }, { t: 51.0, name: 'crickets', dur: 1.4 },
    { t: 59.8, name: 'whoosh' }, { t: 61.0, name: 'boing', p: 1.3 }, { t: 62.4, name: 'tiptoe' }, { t: 64.6, name: 'zip', p: 1.4 }, { t: 64.8, name: 'thud', p: 1.2 }, { t: 65.0, name: 'heartbeat', p: .7 }, { t: 65.6, name: 'drumroll', dur: .4 },
    { t: 66.0, name: 'crash' }, { t: 66.1, name: 'steam', p: .7 }, { t: 66.6, name: 'zoom', p: .5 }, { t: 69.0, name: 'flush', p: .7 }, { t: 70.4, name: 'sparkle' }, { t: 72.4, name: 'rimshot' },
    { t: 79.8, name: 'whoosh' }, ...Array.from({ length: 8 }, (_, i) => ({ t: 82 + i * 1.3, name: 'scratch', p: .9 })), { t: 92.6, name: 'sparkle' }, { t: 93.0, name: 'creak' }, { t: 93.1, name: 'stamp' }, { t: 95.0, name: 'ding' },
    { t: 99.8, name: 'whoosh' }, { t: 102.6, name: 'drumroll', dur: 1.2 }, { t: 104.0, name: 'steam', p: 1.0 }, { t: 104.2, name: 'magic' }, { t: 106.0, name: 'sparkle' }, ...[107.6, 108.0, 108.4, 108.8].map(t => ({ t, name: 'clicks', dur: .2 })), { t: 111.0, name: 'stamp' }, { t: 111.2, name: 'ding' },
    { t: 115.8, name: 'whoosh' }, { t: 118.0, name: 'tiptoe' }, { t: 120.4, name: 'sparkle' }, { t: 122.0, name: 'rimshot' },
    { t: 129.8, name: 'whoosh' }, { t: 130.4, name: 'sparkle' }, { t: 134.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 118, seed: 506, sections: [
    { t0: 0, t1: S.fizzle, gain: .85 }, { t0: S.fizzle, t1: 60, style: 'sneaky', gain: .6 }, { t0: 60, t1: 66, style: 'sneaky', gain: .5 }, { t0: 66, t1: S.clean, tempo: 1.4, gain: .95 },
    { t0: S.clean, t1: 93, gain: .85 }, { t0: 93, t1: S.fair, style: 'sneaky', gain: .6 }, { t0: S.fair, t1: DUR, gain: .9 }] };

  // ---------- helpers ----------
  function kitchen(ctx) {
    bgRoom(ctx, { wall: '#9be3c3', wall2: '#8fd8b6', floor: '#f6d6a8', floorY: FY, window: 1580 });
    rr(ctx, 120, 260, 300, 640, 26); inkFill(ctx, '#e8eef5', 10); rr(ctx, 380, 430, 18, 130, 8); inkFill(ctx, '#b8c2cc', 6); ctx.beginPath(); ctx.moveTo(120, 470); ctx.lineTo(420, 470); inkLine(ctx, 6, 'rgba(27,21,48,.35)');
  }
  function flyer(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-.05); rr(ctx, -80, -100, 160, 200, 8); inkFill(ctx, '#fff8e8', 6); emo(ctx, '🔬', 0, -30, 70); txt(ctx, 'SCIENCE', 0, 50, 26, { stroke: 0, col: '#3a86ff' }); txt(ctx, 'FAIR', 0, 78, 26, { stroke: 0, col: '#3a86ff' }); ctx.restore(); }
  function table(ctx, x = VX, w = 640) { rr(ctx, x - w / 2, TY, w, 30, 10); inkFill(ctx, '#e39b5c', 8); for (const s of [-1, 1]) { rr(ctx, x + s * (w / 2 - 50) - 12, TY + 30, 24, GY - TY - 20, 6); inkFill(ctx, '#c97f45', 7); } }
  function volcano(ctx, x, h, painted = 1, s = 1) {
    if (h <= 2) return;
    ctx.save(); ctx.translate(x, TY); ctx.scale(s, s);
    const col = painted >= 1 ? '#8a5a3b' : `rgb(${Math.round(lerp(190, 138, painted))},${Math.round(lerp(190, 90, painted))},${Math.round(lerp(190, 59, painted))})`;
    ctx.beginPath(); ctx.moveTo(-180, 0); ctx.lineTo(-40, -h); ctx.lineTo(40, -h); ctx.lineTo(180, 0); ctx.closePath(); inkFill(ctx, col, 8);
    if (painted > .5) { ctx.beginPath(); ctx.moveTo(-40, -h); ctx.lineTo(-60, -h + 50); ctx.lineTo(-20, -h + 30); ctx.lineTo(0, -h + 60); ctx.lineTo(20, -h + 25); ctx.lineTo(55, -h + 45); ctx.lineTo(40, -h); ctx.closePath(); ctx.globalAlpha = Math.min(1, (painted - .5) * 2); inkFill(ctx, '#ff3d5a', 6); ctx.globalAlpha = 1; }
    ell(ctx, 0, -h, 40, 10); ctx.fillStyle = '#2b2842'; ctx.fill();
    ctx.restore();
  }
  function foam(ctx, x, top, h, spread, t, floorY = GY + 40) {
    // a column of foam from the crater, then puddles on the table and the floor
    for (let i = 0; i < 14; i++) { const k = i / 13, y = top - k * h, w = 40 + Math.sin(t * 9 + i) * 8 + (1 - k) * 20; ell(ctx, x + Math.sin(t * 5 + i * 1.3) * 18, y, w, 34); ctx.fillStyle = i % 3 ? '#ffffff' : '#ffd1e6'; ctx.fill(); }
    if (spread > 0) {
      for (let i = 0; i < 18; i++) { const dx = (hash(i) - .5) * 560 * spread; ell(ctx, x + dx, TY - 10 - hash(i + 3) * 30, 50 + hash(i + 5) * 40, 26); ctx.fillStyle = i % 4 ? '#ffffff' : '#ffd1e6'; ctx.fill(); }
      if (spread > .5) for (let i = 0; i < 24; i++) { const dx = (hash(i + 30) - .5) * 1700 * (spread - .5) * 2; ell(ctx, x + dx, floorY + hash(i + 40) * 40, 70 + hash(i + 7) * 60, 30); ctx.fillStyle = i % 4 ? '#ffffff' : '#ffd1e6'; ctx.fill(); }
    }
  }
  function sodaBox(ctx, x, y, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rr(ctx, -45, -110, 90, 110, 8); inkFill(ctx, '#ffe14d', 7); txt(ctx, 'SODA', 0, -56, 24, { stroke: 0, col: '#ff3d5a' }); ctx.restore(); }
  function bottle(c, x, y, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); rr(c, -26, -90, 52, 110, 12); inkFill(c, '#c9f2ff', 6); rr(c, -12, -118, 24, 30, 6); inkFill(c, '#3a86ff', 5); c.restore(); }
  function pill(ctx, text, t, t0, t1, w) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(W / 2, 140); ctx.scale(p, p); ctx.rotate(-.03); rr(ctx, -w / 2, -54, w, 108, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 56, { stroke: 10 }); ctx.restore(); }

  // ---------- scenes ----------
  function title(ctx, t) {
    bgStripes(ctx, '#ff3d5a', '#ee2f4c', t);
    ctx.save(); ctx.translate(420, 1060); ctx.scale(1.1, 1.1); ctx.beginPath(); ctx.moveTo(-180, 0); ctx.lineTo(-40, -200); ctx.lineTo(40, -200); ctx.lineTo(180, 0); ctx.closePath(); inkFill(ctx, '#8a5a3b', 8); ctx.restore();
    for (let i = 0; i < 8; i++) { const k = ((t * .7 + i / 8) % 1); ell(ctx, 420 + Math.sin(i * 2 + t) * 30, 820 - k * 300, 40 * (1 - k * .5), 30); ctx.fillStyle = i % 2 ? '#fff' : '#ffd1e6'; ctx.fill(); }
    drawChar(ctx, 'pip', { x: keys(t, [[0, -300], [.6, 1100, E.back]]), y: 1000, s: 1.05, expr: 'joy', look: [-.3, -.2], hl: [-170, -330], hr: t > 1 && t < 2.4 ? [200, -440 + Math.sin(t * 16) * 40] : [170, -280] });
    if (t > 2.2) drawChar(ctx, 'bo', { x: keys(t, [[2.2, 2200], [2.7, 1500, E.out]]), y: 1000, s: .9, expr: 'happy', look: [-1, 0], hl: [-140, -250], hr: [150, -250] });
    if (t > 3.6) drawChar(ctx, 'mochi', { x: 760, y: 1010, s: .8, expr: 'happy', look: [1, 0] });
    caption(ctx, '*Blorp Toons*', 0.2, 170, 120);
    caption(ctx, 'Pip and the *Science Fair Volcano* 🌋', 1.0, 340, 88);
    drawBubbles(ctx);
  }

  function ideaScene(ctx, t) {
    kitchen(ctx);
    flyer(ctx, 270, 360, t >= 9.4 && t < 12 ? 1.15 : 1);
    table(ctx);
    const px = keys(t, [[8, -200], [9.4, 560, E.out]]);
    drawChar(ctx, 'pip', { x: px, y: GY, s: .9, expr: t >= 12 ? 'joy' : 'focus', look: t < 12 ? [-1, -.6] : [1, -.2], step: t < 9.4 ? t * 3 : 0, hl: [-150, -150], hr: t >= 12.4 && t < 14 ? [200, -330] : [150, -150] });
    const bx = keys(t, [[13, 2200], [14.6, 1460, E.out]]);
    drawChar(ctx, 'bo', { x: bx, y: GY, s: .9, expr: 'happy', look: [-1, -.2], step: t < 14.6 && t > 13 ? t * 3 : 0, hl: [-200, -260], hr: [150, -150],
      held: t >= 14.6 ? (c, a) => { rr(c, a[0] - 90, a[1] - 70, 140, 100, 6); inkFill(c, '#3a86ff', 6); emo(c, '🌋', a[0] - 20, a[1] - 20, 60); } : null });
    if (t >= 12 && t < 13.4) emo(ctx, '💡', 560, 380, 140 * pop(t, 12, .3));
    pill(ctx, 'SCIENCE FAIR! 🔬', t, 9.6, 13.0, 540);
    pill(ctx, 'A VOLCANO! 🌋', t, 15.6, 21.0, 480);
    drawBubbles(ctx);
  }

  function buildScene(ctx, t) {
    kitchen(ctx);
    table(ctx);
    const h = lerp(0, 230, E.out(prog(t, 26, 34))), paint = prog(t, 35, 40);
    volcano(ctx, VX, h, paint);
    const working = t >= 26 && t < 40;
    drawChar(ctx, 'pip', { x: 520, y: GY, s: .9, expr: t >= 40.4 ? 'joy' : (working ? 'focus' : 'happy'), look: [1, -.2], hl: [-150, -150], hr: working ? [230 + Math.sin(t * 8) * 30, -280] : [150, -150],
      held: t >= 35 && t < 40 ? (c, a, b) => { c.beginPath(); c.moveTo(b[0], b[1]); c.lineTo(b[0] + 50, b[1] - 60); inkLine(c, 10, '#8a5a3b'); ell(c, b[0] + 56, b[1] - 68, 12, 16); c.fillStyle = '#8a5a3b'; c.fill(); } : null });
    drawChar(ctx, 'bo', { x: 1440, y: GY, s: .9, expr: t >= 40.4 ? 'laugh' : (working ? 'focus' : 'happy'), look: [-1, -.2], hl: working ? [-230 - Math.cos(t * 7) * 30, -290] : [-150, -150], hr: [150, -150] });
    if (t >= 40.4 && t < 41.2) burst(ctx, VX, TY - 260, 160 * pop(t, 40.4, .2), '#ffe14d', 10);
    pill(ctx, 'BUILDING... 🛠️', t, 26.4, 32.0, 460);
    pill(ctx, 'LOOKS REAL! 🌋', t, 40.6, 44.0, 500);
    drawBubbles(ctx);
  }

  function fizzleScene(ctx, t) {
    kitchen(ctx);
    table(ctx);
    volcano(ctx, VX, 230, 1);
    const turned = t >= 54.0;
    // a tiny fizz
    if (t >= 47.0 && t < 49.6) { for (let i = 0; i < 4; i++) { const k = ((t * 1.5 + i / 4) % 1); ell(ctx, VX + Math.sin(i * 2) * 14, TY - 240 - k * 40, 10 * (1 - k), 8 * (1 - k)); ctx.fillStyle = '#fff'; ctx.fill(); } }
    drawChar(ctx, 'pip', { x: 600, y: GY, s: .9, expr: t >= 49.4 ? 'sad' : (t >= 45.4 ? 'joy' : 'happy'), look: turned ? [-1, -.3] : [1, -.3], hl: [-150, -150], hr: t >= 46 && t < 47.2 ? [220, -330] : [150, -150],
      held: t >= 45 && t < 47.4 ? (c, a, b) => bottle(c, b[0] + 20, b[1], t >= 46 ? -1.6 : 0) : null });
    drawChar(ctx, 'bo', { x: 1360, y: GY, s: .9, expr: t >= 50.4 ? 'meh' : 'happy', look: turned ? [1, -.3] : [-1, -.3], hl: t >= 45 && t < 46.6 ? [-220, -320] : [-150, -150], hr: turned ? [100, -230] : [150, -150],
      held: turned ? (c, a, b) => { rr(c, b[0] - 30, b[1] - 80, 140, 100, 6); inkFill(c, '#3a86ff', 6); emo(c, '🌋', b[0] + 40, b[1] - 30, 50); } : null });
    pill(ctx, '...PFFT 😕', t, 49.6, 53.6, 380);
    drawBubbles(ctx);
  }

  function boomScene(ctx, t) {
    kitchen(ctx);
    table(ctx);
    const boom = t >= 66.0;
    volcano(ctx, VX, 230, 1);
    if (!boom) sodaBox(ctx, t < 64.6 ? 1120 : lerp(1120, VX + 30, prog(t, 64.6, 65.0)), t < 64.6 ? TY : lerp(TY, TY - 240, prog(t, 64.6, 65.0)), t < 64.6 ? 0 : prog(t, 64.6, 65.0) * 2.4);
    // Mochi hops onto the table, sniffs the box and nudges it into the crater, then escapes to the fridge
    let mx = 1200, my = TY, mex = 'happy', mlook = [-1, .3];
    if (t < 61.4) { const k = prog(t, 60.4, 61.4); mx = lerp(1700, 1200, k); my = lerp(GY + 40, TY, k) - Math.sin(k * Math.PI) * 200; }
    if (t >= 62.4 && t < 64.6) mex = 'focus';
    if (t >= 64.4 && t < 65.6) mex = 'evil';
    if (t >= 65.6) { const k = prog(t, 65.6, 66.4); mx = lerp(1200, 270, k); my = lerp(TY, 250, k) - Math.sin(k * Math.PI) * 220; mex = t >= 70 ? 'smug' : 'shock'; mlook = [1, .4]; }
    drawChar(ctx, 'mochi', { x: mx, y: my, s: .75, expr: mex, look: mlook, noShadow: true, hl: t >= 64.2 && t < 64.8 ? [-200, -60] : [-120, -60], hr: [120, -60] });
    if (boom) foam(ctx, VX, TY - 240, Math.min(420, (t - 66) * 900), Math.min(1, (t - 66) / 3), t);
    // brothers reading at the edges, turn at the boom, get covered in foam, laugh
    const covered = t >= 69.0;
    drawChar(ctx, 'pip', { x: 380, y: GY, s: .9, expr: t >= 72.4 ? 'laugh' : (boom ? (covered ? 'scream' : 'shock') : 'focus'), look: boom ? [1, -.4] : [-1, .3], hl: boom ? [-200, -330] : [-150, -150], hr: boom ? [200, -330] : [120, -230] });
    drawChar(ctx, 'bo', { x: 1560, y: GY, s: .9, expr: t >= 72.4 ? 'laugh' : (boom ? 'shock' : 'focus'), look: boom ? [-1, -.4] : [1, .3], hl: boom ? [-200, -380] : [-120, -230], hr: boom ? [200, -380] : [150, -150],
      held: !boom ? (c, a) => { rr(c, a[0] - 110, a[1] - 80, 140, 100, 6); inkFill(c, '#3a86ff', 6); } : null });
    if (covered) for (let i = 0; i < 10; i++) { const x = i < 5 ? 380 : 1560; ell(ctx, x + (hash(i) - .5) * 300, GY - 5 - hash(i + 2) * 30, 60, 30); ctx.fillStyle = i % 3 ? '#fff' : '#ffd1e6'; ctx.fill(); }
    if (boom && t < 66.4) burst(ctx, VX, TY - 260, 300 * pop(t, 66.0, .2), '#ffe14d', 14);
    if (t >= 64.6 && t < 65.2) mark(ctx, '!', 1200, 380, 90, 64.6, '#ffe14d', .2);
    pill(ctx, 'BOOM! 🌋', t, 66.2, 70.0, 340);
    pill(ctx, 'OOPS, MOCHI 😹', t, 73.0, 78.4, 500);
    drawBubbles(ctx);
  }

  function cleanScene(ctx, t) {
    kitchen(ctx);
    table(ctx);
    volcano(ctx, VX, 230, 1);
    const left = 1 - prog(t, 81, 92.6);
    if (left > 0) foam(ctx, VX, TY - 240, 40 * left, left, t);
    // Pip mops on the left, Bo wipes the table on the right
    drawChar(ctx, 'pip', { x: lerp(300, 700, (Math.sin(t * 1.2) + 1) / 2), y: GY, s: .9, expr: t >= 93.2 && t < 95 ? 'shock' : (t >= 95 ? 'nervous' : 'focus'), look: t >= 93 ? [1, -.2] : [1, .5], sweat: t >= 93 ? 1 : 0, hl: [-150, -150], hr: [170, -80],
      held: t < 93 ? (c, a, b) => { c.beginPath(); c.moveTo(b[0], b[1] - 30); c.lineTo(b[0] + 70, b[1] + 150); inkLine(c, 10, '#8a5a3b'); rr(c, b[0] + 20, b[1] + 140, 120, 40, 12); inkFill(c, '#9be3ff', 6); } : null });
    drawChar(ctx, 'bo', { x: 1380, y: GY, s: .9, expr: t >= 93.2 ? 'nervous' : 'focus', look: t >= 93 ? [-1, -.2] : [-1, .4], sweat: t >= 93 ? 1 : 0, hl: t < 93 ? [-230 + Math.sin(t * 6) * 40, -260] : [-150, -150], hr: [150, -150],
      held: t < 93 ? (c, a) => { rr(c, a[0] - 40, a[1] - 20, 80, 40, 10); inkFill(c, '#ffe14d', 5); } : null });
    if (t >= 92.6 && t < 93.4) for (let i = 0; i < 5; i++) emo(ctx, '✨', 600 + i * 180, 700 + Math.sin(t * 8 + i) * 20, 50);
    if (t >= 93.0) drawChar(ctx, 'mom', { x: 1760, y: keys(t, [[93.0, 2100], [93.4, 1180, E.out]]), s: .7, look: [-1, .3] });
    if (t >= 95.0) emo(ctx, '👍', 1700, 420, 100 * pop(t, 95.0, .3));
    pill(ctx, 'CLEAN-UP TIME 🧽', t, 82.6, 89.0, 560);
    pill(ctx, 'JUST IN TIME 😅', t, 95.2, 99.6, 520);
    drawBubbles(ctx);
  }

  function fairScene(ctx, t) {
    bgRoom(ctx, { wall: '#f3c26b', wall2: '#e9b85c', floor: '#c98a5b', floorY: FY });
    rr(ctx, 560, 120, 800, 110, 20); inkFill(ctx, '#3a86ff', 9); txt(ctx, 'SCIENCE FAIR 🔬', 960, 178, 60, { stroke: 8 });
    // other projects on small tables at the sides
    for (const [x, e] of [[200, '🌱'], [1720, '🚀']]) { rr(ctx, x - 140, TY + 60, 280, 26, 8); inkFill(ctx, '#fff3d6', 7); for (const s of [-1, 1]) { rr(ctx, x + s * 110 - 8, TY + 86, 16, GY - TY - 80, 5); inkFill(ctx, '#d6cdb8', 5); } emo(ctx, e, x, TY, 100); }
    table(ctx, VX, 520);
    volcano(ctx, VX, 230, 1);
    const erupt = t >= 104.0 && t < 110.0;
    if (erupt) foam(ctx, VX, TY - 240, Math.min(200, (t - 104) * 300) * (t < 108.4 ? 1 : 1 - prog(t, 108.4, 110)), 0, t);
    // judges / kids clapping in front, Pip with a measuring cup, Bo beside
    const clap = t >= 107.6;
    drawChar(ctx, KIDA, { x: 300, y: GY + 60, s: .7, expr: clap ? 'laugh' : 'happy', look: [1, -.4], mouth: talk('kid1'), hl: clap ? [-30 + Math.sin(t * 20) * 20, -180] : [-120, -100], hr: clap ? [30 - Math.sin(t * 20) * 20, -180] : [120, -100] });
    drawChar(ctx, KIDB, { x: 1620, y: GY + 60, s: .7, expr: clap ? 'laugh' : 'happy', look: [-1, -.4], hl: clap ? [-30 + Math.sin(t * 20) * 20, -180] : [-120, -100], hr: clap ? [30 - Math.sin(t * 20) * 20, -180] : [120, -100] });
    drawChar(ctx, 'pip', { x: 620, y: GY, s: .9, expr: t >= 105.6 ? 'joy' : 'focus', look: [1, -.3], hl: [-150, -150], hr: t >= 102.6 && t < 104.2 ? [230, -320] : [150, -150],
      held: (c, a, b) => { if (t < 104.2) { rr(c, b[0] - 10, b[1] - 60, 60, 70, 6); inkFill(c, '#c9f2ff', 5); txt(c, '½', b[0] + 20, b[1] - 24, 26, { stroke: 0, col: '#3a86ff' }); } if (t >= 111.0) emo(c, '🏅', 0, -120, 80); } });
    drawChar(ctx, 'bo', { x: 1300, y: GY, s: .9, expr: t >= 111.4 ? 'laugh' : 'happy', look: [-1, -.3], hl: t >= 111.4 ? [-200, -380] : [-150, -150], hr: t >= 111.4 ? [200, -380] : [150, -150] });
    if (t >= 111.0 && t < 111.6) burst(ctx, 620, 600, 140 * pop(t, 111.0, .2), '#ffe14d', 10);
    pill(ctx, 'PERFECT! ✨', t, 105.4, 109.4, 400);
    pill(ctx, 'FIRST PLACE 🏅', t, 111.2, 115.6, 500);
    drawBubbles(ctx);
  }

  function homeScene(ctx, t) {
    kitchen(ctx);
    flyer(ctx, 220, 360, .8);
    table(ctx);
    volcano(ctx, VX, 230, 1);
    // Mochi asleep on top of the volcano, wearing the ribbon
    drawChar(ctx, 'mochi', { x: VX, y: TY - 230, s: .7, expr: t >= 120.4 ? 'smug' : 'sleepy', look: [0, .2], noShadow: true, held: (c) => emo(c, '🏅', 0, -60, 70) });
    if (t < 120.4) for (let i = 0; i < 2; i++) { const k = ((t - 116) * .5 + i / 2) % 1; emo(ctx, '💤', VX + 80 + k * 90, TY - 400 - k * 140, 40, 0, 1 - k); }
    const px = keys(t, [[116, -200], [117.6, 560, E.out]]);
    drawChar(ctx, 'pip', { x: px, y: GY, s: .9, expr: t >= 121.6 ? 'laugh' : (t >= 118.4 ? 'shock' : 'happy'), look: [1, -.6], step: t < 117.6 ? t * 3 : 0, hl: [-150, -150], hr: t >= 121.6 ? [200, -330] : [150, -150] });
    drawChar(ctx, 'bo', { x: keys(t, [[116.6, 2200], [118.2, 1400, E.out]]), y: GY, s: .9, expr: t >= 122 ? 'laugh' : 'happy', look: [-1, -.6], step: t < 118.2 && t > 116.6 ? t * 3 : 0, hl: [-150, -150], hr: [150, -150] });
    pill(ctx, "MOCHI'S RIBBON TOO 🏅", t, 119.4, 126.0, 660);
    drawBubbles(ctx);
  }

  function endScene(ctx, t) {
    bgStripes(ctx, '#ff3d5a', '#ee2f4c', t);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40], held: (c) => emo(c, '🏅', 0, -130, 80) });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', 130.2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', 131.0, 360, 80);
    drawBubbles(ctx);
  }

  const SCENES = [[S.title, title], [S.idea, ideaScene], [S.build, buildScene], [S.fizzle, fizzleScene], [S.boom, boomScene], [S.clean, cleanScene], [S.fair, fairScene], [S.home, homeScene], [S.end, endScene]];

  window.EPISODE = { id: 'lf06', size: 'landscape', title: 'Pip and the Science Fair Volcano', duration: DUR, thumbT: 67.4, lines, sfx, music,
    thumb: { t: 72.0, zoom: { z: 1.35, x: 1000, y: 620 }, text: 'Kaboom!', textPos: 'tl' },
    draw(ctx, t) {
      let i = 0; while (i + 1 < SCENES.length && t >= SCENES[i + 1][0]) i++;
      const shake = (t >= 65.0 && t < 66.0) ? 6 : ((t >= 66.0 && t < 67.0) ? 18 : 0);
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake }, () => SCENES[i][1](ctx, t));
      for (const [tc] of SCENES.slice(1)) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
