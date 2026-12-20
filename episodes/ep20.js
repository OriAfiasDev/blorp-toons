// EP20 — When you step on a toy BLOCK at night (F1 home / night pain)
// Pip tiptoes to the kitchen in the dark, steps on a toy block, freezes in slow motion, hops on one foot
// straight onto a second and a third block, and falls flat. Then we see who keeps leaving them there: Mochi.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const STEP = 1.8, ZOOM0 = 2.0, OUCH = 3.2, ZOOM1 = 3.9, HOP = 4.0, B2 = 5.4, B3 = 6.6, FALL = 7.0, LAND = 7.5, TWIST = 9.2, BAT = 10.6, DUR = 14.0;
  const lines = [
    L('pip', 0.3, .6, 'whisper', { text: '🤫🍪', x: 330, y: 860, w: 220, h: 160, tx: 360, ty: 1060 }),
    L('pip', STEP + .05, .3, 'shock'),
    L('pip', OUCH, 1.0, 'scream'),
    L('pip', HOP + .2, .5, 'cry'),
    L('pip', B2 + .05, .5, 'scream'),
    L('pip', B3 + .05, .5, 'scream'),
    L('pip', LAND + .4, .8, 'sad'),
    L('mochi', TWIST + .5, .6, 'evil'),
    L('mochi', BAT + .6, .7, 'purr', { text: '🧱😇', x: 780, y: 900, w: 220, h: 160, tx: 820, ty: 1160 }),
    L('pip', 12.3, 1.2, 'cry'),
  ];
  const sfx = [
    { t: 0.1, name: 'tiptoe' }, { t: 0.6, name: 'tiptoe', p: 1.1 }, { t: 1.1, name: 'tiptoe' }, { t: 1.55, name: 'tiptoe', p: 1.1 },
    { t: STEP, name: 'clicks', dur: .15, p: .6 }, { t: STEP + .05, name: 'scratch' }, { t: ZOOM0, name: 'zoom' }, { t: 2.3, name: 'heartbeat' }, { t: 2.8, name: 'heartbeat' },
    { t: OUCH, name: 'stamp' }, { t: OUCH + .05, name: 'hit' },
    ...[4.1, 4.5, 4.9, 5.25].map((t) => ({ t, name: 'boing', p: 1.1 })), { t: B2, name: 'clicks', dur: .12, p: .6 }, { t: B2 + .05, name: 'hit', p: 1.2 },
    ...[5.75, 6.1, 6.45].map((t) => ({ t, name: 'boing', p: 1.3 })), { t: B3, name: 'clicks', dur: .12, p: .6 }, { t: B3 + .05, name: 'hit', p: 1.4 },
    { t: FALL, name: 'whoosh' }, { t: LAND, name: 'thud' }, { t: LAND + .1, name: 'crash' }, { t: 8.0, name: 'crickets', dur: 1.0 },
    { t: TWIST, name: 'tiptoe', p: 1.3 }, { t: TWIST + .4, name: 'scratch', p: 1.4 }, { t: BAT, name: 'pop' }, { t: BAT + .05, name: 'zip', p: 1.4 }, { t: BAT + .5, name: 'clicks', dur: .1, p: .7 },
    { t: BAT + .6, name: 'ding' }, { t: 12.3, name: 'trombone' }, { t: 13.4, name: 'rimshot' },
  ];
  const music = { style: 'sneaky', bpm: 112, seed: 20, sections: [{ t0: 0, t1: STEP, gain: .7 }, { t0: HOP, t1: LAND, style: 'bouncy', tempo: 1.3, gain: .85 }, { t0: TWIST, t1: DUR, style: 'quirky', gain: .8 }] };
  const GY = 1450;
  const BLK = [[430, '#ff3d5a'], [590, '#3a86ff'], [740, '#ffe14d'], [250, '#2bd47d'], [880, '#ff5fa2']];

  function block(ctx, x, y, col, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rr(ctx, -40, -44, 80, 44, 8); inkFill(ctx, col, 6);
    for (const s of [-1, 1]) { rr(ctx, s * 18 - 11, -58, 22, 16, 5); inkFill(ctx, col, 5); } ctx.restore();
  }

  function pipPose(t) {
    if (t < STEP) return { x: lerp(230, 430, prog(t, 0, STEP)), y: GY + 20 - Math.abs(Math.sin(t * 7)) * 18, expr: 'focus', look: [1, -.1], hl: [-120, -170], hr: [130, -200], rot: 0 };
    if (t < HOP) return { x: 430, y: GY + 20, expr: t < OUCH ? 'shock' : 'cry', look: [0, -.3], hl: t < OUCH ? [-150, -260] : [-160, -380], hr: t < OUCH ? [150, -260] : [160, -380], rot: 0, sweat: 1 };
    if (t < FALL) {
      const k = t < B2 ? prog(t, HOP, B2) : (t < B3 ? prog(t, B2, B3) : 1), x = t < B2 ? lerp(430, 590, k) : (t < B3 ? lerp(590, 740, k) : 740);
      return { x, y: GY + 20 - Math.abs(Math.sin(t * 8)) * 90, expr: 'cry', look: [0, .3], hl: [-150, -20], hr: [150, -20], rot: Math.sin(t * 8) * .12, sweat: 1 };
    }
    const k = prog(t, FALL, LAND);
    return { x: lerp(740, 700, k), y: lerp(GY + 20, GY - 40, k) - Math.sin(k * Math.PI) * 160, expr: t >= 12.2 ? 'cry' : (t >= LAND ? 'sad' : 'shock'), look: [0, -1], hl: [-60, -430], hr: [60, -430], rot: lerp(0, -Math.PI / 2, E.out(k)), lying: t >= LAND };
  }

  function room(ctx, t) {
    bgRoom(ctx, { wall: '#26235a', wall2: '#211e50', floor: '#4a3b5e', floorY: 1250, window: 300, night: true });
    // kitchen doorway with fridge light on the right
    rr(ctx, 820, 780, 260, 470, 0); ctx.fillStyle = '#fff3b0'; ctx.fill(); rr(ctx, 860, 830, 180, 420, 14); inkFill(ctx, '#e8eef5', 8); rr(ctx, 1000, 960, 14, 90, 6); inkFill(ctx, '#b8c2cc', 5);
    ctx.save(); ctx.globalAlpha = .18; ctx.beginPath(); ctx.moveTo(820, 1250); ctx.lineTo(300, 1700); ctx.lineTo(1080, 1700); ctx.lineTo(1080, 1250); ctx.closePath(); ctx.fillStyle = '#fff3b0'; ctx.fill(); ctx.restore();
    ell(ctx, 120, 1180, 30, 30); ctx.fillStyle = '#ffe14d'; ctx.fill(); // night light
    // the blocks on the floor
    BLK.forEach(([x, col], i) => { if (i === 2 && t >= TWIST) return; block(ctx, x, GY + 10, col, (hash(i) - .5) * .4); });
    // Mochi's stash and the block she bats over
    if (t >= TWIST) {
      for (let i = 0; i < 6; i++) block(ctx, 1000 + (i % 3) * 30 - 30, GY - 20 - Math.floor(i / 3) * 50, BLK[i % 5][1], (hash(i + 4) - .5) * .5);
      const k = t < BAT ? 0 : E.out(prog(t, BAT, BAT + .5));
      block(ctx, lerp(860, 600, k), GY + 10, '#9b5de5', k * 3);
      const mx = t < TWIST + .6 ? lerp(1180, 900, prog(t, TWIST, TWIST + .6)) : 900;
      drawChar(ctx, 'mochi', { x: mx, y: GY + 20, s: .9, expr: t >= BAT + .6 ? 'smug' : 'evil', look: [-1, .3], flip: true, squash: t >= BAT && t < BAT + .15 ? .1 : 0 });
      if (t >= BAT + .6) for (let i = 0; i < 3; i++) emo(ctx, '💖', 850 + i * 60, 1150 - ((t - BAT - .6 + i * .4) * 100 % 140), 46);
    }
    const p = pipPose(t);
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    drawChar(ctx, 'pip', { x: 0, y: 0, s: 1.05, expr: p.expr, look: p.look, hl: p.hl, hr: p.hr, mouth: talk('pip'), sweat: p.sweat || 0, noShadow: p.rot !== 0,
      squash: (t >= STEP && t < STEP + .15) || (t >= LAND && t < LAND + .15) ? .15 : 0 });
    ctx.restore();
    if (t >= STEP && t < STEP + .25) burst(ctx, 430, GY, 90 * pop(t, STEP, .15), '#ffe14d', 10);
    for (const [tb, x] of [[B2, 590], [B3, 740]]) if (t >= tb && t < tb + .3) { burst(ctx, x, GY, 100 * pop(t, tb, .15), '#ffe14d', 10); txt(ctx, 'OUCH!', x, 1000, 70, { stroke: 12 }); }
    if (t >= LAND && t < LAND + .3) burst(ctx, 640, GY - 40, 120 * pop(t, LAND, .15), '#ffe14d', 10);
    if (t >= LAND && t < TWIST) for (let i = 0; i < 3; i++) emo(ctx, '⭐', 600 + Math.cos(t * 6 + i * 2.1) * 110, 1250 + Math.sin(t * 6 + i * 2.1) * 30, 44);
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep20', title: 'When you step on a toy BLOCK at night 😱🧱', duration: DUR, thumbT: 3.4, lines, sfx, music,
    draw(ctx, t) {
      const shake = (t >= OUCH && t < OUCH + .4) || (t >= LAND && t < LAND + .25) ? 18 : 0;
      let z = 1.15, x = 560, y = 1250;
      if (t >= ZOOM0 && t < ZOOM1) { const k = E.inOut(prog(t, ZOOM0, ZOOM0 + .4)); z = lerp(1.15, 1.75, k); x = lerp(560, 430, k); y = lerp(1250, 1260, k); }
      cam(ctx, { z, x, y, shake }, () => room(ctx, t));
      if (t >= ZOOM0 && t < ZOOM1) {
        txt(ctx, 'SLOW MOTION', 540, 470, 54, { stroke: 9, col: '#7fd8ff' });
        if (t >= OUCH) { const p = pop(t, OUCH, .2); ctx.save(); ctx.translate(540, 700); ctx.scale(p, p); ctx.rotate(-.06); txt(ctx, 'OUCH!!!', 0, 0, 170, { stroke: 18, col: '#ff3d5a' }); ctx.restore(); }
      }
      if (t < TWIST) caption(ctx, 'When you step on a toy *BLOCK* at night 🧱', 0.0, 250, 86, TWIST);
      else caption(ctx, 'Who keeps leaving them *THERE?* 😾', TWIST, 250, 88);
      if (t >= OUCH && t < OUCH + .08) flash(ctx, .5);
    } };
})();
