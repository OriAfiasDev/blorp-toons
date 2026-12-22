// EP23 — When you find the HIDDEN presents 🎁 (F1 holidays / home)
// Pip tiptoes to the closet, finds the hidden presents and shakes one. Mom's shadow rises at the door, so Pip
// sticks a bow on his head and freezes like a present until she leaves... then the biggest box wobbles open and
// Mochi pops out, already wearing a bow and hugging her own present.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const OPEN = 1.4, SHAKE = 3.0, MOM = 5.2, FREEZE = 5.8, LEAVE = 8.4, TWIST = 9.8, DUR = 14.0;
  const lines = [
    L('pip', 0.4, .5, 'whisper'),
    L('pip', OPEN + .2, .8, 'joy', { text: '🎁😍', x: 380, y: 760, w: 220, h: 160, tx: 500, ty: 940 }),
    L('pip', SHAKE + .6, .7, 'laugh'),
    L('mom', MOM + .2, .9, 'talk', { text: '❓', x: 300, y: 720, w: 180, h: 160, tx: 230, ty: 900 }),
    L('pip', MOM + .1, .4, 'shock'),
    L('pip', LEAVE + .3, .6, 'happy'),
    L('mochi', TWIST + .5, .7, 'meow', { text: '🎀😼', x: 620, y: 640, w: 220, h: 160, tx: 840, ty: 800 }),
    L('pip', 11.0, .6, 'shock'),
    L('pip', 12.2, .9, 'laugh'),
  ];
  const sfx = [
    ...[0.2, 0.6, 1.0].map(t => ({ t, name: 'tiptoe' })), { t: OPEN - .1, name: 'creak' }, { t: OPEN + .1, name: 'magic' }, { t: OPEN + .3, name: 'sparkle' },
    { t: SHAKE, name: 'boing', p: 1.3 }, ...[3.3, 3.55, 3.8, 4.05, 4.3].map(t => ({ t, name: 'clicks', dur: .15 })),
    { t: MOM, name: 'creak', p: .8 }, { t: MOM + .1, name: 'stamp' }, { t: FREEZE, name: 'zip', p: 1.6 }, { t: FREEZE + .2, name: 'pop' },
    { t: 6.6, name: 'tick' }, { t: 7.0, name: 'tick' }, { t: 7.4, name: 'tick' }, { t: 7.8, name: 'tick' },
    { t: LEAVE, name: 'bloop_down' }, { t: LEAVE + .4, name: 'whoosh', p: .7 },
    { t: TWIST, name: 'boing', p: .7 }, { t: TWIST + .4, name: 'boing', p: .9 }, { t: TWIST + .8, name: 'pop', p: .8 }, { t: TWIST + .9, name: 'sparkle' }, { t: 11.0, name: 'ding' }, { t: 13.4, name: 'rimshot' },
  ];
  const music = { style: 'sneaky', bpm: 112, seed: 23, sections: [{ t0: 0, t1: OPEN, gain: .7 }, { t0: OPEN, t1: MOM, style: 'bouncy', gain: .85 }, { t0: MOM, t1: LEAVE, style: 'sneaky', gain: .55 }, { t0: LEAVE, t1: TWIST, gain: .7 }, { t0: TWIST, t1: DUR, style: 'quirky', gain: .85 }] };
  const GY = 1450, CL = 600, CR = 1040; // closet edges

  function gift(ctx, x, w, h, col, rib, t0 = 0, t = 0) {
    const y = 1250 - h; rr(ctx, x - w / 2, y, w, h, 10); inkFill(ctx, col, 8);
    ctx.fillStyle = rib; ctx.fillRect(x - 14, y + 4, 28, h - 8); ctx.fillRect(x - w / 2 + 4, y + h * .42, w - 8, 24);
    rr(ctx, x - w / 2, y, w, h, 10); inkLine(ctx, 8);
  }
  function bow(c, x, y, s = 1, col = '#ff3d5a') {
    c.save(); c.translate(x, y); c.scale(s, s);
    for (const d of [-1, 1]) { c.save(); c.rotate(d * .5); ell(c, d * 46, 0, 50, 28); inkFill(c, col, 7); c.restore(); }
    ell(c, 0, 0, 20, 20); inkFill(c, col, 7); c.restore();
  }
  function room(ctx, t) {
    bgRoom(ctx, { wall: '#c9b8ff', wall2: '#bba8f7', floor: '#c98a5b', floorY: 1250 });
    // closet: dark inside, doors swing open at OPEN
    rr(ctx, CL, 620, CR - CL, 630, 14); inkFill(ctx, '#3b3758', 10);
    const k = E.out(prog(t, OPEN, OPEN + .4));
    if (k > 0) { const g = ctx.createRadialGradient(820, 1060, 20, 820, 1060, 420); g.addColorStop(0, `rgba(255,230,140,${.55 * k})`); g.addColorStop(1, 'rgba(255,230,140,0)'); ctx.fillStyle = g; ctx.fillRect(CL, 620, CR - CL, 630); }
    rr(ctx, CL + 20, 700, CR - CL - 40, 14, 6); ctx.fillStyle = '#8a5a3b'; ctx.fill(); // rail
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(660 + i * 100, 712); ctx.lineTo(640 + i * 100, 760); ctx.lineTo(700 + i * 100, 760); inkLine(ctx, 5, '#c9c4e0'); }
    if (k > 0) {
      gift(ctx, 700, 150, 150, '#2bd47d', '#ffe14d');
      gift(ctx, 760, 110, 100, '#ff5fa2', '#fff');
      for (let i = 0; i < 5; i++) emo(ctx, '✨', 660 + hash(i) * 340, 820 + hash(i + 4) * 200 + Math.sin(t * 5 + i) * 14, 40, 0, .6 + .4 * k);
    }
    for (const d of [-1, 1]) { // doors
      const ang = k * 1.25; const hx = d < 0 ? CL : CR;
      ctx.save(); ctx.translate(hx, 620); ctx.transform(Math.cos(ang), 0, 0, 1, 0, 0); rr(ctx, d < 0 ? 0 : -(CR - CL) / 2, 0, (CR - CL) / 2, 630, 10); inkFill(ctx, '#f4e1c1', 9); ctx.restore();
    }
  }
  function bigBox(ctx, t) {
    if (t < OPEN) return;
    const wob = t >= TWIST && t < TWIST + .8 ? Math.sin(t * 40) * .05 : 0;
    ctx.save(); ctx.translate(930, 1250); ctx.rotate(wob); ctx.translate(-930, -1250);
    rr(ctx, 830, 1040, 200, 210, 10); inkFill(ctx, '#3a86ff', 8); ctx.fillStyle = '#ff3d5a'; ctx.fillRect(916, 1044, 28, 202);
    rr(ctx, 830, 1040, 200, 210, 10); inkLine(ctx, 8);
    // lid: on the box, then flies up at the twist
    const up = t >= TWIST + .8 ? E.out(prog(t, TWIST + .8, TWIST + 1.2)) : 0;
    ctx.save(); ctx.translate(930 + up * 90, 1030 - up * 300); ctx.rotate(up * .8); rr(ctx, -112, -26, 224, 40, 8); inkFill(ctx, '#3a86ff', 8); ctx.fillStyle = '#ff3d5a'; ctx.fillRect(-14, -22, 28, 32); if (!up) bow(ctx, 0, -30, .8); ctx.restore();
    ctx.restore();
  }

  function scene(ctx, t) {
    room(ctx, t);
    // Mochi pops out of the big box: drawn before the box front so the box hides her feet
    if (t >= TWIST + .8) {
      const p = E.back(prog(t, TWIST + .8, TWIST + 1.2));
      drawChar(ctx, 'mochi', { x: 930, y: lerp(1260, 1060, p), s: .8, expr: t >= 11.4 ? 'smug' : 'joy', look: [-1, .3], noShadow: true,
        held: (c) => bow(c, 0, -250, .9, '#ffe14d') });
      emo(ctx, '🐟', 1010, 960, 60, Math.sin(t * 4) * .2);
    }
    bigBox(ctx, t);
    // Pip: tiptoe in, open, shake a present, freeze as a "present", relax, then laugh at Mochi
    const frozen = t >= FREEZE && t < LEAVE;
    const x = keys(t, [[0, 200], [OPEN, 470, E.out]]);
    let expr = t < OPEN ? 'focus' : t < SHAKE ? 'joy' : t < MOM ? 'smug' : t < FREEZE ? 'shock' : frozen ? 'meh' : t < TWIST ? 'happy' : t < 12.0 ? 'shock' : 'laugh';
    const shaking = t >= SHAKE && t < MOM;
    const hl = frozen ? [-120, -60] : shaking ? [120, -230] : [-140, -120], hr = frozen ? [120, -60] : shaking ? [240, -230] : (t >= 12.0 ? [190, -320] : [140, -120]);
    drawChar(ctx, 'pip', { x: frozen ? 560 : x, y: frozen ? GY - 10 : GY, s: 1.0, expr, look: t >= TWIST ? [1, -.4] : (t >= MOM && t < LEAVE ? [-1, 0] : [1, -.2]), mouth: talk('pip'),
      step: t < OPEN ? t * 3 : 0, sweat: t >= MOM && t < LEAVE + .6 ? 1 : 0, squash: frozen ? .06 : 0, tilt: shaking ? Math.sin(t * 30) * .05 : 0,
      held: (c, a, b) => {
        if (shaking) { c.save(); c.translate((a[0] + b[0]) / 2 + Math.sin(t * 30) * 12, -235); rr(c, -60, -50, 120, 100, 8); inkFill(c, '#ffe14d', 7); c.fillStyle = '#ff3d5a'; c.fillRect(-10, -46, 20, 92); rr(c, -60, -50, 120, 100, 8); inkLine(c, 7); c.restore(); }
        if (frozen || (t >= LEAVE && t < TWIST)) bow(c, 0, -360, 1.1);
      } });
    if (shaking) for (let i = 0; i < 3; i++) emo(ctx, '🎵', 560 + i * 70, 1000 - ((t - SHAKE + i * .3) * 150 % 180), 44);
    // Mom's shadow at the door on the left
    if (t >= MOM && t < LEAVE + .6) drawChar(ctx, 'mom', { x: 210, y: t < LEAVE ? keys(t, [[MOM, 2400], [MOM + .35, 1500, E.out]]) : lerp(1500, 2500, E.in(prog(t, LEAVE, LEAVE + .6))), s: .85, look: [1, .3] });
    if (t >= MOM && t < MOM + .6) mark(ctx, '!', 560, 940, 110, MOM, '#ffe14d', .15);
    if (t >= FREEZE + .2 && t < LEAVE) { const p = pop(t, FREEZE + .2, .3); ctx.save(); ctx.translate(560, 820); ctx.scale(p, p); ctx.rotate(-.05); rr(ctx, -190, -50, 380, 100, 26); inkFill(ctx, '#2b2842', 8); txt(ctx, "I'M A GIFT 🎁", 0, 4, 52, { stroke: 9 }); ctx.restore(); }
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep23', title: 'When you find the HIDDEN presents 🎁', duration: DUR, thumbT: 6.8, lines, sfx, music,
    draw(ctx, t) {
      const kz = E.out(prog(t, TWIST, TWIST + .5));
      const z = lerp(1.3, 1.36, kz), x = lerp(570, 720, kz), y = lerp(1150, 1090, kz);
      cam(ctx, { z, x, y, shake: t >= MOM && t < MOM + .2 ? 12 : 0 }, () => scene(ctx, t));
      if (t < TWIST) caption(ctx, 'When you find the *HIDDEN* presents 🎁', 0.0, 250, 88, TWIST);
      else caption(ctx, "Who's in the *BIG BOX?!* 😼", TWIST, 250, 92);
    } };
})();
