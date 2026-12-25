// EP29 — When you find your OLD TOYS while cleaning 🧸 (F1 home / siblings)
// Mom says clean your room. Pip opens the toy box and finds an old robot, a race car, a dino and his teddy, plays
// with each one, and the room gets messier and messier. Mom's shadow comes back, Pip speed-cleans everything into
// the box... and then Mochi pops out of the box and throws all the toys out again.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const START = 1.4, MOM2 = 7.6, SPEED = 8.8, CLEAN = 9.8, TWIST = 10.4, DUR = 14.0;
  const lines = [
    L('mom', 0.2, .8, 'talk', { text: '🧹❗', x: 300, y: 760, w: 200, h: 160, tx: 230, ty: 920 }),
    L('pip', 1.1, .5, 'meh'),
    L('pip', 2.5, .6, 'joy'), L('pip', 3.7, .5, 'laugh'), L('pip', 4.9, .6, 'laugh'), L('pip', 6.0, .8, 'happy', { text: '🧸💖', x: 520, y: 780, w: 200, h: 160, tx: 560, ty: 960 }),
    L('mom', MOM2 + .3, .7, 'talk'), L('pip', MOM2 + .2, .4, 'shock'),
    L('pip', CLEAN + .1, .5, 'nervous'),
    L('mochi', TWIST + .5, .6, 'meow'), L('pip', 11.4, .5, 'shock'), L('pip', 12.2, 1.0, 'cry'),
  ];
  const sfx = [
    { t: 0.0, name: 'creak' }, { t: 0.2, name: 'stamp' }, { t: 1.0, name: 'bloop_down' },
    { t: 2.4, name: 'sparkle' }, { t: 2.6, name: 'zip', p: 1.2 }, { t: 3.6, name: 'zoom', p: 1.3 }, { t: 4.8, name: 'boing', p: .7 }, { t: 5.2, name: 'pop' }, { t: 6.0, name: 'magic' }, { t: 6.6, name: 'crickets', dur: .8 },
    { t: MOM2, name: 'creak', p: .8 }, { t: MOM2 + .1, name: 'stamp' }, { t: SPEED, name: 'whoosh' }, ...[9.0, 9.15, 9.3, 9.45, 9.6].map(t => ({ t, name: 'pop', p: 1.4 })), { t: CLEAN, name: 'ding' }, { t: CLEAN + .1, name: 'sparkle' },
    { t: TWIST, name: 'boing', p: .8 }, { t: TWIST + .4, name: 'pop' }, ...[10.9, 11.1, 11.3, 11.5].map(t => ({ t, name: 'zip', p: 1.5 })), { t: 12.2, name: 'trombone' }, { t: 13.4, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 118, seed: 29, sections: [{ t0: 0, t1: START, style: 'sneaky', gain: .6 }, { t0: START, t1: MOM2, gain: .85 }, { t0: MOM2, t1: SPEED, style: 'sneaky', gain: .55 }, { t0: SPEED, t1: TWIST, tempo: 1.6, gain: .85 }, { t0: TWIST, t1: DUR, style: 'quirky', gain: .85 }] };
  const GY = 1450, BX = 790, BY = 1250;
  const TOYS = [['🤖', 2.4, 220, 1320], ['🚗', 3.6, 330, 1480], ['🦖', 4.8, 900, 1470], ['🧸', 6.0, 0, 0], ['🎈', 5.4, 260, 1100], ['🪀', 5.8, 960, 1150], ['🧩', 6.4, 640, 1500], ['🏀', 6.8, 160, 1440]];

  function room(ctx) {
    bgRoom(ctx, { wall: '#2bd47d', wall2: '#25c171', floor: '#c98a5b', floorY: 1250, window: 820, poster: 230 });
  }
  function toyBox(ctx, t, wob) {
    ctx.save(); ctx.translate(BX, BY); ctx.rotate(wob);
    rr(ctx, -130, -150, 260, 150, 12); inkFill(ctx, '#3a86ff', 9); txt(ctx, 'TOYS', 0, -76, 46, { stroke: 0, col: '#fff' });
    ctx.restore();
  }

  function scene(ctx, t) {
    room(ctx);
    const clean = t >= CLEAN && t < TWIST + .6;
    const sweep = t >= SPEED && t < CLEAN ? prog(t, SPEED, CLEAN) : 0;
    const wob = t >= TWIST && t < TWIST + .5 ? Math.sin(t * 40) * .08 : 0;
    // toys come out one by one and land around the room; speed-clean pulls them back into the box; Mochi throws them out
    for (const [e, t0, x, y] of TOYS) {
      if (!x || t < t0) continue;
      let px = x, py = y;
      if (t < t0 + .4) { const k = prog(t, t0, t0 + .4); px = lerp(BX, x, k); py = lerp(BY - 150, y, k) - Math.sin(k * Math.PI) * 220; }
      if (t >= SPEED) { const k = Math.min(1, sweep * 1.2); px = lerp(x, BX, k); py = lerp(y, BY - 120, k); if (k >= 1 && t < TWIST + .6) continue; }
      if (t >= TWIST + .6) { const k = prog(t, TWIST + .6 + hash(px) * .3, TWIST + 1.1 + hash(px) * .3); px = lerp(BX, x, k); py = lerp(BY - 150, y, k) - Math.sin(k * Math.PI) * 260; }
      emo(ctx, e, px, py, 90, Math.sin(t * 3 + x) * .1);
    }
    toyBox(ctx, t, wob);
    if (t >= TWIST + .4) { const p = E.back(prog(t, TWIST + .4, TWIST + .8)); drawChar(ctx, 'mochi', { x: BX, y: lerp(BY + 40, BY - 110, p), s: .75, expr: t >= 11.6 ? 'smug' : 'evil', look: [-1, .3], noShadow: true, hl: [-160, -200], hr: [160, -200] });
      toyBox(ctx, t, 0); }
    // Pip
    const playing = t >= 2.4 && t < MOM2;
    let expr = t < START ? 'meh' : t < 2.4 ? 'focus' : playing ? (t >= 6.0 ? 'happy' : 'laugh') : t < SPEED ? 'shock' : t < CLEAN ? 'focus' : clean ? 'nervous' : t < 12.0 ? 'shock' : 'cry';
    const x = sweep ? lerp(480, 600, Math.sin(sweep * Math.PI)) : 480;
    let held = null, hl = [-140, -120], hr = [140, -120];
    if (playing) {
      const cur = TOYS.filter(([, t0, tx]) => tx === 0 ? t >= t0 : (t >= t0 && t < t0 + 1.2)).pop();
      if (cur && (cur[2] === 0 || t < cur[1] + 1.2)) { hl = [-70, -300]; hr = [70, -300]; held = (c) => emo(c, cur[0], 0, -390, 100, Math.sin(t * 6) * .2); }
    }
    if (t >= 6.0 && t < MOM2) { hl = [-120, -160]; hr = [120, -160]; held = (c) => emo(c, '🧸', 0, -150, 120); }
    drawChar(ctx, 'pip', { x, y: GY, s: 1.0, expr, look: t < START || (t >= MOM2 && t < SPEED) ? [-1, 0] : [1, .2], mouth: talk('pip'), sweat: clean || (t >= MOM2 && t < CLEAN) ? 1 : 0,
      step: sweep ? t * 6 : 0, tilt: sweep ? .15 : 0, hl, hr, held });
    if (sweep) speedLines(ctx, 1150, 1500, 1, t);
    // Mom's shadow at the door, twice
    const momIn = (t < 1.2) || (t >= MOM2 && t < CLEAN + .4);
    if (momIn) { const t0 = t < 1.2 ? 0 : MOM2; drawChar(ctx, 'mom', { x: 150, y: keys(t, [[t0, 2400], [t0 + .35, 1500, E.out]]), s: .85, look: [1, .3] }); }
    if (t >= MOM2 && t < MOM2 + .6) mark(ctx, '!', 480, 940, 110, MOM2, '#ffe14d', .15);
    if (t >= 6.4 && t < MOM2) { const p = pop(t, 6.4, .3); ctx.save(); ctx.translate(560, 780); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -220, -56, 440, 112, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, 'MESSIER?! 😅', 0, 4, 58, { stroke: 10 }); ctx.restore(); }
    if (clean) for (let i = 0; i < 4; i++) emo(ctx, '✨', 300 + i * 160, 1200 + Math.sin(t * 8 + i) * 20, 50);
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep29', title: 'When you find your OLD TOYS while cleaning 🧸', duration: DUR, thumbT: 6.9, lines, sfx, music,
    draw(ctx, t) {
      cam(ctx, { z: 1.22, x: 560, y: 1110, shake: t >= MOM2 && t < MOM2 + .2 ? 12 : 0 }, () => scene(ctx, t));
      if (t < TWIST) caption(ctx, 'When you find your *OLD TOYS* while cleaning 🧸', 0.0, 250, 84, TWIST);
      else caption(ctx, 'Meanwhile... *MOCHI* 😼', TWIST, 250, 92);
    } };
})();
