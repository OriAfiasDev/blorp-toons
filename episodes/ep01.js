// EP01 — POV: the WiFi dies at the FINAL BOSS
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const lines = [
    L('pip', 3.15, .95, 'laugh', { text: '😎', x: 560, y: 1010, w: 230, h: 180, tx: 700, ty: 1230 }),
    L('pip', 5.65, .55, 'shock', { text: '😱', x: 960, y: 1140, w: 250, h: 220, tx: 860, ty: 1290, shout: true, size: 104 }),
    L('bo', 8.8, 1.5, 'laugh', { text: '😂', x: 880, y: 1060, w: 230, h: 180, tx: 730, ty: 1190 }),
    L('mochi', 9.7, .5, 'meow'),
    L('pip', 11.0, 1.4, 'angry', { text: '#@%!', x: 600, y: 860, w: 420, h: 250, tx: 700, ty: 1100, shout: true, size: 96, col: '#e8172f' }),
    L('bo', 12.95, .7, 'scream'),
    L('pip', 13.3, .8, 'angry'),
    L('pip', 15.15, .6, 'laugh'),
    L('pip', 16.25, .45, 'happy'),
    L('pip', 17.8, 1.5, 'cry'),
    L('bo', 19.75, .8, 'laugh', { text: '😏', x: 760, y: 1250, w: 220, h: 170, tx: 930, ty: 1450 }),
  ];
  const sfx = [
    { t: 0.05, name: 'clicks', dur: 2.9 },
    ...[.3, .75, 1.2, 1.65, 2.1, 2.55, 2.95].map(t => ({ t, name: 'hit' })),
    { t: 3.05, name: 'ding' }, { t: 4.42, name: 'pop' },
    { t: 4.8, name: 'bloop_down', p: 1 }, { t: 5.15, name: 'bloop_down', p: .8 }, { t: 5.5, name: 'bloop_down', p: .6 },
    { t: 5.6, name: 'scratch' }, { t: 5.62, name: 'zoom' }, { t: 6.5, name: 'crickets', dur: 1.7 },
    { t: 8.2, name: 'whoosh' }, { t: 8.6, name: 'notif' }, { t: 10.65, name: 'whoosh' }, { t: 10.9, name: 'steam' },
    { t: 12.45, name: 'whoosh' }, { t: 12.95, name: 'zip' }, { t: 13.25, name: 'zip' }, { t: 13.65, name: 'zip', p: 1.3 },
    { t: 14.6, name: 'crash' }, { t: 15.0, name: 'pop' }, { t: 15.75, name: 'whoosh' },
    { t: 16.3, name: 'bloop_up', p: .6 }, { t: 16.5, name: 'bloop_up', p: .8 }, { t: 16.7, name: 'bloop_up', p: 1 },
    { t: 17.0, name: 'buzzer' }, { t: 17.15, name: 'trombone' }, { t: 17.7, name: 'melt' },
    { t: 19.5, name: 'boing' }, { t: 19.62, name: 'notif' },
  ];
  const music = { style: 'bouncy', bpm: 124, seed: 11, sections: [
    { t0: 0, t1: 5.6, cut: true }, { t0: 8.45, t1: 10.7, gain: .8 }, { t0: 12.5, t1: 15.75, tempo: 1.5, gain: 1 },
    { t0: 15.8, t1: 17.0, cut: true, gain: .8 }, { t0: 19.45, t1: 21.0, gain: .8 } ] };

  const hookOn = t => t < 8.2;

  function screen(t) {
    return (c, w, h) => {
      const tf = Math.min(t, 5.6) + (t > 15.9 ? t - 15.9 : 0) * 0;
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#3a1c71'); g.addColorStop(1, '#d76d77'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = '#2b1a4a'; c.fillRect(0, h * .82, w, h * .2);
      const hits = [.3, .75, 1.2, 1.65, 2.1, 2.55, 2.95]; let hit = 0; for (const hh of hits) if (tf >= hh && tf < hh + .07) hit = 1;
      boss(c, w * .66, h * .5, .62, tf, hit);
      for (const hh of hits) { const k = prog(tf, hh, hh + .25); if (k > 0 && k < 1) { c.save(); c.globalAlpha = 1 - k; burst(c, w * .62, h * .45, 40 + k * 60, '#ffe14d', 8, k); c.restore(); } }
      drawChar(c, 'pip', { x: w * .2, y: h * .92, s: .3, expr: 'focus', look: [1, 0], noShadow: true, mouth: 0, blink: 0, hl: [60, -150], hr: [200, -200], held: (cc, hl, hr) => { cc.beginPath(); cc.moveTo(hr[0], hr[1]); cc.lineTo(hr[0] + 120, hr[1] - 140); inkLine(cc, 26, INK); inkLine(cc, 14, '#dfe6ff'); } });
      const hp = keys(tf, [[0, .46], [3.0, .05], [3.3, .012]]);
      bar(c, w * .2, 18, w * .6, 46, hp, '#ff3d5a', 'BOSS');
      if (t > 5.6 && t < 16.9) { c.fillStyle = 'rgba(10,6,25,.62)'; c.fillRect(0, 0, w, h); spinner(c, w / 2, h * .42, 46, t); txt(c, 'RECONNECTING...', w / 2, h * .74, 40, { stroke: 8 }); }
      if (t >= 16.9 && t < 17.0) { c.fillStyle = 'rgba(10,6,25,.62)'; c.fillRect(0, 0, w, h); }
      if (t >= 17.0) { c.fillStyle = 'rgba(160,0,20,.82)'; c.fillRect(0, 0, w, h); const p = pop(t, 17.0, .3); txt(c, 'GAME OVER', w / 2, h * .38, 78, { sc: p, stroke: 14 }); emo(c, '💀', w / 2, h * .72, 90 * p); }
    };
  }

  function deskScene(ctx, t, o = {}) {
    bgRoom(ctx, { window: 830, poster: 190, night: true, wall: '#6f62e8', wall2: '#6253d8' });
    rr(ctx, 40, 1180, 600, 46, 14); inkFill(ctx, '#e0a46a', 11);
    for (const lx of [80, 560]) { rr(ctx, lx, 1226, 40, 470, 6); inkFill(ctx, '#b9824d', 10); }
    monitor(ctx, 340, 905, 480, 290, screen(t));
    // wifi badge
    const wOn = (t > 4.4 && t < 9) || (t > 16.1 && t < 17.1);
    if (wOn) {
      const p = t < 9 ? pop(t, 4.4, .3) : pop(t, 16.1, .3) * (1 - prog(t, 16.9, 17.1));
      const bars = t < 9 ? (t < 4.8 ? 3 : t < 5.15 ? 2 : t < 5.5 ? 1 : 0) : (t < 16.3 ? 0 : t < 16.5 ? 1 : t < 16.7 ? 2 : 3);
      ctx.save(); ctx.translate(340, 700); ctx.scale(p, p); ctx.rotate(t < 9 && bars === 0 ? Math.sin(t * 30) * .04 : 0);
      rr(ctx, -125, -130, 250, 200, 44); inkFill(ctx, bars === 0 ? '#ff3d5a' : '#2b2842', 10);
      wifi(ctx, 0, 40, 1.05, bars, bars === 3 ? '#4cd964' : '#fff'); ctx.restore();
    }
    // chair back
    rr(ctx, 650, 1110, 300, 400, [60, 60, 20, 20]); inkFill(ctx, '#ff4f6d', 11); rr(ctx, 690, 1150, 220, 300, 40); inkLine(ctx, 7, 'rgba(27,21,48,.35)');
    // pip
    const melt = keys(t, [[17.6, 0], [18.8, .86, E.out]]);
    const mash = t < 3.0 ? noise1(t * 22, 5) * 8 : 0;
    let expr = 'focus', look = [.7, -.15], sweatA = 0, vein = false;
    if (t >= 3.0) { expr = 'smug'; look = [.7, 0]; }
    if (t >= 4.4) { expr = 'nervous'; look = [.45, -.9]; sweatA = .9; }
    if (t >= 5.6) { expr = 'shock'; look = [.3, -.3]; sweatA = 0; }
    if (t >= 7.1) { expr = 'meh'; look = [keys(t, [[7.1, .3], [8.0, -1]]), 0]; }
    if (o.angry) { expr = 'angry'; look = [-.2, 0]; vein = true; }
    if (t >= 15.8) { expr = 'happy'; look = [.7, -.1]; }
    if (t >= 17.0) { expr = 'shock'; look = [.6, 0]; }
    if (t >= 17.6) { expr = 'cry'; look = [0, 0]; }
    const holding = t < 17.6;
    const sq = (t >= 5.6 && t < 6.0) ? Math.sin(prog(t, 5.6, 6.0) * Math.PI) * -.12 : 0;
    const pipO = { x: 800, y: 1545, flip: true, noFeet: true, expr, look, sweat: sweatA, vein, squash: melt || sq,
      hl: holding ? [-78, -122 + mash] : undefined, hr: holding ? [78, -122 - mash] : undefined,
      held: holding ? (c) => controller(c, 0, -112, 1, mash * .01) : null };
    if (holding) drawChar(ctx, 'pip', pipO);
    // seat
    rr(ctx, 630, 1500, 340, 70, 30); inkFill(ctx, '#ff4f6d', 11); rr(ctx, 780, 1570, 40, 110, 4); inkFill(ctx, '#3b3758', 9);
    ctx.beginPath(); ctx.moveTo(660, 1700); ctx.lineTo(940, 1700); inkLine(ctx, 26 + 18); inkLine(ctx, 26, '#3b3758');
    for (const wx of [665, 800, 935]) { ell(ctx, wx, 1722, 22, 22); inkFill(ctx, '#2b2842', 8); }
    if (!holding) { controller(ctx, 560, 1800, .9, .4); drawChar(ctx, 'pip', Object.assign(pipO, { y: keys(t, [[17.6, 1545], [18.6, 1760, E.in]]), hl: [-235, -18], hr: [235, -18], noShadow: true })); }
    if (t >= 5.6 && t < 7.0) mark(ctx, '!', 620, 1170, 150, 5.62, '#ffe14d', -.2);
    if (t >= 7.4 && t < 8.3) mark(ctx, '?', 950, 1150, 140, 7.5, '#ffe14d', .2);
    if (o.angry) for (let i = 0; i < 3; i++) { const k = ((t * 1.3 + i / 3) % 1); ctx.save(); ctx.globalAlpha = 1 - k; ell(ctx, 760 + (i - 1) * 70, 1150 - k * 260, 40 + k * 40, 34 + k * 30); inkFill(ctx, '#f2f0ff', 7); ctx.restore(); }
    // peeking brother
    if (t >= 19.4) {
      const y = keys(t, [[19.4, 2500], [19.65, 1930, E.back]]);
      drawChar(ctx, 'bo', { x: 990, y, s: 1.05, expr: 'smug', look: [-.8, 0], hr: [140, -330], hl: [-150, -150], held: (c, hl, hr) => phone(c, hr[0], hr[1] - 50, 1.1, .1, '#9df5ff', .9) });
    }
    drawBubbles(ctx);
  }

  function boScene(ctx, t) {
    bgRoom(ctx, { window: 250, poster: 860, night: true, wall: '#ff9466', wall2: '#ff8556', floor: '#7f5ad6' });
    // beanbag
    ell(ctx, 600, 1600, 330, 120); inkFill(ctx, '#3fd6a0', 11);
    const lp = .55 + (t - 8.2) * .02;
    drawChar(ctx, 'mochi', { x: 280, y: 1640, s: .95, expr: t > 9.7 && t < 10.3 ? 'laugh' : 'happy', look: [1, -.4] });
    drawChar(ctx, 'bo', { x: 640, y: 1600, s: 1.12, expr: 'laugh', look: [.4, .3], squash: Math.abs(Math.sin(t * 9)) * .05,
      hr: [120, -250], hl: [-140, -170], held: (c, hl, hr) => phone(c, hr[0] - 10, hr[1] - 40, 1.2, -.15, '#9df5ff', 1, (cc) => { emo(cc, '🐱', 0, 0, 60); }) });
    const rows = [['📱 CAT VIDEOS', .7], ['💻 MORE CATS', .45], ['📺 4K CATS', .25]];
    rows.forEach(([lb, f0], i) => {
      const p = pop(t, 8.45 + i * .18, .3); if (p <= 0) return; ctx.save(); ctx.translate(540, 640 + i * 130); ctx.scale(p, p);
      bar(ctx, -420, -45, 840, 92, clamp(f0 + (t - 8.45) * .12), ['#4cd964', '#4cc9f0', '#ff5fa2'][i], lb + ' ' + Math.min(99, Math.floor((f0 + (t - 8.45) * .12) * 100)) + '%'); ctx.restore();
    });
    drawBubbles(ctx);
  }

  function chaseScene(ctx, t) {
    bgHall(ctx, { shelf: false });
    speedLines(ctx, 1000, 1500, -1, t, 'rgba(255,255,255,.55)');
    const run = (who, t0, t1, o) => { const x = tw(t, t0, t1, -280, 1380, E.lin); if (x < -270 || x > 1370) return; drawChar(ctx, who, Object.assign({ x, y: 1640 + Math.abs(Math.sin(t * 12)) * -26, step: t * 3.2, tilt: .12, look: [1, 0] }, o)); dust(ctx, x - 120, 1640, t, Math.floor(t * 3) / 3); };
    run('bo', 12.7, 13.9, { s: 1, expr: 'shock', hr: [140, -470], hl: [-150, -200], held: (c, hl, hr) => phone(c, hr[0], hr[1] - 50, 1, .2, '#9df5ff') });
    run('pip', 13.0, 14.3, { s: 1, expr: 'angry', vein: true, hl: [120, -250], hr: [230, -230] });
    run('mochi', 13.4, 14.7, { s: .8, expr: 'laugh' });
    if (t >= 14.6) { const k = prog(t, 14.6, 15.1); ctx.save(); ctx.globalAlpha = 1 - k * .7; burst(ctx, 1020, 1350, 200 + k * 60, '#ffe14d', 12, t); emo(ctx, '💥', 990, 1340, 240); ctx.restore(); }
    if (t >= 15.0) {
      const x = tw(t, 15.0, 15.7, 1250, 600, E.out);
      drawChar(ctx, 'pip', { x, y: 1640, step: t < 15.7 ? t * 3 : 0, expr: 'smug', look: [-.5, 0], hr: [190, -430], hl: [-190, -110],
        held: (c, hl, hr) => phone(c, hr[0], hr[1] - 50, 1, -.15, '#9df5ff', .6) });
      mark(ctx, '✓', x + 220, 1060, 120, 15.1, '#4cd964', .1);
      drawBubbles(ctx);
    }
  }

  window.EPISODE = { id: 'ep01', title: 'When the WiFi dies at the FINAL BOSS 😭', duration: 21.0, lines, sfx, music,
    draw(ctx, t) {
      let z = 1.12, cx = 560, cy = 1100, shake = 0;
      if (t < 8.35 || (t >= 15.85)) {
        if (t >= 5.6 && t < 8.35) { z = keys(t, [[5.6, 1], [5.75, 1.55, E.out], [8.3, 1.75]]); cx = 790; cy = 1330; shake = t < 6.1 ? 18 : 0; }
        if (t >= 17.0) { z = keys(t, [[17.0, 1.12], [19.0, 1.25]]); cx = 560; cy = 1250; shake = t > 17.6 && t < 18.0 ? 10 : 0; }
        if (t >= 19.4) { z = keys(t, [[19.4, 1.25], [19.7, 1.12, E.out]]); cx = keys(t, [[19.4, 560], [19.7, 600, E.out]]); cy = 1250; }
        cam(ctx, { z, x: cx, y: cy, shake }, () => deskScene(ctx, t));
      } else if (t < 10.8) {
        cam(ctx, { z: keys(t, [[8.35, 1.08], [10.8, 1.0]]) }, () => boScene(ctx, t));
      } else if (t < 12.6) {
        cam(ctx, { z: keys(t, [[10.8, 1.5], [12.5, 1.9]]), x: 790, y: 1300, shake: 14 }, () => deskScene(ctx, t, { angry: true }));
        ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(255,90,90,.35)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      } else {
        cam(ctx, { shake: t > 14.6 && t < 15.0 ? 22 : 0 }, () => chaseScene(ctx, t));
      }
      if (hookOn(t)) caption(ctx, 'When the *WIFI* dies at the *FINAL BOSS* 😭', 0.0, 270, 90, 8.0);
      if (t >= 8.35 && t < 10.8) caption(ctx, 'Meanwhile my *brother:*', 8.4, 270, 96, 10.6);
      for (const tc of [8.35, 10.8, 12.6, 15.85]) whipe(ctx, prog(t, tc - .18, tc + .18));
      if (t > 17.0 && t < 17.12) flash(ctx, .5, '#ff2b4a');
    } };
})();
