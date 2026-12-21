// EP22 — When you smell COOKIES in the oven (F1 home / food)
// A cookie smell drifts in, Pip and Bo float after it like in old cartoons, Mom's shadow blocks the oven
// ("after dinner"), they drop to the floor and wait... and Mochi is already on the fridge with a cookie.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const SMELL = 1.2, FLOAT = 2.2, ARRIVE = 5.4, MOM = 5.8, DROP = 6.8, WAIT = 7.6, TWIST = 9.8, DUR = 14.0;
  const lines = [
    L('pip', 0.3, .6, 'happy'),
    L('pip', FLOAT - .2, .8, 'happy', { text: '🍪😍', x: 300, y: 780, w: 220, h: 160, tx: 380, ty: 960 }),
    L('bo', FLOAT + .1, .7, 'happy'),
    L('mom', MOM + .3, 1.0, 'talk', { text: '🍽️➡️🍪', x: 560, y: 760, w: 260, h: 170, tx: 760, ty: 940 }),
    L('pip', DROP + .1, .6, 'sad'), L('bo', DROP + .15, .5, 'sad'),
    L('pip', 8.6, .6, 'sad'),
    L('mochi', TWIST + .6, .7, 'purr', { text: '🍪😋', x: 640, y: 640, w: 220, h: 160, tx: 840, ty: 760 }),
    L('pip', 12.2, .9, 'cry'),
  ];
  const sfx = [
    { t: 0.0, name: 'clicks', dur: .8 }, { t: SMELL, name: 'magic', p: .8 }, { t: 1.8, name: 'sparkle' }, { t: FLOAT, name: 'bloop_up' }, { t: FLOAT + .3, name: 'magic' },
    { t: ARRIVE, name: 'ding' }, { t: MOM, name: 'creak' }, { t: MOM + .1, name: 'stamp' }, { t: DROP, name: 'bloop_down' }, { t: DROP + .3, name: 'thud' },
    { t: WAIT, name: 'tick' }, { t: 8.0, name: 'tick' }, { t: 8.4, name: 'tick' }, { t: 8.8, name: 'tick' }, { t: 9.2, name: 'tick' },
    { t: TWIST, name: 'whoosh' }, { t: TWIST + .4, name: 'gulp' }, { t: 10.9, name: 'gulp' }, { t: 11.4, name: 'sparkle' }, { t: 12.2, name: 'trombone' }, { t: 13.4, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 116, seed: 22, sections: [{ t0: 0, t1: SMELL, gain: .7 }, { t0: SMELL, t1: MOM, style: 'quirky', gain: .85 }, { t0: MOM, t1: TWIST, style: 'sneaky', gain: .6 }, { t0: TWIST, t1: DUR, gain: .85 }] };
  const GY = 1450, OX = 860, OY = 1250; // oven

  function room(ctx, t) {
    bgRoom(ctx, { wall: '#9be3c3', wall2: '#8fd8b6', floor: '#f6d6a8', floorY: 1250 });
    // living room rug on the left, kitchen on the right: fridge + oven with a glowing window
    ell(ctx, 300, 1520, 260, 60); inkFill(ctx, '#ff9fc6', 8);
    rr(ctx, 800, 760, 240, 490, 24); inkFill(ctx, '#e8eef5', 10); rr(ctx, 1010, 860, 14, 100, 6); inkFill(ctx, '#b8c2cc', 5); ctx.beginPath(); ctx.moveTo(800, 960); ctx.lineTo(1040, 960); inkLine(ctx, 6, 'rgba(27,21,48,.3)');
    rr(ctx, 560, 940, 220, 310, 16); inkFill(ctx, '#3b3758', 10); rr(ctx, 590, 1040, 160, 120, 12); ctx.fillStyle = '#ffb347'; ctx.fill(); rr(ctx, 590, 1040, 160, 120, 12); inkLine(ctx, 6);
    for (let i = 0; i < 4; i++) { ell(ctx, 605 + i * 38, 990, 12, 12); inkFill(ctx, '#ff6b81', 5); }
    emo(ctx, '🍪', 640, 1100, 46); emo(ctx, '🍪', 700, 1110, 46);
  }
  function scent(ctx, t) {
    if (t < SMELL || t >= DROP) return;
    const k = Math.min(1, (t - SMELL) / 1.0);
    ctx.save(); ctx.globalAlpha *= .85; ctx.beginPath();
    for (let i = 0; i <= 40; i++) { const u = i / 40 * k, x = lerp(660, 260, u), y = 1020 - Math.sin(u * Math.PI) * 120 + Math.sin(u * 14 + t * 4) * 30; ctx[i ? 'lineTo' : 'moveTo'](x, y); }
    ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(255,214,150,.85)'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
    for (let i = 0; i < 3; i++) { const u = ((t * .4 + i / 3) % 1) * k; emo(ctx, '🍪', lerp(660, 260, u), 980 - Math.sin(u * Math.PI) * 120, 40); }
  }

  function scene(ctx, t) {
    room(ctx, t);
    scent(ctx, t);
    const lift = t < FLOAT ? 0 : t < ARRIVE ? E.out(prog(t, FLOAT, FLOAT + 1)) * 160 + Math.sin(t * 4) * 12 : (t < DROP ? 160 : 0);
    const k = prog(t, FLOAT + .3, ARRIVE);
    const fall = t >= DROP && t < DROP + .35 ? (1 - prog(t, DROP, DROP + .35)) * 160 : 0;
    const sitting = t >= DROP + .35;
    for (const [who, x0, x1, s, dy] of [['bo', 360, 420, .85, 0], ['pip', 200, 270, 1.0, 20]]) {
      const x = t < FLOAT ? x0 : lerp(x0, x1, E.inOut(k));
      const expr = t < SMELL ? 'happy' : t < MOM ? 'joy' : t < DROP ? 'shock' : (t >= 12.0 && who === 'pip' ? 'cry' : (t >= TWIST + .4 ? 'shock' : 'sad'));
      drawChar(ctx, who, { x, y: GY + dy - lift - fall, s, expr, look: t >= TWIST + .4 ? [1, -1] : (t < MOM ? [1, -.2] : [1, -.4]), mouth: talk(who),
        tilt: t >= FLOAT && t < DROP ? -.18 + Math.sin(t * 3) * .05 : 0, noShadow: lift > 10, squash: t >= DROP + .35 && t < DROP + .5 ? .15 : 0,
        hl: t >= FLOAT && t < MOM ? [-170, -120] : (sitting ? [-140, -60] : [-140, -120]), hr: t >= FLOAT && t < MOM ? [190, -160] : (sitting ? [140, -60] : [140, -120]),
        held: t < SMELL && who === 'pip' ? (c, a, b) => controller(c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 8, .8, 0) : null });
      if (t >= SMELL + .5 && t < FLOAT + .3) emo(ctx, '👃', x + 20, GY + dy - 170 * s, 40, 0, .9);
    }
    // Mom rises in front of the oven
    if (t >= MOM) drawChar(ctx, 'mom', { x: 760, y: keys(t, [[MOM, 2400], [MOM + .35, 1500, E.out]]), s: .85, look: [-1, .3] });
    if (t >= MOM && t < MOM + .6) mark(ctx, '!', 380, 960, 110, MOM, '#ffe14d', .15);
    if (t >= WAIT && t < TWIST) { const p = pop(t, WAIT, .3); ctx.save(); ctx.translate(320, 1000); ctx.scale(p, p); emo(ctx, '⏰', 0, 0, 110, Math.sin(t * 20) * .15); ctx.restore(); }
    // Mochi on top of the fridge with a cookie
    if (t >= TWIST) {
      drawChar(ctx, 'mochi', { x: 920, y: 760, s: .8, expr: t >= 11.2 ? 'smug' : 'happy', look: [-1, .5], noShadow: true, squash: Math.sin(t * 10) > .7 ? .05 : 0 });
      emo(ctx, '🍪', 840, 670, 80, Math.sin(t * 3) * .2);
      for (let i = 0; i < 4; i++) { const y = 720 + ((t * 300 + i * 90) % 500); emo(ctx, '🟫', 850 + hash(i) * 60, y, 18); }
    }
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep22', title: 'When you smell COOKIES in the oven 🍪', duration: DUR, thumbT: 3.6, lines, sfx, music,
    draw(ctx, t) {
      const z = t >= TWIST ? lerp(1.2, 1.3, E.out(prog(t, TWIST, TWIST + .5))) : 1.2;
      const x = t >= TWIST ? lerp(540, 760, E.out(prog(t, TWIST, TWIST + .5))) : 540, y = t >= TWIST ? lerp(1120, 1020, E.out(prog(t, TWIST, TWIST + .5))) : 1120;
      cam(ctx, { z, x, y, shake: t >= DROP + .35 && t < DROP + .55 ? 14 : 0 }, () => scene(ctx, t));
      if (t < TWIST) caption(ctx, 'When you smell *COOKIES* in the oven 🍪', 0.0, 250, 88, TWIST);
      else caption(ctx, 'Meanwhile... *MOCHI* 😼', TWIST, 250, 92);
    } };
})();
