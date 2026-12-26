// LF01 — Pip and the Missing Controller (original 16:9 long-form episode, ~2:16)
// Pip sits down to play and the controller is gone. He searches the couch, asks Bo, checks the fridge, then turns
// detective and follows little paw prints through the hallway to Mochi, who is asleep on top of it. Pulling it out
// doesn't work. Pip's idea: a big cardboard box. Mochi jumps in, the controller is free, and everyone plays together.
// Value beat (BIBLE rule 7): a kind, creative fix instead of a fight with the cat.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 220) => ({ text, x, y, w, h: 160, tx, ty });
  const GY = 900, FY = 760;
  // scene boundaries
  const S = { title: 0, couch: 8, search: 24, kitchen: 44, hall: 58, nap: 78, box: 98, play: 116, end: 130 }, DUR = 136;

  const lines = [
    L('pip', 1.2, .8, 'happy', B('👋', 1300, 560, 1100, 700)),
    L('pip', 10.0, .8, 'laugh', B('🎮✨', 1150, 420, 1000, 560)),
    L('pip', 14.4, .7, 'shock', B('❓', 1150, 420, 1000, 560, 180)),
    L('pip', 17.0, .9, 'sad'),
    L('pip', 26.0, .6, 'talk'), L('pip', 29.6, .5, 'meh'), L('pip', 31.4, .5, 'meh'),
    L('pip', 36.2, .9, 'talk', B('🎮❓', 860, 380, 760, 540)),
    L('bo', 38.0, .8, 'meh', B('🤷', 1360, 300, 1290, 450, 180)),
    L('pip', 47.0, .6, 'happy'), L('pip', 50.6, .7, 'meh', B('🥛🧀', 760, 380, 700, 540)),
    L('pip', 54.6, .6, 'shock', B('🐾❗', 760, 380, 700, 540)),
    L('pip', 60.6, .8, 'smug', B('🕵️', 760, 360, 760, 520, 180)),
    L('pip', 66.0, .6, 'focus'), L('pip', 71.0, .5, 'shock'), L('pip', 72.2, .7, 'sad'), L('pip', 75.2, .7, 'joy'),
    L('pip', 80.4, .6, 'whisper', B('🤫', 520, 380, 600, 540, 180)),
    L('pip', 85.0, .6, 'focus'),
    L('mochi', 87.0, .8, 'angry'),
    L('pip', 88.0, .6, 'nervous'), L('mochi', 92.2, .6, 'angry'), L('pip', 93.0, .7, 'cry'),
    L('pip', 99.0, .8, 'laugh', B('💡', 760, 360, 700, 520, 180)),
    L('mochi', 105.6, .7, 'meow'),
    L('pip', 108.4, .9, 'joy', B('🎮💖', 760, 380, 700, 540)),
    L('mochi', 111.0, .8, 'purr'),
    L('bo', 118.6, .7, 'happy'), L('pip', 121.0, .8, 'laugh'), L('bo', 124.0, .6, 'laugh'), L('mochi', 126.2, .8, 'purr'),
    L('pip', 131.0, .8, 'happy', B('👋', 1300, 520, 1120, 660)), L('bo', 131.6, .6, 'happy'), L('mochi', 132.2, .6, 'meow'),
  ];
  const sfx = [
    { t: 0.1, name: 'whoosh' }, { t: .5, name: 'boing' }, { t: 1.0, name: 'sparkle' }, { t: 3.0, name: 'ding' },
    { t: 7.8, name: 'whoosh' }, { t: 9.0, name: 'tiptoe' }, { t: 11.6, name: 'boing', p: 1.2 }, { t: 13.6, name: 'scratch' }, { t: 14.2, name: 'stamp' }, { t: 17.0, name: 'bloop_down' },
    { t: 23.8, name: 'whoosh' }, { t: 25.6, name: 'zip' }, { t: 26.4, name: 'pop' }, { t: 29.4, name: 'zip', p: 1.2 }, { t: 30.0, name: 'pop', p: 1.2 }, { t: 31.2, name: 'pop', p: 1.4 },
    { t: 32.8, name: 'whoosh', p: .8 }, { t: 33.4, name: 'whoosh', p: 1.1 }, { t: 34.6, name: 'tiptoe', p: .8 }, { t: 37.9, name: 'creak', p: 1.4 }, { t: 41.0, name: 'trombone' },
    { t: 43.8, name: 'whoosh' }, { t: 46.0, name: 'tiptoe' }, { t: 49.0, name: 'creak' }, { t: 49.3, name: 'magic', p: .7 }, { t: 52.6, name: 'thud' }, { t: 54.4, name: 'ding' }, { t: 54.6, name: 'zoom' },
    { t: 57.8, name: 'whoosh' }, { t: 59.0, name: 'magic' }, { t: 60.4, name: 'sparkle' },
    ...Array.from({ length: 12 }, (_, i) => ({ t: 62 + i * .7, name: 'tiptoe', p: 1 + (i % 2) * .1 })),
    { t: 70.6, name: 'boing', p: .8 }, { t: 71.4, name: 'thud' }, { t: 72.2, name: 'bloop_down' }, { t: 75.0, name: 'ding' },
    { t: 77.8, name: 'whoosh' }, { t: 80.0, name: 'tiptoe', p: 1.2 }, { t: 81.0, name: 'tiptoe', p: 1.2 }, { t: 84.4, name: 'creak', p: 1.3 },
    { t: 86.8, name: 'scratch', p: .7 }, { t: 87.1, name: 'heartbeat' }, { t: 89.4, name: 'heartbeat' }, { t: 91.9, name: 'hit' }, { t: 92.1, name: 'boing' }, { t: 92.6, name: 'thud' },
    { t: 97.8, name: 'whoosh' }, { t: 98.8, name: 'ding' }, { t: 99.2, name: 'magic' }, { t: 100.2, name: 'zip' }, { t: 102.0, name: 'zip', p: .8 }, { t: 103.0, name: 'thud', p: 1.2 },
    { t: 104.4, name: 'sparkle' }, { t: 105.4, name: 'boing', p: 1.3 }, { t: 106.0, name: 'pop' }, { t: 108.0, name: 'magic' }, { t: 108.2, name: 'sparkle' },
    { t: 115.8, name: 'whoosh' }, { t: 117.0, name: 'clicks', dur: 2.0 }, { t: 120.0, name: 'clicks', dur: 3.0 }, { t: 124.0, name: 'ding' }, { t: 126.0, name: 'magic', p: .9 },
    { t: 129.8, name: 'whoosh' }, { t: 130.4, name: 'sparkle' }, { t: 134.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 118, seed: 501, sections: [
    { t0: 0, t1: S.couch, gain: .9 }, { t0: S.couch, t1: 14.0, gain: .8 }, { t0: 14.4, t1: S.kitchen, style: 'quirky', gain: .7 },
    { t0: S.kitchen, t1: S.hall, gain: .75 }, { t0: S.hall, t1: S.nap, style: 'sneaky', gain: .75 }, { t0: S.nap, t1: 98, style: 'sneaky', tempo: .85, gain: .65 },
    { t0: 98, t1: S.play, gain: .85 }, { t0: S.play, t1: DUR, gain: .9 }] };

  // ---------- props ----------
  function couch(ctx, x, front) {
    if (!front) { rr(ctx, x - 380, 600, 760, 220, 60); inkFill(ctx, '#ff6b81', 10); for (const s of [-1, 1]) { rr(ctx, x + s * 380 - 60, 680, 120, 230, 50); inkFill(ctx, '#e8566c', 9); } }
    else { rr(ctx, x - 330, 800, 660, 110, 40); inkFill(ctx, '#ff7f92', 10); ctx.beginPath(); ctx.moveTo(x, 805); ctx.lineTo(x, 905); inkLine(ctx, 6, 'rgba(27,21,48,.3)'); }
  }
  function tvRoom(ctx, t, o = {}) {
    bgRoom(ctx, { wall: '#7b6cf6', wall2: '#6a5ae0', floor: '#c98a5b', floorY: FY, window: 1600, poster: 260 });
    monitor(ctx, 560, 470, 360, 220, (c, w, h) => { c.fillStyle = '#1e1640'; c.fillRect(0, 0, w, h); txt(c, o.playing ? 'LEVEL 1' : 'PRESS START', w / 2, h / 2, 34, { stroke: 6, col: '#ffe14d' }); if (o.playing) emo(c, '🏁', w * .8, h * .3, 40); });
    rr(ctx, 380, 660, 360, 26, 8); inkFill(ctx, '#8a5a3b', 8); rr(ctx, 400, 686, 22, 150, 6); inkFill(ctx, '#8a5a3b', 7); rr(ctx, 698, 686, 22, 150, 6); inkFill(ctx, '#8a5a3b', 7);
    // little table with the controller spot
    rr(ctx, 980, 840, 240, 22, 8); inkFill(ctx, '#f4efe2', 7); rr(ctx, 1000, 862, 18, 60, 5); inkFill(ctx, '#d6cdb8', 5); rr(ctx, 1182, 862, 18, 60, 5); inkFill(ctx, '#d6cdb8', 5);
    if (o.dustSpot) { ctx.save(); ctx.setLineDash([12, 10]); ell(ctx, 1100, 828, 70, 18); inkLine(ctx, 5, 'rgba(27,21,48,.55)'); ctx.restore(); }
  }
  function box(ctx, x, y, s = 1, open = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(ctx, -170, -230, 340, 230, 10); inkFill(ctx, '#d9a066', 9); ctx.beginPath(); ctx.moveTo(-170, -150); ctx.lineTo(170, -150); inkLine(ctx, 5, 'rgba(27,21,48,.3)');
    for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 170, -230); ctx.rotate(sd * (.3 + open * .5)); rr(ctx, sd > 0 ? 0 : -150, -18, 150, 36, 6); inkFill(ctx, '#e8b57a', 8); ctx.restore(); }
    emo(ctx, '📦', 110, -60, 46, 0, .55); ctx.restore();
  }
  function hat(c, s = 1) { c.save(); c.scale(s, s); ell(c, 0, -330, 150, 30); inkFill(c, '#8a5a3b', 8); rr(c, -95, -430, 190, 100, [50, 50, 8, 8]); inkFill(c, '#8a5a3b', 8); rr(c, -95, -360, 190, 22, 4); c.fillStyle = '#2b2842'; c.fill(); c.restore(); }
  function magnifier(c, x, y) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 70, y + 80); inkLine(c, 16, '#8a5a3b'); ell(c, x - 30, y - 34, 56, 56); c.fillStyle = 'rgba(190,240,255,.55)'; c.fill(); ell(c, x - 30, y - 34, 56, 56); inkLine(c, 10, '#c9c4e0'); }
  function paw(ctx, x, y, a = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= a; ell(ctx, 0, 8, 24, 18); ctx.fillStyle = '#3d2a5c'; ctx.fill(); for (let i = -1; i <= 1; i++) { ell(ctx, i * 19, -16 + Math.abs(i) * 5, 9, 9); ctx.fill(); } ctx.restore(); }
  function pill(ctx, text, t, t0, t1, w) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(W / 2, 150); ctx.scale(p, p); ctx.rotate(-.03); rr(ctx, -w / 2, -54, w, 108, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 56, { stroke: 10 }); ctx.restore(); }

  // ---------- scenes ----------
  function title(ctx, t) {
    bgStripes(ctx, '#ffc93c', '#ffb92e', t);
    for (let i = 0; i < 14; i++) emo(ctx, ['⭐', '✨', '🎮'][i % 3], hash(i) * W, 120 + hash(i + 4) * 860 + Math.sin(t * 2 + i) * 16, 60);
    drawChar(ctx, 'pip', { x: keys(t, [[0, -300], [.6, 1100, E.back]]), y: 1000, s: 1.05, expr: 'joy', look: [-.3, -.2], hl: [-170, -330], hr: t > 1 && t < 2.4 ? [200, -440 + Math.sin(t * 16) * 40] : [170, -280] });
    if (t > 2.2) drawChar(ctx, 'bo', { x: keys(t, [[2.2, 2200], [2.7, 1500, E.out]]), y: 1000, s: .9, expr: 'happy', look: [-1, 0], hl: [-140, -250], hr: [150, -250] });
    if (t > 3.6) drawChar(ctx, 'mochi', { x: 700, y: 1010 - pop(t, 3.6, .3) * 10, s: .8, expr: 'happy', look: [1, 0] });
    caption(ctx, '*Blorp Toons*', 0.2, 170, 120);
    caption(ctx, 'Pip and the *Missing Controller* 🎮', 1.0, 340, 92);
    drawBubbles(ctx);
  }

  function couchScene(ctx, t) {
    tvRoom(ctx, t, { dustSpot: t >= 13.6 });
    couch(ctx, 1100, false);
    let x = 1100, y = 800, expr = 'happy', look = [0, 0], hl = [-150, -120], hr = [150, -120], tilt = 0, squash = 0;
    if (t < 11.6) { x = lerp(2100, 1100, E.out(prog(t, 8, 11.0))); y = GY - Math.abs(Math.sin(t * 9)) * 30; expr = 'joy'; }
    else if (t < 13.4) { const k = prog(t, 11.6, 12.2); y = lerp(GY, 800, k) - Math.sin(k * Math.PI) * 140; expr = 'joy'; squash = t > 12.2 && t < 12.4 ? .12 : 0; }
    else if (t < 14.2) { expr = 'happy'; look = [.6, .8]; hr = [300, -90]; }
    else if (t < 17) { expr = 'shock'; look = [.6, .8]; hl = [-200, -280]; hr = [200, -280]; }
    else { expr = 'sad'; look = [.3, .6]; hl = [-120, -60]; hr = [120, -60]; tilt = .05; }
    drawChar(ctx, 'pip', { x, y, s: .95, expr, look, hl, hr, tilt, squash, noFeet: t >= 11.6, sweat: t >= 14.2 ? 1 : 0 });
    couch(ctx, 1100, true);
    if (t >= 14.2 && t < 15.2) mark(ctx, '?', 1100, 380, 120, 14.2, '#ffe14d', .2);
    pill(ctx, 'IT WAS RIGHT HERE!', t, 15.0, 22.0, 640);
    drawBubbles(ctx);
  }

  function searchScene(ctx, t) {
    tvRoom(ctx, t, { dustSpot: true });
    couch(ctx, 1100, false);
    // cushions flying out
    const finds = [[26.4, '🧦'], [30.0, '🪙'], [31.4, '🍪']];
    finds.forEach(([t0, e], i) => { if (t < t0) return; const k = Math.min(1, (t - t0) / .7); emo(ctx, e, lerp(1050, 300 + i * 160, k), lerp(760, 960, k) - Math.sin(k * Math.PI) * 300, 90, k * 4); });
    for (let i = 0; i < 2; i++) { const t0 = 32.8 + i * .6; if (t >= t0) { const k = Math.min(1, (t - t0) / .6); ctx.save(); ctx.translate(lerp(1050, i ? 1750 : 450, k), lerp(820, 990, k) - Math.sin(k * Math.PI) * 260); ctx.rotate(k * 5); rr(ctx, -80, -50, 160, 100, 30); inkFill(ctx, '#ffd36b', 8); ctx.restore(); } }
    const dig = t < 32.6;
    drawChar(ctx, 'pip', { x: 1100, y: dig ? 830 : GY, s: .95, expr: t >= 36 ? 'nervous' : (dig ? 'focus' : 'meh'), look: dig ? [0, .9] : (t >= 36 ? [1, -.2] : [0, .3]), tilt: dig ? Math.sin(t * 10) * .08 : 0,
      hl: dig ? [-160, -40 + Math.sin(t * 20) * 30] : [-140, -120], hr: dig ? [160, -40 - Math.sin(t * 20) * 30] : (t >= 36 && t < 37.4 ? [230, -260] : [140, -120]), noFeet: dig, sweat: 1 });
    if (!dig) couch(ctx, 1100, true); else { rr(ctx, 770, 800, 660, 110, 40); inkFill(ctx, '#ff7f92', 10); }
    // Bo walks in on his phone and shrugs
    if (t >= 34.4) {
      const bx = keys(t, [[34.4, 2150], [36.0, 1500, E.out]]), shrug = t >= 38 && t < 40.4;
      drawChar(ctx, 'bo', { x: bx, y: GY, s: .9, expr: shrug ? 'meh' : 'happy', look: shrug ? [-1, 0] : [0, .6], step: t < 36 ? t * 2 : 0,
        hl: shrug ? [-200, -330] : [-60, -230], hr: shrug ? [200, -330] : [60, -230], held: !shrug ? (c, a, b) => phone(c, (a[0] + b[0]) / 2, a[1] - 20, .9, 0, '#7ef0ff') : null });
    }
    pill(ctx, 'NOT IN THE COUCH...', t, 41.0, 44.0, 620);
    drawBubbles(ctx);
  }

  function kitchenScene(ctx, t) {
    bgRoom(ctx, { wall: '#9be3c3', wall2: '#8fd8b6', floor: '#f6d6a8', floorY: FY, window: 1450 });
    // fridge
    const open = t >= 49 && t < 52.6;
    rr(ctx, 520, 260, 380, 640, 30); inkFill(ctx, '#e8eef5', 10);
    if (open) { rr(ctx, 540, 280, 340, 600, 20); inkFill(ctx, '#fffbe0', 8); for (let i = 0; i < 3; i++) { rr(ctx, 560, 430 + i * 150, 300, 14, 4); ctx.fillStyle = '#d0d8e0'; ctx.fill(); } emo(ctx, '🥛', 620, 400, 80); emo(ctx, '🧀', 780, 410, 70); emo(ctx, '🍎', 650, 560, 64); emo(ctx, '🥕', 790, 560, 64); emo(ctx, '🍰', 710, 710, 70);
      ctx.save(); ctx.translate(900, 260); ctx.transform(1, .25, 0, 1, 0, 0); rr(ctx, 0, 0, 120, 640, 20); inkFill(ctx, '#dfe6ee', 9); ctx.restore(); }
    else { rr(ctx, 840, 420, 20, 140, 8); inkFill(ctx, '#b8c2cc', 6); ctx.beginPath(); ctx.moveTo(520, 480); ctx.lineTo(900, 480); inkLine(ctx, 6, 'rgba(27,21,48,.35)'); }
    // Mochi's bowl and the trail of paw prints
    ell(ctx, 1150, 900, 80, 24); inkFill(ctx, '#ff5fa2', 7); txt(ctx, 'MOCHI', 1150, 902, 22, { stroke: 0, col: '#fff' });
    const showPaws = t >= 53.6;
    for (let i = 0; i < 8; i++) paw(ctx, 1260 + i * 85, 960 + (i % 2) * 34, showPaws ? Math.min(1, (t - 53.6 - i * .05) * 3) : .35, Math.PI / 2);
    let x = keys(t, [[44, -200], [47.4, 700, E.out], [53.4, 700], [54.4, 1100, E.out]]);
    const look = open ? [0, -.2] : (t >= 54.4 ? [1, .8] : [1, 0]);
    drawChar(ctx, 'pip', { x, y: GY, s: .95, expr: t >= 54.4 ? 'shock' : (open ? 'happy' : (t >= 52.6 ? 'meh' : 'focus')), look, step: (t < 47.4 || (t > 53.4 && t < 54.4)) ? t * 2.5 : 0,
      hl: open ? [-150, -260] : [-140, -120], hr: open ? [150, -260] : (t >= 54.4 ? [260, -300] : [140, -120]) });
    if (t >= 54.6 && t < 55.4) mark(ctx, '!', 1100, 420, 130, 54.6, '#ffe14d', .2);
    pill(ctx, 'PAW PRINTS? 🐾', t, 55.2, 58.0, 560);
    drawBubbles(ctx);
  }

  function hallScene(ctx, t) {
    // a long hallway, panned from left to right
    const pan = lerp(0, 1920, E.inOut(prog(t, 61.0, 76.0)));
    ctx.save(); ctx.translate(-pan, 0);
    ctx.fillStyle = '#5a4bb0'; ctx.fillRect(0, 0, 3840, FY); ctx.fillStyle = '#5243a6'; for (let x = 0; x < 3840; x += 140) ctx.fillRect(x, 0, 60, FY);
    for (const fx of [500, 1500, 2500]) { rr(ctx, fx - 110, 260, 220, 170, 8); inkFill(ctx, '#f3c26b', 10); rr(ctx, fx - 84, 286, 168, 118, 4); ctx.fillStyle = '#7ec8ff'; ctx.fill(); emo(ctx, ['🌻', '🐟', '⛰️'][fx / 1000 | 0], fx, 345, 60); }
    rr(ctx, 1900, 520, 360, 26, 8); inkFill(ctx, '#8a5a3b', 8); emo(ctx, '🪴', 2000, 470, 80); emo(ctx, '📚', 2160, 480, 70);
    // Mochi's door at the end
    rr(ctx, 3300, FY - 560, 320, 560, [14, 14, 0, 0]); inkFill(ctx, '#ff9fc6', 11); rr(ctx, 3360, FY - 470, 200, 90, 12); inkFill(ctx, '#fff', 7); txt(ctx, 'MOCHI', 3460, FY - 424, 46, { stroke: 0, col: '#ff5fa2' }); ell(ctx, 3580, FY - 260, 16, 16); inkFill(ctx, '#ffd23f', 6);
    ctx.fillStyle = '#7a4e33'; ctx.fillRect(0, FY, 3840, H - FY); ctx.fillStyle = 'rgba(0,0,0,.12)'; for (let x = 0; x < 3840; x += 200) ctx.fillRect(x, FY, 10, H - FY);
    rr(ctx, -10, FY - 26, 3860, 34, 0); inkFill(ctx, '#f4efe2', 8);
    // paw prints: along the floor, up onto the shelf and back down, then to the door
    const prints = [];
    for (let i = 0; i < 12; i++) prints.push([300 + i * 130, 960 + (i % 2) * 30, Math.PI / 2]);
    for (let i = 0; i < 5; i++) prints.push([1880 + i * 20, 900 - i * 80, 0]);
    for (let i = 0; i < 4; i++) prints.push([1950 + i * 90, 505, Math.PI / 2]);
    for (let i = 0; i < 5; i++) prints.push([2300 + i * 20, 580 + i * 80, Math.PI]);
    for (let i = 0; i < 9; i++) prints.push([2450 + i * 110, 960 + (i % 2) * 30, Math.PI / 2]);
    prints.forEach(([x, y, r]) => paw(ctx, x, y, .9, r));
    // Pip with hat and magnifier
    const px = keys(t, [[58, -200], [60, 300, E.out], [61, 300], [70.4, 1800], [72.6, 1800], [76, 3200, E.inOut]]);
    const fell = t >= 71.2 && t < 72.8, look = t >= 70.4 && t < 71.2 ? [.3, -1] : [1, .7];
    drawChar(ctx, 'pip', { x: px, y: fell ? GY + 20 : GY, s: .9, expr: fell ? 'shock' : (t >= 75 ? 'joy' : (t >= 72.8 ? 'sad' : (t >= 60 ? 'smug' : 'focus'))), look,
      tilt: fell ? -1.3 : (t >= 61 && t < 70.4 ? Math.sin(t * 8) * .06 : 0), step: (t > 61 && t < 70.4) || t > 72.6 ? t * 2.4 : 0, noShadow: fell,
      hl: [-150, -120], hr: [190, -160], held: t >= 59 ? (c, a, b) => { hat(c, pop(t, 59, .3)); magnifier(c, b[0] + 20, b[1] - 40); } : null });
    if (fell) for (let i = 0; i < 3; i++) emo(ctx, '⭐', px + Math.cos(t * 6 + i * 2.1) * 120, 640 + Math.sin(t * 6 + i * 2.1) * 30, 44);
    if (t >= 70.4 && t < 71.2) { ctx.save(); ctx.setLineDash([14, 12]); ctx.beginPath(); ctx.moveTo(px, 600); ctx.lineTo(1950, 505); inkLine(ctx, 5, '#ffe14d'); ctx.restore(); }
    ctx.restore();
    pill(ctx, 'DETECTIVE PIP 🕵️', t, 60.0, 63.6, 600);
    pill(ctx, 'THE TRAIL LEADS TO...', t, 75.0, 78.0, 640);
    drawBubbles(ctx);
  }

  function napScene(ctx, t) {
    bgRoom(ctx, { wall: '#ff9fc6', wall2: '#f68fb8', floor: '#b48ad6', floorY: FY, window: 1500 });
    for (let i = 0; i < 5; i++) emo(ctx, ['🐟', '🧶', '🐭'][i % 3], 200 + i * 260, 360 + (i % 2) * 70, 70, (hash(i) - .5) * .5);
    // cat bed with the controller under Mochi
    ell(ctx, 960, 900, 300, 80); inkFill(ctx, '#7a5ae0', 10); ell(ctx, 960, 880, 240, 56); inkFill(ctx, '#c9b8ff', 8);
    const pull = t >= 85 && t < 92.4 ? prog(t, 85, 86.6) : 0, swat = t >= 91.8 && t < 92.4;
    controller(ctx, 960 + 160 + pull * 40, 880, .9, .2);
    const awake = (t >= 86.8 && t < 87.8) || t >= 89.4;
    drawChar(ctx, 'mochi', { x: 960, y: 890, s: 1.0, expr: t >= 92.2 ? 'smug' : (awake ? 'angry' : 'sleepy'), look: [1, 0], noShadow: true, squash: .08, tilt: swat ? .15 : 0 });
    if (!awake && t < 89.4) for (let i = 0; i < 3; i++) { const k = (t * .7 + i / 3) % 1; ctx.save(); ctx.globalAlpha *= 1 - k; txt(ctx, 'z', 1040 + k * 80, 620 - k * 160, 40 + k * 30, { stroke: 7, col: '#fff' }); ctx.restore(); }
    // Pip tiptoes in, pulls gently, freezes, tries again, gets swatted
    let px = keys(t, [[78, -200], [83, 1300, E.out]]), py = GY, expr = 'focus', hl = [-150, -120], hr = [150, -120], tilt = 0, look = [-1, .6];
    if (t >= 83 && t < 92.4) { hl = [-260 + pull * 30, -80]; hr = [-220 + pull * 30, -70]; expr = awake ? 'nervous' : 'focus'; tilt = -.12 + pull * .1; }
    if (t >= 86.8 && t < 89.4) { hl = [-150, -300]; hr = [150, -300]; expr = 'nervous'; tilt = 0; }
    if (t >= 92.4) { const k = prog(t, 92.4, 93.0); px = lerp(1300, 1560, k); py = GY - Math.sin(k * Math.PI) * 120; tilt = k * .6; expr = t >= 93 ? 'cry' : 'shock'; hl = [-180, -260]; hr = [180, -260]; }
    drawChar(ctx, 'pip', { x: px, y: py, s: .95, expr, look, hl, hr, tilt, sweat: t >= 86.8 ? 1 : 0, step: t < 83 ? t * 3 : 0,
      held: t >= 78 ? (c) => hat(c, 1) : null });
    if (t >= 86.8 && t < 87.6) mark(ctx, '!', 1300, 380, 120, 86.8, '#ff3d5a', .2);
    if (swat) { burst(ctx, 1220, 700, 120 * pop(t, 91.8, .15), '#ffe14d', 10); txt(ctx, 'SWAT!', 1220, 540, 70, { stroke: 12 }); }
    pill(ctx, 'FOUND IT... 😬', t, 81.0, 84.6, 520);
    drawBubbles(ctx);
  }

  function boxScene(ctx, t) {
    bgRoom(ctx, { wall: '#ff9fc6', wall2: '#f68fb8', floor: '#b48ad6', floorY: FY, window: 1500 });
    ell(ctx, 700, 900, 300, 80); inkFill(ctx, '#7a5ae0', 10); ell(ctx, 700, 880, 240, 56); inkFill(ctx, '#c9b8ff', 8);
    const inBox = t >= 106.2, free = t >= 106.2;
    if (!free) controller(ctx, 860, 880, .9, .2);
    // Pip: idea, runs off, comes back carrying the box
    let px, held = null, expr = 'happy', hl = [-150, -120], hr = [150, -120], look = [-1, 0];
    if (t < 100) { px = 1250; expr = 'joy'; hl = [-120, -120]; hr = [150, -330]; }
    else if (t < 103) { px = keys(t, [[100, 1250], [100.8, 2200, E.in], [101.6, 2200], [103, 1520, E.out]]); look = [1, 0]; if (t >= 101.6) { held = (c) => box(c, 0, -120, .8); hl = [-200, -260]; hr = [200, -260]; } }
    else { px = 1520; }
    if (t >= 103 && !inBox) { box(ctx, 1160, GY + 10, 1, 1); }
    if (inBox) box(ctx, 1160, GY + 10, 1, 1);
    if (t >= 108) { held = (c, a, b) => controller(c, (a[0] + b[0]) / 2, a[1] - 30, .8, 0); hl = [-110, -330]; hr = [110, -330]; expr = 'joy'; look = [0, -.3]; }
    drawChar(ctx, 'pip', { x: px, y: GY, s: .95, expr, look, hl, hr, held, step: t >= 100 && t < 103 ? t * 3 : 0 });
    // Mochi wakes, stares at the box, leaps in
    if (!inBox) {
      const lean = t >= 104.2;
      drawChar(ctx, 'mochi', { x: 700 + (t >= 105.4 ? prog(t, 105.4, 106.2) * 460 : 0), y: 890 - (t >= 105.4 ? Math.sin(prog(t, 105.4, 106.2) * Math.PI) * 260 : 0), s: 1.0,
        expr: lean ? 'shock' : 'sleepy', look: [1, -.1], noShadow: t >= 105.4, squash: t >= 105 && t < 105.4 ? .15 : .05 });
      if (lean && t < 105.4) for (const s of [-1, 1]) { ell(ctx, 700 + s * 40 + 10, 650, 8, 8); ctx.fillStyle = '#fff'; ctx.fill(); }
    } else {
      ctx.save(); rr(ctx, 990, GY - 520, 340, 300, 0); ctx.clip();
      drawChar(ctx, 'mochi', { x: 1160, y: GY - 120, s: .9, expr: t >= 108.4 ? 'joy' : 'happy', look: [0, 0], noShadow: true }); ctx.restore();
      box(ctx, 1160, GY + 10, 1, 1);
      for (let i = 0; i < 3; i++) emo(ctx, '💖', 1080 + i * 80, 560 - ((t - 106.2 + i * .4) * 100 % 140), 50);
    }
    if (t >= 98.8 && t < 99.8) { emo(ctx, '💡', 1250, 420, 140 * pop(t, 98.8, .3)); }
    pill(ctx, 'NEW PLAN! 💡', t, 99.0, 102.0, 480);
    pill(ctx, 'EVERYBODY WINS 🎉', t, 109.0, 116.0, 600);
    drawBubbles(ctx);
  }

  function playScene(ctx, t) {
    tvRoom(ctx, t, { playing: true });
    couch(ctx, 1100, false);
    const pad = (c, a, b) => controller(c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 8, .7, 0);
    drawChar(ctx, 'bo', { x: 1330, y: 800, s: .85, noFeet: true, expr: t >= 123.8 && t < 125 ? 'laugh' : 'focus', look: [-1, -.4], hl: [-90, -230], hr: [60, -230], held: pad, tilt: Math.sin(t * 5) * .03 });
    drawChar(ctx, 'pip', { x: 860, y: 800, s: .9, noFeet: true, expr: t >= 120.8 && t < 122 ? 'laugh' : (t >= 125.6 ? 'joy' : 'focus'), look: [-1, -.5], hl: [-80, -150], hr: [80, -150], held: pad, tilt: Math.sin(t * 6) * .04 });
    // Mochi in her box on the couch between them
    ctx.save(); rr(ctx, 960, 400, 220, 360, 0); ctx.clip(); drawChar(ctx, 'mochi', { x: 1100, y: 760, s: .7, expr: 'sleepy', look: [0, 0], noShadow: true }); ctx.restore();
    box(ctx, 1100, 820, .66, 1);
    couch(ctx, 1100, true);
    for (let i = 0; i < 3; i++) emo(ctx, '💖', 1040 + i * 70, 520 - ((t - S.play + i * .4) * 90 % 130), 44);
    drawBubbles(ctx);
  }

  function endScene(ctx, t) {
    bgStripes(ctx, '#ffc93c', '#ffb92e', t);
    for (const [who, x, s] of [['bo', 1460, .9], ['pip', 960, 1.05]]) drawChar(ctx, who, { x, y: 1000, s, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', 130.2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', 131.0, 360, 80);
    drawBubbles(ctx);
  }

  const SCENES = [[S.title, title], [S.couch, couchScene], [S.search, searchScene], [S.kitchen, kitchenScene], [S.hall, hallScene], [S.nap, napScene], [S.box, boxScene], [S.play, playScene], [S.end, endScene]];

  window.EPISODE = { id: 'lf01', size: 'landscape', title: 'Pip and the Missing Controller', duration: DUR, thumbT: 106.8, lines, sfx, music,
    thumb: { t: 90.0, zoom: { z: 1.8, x: 1120, y: 640 }, text: 'Found it!', textPos: 'tl' },
    draw(ctx, t) {
      let i = 0; while (i + 1 < SCENES.length && t >= SCENES[i + 1][0]) i++;
      const shake = (t >= 92.0 && t < 92.4) || (t >= 71.2 && t < 71.5) ? 12 : 0;
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake }, () => SCENES[i][1](ctx, t));
      for (const [tc] of SCENES.slice(1)) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
