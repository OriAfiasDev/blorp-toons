// LF15 — Pip and the Confetti Cannon (original 16:9 long-form episode, L1, series-style title, ~3:00)
// Cold open: New Year's Eve. Pip's party popper only goes "pff", so he and big brother Bo build the biggest confetti
// cannon ever out of a cardboard tube, a funnel and a bike pump, without noticing that Mochi is napping inside. The test
// shot goes BOOM: confetti fills the whole living room, and Mochi flies out onto the lamp. Mom appears at the door. The
// brothers clean up every last piece, save it in bags, and at midnight they fire the cannon outside, in the yard, with
// the whole family and Kip from next door.
// Value beat (BIBLE rule 7): own your mess, clean it up, and do it the right way next time.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 220) => ({ text, x, y, w, h: 160, tx, ty });
  const GY = 900, FY = 760, DUR = 180;
  const S = { open: 0, build: 20, test: 44, mess: 62, mom: 80, clean: 98, plan: 120, party: 140, end: 174 };
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const CONF = ['#ff3d5a', '#ffd23f', '#3a86ff', '#2bd47d', '#ff9fc6', '#9b5de5'];

  const lines = [
    L('pip', 0.4, .6, 'joy'), L('pip', 2.6, .6, 'sad'), L('pip', 4.6, .8, 'happy', B('💡🎉', 760, 330, 680, 480)), L('bo', 7.0, .7, 'laugh'), L('mochi', 12.0, .5, 'purr'),
    L('pip', 22.0, .6, 'focus'), L('bo', 27.0, .6, 'focus'), L('mochi', 32.0, .5, 'purr'), L('pip', 38.0, .7, 'joy'), L('bo', 39.0, .6, 'joy'),
    L('pip', 46.0, .4, 'happy'), L('pip', 47.0, .4, 'happy'), L('pip', 48.0, .4, 'happy'), L('pip', 49.4, .8, 'shock'), L('mochi', 50.0, .7, 'angry'), L('bo', 52.0, .7, 'shock'),
    L('pip', 64.0, .6, 'shock'), L('bo', 66.0, .7, 'laugh'), L('mochi', 70.0, .6, 'angry'), L('pip', 76.0, .5, 'nervous'),
    L('mom', 82.0, .8, 'talk'), L('pip', 86.0, .6, 'sad'), L('bo', 87.0, .6, 'sad'), L('mom', 90.0, .7, 'talk'),
    L('pip', 100.0, .6, 'focus'), L('bo', 106.0, .6, 'focus'), L('mochi', 110.0, .5, 'meow'), L('pip', 116.0, .7, 'joy'),
    L('pip', 122.0, .8, 'happy', B('🏡🎉', 760, 330, 680, 480)), L('bo', 125.0, .6, 'joy'), L('kid1', 132.0, .6, 'joy'),
    L('pip', 150.0, .4, 'joy'), L('bo', 151.0, .4, 'joy'), L('kid1', 152.0, .4, 'joy'), L('pip', 154.0, 1.2, 'laugh'), L('bo', 154.2, 1.2, 'laugh'), L('kid1', 154.4, 1.0, 'laugh'), L('mochi', 166.0, .6, 'purr'),
    L('pip', 175.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 175.6, .6, 'happy'), L('mochi', 176.2, .6, 'meow'),
  ];
  const sfx = [
    { t: 0.2, name: 'sparkle' }, { t: 2.2, name: 'pop', p: .5 }, { t: 2.6, name: 'trombone', p: 1.3 }, { t: 4.4, name: 'magic' }, { t: 6.8, name: 'scribble' }, { t: 9.0, name: 'scribble', p: 1.1 }, { t: 11.6, name: 'tiptoe' }, { t: 12.4, name: 'bloop_down' },
    { t: 19.8, name: 'whoosh' }, ...Array.from({ length: 10 }, (_, i) => ({ t: 21 + i * 1.6, name: i % 3 === 0 ? 'thud' : i % 3 === 1 ? 'scratch' : 'stamp', p: .9 })), { t: 37.6, name: 'sparkle' }, { t: 38.0, name: 'ding' },
    { t: 43.8, name: 'whoosh' }, { t: 45.4, name: 'creak' }, ...[46, 47, 48].map(t => ({ t, name: 'tick', p: 1.2 })), { t: 49.0, name: 'crash', p: .8 }, { t: 49.05, name: 'magic', p: .7 }, { t: 49.2, name: 'zoom' }, { t: 50.6, name: 'boing', p: .8 }, { t: 51.0, name: 'thud' },
    { t: 61.8, name: 'whoosh' }, { t: 66.0, name: 'rimshot' }, { t: 76.0, name: 'creak', p: .8 }, { t: 77.0, name: 'heartbeat' },
    { t: 79.8, name: 'whoosh' }, { t: 81.4, name: 'slam', p: .8 }, { t: 82.0, name: 'heartbeat', p: 1.2 }, { t: 86.0, name: 'bloop_down' },
    { t: 97.8, name: 'whoosh' }, ...Array.from({ length: 12 }, (_, i) => ({ t: 99 + i * 1.4, name: i % 2 ? 'scratch' : 'zip', p: .8 + (i % 3) * .1 })), { t: 117.0, name: 'sparkle' },
    { t: 119.8, name: 'whoosh' }, { t: 122.0, name: 'magic' }, { t: 131.0, name: 'notif' },
    { t: 139.8, name: 'whoosh' }, ...[150, 151, 152].map((t, i) => ({ t, name: 'tick', p: 1 + i * .15 })), { t: 153.0, name: 'crash', p: .7 }, { t: 153.05, name: 'magic', p: .6 }, { t: 153.4, name: 'sparkle' }, ...[155.0, 156.2, 157.4, 158.6].map(t => ({ t, name: 'boing', p: .6 })), { t: 166.0, name: 'rimshot' },
    { t: 173.8, name: 'whoosh' }, { t: 174.4, name: 'sparkle' }, { t: 178.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 120, seed: 1515, sections: [
    { t0: 0, t1: S.test, gain: .85 }, { t0: S.test, t1: 49, style: 'sneaky', gain: .5 }, { t0: 49, t1: S.mom, tempo: 1.2, gain: .95 }, { t0: S.mom, t1: S.clean, style: 'sneaky', gain: .45 },
    { t0: S.clean, t1: S.party, style: 'quirky', gain: .8 }, { t0: S.party, t1: 150, style: 'sneaky', gain: .5 }, { t0: 150, t1: DUR, gain: 1 }] };

  // ---------- helpers ----------
  function living(ctx, t, mess = 0) {
    bgRoom(ctx, { wall: '#f6c35b', wall2: '#ecb54b', floor: '#c98a5b', floorY: FY, window: 1560, night: true, door: 300 });
    // a lamp and the couch
    rr(ctx, 1330, 300, 20, 460, 6); inkFill(ctx, '#8a5a3b', 6); ctx.beginPath(); ctx.moveTo(1260, 300); ctx.lineTo(1420, 300); ctx.lineTo(1380, 200); ctx.lineTo(1300, 200); ctx.closePath(); inkFill(ctx, '#ff9fc6', 7);
    if (mess > 0) confettiCover(ctx, t, mess);
  }
  function confettiCover(ctx, t, mess) { // pieces everywhere: on the walls, the floor, piled in drifts
    for (let i = 0; i < 260 * mess; i++) { const x = hash(i) * W, y = 60 + hash(i + 13) * (H - 60); ctx.save(); ctx.translate(x, y); ctx.rotate(hash(i + 7) * 6); rr(ctx, -9, -5, 18, 10, 2); ctx.fillStyle = CONF[i % 6]; ctx.fill(); ctx.restore(); }
    if (mess > .5) for (let i = 0; i < 6; i++) { const x = 150 + i * 330; ell(ctx, x, GY + 40, 180, 50 * mess); ctx.fillStyle = CONF[i]; ctx.fill(); for (let j = 0; j < 12; j++) { ell(ctx, x - 150 + j * 26, GY + 10 + (j % 3) * 10, 10, 6); ctx.fillStyle = CONF[(i + j) % 6]; ctx.fill(); } }
  }
  function burstConfetti(ctx, t, t0, x, y, n = 160, spread = 1) {
    const k = t - t0; if (k < 0 || k > 4) return;
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (hash(i) - .5) * 2.4 * spread, v = 900 + hash(i + 3) * 900; const px = x + Math.cos(a) * v * k, py = y + Math.sin(a) * v * k + 600 * k * k; if (py > H + 40) continue; ctx.save(); ctx.translate(px, py); ctx.rotate(k * 8 + i); rr(ctx, -10, -6, 20, 12, 2); ctx.fillStyle = CONF[i % 6]; ctx.fill(); ctx.restore(); }
  }
  function cannon(ctx, x, y, s = 1, o = {}) { // a cardboard tube on a stand, a funnel on top, a bike pump hose at the back
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (const d of [-80, 80]) { ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d * .3, -140); inkLine(ctx, 14, '#8a5a3b'); }
    ctx.save(); ctx.translate(0, -160); ctx.rotate(-.5);
    rr(ctx, -60, -70, 360, 140, 30); inkFill(ctx, '#e0a46a', 9); for (const d of [40, 140, 240]) { rr(ctx, d, -70, 18, 140, 4); inkFill(ctx, '#ff3d5a', 5); }
    ell(ctx, 300, 0, 34, 70); inkFill(ctx, '#2b2842', 7);
    if (o.label !== false) txt(ctx, 'BOOM!', 120, 8, 40, { stroke: 0, col: '#2b2842' });
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-90, -150); ctx.quadraticCurveTo(-200, -60, -260, -20); inkLine(ctx, 12, '#2b2842');
    rr(ctx, -300, -140, 40, 140, 8); inkFill(ctx, '#3a86ff', 6); rr(ctx, -330, -160, 100, 26, 8); inkFill(ctx, '#2b2842', 5);
    ctx.restore();
  }
  function bag(ctx, x, y) { ctx.beginPath(); ctx.moveTo(x - 60, y); ctx.quadraticCurveTo(x - 80, y - 120, x - 30, y - 150); ctx.lineTo(x + 30, y - 150); ctx.quadraticCurveTo(x + 80, y - 120, x + 60, y); ctx.closePath(); inkFill(ctx, '#ffffff', 7); for (let j = 0; j < 8; j++) { rr(ctx, x - 40 + (j % 4) * 22, y - 110 + Math.floor(j / 4) * 40, 14, 8, 2); ctx.fillStyle = CONF[j % 6]; ctx.fill(); } rr(ctx, x - 24, y - 162, 48, 16, 6); inkFill(ctx, '#ffd23f', 4); }
  function yard(ctx, t) {
    ctx.fillStyle = '#16204d'; ctx.fillRect(0, 0, W, FY); for (let i = 0; i < 50; i++) { ell(ctx, hash(i) * W, hash(i + 5) * 600, 3, 3); ctx.fillStyle = '#fff'; ctx.fill(); }
    ell(ctx, 1620, 160, 60, 60); ctx.fillStyle = '#fff6c9'; ctx.fill();
    rr(ctx, 1300, 380, 520, 380, 0); inkFill(ctx, '#ffd1a1', 9); ctx.beginPath(); ctx.moveTo(1270, 390); ctx.lineTo(1560, 200); ctx.lineTo(1850, 390); ctx.closePath(); inkFill(ctx, '#e85d75', 9); rr(ctx, 1380, 480, 120, 110, 8); inkFill(ctx, '#ffe9a8', 6); rr(ctx, 1620, 560, 120, 200, 8); inkFill(ctx, '#8a5a3b', 6);
    ctx.fillStyle = '#f4f8ff'; ctx.fillRect(0, FY, W, H - FY); ctx.beginPath(); ctx.moveTo(0, FY); ctx.lineTo(W, FY); inkLine(ctx, 6, 'rgba(27,21,48,.2)');
    snowfall(ctx, t, 0, 0, W, H, 20, 5);
  }
  function firework(ctx, x, y, r, col, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 14; i++) { const an = i / 14 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r * .3, y + Math.sin(an) * r * .3); ctx.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); inkLine(ctx, 8, col); } ctx.restore(); }
  function pill(ctx, text, t, t0, t1, w) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(W / 2, 80); ctx.scale(p, p); ctx.rotate(-.03); rr(ctx, -w / 2, -54, w, 108, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 56, { stroke: 10 }); ctx.restore(); }

  // ---------- scenes ----------
  function openScene(ctx, t) {
    living(ctx, t);
    // the tiny popper, then Pip's big idea on paper
    const pff = t >= 2.2 && t < 3.4;
    drawChar(ctx, 'pip', { x: 760, y: GY, s: .95, expr: t < 2.2 ? 'joy' : t < 4.4 ? 'sad' : 'happy', look: [1, -.2], mouth: talk('pip'), hl: [-150, -150], hr: t < 3.6 ? [200, -300] : t >= 6.4 ? [220, -200] : [150, -150],
      held: t < 3.6 ? (c, a, b) => { c.save(); c.translate(b[0], b[1] - 30); c.rotate(-.6); c.beginPath(); c.moveTo(-20, 30); c.lineTo(0, -40); c.lineTo(20, 30); c.closePath(); inkFill(c, '#ff5fa2', 5); c.restore(); } : null });
    if (pff) for (let i = 0; i < 4; i++) { rr(ctx, 1000 + i * 12, 520 + (t - 2.2) * 200 + i * 10, 10, 6, 2); ctx.fillStyle = CONF[i]; ctx.fill(); }
    if (pff) txt(ctx, 'pff...', 1080, 480, 50, { stroke: 8 });
    if (t >= 6.4) paper(ctx, 1110, 560, .9, .06, (c) => { c.save(); c.scale(.6, .6); cannon(c, 0, 120, .8, { label: false }); c.restore(); txt(c, 'BIG!', 0, -100, 40, { stroke: 0, col: '#ff3d5a' }); });
    drawChar(ctx, 'bo', { x: t < 6.4 ? lerp(-200, 380, prog(t, 5.2, 6.4)) : 380, y: GY, s: .9, expr: t >= 6.8 ? 'laugh' : 'happy', look: [1, -.2], mouth: talk('bo'), step: t < 6.4 && t > 5.2 ? t * 5 : 0, hl: [-150, -150], hr: t >= 7 ? [200, -330] : [150, -150] });
    drawChar(ctx, 'mochi', { x: 1450, y: GY, s: .55, expr: t >= 12 ? 'sleepy' : 'happy', look: [-1, 0] });
    if (t >= .8 && t < 3.6) label(ctx, 'Pip and the Confetti Cannon 🎉', 960, 160, '#ff9f1c', .8, 54);
    pill(ctx, 'THE BIGGEST ONE EVER! 🎉', t, 9.0, 13.6, 640);
    if (t >= 14) pill(ctx, "LET'S BUILD IT! 🔨", t, 14.4, 19.8, 520);
    drawBubbles(ctx);
  }

  function buildScene(ctx, t) {
    living(ctx, t);
    // time-lapse: the cannon appears piece by piece; Mochi climbs into the tube for a nap
    const k = prog(t, 21, 37);
    ctx.save(); ctx.globalAlpha = Math.min(1, k * 3); cannon(ctx, 1000, GY, Math.max(.3, Math.min(1, k * 1.6))); ctx.restore();
    const busy = t < 37, bob = Math.sin(t * 10) * 30;
    drawChar(ctx, 'pip', { x: 620, y: GY, s: .9, expr: busy ? 'focus' : 'joy', look: [1, -.2], mouth: talk('pip'), hl: busy ? [150, -70 + bob] : [-200, -330], hr: busy ? [210, -50 - bob] : [200, -330] });
    drawChar(ctx, 'bo', { x: 1450, y: GY, s: .9, expr: busy ? 'focus' : 'joy', look: [-1, -.2], mouth: talk('bo'), hl: busy ? [-200, -200 - bob] : [-200, -380], hr: busy ? [-140, -180 + bob] : [200, -380] });
    // Mochi walks in and disappears into the tube at 31
    if (t >= 28 && t < 31.6) drawChar(ctx, 'mochi', { x: lerp(1900, 1200, prog(t, 28, 30.6)), y: lerp(GY, 700, prog(t, 30.6, 31.6)), s: .45, expr: 'sleepy', look: [-1, 0], step: t < 30.6 ? t * 5 : 0, noShadow: t >= 30.6 });
    if (t >= 31.6) for (let i = 0; i < 2; i++) { const q = ((t * .6 + i / 2) % 1); emo(ctx, '💤', 1230 + q * 60, 560 - q * 120, 46, 0, 1 - q); }
    pill(ctx, 'BUILDING... 🔨', t, 22.0, 27.0, 420);
    pill(ctx, 'READY! 🎉', t, 37.6, 42.8, 320);
    drawBubbles(ctx);
  }

  function testScene(ctx, t) {
    // 3, 2, 1... Bo pumps, BOOM: confetti everywhere, Mochi shoots out onto the lamp
    const boom = t >= 49;
    living(ctx, t, boom ? Math.min(1, (t - 49) * 1.2) : 0);
    cannon(ctx, 1000, GY, 1);
    const pump = t >= 45.4 && t < 49 ? Math.abs(Math.sin(t * 6)) * 60 : 0;
    drawChar(ctx, 'bo', { x: 520, y: GY, s: .9, expr: boom ? 'shock' : 'focus', look: [1, 0], mouth: talk('bo'), hl: boom ? [-200, -330] : [120, -160 + pump], hr: boom ? [200, -330] : [180, -160 + pump] });
    drawChar(ctx, 'pip', { x: 1500, y: GY, s: .9, expr: boom ? 'shock' : 'joy', look: [-1, -.2], mouth: talk('pip'), hl: boom ? [-200, -330] : [-150, -150], hr: boom ? [200, -330] : [150, -150] });
    if (t >= 46 && t < 49) txt(ctx, String(3 - Math.floor(t - 46)), 1000, 420, 160 * (1 + .2 * (1 - ((t - 46) % 1))), { stroke: 16, col: '#ffd23f' });
    burstConfetti(ctx, t, 49, 1260, 520, 220, 1);
    if (boom) {
      const q = prog(t, 49.1, 50.6), mx = lerp(1260, 1340, q), my = lerp(520, 180, q) - Math.sin(q * Math.PI) * 200;
      ctx.save(); ctx.translate(mx, my); ctx.rotate(q * 8); ctx.translate(-mx, -my);
      drawChar(ctx, 'mochi', { x: mx, y: my, s: .45, expr: t >= 50.6 ? 'angry' : 'shock', look: [0, 0], noShadow: true }); ctx.restore();
      if (t >= 50.6) { for (let i = 0; i < 10; i++) { rr(ctx, mx - 60 + hash(i) * 120, my - 160 + hash(i + 3) * 140, 14, 8, 2); ctx.fillStyle = CONF[i % 6]; ctx.fill(); } }
      if (t < 49.4) txt(ctx, 'BOOM!', 1000, 320, 200 * pop(t, 49, .2), { stroke: 18, col: '#ff3d5a' });
    }
    pill(ctx, 'OOPS! 😱', t, 52.0, 57.0, 300);
    drawBubbles(ctx);
  }

  function messScene(ctx, t) {
    // the whole room is covered; the brothers look around; Mochi sits on the lamp, angry and sparkly
    living(ctx, t, 1);
    cannon(ctx, 1000, GY, 1);
    drawChar(ctx, 'pip', { x: 640, y: GY, s: .9, expr: t >= 75.6 ? 'nervous' : t >= 66 ? 'laugh' : 'shock', look: [t >= 75.6 ? -1 : 1, -.2], mouth: talk('pip'), hl: [-150, -150], hr: [150, -150], sweat: t >= 75.6 ? 1 : 0 });
    drawChar(ctx, 'bo', { x: 1500, y: GY, s: .9, expr: t >= 75.6 ? 'nervous' : 'laugh', look: [-1, -.2], mouth: talk('bo'), hl: [-200, -380], hr: [200, -380] });
    drawChar(ctx, 'mochi', { x: 1340, y: 180, s: .45, expr: 'angry', look: [0, .2], noShadow: true });
    for (let i = 0; i < 10; i++) { rr(ctx, 1280 + hash(i) * 120, 40 + hash(i + 3) * 120, 14, 8, 2); ctx.fillStyle = CONF[i % 6]; ctx.fill(); }
    if (t >= 76) { rr(ctx, 150, 140, 300, 620, 0); ctx.fillStyle = 'rgba(255,240,200,.5)'; ctx.fill(); }
    pill(ctx, 'EVERYWHERE! 🎊', t, 64.0, 69.0, 460);
    pill(ctx, 'UH-OH... 😬', t, 76.4, 79.8, 360);
    drawBubbles(ctx);
  }

  function momScene(ctx, t) {
    living(ctx, t, 1);
    cannon(ctx, 1000, GY, 1);
    drawChar(ctx, 'mom', { x: 300, y: keys(t, [[80, 1500], [81.4, GY, E.out]]), s: .8, look: [1, .2] });
    drawChar(ctx, 'pip', { x: 760, y: GY, s: .9, expr: t >= 85.6 ? 'sad' : 'nervous', look: [-1, -.2], mouth: talk('pip'), hl: [-150, -150], hr: [150, -150], sweat: 1 });
    drawChar(ctx, 'bo', { x: 1440, y: GY, s: .9, expr: t >= 86.6 ? 'sad' : 'nervous', look: [-1, -.2], mouth: talk('bo'), hl: [-150, -150], hr: [150, -150], sweat: 1 });
    drawChar(ctx, 'mochi', { x: 1340, y: 180, s: .45, expr: 'smug', look: [-1, .2], noShadow: true });
    if (t >= 89.6) emo(ctx, '🧹', 500, 560, 110 * pop(t, 89.6, .3));
    pill(ctx, 'WHO DID THIS? 🤨', t, 82.4, 86.4, 520);
    pill(ctx, 'CLEAN UP TIME 🧹', t, 90.4, 96.4, 500);
    drawBubbles(ctx);
  }

  function cleanScene(ctx, t) {
    // time-lapse clean-up: the confetti disappears into bags, Mochi chases pieces
    const k = prog(t, 99, 115);
    living(ctx, t, 1 - k);
    cannon(ctx, 1000, GY, 1);
    const busy = t < 115, sw = Math.sin(t * 9) * 40;
    drawChar(ctx, 'pip', { x: 520 + Math.sin(t * 1.3) * 120, y: GY, s: .9, expr: busy ? 'focus' : 'joy', look: [1, .3], mouth: talk('pip'), hl: busy ? [150 + sw, -60] : [-200, -330], hr: busy ? [200 + sw, -40] : [200, -330],
      held: busy ? (c, a, b) => emo(c, '🧹', b[0] + 20, b[1] + 30, 100, .4) : null });
    drawChar(ctx, 'bo', { x: 1500 - Math.sin(t * 1.1) * 120, y: GY, s: .9, expr: busy ? 'focus' : 'joy', look: [-1, .3], mouth: talk('bo'), hl: busy ? [-200 - sw, -140] : [-200, -380], hr: busy ? [-150 - sw, -110] : [200, -380] });
    drawChar(ctx, 'mochi', { x: 960 + Math.sin(t * 3) * 300, y: GY, s: .5, expr: 'joy', look: [Math.cos(t * 3) > 0 ? 1 : -1, .3], step: t * 6 });
    const bags = Math.floor(k * 5); for (let i = 0; i < bags; i++) bag(ctx, 1700 - i * 40 + (i % 2) * 20, GY + 10 - (i % 2) * 30);
    pill(ctx, 'CLEANING... 🧹', t, 100.0, 105.0, 420);
    pill(ctx, 'ALL CLEAN! ✨', t, 116.0, 119.8, 400);
    drawBubbles(ctx);
  }

  function planScene(ctx, t) {
    // the idea: take the bags and the cannon OUTSIDE for midnight, and invite Kip
    living(ctx, t);
    cannon(ctx, 1000, GY, 1);
    for (let i = 0; i < 5; i++) bag(ctx, 1700 - i * 40 + (i % 2) * 20, GY + 10 - (i % 2) * 30);
    drawChar(ctx, 'pip', { x: 620, y: GY, s: .9, expr: 'happy', look: [1, -.2], mouth: talk('pip'), hl: [-150, -150], hr: t >= 121.6 && t < 126 ? [230, -360] : [150, -150] });
    drawChar(ctx, 'bo', { x: 1400, y: GY, s: .9, expr: t >= 124.6 ? 'joy' : 'happy', look: [-1, -.2], mouth: talk('bo'), hl: t >= 124.6 ? [-200, -380] : [-150, -150], hr: t >= 124.6 ? [200, -380] : [150, -150] });
    if (t >= 130.6) drawChar(ctx, KID1, { x: lerp(-200, 300, prog(t, 130.6, 132)), y: GY, s: .8, expr: 'joy', look: [1, -.2], mouth: talk('kid1'), step: t < 132 ? t * 5 : 0, hl: [-200, -300], hr: [200, -300] });
    drawChar(ctx, 'mochi', { x: 1340, y: 180, s: .45, expr: 'happy', look: [-1, .2], noShadow: true });
    pill(ctx, 'OUTSIDE THIS TIME! 💡', t, 122.4, 128.4, 600);
    pill(ctx, 'KIP IS IN! 🙌', t, 132.4, 137.6, 400);
    drawBubbles(ctx);
  }

  function partyScene(ctx, t) {
    // midnight in the yard: 3, 2, 1, BOOM; confetti and fireworks; the whole family cheers
    yard(ctx, t);
    const boom = t >= 153;
    cannon(ctx, 960, GY, 1);
    for (let i = 0; i < 4; i++) firework(ctx, 300 + i * 420, 150 + (i % 2) * 120, 120 * pop(t, 153.4 + i * .5, .3), CONF[i], boom ? 1 - Math.max(0, (t - 160 - i)) * .3 : 0);
    drawChar(ctx, 'pip', { x: 600, y: GY, s: .9, expr: boom ? 'laugh' : 'joy', look: [1, -.3], mouth: talk('pip'), hl: [-200, -330], hr: [200, -330] });
    drawChar(ctx, 'bo', { x: 1320, y: GY, s: .9, expr: boom ? 'laugh' : 'joy', look: [-1, -.3], mouth: talk('bo'), hl: [-200, -380], hr: [200, -380] });
    drawChar(ctx, KID1, { x: 300, y: GY, s: .8, expr: boom ? 'laugh' : 'joy', look: [1, -.3], mouth: talk('kid1'), hl: [-200, -300], hr: [200, -300] });
    drawChar(ctx, 'mochi', { x: 820, y: GY, s: .5, expr: boom ? 'smug' : 'happy', look: [1, -.3] });
    if (t >= 150 && t < 153) txt(ctx, String(3 - Math.floor(t - 150)), 960, 420, 170 * (1 + .2 * (1 - ((t - 150) % 1))), { stroke: 16, col: '#ffd23f' });
    for (let j = 0; j < 4; j++) burstConfetti(ctx, t, 153 + j * 1.2, 1220, 520, 120, .8);
    if (boom && t < 153.6) txt(ctx, 'BOOM!', 960, 320, 200 * pop(t, 153, .2), { stroke: 18, col: '#ff3d5a' });
    if (t >= 155) txt(ctx, 'HAPPY NEW YEAR!', 960, 430, 110 * pop(t, 155, .3), { stroke: 14, col: '#ffd23f' });
    pill(ctx, 'MIDNIGHT! 🕛', t, 144.0, 149.6, 380);
    drawBubbles(ctx);
  }

  function endCard(ctx, t) {
    bgStripes(ctx, '#ff9f1c', '#f28c00', t);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', S.end + .2, 200, 130);
    caption(ctx, 'See you next year! 👋', S.end + 1.0, 360, 80);
    drawBubbles(ctx);
  }

  const SCENES = [[S.open, openScene], [S.build, buildScene], [S.test, testScene], [S.mess, messScene], [S.mom, momScene], [S.clean, cleanScene], [S.plan, planScene], [S.party, partyScene], [S.end, endCard]];
  window.EPISODE = { id: 'lf15', size: 'landscape', title: 'Pip and the Confetti Cannon', duration: DUR, thumbT: 49.5, lines, sfx, music,
    thumb: { t: 49.5, zoom: { z: 1.25, x: 1060, y: 520 }, text: 'BOOM!', textPos: 'tl' },
    draw(ctx, t) {
      let i = 0; while (i + 1 < SCENES.length && t >= SCENES[i + 1][0]) i++;
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake: (t >= 49 && t < 49.5) ? 18 : (t >= 153 && t < 153.5 ? 16 : 0) }, () => SCENES[i][1](ctx, t));
      for (const [tc] of SCENES.slice(1)) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
