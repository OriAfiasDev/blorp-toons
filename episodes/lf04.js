// LF04 — Pip and the Tangled Lights (original 16:9 long-form episode, ~2:16)
// Pip and Bo open the box of holiday lights and find one giant knot. Pip runs circles to pull it straight and
// wraps himself up like a present; Mochi chases the loose end and ties up both brothers. They calm down, sit
// together and untangle it slowly. On the house the lights stay dark: the cord leads to Mochi, asleep on the plug.
// Pip gives her a soft cushion instead of shooing her, plugs in, and the whole house lights up.
// Value beat (BIBLE rule 7): patience, calm teamwork, and being gentle with Mochi.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 220) => ({ text, x, y, w, h: 160, tx, ty });
  const GY = 900, FY = 760;
  const S = { title: 0, box: 8, tangle: 24, mochi: 44, slow: 60, roof: 80, dark: 100, glow: 116, end: 130 }, DUR = 136;
  const COLS = ['#ff3d5a', '#ffe14d', '#2bd47d', '#3a86ff', '#ff9f1c'];

  const lines = [
    L('pip', 1.2, .8, 'happy', B('💡', 1300, 560, 1100, 700, 180)),
    L('pip', 11.2, .7, 'joy', B('💡😍', 620, 330, 700, 480)), L('pip', 13.4, .6, 'shock'), L('bo', 14.2, .8, 'meh', B('😩', 1280, 300, 1200, 450, 180)),
    L('pip', 16.4, .5, 'focus'), L('pip', 18.4, .5, 'focus'),
    L('pip', 26.0, .6, 'focus'), L('pip', 30.0, .5, 'laugh'), L('pip', 34.4, .6, 'nervous'), L('pip', 37.2, .6, 'shock'), L('bo', 40.0, .9, 'laugh'),
    L('pip', 46.8, .7, 'joy'), L('mochi', 48.2, .5, 'meow'), L('bo', 50.2, .6, 'shock'), L('pip', 51.4, .5, 'scream'), L('bo', 55.0, .7, 'angry'), L('mochi', 57.0, .7, 'purr'),
    L('pip', 62.0, .8, 'happy', B('💡🤝', 620, 360, 680, 520)), L('bo', 63.4, .6, 'happy'), L('pip', 72.0, .5, 'focus'), L('pip', 77.0, .8, 'joy'), L('bo', 77.4, .7, 'laugh'),
    L('pip', 85.0, .6, 'focus'), L('bo', 86.0, .5, 'nervous'), L('pip', 92.4, .7, 'joy'), L('pip', 96.8, .7, 'sad'), L('bo', 97.6, .6, 'meh', B('🤷', 1500, 360, 1420, 520, 180)),
    L('pip', 103.0, .6, 'whisper'), L('pip', 106.6, .7, 'happy'), L('mochi', 110.6, .6, 'purr'), L('pip', 112.6, .6, 'joy'),
    L('pip', 117.0, .9, 'joy', B('✨😍', 700, 420, 760, 580)), L('bo', 117.6, .8, 'laugh'), L('mochi', 121.0, .7, 'purr'),
    L('pip', 131.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 131.6, .6, 'happy'), L('mochi', 132.2, .6, 'meow'),
  ];
  const sfx = [
    { t: 0.1, name: 'whoosh' }, { t: .5, name: 'boing' }, { t: 1.0, name: 'sparkle' }, { t: 3.0, name: 'ding' },
    { t: 7.8, name: 'whoosh' }, { t: 9.0, name: 'tiptoe' }, { t: 11.0, name: 'creak' }, { t: 11.6, name: 'bloop_up' }, { t: 12.6, name: 'boing', p: .6 }, { t: 13.4, name: 'trombone', p: .8 },
    ...[16.2, 17.0, 17.8, 18.6].map(t => ({ t, name: 'zip', p: .6 })), { t: 19.6, name: 'boing', p: .7 }, { t: 20.0, name: 'thud' },
    { t: 23.8, name: 'whoosh' }, ...Array.from({ length: 10 }, (_, i) => ({ t: 26 + i, name: 'tiptoe', p: 1.2 })), { t: 36.0, name: 'zip', p: .5 }, ...[37.0, 37.6, 38.2, 38.8].map(t => ({ t, name: 'boing', p: 1.3 })), { t: 39.4, name: 'thud' }, { t: 40.0, name: 'rimshot' },
    { t: 43.8, name: 'whoosh' }, { t: 45.0, name: 'zip', p: 1.4 }, { t: 45.6, name: 'zip', p: 1.6 }, { t: 46.6, name: 'sparkle' }, { t: 48.0, name: 'pop' }, ...Array.from({ length: 8 }, (_, i) => ({ t: 49.4 + i * .6, name: 'tiptoe', p: 1.6 })), { t: 54.4, name: 'thud' }, { t: 55.2, name: 'crickets', dur: 1.0 }, { t: 57.0, name: 'sparkle' },
    { t: 59.8, name: 'whoosh' }, { t: 62.0, name: 'ding' }, { t: 62.2, name: 'magic' }, ...Array.from({ length: 10 }, (_, i) => ({ t: 64 + i * 1.2, name: 'scratch', p: .6 })), { t: 76.6, name: 'ding' }, { t: 77.0, name: 'sparkle' },
    { t: 79.8, name: 'whoosh' }, { t: 82.0, name: 'boing', p: .8 }, ...Array.from({ length: 8 }, (_, i) => ({ t: 83 + i * 1.2, name: 'pop', p: 1.1 })), { t: 95.6, name: 'tiptoe' }, { t: 96.4, name: 'switch' }, { t: 96.8, name: 'crickets', dur: 1.2 },
    { t: 99.8, name: 'whoosh' }, ...[101, 102, 103, 104, 105].map(t => ({ t, name: 'tiptoe' })), { t: 106.4, name: 'ding', p: .7 }, { t: 108.6, name: 'bloop_up' }, { t: 110.4, name: 'pop' }, { t: 112.0, name: 'switch' }, { t: 112.2, name: 'magic' }, { t: 112.4, name: 'sparkle' },
    { t: 115.8, name: 'whoosh' }, { t: 116.4, name: 'sparkle' }, { t: 118.0, name: 'ding' }, { t: 124.0, name: 'sparkle' }, { t: 128.4, name: 'rimshot' },
    { t: 129.8, name: 'whoosh' }, { t: 130.4, name: 'sparkle' }, { t: 134.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 118, seed: 504, sections: [
    { t0: 0, t1: S.tangle, gain: .85 }, { t0: S.tangle, t1: 36, style: 'quirky', tempo: 1.2, gain: .85 }, { t0: 36, t1: S.mochi, gain: .8 }, { t0: S.mochi, t1: S.slow, style: 'quirky', tempo: 1.3, gain: .85 },
    { t0: S.slow, t1: 76.6, style: 'sneaky', gain: .55 }, { t0: 76.6, t1: 96.4, gain: .85 }, { t0: 96.4, t1: 112.0, style: 'sneaky', gain: .5 }, { t0: 112.0, t1: DUR, gain: .95 }] };

  // ---------- helpers ----------
  function along(pts, k) { // the first fraction k of a polyline
    if (k >= 1) return pts.slice(); if (k <= 0) return [pts[0]];
    let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
    let left = tot * k; const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) { if (left >= seg[i - 1]) { out.push(pts[i]); left -= seg[i - 1]; } else { const f = left / seg[i - 1]; out.push([lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]); break; } }
    return out;
  }
  function strand(ctx, pts, t, on, gap = 64, droop = 22) {
    if (pts.length < 2) return;
    // the wire, with a little droop between points
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + droop, x1, y1); }
    inkLine(ctx, 5, '#2b5e3b');
    let n = 0;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], d = Math.hypot(x1 - x0, y1 - y0);
      for (let s = 0; s < d; s += gap) { const f = s / d, x = lerp(x0, x1, f), y = lerp(y0, y1, f) + Math.sin(f * Math.PI) * droop * .5 + 12; bulb(ctx, x, y, COLS[n % 5], on ? (Math.sin(t * 3 + n) > -.6 ? 1 : .4) : 0); n++; }
    }
  }
  function bulb(ctx, x, y, col, glow) {
    if (glow > 0) { ctx.save(); ctx.globalAlpha *= .35 * glow; ell(ctx, x, y, 30, 30); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
    ell(ctx, x, y, 10, 14); ctx.fillStyle = glow > 0 ? col : '#5a5878'; ctx.fill(); ell(ctx, x, y, 10, 14); inkLine(ctx, 3);
  }
  function knot(ctx, x, y, r, t) {
    if (r < 4) return;
    for (let i = 0; i < 9; i++) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(hash(i + 3) * Math.PI + Math.sin(t * .8 + i) * .05);
      const rx = r * (.6 + .4 * hash(i)), ry = r * (.3 + .5 * hash(i + 9));
      ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); inkLine(ctx, 5, '#2b5e3b');
      for (let j = 0; j < 5; j++) { const a = j / 5 * Math.PI * 2 + i; bulb(ctx, Math.cos(a) * rx, Math.sin(a) * ry, COLS[(i + j) % 5], 0); }
      ctx.restore();
    }
  }
  function wrap(ctx, x, y, s, n, t) { // coils of lights around a character (front halves only)
    for (let i = 0; i < n; i++) {
      const cy = y - s * (70 + i * 62), rx = 190 * s, ry = 32 * s;
      ctx.beginPath(); ctx.ellipse(x, cy, rx, ry, -.08, 0, Math.PI); inkLine(ctx, 6, '#2b5e3b');
      for (let j = 0; j < 4; j++) { const a = .3 + j * .8; bulb(ctx, x + Math.cos(a) * rx, cy + Math.sin(a) * ry, COLS[(i + j) % 5], 0); }
    }
  }
  function lightBox(ctx, x, y, open) {
    rr(ctx, x - 190, y - 220, 380, 220, 10); inkFill(ctx, '#d9a066', 9); txt(ctx, 'LIGHTS', x, y - 110, 54, { stroke: 0, col: '#8a5a3b' }); emo(ctx, '💡', x + 140, y - 60, 46, 0, .7);
    for (const sd of [-1, 1]) { ctx.save(); ctx.translate(x + sd * 190, y - 220); ctx.rotate(sd * (.1 + open * .9)); rr(ctx, sd > 0 ? 0 : -170, -18, 170, 36, 6); inkFill(ctx, '#e8b57a', 8); ctx.restore(); }
  }
  function living(ctx) {
    bgRoom(ctx, { wall: '#c9b8ff', wall2: '#bba8f7', floor: '#c98a5b', floorY: FY, window: 1600, poster: 220 });
    ell(ctx, 960, 980, 600, 70); inkFill(ctx, '#2bd47d', 8); ell(ctx, 960, 980, 480, 46); inkLine(ctx, 5, 'rgba(255,255,255,.5)');
  }
  function night(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, FY); g.addColorStop(0, '#141a4a'); g.addColorStop(1, '#2b3580'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, FY);
    for (let i = 0; i < 40; i++) { ell(ctx, hash(i) * W, hash(i + 40) * 520, 3, 3); ctx.fillStyle = `rgba(255,255,255,${.5 + .5 * Math.sin(t * 2 + i)})`; ctx.fill(); }
    ell(ctx, 1700, 140, 60, 60); ctx.fillStyle = '#fff6c9'; ctx.fill();
    ell(ctx, 300, FY - 10, 520, 150); ctx.fillStyle = '#3d4a9a'; ctx.fill(); ell(ctx, 1700, FY - 10, 520, 150); ctx.fill();
    ctx.fillStyle = '#e6efff'; ctx.fillRect(0, FY - 30, W, H - FY + 30); ctx.beginPath(); ctx.moveTo(0, FY - 30); ctx.lineTo(W, FY - 30); inkLine(ctx, 7, 'rgba(27,21,48,.25)');
  }
  const EAVE = [[580, 350], [1340, 350]], ROOF = [[540, 330], [960, 130], [1380, 330]];
  function house(ctx, t, lit) {
    rr(ctx, 560, 330, 800, 430, 0); inkFill(ctx, '#ff9f6b', 10);
    ctx.beginPath(); ctx.moveTo(500, 340); ctx.lineTo(960, 100); ctx.lineTo(1420, 340); ctx.closePath(); inkFill(ctx, '#c65d3b', 10); ell(ctx, 960, 150, 200, 26); ctx.fillStyle = '#fff'; ctx.fill();
    rr(ctx, 880, 560, 160, 200, 10); inkFill(ctx, '#8a5a3b', 8); ell(ctx, 1015, 660, 10, 10); inkFill(ctx, '#ffd23f', 5);
    for (const wx of [640, 1120]) { rr(ctx, wx, 430, 160, 130, 8); inkFill(ctx, lit ? '#ffe9a8' : '#3b3f8f', 8); ctx.beginPath(); ctx.moveTo(wx + 80, 430); ctx.lineTo(wx + 80, 560); ctx.moveTo(wx, 495); ctx.lineTo(wx + 160, 495); inkLine(ctx, 6); }
    // wall socket on the right side
    rr(ctx, 1310, 690, 34, 46, 6); inkFill(ctx, '#f4efe2', 5);
  }
  function pill(ctx, text, t, t0, t1, w) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(W / 2, 140); ctx.scale(p, p); ctx.rotate(-.03); rr(ctx, -w / 2, -54, w, 108, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 56, { stroke: 10 }); ctx.restore(); }
  function cushion(ctx, x, y) { rr(ctx, x - 110, y - 50, 220, 60, 28); inkFill(ctx, '#ff5fa2', 8); }
  function plugBlock(ctx, x, y) { rr(ctx, x - 50, y - 30, 100, 40, 8); inkFill(ctx, '#f4efe2', 6); for (const d of [-1, 1]) { rr(ctx, x + d * 18 - 5, y - 20, 10, 16, 3); ctx.fillStyle = '#2b2842'; ctx.fill(); } }

  // ---------- scenes ----------
  function title(ctx, t) {
    bgStripes(ctx, '#3a3f9f', '#33388f', t);
    snowfall(ctx, t, 0, 0, W, H, 50, 4);
    strand(ctx, [[100, 160], [500, 240], [960, 170], [1420, 240], [1820, 160]], t, true, 70, 40);
    drawChar(ctx, 'pip', { x: keys(t, [[0, -300], [.6, 1100, E.back]]), y: 1000, s: 1.05, expr: 'joy', look: [-.3, -.2], hl: [-170, -330], hr: t > 1 && t < 2.4 ? [200, -440 + Math.sin(t * 16) * 40] : [170, -280] });
    if (t > 2.2) drawChar(ctx, 'bo', { x: keys(t, [[2.2, 2200], [2.7, 1500, E.out]]), y: 1000, s: .9, expr: 'happy', look: [-1, 0], hl: [-140, -250], hr: [150, -250] });
    if (t > 3.6) drawChar(ctx, 'mochi', { x: 700, y: 1010, s: .8, expr: 'happy', look: [1, 0] });
    caption(ctx, '*Blorp Toons*', 0.2, 330, 120);
    caption(ctx, 'Pip and the *Tangled Lights* 💡', 1.0, 490, 92);
    drawBubbles(ctx);
  }

  function boxScene(ctx, t) {
    living(ctx);
    const open = E.out(prog(t, 11.0, 11.5));
    const rise = E.back(prog(t, 11.6, 12.6));
    const by = lerp(GY - 120, GY - 380, rise);
    const tug = t >= 16 && t < 19.6 ? Math.sin((t - 16) * 5) : 0;
    const fell = t >= 19.8;
    const kx = fell ? lerp(960, 760, Math.min(1, prog(t, 19.6, 20.0))) : 960 + tug * 20, ky = fell ? GY - 140 : by;
    if (t < 19.6) lightBox(ctx, 960, GY + 30, open);
    if (t >= 11.6) knot(ctx, kx, ky, 170, t);
    if (fell) lightBox(ctx, 1160, GY + 30, 1);
    const px = keys(t, [[8, -200], [9.6, 560, E.out]]);
    const pull = t >= 16 && t < 19.8;
    if (pull) { ctx.beginPath(); ctx.moveTo(kx - 120, ky + 40); ctx.quadraticCurveTo(700, GY - 120 + tug * 30, px + 120, GY - 180); inkLine(ctx, 5, '#2b5e3b'); }
    drawChar(ctx, 'pip', { x: fell ? 520 : px, y: GY, s: .9, expr: fell ? 'shock' : (t >= 16 ? 'focus' : (t >= 13.4 ? 'shock' : 'joy')), look: [1, -.3], step: t < 9.6 ? t * 3 : 0,
      tilt: pull ? -.18 : (fell ? -.4 : 0), hl: pull ? [150, -200] : [-150, -150], hr: pull ? [190, -190] : (t >= 11 && t < 13.4 ? [200, -330] : [150, -150]), sweat: t >= 13.4 && t < 20 ? 1 : 0 });
    drawChar(ctx, 'bo', { x: keys(t, [[8, 2200], [9.8, 1420, E.out]]), y: GY, s: .9, expr: t >= 20 ? 'laugh' : (t >= 14.2 ? 'meh' : 'happy'), look: [-1, -.2], step: t < 9.8 ? t * 3 : 0,
      hl: t >= 14.2 && t < 17 ? [-60, -330] : [-150, -150], hr: [150, -150] });
    if (fell && t < 20.4) for (let i = 0; i < 3; i++) emo(ctx, '⭐', 520 + Math.cos(t * 6 + i * 2.1) * 120, 600 + Math.sin(t * 6 + i * 2.1) * 30, 44);
    pill(ctx, 'UH OH... 😬', t, 13.6, 17.0, 380);
    pill(ctx, 'THE KNOT MONSTER 🧶', t, 18.0, 23.0, 640);
    drawBubbles(ctx);
  }

  function tangleScene(ctx, t) {
    living(ctx);
    const running = t >= 25.6 && t < 36.0;
    const a = running ? (t - 25.6) * 2.4 : 0;
    const coils = Math.min(5, Math.floor(prog(t, 26.6, 36.0) * 6));
    const hop = t >= 36.6 && t < 39.4, down = t >= 39.4;
    let px = running ? 960 + Math.cos(a) * 560 : (t < 25.6 ? 400 : lerp(Math.min(1520, 960 + Math.cos((36 - 25.6) * 2.4) * 560), 1240, prog(t, 36.6, 39.4)));
    let py = running ? GY + Math.sin(a) * 50 : GY;
    if (hop) py = GY - Math.abs(Math.sin((t - 36.6) * 5.5)) * 90;
    const behind = running && Math.sin(a) < 0;
    const drawPip = () => {
      ctx.save(); ctx.translate(px, py); ctx.rotate(down ? -1.3 : 0); ctx.translate(-px, -py);
      drawChar(ctx, 'pip', { x: px, y: py, s: .9, expr: down ? 'shock' : (hop ? 'nervous' : (t >= 30 && running ? 'laugh' : 'focus')), look: running ? [-Math.sin(a) > 0 ? 1 : -1, 0] : [1, -.2], noShadow: down,
        step: running ? t * 3.4 : 0, hl: coils >= 4 ? [-110, -60] : [-150, -150], hr: coils >= 4 ? [110, -60] : (running ? [180, -200] : [150, -150]) });
      wrap(ctx, px, py, .9, coils, t);
      ctx.restore();
    };
    if (behind) drawPip();
    knot(ctx, 960, GY - 140, lerp(170, 110, prog(t, 26, 36)), t);
    // the strand from the knot to Pip's hand
    if (running) { ctx.beginPath(); ctx.moveTo(960, GY - 140); ctx.lineTo(px + 120, py - 180); inkLine(ctx, 5, '#2b5e3b'); }
    if (!behind) drawPip();
    drawChar(ctx, 'bo', { x: 1800, y: GY, s: .9, expr: t >= 39.6 ? 'laugh' : (t >= 34 ? 'shock' : 'happy'), look: [-1, -.1], hl: [-150, -150], hr: t >= 39.6 ? [190, -350] : [150, -150] });
    if (running) speedLines(ctx, 760, 1000, -Math.sin(a) > 0 ? 1 : -1, t);
    if (down) for (let i = 0; i < 3; i++) emo(ctx, '⭐', 1240 + Math.cos(t * 6 + i * 2.1) * 120, 680 + Math.sin(t * 6 + i * 2.1) * 30, 44);
    pill(ctx, 'ROUND AND ROUND... 🌀', t, 28.0, 33.0, 660);
    pill(ctx, 'TANGLED! 😵', t, 37.0, 43.6, 400);
    drawBubbles(ctx);
  }

  function mochiScene(ctx, t) {
    living(ctx);
    knot(ctx, 1500, GY - 100, 100, t);
    // Bo spins Pip free; Mochi chases the loose end and ties both brothers together
    const free = t >= 46.6;
    const spin = t >= 45 && t < 46.6 ? (t - 45) * 8 : 0;
    const chase = t >= 49.2 && t < 54.4, tied = t >= 54.4;
    const pipX = tied ? 850 : (t >= 50.6 ? 830 : 800), boX = tied ? 1090 : 1120;
    const bc = tied ? 4 : Math.min(4, Math.floor(prog(t, 49.6, 54.4) * 5));
    ctx.save(); ctx.translate(pipX, GY); ctx.rotate(Math.sin(spin) * .2); ctx.translate(-pipX, -GY);
    drawChar(ctx, 'pip', { x: pipX, y: GY, s: .9, expr: tied ? 'meh' : (t >= 50.6 ? 'scream' : (free ? 'joy' : 'nervous')), look: tied ? [-1, -.1] : (chase ? [0, .6] : [1, 0]), flip: tied,
      hl: tied || bc >= 3 ? [-110, -60] : [-150, -150], hr: tied || bc >= 3 ? [110, -60] : (free && t < 48 ? [200, -330] : [150, -150]) });
    ctx.restore();
    if (!free) wrap(ctx, pipX, GY, .9, Math.max(0, 5 - Math.floor((t - 44) / .4)), t);
    drawChar(ctx, 'bo', { x: boX, y: GY, s: .9, expr: tied ? 'angry' : (t >= 50.2 ? 'shock' : 'happy'), look: tied ? [1, -.1] : [-1, .2], hl: bc >= 3 || tied ? [-110, -60] : (t < 46.6 ? [-200, -200] : [-150, -150]), hr: bc >= 3 || tied ? [110, -60] : [150, -150] });
    // coils around both of them
    for (let i = 0; i < bc; i++) { const cy = GY - (70 + i * 62) * .9; ctx.beginPath(); ctx.ellipse((pipX + boX) / 2, cy, 300, 34, -.06, 0, Math.PI); inkLine(ctx, 6, '#2b5e3b'); for (let j = 0; j < 6; j++) { const aa = .2 + j * .55; bulb(ctx, (pipX + boX) / 2 + Math.cos(aa) * 300, cy + Math.sin(aa) * 34, COLS[(i + j) % 5], 0); } }
    // Mochi
    let mx = 400, my = GY + 40, mexpr = 'sleepy', mlook = [1, 0];
    if (t >= 47.6 && t < 49.2) { mx = lerp(400, 600, prog(t, 47.6, 49.2)); mexpr = 'evil'; }
    if (chase) { const a = (t - 49.2) * 3.2; mx = (pipX + boX) / 2 + Math.cos(a) * 420; my = GY + 40 + Math.sin(a) * 50; mexpr = 'joy'; mlook = [-Math.sin(a) > 0 ? 1 : -1, 0]; }
    if (tied) { mx = 1500; my = GY - 210; mexpr = 'smug'; mlook = [-1, .3]; }
    if (t >= 54.4 && t < 55.0) { const k = prog(t, 54.4, 55.0); mx = lerp(1240, 1500, k); my = lerp(GY + 40, GY - 210, k) - Math.sin(k * Math.PI) * 120; }
    drawChar(ctx, 'mochi', { x: mx, y: my, s: .78, expr: mexpr, look: mlook, noShadow: my < GY });
    if (chase) { ctx.beginPath(); ctx.moveTo(1500, GY - 100); ctx.lineTo(mx, my - 40); inkLine(ctx, 5, '#2b5e3b'); }
    if (t >= 47.6 && t < 48.2) mark(ctx, '!', 400, 720, 90, 47.6, '#ffe14d', .2);
    pill(ctx, 'MOCHI!! 😾', t, 50.4, 53.6, 380);
    pill(ctx, 'DOUBLE TANGLED 😵😵', t, 55.2, 59.6, 640);
    drawBubbles(ctx);
  }

  function slowScene(ctx, t) {
    living(ctx);
    const k = E.inOut(prog(t, 64, 76.4));
    const r = lerp(130, 0, k);
    const boX = lerp(820, 1700, k);
    // the straightened strand on the floor, from the knot to Bo
    strand(ctx, [[720, GY + 50], [boX - 60, GY + 50]], t, false, 70, 6);
    knot(ctx, 720, GY - 20, r, t);
    cushion(ctx, 160, GY + 70); drawChar(ctx, 'mochi', { x: 160, y: GY + 30, s: .75, expr: 'sleepy', look: [1, 0], noShadow: true });
    for (let i = 0; i < 2; i++) { const kk = ((t - 60) * .5 + i / 2) % 1; emo(ctx, '💤', 220 + kk * 90, 700 - kk * 140, 40, 0, 1 - kk); }
    const working = t >= 64 && t < 76.4;
    drawChar(ctx, 'pip', { x: 470, y: GY, s: .9, expr: t >= 76.6 ? 'joy' : (t >= 62 && t < 64 ? 'happy' : 'focus'), look: [1, .5],
      hl: working ? [100 + Math.sin(t * 6) * 30, -60] : (t >= 76.6 ? [-200, -330] : [-150, -150]), hr: working ? [180 + Math.cos(t * 6) * 30, -50] : (t >= 76.6 ? [200, -330] : [150, -150]) });
    drawChar(ctx, 'bo', { x: boX, y: GY, s: .9, expr: t >= 77 ? 'laugh' : 'focus', look: [-1, .4], hl: [-160, -130], hr: [-120, -140], step: working ? t * 1.2 : 0 });
    if (t >= 62 && t < 63.4) emo(ctx, '💡', 470, 400, 140 * pop(t, 62, .3));
    if (t >= 76.6 && t < 77.4) burst(ctx, 960, 820, 220 * pop(t, 76.6, .2), '#ffe14d', 12);
    pill(ctx, 'SLOWLY... TOGETHER 🤝', t, 63.6, 69.0, 700);
    pill(ctx, 'DONE! ✨', t, 77.0, 80.0, 320);
    drawBubbles(ctx);
  }

  function roofScene(ctx, t) {
    night(ctx, t); house(ctx, t, false);
    const k = prog(t, 82.6, 92.0);
    strand(ctx, along(EAVE, k), t, false, 70, 18);
    // the cord hangs from the corner down to the socket
    if (k >= 1) { ctx.beginPath(); ctx.moveTo(1340, 350); ctx.quadraticCurveTo(1400, 520, 1340, 700); inkLine(ctx, 5, '#2b5e3b'); }
    snowfall(ctx, t, 0, 0, W, H, 40, 3);
    const boX = t < 82.6 ? keys(t, [[80, 200], [82.4, 600, E.out]]) : (t < 93.6 ? lerp(600, 1340, k) : lerp(1340, 1120, Math.min(1, prog(t, 93.6, 94.6))));
    const onShoulders = t >= 82.4 && t < 93.6;
    drawChar(ctx, 'bo', { x: boX, y: GY, s: .9, expr: t >= 97.6 ? 'meh' : (onShoulders ? 'nervous' : 'happy'), look: [0, -1], sweat: onShoulders ? 1 : 0, hl: onShoulders ? [-90, -470] : [-150, -150], hr: onShoulders ? [90, -470] : (t >= 97.6 ? [200, -300] : [150, -150]), step: t < 82.4 ? t * 3 : 0 });
    if (onShoulders) drawChar(ctx, 'pip', { x: boX, y: GY - 410, s: .75, expr: t >= 92.4 ? 'joy' : 'focus', look: [1, -.8], noShadow: true, hl: [-160, -320], hr: [80, -380] });
    else if (t >= 93.6) { const px = keys(t, [[93.6, 1340], [95.4, 1470, E.out]]); drawChar(ctx, 'pip', { x: px, y: GY, s: .9, expr: t >= 96.6 ? 'sad' : 'joy', look: [-1, -.3], hl: [-150, -150], hr: t >= 95.6 && t < 96.6 ? [-200, -200] : [150, -150], step: t < 95.4 ? t * 3 : 0 }); }
    pill(ctx, 'UP THEY GO! ⬆️', t, 83.0, 88.0, 520);
    pill(ctx, '...NOTHING? 🔌', t, 96.6, 100.0, 520);
    drawBubbles(ctx);
  }

  function darkScene(ctx, t) {
    night(ctx, t); house(ctx, t, t >= 112.2);
    const on = t >= 112.2;
    strand(ctx, EAVE, t, on, 70, 18);
    // the cord runs from the socket down and along the snow to the left, to a plug block under Mochi
    ctx.beginPath(); ctx.moveTo(1330, 735); ctx.quadraticCurveTo(1330, 960, 1100, 960); ctx.lineTo(560, 960); inkLine(ctx, 6, '#2b5e3b');
    plugBlock(ctx, 420, 975);
    const plugged = t >= 112.0;
    const plugX = plugged ? 452 : 530;
    rr(ctx, plugX, 950, 46, 22, 6); inkFill(ctx, '#3b3758', 5);
    const moved = t >= 110.4;
    cushion(ctx, 240, GY + 80);
    drawChar(ctx, 'mochi', { x: moved ? 240 : 420, y: moved ? GY + 40 : GY + 50, s: .75, expr: moved && t >= 111 ? 'happy' : 'sleepy', look: [1, 0], noShadow: true });
    if (!moved) for (let i = 0; i < 2; i++) { const kk = ((t - 100) * .5 + i / 2) % 1; emo(ctx, '💤', 480 + kk * 90, 760 - kk * 140, 40, 0, 1 - kk); }
    snowfall(ctx, t, 0, 0, W, H, 40, 3);
    const px = keys(t, [[100, 1500], [100.6, 1500], [106.4, 640, E.inOut]]);
    drawChar(ctx, 'pip', { x: px, y: GY, s: .9, expr: plugged ? 'joy' : (t >= 106.4 ? 'happy' : 'focus'), look: t >= 104 ? [-1, .6] : [-1, .4], step: t > 100.6 && t < 106.4 ? t * 2.2 : 0,
      hl: plugged && t < 112.6 ? [-200, -60] : [-150, -150], hr: t >= 112.6 ? [200, -330] : [150, -150] });
    drawChar(ctx, 'bo', { x: keys(t, [[100, 1700], [101.2, 1700], [107, 1040, E.inOut]]), y: GY, s: .9, expr: on ? 'joy' : 'happy', look: [-1, .3], step: t > 101.2 && t < 107 ? t * 2.2 : 0, hl: [-150, -150], hr: on ? [200, -350] : [150, -150] });
    if (on && t < 112.6) flash(ctx, 1 - prog(t, 112.2, 112.6), '#fff6c9');
    pill(ctx, 'SHHH... 🤫', t, 106.6, 110.4, 380);
    pill(ctx, 'CLICK! 🔌', t, 112.2, 115.0, 380);
    drawBubbles(ctx);
  }

  function glowScene(ctx, t) {
    night(ctx, t); house(ctx, t, true);
    strand(ctx, EAVE, t, true, 70, 18);
    strand(ctx, ROOF, t, true, 70, 10);
    strand(ctx, [[860, 560], [860, 760]], t, true, 60, 0); strand(ctx, [[1060, 560], [1060, 760]], t, true, 60, 0);
    snowfall(ctx, t, 0, 0, W, H, 40, 3);
    const bounce = (o) => -Math.abs(Math.sin(t * 5 + o)) * 30;
    drawChar(ctx, 'pip', { x: 620, y: GY + 40 + bounce(0), s: .95, expr: 'joy', look: [.3, -1], hl: [-200, -330], hr: [200, -330] });
    drawChar(ctx, 'bo', { x: 1300, y: GY + 40 + bounce(1), s: .9, expr: 'laugh', look: [-.3, -1], hl: [-200, -330], hr: [200, -330] });
    cushion(ctx, 960, GY + 110); drawChar(ctx, 'mochi', { x: 960, y: GY + 70, s: .75, expr: 'happy', look: [0, -1], noShadow: true });
    pill(ctx, 'THE BRIGHTEST HOUSE ✨', t, 117.6, 127.0, 700);
    drawBubbles(ctx);
  }

  function endScene(ctx, t) {
    bgStripes(ctx, '#3a3f9f', '#33388f', t);
    snowfall(ctx, t, 0, 0, W, H, 50, 4);
    strand(ctx, [[100, 560], [500, 640], [960, 570], [1420, 640], [1820, 560]], t, true, 70, 40);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', 130.2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', 131.0, 360, 80);
    drawBubbles(ctx);
  }

  const SCENES = [[S.title, title], [S.box, boxScene], [S.tangle, tangleScene], [S.mochi, mochiScene], [S.slow, slowScene], [S.roof, roofScene], [S.dark, darkScene], [S.glow, glowScene], [S.end, endScene]];

  window.EPISODE = { id: 'lf04', size: 'landscape', title: 'Pip and the Tangled Lights', duration: DUR, thumbT: 38.0, lines, sfx, music,
    thumb: { t: 38.0, zoom: { z: 1.7, x: 1500, y: 600 }, text: 'Tangled!', textPos: 'tl' },
    draw(ctx, t) {
      let i = 0; while (i + 1 < SCENES.length && t >= SCENES[i + 1][0]) i++;
      const shake = (t >= 19.8 && t < 20.1) || (t >= 39.4 && t < 39.7) || (t >= 54.4 && t < 54.7) ? 14 : 0;
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake }, () => SCENES[i][1](ctx, t));
      for (const [tc] of SCENES.slice(1)) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
