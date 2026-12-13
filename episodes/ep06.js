// EP06 — Phone at 1% (F1 relatable skit, Pip + Mochi)
// Pip's phone hits 1% mid-game. He sprints to the wall socket, plugs in, walks back happy... but the battery
// never moves. Following the cable reveals Mochi unplugged him to charge HER phone. His phone dies. Mochi: 😇
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const DUR = 13.0, SOCK = [90, 1290], FLOOR = 1480;
  // pip x over time (flipped = facing left while running to the socket)
  const px = (t) => keys(t, [[0, 640], [2.4, 640], [3.25, 400, E.out], [3.7, 400], [4.5, 640, E.inOut]]);
  const flipped = (t) => t >= 2.4 && t < 3.7;
  const B = (x, y, w, h, tx, ty, text, o = {}) => Object.assign({ x, y, w, h, tx, ty, text }, o);
  const lines = [
    L('pip', 2.05, .4, 'gasp'),
    L('pip', 3.3, .45, 'happy'),
    L('pip', 4.7, .8, 'happy', B(860, 1010, 240, 170, 760, 1250, '😌🎮')),
    L('pip', 6.9, .6, 'question', B(860, 1010, 200, 170, 760, 1250, '❓')),
    L('mochi', 9.0, .7, 'purr'),
    L('pip', 9.75, .4, 'shock'),
    L('pip', 10.75, 1.0, 'scream', B(860, 990, 300, 200, 740, 1250, '❌🐱', { shout: true, size: 80 })),
    L('mochi', 11.9, .7, 'evil'),
  ];
  const sfx = [
    { t: 0.1, name: 'clicks', dur: 1.8, g: .5 }, { t: 0.3, name: 'bloop_down', g: .7 }, { t: 1.3, name: 'bloop_down', g: .7 },
    { t: 2.0, name: 'zoom' }, { t: 2.4, name: 'whoosh', p: 1.3 },
    ...[2.5, 2.7, 2.9, 3.1].map(t => ({ t, name: 'tiptoe', p: 1.4 })),
    { t: 3.28, name: 'pop', p: 1.2 }, { t: 3.32, name: 'ding' }, { t: 3.45, name: 'sparkle', g: .6 },
    { t: 4.8, name: 'clicks', dur: 1.8, g: .45 }, { t: 6.6, name: 'tick' }, { t: 6.9, name: 'crickets', dur: 1.0, g: .7 },
    { t: 7.8, name: 'whoosh', p: .7 }, { t: 8.6, name: 'scratch' }, { t: 8.62, name: 'zoom' }, { t: 9.3, name: 'magic', g: .6 },
    { t: 9.7, name: 'whoosh', p: 1.4 }, { t: 10.2, name: 'bloop_down' }, { t: 10.35, name: 'trombone', g: .8 },
    { t: 11.6, name: 'whoosh', p: .6 }, { t: 12.0, name: 'boing' }, { t: 12.45, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 112, seed: 11, sections: [{ t0: 0, t1: 2.0, cut: true, gain: .8 }, { t0: 3.4, t1: 8.6, cut: true, gain: .8 }, { t0: 11.6, t1: 13.0, gain: .65 }] };

  const plugged = (t) => t >= 3.28 && t < 5.0;          // Mochi swaps the plug off-screen at 5.0
  const dead = (t) => t >= 10.2;
  const batt = (t) => dead(t) ? 0 : .01;

  function battery(ctx, x, y, t) {
    const charging = plugged(t), frac = batt(t);
    const blink = !charging && !dead(t) && Math.sin(t * 12) > 0;
    const sc = 1 + (t > 2.0 && t < 2.4 ? Math.sin(prog(t, 2.0, 2.4) * Math.PI) * .25 : 0) + (t > 10.2 && t < 10.5 ? Math.sin(prog(t, 10.2, 10.5) * Math.PI) * .2 : 0);
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    rr(ctx, -150, -62, 300, 124, 24); inkFill(ctx, '#2b2842', 10);
    rr(ctx, 152, -26, 26, 52, 8); inkFill(ctx, '#2b2842', 8);
    const fw = Math.max(18, 276 * frac);
    if (!dead(t)) { rr(ctx, -138, -50, fw, 100, 14); ctx.fillStyle = charging ? '#4cd964' : (blink ? '#ff3d5a' : '#a3283b'); ctx.fill(); }
    txt(ctx, dead(t) ? '0%' : '1%', 0, 4, 78, { col: dead(t) ? '#888' : '#fff' });
    if (charging) emo(ctx, '⚡', 108, 0, 70 * pop(t, 3.3, .3));
    ctx.restore();
  }
  const gameScreen = (cc) => { cc.fillStyle = '#3a1c71'; cc.fillRect(-40, -70, 80, 140); emo(cc, '👾', 0, -10, 44); cc.fillStyle = '#ff3d5a'; cc.fillRect(-26, 40, 10, 10); };
  const deadScreen = (cc) => { cc.fillStyle = '#05040a'; cc.fillRect(-40, -70, 80, 140); };
  const fishScreen = (cc) => { cc.fillStyle = '#4cd964'; cc.fillRect(-40, -70, 80, 140); emo(cc, '🐟', 0, -6, 46); };

  function pipPose(t) {
    const o = { x: px(t), y: 1820, s: 1.35, expr: 'focus', look: [.7, -.5], hr: [185, -250], hl: [-190, -60], sweat: 0, flip: flipped(t), squash: 0, step: 0 };
    if (t >= 2.0) { o.expr = 'shock'; o.look = [0, -1]; o.squash = t < 2.25 ? -Math.sin(prog(t, 2.0, 2.25) * Math.PI) * .15 : 0; o.sweat = 1; }
    if (t >= 2.4 && t < 3.25) { o.expr = 'focus'; o.look = [1, 0]; o.step = t * 3; o.hl = [-180, -200]; o.sweat = 1; }
    if (t >= 3.25) { o.expr = 'joy'; o.look = [1, -.3]; o.sweat = 0; o.step = 0; }
    if (t >= 3.7 && t < 4.5) { o.expr = 'happy'; o.step = t * 2.2; o.look = [.5, -.5]; }
    if (t >= 4.5) { o.expr = 'happy'; o.look = [.7, -.5]; }
    if (t >= 6.5) { o.expr = 'meh'; o.look = [0, -1]; }
    if (t >= 7.6) { o.expr = 'nervous'; o.look = [-1, .4]; }
    if (t >= 9.6) { o.expr = 'shock'; o.look = [-1, .2]; o.squash = t < 9.85 ? -Math.sin(prog(t, 9.6, 9.85) * Math.PI) * .15 : 0; }
    if (t >= 10.2) { o.expr = 'cry'; o.look = [.6, -.6]; }
    if (t >= 10.75 && t < 11.75) { o.expr = 'angry'; o.look = [-1, 0]; o.hl = [-230, -230]; }
    if (t >= 11.75) { o.expr = 'cry'; o.look = [0, 0]; }
    return o;
  }
  // phone centre (world) for a pose: hand-local (hr) projected, mirrored when flipped
  const phoneAt = (o) => { const lx = o.hr[0] + 15, ly = o.hr[1] - 60; return [o.x + (o.flip ? -1 : 1) * lx * o.s, o.y + ly * o.s]; };
  const plugEndFloor = [270, 1610];

  function cable(ctx, a, b, sag) {
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + sag, b[0], b[1]);
    inkLine(ctx, 20, '#1b1530'); inkLine(ctx, 10, '#f4efe2');
  }
  function socket(ctx) { rr(ctx, SOCK[0] - 55, SOCK[1] - 75, 110, 150, 18); inkFill(ctx, '#f4efe2', 9); for (const dy of [-28, 28]) { ell(ctx, SOCK[0] - 16, SOCK[1] + dy, 7, 12); ctx.fillStyle = INK; ctx.fill(); ell(ctx, SOCK[0] + 16, SOCK[1] + dy, 7, 12); ctx.fill(); } }
  function plug(ctx, x, y, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rr(ctx, -26, -34, 52, 68, 10); inkFill(ctx, '#f4efe2', 8); ctx.fillStyle = '#cfc8b5'; ctx.fillRect(-14, -50, 8, 18); ctx.fillRect(6, -50, 8, 18); ctx.restore(); }

  function world(ctx, t) {
    bgRoom(ctx, { window: 760, poster: 380, floorY: FLOOR });
    socket(ctx);
    const po = pipPose(t), ph = phoneAt(po);
    const mochiOn = t >= 5.0;
    const mochiPhone = [200, 1342];
    if (mochiOn) {
      cable(ctx, [SOCK[0], SOCK[1] + 40], [mochiPhone[0], mochiPhone[1] + 60], 40);
      drawChar(ctx, 'mochi', { x: 200, y: 1560, s: .95, expr: t >= 11.9 ? 'laugh' : 'smug', look: t >= 9.6 ? [1, 0] : [-.3, -.6],
        hl: [-55, -170], hr: [55, -170], held: (c) => phone(c, 0, -230, .8, 0, '#4cd964', 0, fishScreen) });
      if (t >= 8.6) emo(ctx, '😇', 200, 1080 + bob(t, 1, 8), 100 * pop(t, 11.9, .3));
    }
    // pip's cable: none before plug-in, socket->phone while plugged, floor plug->phone after the swap
    const tail = [ph[0], ph[1] + 70];
    if (plugged(t)) { cable(ctx, [SOCK[0], SOCK[1] + 40], tail, 260); plug(ctx, SOCK[0], SOCK[1] + 40, 0); }
    else if (t >= 5.0) { cable(ctx, plugEndFloor, tail, 120); plug(ctx, plugEndFloor[0], plugEndFloor[1], 1.4); }
    if (t >= 2.45 && t < 3.25) speedLines(ctx, 1350, 1800, -1, t, 'rgba(255,255,255,.6)');
    const scr = dead(t) ? deadScreen : gameScreen;
    drawChar(ctx, 'pip', Object.assign({}, po, { held: (c, hl, hr) => phone(c, hr[0] + 15, hr[1] - 60, .9, .08, '#3a1c71', dead(t) ? 0 : .5, scr) }));
    if (t >= 3.28 && t < 3.6) burst(ctx, SOCK[0] + 20, SOCK[1] + 40, 110 * pop(t, 3.28, .2), '#ffe14d', 10);
    battery(ctx, po.x, 1160, t);
    if (t > 2.0 && t < 2.6) mark(ctx, '!', po.x + 230, 1120, 130, 2.02, '#ffe14d', .2);
    if (t > 8.6 && t < 9.4) mark(ctx, '!', 380, 1150, 120, 8.62, '#ffe14d', -.2);
    if (t > 10.2 && t < 10.9) txt(ctx, 'BYE', ph[0], ph[1] - 160, 80 * pop(t, 10.2, .25), { col: '#ff3d5a', rot: -.1 });
    drawBubbles(ctx);
  }
  function shot(t) {
    if (t < 2.0) return { z: 1.25, x: 640, y: 1150 };
    if (t < 2.4) return { z: keys(t, [[2.0, 1.4], [2.15, 1.55, E.out]]), x: 660, y: 1250, shake: 10 };
    if (t < 4.5) return { z: 1.0 };
    if (t < 7.5) return { z: keys(t, [[4.5, 1.45], [7.5, 1.5]]), x: 720, y: 1250 };
    if (t < 8.6) return { z: 1.5, x: keys(t, [[7.5, 720], [8.6, 330, E.inOut]]), y: 1300 };
    if (t < 9.6) return { z: keys(t, [[8.6, 1.4], [8.75, 1.6, E.out]]), x: 240, y: 1300, shake: t < 8.85 ? 12 : 0 };
    if (t < 11.6) return { z: 1.4, x: 690, y: 1250, shake: t > 10.75 && t < 11.2 ? 14 : 0 };
    return { z: 1.0 };
  }
  window.EPISODE = { id: 'ep06', title: 'When your phone hits 1% 😱🔋', duration: DUR, thumbT: 8.9, lines, sfx, music,
    draw(ctx, t) {
      cam(ctx, shot(t), () => world(ctx, t));
      caption(ctx, 'Phone at *1%* 😱', 0.0, 270, 100, 2.6);
      caption(ctx, 'Wait... *WHO* unplugged me?!', 8.6, 270, 84, 10.0);
    } };
})();
