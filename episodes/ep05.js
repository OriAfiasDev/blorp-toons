// EP05 — Never tell a cat NO (F4 micro POV gag, Mochi chaos, built to loop)
// Pip says NO, Mochi keeps pushing the phone. Pip dives and saves it ... Mochi lands on his head and taps it
// out of his hand anyway. A VHS rewind takes it back to frame 1, so the Short loops.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const PB = { x: 490, y: 1380, w: 230, h: 170, tx: 360, ty: 1600 };
  const lines = [
    L('pip', 0.15, .45, 'angry', Object.assign({}, PB, { text: '❌', w: 200, h: 155 })),
    L('pip', 2.45, .6, 'scream', Object.assign({}, PB, { text: '❌❌', w: 250, h: 175, shout: true, size: 80 })),
    L('pip', 4.65, .8, 'whisper', Object.assign({}, PB, { text: '🙏', w: 210, h: 165 })),
    L('mochi', 6.05, .55, 'evil'),
    L('pip', 6.7, .7, 'scream'),
    L('pip', 8.0, .6, 'laugh', { text: '😎', x: 360, y: 1300, w: 200, h: 160, tx: 520, ty: 1460 }),
    L('pip', 9.0, .3, 'gasp'),
    L('mochi', 9.85, .5, 'meow'),
    L('mochi', 10.35, .5, 'purr'),
  ];
  const RW = 10.9, DUR = 12.0;
  const sfx = [
    { t: 0.12, name: 'stamp', g: .6 }, { t: 1.75, name: 'tick', p: .8 }, { t: 1.85, name: 'creak', p: 1.4, g: .6 },
    { t: 2.42, name: 'zoom' }, { t: 3.5, name: 'creak', p: .9, g: .8 }, { t: 3.95, name: 'creak', p: .8, g: .8 },
    { t: 3.6, name: 'heartbeat' }, { t: 4.15, name: 'heartbeat' }, { t: 4.4, name: 'tick', p: 1.2 }, { t: 4.55, name: 'tick', p: 1.1 },
    { t: 5.0, name: 'heartbeat' }, { t: 5.7, name: 'drumroll', dur: .9, g: .8 }, { t: 6.0, name: 'sparkle', g: .5 },
    { t: 6.6, name: 'scratch' }, { t: 6.62, name: 'whoosh', p: 1.3 }, { t: 6.75, name: 'zip' }, { t: 6.95, name: 'whoosh', p: .6 },
    { t: 7.5, name: 'pop', p: 1.2 }, { t: 7.52, name: 'ding' }, { t: 7.85, name: 'thud' }, { t: 8.05, name: 'sparkle' },
    { t: 8.35, name: 'whoosh', p: 1.4 }, { t: 8.9, name: 'boing' }, { t: 9.3, name: 'pop', p: .8 }, { t: 9.35, name: 'whoosh', p: .5 },
    { t: 9.75, name: 'thud', p: 1.3 }, { t: 9.8, name: 'bloop_down' }, { t: 9.95, name: 'crickets', dur: .9, g: .8 }, { t: 10.45, name: 'rimshot' },
    { t: 10.9, name: 'rewind', dur: 1.1 },
  ];
  const music = { style: 'sneaky', bpm: 100, seed: 3, sections: [{ t0: 0, t1: 6.6, cut: true, gain: .85 }, { t0: 7.85, t1: 9.3, cut: true, gain: .7 }] };

  // ---- poses (pure functions of t, so the rewind can replay them) ----
  function pipPose(t) {
    const o = { x: 260, y: 1840, s: 1.45, tilt: 0, squash: 0, expr: 'angry', look: [.6, -.9], hl: [-150, -120], hr: [150, -400], finger: true, sweat: 0, vein: false };
    if (t >= 2.4 && t < 3.3) { o.vein = true; o.squash = t < 2.6 ? -Math.sin(prog(t, 2.4, 2.6) * Math.PI) * .12 : 0; }
    if (t >= 3.3) { o.expr = 'nervous'; o.sweat = 1; o.look = [.9, -.9]; o.finger = false; o.hl = [-170, -200]; o.hr = [170, -200]; }
    if (t >= 4.6) { o.expr = 'sad'; o.look = [.6, -.9]; o.hl = [-30, -70]; o.hr = [30, -70]; o.sweat = .6; }
    if (t >= 5.6) { o.expr = 'nervous'; o.sweat = 1; o.hl = [-170, -180]; o.hr = [170, -180]; }
    if (t >= 6.7) {
      const p = prog(t, 6.7, 7.8); o.expr = 'focus'; o.sweat = 0; o.look = [1, -.6];
      o.x = lerp(260, 600, E.out(p)); o.y = lerp(1840, 1860, p) - Math.sin(p * Math.PI) * 380; o.tilt = Math.sin(p * Math.PI) * .35;
      o.hl = [-20, -390]; o.hr = [40, -400];
    }
    if (t >= 7.5) { const k = E.out(prog(t, 7.5, 7.85)); o.hr = [lerp(40, 170, k), lerp(-400, -330, k)]; o.hl = [lerp(-20, -150, k), lerp(-390, -120, k)]; }
    if (t >= 7.85) { o.expr = 'smug'; o.look = [.8, -.5]; o.squash = t < 8.1 ? Math.sin(prog(t, 7.85, 8.1) * Math.PI) * .2 : 0; }
    if (t >= 8.9) { o.expr = 'shock'; o.look = [0, -1]; o.squash = t < 9.1 ? Math.sin(prog(t, 8.9, 9.1) * Math.PI) * .15 : 0; }
    if (t >= 9.35) { o.look = [.8, .9]; }
    if (t >= 9.6) { const k = prog(t, 9.6, 9.9); o.hr = [lerp(170, 150, k), lerp(-330, -90, k)]; }
    if (t >= 9.8) { o.expr = 'meh'; o.look = [0, 0]; }
    o.holding = t >= 7.5 && t < 9.3;
    return o;
  }
  const toWorld = (o, h) => { const c = Math.cos(o.tilt), s = Math.sin(o.tilt); return [o.x + o.s * (c * h[0] - s * h[1]), o.y + o.s * (s * h[0] + c * h[1])]; };
  const PH = (o) => [o.hr[0], o.hr[1] - 70]; // held phone centre, pip-local
  const CATCH = toWorld(pipPose(7.5), PH(pipPose(7.5)));
  const DROP = toWorld(pipPose(9.29), PH(pipPose(9.29)));

  function phoneState(t) {
    if (t < 6.6) { const x = keys(t, [[0, 650], [1.7, 650], [1.95, 675, E.out], [3.5, 675], [4.3, 735]]); return { x, y: 1062, rot: x > 720 ? Math.sin(t * 9) * .07 + .05 : 0 }; }
    if (t < 7.5) { const p = prog(t, 6.6, 7.5); return { x: lerp(735, CATCH[0], p), y: lerp(1062, CATCH[1], p) - Math.sin(p * Math.PI) * 150, rot: p * Math.PI * 3 }; }
    if (t < 9.3) return null;
    const p = prog(t, 9.3, 9.75); return { x: lerp(DROP[0], DROP[0] + 50, p), y: lerp(DROP[1], 1880, E.in(p)), rot: lerp(-.2, Math.PI * 2.5, p) };
  }
  const headY = (sq) => 1860 - (340 * (1 - sq) + 8) * 1.45 - 25;
  function mochiState(t) {
    const o = { x: 420, y: 1150, s: 1.15, expr: 'meh', look: [-.7, .7], tilt: 0 };
    if (t < 6.6) { const ph = phoneState(t); o.hr = [(ph.x - 50 - o.x) / o.s, -77]; o.hl = [-70, -40]; }
    if (t >= 1.4 && t < 2.4) o.tilt = Math.sin(prog(t, 1.4, 2.4) * Math.PI) * .08;
    if (t >= 3.3) o.expr = 'evil';
    if (t >= 4.6) o.expr = 'smug';
    if (t >= 5.6) { o.expr = 'meh'; o.lid = keys(t, [[5.7, .45], [5.95, 1], [6.1, 1], [6.3, .38]]); }
    if (t >= 6.15) { o.expr = 'evil'; const k = E.out(prog(t, 6.15, 6.45)); o.hr = [lerp(o.hr ? o.hr[0] : 90, 110, k), lerp(-77, -270, k)]; }
    if (t >= 6.6) { const k = prog(t, 6.6, 6.7); o.hr = [lerp(110, 240, k), lerp(-270, -70, k)]; o.hl = [-70, -40]; o.lid = undefined; }
    if (t >= 6.95) { o.hr = undefined; o.hl = undefined; o.expr = 'smug'; o.look = [.9, .9]; }
    if (t >= 8.3) {
      const p = prog(t, 8.3, 8.9); const sq = pipPose(t).squash;
      o.x = lerp(420, 600, p); o.y = lerp(1150, headY(sq), p) - Math.sin(p * Math.PI) * 260; o.s = lerp(1.15, .85, p); o.expr = 'joy';
      o.squash = t > 8.9 && t < 9.1 ? Math.sin(prog(t, 8.9, 9.1) * Math.PI) * .18 : 0;
    }
    if (t >= 8.9) { o.expr = 'smug'; o.look = [1, .4]; }
    if (t >= 9.12 && t < 9.6) {
      const tx = (DROP[0] - 600) / .85, ty = (DROP[1] - headY(0)) / .85;
      const k = keys(t, [[9.12, 0], [9.3, 1, E.out], [9.6, 0]]); o.hr = [lerp(70, tx, k), lerp(-40, ty, k)]; o.hl = [-70, -40];
    }
    if (t >= 9.8) { o.expr = t < 10.6 ? 'laugh' : 'smug'; o.look = [0, 0]; }
    return o;
  }

  function bowl(ctx) {
    emo(ctx, '🍊', 112, 1078, 70); emo(ctx, '🍎', 188, 1074, 70); emo(ctx, '🍌', 150, 1040, 70, -.3);
    ctx.beginPath(); ctx.moveTo(40, 1095); ctx.quadraticCurveTo(150, 1205, 260, 1095); ctx.closePath(); inkFill(ctx, '#4cc9f0', 9);
  }
  const screen = (cc) => { cc.fillStyle = '#3a1c71'; cc.fillRect(-40, -70, 80, 140); emo(cc, '👾', 0, -8, 46); cc.fillStyle = '#4cd964'; cc.fillRect(-26, 40, 52, 10); };
  function drawPhone(ctx, ps) { if (ps) phone(ctx, ps.x, ps.y, 1.1, ps.rot, '#3a1c71', 0, screen); }

  function world(ctx, t) {
    bgKitchen(ctx, { counterY: 1150, counterEnd: 760, window: 560, cabinets: [[-20, 330], [790, 1100]] });
    bowl(ctx);
    const ps = phoneState(t), ms = mochiState(t), po = pipPose(t);
    if (t < 6.6) drawPhone(ctx, ps);
    const mochi = () => drawChar(ctx, 'mochi', ms);
    if (t < 8.3) mochi();
    if (t >= 6.7 && t < 7.8) speedLines(ctx, 1250, 1800, -1, t, 'rgba(255,255,255,.6)');
    const wag = po.finger ? Math.sin(t * 16) * (t < .8 || (t > 2.4 && t < 3.2) ? .3 : .05) : 0;
    drawChar(ctx, 'pip', { x: po.x, y: po.y, s: po.s, tilt: po.tilt, squash: po.squash, expr: po.expr, look: po.look, hl: po.hl, hr: po.hr, sweat: po.sweat, vein: po.vein,
      held: po.holding ? (c, hl, hr) => phone(c, hr[0], hr[1] - 70, 1.1 / 1.45, -.15, '#3a1c71', 0, screen) : null,
      heldFront: po.finger ? (c, hl, hr) => { c.save(); c.translate(hr[0], hr[1]); c.rotate(wag); rr(c, -12, -72, 24, 58, 12); inkFill(c, '#ffc93c', 8); c.restore(); } : null });
    dust(ctx, 600, 1860, t, 7.85);
    if (t >= 6.6 && t < 7.5) drawPhone(ctx, ps);
    if (t >= 8.3) mochi();
    if (t >= 9.3) drawPhone(ctx, ps);
    if (t >= 6.6 && t < 7.3) mark(ctx, '!', 470, 1250, 140, 6.62, '#ffe14d', .2);
    if (t >= 9.0 && t < 9.6) mark(ctx, '!', 860, 1500, 110, 9.02, '#ffe14d', .2);
    if (t >= 10.2) emo(ctx, '😇', 600, 935 + bob(t, 1, 8), 110 * pop(t, 10.2, .3));
    drawBubbles(ctx);
  }
  function shot(t) {
    if (t < 1.4) return { z: 1.2, x: 470, y: 1150 };
    if (t < 2.4) return { z: keys(t, [[1.4, 1.85], [2.4, 1.95]]), x: 500, y: 930 };
    if (t < 3.3) return { z: keys(t, [[2.4, 1.6], [2.5, 1.75, E.out]]), x: 360, y: 1371, shake: t < 2.8 ? 12 : 0 };
    if (t < 4.6) return { z: keys(t, [[3.3, 1.2], [4.6, 1.32]]), x: 520, y: 1100 };
    if (t < 5.6) return { z: 1.6, x: 367, y: 1320 };
    if (t < 6.6) return { z: keys(t, [[5.6, 1.9], [6.6, 2.15]]), x: 440, y: 900 };
    if (t < 8.3) return { z: 1.2, x: 470, y: 1150, shake: t > 7.85 && t < 8.05 ? 14 : 0 };
    if (t < 9.8) return { z: keys(t, [[8.3, 1.2], [9.0, 1.2], [9.2, 1.32, E.out]]), x: 600, y: 1300, shake: t > 8.9 && t < 9.05 ? 10 : 0 };
    return { z: keys(t, [[9.8, 1.45], [10.9, 1.55]]), x: 610, y: 1250 };
  }
  function frame(ctx, t) {
    cam(ctx, shot(t), () => world(ctx, t));
    caption(ctx, 'Never tell a cat *NO* 😾', 0.0, 270, 96, 3.0);
  }
  function rewindFx(ctx, t, k) {
    const a = Math.min(1, k / .08, (1 - k) / .12); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a * .35; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#5a6bff'; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.globalAlpha = a * .45; ctx.fillStyle = '#ffffff'; for (let i = 0; i < 6; i++) { const y = (t * 1400 + i * 331) % H; ctx.fillRect(0, y, W, 10 + (i % 3) * 6); } ctx.restore();
    ctx.save(); ctx.globalAlpha = a; ctx.translate(890, 520); for (const dx of [-55, 15]) { ctx.beginPath(); ctx.moveTo(dx + 50, -48); ctx.lineTo(dx - 22, 0); ctx.lineTo(dx + 50, 48); ctx.closePath(); inkFill(ctx, '#ffffff', 9); } ctx.restore();
  }

  window.EPISODE = { id: 'ep05', title: 'Never tell a cat NO 😾', duration: DUR, lines, sfx, music,
    draw(ctx, t) {
      if (t < RW) { frame(ctx, t); return; }
      const k = prog(t, RW, DUR), tr = RW * (1 - E.inOut(k));
      const T0 = T; T = tr; frame(ctx, tr); T = T0; // replay the scene backwards (bubbles and mouths included)
      rewindFx(ctx, t, k);
    } };
})();
