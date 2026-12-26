// LF05 — Pip and the Giant Pillow Fort (original 16:9 long-form episode, ~2:16)
// A bored winter afternoon: Pip and Bo stack every pillow into one tall tower that wobbles and buries them.
// Bo draws a plan, they build a proper fort with chairs and a big blanket, and it's the best fort ever... until
// Mochi moves in and won't come out. Pip builds her a little room of her own from a box, and the brothers end the
// day inside the fort with popcorn and flashlight shadow stories.
// Value beat (BIBLE rule 7): planning before building, teamwork, and sharing kindly.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 220) => ({ text, x, y, w, h: 160, tx, ty });
  const GY = 900, FY = 760;
  const S = { title: 0, idea: 8, build: 24, collapse: 44, plan: 60, done: 76, mochi: 98, inside: 114, end: 130 }, DUR = 136;
  const PCOL = ['#ff5fa2', '#ffe14d', '#2bd47d', '#3a86ff', '#ff9f1c', '#9b5de5', '#ff3d5a', '#7ed957'];

  const lines = [
    L('pip', 1.2, .8, 'happy', B('🏰', 1300, 560, 1100, 700, 180)),
    L('pip', 9.4, .8, 'meh'), L('pip', 12.0, .8, 'joy', B('💡🏰', 560, 360, 640, 520)), L('bo', 19.2, .7, 'happy', B('👍', 1450, 330, 1350, 480, 180)),
    L('pip', 27.0, .6, 'laugh'), L('bo', 31.0, .6, 'focus'), L('pip', 35.0, .7, 'joy'), L('pip', 39.0, .6, 'focus'),
    L('pip', 44.4, .5, 'nervous'), L('bo', 45.0, .5, 'nervous'), L('pip', 46.2, .6, 'scream'), L('pip', 52.4, .6, 'laugh'), L('bo', 53.0, .8, 'laugh'), L('bo', 56.6, .8, 'happy', B('📝💡', 1300, 330, 1250, 480)),
    L('pip', 62.0, .6, 'happy'), L('bo', 65.0, .5, 'focus'), L('pip', 69.0, .5, 'focus'), L('pip', 74.6, .7, 'joy'),
    L('pip', 77.4, .9, 'joy'), L('bo', 78.0, .8, 'laugh'), L('pip', 85.0, .6, 'happy'), L('bo', 89.0, .6, 'happy', B('🍿', 1450, 330, 1350, 480, 180)),
    L('mochi', 100.6, .6, 'purr'), L('pip', 104.0, .6, 'shock'), L('mochi', 104.8, .7, 'meow'), L('bo', 105.6, .6, 'meh'), L('pip', 107.6, .8, 'happy', B('💡📦', 760, 360, 820, 520)), L('mochi', 112.0, .7, 'purr'),
    L('pip', 117.0, .7, 'whisper'), L('bo', 119.6, .7, 'laugh'), L('pip', 122.4, .7, 'laugh'), L('mochi', 125.4, .6, 'meow'), L('pip', 126.4, .9, 'laugh'), L('bo', 126.8, .8, 'laugh'),
    L('pip', 131.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 131.6, .6, 'happy'), L('mochi', 132.2, .6, 'meow'),
  ];
  const sfx = [
    { t: 0.1, name: 'whoosh' }, { t: .5, name: 'boing' }, { t: 1.0, name: 'sparkle' }, { t: 3.0, name: 'ding' },
    { t: 7.8, name: 'whoosh' }, { t: 8.4, name: 'crickets', dur: 2.6 }, { t: 12.0, name: 'ding' }, { t: 12.2, name: 'magic' }, ...[14.4, 15.2, 16.0, 16.8].map(t => ({ t, name: 'boing', p: .7 })), { t: 19.0, name: 'sparkle' },
    { t: 23.8, name: 'whoosh' }, ...Array.from({ length: 8 }, (_, i) => ({ t: 26 + i * 1.5, name: 'pop', p: 1 + i * .05 })), { t: 38.6, name: 'creak' }, { t: 39.6, name: 'pop', p: 1.5 }, { t: 40.4, name: 'sparkle' },
    { t: 43.8, name: 'whoosh' }, { t: 44.2, name: 'creak', p: .8 }, { t: 45.0, name: 'creak', p: .7 }, { t: 46.2, name: 'crash' }, ...[46.4, 46.6, 46.8, 47.0].map(t => ({ t, name: 'thud', p: 1.2 })), { t: 48.0, name: 'crickets', dur: 1.2 }, { t: 52.0, name: 'pop' }, { t: 52.3, name: 'pop', p: 1.2 }, { t: 56.4, name: 'scribble' },
    { t: 59.8, name: 'whoosh' }, { t: 61.0, name: 'scribble' }, { t: 64.0, name: 'scratch' }, { t: 66.0, name: 'scratch', p: 1.2 }, ...[68.4, 69.4, 70.4, 71.4].map(t => ({ t, name: 'boing', p: .8 })), { t: 72.6, name: 'whoosh', p: .6 }, { t: 74.4, name: 'ding' },
    { t: 75.8, name: 'whoosh' }, { t: 76.4, name: 'sparkle' }, { t: 77.0, name: 'magic' }, { t: 84.0, name: 'tiptoe' }, { t: 88.4, name: 'pop' }, { t: 89.0, name: 'pop', p: 1.2 }, { t: 92.0, name: 'switch' },
    { t: 97.8, name: 'whoosh' }, { t: 99.6, name: 'tiptoe', p: 1.3 }, { t: 100.4, name: 'tiptoe', p: 1.3 }, { t: 103.6, name: 'tiptoe' }, { t: 104.0, name: 'scratch' }, { t: 105.4, name: 'crickets', dur: 1.0 }, { t: 107.4, name: 'ding' }, { t: 108.4, name: 'scratch' }, { t: 110.4, name: 'pop' }, { t: 111.6, name: 'sparkle' },
    { t: 113.8, name: 'whoosh' }, { t: 115.0, name: 'switch' }, { t: 117.4, name: 'magic', p: .7 }, { t: 120.0, name: 'boing', p: 1.3 }, { t: 122.4, name: 'magic', p: .9 }, { t: 125.0, name: 'pop' }, { t: 126.4, name: 'rimshot' },
    { t: 129.8, name: 'whoosh' }, { t: 130.4, name: 'sparkle' }, { t: 134.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 116, seed: 505, sections: [
    { t0: 0, t1: S.idea, gain: .85 }, { t0: S.idea, t1: 12, style: 'sneaky', gain: .5 }, { t0: 12, t1: 44, gain: .85 }, { t0: 44, t1: 46.2, style: 'sneaky', gain: .6 }, { t0: 46.2, t1: S.plan, gain: .8 },
    { t0: S.plan, t1: S.mochi, gain: .85 }, { t0: S.mochi, t1: 107.4, style: 'quirky', gain: .75 }, { t0: 107.4, t1: S.inside, gain: .85 }, { t0: S.inside, t1: 125, style: 'sneaky', gain: .5 }, { t0: 125, t1: DUR, gain: .9 }] };

  // ---------- helpers ----------
  function pillow(ctx, x, y, w, h, col, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rr(ctx, -w / 2, -h, w, h, h * .45); inkFill(ctx, col, 7);
    ctx.save(); ctx.setLineDash([10, 8]); rr(ctx, -w / 2 + 12, -h + 10, w - 24, h - 20, h * .35); inkLine(ctx, 3, 'rgba(27,21,48,.35)'); ctx.restore(); ctx.restore();
  }
  function room(ctx) {
    bgRoom(ctx, { wall: '#ffb86b', wall2: '#f6a95a', floor: '#c98a5b', floorY: FY, window: 1560, snow: true, snowPile: .5 });
    ell(ctx, 960, 990, 620, 70); inkFill(ctx, '#9b5de5', 8); ell(ctx, 960, 990, 500, 46); inkLine(ctx, 5, 'rgba(255,255,255,.5)');
  }
  function couch(ctx, x, cushions = true) {
    rr(ctx, x - 300, 620, 600, 200, 50); inkFill(ctx, '#3a86ff', 10);
    for (const s of [-1, 1]) { rr(ctx, x + s * 300 - 55, 690, 110, 220, 46); inkFill(ctx, '#2f74e8', 9); }
    rr(ctx, x - 250, 790, 500, 110, 36); inkFill(ctx, '#4c94ff', 9);
    if (cushions) { pillow(ctx, x - 130, 800, 200, 120, PCOL[0], -.08); pillow(ctx, x + 130, 800, 200, 120, PCOL[1], .08); }
  }
  function chair(ctx, x, flip = 1) {
    rr(ctx, x - 90, 720, 180, 26, 8); inkFill(ctx, '#8a5a3b', 8);
    rr(ctx, x - flip * 90 - (flip > 0 ? 0 : -0), 470, 26 * 1, 260, 8); inkFill(ctx, '#8a5a3b', 8);
    for (const s of [-1, 1]) { rr(ctx, x + s * 76 - 8, 746, 16, 160, 5); inkFill(ctx, '#7a4e33', 6); }
  }
  function fort(ctx, t, o = {}) {
    chair(ctx, 640, 1); chair(ctx, 1280, -1);
    // couch cushions as side walls
    pillow(ctx, 560, GY + 10, 120, 200, PCOL[2]); pillow(ctx, 1360, GY + 10, 120, 200, PCOL[3]);
    // the blanket roof
    ctx.beginPath(); ctx.moveTo(520, GY); ctx.lineTo(540, 500); ctx.quadraticCurveTo(960, 330, 1380, 500); ctx.lineTo(1400, GY); ctx.closePath(); inkFill(ctx, '#ff5fa2', 10);
    for (let i = 0; i < 18; i++) { ell(ctx, 600 + (i % 6) * 150, 520 + Math.floor(i / 6) * 120 - Math.sin(((i % 6) / 5) * Math.PI) * 60, 16, 16); ctx.fillStyle = '#ffd1e6'; ctx.fill(); }
    // entrance flap
    ctx.beginPath(); ctx.moveTo(860, GY); ctx.quadraticCurveTo(960, 560, 1060, GY); ctx.closePath(); inkFill(ctx, '#2b2842', 8);
    if (o.flag) { ctx.beginPath(); ctx.moveTo(960, 420); ctx.lineTo(960, 260); inkLine(ctx, 8, '#8a5a3b'); ctx.beginPath(); ctx.moveTo(960, 260); ctx.lineTo(1060, 290); ctx.lineTo(960, 320); ctx.closePath(); inkFill(ctx, '#2bd47d', 6); }
    if (o.lights) for (let i = 0; i < 11; i++) { const x = 560 + i * 80, y = 480 - Math.sin((i / 10) * Math.PI) * 140 + 30; ell(ctx, x, y, 10, 13); ctx.fillStyle = PCOL[i % 8]; ctx.fill(); if (Math.sin(t * 3 + i) > 0) { ctx.save(); ctx.globalAlpha *= .3; ell(ctx, x, y, 26, 26); ctx.fill(); ctx.restore(); } }
  }
  function box(ctx, x, y, s = 1, sign = false) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -150, -200, 300, 200, 10); inkFill(ctx, '#d9a066', 9);
    ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(0, -150, 70, 0); ctx.closePath(); inkFill(ctx, '#2b2842', 7);
    if (sign) { rr(ctx, -110, -260, 220, 60, 10); inkFill(ctx, '#fff8e8', 6); txt(ctx, 'MOCHI', 0, -228, 34, { stroke: 0, col: '#ff5fa2' }); }
    ctx.restore();
  }
  function pill(ctx, text, t, t0, t1, w) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(W / 2, 140); ctx.scale(p, p); ctx.rotate(-.03); rr(ctx, -w / 2, -54, w, 108, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 56, { stroke: 10 }); ctx.restore(); }
  function stack(ctx, n, x, wob, t) { for (let i = 0; i < n; i++) pillow(ctx, x + Math.sin(i * 1.7) * 18 + wob * i * i * .8, GY + 10 - i * 78, 230 - (i % 3) * 20, 80, PCOL[i % 8], wob * .02 * i + Math.sin(i * 2.3) * .04); }

  // ---------- scenes ----------
  function title(ctx, t) {
    bgStripes(ctx, '#ff9f1c', '#f48f12', t);
    for (let i = 0; i < 4; i++) pillow(ctx, 260 + i * 60, 1060 - i * 70, 200, 80, PCOL[i], Math.sin(i) * .1);
    drawChar(ctx, 'pip', { x: keys(t, [[0, -300], [.6, 1100, E.back]]), y: 1000, s: 1.05, expr: 'joy', look: [-.3, -.2], hl: [-170, -330], hr: t > 1 && t < 2.4 ? [200, -440 + Math.sin(t * 16) * 40] : [170, -280] });
    if (t > 2.2) drawChar(ctx, 'bo', { x: keys(t, [[2.2, 2200], [2.7, 1500, E.out]]), y: 1000, s: .9, expr: 'happy', look: [-1, 0], hl: [-140, -250], hr: [150, -250] });
    if (t > 3.6) drawChar(ctx, 'mochi', { x: 700, y: 1010, s: .8, expr: 'happy', look: [1, 0] });
    caption(ctx, '*Blorp Toons*', 0.2, 170, 120);
    caption(ctx, 'Pip and the *Giant Pillow Fort* 🏰', 1.0, 340, 92);
    drawBubbles(ctx);
  }

  function ideaScene(ctx, t) {
    room(ctx);
    const grabbing = t >= 14.2 && t < 18.0;
    const taken = Math.min(2, Math.floor(prog(t, 14.2, 17.6) * 3));
    couch(ctx, 760, false);
    if (taken < 1) pillow(ctx, 630, 800, 200, 120, PCOL[0], -.08);
    if (taken < 2) pillow(ctx, 890, 800, 200, 120, PCOL[1], .08);
    // the pile on the floor
    if (taken >= 1) pillow(ctx, 1260, GY + 30, 200, 100, PCOL[0], .1);
    if (taken >= 2) pillow(ctx, 1290, GY - 50, 200, 100, PCOL[1], -.1);
    if (t >= 17.6) pillow(ctx, 1240, GY - 130, 180, 90, PCOL[4], .06);
    const sitting = t < 12.6;
    const px = sitting ? 700 : (grabbing ? 760 + Math.sin((t - 14.2) * 3) * 260 : 1060);
    drawChar(ctx, 'pip', { x: px, y: sitting ? 840 : GY, s: .85, noShadow: sitting, expr: sitting ? (t >= 12 ? 'joy' : 'meh') : 'joy', look: sitting ? [0, .2] : [1, -.2], tilt: sitting && t < 12 ? -.15 : 0,
      step: grabbing ? t * 3 : 0, hl: sitting ? [-150, -60] : [-150, -300], hr: sitting ? [150, -60] : [150, -300] });
    drawChar(ctx, 'bo', { x: keys(t, [[18.4, 2200], [19.6, 1560, E.out]]), y: GY, s: .9, expr: 'happy', look: [-1, -.1], hl: [-150, -150], hr: t >= 19.6 ? [200, -360] : [150, -150], step: t < 19.6 ? t * 3 : 0 });
    if (t >= 12 && t < 13.4) emo(ctx, '💡', 700, 380, 140 * pop(t, 12, .3));
    pill(ctx, 'BORED... 😑', t, 8.8, 11.8, 400);
    pill(ctx, 'PILLOW FORT! 🏰', t, 14.4, 18.4, 520);
    drawBubbles(ctx);
  }

  function buildScene(ctx, t) {
    room(ctx);
    const n = Math.min(9, 1 + Math.floor(prog(t, 25, 39.6) * 9));
    const wob = Math.sin(t * 3) * Math.max(0, (n - 5)) * .6;
    stack(ctx, n, 960, wob, t);
    // a chair for Pip to stand on at the end
    const onChair = t >= 37.6;
    if (onChair) chair(ctx, 1270, -1);
    drawChar(ctx, 'bo', { x: 700, y: GY, s: .9, expr: t >= 36 ? 'nervous' : 'focus', look: [1, -.4], hl: [100, -180], hr: [210, -180], held: t < 36 ? (c, a, b) => pillow(c, 155, -150, 160, 70, PCOL[(Math.floor(t) + 3) % 8]) : null });
    drawChar(ctx, 'pip', { x: onChair ? 1270 : 1260, y: onChair ? 720 : GY, s: .85, noShadow: onChair, expr: t >= 40.2 ? 'joy' : (onChair ? 'focus' : 'laugh'), look: [-1, -.5],
      hl: onChair && t < 40.2 ? [-230, -330] : [-150, -300], hr: [150, -300], held: onChair && t < 39.6 ? (c, a) => pillow(c, a[0] - 60, a[1] + 20, 150, 60, PCOL[2]) : null });
    if (t >= 40.2) for (let i = 0; i < 5; i++) emo(ctx, '✨', 960 + Math.cos(t * 3 + i) * 220, GY - 9 * 78 + Math.sin(t * 3 + i) * 60, 44);
    pill(ctx, 'HIGHER! HIGHER! ⬆️', t, 28.0, 34.0, 600);
    pill(ctx, 'TALLEST TOWER EVER 😎', t, 40.4, 44.0, 700);
    drawBubbles(ctx);
  }

  function collapseScene(ctx, t) {
    room(ctx);
    const fall = t >= 46.2;
    const k = Math.min(1, prog(t, 46.2, 47.0));
    if (!fall) stack(ctx, 9, 960, Math.sin(t * 7) * (1 + prog(t, 44, 46.2) * 4), t);
    const buried = fall && t < 52.0;
    if (fall) for (let i = 0; i < 9; i++) {
      const tx = 600 + hash(i) * 720, ty = GY + 20 - hash(i + 4) * 120;
      const x = lerp(960 + Math.sin(i * 1.7) * 18, tx, E.out(k)), y = lerp(GY + 10 - i * 78, ty, E.in(k));
      if (t < 52.0 || hash(i + 9) > .3) pillow(ctx, t >= 52 ? lerp(tx, tx + (tx - 960) * .3, prog(t, 52, 52.4)) : x, y, 220, 80, PCOL[i % 8], lerp(0, (hash(i + 2) - .5) * 1.6, k));
    }
    // the brothers on each side, then buried under the pillows
    if (!buried) {
      drawChar(ctx, 'bo', { x: t >= 52 ? 1240 : 700, y: GY, s: .9, expr: t >= 52.8 ? 'laugh' : 'nervous', look: [1, -.6], hl: t >= 56 ? [-150, -150] : [-150, -300], hr: t >= 56 ? [180, -230] : [150, -300],
        held: t >= 56 ? (c, a, b) => { rr(c, b[0] - 10, b[1] - 80, 130, 100, 6); inkFill(c, '#fff8e8', 6); } : null });
      drawChar(ctx, 'pip', { x: t >= 52 ? 760 : 1240, y: GY, s: .85, expr: t >= 52.2 ? 'laugh' : 'nervous', look: [-1, -.6], sweat: t < 46.2 ? 1 : 0, hl: [-150, -300], hr: [150, -300] });
    }
    if (buried) { for (const ex of [760, 1180]) { ell(ctx, ex - 18, GY - 160, 12, 16); ctx.fillStyle = '#2b2842'; ctx.fill(); ell(ctx, ex + 18, GY - 160, 12, 16); ctx.fill(); } }
    if (fall && t < 46.6) burst(ctx, 960, GY - 200, 260 * pop(t, 46.2, .2), '#ffe14d', 12);
    if (t >= 56.4) { emo(ctx, '📝', 1300, 520, 90 * pop(t, 56.4, .3)); }
    pill(ctx, 'OOPS! 😵', t, 47.0, 51.6, 320);
    drawBubbles(ctx);
  }

  function planScene(ctx, t) {
    room(ctx);
    // Bo shows the plan, they push two chairs into place, add cushion walls and drape the blanket
    const chairsIn = E.out(prog(t, 64, 68));
    chair(ctx, lerp(300, 640, chairsIn), 1); chair(ctx, lerp(1620, 1280, chairsIn), -1);
    if (t >= 68.4) pillow(ctx, 560, GY + 10, 120, 200 * Math.min(1, prog(t, 68.4, 69.0)), PCOL[2]);
    if (t >= 70.4) pillow(ctx, 1360, GY + 10, 120, 200 * Math.min(1, prog(t, 70.4, 71.0)), PCOL[3]);
    if (t >= 72.4) { const k = E.out(prog(t, 72.4, 73.6)); ctx.beginPath(); ctx.moveTo(520, lerp(470, GY, k)); ctx.lineTo(540, lerp(440, 500, k)); ctx.quadraticCurveTo(960, lerp(260, 330, k), 1380, lerp(440, 500, k)); ctx.lineTo(1400, lerp(470, GY, k)); ctx.closePath(); inkFill(ctx, '#ff5fa2', 10); }
    if (t < 64) { // the plan on paper
      const p = pop(t, 60.4, .3); ctx.save(); ctx.translate(960, 440); ctx.scale(p, p); ctx.rotate(-.04);
      rr(ctx, -260, -170, 520, 340, 12); inkFill(ctx, '#fff8e8', 8);
      ctx.beginPath(); ctx.moveTo(-180, 110); ctx.lineTo(-180, -10); ctx.quadraticCurveTo(0, -120, 180, -10); ctx.lineTo(180, 110); inkLine(ctx, 7, '#3a86ff');
      for (const s of [-1, 1]) { rr(ctx, s * 180 - 20, 10, 40, 100, 4); inkLine(ctx, 5, '#8a5a3b'); }
      txt(ctx, 'FORT PLAN', 0, -130, 34, { stroke: 0, col: '#2b2842' }); ctx.restore();
    }
    const working = t >= 64 && t < 74;
    drawChar(ctx, 'bo', { x: t < 64 ? 1150 : lerp(1700, 1500, chairsIn), y: GY, s: .9, expr: t >= 74.4 ? 'laugh' : 'focus', look: t < 64 ? [-1, -.2] : [-1, .2], hl: t < 64 ? [-200, -300] : [-200, -200], hr: [150, -150], step: working ? t * 2 : 0 });
    drawChar(ctx, 'pip', { x: t < 64 ? 760 : lerp(200, 400, chairsIn), y: GY, s: .85, expr: t >= 74.4 ? 'joy' : (t < 64 ? 'happy' : 'focus'), look: t < 64 ? [1, -.2] : [1, .2], hl: [-150, -200], hr: [200, -200], step: working ? t * 2 : 0 });
    pill(ctx, 'THE PLAN 📝', t, 60.6, 63.8, 420);
    pill(ctx, 'TEAMWORK 💪', t, 68.2, 72.4, 460);
    drawBubbles(ctx);
  }

  function doneScene(ctx, t) {
    room(ctx);
    fort(ctx, t, { flag: true, lights: t >= 92 });
    const inside = t >= 84 && t < 87.6;
    if (!inside) drawChar(ctx, 'pip', { x: t < 84 ? 380 : 720, y: GY, s: .85, expr: 'joy', look: [1, -.3], hl: [-200, -330], hr: [200, -330] });
    else { ell(ctx, 960, GY - 120, 18, 22); ctx.fillStyle = '#ffe14d'; ctx.fill(); ell(ctx, 1000, GY - 120, 18, 22); ctx.fill(); } // eyes in the dark doorway
    drawChar(ctx, 'bo', { x: t < 88 ? 1580 : 1200, y: GY, s: .9, expr: t >= 78 ? 'laugh' : 'happy', look: [-1, -.3], hl: [-200, -330], hr: [200, -330],
      held: t >= 88 ? (c, a, b) => { emo(c, '🍿', a[0], a[1] - 30, 70); emo(c, '🔦', b[0], b[1] - 30, 60); } : null });
    if (t >= 76.4 && t < 77.2) burst(ctx, 960, 400, 220 * pop(t, 76.4, .2), '#ffe14d', 12);
    pill(ctx, 'THE BEST FORT EVER 🏰', t, 78.6, 85.0, 680);
    pill(ctx, 'SNACK TIME 🍿', t, 89.0, 95.0, 460);
    drawBubbles(ctx);
  }

  function mochiScene(ctx, t) {
    room(ctx);
    fort(ctx, t, { flag: true, lights: true });
    // Mochi slips in while the brothers are away; when they come back she sits in the doorway and won't move
    const inFort = t >= 100.4;
    if (t >= 99.2 && t < 100.4) drawChar(ctx, 'mochi', { x: lerp(300, 960, prog(t, 99.2, 100.4)), y: GY + 40, s: .78, expr: 'evil', look: [1, 0], step: t * 3 });
    const moved = t >= 110.4;
    if (inFort && !moved) drawChar(ctx, 'mochi', { x: 960, y: GY + 20, s: .8, expr: t >= 104.8 ? 'smug' : 'happy', look: [0, .2] });
    box(ctx, 1640, GY + 40, .9, t >= 109.4);
    if (moved) drawChar(ctx, 'mochi', { x: 1640, y: GY + 10, s: .72, expr: 'happy', look: [-1, .2] });
    const back = t >= 103.4;
    drawChar(ctx, 'pip', { x: back ? (t >= 107.6 && t < 109.4 ? lerp(700, 1400, prog(t, 107.6, 108.6)) : (t >= 109.4 ? 1400 : 700)) : -300, y: GY, s: .85, expr: t >= 107.4 ? 'happy' : (t >= 104 ? 'shock' : 'happy'), look: [1, .3], step: t >= 107.6 && t < 108.6 ? t * 3 : 0,
      hl: t >= 109.4 && t < 110.4 ? [200, -100] : [-150, -150], hr: [150, -150], held: back && t < 104 ? (c, a, b) => pillow(c, b[0] + 20, b[1], 140, 60, PCOL[5]) : null });
    if (back) drawChar(ctx, 'bo', { x: 420, y: GY, s: .9, expr: t >= 111.6 ? 'laugh' : (t >= 105.6 ? 'meh' : 'happy'), look: [1, .2], hl: [-150, -150], hr: [150, -150] });
    if (t >= 107.4 && t < 108.6) emo(ctx, '💡', 700, 400, 130 * pop(t, 107.4, .3));
    if (moved) for (let i = 0; i < 3; i++) emo(ctx, '💖', 1580 + i * 60, 600 - ((t - 110.4 + i * .4) * 90 % 120), 40);
    pill(ctx, "MOCHI'S FORT NOW 😼", t, 104.6, 107.2, 640);
    pill(ctx, 'A ROOM FOR MOCHI 📦', t, 109.6, 113.8, 620);
    drawBubbles(ctx);
  }

  function insideScene(ctx, t) {
    // inside the fort: dark blanket walls, a flashlight spot on the back wall, hand-shadow animals
    ctx.fillStyle = '#3b2050'; ctx.fillRect(0, 0, W, H);
    ctx.beginPath(); ctx.moveTo(0, 300); ctx.quadraticCurveTo(W / 2, -80, W, 300); ctx.lineTo(W, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fillStyle = '#2a1640'; ctx.fill();
    for (let i = 0; i < 24; i++) { ell(ctx, 120 + (i % 8) * 240, 200 + Math.floor(i / 8) * 200, 18, 18); ctx.fillStyle = 'rgba(255,209,230,.25)'; ctx.fill(); }
    ctx.fillStyle = '#5a3a2b'; ctx.fillRect(0, GY + 20, W, H - GY);
    const on = t >= 115.0;
    if (on) { const g = ctx.createRadialGradient(960, 400, 20, 960, 400, 360); g.addColorStop(0, 'rgba(255,246,201,.95)'); g.addColorStop(1, 'rgba(255,246,201,0)'); ctx.fillStyle = g; ctx.fillRect(560, 40, 800, 720); }
    // shadow shapes in the light
    ctx.fillStyle = 'rgba(27,21,48,.85)';
    if (t >= 117.4 && t < 121.6) { const fl = Math.sin(t * 8) * 30; ctx.beginPath(); ctx.moveTo(960, 420); ctx.quadraticCurveTo(860, 330 - fl, 780, 380); ctx.quadraticCurveTo(870, 400, 960, 440); ctx.quadraticCurveTo(1050, 400, 1140, 380); ctx.quadraticCurveTo(1060, 330 - fl, 960, 420); ctx.fill(); }
    if (t >= 122.4 && t < 125.4) { ell(ctx, 960, 420, 120, 80); ctx.fill(); ell(ctx, 1060, 450, 70, 40); ctx.fill(); ctx.beginPath(); ctx.moveTo(900, 360); ctx.lineTo(880, 260 + Math.sin(t * 6) * 20); ctx.lineTo(950, 350); ctx.fill(); }
    drawChar(ctx, 'pip', { x: 620, y: GY + 40, s: .95, expr: t >= 126.4 ? 'laugh' : (t >= 117 ? 'joy' : 'happy'), look: [1, -.5], hl: [130, -110], hr: [200, -90], held: (c, a, b) => emo(c, '🔦', b[0] + 20, b[1] - 10, 60, -.6) });
    drawChar(ctx, 'bo', { x: 1320, y: GY + 40, s: .9, expr: t >= 119.6 ? 'laugh' : 'happy', look: [-1, -.5], hl: [-150, -200], hr: [150, -200], held: (c, a, b) => emo(c, '🍿', a[0] - 10, a[1] - 30, 70) });
    if (t >= 125.0) { const p = E.back(prog(t, 125.0, 125.4)); drawChar(ctx, 'mochi', { x: 960, y: lerp(1200, GY + 50, p), s: .8, expr: 'smug', look: [0, -.4] }); }
    pill(ctx, 'SHADOW STORIES 🔦', t, 117.0, 123.0, 560);
    drawBubbles(ctx);
  }

  function endScene(ctx, t) {
    bgStripes(ctx, '#ff9f1c', '#f48f12', t);
    for (let i = 0; i < 4; i++) pillow(ctx, 240 + i * 50, 1060 - i * 70, 200, 80, PCOL[i], Math.sin(i) * .1);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'mochi', { x: 560, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', 130.2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', 131.0, 360, 80);
    drawBubbles(ctx);
  }

  const SCENES = [[S.title, title], [S.idea, ideaScene], [S.build, buildScene], [S.collapse, collapseScene], [S.plan, planScene], [S.done, doneScene], [S.mochi, mochiScene], [S.inside, insideScene], [S.end, endScene]];

  window.EPISODE = { id: 'lf05', size: 'landscape', title: 'Pip and the Giant Pillow Fort', duration: DUR, thumbT: 78.6, lines, sfx, music,
    thumb: { t: 40.0, zoom: { z: 1.6, x: 980, y: 560 }, text: 'Too tall!', textPos: 'tl' },
    draw(ctx, t) {
      let i = 0; while (i + 1 < SCENES.length && t >= SCENES[i + 1][0]) i++;
      const shake = (t >= 46.2 && t < 46.8) ? 16 : 0;
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake }, () => SCENES[i][1](ctx, t));
      for (const [tc] of SCENES.slice(1)) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
