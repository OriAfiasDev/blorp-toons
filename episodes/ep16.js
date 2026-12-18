// EP16 — When the game is SAVING and the cat walks by (F1 gaming / save-screen panic)
// Pip beats the boss; the screen says SAVING... DO NOT TURN OFF. Mochi strolls toward the power strip,
// lifts a paw over the switch, Pip dives to save it, and lands on the switch himself. The cat never touched it.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const SAVE = 1.3, CAT = 4.5, SEE = 5.6, ZOOM0 = 6.3, ZOOM1 = 8.5, DIVE = 8.6, LAND = 9.4, OFF = 9.5, TWIST = 11.0, NEW = 12.4, DUR = 14.6;
  const lines = [
    L('pip', 0.25, .8, 'happy', { text: '🏆', x: 830, y: 860, w: 200, h: 160, tx: 680, ty: 1040 }),
    L('pip', 2.3, .8, 'shush'),
    L('pip', SEE + .1, .9, 'shock', { text: '🙅', x: 230, y: 760, w: 200, h: 160, tx: 360, ty: 940 }),
    L('mochi', 7.6, .7, 'evil'),
    L('pip', DIVE + .1, 1.0, 'scream'),
    L('pip', 10.2, .8, 'sad'),
    L('mochi', TWIST + .3, .7, 'purr', { text: '😇', x: 850, y: 860, w: 200, h: 160, tx: 900, ty: 1050 }),
    L('pip', NEW + .3, 1.2, 'cry', { text: '😭', x: 230, y: 760, w: 200, h: 160, tx: 380, ty: 950 }),
  ];
  const sfx = [
    { t: 0.0, name: 'ding' }, { t: 0.15, name: 'sparkle' }, { t: SAVE, name: 'notif' },
    { t: 2.2, name: 'tick' }, { t: 3.0, name: 'tick' }, { t: 3.8, name: 'tick' }, { t: CAT, name: 'tiptoe' }, { t: CAT + .9, name: 'tiptoe', p: 1.1 },
    { t: SEE, name: 'scratch' }, { t: ZOOM0, name: 'zoom' }, { t: 6.6, name: 'heartbeat' }, { t: 7.3, name: 'heartbeat' }, { t: 8.0, name: 'heartbeat' },
    { t: DIVE, name: 'whoosh' }, { t: DIVE + .1, name: 'zoom', p: 1.3 }, { t: 9.0, name: 'boing', p: 1.3 },
    { t: LAND, name: 'thud' }, { t: LAND + .05, name: 'switch' }, { t: OFF, name: 'bloop_down' }, { t: 10.0, name: 'crickets', dur: 1.0 },
    { t: TWIST, name: 'whoosh' }, { t: TWIST + .2, name: 'sparkle' }, { t: NEW, name: 'notif', p: .8 }, { t: NEW + .2, name: 'trombone' }, { t: 14.0, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 124, seed: 16, sections: [{ t0: 0, t1: SAVE, gain: .85 }, { t0: SAVE, t1: ZOOM0, style: 'sneaky', gain: .8 }, { t0: DIVE, t1: LAND, tempo: 1.4, gain: .9 }, { t0: TWIST, t1: DUR, style: 'quirky', gain: .8 }] };
  const SX = 860, SY = 1500; // power strip

  function saveFrac(t) { if (t < SAVE) return 0; const k = prog(t, SAVE, OFF); return Math.min(.99, .04 + .95 * (1 - Math.pow(1 - k, 2)) * .98); }

  function screen(t) {
    return (c, w, h) => {
      if (t >= OFF && t < NEW) { c.fillStyle = '#0d0a1c'; c.fillRect(0, 0, w, h); if (t < OFF + .2) { c.fillStyle = '#fff'; c.fillRect(0, h / 2 - 4, w * (1 - prog(t, OFF, OFF + .2)), 8); } return; }
      if (t >= NEW) { c.fillStyle = '#3a2d7a'; c.fillRect(0, 0, w, h); txt(c, 'NEW GAME', w / 2, h * .4, 64, { stroke: 9 }); emo(c, '🥚', w / 2, h * .72, 80); txt(c, 'LEVEL 1', w / 2, h * .92, 30, { stroke: 6, col: '#ffe14d' }); return; }
      c.fillStyle = '#1e1640'; c.fillRect(0, 0, w, h);
      if (t < SAVE) { emo(c, '🏆', w / 2, h * .45, 120 * pop(t, 0, .3)); txt(c, 'BOSS DEFEATED!', w / 2, h * .82, 48, { stroke: 8, col: '#ffe14d' }); return; }
      emo(c, '💾', w / 2, h * .28, 80, Math.sin(t * 4) * .1);
      txt(c, 'SAVING...', w / 2, h * .52, 56, { stroke: 8 });
      bar(c, w * .12, h * .64, w * .76, 34, saveFrac(t), '#2bd47d');
      txt(c, Math.round(saveFrac(t) * 100) + '%', w / 2, h * .66 + 17, 26, { stroke: 5 });
      if (Math.floor(t * 2) % 2 === 0) txt(c, 'DO NOT TURN OFF', w / 2, h * .9, 30, { stroke: 6, col: '#ff6b81' });
    };
  }

  function strip(ctx, t) {
    const on = t < LAND;
    ctx.beginPath(); ctx.moveTo(SX - 70, SY - 20); ctx.bezierCurveTo(600, SY + 40, 420, 1300, 330, 1080); inkLine(ctx, 10, '#2b2842');
    rr(ctx, SX - 90, SY - 45, 180, 55, 14); inkFill(ctx, '#f4efe2', 8);
    for (let i = 0; i < 2; i++) { rr(ctx, SX - 70 + i * 50, SY - 30, 32, 26, 6); inkFill(ctx, '#c9c4e0', 5); }
    rr(ctx, SX + 30, SY - 36, 44, 38, 8); inkFill(ctx, on ? '#ff3d5a' : '#7a2433', 7);
    if (on) { ell(ctx, SX + 52, SY - 17, 9, 9); ctx.fillStyle = '#ffe14d'; ctx.fill(); }
  }

  function room(ctx, t) {
    bgRoom(ctx, { wall: '#6c8cff', wall2: '#5f7ef0', floor: '#c98a5b', poster: 900, floorY: 1350 });
    monitor(ctx, 330, 760, 480, 300, screen(t));
    rr(ctx, 110, 1040, 440, 30, 8); inkFill(ctx, '#8a5a3b', 8); rr(ctx, 140, 1070, 26, 300, 6); inkFill(ctx, '#8a5a3b', 7); rr(ctx, 494, 1070, 26, 300, 6); inkFill(ctx, '#8a5a3b', 7);
    strip(ctx, t);
    ell(ctx, 560, 1610, 230, 100); inkFill(ctx, '#ff4f6d', 11); // beanbag

    // --- Pip ---
    const dive = t >= DIVE && t < LAND, landed = t >= LAND;
    if (!dive && !landed) {
      let expr = 'focus', look = [-1, -.4], hl = [-80, -110], hr = [80, -110], held = (c, a, b) => controller(c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 8, .9, 0);
      if (t < SAVE) { expr = 'joy'; hl = [-90, -430]; hr = [90, -430]; held = (c, a, b) => controller(c, 0, -450, .9, 0); }
      else if (t < SEE) { expr = 'nervous'; look = [-1, -.5]; }
      else { expr = 'shock'; look = [1, .5]; hl = [-150, -300]; hr = [150, -300]; held = null; }
      drawChar(ctx, 'pip', { x: 560, y: 1590, s: 1.15, noFeet: true, expr, look, hl, hr, held, mouth: talk('pip'),
        sweat: t >= 2.0 ? 1 : 0, squash: t >= SEE && t < SEE + .2 ? -.12 : 0, tilt: t >= SAVE && t < SEE ? Math.sin(t * 25) * .015 : 0 });
    } else {
      const k = landed ? 1 : prog(t, DIVE, LAND);
      const x = lerp(560, 420, k), y = lerp(1450, 1530, k) - Math.sin(k * Math.PI) * 260, rot = lerp(0, Math.PI / 2, Math.min(1, k * 2.5));
      const lift = landed && t > 10.0 ? prog(t, 10.0, 10.5) * .35 : 0;
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot - lift);
      drawChar(ctx, 'pip', { x: 0, y: 0, s: 1.0, expr: landed ? (t >= NEW ? 'cry' : (t >= 10.0 ? 'sad' : 'shock')) : 'shock', look: landed ? [-.3, -1] : [0, -1], mouth: talk('pip'),
        hl: [-60, -470], hr: [60, -470], noShadow: true, squash: landed && t < LAND + .15 ? .2 : 0 });
      ctx.restore();
      if (dive) speedLines(ctx, 1150, 1600, 1, t);
      if (landed && t < LAND + .3) { burst(ctx, SX + 40, SY - 40, 110 * pop(t, LAND, .15), '#ffe14d', 10); txt(ctx, 'CLICK', SX + 40, SY - 210, 64, { stroke: 11 }); }
    }

    // --- Mochi ---
    if (t >= CAT) {
      let mx, my = SY + 10, expr = 'happy', look = [-1, 0], tilt = 0, squash = 0;
      if (t < 6.0) { mx = lerp(1180, SX + 150, prog(t, CAT, 6.0)); my -= Math.abs(Math.sin(t * 9)) * 10; }
      else if (t < 9.0) { mx = SX + 150; expr = t >= 7.6 ? 'evil' : 'meh'; look = t >= 7.6 ? [-.2, -.6] : [-1, .5]; }
      else if (t < 9.4) { const k = prog(t, 9.0, 9.4); mx = lerp(SX + 150, 990, k); my -= Math.sin(k * Math.PI) * 240; expr = 'shock'; squash = -.1; }
      else { mx = 980; expr = t >= TWIST ? (t >= NEW ? 'smug' : 'happy') : 'meh'; look = [-1, .4]; }
      drawChar(ctx, 'mochi', { x: mx, y: my, s: .9, expr, look, tilt, squash, flip: true });
      if (t >= 6.3 && t < 9.0) { // paw hovering over the switch
        const hov = Math.sin(t * 3) * 14 - prog(t, 6.3, 7.4) * 30;
        ell(ctx, SX + 70, SY - 120 + hov, 34, 26); inkFill(ctx, '#a06bff', 7);
        for (let i = 0; i < 3; i++) { ell(ctx, SX + 48 + i * 22, SY - 102 + hov, 8, 7); ctx.fillStyle = '#ff9fc6'; ctx.fill(); }
      }
      if (t >= TWIST) for (let i = 0; i < 3; i++) emo(ctx, '💖', 900 + i * 70, 1200 - ((t - TWIST + i * .4) * 110 % 160), 50);
    }
    if (t >= SEE && t < ZOOM0) mark(ctx, '!', 560, 1000, 120, SEE, '#ffe14d', .15);
    if (t >= 10.0 && t < 11.0) for (let i = 0; i < 3; i++) emo(ctx, '💤', 300 + i * 40, 1350 - i * 50, 40);
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep16', title: 'When the game is SAVING and the cat walks by 😱🎮', duration: DUR, thumbT: 7.8, lines, sfx, music,
    draw(ctx, t) {
      let shake = (t >= LAND && t < LAND + .3) ? 16 : 0;
      let z = 1.08, x = 560, y = 1300;
      if (t >= ZOOM0 && t < ZOOM1) { const k = E.inOut(prog(t, ZOOM0, ZOOM0 + .5)); z = lerp(1.08, 1.7, k); x = lerp(560, SX + 60, k); y = lerp(1300, 1480, k); }
      cam(ctx, { z, x, y, shake }, () => room(ctx, t));
      if (t >= ZOOM0 && t < ZOOM1) { ctx.save(); ctx.globalAlpha = .25 + .15 * Math.sin(t * 12); ctx.fillStyle = '#ff3d5a'; ctx.fillRect(0, 0, W, 40); ctx.fillRect(0, H - 40, W, 40); ctx.restore(); }
      if (t < TWIST) caption(ctx, 'When the game is *SAVING...* 💾', SAVE, 250, 92, TWIST);
      else caption(ctx, 'The cat didn\'t even *TOUCH* it 😹', TWIST, 250, 88);
      if (t >= LAND && t < LAND + .08) flash(ctx, .5);
    } };
})();
