// LF07 — Pip and the Hot Cocoa Stand (original 16:9 long-form episode, ~2:16)
// On a snowy day Pip and big brother Bo open a hot cocoa stand. Nobody comes, the wind blows their little sign away,
// and Mochi eats every marshmallow. Instead of giving up, they make the stand bright and fun: a giant sign, a bell and
// a happy dance. A line of kids forms, they sell out, and they share the very last cup with two straws. At the end
// Mochi is asleep in the empty pot.
// Value beat (BIBLE rule 7): don't give up, make others feel welcome, share.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 220) => ({ text, x, y, w, h: 160, tx, ty });
  const GY = 900, FY = 760, TY = 640, VX = 960;
  const S = { title: 0, idea: 8, build: 24, empty: 44, mochi: 60, fix: 78, line: 96, share: 112, nap: 120, end: 130 }, DUR = 136;
  const KIDA = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const KIDB = { kind: 'round', color: '#ff9fc6', shade: '#f27fae', shoe: '#333', acc: [] };
  const KIDC = { kind: 'round', color: '#ffb347', shade: '#f29a2e', shoe: '#333', acc: [] };

  const lines = [
    L('pip', 1.2, .8, 'happy', B('☕', 1300, 560, 1100, 700, 180)),
    L('pip', 9.6, .8, 'sad'), L('bo', 12.4, .6, 'happy', B('☕😋', 1420, 300, 1340, 450)), L('pip', 14.6, .7, 'joy'), L('pip', 16.0, .8, 'joy', B('☕💡', 620, 300, 600, 450)),
    L('pip', 27.0, .6, 'focus'), L('bo', 31.0, .6, 'focus'), L('pip', 40.4, .8, 'joy'), L('bo', 40.6, .7, 'happy'),
    L('pip', 46.0, .5, 'happy'), L('pip', 50.0, .8, 'sad'), L('bo', 53.6, .6, 'shock'), L('bo', 55.4, .8, 'sad'),
    L('mochi', 62.0, .5, 'purr'), L('mochi', 66.0, .6, 'purr'), L('pip', 68.2, .6, 'shock'), L('bo', 68.4, .5, 'shock'), L('pip', 71.0, 1.0, 'laugh'), L('bo', 71.2, 1.0, 'laugh'), L('mochi', 72.4, .6, 'meow'),
    L('bo', 74.4, .8, 'happy', B('💡🔔', 1420, 300, 1360, 450)),
    L('pip', 82.0, .6, 'focus'), L('bo', 86.0, .6, 'focus'), L('pip', 90.6, .9, 'joy'), L('bo', 91.0, .7, 'laugh'),
    L('kid1', 98.6, .6, 'happy'), L('pip', 101.0, .6, 'joy'), L('kid1', 103.6, .7, 'laugh'), L('bo', 106.0, .6, 'happy'), L('pip', 109.4, .8, 'laugh'),
    L('pip', 113.6, .6, 'shock'), L('bo', 114.4, .5, 'meh'), L('pip', 116.0, .8, 'happy'), L('bo', 116.4, .8, 'happy'),
    L('pip', 122.0, .6, 'happy'), L('mochi', 124.0, .7, 'purr'), L('pip', 125.2, .9, 'laugh'), L('bo', 125.6, .8, 'laugh'),
    L('pip', 131.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 131.6, .6, 'happy'), L('mochi', 132.2, .6, 'meow'),
  ];
  const sfx = [
    { t: 0.1, name: 'whoosh' }, { t: .5, name: 'boing' }, { t: 1.0, name: 'sparkle' }, { t: 3.0, name: 'ding' },
    { t: 7.8, name: 'whoosh' }, { t: 9.2, name: 'steam', p: .6 }, { t: 12.0, name: 'gulp' }, { t: 13.2, name: 'steam', p: 1.2 }, { t: 15.8, name: 'ding' }, { t: 16.0, name: 'magic' },
    { t: 23.8, name: 'whoosh' }, ...Array.from({ length: 6 }, (_, i) => ({ t: 26 + i * 1.6, name: i % 2 ? 'thud' : 'scratch', p: .9 })), { t: 36.0, name: 'scribble' }, { t: 37.4, name: 'steam' }, { t: 40.2, name: 'ding' }, { t: 40.4, name: 'sparkle' },
    { t: 43.8, name: 'whoosh' }, { t: 47.0, name: 'crickets', dur: 2.4 }, { t: 51.0, name: 'zoom', p: .5 }, { t: 53.4, name: 'whoosh', p: .6 }, { t: 54.0, name: 'boing', p: .8 }, { t: 55.6, name: 'trombone' },
    { t: 59.8, name: 'whoosh' }, { t: 61.0, name: 'tiptoe' }, ...[63.0, 63.6, 64.2, 64.8, 65.4].map(t => ({ t, name: 'gulp', p: 1.2 + (t - 63) * .2 })), { t: 67.8, name: 'ding', p: .7 }, { t: 68.0, name: 'boing', p: .6 }, { t: 71.0, name: 'rimshot' }, { t: 74.2, name: 'magic' },
    { t: 77.8, name: 'whoosh' }, ...Array.from({ length: 5 }, (_, i) => ({ t: 80 + i * 1.6, name: 'scribble' })), ...[88.4, 88.9, 89.4].map(t => ({ t, name: 'ding', p: 1.3 })), { t: 90.6, name: 'sparkle' },
    { t: 95.8, name: 'whoosh' }, ...[98.0, 99.4, 100.8, 102.2].map(t => ({ t, name: 'tiptoe' })), ...[101.0, 103.4, 105.8, 108.2].map(t => ({ t, name: 'pop', p: 1.2 })), { t: 109.4, name: 'sparkle' },
    { t: 111.8, name: 'whoosh' }, { t: 113.4, name: 'bloop_down' }, { t: 115.6, name: 'magic' }, { t: 116.4, name: 'gulp' },
    { t: 119.8, name: 'whoosh' }, { t: 121.6, name: 'tiptoe' }, { t: 123.4, name: 'steam', p: .6 }, { t: 125.0, name: 'rimshot' },
    { t: 129.8, name: 'whoosh' }, { t: 130.4, name: 'sparkle' }, { t: 134.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 114, seed: 707, sections: [
    { t0: 0, t1: S.empty, gain: .85 }, { t0: S.empty, t1: S.mochi, style: 'sneaky', gain: .45 }, { t0: S.mochi, t1: S.fix, style: 'quirky', gain: .75 },
    { t0: S.fix, t1: S.line, gain: .85 }, { t0: S.line, t1: S.share, tempo: 1.2, gain: .95 }, { t0: S.share, t1: S.nap, style: 'quirky', gain: .7 }, { t0: S.nap, t1: DUR, gain: .85 }] };

  // ---------- helpers ----------
  function outside(ctx, t, n = 40) {
    ctx.fillStyle = '#bfe6ff'; ctx.fillRect(0, 0, W, FY);
    // a house on the left
    rr(ctx, 40, 260, 380, 500, 0); inkFill(ctx, '#ffd1a1', 10);
    ctx.beginPath(); ctx.moveTo(10, 280); ctx.lineTo(230, 120); ctx.lineTo(450, 280); ctx.closePath(); inkFill(ctx, '#e85d75', 10);
    ctx.beginPath(); ctx.moveTo(10, 280); ctx.lineTo(230, 140); ctx.lineTo(450, 280); ctx.lineTo(450, 300); ctx.lineTo(230, 160); ctx.lineTo(10, 300); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill();
    rr(ctx, 170, 520, 120, 240, [12, 12, 0, 0]); inkFill(ctx, '#8a5a3b', 8); rr(ctx, 80, 360, 90, 90, 8); inkFill(ctx, '#fff6c9', 7); rr(ctx, 300, 360, 90, 90, 8); inkFill(ctx, '#fff6c9', 7);
    // trees in the back
    for (const x of [1500, 1780]) { rr(ctx, x - 16, 560, 32, 200, 6); inkFill(ctx, '#8a5a3b', 6); ctx.beginPath(); ctx.moveTo(x - 120, 600); ctx.lineTo(x, 300); ctx.lineTo(x + 120, 600); ctx.closePath(); inkFill(ctx, '#2bd47d', 8); ctx.beginPath(); ctx.moveTo(x - 60, 420); ctx.lineTo(x, 300); ctx.lineTo(x + 60, 420); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); }
    ctx.fillStyle = '#f4f8ff'; ctx.fillRect(0, FY, W, H - FY);
    ctx.beginPath(); ctx.moveTo(0, FY); ctx.lineTo(W, FY); inkLine(ctx, 8, 'rgba(27,21,48,.25)');
    snowfall(ctx, t, 0, 0, W, H, n, 7);
  }
  function stand(ctx, t, o = {}) {
    // counter
    rr(ctx, VX - 240, TY, 480, GY - TY, 12); inkFill(ctx, '#e39b5c', 9);
    // striped roof on two poles
    for (const s of [-1, 1]) { rr(ctx, VX + s * 220 - 10, 300, 20, TY - 300, 6); inkFill(ctx, '#c97f45', 6); }
    for (let i = 0; i < 6; i++) { rr(ctx, VX - 270 + i * 90, 260, 90, 70, i === 0 ? [16, 0, 0, 0] : i === 5 ? [0, 16, 0, 0] : 0); ctx.fillStyle = i % 2 ? '#fff' : '#ff3d5a'; ctx.fill(); }
    rr(ctx, VX - 270, 260, 540, 70, 16); inkLine(ctx, 8);
    // little sign on the counter front (blows away in the empty scene)
    if (o.sign !== false) { rr(ctx, VX - 130, TY + 50, 260, 90, 10); inkFill(ctx, '#fff8e8', 6); txt(ctx, 'COCOA', VX, TY + 98, 40, { stroke: 0, col: '#8a5a3b' }); }
    if (o.big) { const p = Math.min(1, o.big); ctx.save(); ctx.translate(VX, 200); ctx.scale(p, p); ctx.rotate(-.03); rr(ctx, -300, -58, 600, 116, 24); inkFill(ctx, '#ffe14d', 10); txt(ctx, 'HOT COCOA ☕', 0, 5, 60, { stroke: 10 }); ctx.restore(); }
    if (o.lights) for (let i = 0; i < 9; i++) { ell(ctx, VX - 240 + i * 60, 340 + Math.sin(i) * 6, 12, 16); ctx.fillStyle = ['#ff3d5a', '#ffe14d', '#3a86ff', '#2bd47d'][(i + Math.floor(t * 3)) % 4]; ctx.fill(); }
    // pot and cups on the counter
    if (o.pot !== false) { rr(ctx, VX - 60, TY - 110, 120, 110, 16); inkFill(ctx, '#9aa4b1', 8); if (o.steam !== false) for (let i = 0; i < 3; i++) { const k = ((t * .7 + i / 3) % 1); ell(ctx, VX - 30 + i * 30 + Math.sin(t * 3 + i) * 10, TY - 130 - k * 90, 14 * (1 - k * .5), 18); ctx.fillStyle = `rgba(255,255,255,${.8 * (1 - k)})`; ctx.fill(); } }
    const cups = o.cups === undefined ? 3 : o.cups;
    for (let i = 0; i < cups; i++) emo(ctx, '☕', VX + 110 + i * 50, TY - 30, 54);
    if (o.marsh !== false) for (let i = 0; i < (o.marsh || 6); i++) { rr(ctx, VX - 200 + (i % 3) * 32, TY - 30 - Math.floor(i / 3) * 26, 26, 22, 6); inkFill(ctx, '#fff', 4); }
  }
  function cupHeld(c, a, b) { emo(c, '☕', b[0] + 10, b[1] - 30, 60); }
  function pill(ctx, text, t, t0, t1, w) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(W / 2, 74); ctx.scale(p, p); ctx.rotate(-.03); rr(ctx, -w / 2, -54, w, 108, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 56, { stroke: 10 }); ctx.restore(); }

  // ---------- scenes ----------
  function title(ctx, t) {
    bgStripes(ctx, '#8a5a3b', '#7d5034', t);
    snowfall(ctx, t, 0, 0, W, H, 30, 3);
    emo(ctx, '☕', 360, 860, 260);
    drawChar(ctx, 'pip', { x: keys(t, [[0, -300], [.6, 1100, E.back]]), y: 1000, s: 1.05, expr: 'joy', look: [-.3, -.2], hl: [-170, -330], hr: t > 1 && t < 2.4 ? [200, -440 + Math.sin(t * 16) * 40] : [170, -280] });
    if (t > 2.2) drawChar(ctx, 'bo', { x: keys(t, [[2.2, 2200], [2.7, 1500, E.out]]), y: 1000, s: .9, expr: 'happy', look: [-1, 0], hl: [-140, -250], hr: [150, -250] });
    if (t > 3.6) drawChar(ctx, 'mochi', { x: 700, y: 1010, s: .8, expr: 'happy', look: [1, 0] });
    caption(ctx, '*Blorp Toons*', 0.2, 170, 120);
    caption(ctx, 'Pip and the *Hot Cocoa Stand* ☕', 1.0, 340, 88);
    drawBubbles(ctx);
  }

  function ideaScene(ctx, t) {
    outside(ctx, t);
    const shiver = t < 14 ? Math.sin(t * 40) * 6 : 0;
    drawChar(ctx, 'pip', { x: keys(t, [[8, -200], [9.4, 640, E.out]]) + shiver, y: GY, s: .9, expr: t >= 14.6 ? 'joy' : 'sad', look: t < 12 ? [0, .2] : [1, -.2], step: t < 9.4 ? t * 3 : 0, hl: t < 14 ? [-60, -140] : [-150, -150], hr: t >= 16 && t < 18 ? [200, -330] : (t < 14 ? [60, -140] : [150, -150]) });
    drawChar(ctx, 'bo', { x: keys(t, [[11, 2200], [12.0, 1300, E.out]]), y: GY, s: .9, expr: 'happy', look: [-1, -.2], step: t > 11 && t < 12 ? t * 3 : 0, hl: [-150, -150], hr: t >= 12 && t < 14 ? [120, -230] : [150, -150], held: t >= 11 ? cupHeld : null });
    if (t < 14) emo(ctx, '🥶', 640, 450, 70);
    if (t >= 16 && t < 17.4) emo(ctx, '💡', 640, 400, 140 * pop(t, 16, .3));
    pill(ctx, 'SO COLD! 🥶', t, 9.6, 13.4, 420);
    pill(ctx, 'COCOA STAND! ☕', t, 16.2, 22.0, 540);
    drawBubbles(ctx);
  }

  function buildScene(ctx, t) {
    outside(ctx, t);
    const k = prog(t, 25, 37);
    if (k > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.5); stand(ctx, t, { pot: k > .6, steam: k > .8, cups: Math.floor(Math.max(0, k - .7) * 10), marsh: k > .75 ? 6 : false, sign: k > .9 }); ctx.restore(); }
    const working = t >= 25 && t < 39;
    drawChar(ctx, 'pip', { x: 560, y: GY, s: .9, expr: t >= 40.4 ? 'joy' : (working ? 'focus' : 'happy'), look: [1, -.2], hl: [-150, -150], hr: working ? [220 + Math.sin(t * 8) * 30, -260] : (t >= 40.4 ? [200, -330] : [150, -150]) });
    drawChar(ctx, 'bo', { x: 1360, y: GY, s: .9, expr: t >= 40.4 ? 'happy' : (working ? 'focus' : 'happy'), look: [-1, -.2], hl: working ? [-220 - Math.cos(t * 7) * 30, -270] : [-150, -150], hr: [150, -150] });
    if (t >= 40.2 && t < 41) burst(ctx, VX, 300, 160 * pop(t, 40.2, .2), '#ffe14d', 10);
    pill(ctx, 'SETTING UP... 🛠️', t, 26.0, 32.0, 500);
    pill(ctx, 'OPEN! ☕', t, 40.4, 44.0, 320);
    drawBubbles(ctx);
  }

  function emptyScene(ctx, t) {
    outside(ctx, t, t >= 51 ? 90 : 40);
    const gone = t >= 53.4;
    stand(ctx, t, { sign: !gone });
    if (t >= 53.4 && t < 56) { const k = prog(t, 53.4, 55.4); ctx.save(); ctx.translate(lerp(VX, 2100, k), TY + 95 - Math.sin(k * Math.PI) * 300); ctx.rotate(k * 8); rr(ctx, -130, -45, 260, 90, 10); inkFill(ctx, '#fff8e8', 6); txt(ctx, 'COCOA', 0, 3, 40, { stroke: 0, col: '#8a5a3b' }); ctx.restore(); }
    // a lonely snowball rolls past
    if (t >= 48 && t < 52) { const k = prog(t, 48, 52); ell(ctx, lerp(-100, 2000, k), GY + 30, 40, 40); inkFill(ctx, '#fff', 7); }
    drawChar(ctx, 'pip', { x: 560, y: GY, s: .9, expr: t >= 50 ? 'sad' : 'happy', look: [-1, 0], hl: t < 48 ? [-200, -330 + Math.sin(t * 10) * 30] : [-150, -150], hr: [150, -150] });
    drawChar(ctx, 'bo', { x: 1360, y: GY, s: .9, expr: t >= 55.4 ? 'sad' : (gone ? 'shock' : 'meh'), look: gone && t < 55.4 ? [1, -.4] : [-1, 0], hl: [-150, -150], hr: gone && t < 55.4 ? [200, -330] : [150, -150] });
    pill(ctx, '...NOBODY 😕', t, 49.6, 53.2, 420);
    pill(ctx, 'THE SIGN! 💨', t, 53.6, 57.6, 420);
    drawBubbles(ctx);
  }

  function mochiScene(ctx, t) {
    outside(ctx, t);
    const left = t < 63 ? 6 : Math.max(0, 6 - Math.floor((t - 63) / .6) - 1);
    stand(ctx, t, { sign: false, marsh: left || false, cups: 3 });
    // Mochi hops onto the counter and gobbles the marshmallows, then wears a white cream moustache
    let mx = 760, my = TY;
    if (t < 62) { const k = prog(t, 60.6, 62); mx = lerp(-100, 760, k); my = lerp(GY + 40, TY, Math.min(1, k * 1.4)) - Math.sin(k * Math.PI) * 120; }
    drawChar(ctx, 'mochi', { x: mx, y: my, s: .7, expr: t >= 68 ? 'smug' : (t >= 63 ? 'joy' : 'evil'), look: [1, .4], noShadow: true, hl: t >= 63 && t < 66 ? [100, -90 + Math.sin(t * 12) * 20] : [-120, -60], hr: [120, -60] });
    if (t >= 66.4) { ell(ctx, mx, my - 130, 34, 12); ctx.fillStyle = '#fff'; ctx.fill(); }
    const noticed = t >= 68;
    drawChar(ctx, 'pip', { x: 460, y: GY, s: .9, expr: t >= 71 ? 'laugh' : (noticed ? 'shock' : 'sad'), look: noticed ? [1, -.3] : [-1, .3], hl: t >= 71 ? [-200, -330] : [-150, -150], hr: t >= 71 ? [200, -330] : [150, -150] });
    drawChar(ctx, 'bo', { x: 1400, y: GY, s: .9, expr: t >= 74.2 ? 'happy' : (t >= 71 ? 'laugh' : (noticed ? 'shock' : 'sad')), look: noticed ? [-1, -.3] : [1, .3], hl: t >= 74.4 && t < 76 ? [-200, -330] : [-150, -150], hr: [150, -150] });
    if (t >= 74.4 && t < 75.6) emo(ctx, '💡', 1400, 400, 120 * pop(t, 74.4, .3));
    pill(ctx, 'MARSHMALLOW THIEF 😹', t, 68.4, 73.8, 660);
    drawBubbles(ctx);
  }

  function fixScene(ctx, t) {
    outside(ctx, t);
    const big = prog(t, 84, 86);
    stand(ctx, t, { big: big > 0 ? E.back(big) : 0, lights: t >= 88, marsh: 6 });
    const working = t >= 80 && t < 88;
    drawChar(ctx, 'pip', { x: 560, y: GY - (t >= 90.6 ? Math.abs(Math.sin(t * 6)) * 60 : 0), s: .9, expr: t >= 90.6 ? 'joy' : (working ? 'focus' : 'happy'), look: [1, -.4], hl: t >= 90.6 ? [-200, -330 + Math.sin(t * 12) * 40] : [-150, -150], hr: working ? [220, -330] : (t >= 90.6 ? [200, -330 - Math.sin(t * 12) * 40] : [150, -150]),
      held: working ? (c, a, b) => { c.beginPath(); c.moveTo(b[0], b[1]); c.lineTo(b[0] + 40, b[1] - 70); inkLine(c, 10, '#8a5a3b'); ell(c, b[0] + 46, b[1] - 80, 12, 16); c.fillStyle = '#ffe14d'; c.fill(); } : null });
    drawChar(ctx, 'bo', { x: 1360, y: GY, s: .9, expr: t >= 91 ? 'laugh' : (working ? 'focus' : 'happy'), look: [-1, -.4], hl: t >= 88.4 && t < 89.8 ? [-200, -360 + Math.sin(t * 30) * 30] : [-150, -150], hr: [150, -150],
      held: t >= 88 ? (c, a) => emo(c, '🔔', a[0], a[1] - 50, 60, Math.sin(t * 30) * .3) : null });
    pill(ctx, 'MAKE IT FUN! 🔔', t, 80.4, 86.0, 520);
    pill(ctx, 'NOW WE SHINE ✨', t, 91.0, 95.6, 520);
    drawBubbles(ctx);
  }

  function lineScene(ctx, t) {
    outside(ctx, t);
    const served = [101.0, 103.4, 105.8, 108.2].filter(x => t >= x).length;
    stand(ctx, t, { big: 1, lights: true, cups: Math.max(0, 3 - Math.floor(served / 2)), marsh: Math.max(1, 6 - served) });
    drawChar(ctx, 'pip', { x: 560, y: GY, s: .9, expr: t >= 109.4 ? 'laugh' : 'joy', look: [1, -.2], hl: [-150, -150], hr: [200, -230] });
    drawChar(ctx, 'bo', { x: 1300, y: GY, s: .9, expr: 'happy', look: [1, -.1], hl: [-200, -230], hr: [150, -150] });
    // kids walk in from the right and line up in front of the stand, each leaves with a cup
    const kids = [[KIDA, 98.0], [KIDB, 99.4], [KIDC, 100.8]];
    kids.forEach(([k, t0], i) => {
      if (t < t0) return;
      const x = keys(t, [[t0, 2100], [t0 + 1.4, 1500 + i * 150, E.out]]);
      const has = served > i;
      drawChar(ctx, k, { x, y: GY + 60, s: .7, expr: has ? 'joy' : 'happy', look: [-1, -.2], step: t < t0 + 1.4 ? t * 4 : 0, mouth: i === 0 ? talk('kid1') : 0, hl: [-120, -100], hr: has ? [80, -200] : [120, -100], held: has ? cupHeld : null });
    });
    for (let i = 0; i < 3; i++) { const k = ((t * .8 + i / 3) % 1); emo(ctx, '💛', 1600 + i * 80, 600 - k * 180, 44, 0, 1 - k); }
    pill(ctx, 'A LINE! 🎉', t, 99.0, 104.0, 360);
    pill(ctx, 'SOLD OUT! 🙌', t, 109.4, 112.0, 460);
    drawBubbles(ctx);
  }

  function shareScene(ctx, t) {
    outside(ctx, t);
    stand(ctx, t, { big: 1, lights: true, cups: 0, marsh: false, steam: false });
    const sharing = t >= 115.6;
    drawChar(ctx, 'pip', { x: sharing ? 800 : 560, y: GY, s: .9, expr: sharing ? 'happy' : (t >= 113.6 ? 'shock' : 'happy'), look: [1, .2], hl: [-150, -150], hr: sharing ? [150, -60] : [150, -150] });
    drawChar(ctx, 'bo', { x: sharing ? 1180 : 1360, y: GY, s: .9, expr: sharing ? 'happy' : 'meh', look: [-1, .2], hl: sharing ? [-150, -60] : [-150, -150], hr: [150, -150] });
    // one cup left, then two straws
    const cx = sharing ? 990 : VX + 110;
    if (sharing) { emo(ctx, '☕', cx, GY - 70, 90); for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(cx + s * 14, GY - 110); ctx.lineTo(cx + s * 110, GY - 150); inkLine(ctx, 6, '#ff3d5a'); } }
    else if (t >= 113.4) emo(ctx, '☕', cx, TY - 30, 70 + Math.sin(t * 6) * 6);
    if (sharing) for (let i = 0; i < 2; i++) { const k = ((t * .7 + i / 2) % 1); emo(ctx, '💛', 980 + (i - .5) * 60, 560 - k * 140, 46, 0, 1 - k); }
    pill(ctx, 'THE LAST CUP ☕', t, 113.6, 115.6, 500);
    pill(ctx, 'SHARE IT 💛', t, 116.0, 120.0, 380);
    drawBubbles(ctx);
  }

  function napScene(ctx, t) {
    outside(ctx, t, 20);
    stand(ctx, t, { big: 1, lights: true, cups: 0, marsh: false, steam: false, pot: true });
    // Mochi asleep in the empty pot, with a cream moustache
    drawChar(ctx, 'mochi', { x: VX, y: TY - 40, s: .6, expr: t >= 124 ? 'smug' : 'sleepy', look: [0, .2], noShadow: true, noFeet: true });
    rr(ctx, VX - 60, TY - 110, 120, 110, 16); inkFill(ctx, '#9aa4b1', 8);
    if (t < 124) for (let i = 0; i < 2; i++) { const k = ((t - 120) * .5 + i / 2) % 1; emo(ctx, '💤', VX + 70 + k * 80, TY - 260 - k * 120, 40, 0, 1 - k); }
    drawChar(ctx, 'pip', { x: keys(t, [[120, -200], [121.6, 560, E.out]]), y: GY, s: .9, expr: t >= 125 ? 'laugh' : 'happy', look: [1, -.4], step: t < 121.6 ? t * 3 : 0, hl: [-150, -150], hr: t >= 125 ? [200, -330] : [150, -150] });
    drawChar(ctx, 'bo', { x: keys(t, [[120.4, 2200], [122, 1360, E.out]]), y: GY, s: .9, expr: t >= 125.4 ? 'laugh' : 'happy', look: [-1, -.4], step: t > 120.4 && t < 122 ? t * 3 : 0, hl: [-150, -150], hr: [150, -150] });
    pill(ctx, "MOCHI'S BREAK ☕", t, 122.4, 129.6, 520);
    drawBubbles(ctx);
  }

  function endScene(ctx, t) {
    bgStripes(ctx, '#8a5a3b', '#7d5034', t);
    snowfall(ctx, t, 0, 0, W, H, 30, 3);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', 130.2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', 131.0, 360, 80);
    drawBubbles(ctx);
  }

  const SCENES = [[S.title, title], [S.idea, ideaScene], [S.build, buildScene], [S.empty, emptyScene], [S.mochi, mochiScene], [S.fix, fixScene], [S.line, lineScene], [S.share, shareScene], [S.nap, napScene], [S.end, endScene]];

  window.EPISODE = { id: 'lf07', size: 'landscape', title: 'Pip and the Hot Cocoa Stand', duration: DUR, thumbT: 91.4, lines, sfx, music,
    thumb: { t: 72.0, zoom: { z: 1.5, x: 900, y: 600 }, text: 'Mochi!', textPos: 'tr' },
    draw(ctx, t) {
      let i = 0; while (i + 1 < SCENES.length && t >= SCENES[i + 1][0]) i++;
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake: (t >= 53.4 && t < 53.8) ? 8 : 0 }, () => SCENES[i][1](ctx, t));
      for (const [tc] of SCENES.slice(1)) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
