// LF13 — Pip and the Runaway Sled (original 16:9 long-form episode, L1, series-style title, ~3:00)
// Cold open: Pip gets a shiny new sled and won't give big brother Bo a turn. He pushes off alone, and the sled won't stop:
// it flies down the hill, knocks a snowman's head onto Pip, spins across the frozen pond and shoots under Kip's legs.
// Bo takes a shortcut and builds a giant soft snow pile at the bottom; the sled stops in it with a PLOP. Pip says sorry,
// gives Bo his turn, and the brothers (and Mochi) ride down together, then Kip joins for a sled train.
// Value beat (BIBLE rule 7): share, and thank the people who help you.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 220) => ({ text, x, y, w, h: 160, tx, ty });
  const GY = 860, FY = 760, DUR = 180;
  const S = { open: 0, slope: 20, ice: 44, kip: 68, plan: 92, plop: 114, sorry: 132, ride: 150, train: 162, end: 174 };
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };

  const lines = [
    L('pip', 0.4, .7, 'joy'), L('bo', 2.6, .6, 'question', B('🛷🙏', 560, 330, 520, 480)), L('pip', 4.6, .7, 'angry'), L('pip', 7.0, .5, 'shock'), L('pip', 8.4, 1.0, 'scream'), L('bo', 9.6, .6, 'shock'), L('mochi', 13.0, .5, 'meow'), L('bo', 15.4, .7, 'scream'),
    L('pip', 22.0, .8, 'scream'), L('pip', 28.4, .5, 'shock'), L('pip', 30.6, .6, 'cry'), L('bo', 38.0, .6, 'scream'),
    L('pip', 47.0, .6, 'shock'), L('pip', 50.0, 1.2, 'scream'), L('mochi', 58.0, .5, 'meow'),
    L('kid1', 72.0, .6, 'happy'), L('kid1', 75.4, .5, 'shock'), L('pip', 76.0, .5, 'scream'), L('kid1', 80.0, .7, 'laugh'),
    L('bo', 94.0, .6, 'focus', B('💡', 1080, 300, 1000, 460, 180)), L('mochi', 102.0, .5, 'purr'), L('bo', 108.0, .6, 'happy'),
    L('pip', 116.0, 1.0, 'scream'), L('bo', 121.0, .5, 'laugh'), L('pip', 128.0, .6, 'shock'), L('bo', 129.0, .7, 'laugh'),
    L('pip', 134.0, .7, 'sad'), L('pip', 138.0, .8, 'happy', B('🛷➡️', 760, 330, 820, 480)), L('bo', 141.0, .8, 'joy'),
    L('pip', 152.0, .8, 'laugh'), L('bo', 153.0, .8, 'laugh'), L('mochi', 156.0, .6, 'purr'),
    L('kid1', 164.0, .7, 'joy'), L('pip', 166.0, .8, 'laugh'), L('bo', 168.0, .6, 'laugh'),
    L('pip', 175.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 175.6, .6, 'happy'), L('mochi', 176.2, .6, 'meow'),
  ];
  const sfx = [
    { t: 0.2, name: 'sparkle' }, { t: 1.0, name: 'ding' }, { t: 2.4, name: 'tiptoe' }, { t: 4.6, name: 'stamp' }, { t: 6.4, name: 'boing', p: .8 }, { t: 7.2, name: 'creak' }, { t: 8.0, name: 'zoom', p: .6 }, { t: 8.6, name: 'whoosh' },
    ...Array.from({ length: 6 }, (_, i) => ({ t: 10 + i * 1.6, name: 'zip', p: .7 + i * .05 })), { t: 13.0, name: 'boing', p: 1.4 },
    { t: 19.8, name: 'whoosh' }, ...Array.from({ length: 6 }, (_, i) => ({ t: 21 + i * 1.4, name: 'zip', p: .8 })), { t: 29.8, name: 'crash' }, { t: 30.0, name: 'thud', p: 1.2 }, { t: 30.4, name: 'boing' }, { t: 31.0, name: 'trombone', p: 1.2 },
    { t: 43.8, name: 'whoosh' }, { t: 48.0, name: 'zip', p: 1.5 }, ...Array.from({ length: 8 }, (_, i) => ({ t: 48.6 + i * .8, name: 'whoosh', p: 1.4 + i * .05 })), { t: 56.0, name: 'boing', p: .7 }, { t: 58.0, name: 'zip', p: 1.6 },
    { t: 67.8, name: 'whoosh' }, { t: 74.8, name: 'heartbeat' }, { t: 75.6, name: 'boing', p: 1.2 }, { t: 76.2, name: 'zoom', p: 1.2 }, { t: 77.4, name: 'thud' }, { t: 80.0, name: 'rimshot' },
    { t: 91.8, name: 'whoosh' }, { t: 94.0, name: 'magic' }, ...Array.from({ length: 12 }, (_, i) => ({ t: 99 + i * .9, name: i % 2 ? 'scratch' : 'thud', p: .8 + (i % 3) * .1 })), { t: 110.6, name: 'sparkle' },
    { t: 113.8, name: 'whoosh' }, { t: 115.0, name: 'zip', p: .7 }, { t: 117.6, name: 'boing', p: .6 }, { t: 118.0, name: 'zoom' }, { t: 119.6, name: 'thud', p: .7 }, { t: 119.8, name: 'bloop_down' }, { t: 126.6, name: 'pop' }, { t: 129.0, name: 'rimshot' },
    { t: 131.8, name: 'whoosh' }, { t: 138.0, name: 'ding' }, { t: 141.0, name: 'magic', p: .8 },
    { t: 149.8, name: 'whoosh' }, ...Array.from({ length: 5 }, (_, i) => ({ t: 151 + i * 2, name: 'zip', p: .9 })), { t: 156.0, name: 'sparkle' },
    { t: 161.8, name: 'whoosh' }, { t: 164.0, name: 'honk' }, { t: 168.0, name: 'rimshot' },
    { t: 173.8, name: 'whoosh' }, { t: 174.4, name: 'sparkle' }, { t: 178.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 128, seed: 1313, sections: [
    { t0: 0, t1: 8, gain: .8 }, { t0: 8, t1: S.plan, tempo: 1.25, gain: .95 }, { t0: S.plan, t1: S.plop, style: 'quirky', gain: .8 }, { t0: S.plop, t1: S.sorry, gain: .9 },
    { t0: S.sorry, t1: S.ride, style: 'sneaky', gain: .45 }, { t0: S.ride, t1: DUR, gain: .9 }] };

  // ---------- helpers ----------
  function world(ctx, t, off, o = {}) {
    ctx.fillStyle = '#bfe6ff'; ctx.fillRect(-W, -H, 3 * W, FY + H);
    // far hills (slow), trees (fast), ground
    ctx.beginPath(); ctx.moveTo(-200, FY); for (let x = -200; x <= W + 200; x += 40) ctx.lineTo(x, 520 - Math.sin((x + off * .25) / 260) * 70 - Math.sin((x + off * .25) / 90) * 15); ctx.lineTo(W + 200, FY); ctx.closePath(); ctx.fillStyle = '#e4f2ff'; ctx.fill();
    for (let i = 0; i < 7; i++) { const x = ((i * 400 - off) % 2800 + 2800) % 2800 - 400; pine(ctx, x, FY + 10, .9 + (i % 3) * .15); }
    ctx.fillStyle = '#f4f8ff'; ctx.fillRect(-W, FY, 3 * W, 2 * H); ctx.beginPath(); ctx.moveTo(-W, FY); ctx.lineTo(2 * W, FY); inkLine(ctx, 6, 'rgba(27,21,48,.2)');
    if (o.pond) { const px = o.pond; ell(ctx, px, GY + 40, 700, 90); inkFill(ctx, '#bfe9ff', 8); for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(px - 500 + i * 220, GY + 20); ctx.lineTo(px - 440 + i * 220, GY + 50); inkLine(ctx, 4, 'rgba(255,255,255,.9)'); } }
    snowfall(ctx, t, -300, -300, W + 600, H + 300, o.n || 30, 5);
  }
  function pine(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -16, -90, 32, 90, 6); inkFill(ctx, '#8a5a3b', 6); for (let i = 0; i < 3; i++) { const w = 120 - i * 30, ty = -70 - i * 80; ctx.beginPath(); ctx.moveTo(-w, ty); ctx.lineTo(0, ty - 130); ctx.lineTo(w, ty); ctx.closePath(); inkFill(ctx, '#2bd47d', 7); ctx.beginPath(); ctx.moveTo(-w * .5, ty - 65); ctx.lineTo(0, ty - 130); ctx.lineTo(w * .5, ty - 65); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); } ctx.restore(); }
  function sled(ctx, x, y, s = 1, rot = 0, col = '#ff3d5a', shine = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(150, 0); ctx.quadraticCurveTo(210, 0, 200, -50); inkLine(ctx, 10, '#8a8fa0');
    for (const x2 of [-110, 90]) { ctx.beginPath(); ctx.moveTo(x2, 0); ctx.lineTo(x2, -34); inkLine(ctx, 9, '#8a8fa0'); }
    rr(ctx, -170, -64, 330, 34, 12); inkFill(ctx, col, 7);
    if (shine) for (let i = 0; i < 3; i++) { const q = ((shine + i / 3) % 1); emo(ctx, '✨', -120 + i * 120, -110 - q * 40, 40, 0, 1 - q); }
    ctx.restore();
  }
  function rider(ctx, who, x, y, o = {}) { // a character sitting on a sled (feet hidden by the sled)
    drawChar(ctx, who, { x, y: y - 30, s: o.s || .8, expr: o.expr || 'joy', look: o.look || [1, 0], mouth: o.mouth !== undefined ? o.mouth : (typeof who === 'string' ? talk(who) : talk('kid1')), noShadow: true, tilt: o.tilt || 0, hl: o.hl || [-150, -330], hr: o.hr || [150, -330], sweat: o.sweat || 0 });
  }
  function sledRide(ctx, t, x, y, o = {}) { // Pip alone on the red sled, with speed lines
    const rot = o.rot || 0;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.translate(-x, -y);
    rider(ctx, 'pip', x - 10, y, { expr: o.expr || 'scream', look: [1, -.1], hl: [-170, -360 + Math.sin(t * 20) * 20], hr: [170, -360 + Math.cos(t * 20) * 20], tilt: -.08 });
    if (o.hat) snowHead(ctx, x - 10, y - 380, .62);
    sled(ctx, x, y, 1, 0, '#ff3d5a');
    ctx.restore();
    if (o.lines !== false) speedLines(ctx, x - 260, y - 120, -1, t);
  }
  function snowHead(ctx, x, y, s) { ell(ctx, x, y, 90 * s, 84 * s); inkFill(ctx, '#ffffff', 7); for (const ex of [-26, 26]) { ell(ctx, x + ex * s, y - 18 * s, 9 * s, 11 * s); ctx.fillStyle = INK; ctx.fill(); } ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x + 70 * s, y + 8 * s); ctx.lineTo(x - 4, y + 16 * s); ctx.closePath(); inkFill(ctx, '#ff9f1c', 5); rr(ctx, x - 60 * s, y - 112 * s, 120 * s, 22 * s, 6); inkFill(ctx, '#2b2842', 5); rr(ctx, x - 40 * s, y - 180 * s, 80 * s, 72 * s, 8); inkFill(ctx, '#2b2842', 5); }
  function snowman(ctx, x, y, head = true) { ell(ctx, x, y - 110, 120, 110); inkFill(ctx, '#fff', 8); ell(ctx, x, y - 280, 88, 80); inkFill(ctx, '#fff', 8); rr(ctx, x - 80, y - 360, 160, 26, 10); inkFill(ctx, '#ff3d5a', 6); if (head) snowHead(ctx, x, y - 430, 1); ctx.beginPath(); ctx.moveTo(x - 85, y - 280); ctx.lineTo(x - 170, y - 340); ctx.moveTo(x + 85, y - 280); ctx.lineTo(x + 170, y - 340); inkLine(ctx, 10, '#8a5a3b'); }
  function pile(ctx, x, h) { if (h <= 0) return; ctx.beginPath(); ctx.moveTo(x - 330, GY + 10); ctx.quadraticCurveTo(x - 260, GY - h * 1.1, x, GY - h); ctx.quadraticCurveTo(x + 260, GY - h * 1.1, x + 330, GY + 10); ctx.closePath(); inkFill(ctx, '#ffffff', 9); for (let i = 0; i < 4; i++) { ell(ctx, x - 160 + i * 110, GY - h * .55 + (i % 2) * 30, 40, 16); ctx.fillStyle = '#e4f2ff'; ctx.fill(); } }
  function pill(ctx, text, t, t0, t1, w) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(W / 2, 80); ctx.scale(p, p); ctx.rotate(-.03); rr(ctx, -w / 2, -54, w, 108, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 56, { stroke: 10 }); ctx.restore(); }
  function chasers(ctx, t, x) { // Bo running with Mochi riding on his head
    drawChar(ctx, 'bo', { x, y: GY, s: .75, expr: 'focus', look: [1, 0], mouth: talk('bo'), step: t * 7, hl: [-170, -230], hr: [170, -230], sweat: 1 });
    drawChar(ctx, 'mochi', { x, y: GY - 355, s: .4, expr: 'joy', look: [1, 0], noShadow: true });
  }

  // ---------- scenes ----------
  function openScene(ctx, t) {
    if (t < 8.6) {
      // the top of the hill: the hill drops away on the right
      ctx.fillStyle = '#bfe6ff'; ctx.fillRect(0, 0, W, H);
      ctx.beginPath(); ctx.moveTo(-50, GY); ctx.lineTo(1380, GY); ctx.quadraticCurveTo(1560, GY + 30, 1980, H + 50); ctx.lineTo(-50, H + 50); ctx.closePath(); inkFill(ctx, '#f4f8ff', 8);
      for (let i = 0; i < 3; i++) pine(ctx, 1500 + i * 180, 640 + i * 120, .6);
      snowfall(ctx, t, 0, 0, W, H, 25, 5);
      const go = t >= 6.4, k = prog(t, 6.6, 8.4);
      const sx = !go ? 760 : lerp(760, 1900, E.in(k)), sy = !go ? GY : GY + Math.max(0, sx - 1380) * .6, rot = !go ? 0 : Math.min(.5, Math.max(0, sx - 1380) / 600);
      if (!go) {
        const hug = t >= 4.4;
        sled(ctx, 760, GY, 1, 0, '#ff3d5a', t < 2.4 ? t : 0);
        drawChar(ctx, 'pip', { x: hug ? 820 : 680, y: GY, s: .9, expr: t < 2.4 ? 'joy' : hug ? 'angry' : 'happy', look: hug ? [1, 0] : [-1, -.1], mouth: talk('pip'), flip: false,
          hl: hug ? [-60, -120] : t < 2.4 ? [-200, -330] : [-150, -150], hr: hug ? [40, -120] : t < 2.4 ? [200, -330] : [150, -150] });
      } else {
        ctx.save(); ctx.translate(sx, sy); ctx.rotate(rot); ctx.translate(-sx, -sy);
        rider(ctx, 'pip', sx - 10, sy, { expr: t < 7.0 ? 'smug' : t < 8.2 ? 'shock' : 'scream', look: [1, .2] });
        sled(ctx, sx, sy, 1, 0, '#ff3d5a'); ctx.restore();
      }
      const bx = t < 2.4 ? lerp(-200, 260, prog(t, 1.4, 2.4)) : 260;
      drawChar(ctx, 'bo', { x: bx, y: GY, s: .9, expr: t >= 7.6 ? 'shock' : t >= 4.6 ? 'sad' : 'happy', look: [1, 0], mouth: talk('bo'), step: t < 2.4 ? t * 5 : 0,
        hl: t >= 7.6 ? [-200, -330] : [-150, -150], hr: t >= 2.4 && t < 4.6 ? [230, -200] : t >= 7.6 ? [200, -330] : [150, -150] });
      drawChar(ctx, 'mochi', { x: 130, y: GY, s: .55, expr: t >= 7.6 ? 'shock' : 'happy', look: [1, 0] });
      if (t >= 1.0 && t < 3.6) label(ctx, 'Pip and the Runaway Sled 🛷', 960, 160, '#ff3d5a', 1.0, 54);
      pill(ctx, 'MINE! 😤', t, 4.6, 6.4, 300);
    } else {
      // the chase begins: the world scrolls, Pip races right, Bo and Mochi run after him
      const off = (t - 8.6) * 1100;
      world(ctx, t, off);
      sledRide(ctx, t, 1200 + Math.sin(t * 3) * 40, GY, { rot: Math.sin(t * 9) * .04 });
      if (t >= 10.6) chasers(ctx, t, lerp(-200, 380, prog(t, 10.6, 12.6)));
      pill(ctx, 'STOP THAT SLED! 🛷', t, 15.6, 19.8, 540);
    }
    drawBubbles(ctx);
  }

  function slopeScene(ctx, t) {
    // the snowman: the sled hits it at 29.8 and its head lands on Pip like a hat
    const off = (t - S.slope) * 1100 + 12000;
    world(ctx, t, off);
    const smx = lerp(2300, 1250, prog(t, 24, 29.8));
    const hit = t >= 29.8;
    if (!hit) snowman(ctx, smx, GY + 10, true);
    else { snowman(ctx, lerp(1250, -400, prog(t, 29.8, 33)), GY + 10, false); }
    const hy = hit && t < 30.6 ? lerp(GY - 430, GY - 380, prog(t, 29.8, 30.6)) - Math.sin(prog(t, 29.8, 30.6) * Math.PI) * 260 : 0;
    sledRide(ctx, t, 1000, GY, { rot: hit && t < 30.4 ? -.15 : Math.sin(t * 9) * .04, expr: hit ? (t < 31 ? 'shock' : t < 32.6 ? 'cry' : 'nervous') : t >= 27.6 ? 'shock' : 'scream', hat: t >= 30.6 });
    if (hit && t < 30.6) snowHead(ctx, lerp(1250, 990, prog(t, 29.8, 30.6)), hy, .8);
    if (hit && t < 30.3) burst(ctx, 1150, 700, 200 * pop(t, 29.8, .2), '#bfe6ff', 12);
    if (t >= 36 && t < 44) chasers(ctx, t, lerp(-200, 300, prog(t, 36, 38)));
    pill(ctx, 'SORRY, SNOWMAN! ⛄', t, 31.0, 35.4, 540);
    drawBubbles(ctx);
  }

  function iceScene(ctx, t) {
    // the frozen pond: the sled spins round and round, two ducks spin too
    const off = (t - S.ice) * 900 + 30000;
    const pondX = lerp(2400, -900, prog(t, 45, 63));
    world(ctx, t, off, { pond: pondX });
    const spin = t >= 48 && t < 57, rot = spin ? (t - 48) * 7 : Math.sin(t * 9) * .04;
    for (let i = 0; i < 2; i++) { const dx = pondX - 200 + i * 360; if (dx > -200 && dx < 2100) emo(ctx, '🦆', dx, GY - 10, 90, spin ? -(t - 48) * 5 : 0); }
    // spin around the sled's middle
    const x = 1000, y = GY;
    ctx.save(); ctx.translate(x, y - 150); ctx.rotate(spin ? rot : 0); ctx.translate(-x, -(y - 150));
    sledRide(ctx, t, x, y, { rot: spin ? 0 : rot, expr: spin ? 'scream' : t >= 57 ? 'nervous' : 'shock', hat: true, lines: false });
    ctx.restore();
    if (!spin) speedLines(ctx, x - 260, y - 120, -1, t);
    if (t >= 57 && t < 62) for (let i = 0; i < 3; i++) emo(ctx, '⭐', 990 + Math.cos(t * 5 + i * 2) * 150, 380 + Math.sin(t * 5 + i * 2) * 30, 50);
    pill(ctx, 'ICE! 🌀', t, 50.0, 55.4, 280);
    drawBubbles(ctx);
  }

  function kipScene(ctx, t) {
    // Kip is in the way: he jumps, the sled shoots under him
    const off = (t - S.kip) * 1100 + 60000;
    world(ctx, t, off);
    const kx = lerp(2200, -300, prog(t, 70, 80)), jump = t >= 75.4 && t < 77.2 ? Math.sin(prog(t, 75.4, 77.2) * Math.PI) * 380 : 0;
    sledRide(ctx, t, 1000, GY, { expr: t >= 75 && t < 78 ? 'shock' : 'scream', hat: true });
    drawChar(ctx, KID1, { x: kx, y: GY - jump, s: .8, expr: t >= 77.4 ? 'laugh' : t >= 74.6 ? 'shock' : 'happy', look: [-1, 0], mouth: talk('kid1'), noShadow: jump > 0, hl: t >= 75.4 ? [-200, -300] : [-140, -100], hr: t >= 75.4 ? [200, -300] : [140, -100] });
    pill(ctx, 'JUMP, KIP! 😱', t, 74.4, 78.6, 420);
    pill(ctx, 'GO, PIP! 🎉', t, 79.4, 84.0, 360);
    drawBubbles(ctx);
  }

  function planScene(ctx, t) {
    // Bo runs down the shortcut and builds a giant soft snow pile at the bottom, Mochi digs too
    ctx.fillStyle = '#bfe6ff'; ctx.fillRect(0, 0, W, H);
    ctx.beginPath(); ctx.moveTo(-50, 420); ctx.quadraticCurveTo(700, 460, 1200, FY); ctx.lineTo(-50, FY); ctx.closePath(); inkFill(ctx, '#f4f8ff', 8);
    ctx.fillStyle = '#f4f8ff'; ctx.fillRect(0, FY, W, H - FY); ctx.beginPath(); ctx.moveTo(0, FY); ctx.lineTo(W, FY); inkLine(ctx, 6, 'rgba(27,21,48,.2)');
    pine(ctx, 1750, FY + 10, 1); pine(ctx, 1560, FY + 10, .8);
    snowfall(ctx, t, 0, 0, W, H, 25, 5);
    const h = lerp(0, 360, E.out(prog(t, 99, 110)));
    pile(ctx, 1300, h);
    const dig = t >= 99 && t < 110, bx = t < 97 ? lerp(-200, 900, prog(t, 95.4, 97.6)) : 900, by = t < 97.6 ? lerp(420, GY, prog(t, 95.4, 97.6)) : GY;
    drawChar(ctx, 'bo', { x: bx, y: by, s: .9, expr: t >= 108 ? 'joy' : dig ? 'focus' : 'happy', look: [1, -.1], mouth: talk('bo'), step: t < 97.6 ? t * 6 : 0, sweat: dig ? 1 : 0,
      hl: dig ? [120 + Math.sin(t * 14) * 40, -160] : t >= 108 ? [-200, -380] : [-150, -150], hr: dig ? [200 + Math.sin(t * 14) * 40, -120] : t >= 108 ? [200, -380] : [150, -150] });
    if (dig) for (let i = 0; i < 4; i++) { const q = ((t * 1.6 + i / 4) % 1); ell(ctx, lerp(1060, 1300, q), GY - 80 - Math.sin(q * Math.PI) * 240, 26, 18); ctx.fillStyle = '#fff'; ctx.fill(); }
    drawChar(ctx, 'mochi', { x: 1700, y: GY, s: .5, expr: t >= 102 ? 'joy' : 'happy', look: [-1, 0], hl: dig ? [-120, -40 + Math.sin(t * 20) * 30] : [-120, -60], hr: dig ? [120, -40 - Math.sin(t * 20) * 30] : [120, -60] });
    if (t >= 93.6 && t < 95.4) emo(ctx, '💡', 900, 380, 110 * pop(t, 93.6, .3));
    if (t < 95.4) drawChar(ctx, 'bo', { x: 600, y: 470, s: .8, expr: 'focus', look: [1, .3], mouth: talk('bo'), hl: [-150, -150], hr: [200, -330], noShadow: true });
    pill(ctx, "BO'S PLAN 💡", t, 96.0, 100.4, 380);
    pill(ctx, 'A SOFT LANDING ❄️', t, 104.0, 109.0, 520);
    drawBubbles(ctx);
  }

  function plopScene(ctx, t) {
    // the sled arrives, Pip flies into the pile with a PLOP, Bo pulls him out
    ctx.fillStyle = '#bfe6ff'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#f4f8ff'; ctx.fillRect(0, FY, W, H - FY); ctx.beginPath(); ctx.moveTo(0, FY); ctx.lineTo(W, FY); inkLine(ctx, 6, 'rgba(27,21,48,.2)');
    pine(ctx, 1750, FY + 10, 1); snowfall(ctx, t, 0, 0, W, H, 25, 5);
    const px = 1300; pile(ctx, px, 360);
    const sx = lerp(-300, 950, prog(t, 115, 117.8));
    if (t < 117.8) sledRide(ctx, t, sx, GY, { expr: 'scream', hat: true });
    else {
      sled(ctx, 950, GY, 1, 0, '#ff3d5a');
      if (t < 119.8) { const q = prog(t, 117.8, 119.8), x = lerp(950, px, q), y = lerp(GY - 200, GY - 330, q) - Math.sin(q * Math.PI) * 420; ctx.save(); ctx.translate(x, y); ctx.rotate(q * 5); ctx.translate(-x, -y); drawChar(ctx, 'pip', { x, y, s: .8, expr: 'scream', look: [1, 0], noShadow: true, hl: [-180, -300], hr: [180, -300] }); ctx.restore(); }
      else if (t < 126.6) { for (const s of [-1, 1]) { const wig = Math.sin(t * 12 + s) * 12; rr(ctx, px + s * 34 - 14 + wig, GY - 470, 28, 110, 12); inkFill(ctx, '#ffc93c', 6); ell(ctx, px + s * 34 + wig, GY - 470, 30, 22); inkFill(ctx, '#ff5d73', 6); } snowHead(ctx, px + 170, GY - 330, .5); }
      else drawChar(ctx, 'pip', { x: lerp(px, 1060, prog(t, 126.6, 127.4)), y: GY - Math.sin(prog(t, 126.6, 127.4) * Math.PI) * 120, s: .85, expr: t >= 128.6 ? 'laugh' : 'shock', look: [-1, 0], mouth: talk('pip'), hl: [-150, -150], hr: [150, -150] });
      if (t >= 126.6 && t < 128.4) for (let i = 0; i < 6; i++) { ell(ctx, 1060 + (hash(i) - .5) * 300, GY - 520 - hash(i + 3) * 120 - (t - 126.6) * 80, 22, 16); ctx.fillStyle = '#fff'; ctx.fill(); }
    }
    if (t >= 119.8 && t < 120.4) burst(ctx, px, GY - 360, 220 * pop(t, 119.8, .2), '#bfe6ff', 12);
    drawChar(ctx, 'bo', { x: 1680, y: GY, s: .9, expr: t >= 120.8 && t < 126 ? 'laugh' : t >= 128.6 ? 'laugh' : 'nervous', look: [-1, -.2], mouth: talk('bo'),
      hl: t >= 125.6 && t < 126.8 ? [-300, -380] : [-200, -330], hr: [200, -330] });
    drawChar(ctx, 'mochi', { x: 1860, y: GY, s: .5, expr: 'joy', look: [-1, 0] });
    pill(ctx, 'PLOP! ❄️', t, 120.0, 124.6, 300);
    drawBubbles(ctx);
  }

  function sorryScene(ctx, t) {
    // Pip says sorry and hands Bo the rope of the sled
    ctx.fillStyle = '#bfe6ff'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#f4f8ff'; ctx.fillRect(0, FY, W, H - FY); ctx.beginPath(); ctx.moveTo(0, FY); ctx.lineTo(W, FY); inkLine(ctx, 6, 'rgba(27,21,48,.2)');
    pine(ctx, 200, FY + 10, 1); pine(ctx, 1750, FY + 10, 1); pile(ctx, 1500, 300); snowfall(ctx, t, 0, 0, W, H, 20, 5);
    sled(ctx, 960, GY, 1, 0, '#ff3d5a');
    const give = t >= 137.6;
    drawChar(ctx, 'pip', { x: 700, y: GY, s: .9, expr: give ? 'happy' : 'sad', look: [1, .1], mouth: talk('pip'), hl: [-150, -150], hr: give ? [260, -120] : [150, -150] });
    drawChar(ctx, 'bo', { x: 1240, y: GY, s: .9, expr: t >= 140.6 ? 'joy' : 'happy', look: [-1, .1], mouth: talk('bo'), hl: t >= 139 ? [-240, -140] : [-150, -150], hr: t >= 141 ? [200, -380] : [150, -150] });
    if (give) { ctx.beginPath(); ctx.moveTo(960 + 200, GY - 50); ctx.quadraticCurveTo(1000, GY - 40, 960, GY - 120); inkLine(ctx, 6, '#ffd23f'); }
    drawChar(ctx, 'mochi', { x: 1480, y: GY - 300, s: .5, expr: 'happy', look: [-1, .3], noShadow: true });
    if (t >= 141) for (let i = 0; i < 3; i++) { const q = ((t * .8 + i / 3) % 1); emo(ctx, '💛', 960 + (i - 1) * 70, 520 - q * 150, 46, 0, 1 - q); }
    pill(ctx, 'SORRY, BO 🙏', t, 134.6, 138.4, 400);
    pill(ctx, 'YOUR TURN! 🛷', t, 139.0, 145.0, 420);
    drawBubbles(ctx);
  }

  function rideScene(ctx, t) {
    // the brothers and Mochi ride down together, slowly and happily
    const off = (t - S.ride) * 500 + 90000;
    world(ctx, t, off, { n: 40 });
    const x = 960, y = GY;
    rider(ctx, 'bo', x - 190, y, { s: .75, expr: 'laugh', look: [1, -.2], hl: [-170, -360], hr: [170, -360] });
    rider(ctx, 'pip', x + 90, y + 4, { s: .7, expr: t >= 152 ? 'laugh' : 'joy', look: [1, -.2], hl: [-170, -320], hr: [170, -320] });
    drawChar(ctx, 'mochi', { x: x + 290, y: y - 50, s: .42, expr: 'joy', look: [1, 0], noShadow: true });
    sled(ctx, x, y, 1.45, 0, '#ff3d5a');
    pill(ctx, 'TOGETHER! 🛷', t, 152.0, 157.0, 420);
    drawBubbles(ctx);
  }

  function trainScene(ctx, t) {
    // Kip joins: two sleds tied together, a sled train
    const off = (t - S.train) * 600 + 99000;
    world(ctx, t, off, { n: 40 });
    const x = 1200, y = GY;
    rider(ctx, 'bo', x - 180, y, { s: .7, expr: 'laugh', look: [1, -.2], hl: [-170, -340], hr: [170, -340] });
    rider(ctx, 'pip', x + 85, y + 4, { s: .66, expr: 'laugh', look: [1, -.2], hl: [-170, -300], hr: [170, -300] });
    drawChar(ctx, 'mochi', { x: x + 270, y: y - 50, s: .4, expr: 'joy', look: [1, 0], noShadow: true });
    sled(ctx, x, y, 1.4, 0, '#ff3d5a');
    ctx.beginPath(); ctx.moveTo(x - 240, y - 30); ctx.lineTo(x - 420, y - 30); inkLine(ctx, 6, '#ffd23f');
    rider(ctx, KID1, x - 560, y, { s: .66, expr: 'joy', look: [1, -.2], hl: [-170, -300], hr: [170, -300] });
    sled(ctx, x - 560, y, 1, 0, '#3a86ff');
    pill(ctx, 'SLED TRAIN 🚂', t, 164.0, 170.4, 420);
    drawBubbles(ctx);
  }

  function endCard(ctx, t) {
    bgStripes(ctx, '#ff3d5a', '#ee2f4c', t); snowfall(ctx, t, 0, 0, W, H, 30, 3);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', S.end + .2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', S.end + 1.0, 360, 80);
    drawBubbles(ctx);
  }

  const SCENES = [[S.open, openScene], [S.slope, slopeScene], [S.ice, iceScene], [S.kip, kipScene], [S.plan, planScene], [S.plop, plopScene], [S.sorry, sorryScene], [S.ride, rideScene], [S.train, trainScene], [S.end, endCard]];
  window.EPISODE = { id: 'lf13', size: 'landscape', title: 'Pip and the Runaway Sled', duration: DUR, thumbT: 29.6, lines, sfx, music,
    thumb: { t: 29.6, zoom: { z: 1.3, x: 1080, y: 600 }, text: 'Too fast!', textPos: 'tl' },
    draw(ctx, t) {
      let i = 0; while (i + 1 < SCENES.length && t >= SCENES[i + 1][0]) i++;
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake: (t >= 29.8 && t < 30.2) ? 14 : (t >= 119.8 && t < 120.3 ? 16 : 0) }, () => SCENES[i][1](ctx, t));
      for (const [tc] of SCENES.slice(1)) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
