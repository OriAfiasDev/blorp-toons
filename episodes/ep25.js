// EP25 — When you're TOO EXCITED to sleep 🎄 (F1 holidays / night)
// Pip lies wide awake the night before the holidays. He tosses and turns, counts sheep (they turn into presents),
// and finally falls asleep at 6:59... the alarm rings at 7:00 and he sleeps right through it. The wake-up call
// comes from Mochi, who pounces on his tummy, and Pip leaps out of bed.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const TOSS = 2.0, SHEEP = 3.8, GIFTS = 5.8, LATE = 7.6, ALARM = 9.0, TWIST = 10.4, DUR = 14.0;
  const lines = [
    L('pip', 0.4, .7, 'joy', { text: '🎁❓', x: 380, y: 800, w: 220, h: 160, tx: 520, ty: 980 }),
    L('pip', TOSS + .5, .5, 'meh'), L('pip', TOSS + 1.2, .5, 'meh'),
    L('pip', SHEEP + .3, .6, 'whisper'), L('pip', SHEEP + 1.0, .5, 'whisper'),
    L('pip', GIFTS + .2, .8, 'joy'),
    L('pip', LATE + .6, .8, 'sleepy'),
    L('mochi', TWIST + .1, .6, 'meow'),
    L('pip', TWIST + .7, .5, 'scream'),
    L('pip', 12.0, .9, 'joy', { text: '🎄🎁!!', x: 300, y: 760, w: 240, h: 160, tx: 480, ty: 940 }),
  ];
  const sfx = [
    { t: 0.0, name: 'crickets', dur: 1.6 }, { t: TOSS, name: 'whoosh', p: .7 }, { t: TOSS + .7, name: 'whoosh', p: .8 }, { t: TOSS + 1.4, name: 'whoosh', p: .7 },
    ...[0, 1, 2].map(i => ({ t: SHEEP + .2 + i * .6, name: 'boing', p: 1.1 + i * .1 })), { t: GIFTS, name: 'magic' }, { t: GIFTS + .2, name: 'sparkle' },
    ...[LATE, LATE + .4, LATE + .8].map(t => ({ t, name: 'tick' })), { t: LATE + .9, name: 'bloop_down' },
    { t: ALARM, name: 'buzzer', p: 1.6 }, { t: ALARM + .4, name: 'buzzer', p: 1.6 }, { t: ALARM + .8, name: 'buzzer', p: 1.6 },
    { t: TWIST, name: 'zip', p: 1.5 }, { t: TWIST + .4, name: 'boing', p: .8 }, { t: TWIST + .45, name: 'thud' }, { t: TWIST + .8, name: 'zoom' }, { t: 12.0, name: 'ding' }, { t: 13.4, name: 'rimshot' },
  ];
  const music = { style: 'sneaky', bpm: 100, seed: 25, sections: [{ t0: 0, t1: SHEEP, gain: .55 }, { t0: SHEEP, t1: LATE, style: 'quirky', gain: .7 }, { t0: LATE, t1: TWIST, style: 'sneaky', gain: .45 }, { t0: TWIST, t1: DUR, style: 'bouncy', gain: .9 }] };
  const BX0 = 200, BX1 = 900, BY = 1270; // bed

  function room(ctx, t) {
    bgRoom(ctx, { wall: '#3b3f8f', wall2: '#363a86', floor: '#7a4e33', floorY: 1250, window: 820, night: true, snow: true, snowPile: .4 });
    // fairy lights over the window
    for (let i = 0; i < 9; i++) { const x = 640 + i * 45, y = 330 + Math.sin(i / 8 * Math.PI) * 30; ell(ctx, x, y, 10, 13); ctx.fillStyle = ['#ff3d5a', '#ffe14d', '#2bd47d', '#3a86ff'][i % 4]; ctx.fill(); }
    // clock on the nightstand side
    const mins = t < LATE ? lerp(23 * 60, 23 * 60 + 50, prog(t, 0, LATE)) : (t < ALARM ? 6 * 60 + 59 : 7 * 60);
    clock(ctx, 860, 900, 70, mins);
    if (t >= LATE && t < ALARM) { const p = pop(t, LATE, .3); ctx.save(); ctx.translate(840, 1010); ctx.scale(p, p); rr(ctx, -90, -34, 180, 68, 20); inkFill(ctx, '#2b2842', 6); txt(ctx, '6:59 AM', 0, 3, 38, { stroke: 6 }); ctx.restore(); }
  }
  function bedBack(ctx) {
    rr(ctx, BX0 - 20, 1020, 70, 450, 16); inkFill(ctx, '#8a5a3b', 9); // headboard
    rr(ctx, BX0 + 30, 1170, 220, 110, 40); inkFill(ctx, '#ffffff', 8); // pillow
  }
  function blanket(ctx, t, bump) {
    ctx.beginPath(); ctx.moveTo(BX0 + 120, BY + 10); ctx.quadraticCurveTo(560, BY - 60 - bump, BX1, BY + 10); ctx.lineTo(BX1, BY + 200); ctx.lineTo(BX0 + 120, BY + 200); ctx.closePath(); inkFill(ctx, '#ff5fa2', 9);
    for (let i = 0; i < 5; i++) { ell(ctx, BX0 + 200 + i * 130, BY + 80, 18, 18); ctx.fillStyle = '#ffd1e6'; ctx.fill(); }
    rr(ctx, BX1 - 10, 1180, 60, 290, 14); inkFill(ctx, '#8a5a3b', 9); // footboard
  }

  function scene(ctx, t) {
    room(ctx, t);
    bedBack(ctx);
    const awake = t < LATE + .9 || t >= TWIST + .4;
    const toss = t >= TOSS && t < SHEEP ? Math.sin((t - TOSS) * 5) * .35 : 0;
    const asleep = t >= LATE + .9 && t < TWIST + .4;
    const leap = t >= TWIST + .4 ? E.out(prog(t, TWIST + .4, TWIST + .9)) : 0;
    const y = lerp(1290, 1020, leap) + (t >= 12.0 ? -Math.abs(Math.sin(t * 7)) * 40 : 0);
    const expr = t < TOSS ? 'joy' : t < SHEEP ? 'meh' : t < GIFTS ? 'sleepy' : t < LATE ? 'joy' : asleep ? 'sleepy' : (t < TWIST + .9 ? 'shock' : 'joy');
    drawChar(ctx, 'pip', { x: 420, y, s: .95, noFeet: leap < .5, noShadow: true, expr, look: t >= SHEEP && t < LATE ? [1, -.6] : [0, -.2], mouth: talk('pip'),
      tilt: asleep ? -.45 : toss, hl: leap > .5 ? [-180, -330] : [-150, -60], hr: leap > .5 ? [180, -330] : [150, -60] });
    if (leap < .5) blanket(ctx, t, toss * 60);
    // counting sheep over the bed, then they turn into presents
    if (t >= SHEEP && t < LATE) for (let i = 0; i < 3; i++) {
      const t0 = SHEEP + i * .6, k = ((t - t0) / 1.6) % 1;
      if (t < t0) continue;
      const x = lerp(160, 940, k), yy = 860 - Math.sin(k * Math.PI) * 200;
      emo(ctx, t >= GIFTS ? '🎁' : '🐑', x, yy, 90);
    }
    if (t >= GIFTS && t < GIFTS + .5) burst(ctx, 560, 760, 180 * pop(t, GIFTS, .2), '#ffe14d', 10);
    if (asleep && t < ALARM) for (let i = 0; i < 2; i++) { const k = ((t - LATE) * .7 + i / 2) % 1; emo(ctx, '💤', 520 + k * 120, 1080 - k * 180, 50, 0, 1 - k); }
    if (t >= ALARM && t < TWIST) { // ringing clock, still asleep
      emo(ctx, '⏰', 860 + Math.sin(t * 50) * 12, 900, 150, Math.sin(t * 50) * .2);
      for (let i = 0; i < 3; i++) emo(ctx, '🎵', 740 - i * 60, 820 - ((t - ALARM + i * .3) * 160 % 160), 40);
      mark(ctx, '!', 760, 760, 80, ALARM, '#ff3d5a', .15);
      for (let i = 0; i < 2; i++) { const k = ((t - ALARM) * .7 + i / 2) % 1; emo(ctx, '💤', 520 + k * 120, 1080 - k * 180, 50, 0, 1 - k); }
    }
    // Mochi pounces from the window sill onto the blanket
    if (t >= TWIST) {
      const k = prog(t, TWIST, TWIST + .4);
      const mx = t < TWIST + .4 ? lerp(820, 600, k) : (t < 12.0 ? 600 : 760), my = t < TWIST + .4 ? lerp(700, 1250, k) - Math.sin(k * Math.PI) * 160 : (t < 12.0 ? 1250 : 1480);
      drawChar(ctx, 'mochi', { x: mx, y: my, s: .8, expr: t >= 11.6 ? 'smug' : 'evil', look: [-1, .2], noShadow: my < 1400 });
    }
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep25', title: "When you're TOO EXCITED to sleep 🎄", duration: DUR, thumbT: 5.0, lines, sfx, music,
    draw(ctx, t) {
      cam(ctx, { z: 1.28, x: 540, y: 1060, shake: (t >= ALARM && t < TWIST ? 6 : 0) + (t >= TWIST + .4 && t < TWIST + .6 ? 14 : 0) }, () => scene(ctx, t));
      if (t >= ALARM && t < TWIST) flash(ctx, Math.max(0, Math.sin(t * 20)) * .12, '#ff3d5a');
      if (t < TWIST) caption(ctx, "When you're *TOO EXCITED* to sleep 🎄", 0.0, 250, 86, TWIST);
      else caption(ctx, "*MOCHI'S* alarm clock 😼", TWIST, 250, 92);
    } };
})();
