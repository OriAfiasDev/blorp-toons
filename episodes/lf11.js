// LF11 — Pip and the Giant Snowman (original 16:9 long-form episode, L1, series-style title, ~3:00)
// Cold open: Pip pushes a huge snowball and it rolls right over him. Next door, Kip (the green kid) has the tallest
// snowman on the street, so Pip and big brother Bo set out to build a bigger one. The base gets huge, the middle needs a
// plank ramp, and when Pip carries the head up the ladder it slips, rolls down the hill growing bigger and bigger, and
// knocks over Kip's snowman. Pip says sorry, and the three of them build one giant snowman together. Mochi is its hat.
// Value beat (BIBLE rule 7): say sorry, fix it together.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 220) => ({ text, x, y, w, h: 160, tx, ty });
  const GY = 900, FY = 760, DUR = 180;
  const S = { open: 0, base: 20, mid: 45, head: 72, roll: 96, oops: 118, fix: 132, done: 158, end: 174 };
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const BX = 820; // our snowman

  const lines = [
    L('pip', 0.4, .6, 'focus'), L('pip', 3.6, .5, 'shock'), L('kid1', 7.6, .7, 'laugh'), L('pip', 10.4, .8, 'angry', B('⛄⬆️', 560, 360, 560, 520)), L('bo', 14.6, .7, 'laugh'), L('bo', 17.0, .6, 'happy', B('💪⛄', 1300, 330, 1240, 480)),
    L('pip', 23.0, .6, 'focus'), L('bo', 26.0, .6, 'focus'), L('mochi', 31.0, .6, 'purr'), L('pip', 36.0, .7, 'laugh'), L('pip', 42.4, .8, 'joy'),
    L('bo', 50.0, .7, 'focus'), L('bo', 53.0, .5, 'shock'), L('pip', 56.4, .8, 'happy', B('💡', 560, 360, 560, 520, 180)), L('pip', 63.0, .5, 'focus'), L('bo', 66.4, .8, 'laugh'),
    L('pip', 76.0, .6, 'focus'), L('pip', 82.0, .5, 'nervous'), L('mochi', 86.0, .5, 'meow'), L('pip', 90.4, .6, 'shock'), L('pip', 92.2, .8, 'scream'),
    L('pip', 98.0, .6, 'shock'), L('bo', 101.0, .6, 'shock'), L('pip', 106.0, .6, 'focus'), L('kid1', 110.6, .5, 'shock'), L('kid1', 113.6, 1.0, 'cry'),
    L('pip', 120.0, .7, 'sad'), L('bo', 122.0, .5, 'sad'), L('pip', 124.4, .9, 'sad', B('🙏', 760, 360, 760, 520, 180)), L('kid1', 127.6, .8, 'happy'),
    L('pip', 134.0, .6, 'joy'), L('kid1', 140.0, .6, 'laugh'), L('bo', 146.0, .6, 'focus'), L('pip', 152.0, .6, 'focus'),
    L('pip', 160.0, .8, 'joy'), L('kid1', 161.0, .8, 'laugh'), L('bo', 162.0, .6, 'laugh'), L('mochi', 166.0, .6, 'purr'), L('pip', 168.0, .9, 'laugh'),
    L('pip', 175.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 175.6, .6, 'happy'), L('mochi', 176.2, .6, 'meow'),
  ];
  const sfx = [
    { t: 0.2, name: 'scratch', p: .6 }, { t: 1.4, name: 'scratch', p: .6 }, { t: 3.4, name: 'boing', p: .6 }, { t: 3.8, name: 'thud' }, { t: 4.6, name: 'bloop_down' }, { t: 7.4, name: 'sparkle' }, { t: 10.2, name: 'stamp' }, { t: 14.4, name: 'tiptoe' }, { t: 17.0, name: 'ding' },
    { t: 19.8, name: 'whoosh' }, ...Array.from({ length: 10 }, (_, i) => ({ t: 21 + i * 2, name: 'scratch', p: .6 + i * .02 })), { t: 30.4, name: 'boing', p: 1.4 }, { t: 42.2, name: 'ding' }, { t: 42.4, name: 'sparkle' },
    { t: 44.8, name: 'whoosh' }, { t: 49.6, name: 'heartbeat', p: .7 }, { t: 53.0, name: 'thud' }, { t: 53.2, name: 'bloop_down' }, { t: 56.4, name: 'magic' }, { t: 58.0, name: 'thud', p: 1.3 }, ...[60.4, 61.6, 62.8, 64.0].map(t => ({ t, name: 'creak', p: 1 + (t - 60) * .1 })), { t: 66.0, name: 'pop' }, { t: 66.2, name: 'sparkle' },
    { t: 71.8, name: 'whoosh' }, ...[74.0, 75.0, 76.0, 77.0, 78.0].map(t => ({ t, name: 'creak', p: 1.3 })), { t: 82.0, name: 'heartbeat' }, { t: 85.6, name: 'tiptoe' }, { t: 88.0, name: 'boing', p: 1.4 }, { t: 90.4, name: 'whoosh', p: .7 }, { t: 92.0, name: 'zoom', p: .6 },
    { t: 95.8, name: 'whoosh' }, ...Array.from({ length: 12 }, (_, i) => ({ t: 96.4 + i * 1.2, name: 'thud', p: .5 + i * .03 })), { t: 110.6, name: 'heartbeat', p: .8 }, { t: 112.0, name: 'crash' }, { t: 112.1, name: 'slam' }, { t: 113.6, name: 'trombone' },
    { t: 117.8, name: 'whoosh' }, { t: 120.0, name: 'bloop_down' }, { t: 124.4, name: 'tiptoe' }, { t: 127.6, name: 'ding' }, { t: 128.0, name: 'magic', p: .8 },
    { t: 131.8, name: 'whoosh' }, ...Array.from({ length: 10 }, (_, i) => ({ t: 134 + i * 2.2, name: i % 2 ? 'thud' : 'scratch', p: .8 })), { t: 156.0, name: 'sparkle' },
    { t: 157.8, name: 'whoosh' }, { t: 160.0, name: 'ding' }, { t: 164.0, name: 'boing', p: 1.3 }, { t: 165.0, name: 'magic' }, { t: 168.0, name: 'rimshot' },
    { t: 173.8, name: 'whoosh' }, { t: 174.4, name: 'sparkle' }, { t: 178.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 118, seed: 1111, sections: [
    { t0: 0, t1: S.mid, gain: .9 }, { t0: S.mid, t1: S.head, style: 'quirky', gain: .8 }, { t0: S.head, t1: S.roll, style: 'sneaky', gain: .55 }, { t0: S.roll, t1: 112, tempo: 1.4, gain: 1 },
    { t0: 112, t1: S.fix, style: 'sneaky', gain: .45 }, { t0: S.fix, t1: DUR, gain: .9 }] };

  // ---------- helpers ----------
  function yard(ctx, t, n = 25) {
    ctx.fillStyle = '#bfe6ff'; ctx.fillRect(-W, -H, 3 * W, FY + H);
    // the hill on the left, fences, the neighbour's house on the right
    ctx.beginPath(); ctx.moveTo(0, 380); ctx.quadraticCurveTo(360, 420, 640, FY); ctx.lineTo(0, FY); ctx.closePath(); inkFill(ctx, '#f4f8ff', 8);
    rr(ctx, 1500, 380, 420, 380, 0); inkFill(ctx, '#bde0fe', 9); ctx.beginPath(); ctx.moveTo(1470, 390); ctx.lineTo(1710, 220); ctx.lineTo(1950, 390); ctx.closePath(); inkFill(ctx, '#e85d75', 9);
    for (let x = 1240; x < 1480; x += 40) { rr(ctx, x, 640, 20, 120, 4); inkFill(ctx, '#c97f45', 4); }
    ctx.fillStyle = '#f4f8ff'; ctx.fillRect(-W, FY, 3 * W, 2 * H); ctx.beginPath(); ctx.moveTo(-W, FY); ctx.lineTo(2 * W, FY); inkLine(ctx, 6, 'rgba(27,21,48,.2)');
    snowfall(ctx, t, -400, -400, W + 800, H + 400, n, 6);
  }
  function ball(ctx, x, y, r) { ell(ctx, x, y, r, r * .96); inkFill(ctx, '#ffffff', 9); ell(ctx, x - r * .35, y - r * .35, r * .25, r * .18); ctx.fillStyle = 'rgba(214,236,255,.9)'; ctx.fill(); }
  function face(ctx, x, y, r, o = {}) {
    for (const s of [-1, 1]) { ell(ctx, x + s * r * .3, y - r * .15, r * .09, r * .11); ctx.fillStyle = INK; ctx.fill(); }
    if (o.nose !== false) { ctx.beginPath(); ctx.moveTo(x - 4, y + r * .02); ctx.lineTo(x + r * .55, y + r * .1); ctx.lineTo(x - 4, y + r * .18); ctx.closePath(); inkFill(ctx, '#ff9f1c', 5); }
    for (let i = -2; i <= 2; i++) { ell(ctx, x + i * r * .14, y + r * .42 - Math.abs(i) * r * .05, r * .04, r * .04); ctx.fillStyle = INK; ctx.fill(); }
  }
  function kidSnowman(ctx, x, broken) {
    if (broken) { for (let i = 0; i < 9; i++) ball(ctx, x + (hash(i) - .5) * 360, GY - 10 - hash(i + 2) * 30, 30 + hash(i + 4) * 40); return; }
    ball(ctx, x, GY - 115, 120); ball(ctx, x, GY - 310, 90); ball(ctx, x, GY - 450, 62); face(ctx, x, GY - 450, 62);
    rr(ctx, x - 48, GY - 560, 96, 60, 6); inkFill(ctx, '#2b2842', 6); rr(ctx, x - 66, GY - 512, 132, 16, 5); inkFill(ctx, '#2b2842', 5);
  }
  function plank(ctx, x0, y0, x1, y1) { ctx.save(); ctx.translate(x0, y0); ctx.rotate(Math.atan2(y1 - y0, x1 - x0)); rr(ctx, 0, -14, Math.hypot(x1 - x0, y1 - y0), 28, 6); inkFill(ctx, '#c97f45', 6); ctx.restore(); }
  function ladder(ctx, x, top) { for (const s of [-1, 1]) { rr(ctx, x + s * 50 - 8, top, 16, GY - top, 4); inkFill(ctx, '#c97f45', 5); } for (let y = top + 40; y < GY; y += 70) { rr(ctx, x - 50, y, 100, 12, 4); inkFill(ctx, '#c97f45', 4); } }
  let ZC = 1;
  function pill(ctx, text, t, t0, t1, w) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3) / ZC; ctx.save(); ctx.translate(W / 2, H * .92 + (80 - H * .92) / ZC); ctx.scale(p, p); ctx.rotate(-.03); rr(ctx, -w / 2, -54, w, 108, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 56, { stroke: 10 }); ctx.restore(); }
  function zoomOut(ctx, z, fn) { ZC = z; ctx.save(); ctx.translate(W / 2, H * .92); ctx.scale(z, z); ctx.translate(-W / 2, -H * .92); fn(); ctx.restore(); ZC = 1; }
  const R1 = t => t < S.base ? 130 : lerp(130, 230, E.out(prog(t, 21, 41)));

  // ---------- scenes ----------
  function openScene(ctx, t) {
    yard(ctx, t);
    kidSnowman(ctx, 1640, false);
    // Pip pushes the snowball up a little slope; it rolls back over him at 3.6
    const back = t >= 3.4 && t < 4.6, flat = t >= 3.8 && t < 6.2;
    const bx = t < 3.4 ? lerp(300, 560, t / 3.4) : t < 4.6 ? lerp(560, 260, prog(t, 3.4, 4.6)) : 260;
    ball(ctx, bx, GY - 120, 120);
    if (!flat) drawChar(ctx, 'pip', { x: t < 3.4 ? bx - 190 : 640, y: GY, s: .9, expr: t >= 6.2 && t < 10 ? 'meh' : t >= 10 ? 'angry' : 'focus', look: t >= 7 ? [1, 0] : [-1, 0], mouth: talk('pip'), step: t < 3.4 ? t * 3 : 0, tilt: t < 3.4 ? .2 : 0,
      hl: t < 3.4 ? [140, -70] : [-150, -150], hr: t < 3.4 ? [180, -50] : t >= 10.2 && t < 12.4 ? [220, -340] : [150, -150] });
    else { ctx.save(); ctx.translate(420, GY); ctx.scale(1.4, .35); drawChar(ctx, 'pip', { x: 0, y: 0, s: .9, expr: 'shock', look: [0, 0], noShadow: true }); ctx.restore(); for (let i = 0; i < 3; i++) emo(ctx, '⭐', 420 + Math.cos(t * 5 + i * 2) * 120, 780 + Math.sin(t * 5 + i * 2) * 20, 46); }
    if (t >= 7.2) drawChar(ctx, KID1, { x: 1350, y: GY, s: .8, expr: 'smug', look: [-1, -.2], mouth: talk('kid1'), hl: [-140, -100], hr: [180, -300] });
    if (t >= 14.2) drawChar(ctx, 'bo', { x: keys(t, [[14.2, -200], [15.4, 920, E.out]]), y: GY, s: .9, expr: t < 16.6 ? 'laugh' : 'happy', look: [-1, 0], mouth: talk('bo'), step: t < 15.4 ? t * 5 : 0, hl: [-150, -150], hr: t >= 16.8 ? [200, -330] : [150, -150] });
    if (t >= 1.0 && t < 3.4) label(ctx, 'Pip and the Giant Snowman ⛄', 960, 80, '#3a86ff', 1.0, 54);
    pill(ctx, 'THE TALLEST? 😤', t, 8.0, 12.4, 460);
    pill(ctx, "LET'S BEAT IT! ⛄", t, 17.2, 19.8, 500);
    drawBubbles(ctx);
  }

  function baseScene(ctx, t) {
    yard(ctx, t);
    kidSnowman(ctx, 1640, false);
    const r = R1(t), x = t < 41 ? lerp(780, BX + 120, E.inOut(prog(t, 21, 41))) : BX;
    ctx.save(); ctx.globalAlpha = .6; rr(ctx, 120, GY - 20, x - 120, 40, 20); ctx.fillStyle = '#d6ecff'; ctx.fill(); ctx.restore();
    ball(ctx, x, GY - r + 10, r);
    const pushing = t < 41;
    drawChar(ctx, 'pip', { x: pushing ? x - r - 120 : BX - 380, y: GY, s: .9, expr: t >= 42 ? 'joy' : t >= 36 ? 'laugh' : 'focus', look: [1, -.1], mouth: talk('pip'), step: pushing ? t * 3 : 0, tilt: pushing ? .2 : 0, hl: pushing ? [140, -70] : [-200, -330], hr: pushing ? [180, -50] : [200, -330] });
    drawChar(ctx, 'bo', { x: pushing ? x - r - 500 : BX + 380, y: GY, s: .9, expr: t >= 42 ? 'joy' : 'focus', look: [1, -.1], mouth: talk('bo'), step: pushing ? t * 3 + 1 : 0, tilt: pushing ? .2 : 0, hl: pushing ? [140, -90] : [-200, -380], hr: pushing ? [180, -70] : [200, -380] });
    // Mochi rides on top like a log roller
    if (t >= 29 && t < 41) drawChar(ctx, 'mochi', { x, y: GY - 2 * r + 20, s: .5, expr: t >= 31 ? 'joy' : 'shock', look: [1, 0], step: t * 8, noShadow: true });
    pill(ctx, 'BIGGER! ⛄', t, 23.0, 27.0, 360);
    pill(ctx, "MOCHI'S RIDE 😹", t, 31.0, 35.6, 460);
    drawBubbles(ctx);
  }

  function midScene(ctx, t) {
    yard(ctx, t);
    kidSnowman(ctx, 1640, false);
    const r1 = 230; ball(ctx, BX, GY - r1 + 10, r1);
    const r2 = 150, topY = GY - 2 * r1 + 20 - r2 + 20;
    let mx = 1130, my = GY - r2 + 10;
    const ramp = t >= 57.4;
    if (ramp) plank(ctx, 1260, GY, BX + 120, GY - 2 * r1 + 40);
    if (t >= 49 && t < 53) my = GY - r2 + 10 - Math.max(0, Math.sin(prog(t, 49, 53) * Math.PI)) * 60;
    if (t >= 60 && t < 66) { const k = prog(t, 60, 66); mx = lerp(1260, BX + 40, k); my = lerp(GY - r2 - 10, topY + 10, k); }
    if (t >= 66) { mx = BX; my = topY + 10; }
    if (t < 60 && ramp) { mx = 1260; my = GY - r2 - 10; }
    ball(ctx, mx, my, r2);
    const lifting = t >= 49 && t < 53, rolling = t >= 60 && t < 66;
    drawChar(ctx, 'bo', { x: rolling ? mx + r2 + 70 : 1130 + r2 + 40, y: rolling ? lerp(GY, GY - 2 * r1 + 40, prog(t, 60, 66) * .6) : GY, s: .9, expr: t >= 66 ? 'laugh' : t >= 53 && t < 56 ? 'shock' : lifting ? 'focus' : 'happy', look: [-1, 0], mouth: talk('bo'), sweat: lifting || rolling ? 1 : 0,
      hl: lifting ? [-230, -250] : rolling ? [-200, -150] : [-150, -150], hr: lifting ? [-150, -230] : [150, -150], tilt: rolling ? -.2 : 0 });
    drawChar(ctx, 'pip', { x: 380, y: GY, s: .9, expr: t >= 66 ? 'joy' : t >= 56 ? 'happy' : 'nervous', look: [1, -.3], mouth: talk('pip'), hl: t >= 56.4 && t < 58 ? [-200, -330] : [-150, -150], hr: t >= 56.4 && t < 58 ? [200, -330] : [150, -150],
      held: t >= 56.4 && t < 57.4 ? (c, a, b) => { c.save(); c.translate(b[0], b[1] - 40); c.rotate(-.3); rr(c, -100, -14, 200, 28, 6); inkFill(c, '#c97f45', 6); c.restore(); } : null });
    if (t >= 56.4 && t < 57.6) emo(ctx, '💡', 380, 420, 110 * pop(t, 56.4, .3));
    pill(ctx, 'TOO HEAVY! 😫', t, 50.0, 55.0, 460);
    pill(ctx, 'A RAMP! 🛝', t, 58.0, 63.0, 380);
    drawBubbles(ctx);
  }

  function snowmanBody(ctx) { ball(ctx, BX, GY - 220, 230); ball(ctx, BX, GY - 2 * 230 + 20 - 150 + 30, 150); }
  function headScene(ctx, t) {
    yard(ctx, t);
    kidSnowman(ctx, 1640, false);
    snowmanBody(ctx);
    const top = GY - 2 * 230 + 20 - 2 * 150 + 30; // top of the middle ball
    ladder(ctx, BX - 300, top - 40);
    // Pip climbs with the head above him (wobbling), Mochi climbs behind, the head slips at 90.4
    const climb = prog(t, 74, 79), py = lerp(GY, top + 140, climb), wob = t >= 80 && t < 90.4 ? Math.sin(t * 6) * .15 : 0;
    drawChar(ctx, 'pip', { x: BX - 300, y: py, s: .75, expr: t >= 92 ? 'scream' : t >= 90.4 ? 'shock' : t >= 82 ? 'nervous' : 'focus', look: [1, -.6], mouth: talk('pip'), sweat: t >= 82 ? 1 : 0, tilt: wob, hl: [-140, -420], hr: [140, -420], noShadow: true });
    if (t < 90.4) ball(ctx, BX - 300 + Math.sin(t * 6) * (t >= 80 ? 30 : 0), py - 420 * .75 - 90, 100);
    else { const k = prog(t, 90.4, 92.4); ball(ctx, lerp(BX - 300, BX - 520, k), lerp(py - 400, 560, k) - Math.sin(k * Math.PI) * 80, 100); }
    if (t >= 84) drawChar(ctx, 'mochi', { x: BX - 300, y: lerp(GY, py + 160, prog(t, 84, 87)), s: .45, expr: t >= 88 ? 'evil' : 'happy', look: [0, -1], noShadow: true, hr: t >= 88 && t < 89 ? [80, -260] : [110, -60] });
    drawChar(ctx, 'bo', { x: BX + 340, y: GY, s: .9, expr: t >= 90.4 ? 'shock' : 'nervous', look: [-1, -.6], mouth: talk('bo'), hl: [-200, -330], hr: [200, -330] });
    pill(ctx, 'WOBBLY... 😬', t, 80.0, 86.0, 380);
    pill(ctx, 'UH-OH! 😱', t, 90.6, 95.6, 360);
    drawBubbles(ctx);
  }

  function rollScene(ctx, t) {
    // the head rolls downhill, growing, chased by the brothers, and flattens Kip's snowman
    yard(ctx, t);
    const k = prog(t, 96, 112), r = lerp(100, 210, k), x = lerp(200, 1640, E.in(k)), y = GY - r + 10;
    kidSnowman(ctx, 1640, t >= 112);
    if (t < 112) { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 4); ctx.translate(-x, -y); ball(ctx, x, y, r); ctx.restore(); }
    else { const q = prog(t, 112, 113.2); for (let i = 0; i < 14; i++) ball(ctx, 1640 + (hash(i + 9) - .5) * 700 * q, GY - 40 - Math.sin(q * Math.PI) * hash(i) * 400, 30 + hash(i + 4) * 50); }
    if (t >= 112 && t < 112.6) burst(ctx, 1640, 700, 240 * pop(t, 112, .2), '#bfe6ff', 12);
    const chase = t < 112;
    if (chase) speedLines(ctx, Math.max(60, x - 860) - 200, GY - 120, -1, t);
    drawChar(ctx, 'pip', { x: chase ? Math.max(120, x - 560) : 1000, y: GY, s: .85, expr: t >= 110.4 ? 'shock' : 'focus', look: [1, 0], mouth: talk('pip'), step: chase ? t * 6 : 0, hl: chase ? [-160, -200] : [-200, -330], hr: chase ? [160, -200] : [200, -330] });
    drawChar(ctx, 'bo', { x: chase ? Math.max(60, x - 860) : 740, y: GY, s: .85, expr: t >= 110.4 ? 'shock' : 'focus', look: [1, 0], mouth: talk('bo'), step: chase ? t * 6 + 1 : 0, hl: chase ? [-160, -200] : [-200, -330], hr: chase ? [160, -200] : [200, -330] });
    drawChar(ctx, KID1, { x: 1260, y: GY, s: .8, expr: t >= 113.4 ? 'cry' : t >= 110.4 ? 'shock' : 'happy', look: t >= 110 ? [1, -.2] : [-1, 0], mouth: talk('kid1'), hl: t >= 110.4 && t < 113.4 ? [-180, -300] : [-140, -100], hr: t >= 110.4 && t < 113.4 ? [180, -300] : [140, -100] });
    pill(ctx, 'STOP! 🏃', t, 98.0, 104.0, 300);
    pill(ctx, 'OH NO... 😢', t, 113.6, 117.6, 360);
    drawBubbles(ctx);
  }

  function oopsScene(ctx, t) {
    yard(ctx, t, 15);
    kidSnowman(ctx, 1640, true);
    snowmanBody(ctx);
    const walk = prog(t, 122.6, 124.2);
    drawChar(ctx, KID1, { x: 1420, y: GY, s: .8, expr: t >= 127.6 ? 'happy' : 'sad', look: [-1, .1], mouth: talk('kid1'), hl: t >= 128.4 ? [-200, -140] : [-140, -100], hr: [140, -100] });
    drawChar(ctx, 'pip', { x: lerp(1000, 1130, walk), y: GY, s: .85, expr: t >= 128 ? 'happy' : 'sad', look: [1, .2], mouth: talk('pip'), step: walk > 0 && walk < 1 ? t * 4 : 0, hl: [-150, -150], hr: t >= 124.4 ? [200, -140] : [150, -150] });
    drawChar(ctx, 'bo', { x: 320, y: GY, s: .85, expr: t >= 128.4 ? 'happy' : 'sad', look: [-.2, .3], mouth: talk('bo'), hl: [-150, -150], hr: [150, -150] });
    if (t >= 128.4) for (let i = 0; i < 3; i++) { const q = ((t * .8 + i / 3) % 1); emo(ctx, '💛', 1280 + (i - 1) * 70, 520 - q * 140, 44, 0, 1 - q); }
    pill(ctx, 'SORRY, KIP 🙏', t, 124.6, 128.4, 440);
    pill(ctx, 'TOGETHER? 🤝', t, 128.6, 131.8, 440);
    drawBubbles(ctx);
  }

  function fixScene(ctx, t) {
    yard(ctx, t);
    // time-lapse: a giant snowman grows between the three kids, with Kip's carrot, Bo's hat, Pip's scarf
    const k = prog(t, 134, 156), r1 = 230 + 40 * k, r2 = 150 * Math.min(1, k * 2.2), r3 = 110 * Math.max(0, Math.min(1, (k - .45) * 2.4));
    const cx = 960;
    ball(ctx, cx, GY - r1 + 10, r1);
    if (r2 > 4) ball(ctx, cx, GY - 2 * r1 + 20 - r2 + 20, r2);
    if (r3 > 4) { const hy = GY - 2 * r1 + 20 - 2 * r2 + 40 - r3 + 20; ball(ctx, cx, hy, r3); if (k > .75) face(ctx, cx, hy, r3, { nose: k > .82 }); if (k > .9) { rr(ctx, cx - 60, hy - r3 - 70, 120, 80, 8); inkFill(ctx, '#2b2842', 6); rr(ctx, cx - 85, hy - r3 - 6, 170, 18, 6); inkFill(ctx, '#2b2842', 5); } if (k > .86) { rr(ctx, cx - r2 * .7, GY - 2 * r1 + 20 - 30, r2 * 1.4, 34, 10); inkFill(ctx, '#ff3d5a', 6); } }
    const busy = t < 156, bob = Math.sin(t * 8) * 20;
    drawChar(ctx, 'pip', { x: cx - r1 - 150, y: GY, s: .85, expr: busy ? 'focus' : 'joy', look: [1, -.4], mouth: talk('pip'), hl: [-150, -150], hr: busy ? [200, -200 + bob] : [150, -150] });
    drawChar(ctx, KID1, { x: cx + r1 + 140, y: GY, s: .8, expr: busy ? 'laugh' : 'joy', look: [-1, -.4], mouth: talk('kid1'), hl: busy ? [-200, -200 - bob] : [-150, -150], hr: [150, -150] });
    drawChar(ctx, 'bo', { x: cx + r1 + 380, y: GY, s: .9, expr: busy ? 'focus' : 'joy', look: [-1, -.6], mouth: talk('bo'), hl: [-200, -380], hr: [150, -150] });
    drawChar(ctx, 'mochi', { x: cx - r1 - 380, y: GY, s: .55, expr: 'happy', look: [1, -.5] });
    pill(ctx, 'TEAM SNOWMAN ⛄', t, 135.0, 141.0, 500);
    drawBubbles(ctx);
  }

  function doneScene(ctx, t) {
    yard(ctx, t, 45);
    const cx = 960, r1 = 270, r2 = 150, r3 = 110, hy = GY - 2 * r1 + 20 - 2 * r2 + 40 - r3 + 20;
    ball(ctx, cx, GY - r1 + 10, r1); ball(ctx, cx, GY - 2 * r1 + 20 - r2 + 20, r2); ball(ctx, cx, hy, r3); face(ctx, cx, hy, r3);
    rr(ctx, cx - r2 * .7, GY - 2 * r1 + 20 - 30, r2 * 1.4, 34, 10); inkFill(ctx, '#ff3d5a', 6);
    // Mochi jumps on top as the hat
    const j = prog(t, 163.4, 164.6);
    if (t < 163.4) { rr(ctx, cx - 60, hy - r3 - 70, 120, 80, 8); inkFill(ctx, '#2b2842', 6); rr(ctx, cx - 85, hy - r3 - 6, 170, 18, 6); inkFill(ctx, '#2b2842', 5); }
    drawChar(ctx, 'mochi', { x: lerp(cx - 420, cx, j), y: lerp(GY, hy - r3 + 20, j) - Math.sin(j * Math.PI) * 300, s: .5, expr: t >= 165 ? 'smug' : 'joy', look: [0, -.2], noShadow: true });
    if (t >= 164.4) { rr(ctx, cx - 60, GY - 40, 120, 40, 8); inkFill(ctx, '#2b2842', 6); }
    drawChar(ctx, 'pip', { x: cx - 520, y: GY, s: .85, expr: t >= 167.6 ? 'laugh' : 'joy', look: [1, -.5], mouth: talk('pip'), hl: [-200, -330], hr: [200, -330] });
    drawChar(ctx, KID1, { x: cx + 470, y: GY, s: .8, expr: 'laugh', look: [-1, -.5], mouth: talk('kid1'), hl: [-200, -300], hr: [200, -300] });
    drawChar(ctx, 'bo', { x: cx + 720, y: GY, s: .9, expr: 'laugh', look: [-1, -.5], mouth: talk('bo'), hl: [-200, -380], hr: [200, -380] });
    pill(ctx, 'THE TALLEST! 🏆', t, 159.0, 163.0, 460);
    pill(ctx, 'NEW HAT 😼', t, 165.0, 173.6, 360);
    drawBubbles(ctx);
  }

  function endCard(ctx, t) {
    bgStripes(ctx, '#3a86ff', '#2f76ee', t); snowfall(ctx, t, 0, 0, W, H, 30, 3);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', S.end + .2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', S.end + 1.0, 360, 80);
    drawBubbles(ctx);
  }

  const Z = (f, z) => (ctx, t) => zoomOut(ctx, z, () => f(ctx, t));
  const SCENES = [[S.open, openScene], [S.base, baseScene], [S.mid, Z(midScene, .85)], [S.head, Z(headScene, .7)], [S.roll, rollScene], [S.oops, Z(oopsScene, .85)], [S.fix, Z(fixScene, .7)], [S.done, Z(doneScene, .7)], [S.end, endCard]];
  window.EPISODE = { id: 'lf11', size: 'landscape', title: 'Pip and the Giant Snowman', duration: DUR, thumbT: 111.2, lines, sfx, music,
    thumb: { t: 111.2, zoom: { z: 1.3, x: 1180, y: 620 }, text: 'Too big!', textPos: 'tl' },
    draw(ctx, t) {
      let i = 0; while (i + 1 < SCENES.length && t >= SCENES[i + 1][0]) i++;
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake: (t >= 3.8 && t < 4.1) ? 10 : (t >= 112 && t < 112.6 ? 18 : 0) }, () => SCENES[i][1](ctx, t));
      for (const [tc] of SCENES.slice(1)) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
