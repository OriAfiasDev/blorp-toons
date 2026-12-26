// EP31 — When you have a WOBBLY tooth 🦷 (F1 home / siblings)
// Pip's tooth wobbles. An apple doesn't get it out, so big brother Bo ties a string from the tooth to the door handle.
// Mom's shadow opens the door, the tooth flies out, and Pip shows off his gap smile. At night the tooth goes under the
// pillow... and Mochi tiptoes in, takes the tooth and leaves a fish.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const APPLE = 1.6, BO = 3.6, YANK = 7.0, NIGHT = 8.6, TWIST = 10.4, WAKE = 12.4, DUR = 14.0;
  const lines = [
    L('pip', 0.3, .7, 'nervous', { text: '🦷😬', x: 840, y: 760, w: 200, h: 160, tx: 720, ty: 920 }),
    L('pip', 2.6, .5, 'focus'), L('pip', 3.2, .5, 'meh'),
    L('bo', 4.0, .7, 'laugh', { text: '🧵🚪', x: 880, y: 760, w: 200, h: 160, tx: 880, ty: 900 }), L('pip', 5.4, .6, 'nervous'),
    L('mom', YANK - .1, .5, 'talk'), L('pip', YANK + .2, .5, 'scream'), L('pip', 7.8, .7, 'joy'), L('bo', 7.9, .6, 'laugh'),
    L('mochi', TWIST + .6, .5, 'purr'), L('pip', WAKE + .1, .4, 'shock'), L('pip', 13.0, .9, 'cry'),
  ];
  const sfx = [
    { t: 0.1, name: 'boing', p: 1.6 }, { t: 0.5, name: 'boing', p: 1.7 }, { t: 0.9, name: 'boing', p: 1.8 },
    { t: APPLE + .6, name: 'scratch', p: 1.4 }, { t: 2.4, name: 'gulp' }, { t: 3.0, name: 'trombone', p: 1.4 },
    { t: BO, name: 'tiptoe' }, { t: 4.6, name: 'zip', p: 1.6 }, { t: 5.6, name: 'heartbeat', p: 1.1 }, { t: 6.4, name: 'drumroll', dur: .5 },
    { t: YANK - .2, name: 'creak' }, { t: YANK, name: 'slam' }, { t: YANK + .05, name: 'zoom', p: 1.4 }, { t: 7.5, name: 'tick', p: 1.6 }, { t: 7.8, name: 'sparkle' }, { t: 8.0, name: 'ding' },
    { t: NIGHT, name: 'whoosh' }, { t: 9.2, name: 'magic', p: .8 },
    { t: TWIST, name: 'tiptoe' }, { t: 11.0, name: 'zip', p: 1.5 }, { t: 11.4, name: 'bloop_up' }, { t: 11.8, name: 'tiptoe' },
    { t: WAKE, name: 'ding', p: .8 }, { t: WAKE + .2, name: 'boing', p: .6 }, { t: 13.0, name: 'trombone' }, { t: 13.6, name: 'rimshot' },
  ];
  const music = { style: 'quirky', bpm: 112, seed: 31, sections: [{ t0: 0, t1: BO, gain: .8 }, { t0: BO, t1: YANK, style: 'sneaky', gain: .6 }, { t0: YANK, t1: NIGHT, style: 'bouncy', gain: .9 }, { t0: NIGHT, t1: TWIST, style: 'sneaky', gain: .4 }, { t0: TWIST, t1: WAKE, style: 'sneaky', gain: .55 }, { t0: WAKE, t1: DUR, style: 'bouncy', gain: .85 }] };
  const GY = 1450, DOOR = 230, KX = DOOR + 105, KY = 1250 - 380;

  function day(ctx, t) {
    const open = t >= YANK - .2 && t < NIGHT;
    bgRoom(ctx, { wall: '#ffb347', wall2: '#f5a536', floor: '#c98a5b', floorY: 1250, window: 860 });
    if (open) { rr(ctx, DOOR - 150, 490, 300, 760, [14, 14, 0, 0]); ctx.fillStyle = '#2b2842'; ctx.fill(); drawChar(ctx, 'mom', { x: DOOR, y: 1500, s: .75, look: [1, .3] }); }
    else { rr(ctx, DOOR - 150, 490, 300, 760, [14, 14, 0, 0]); inkFill(ctx, '#8a5a3b', 12); ell(ctx, KX, KY, 18, 18); inkFill(ctx, '#ffd23f', 7); }
    const px = 600;
    const tied = t >= 4.6 && t < YANK;
    // string from the tooth to the door handle
    if (tied) { ctx.beginPath(); ctx.moveTo(px - 40, GY - 120); ctx.quadraticCurveTo((px + KX) / 2, GY - 40 + Math.sin(t * 3) * 10, KX, KY); inkLine(ctx, 4, '#f4efe2'); }
    // the tooth flies out and lands on the floor
    if (t >= YANK && t < NIGHT) { const k = prog(t, YANK, YANK + .5); emo(ctx, '🦷', lerp(px - 40, 380, k), lerp(GY - 120, 1470, k) - Math.sin(k * Math.PI) * 260, 70, k * 6); }
    let expr = 'nervous', hl = [-140, -120], hr = [140, -120], held = null;
    if (t < APPLE) { hr = [170, -220]; expr = 'nervous'; }
    else if (t < BO) { expr = t < 2.6 ? 'focus' : 'meh'; hl = [-90, -80]; hr = [90, -80]; held = (c) => emo(c, '🍎', 0, -40, 100); }
    else if (t < YANK) { expr = t < 4.6 ? 'nervous' : 'nervous'; hl = [-160, -260]; hr = [160, -260]; }
    else { expr = t < YANK + .5 ? 'shock' : 'joy'; hl = t < YANK + .5 ? [-200, -330] : [-180, -300]; hr = t < YANK + .5 ? [200, -330] : [180, -300]; }
    drawChar(ctx, 'pip', { x: px + (t >= YANK && t < YANK + .3 ? -40 : 0), y: GY, s: 1.0, expr, look: t >= BO && t < YANK ? [1, .1] : [0, 0], mouth: talk('pip'), sweat: t >= 4.6 && t < YANK ? 1 : 0, hl, hr, held });
    if (t < APPLE) for (let i = 0; i < 2; i++) emo(ctx, '〰️', px + 120 + i * 30, GY - 250 + Math.sin(t * 20 + i) * 6, 36);
    const bx = keys(t, [[BO, 1200], [BO + .5, 880, E.out]]);
    if (t >= BO) drawChar(ctx, 'bo', { x: bx, y: GY, s: .95, expr: t >= YANK ? 'laugh' : 'smug', look: [-1, 0], mouth: talk('bo'), hl: t >= YANK + .5 ? [-200, -380] : [-150, -150], hr: t >= YANK + .5 ? [200, -380] : [150, -150] });
    if (t >= YANK && t < YANK + .4) burst(ctx, KX, KY, 120 * pop(t, YANK, .15), '#ffe14d', 9);
    if (t >= 7.6 && t < NIGHT) { const p = pop(t, 7.6, .3); ctx.save(); ctx.translate(600, 800); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -190, -56, 380, 112, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, 'GAP SMILE 😁', 0, 4, 56, { stroke: 10 }); ctx.restore(); }
    drawBubbles(ctx);
  }

  function night(ctx, t) {
    bgRoom(ctx, { wall: '#3b3a7a', wall2: '#34336e', floor: '#7a5a46', floorY: 1250, window: 860, night: true });
    // bed with a pillow on the left
    rr(ctx, 160, 1260, 760, 150, 16); inkFill(ctx, '#6a5ae0', 10);
    rr(ctx, 140, 1120, 40, 300, 10); inkFill(ctx, '#8a5a3b', 8);
    const taken = t >= 11.0, fish = t >= 11.4;
    rr(ctx, 200, 1180, 210, 90, 40); inkFill(ctx, '#f4efe2', 8);
    if (!taken) { ctx.save(); ctx.globalAlpha = .5 + .5 * Math.sin(t * 6); ell(ctx, 300, 1275, 50, 30); ctx.fillStyle = '#fff6c9'; ctx.fill(); ctx.restore(); emo(ctx, '🦷', 300, 1275, 56); }
    if (fish) emo(ctx, '🐟', 300, 1272, 64);
    const woke = t >= WAKE;
    drawChar(ctx, 'pip', { x: 560, y: 1430, s: .95, noFeet: true, expr: woke ? (t >= 13.0 ? 'cry' : 'shock') : 'sleepy', look: woke ? [-1, .4] : [0, 0], mouth: talk('pip'), hl: woke ? [-200, -320] : [-120, -90], hr: woke ? [200, -320] : [120, -90] });
    rr(ctx, 380, 1340, 520, 110, 20); inkFill(ctx, '#ff9fc6', 8);
    if (!woke) for (let i = 0; i < 2; i++) { const k = ((t - NIGHT) * .5 + i / 2) % 1; emo(ctx, '💤', 640 + k * 90, 1080 - k * 140, 44, 0, 1 - k); }
    // Mochi tiptoes in from the right, takes the tooth, leaves a fish, tiptoes out
    if (t >= TWIST) {
      let mx, mex = 'evil';
      if (t < 11.0) mx = lerp(1060, 380, E.out(prog(t, TWIST, 11.0)));
      else if (t < 11.8) mx = 380;
      else { mx = lerp(380, 920, prog(t, 11.8, WAKE + .4)); mex = 'smug'; }
      drawChar(ctx, 'mochi', { x: mx, y: 1500, s: .7, expr: mex, look: t < 11.8 ? [-1, .3] : [1, 0], step: (t < 11.0 || t >= 11.8) ? t * 4 : 0,
        hl: t >= 10.8 && t < 11.2 ? [-160, -60] : [-120, -60], hr: t >= 11.0 ? [100, -260] : [120, -60], held: t >= 11.0 ? (c, a, b) => emo(c, '🦷', b[0], b[1] - 50, 60) : null });
    }
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep31', title: 'When you have a WOBBLY tooth 🦷', duration: DUR, thumbT: 7.9, lines, sfx, music,
    draw(ctx, t) {
      cam(ctx, { z: 1.22, x: 560, y: 1110, shake: t >= YANK && t < YANK + .2 ? 14 : 0 }, () => (t < NIGHT ? day : night)(ctx, t));
      if (t < TWIST) caption(ctx, 'When you have a *WOBBLY* tooth 🦷', 0.0, 250, 92, TWIST);
      else caption(ctx, 'Meanwhile... *MOCHI* 😼', TWIST, 250, 92);
      whipe(ctx, prog(t, NIGHT - .18, NIGHT + .18), INK);
    } };
})();
