// LF03 — Pip and the Runaway Robot Vacuum (original 16:9 long-form episode, ~2:16)
// A new robot vacuum arrives and Pip names it Robo. Robo loves crumbs so much that it slurps up Pip's controller
// and zooms away. Pip chases it through the house, Bo's laundry-basket trap catches Pip instead, and Mochi turns
// Robo into her own little car. Pip's plan: a trail of cookie crumbs into the big cardboard box. Robo is caught,
// the controller comes back, and Pip is kind to Robo instead of angry, so Robo becomes part of the family.
// Value beat (BIBLE rule 7): a calm, clever plan and kindness after a mishap.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 220) => ({ text, x, y, w, h: 160, tx, ty });
  const GY = 900, FY = 760;
  const S = { title: 0, meet: 8, chase: 24, kitchen: 46, ride: 62, plan: 84, caught: 100, friend: 116, end: 130 }, DUR = 136;

  const lines = [
    L('pip', 1.2, .8, 'happy', B('🤖', 1300, 560, 1100, 700, 180)),
    L('pip', 10.8, .8, 'joy', B('🤖😍', 1150, 420, 1000, 580)),
    L('pip', 15.0, .6, 'laugh'), L('bo', 20.6, .7, 'laugh'),
    L('pip', 25.0, .6, 'focus'), L('pip', 27.8, .5, 'shock'), L('pip', 29.0, .8, 'scream'), L('pip', 33.6, .6, 'shock'), L('pip', 38.4, .7, 'scream'),
    L('bo', 48.6, .7, 'smug', B('🧺😎', 1450, 330, 1350, 480)), L('bo', 52.6, .5, 'shock'), L('pip', 54.2, .6, 'sad'), L('bo', 55.6, .9, 'laugh'),
    L('mochi', 64.6, .6, 'meow'), L('mochi', 67.4, .7, 'purr'), L('pip', 68.4, .6, 'shock'), L('bo', 69.0, .6, 'shock'), L('pip', 74.8, .5, 'scream'), L('bo', 75.0, .5, 'scream'),
    L('pip', 86.0, .8, 'joy', B('💡🍪', 760, 380, 820, 540)), L('bo', 88.4, .6, 'happy'), L('pip', 95.0, .5, 'whisper'),
    L('pip', 107.8, .7, 'joy'), L('bo', 108.0, .7, 'laugh'), L('pip', 112.4, .7, 'sad'), L('pip', 114.0, .8, 'happy', B('💙', 760, 380, 820, 540, 180)),
    L('pip', 119.0, .7, 'laugh'), L('bo', 120.6, .6, 'happy'), L('mochi', 125.0, .8, 'purr'),
    L('pip', 131.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 131.6, .6, 'happy'), L('mochi', 132.2, .6, 'meow'),
  ];
  const beep = (t, p = 1.4) => ({ t, name: 'notif', p });
  const sfx = [
    { t: 0.1, name: 'whoosh' }, { t: .5, name: 'boing' }, { t: 1.0, name: 'sparkle' }, { t: 2.2, name: 'zoom' }, { t: 3.0, name: 'ding' },
    { t: 7.8, name: 'whoosh' }, { t: 9.4, name: 'scratch' }, { t: 10.4, name: 'creak' }, { t: 10.6, name: 'magic' }, { t: 12.4, name: 'thud', p: 1.3 }, { t: 13.6, name: 'switch' }, beep(13.9), beep(14.2, 1.7), { t: 14.6, name: 'sparkle' },
    ...Array.from({ length: 6 }, (_, i) => ({ t: 15.4 + i * .7, name: 'pop', p: 1.2 + i * .05 })), { t: 19.6, name: 'zoom', p: 1.2 }, { t: 20.4, name: 'pop', p: 1.4 }, { t: 21.0, name: 'pop', p: 1.5 },
    { t: 23.8, name: 'whoosh' }, { t: 24.4, name: 'clicks', dur: 2.6 }, { t: 26.6, name: 'tiptoe' }, { t: 27.4, name: 'flush', p: 1.6 }, beep(27.9, 1.9), { t: 28.2, name: 'zoom' },
    ...[29.4, 30.4, 31.4, 32.4, 36.6, 37.6, 38.6, 39.6, 40.6, 41.6, 42.6].map(t => ({ t, name: 'tiptoe', p: 1.3 })), { t: 33.6, name: 'boing', p: .7 }, { t: 34.0, name: 'thud' }, { t: 34.6, name: 'crickets', dur: .9 }, { t: 44.0, name: 'zoom', p: .9 },
    { t: 45.8, name: 'whoosh' }, { t: 47.0, name: 'zoom', p: 1.1 }, { t: 48.4, name: 'tiptoe' }, { t: 50.6, name: 'drumroll', dur: 1.6 }, { t: 52.4, name: 'slam' }, beep(52.8, 1.9), { t: 53.4, name: 'tiptoe', p: 1.4 }, { t: 54.0, name: 'slam' }, { t: 54.4, name: 'trombone' }, { t: 55.6, name: 'rimshot' }, { t: 58.4, name: 'zoom' },
    { t: 61.8, name: 'whoosh' }, { t: 64.2, name: 'boing', p: .9 }, { t: 64.6, name: 'pop' }, beep(65.0), { t: 66.0, name: 'zoom', p: .8 }, { t: 67.2, name: 'honk' }, { t: 71.0, name: 'honk', p: 1.2 }, { t: 74.6, name: 'boing', p: .6 }, { t: 74.8, name: 'thud' }, { t: 75.2, name: 'sparkle' }, { t: 80.4, name: 'zoom', p: .9 },
    { t: 83.8, name: 'whoosh' }, { t: 86.0, name: 'ding' }, { t: 86.2, name: 'magic' }, ...Array.from({ length: 10 }, (_, i) => ({ t: 89 + i * .7, name: 'pop', p: 1.6 })), { t: 96.0, name: 'scratch' }, { t: 97.0, name: 'tiptoe' },
    { t: 99.8, name: 'whoosh' }, beep(101.0), ...Array.from({ length: 8 }, (_, i) => ({ t: 102 + i * .6, name: 'pop', p: 1.3 + i * .04 })), { t: 107.2, name: 'slam' }, { t: 107.6, name: 'ding' }, { t: 108.6, name: 'hit' },
    { t: 110.4, name: 'creak' }, { t: 110.8, name: 'sparkle' }, beep(112.0, .8), { t: 112.3, name: 'bloop_down' }, { t: 113.6, name: 'magic' }, beep(114.2, 1.6), beep(114.5, 1.9),
    { t: 115.8, name: 'whoosh' }, { t: 117.4, name: 'stamp' }, { t: 118.0, name: 'sparkle' }, { t: 121.0, name: 'clicks', dur: 2 }, { t: 126.0, name: 'zip', p: .5 }, { t: 128.4, name: 'rimshot' },
    { t: 129.8, name: 'whoosh' }, { t: 130.4, name: 'sparkle' }, { t: 134.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 122, seed: 503, sections: [
    { t0: 0, t1: S.chase, gain: .85 }, { t0: S.chase, t1: 27.4, style: 'quirky', gain: .7 }, { t0: 27.4, t1: S.kitchen, tempo: 1.4, gain: .9 }, { t0: S.kitchen, t1: 52.4, style: 'sneaky', gain: .7 },
    { t0: 52.4, t1: S.ride, gain: .85 }, { t0: S.ride, t1: S.plan, style: 'quirky', tempo: 1.2, gain: .85 }, { t0: S.plan, t1: 101, style: 'sneaky', gain: .65 }, { t0: 101, t1: DUR, gain: .9 }] };

  // ---------- helpers ----------
  function vac(ctx, x, y, s = 1, t = 0, o = {}) {
    const dir = o.dir || 1, mood = o.mood || 'happy', on = o.on !== false;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ell(ctx, 0, 8, 140, 18); ctx.fillStyle = 'rgba(27,21,48,.18)'; ctx.fill();
    // spinning side brush at the front
    if (on) { ctx.save(); ctx.translate(dir * 112, 0); ctx.rotate(t * 20 * dir); for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI * 2 / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(34, 0); inkLine(ctx, 5, '#8a8aa8'); } ctx.restore(); }
    rr(ctx, -120, -62, 240, 62, 30); inkFill(ctx, '#e8eef5', 9);
    ell(ctx, 0, -62, 118, 22); inkFill(ctx, '#5b5680', 8); ell(ctx, 0, -64, 34, 9); ctx.fillStyle = on ? '#3a86ff' : '#8a8aa8'; ctx.fill();
    if (o.name) { rr(ctx, -54, -24, 108, 20, 6); ctx.fillStyle = '#ffe14d'; ctx.fill(); txt(ctx, 'ROBO', 0, -13, 16, { stroke: 0, col: '#2b2842' }); }
    // face on the front
    const ex = dir * 22;
    for (const d of [-1, 1]) {
      const cx = ex + d * 30, cy = o.name ? -40 : -32;
      if (!on) { ctx.beginPath(); ctx.moveTo(cx - 10, cy); ctx.lineTo(cx + 10, cy); inkLine(ctx, 5); continue; }
      if (mood === 'sad') { ctx.beginPath(); ctx.arc(cx, cy - 4, 10, .2, Math.PI - .2); inkLine(ctx, 5, '#2b2842'); continue; }
      if (mood === 'love') { emo(ctx, '💙', cx, cy, 22); continue; }
      ell(ctx, cx, cy, 9, 11); ctx.fillStyle = '#7ef0ff'; ctx.fill(); ell(ctx, cx, cy, 9, 11); inkLine(ctx, 4);
      if (mood === 'greedy') { ctx.beginPath(); ctx.moveTo(cx - 12, cy - 18 - d * 4); ctx.lineTo(cx + 12, cy - 18 + d * 4); inkLine(ctx, 5); }
    }
    if (o.controller) controller(ctx, 0, -92, .55, Math.sin(t * 3) * .1);
    ctx.restore();
  }
  function couch(ctx, x, front) {
    if (!front) { rr(ctx, x - 380, 600, 760, 220, 60); inkFill(ctx, '#3a86ff', 10); for (const s of [-1, 1]) { rr(ctx, x + s * 380 - 60, 680, 120, 230, 50); inkFill(ctx, '#2f74e8', 9); } }
    else { rr(ctx, x - 330, 800, 660, 110, 40); inkFill(ctx, '#4c94ff', 10); ctx.beginPath(); ctx.moveTo(x, 805); ctx.lineTo(x, 905); inkLine(ctx, 6, 'rgba(27,21,48,.3)'); }
  }
  function box(ctx, x, y, s = 1, open = 1, tag = true) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(ctx, -170, -230, 340, 230, 10); inkFill(ctx, '#d9a066', 9); ctx.beginPath(); ctx.moveTo(-170, -150); ctx.lineTo(170, -150); inkLine(ctx, 5, 'rgba(27,21,48,.3)');
    for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 170, -230); ctx.rotate(sd * (open * .8 - .02)); rr(ctx, sd > 0 ? -150 * (1 - open) : -150 * open, -18, 150, 36, 6); inkFill(ctx, '#e8b57a', 8); ctx.restore(); }
    if (tag) emo(ctx, '🤖', 110, -70, 46, 0, .7); ctx.restore();
  }
  function living(ctx, t, o = {}) {
    bgRoom(ctx, { wall: '#ffb86b', wall2: '#f6a95a', floor: '#c98a5b', floorY: FY, window: 1560, poster: 230 });
    couch(ctx, 820, false);
    ell(ctx, 960, 980, 560, 70); inkFill(ctx, '#ff9fc6', 8); ell(ctx, 960, 980, 440, 46); inkLine(ctx, 5, 'rgba(255,255,255,.6)');
  }
  function crumbs(ctx, pts, eatenX, dir = 1) { for (const [x, y] of pts) if (dir > 0 ? x > eatenX : x < eatenX) { ell(ctx, x, y, 9, 7); inkFill(ctx, '#c98a3b', 4); } }
  function pill(ctx, text, t, t0, t1, w) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(W / 2, 140); ctx.scale(p, p); ctx.rotate(-.03); rr(ctx, -w / 2, -54, w, 108, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 56, { stroke: 10 }); ctx.restore(); }
  function shades(c, y = -240, s = 1) { c.save(); c.translate(0, y); c.scale(s, s); for (const d of [-1, 1]) { rr(c, d * 48 - 36, -18, 72, 40, 12); inkFill(c, '#2b2842', 6); } c.beginPath(); c.moveTo(-12, -6); c.lineTo(12, -6); inkLine(c, 6); c.restore(); }

  // ---------- scenes ----------
  function title(ctx, t) {
    bgStripes(ctx, '#2bd47d', '#25c171', t);
    drawChar(ctx, 'pip', { x: keys(t, [[0, -300], [.6, 1100, E.back]]), y: 1000, s: 1.05, expr: 'joy', look: [-.3, -.2], hl: [-170, -330], hr: t > 1 && t < 2.4 ? [200, -440 + Math.sin(t * 16) * 40] : [170, -280] });
    if (t > 2.2) vac(ctx, keys(t, [[2.2, 2200], [2.8, 1520, E.out]]), 1010, 1.2, t, { dir: -1 });
    if (t > 3.6) drawChar(ctx, 'mochi', { x: 700, y: 1010, s: .8, expr: 'happy', look: [1, 0] });
    caption(ctx, '*Blorp Toons*', 0.2, 170, 120);
    caption(ctx, 'Pip and the *Robot Vacuum* 🤖', 1.0, 340, 92);
    drawBubbles(ctx);
  }

  function meetScene(ctx, t) {
    living(ctx, t);
    // Pip opens the box, puts Robo on the rug, presses the button; Robo cleans a crumb trail, then Bo's chips
    const opened = t >= 10.4, out = t >= 12.4, on = t >= 13.6;
    box(ctx, 600, GY + 30, 1, opened ? E.out(prog(t, 10.4, 10.9)) : 0);
    const trail = Array.from({ length: 8 }, (_, i) => [1000 + i * 70, 960 + Math.sin(i) * 20]);
    let vx = 960, vy = GY + 60;
    if (t >= 10.8 && t < 12.4) { const k = prog(t, 10.8, 12.4); vx = lerp(600, 960, k); vy = lerp(GY - 300, GY + 60, k) - Math.sin(k * Math.PI) * 120; }
    if (t >= 15.0) vx = Math.min(1560, lerp(960, 1560, prog(t, 15.0, 19.2)));
    if (t >= 19.6) vx = lerp(1560, 1100, Math.min(1, prog(t, 19.6, 20.4)));
    const eatenX = t >= 15.0 ? vx : 0;
    crumbs(ctx, trail, eatenX);
    // Bo on the couch, munching chips, a few crumbs fall at 19.4
    drawChar(ctx, 'bo', { x: 1020, y: 820, s: .85, expr: t >= 20.4 ? 'laugh' : 'happy', look: t >= 19.4 ? [0, 1] : [-1, .2], hl: [-150, -150], hr: [140, -230], noShadow: true, held: (c, a, b) => emo(c, '🍟', b[0] + 10, b[1] - 20, 50) });
    couch(ctx, 820, true);
    if (t >= 19.4 && t < 20.6) for (let i = 0; i < 3; i++) { ell(ctx, 1040 + i * 40, lerp(700, 960, prog(t, 19.4, 19.8)), 9, 7); inkFill(ctx, '#ffd23f', 4); }
    if (opened && t < 10.8) for (let i = 0; i < 5; i++) emo(ctx, '✨', 500 + hash(i) * 200, 600 + Math.sin(t * 6 + i) * 30, 44);
    if (out) vac(ctx, vx, vy, .9, t, { dir: 1, on, mood: t >= 19.6 && t < 20.6 ? 'greedy' : 'happy' });
    if (on && t < 14.6) emo(ctx, '✨', vx, vy - 120, 70 * pop(t, 13.6, .3));
    const px = keys(t, [[8, -200], [9.4, 380, E.out]]);
    drawChar(ctx, 'pip', { x: px, y: GY, s: .9, expr: on ? (t >= 15 ? 'joy' : 'happy') : (opened ? 'joy' : 'happy'), look: out ? [1, .4] : [1, .1], step: t < 9.4 ? t * 3 : 0,
      hl: t >= 15 && t < 18 ? [-60 + Math.sin(t * 14) * 30, -260] : [-150, -150], hr: t >= 15 && t < 18 ? [60 - Math.sin(t * 14) * 30, -260] : (t >= 13 && t < 13.8 ? [260, -60] : [150, -150]) });
    pill(ctx, 'MEET ROBO! 🤖', t, 14.2, 18.4, 460);
    drawBubbles(ctx);
  }

  function chaseScene(ctx, t) {
    const WW = 3840;
    const grabbed = t >= 27.4;
    const vx = !grabbed ? lerp(1400, 760, E.out(prog(t, 25.6, 27.4))) : lerp(760, 3500, prog(t, 28.2, 44.4) ** .9);
    let px = 560;
    if (t >= 28.8) px = Math.min(vx - 360, lerp(560, 3200, prog(t, 28.8, 45.6)));
    const fell = t >= 33.6 && t < 36.4;
    if (t >= 33.6) px = Math.min(vx - 360, t < 36.4 ? lerp(560, 3200, prog(33.6, 28.8, 45.6)) : lerp(1700, 3200, prog(t, 36.4, 45.6)));
    const pan = Math.max(0, Math.min(WW - W, (grabbed ? (vx + px) / 2 : 800) - 900));
    ctx.save(); ctx.translate(-pan, 0);
    ctx.fillStyle = '#7b6cf6'; ctx.fillRect(0, 0, WW, FY); ctx.fillStyle = '#6a5ae0'; for (let x = 0; x < WW; x += 160) ctx.fillRect(x, 0, 70, FY);
    for (const fx of [600, 1700, 2800]) { rr(ctx, fx - 110, 250, 220, 170, 8); inkFill(ctx, '#f3c26b', 10); rr(ctx, fx - 84, 276, 168, 118, 4); ctx.fillStyle = '#7ec8ff'; ctx.fill(); emo(ctx, ['🌻', '🐟', '⛰️'][Math.floor(fx / 1000)], fx, 335, 60); }
    rr(ctx, 3420, FY - 560, 320, 560, [14, 14, 0, 0]); inkFill(ctx, '#9be3c3', 11); emo(ctx, '🍳', 3580, FY - 400, 80);
    ctx.fillStyle = '#c98a5b'; ctx.fillRect(0, FY, WW, H - FY); ctx.fillStyle = 'rgba(0,0,0,.08)'; for (let x = 0; x < WW; x += 180) ctx.fillRect(x, FY, 8, H - FY);
    rr(ctx, -10, FY - 26, WW + 20, 34, 0); inkFill(ctx, '#f4efe2', 8);
    // a pillow on the floor that Pip trips over
    rr(ctx, 1640, GY - 30, 150, 60, 24); inkFill(ctx, '#ff5fa2', 8);
    vac(ctx, vx, GY + 50, .9, t, { dir: grabbed ? 1 : -1, mood: grabbed ? 'greedy' : 'happy', controller: grabbed });
    if (t >= 27.4 && t < 27.9) for (let i = 0; i < 6; i++) emo(ctx, '💨', vx - 80 + i * 30, GY - 40 - i * 10, 40);
    const expr = !grabbed ? 'focus' : (fell ? 'shock' : 'scream');
    drawChar(ctx, 'pip', { x: px, y: fell ? GY + 20 : GY, s: .9, expr, look: grabbed ? [1, .2] : [0, .3], tilt: fell ? -1.3 : (grabbed ? .12 : 0), noShadow: fell,
      step: grabbed && !fell ? t * 3.4 : 0, hl: grabbed ? [-120, -300] : [-50, -90], hr: grabbed ? [220, -330] : [50, -90],
      held: !grabbed ? (c, a, b) => controller(c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, .8, 0) : null });
    if (fell) for (let i = 0; i < 3; i++) emo(ctx, '⭐', px + Math.cos(t * 6 + i * 2.1) * 120, 650 + Math.sin(t * 6 + i * 2.1) * 30, 44);
    if (grabbed) speedLines(ctx, 760, 1020, 1, t);
    if (t >= 27.6 && t < 28.4) mark(ctx, '!', px, 440, 120, 27.6, '#ffe14d', .2);
    ctx.restore();
    pill(ctx, 'HEY! MY CONTROLLER! 😱', t, 28.4, 32.6, 760);
    pill(ctx, 'COME BACK, ROBO! 🤖', t, 38.0, 44.0, 680);
    drawBubbles(ctx);
  }

  function kitchenScene(ctx, t) {
    bgRoom(ctx, { wall: '#9be3c3', wall2: '#8fd8b6', floor: '#f6d6a8', floorY: FY, window: 1450 });
    rr(ctx, 120, 260, 380, 640, 30); inkFill(ctx, '#e8eef5', 10); rr(ctx, 440, 420, 20, 140, 8); inkFill(ctx, '#b8c2cc', 6); ctx.beginPath(); ctx.moveTo(120, 480); ctx.lineTo(500, 480); inkLine(ctx, 6, 'rgba(27,21,48,.35)');
    for (let x = 0; x < W; x += 120) { ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(x, FY, 60, H - FY); }
    // Robo circles the floor, Bo sneaks in with a basket, slams it, misses; Pip runs in and gets caught
    const a = (t - 46) * 2.0;
    let vx = 960 + Math.cos(a) * 420, vy = GY + 60 + Math.sin(a) * 40, dir = -Math.sin(a) > 0 ? 1 : -1;
    if (t >= 52.4) { vx = lerp(960 + Math.cos(6.4 * 2) * 420, -300, prog(t, 52.4, 58.6)); dir = -1; }
    const slam = t >= 52.4, onPip = t >= 54.0;
    const boX = keys(t, [[46, 2200], [48.2, 1500, E.out], [50.4, 1500], [52.4, 1150, E.in]]);
    const pipX = keys(t, [[53.0, 2200], [54.0, 1150, E.out]]);
    vac(ctx, vx, vy, .9, t, { dir, mood: 'greedy', controller: true });
    if (t >= 53.0) drawChar(ctx, 'pip', { x: pipX, y: GY, s: .9, expr: onPip ? 'sad' : 'scream', look: [-1, .2], step: t < 54 ? t * 3.4 : 0, hl: [-200, -300], hr: [120, -300], tilt: onPip ? 0 : -.12 });
    drawChar(ctx, 'bo', { x: onPip ? 1500 : boX, y: GY, s: .95, expr: t >= 55.6 ? 'laugh' : (slam ? 'shock' : 'smug'), look: [-1, .5], step: t < 48.2 ? t * 3 : 0,
      hl: slam && !onPip ? [-260, -60] : [-150, -330], hr: slam && !onPip ? [-120, -60] : [150, -330], tilt: slam && !onPip ? -.2 : 0,
      held: !slam ? (c) => { rr(c, -150, -560, 300, 190, 18); inkFill(c, '#ffffff', 8); for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-120 + i * 60, -550); c.lineTo(-120 + i * 60, -380); inkLine(c, 5, 'rgba(27,21,48,.3)'); } } : null });
    // the basket on the floor (miss), then lifted and dropped onto Pip
    if (slam && t < 54.0) { rr(ctx, 850, GY - 160, 300, 190, 18); inkFill(ctx, '#ffffff', 8); }
    if (onPip) { const k = E.out(prog(t, 54.0, 54.2)); rr(ctx, 1000, lerp(GY - 520, GY - 330, k), 300, 360, 18); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); rr(ctx, 1000, lerp(GY - 520, GY - 330, k), 300, 360, 18); inkLine(ctx, 8);
      for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(1030 + i * 60, lerp(GY - 510, GY - 320, k)); ctx.lineTo(1030 + i * 60, GY + 20); inkLine(ctx, 5, 'rgba(27,21,48,.35)'); } }
    if (slam && t < 52.8) burst(ctx, 1000, GY - 60, 200 * pop(t, 52.4, .2), '#ffe14d', 10);
    pill(ctx, 'MISSED! 😂', t, 54.6, 58.6, 400);
    drawBubbles(ctx);
  }

  function rideScene(ctx, t) {
    living(ctx, t);
    couch(ctx, 820, true);
    // Mochi naps on the rug, Robo bumps her, she climbs on and drives it around the room in loops
    const on = t >= 64.8;
    let vx = keys(t, [[62, 2200], [64.2, 1100, E.out]]), vy = GY + 80, dir = -1;
    if (t >= 66.0 && t < 80.4) { const a = (t - 66.0) * 1.3; vx = 960 + Math.sin(a) * 620; vy = GY + 70 + Math.cos(a * 2) * 30; dir = Math.cos(a) > 0 ? 1 : -1; }
    if (t >= 74.2 && t < 74.8) { vx = 960; }
    if (t >= 80.4) { vx = lerp(960 + Math.sin(14.4 * 1.3) * 620, -400, prog(t, 80.4, 83.4)); dir = -1; }
    vac(ctx, vx, vy, .9, t, { dir, mood: on ? 'happy' : 'greedy', controller: true });
    const mY = on ? vy - 70 : GY + 70;
    drawChar(ctx, 'mochi', { x: on ? vx - dir * 10 : 960, y: mY, s: .78, expr: !on ? 'sleepy' : (t < 65.6 ? 'shock' : 'smug'), look: on ? [dir, 0] : [1, .3], noShadow: on,
      held: on && t >= 67.0 ? (c) => shades(c, -110, .9) : null });
    if (t >= 64.2 && t < 64.8) mark(ctx, '!', 960, 680, 100, 64.2, '#ffe14d', .2);
    // Pip and Bo stand in the way, then both dive for it and bump heads
    const dive = t >= 73.6 && t < 74.8, bumped = t >= 74.8 && t < 78.4;
    const pX = dive ? lerp(700, 830, prog(t, 73.6, 74.8)) : (bumped ? 810 : 700), bX = dive ? lerp(1250, 1120, prog(t, 73.6, 74.8)) : (bumped ? 1140 : 1250);
    drawChar(ctx, 'pip', { x: pX, y: GY - 10, s: .85, expr: bumped ? 'cry' : (t >= 68.0 ? 'shock' : 'happy'), look: [Math.sign(vx - pX) || 1, .3], tilt: dive ? .3 : 0, hl: [-150, -200], hr: [160, -220] });
    drawChar(ctx, 'bo', { x: bX, y: GY - 10, s: .9, expr: bumped ? 'cry' : (t >= 68.6 ? 'shock' : 'happy'), look: [Math.sign(vx - bX) || -1, .3], tilt: dive ? -.3 : 0, hl: [-160, -220], hr: [150, -200] });
    if (bumped) for (let i = 0; i < 4; i++) emo(ctx, '⭐', 975 + Math.cos(t * 6 + i * 1.6) * 160, 470 + Math.sin(t * 6 + i * 1.6) * 30, 44);
    if (t >= 74.8 && t < 75.2) burst(ctx, 975, 560, 160 * pop(t, 74.8, .2), '#ffe14d', 10);
    pill(ctx, "MOCHI'S NEW CAR 😎", t, 67.4, 72.4, 620);
    pill(ctx, 'OUCH! 💫', t, 75.2, 79.0, 360);
    drawBubbles(ctx);
  }

  function planScene(ctx, t) {
    living(ctx, t);
    couch(ctx, 820, true);
    // Pip's idea: a trail of cookie crumbs from the hallway to the big box; Bo props the box open
    const trail = Array.from({ length: 14 }, (_, i) => [200 + i * 85, 960 + (i % 2) * 24]);
    const dropX = t >= 89 ? Math.min(1400, lerp(200, 1400, prog(t, 89, 96))) : 0;
    for (const [x, y] of trail) if (x <= dropX) { ell(ctx, x, y, 9, 7); inkFill(ctx, '#c98a3b', 4); }
    box(ctx, 1560, GY + 40, 1.05, 1, false);
    const boX = keys(t, [[84, 1800], [96.6, 1800], [97.6, 1820]]);
    drawChar(ctx, 'bo', { x: boX, y: GY, s: .9, expr: t >= 96 ? 'focus' : 'happy', look: [-1, .3], hl: [-160, -260], hr: [150, -150], squash: t >= 97 ? .08 : 0 });
    const px = t < 88.6 ? 900 : (t < 96 ? Math.max(200, Math.min(1250, dropX)) : 1220);
    drawChar(ctx, 'pip', { x: px, y: GY, s: .9, expr: t >= 86 && t < 88.6 ? 'joy' : (t >= 96 ? 'smug' : 'focus'), look: t < 88.6 ? [0, -.3] : [-1, .6], step: t >= 88.6 && t < 96 ? t * 2.6 : 0, squash: t >= 97 ? .08 : 0,
      hl: t >= 86 && t < 88.6 ? [-150, -350] : [-150, -150], hr: t >= 88.6 && t < 96 ? [-60, -120] : [150, -150],
      held: t >= 88.6 && t < 96 ? (c, a) => emo(c, '🍪', a[0] - 20, a[1] - 10, 60) : null });
    if (t >= 86 && t < 87.4) emo(ctx, '💡', px, 400, 140 * pop(t, 86, .3));
    pill(ctx, 'THE PLAN: 🍪 ➡️ 📦', t, 88.6, 93.6, 600);
    pill(ctx, 'SHHH... 🤫', t, 96.6, 100.0, 380);
    drawBubbles(ctx);
  }

  function caughtScene(ctx, t) {
    living(ctx, t);
    couch(ctx, 820, true);
    const trail = Array.from({ length: 14 }, (_, i) => [200 + i * 85, 960 + (i % 2) * 24]);
    const inBox = t >= 106.8;
    const vx = Math.min(1560, keys(t, [[100.4, -300], [106.8, 1560, E.inOut]]));
    crumbs(ctx, trail, Math.max(vx, 0) - 40);
    // Mochi hops off at the start and watches
    const hop = prog(t, 100.4, 101.4);
    drawChar(ctx, 'mochi', { x: lerp(-100, 300, hop), y: GY + 60 - Math.sin(hop * Math.PI) * 120, s: .78, expr: 'happy', look: [1, 0] });
    const closed = t >= 107.2;
    if (!inBox) vac(ctx, vx, GY + 60, .9, t, { dir: 1, mood: 'greedy', controller: true });
    const open = closed ? (t >= 110.2 ? E.out(prog(t, 110.2, 110.6)) : 0) : 1;
    const wig = inBox && t < 110.2 ? Math.sin(t * 25) * .03 : 0;
    ctx.save(); ctx.translate(1560, GY + 40); ctx.rotate(wig); ctx.translate(-1560, -GY - 40); box(ctx, 1560, GY + 40, 1.05, open, false); ctx.restore();
    if (t >= 110.6) vac(ctx, lerp(1560, 1250, Math.min(1, prog(t, 110.8, 111.6))), GY + 60, .9, t, { dir: -1, mood: t >= 113.8 ? 'love' : (t >= 112 ? 'sad' : 'happy'), controller: false, on: true });
    drawChar(ctx, 'bo', { x: 1820, y: GY, s: .9, expr: t >= 107.6 ? 'laugh' : 'focus', look: [-1, .3], hl: closed && t < 108.4 ? [-260, -200] : [-160, -260], hr: t >= 108.4 && t < 109.2 ? [-200, -420] : [150, -150] });
    const px = t < 108.4 ? 1220 : (t < 110 ? 1300 : 1060);
    const holding = t >= 110.6;
    drawChar(ctx, 'pip', { x: px, y: GY, s: .9, expr: t >= 113.6 ? 'happy' : (t >= 112 ? 'sad' : (t >= 107.6 ? 'joy' : 'focus')), look: t >= 111.6 ? [1, .8] : [1, .1],
      hl: t >= 113.6 ? [120, -40] : [-150, -150], hr: t >= 108.4 && t < 109.2 ? [220, -420] : (holding && t < 113.6 ? [150, -260] : [150, -150]),
      held: holding ? (c, a, b) => controller(c, b[0] + 10, b[1] - 10, .7, 0) : null });
    if (t >= 108.4 && t < 109.2) emo(ctx, '🙌', 1590, 400, 100 * pop(t, 108.4, .2));
    if (t >= 113.8) for (let i = 0; i < 3; i++) emo(ctx, '💙', 1200 + i * 60, 760 - ((t - 113.8 + i * .4) * 90 % 120), 40);
    pill(ctx, 'GOTCHA! 📦', t, 107.6, 111.0, 420);
    pill(ctx, "IT'S OK, ROBO 💙", t, 113.6, 116.0, 560);
    drawBubbles(ctx);
  }

  function friendScene(ctx, t) {
    living(ctx, t);
    monitor(ctx, 360, 480, 300, 190, (c, w, h) => { c.fillStyle = '#1e1640'; c.fillRect(0, 0, w, h); txt(c, 'LEVEL 2', w / 2, h / 2, 30, { stroke: 6, col: '#ffe14d' }); });
    // Pip sticks a name sticker on Robo; the brothers play on the couch while Robo cleans with Mochi asleep on top
    const named = t >= 117.4;
    let vx = 960, vy = GY + 80, dir = 1;
    if (t >= 120) { const a = (t - 120) * .9; vx = 960 + Math.sin(a) * 600; dir = Math.cos(a) > 0 ? 1 : -1; }
    vac(ctx, vx, vy, .9, t, { dir, mood: 'happy', name: named });
    if (t >= 121) drawChar(ctx, 'mochi', { x: vx, y: vy - 70, s: .74, expr: 'sleepy', look: [dir, .2], noShadow: true });
    if (t >= 121) for (let i = 0; i < 2; i++) { const k = ((t - 121) * .5 + i / 2) % 1; emo(ctx, '💤', vx + 60 + k * 80, vy - 240 - k * 140, 44, 0, 1 - k); }
    const sit = t >= 119.6;
    drawChar(ctx, 'pip', { x: sit ? 640 : 1200, y: sit ? 830 : GY, s: .85, expr: t >= 127.6 ? 'laugh' : 'joy', look: sit ? [1, .4] : [-1, .6], noShadow: sit,
      hl: sit ? [-60, -80] : [-200, -60], hr: sit ? [60, -80] : [150, -150], held: sit ? (c, a, b) => controller(c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, .75, 0) : null });
    if (t >= 118.6) drawChar(ctx, 'bo', { x: 1000, y: 820, s: .85, expr: t >= 127.6 ? 'laugh' : 'happy', look: [1, .4], noShadow: true, hl: [-60, -180], hr: [60, -180], held: (c, a, b) => controller(c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, .75, 0) });
    couch(ctx, 820, true);
    if (named && t < 118.4) emo(ctx, '✨', vx, vy - 140, 70 * pop(t, 117.4, .3));
    pill(ctx, 'WELCOME TO THE FAMILY 🤖💖', t, 118.2, 124.0, 820);
    drawBubbles(ctx);
  }

  function endScene(ctx, t) {
    bgStripes(ctx, '#2bd47d', '#25c171', t);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    vac(ctx, 520, 1020, 1.0, t, { dir: 1, mood: 'love', name: true });
    drawChar(ctx, 'mochi', { x: 520, y: 950, s: .7, expr: 'happy', look: [1, 0], noShadow: true });
    caption(ctx, '*The End*', 130.2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', 131.0, 360, 80);
    drawBubbles(ctx);
  }

  const SCENES = [[S.title, title], [S.meet, meetScene], [S.chase, chaseScene], [S.kitchen, kitchenScene], [S.ride, rideScene], [S.plan, planScene], [S.caught, caughtScene], [S.friend, friendScene], [S.end, endScene]];

  window.EPISODE = { id: 'lf03', size: 'landscape', title: 'Pip and the Runaway Robot Vacuum', duration: DUR, thumbT: 69.4, lines, sfx, music,
    thumb: { t: 30.0, zoom: { z: 1.7, x: 950, y: 720 }, text: 'Come back!', textPos: 'tr' },
    draw(ctx, t) {
      let i = 0; while (i + 1 < SCENES.length && t >= SCENES[i + 1][0]) i++;
      const shake = (t >= 52.4 && t < 52.8) || (t >= 74.8 && t < 75.2) || (t >= 33.6 && t < 33.9) ? 14 : 0;
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake }, () => SCENES[i][1](ctx, t));
      for (const [tc] of SCENES.slice(1)) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
