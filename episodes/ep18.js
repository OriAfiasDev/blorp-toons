// EP18 — When you hear MOM'S CAR outside (F1 home / speed-clean panic)
// The living room is a mess, headlights sweep the window, Pip and Bo clean at 10x speed by stuffing
// everything into the closet, then sit like angels with books. Mom walks in, smiles... and Mochi opens the closet.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const CAR = 1.5, FREEZE = 2.0, CLEAN = 2.6, SHUT = 7.6, SIT = 8.0, MOM = 8.8, TWIST = 10.4, OPEN = 11.0, MAD = 11.7, DUR = 15.0;
  const lines = [
    L('pip', 0.3, .7, 'laugh'),
    L('bo', 0.9, .6, 'laugh'),
    L('pip', FREEZE + .05, .6, 'shock', { text: '🚗‼️', x: 300, y: 860, w: 220, h: 160, tx: 420, ty: 1080 }),
    L('bo', CLEAN + .1, .6, 'scream'),
    L('bo', SHUT + .1, .5, 'talk'),
    L('mom', MOM + .6, .9, 'happy', { text: '😊👍', x: 640, y: 780, w: 240, h: 170, tx: 860, ty: 980 }),
    L('pip', TWIST + .2, .5, 'shock'),
    L('mom', MAD, .9, 'angry', { text: '😤❗', x: 640, y: 780, w: 240, h: 170, tx: 860, ty: 980 }),
    L('mochi', 12.6, .7, 'purr', { text: '😇', x: 200, y: 1250, w: 200, h: 160, tx: 300, ty: 1430 }),
    L('pip', 13.5, 1.1, 'cry'),
  ];
  const sfx = [
    { t: 0.0, name: 'clicks', dur: 1.2 }, { t: CAR, name: 'honk' }, { t: CAR + .1, name: 'whoosh', p: .7 },
    { t: FREEZE, name: 'scratch' }, { t: FREEZE + .1, name: 'stamp' }, { t: CLEAN - .1, name: 'rewind' },
    ...Array.from({ length: 14 }, (_, i) => ({ t: CLEAN + .2 + i * .34, name: i % 2 ? 'zip' : 'whoosh', p: 1.2 + (i % 3) * .15 })),
    { t: SHUT, name: 'slam' }, { t: SHUT + .15, name: 'sparkle' }, { t: SIT, name: 'boing', p: 1.3 }, { t: SIT + .3, name: 'magic' },
    { t: MOM, name: 'creak' }, { t: MOM + .2, name: 'tiptoe' }, { t: TWIST, name: 'tiptoe', p: 1.2 }, { t: TWIST + .4, name: 'scratch', p: 1.3 },
    { t: OPEN - .1, name: 'creak', p: 1.3 }, { t: OPEN, name: 'crash' }, { t: OPEN + .1, name: 'thud' }, { t: OPEN + .25, name: 'boing' },
    { t: MAD - .2, name: 'steam' }, { t: 12.6, name: 'ding' }, { t: 13.5, name: 'trombone' }, { t: 14.4, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 124, seed: 18, sections: [{ t0: 0, t1: FREEZE, gain: .85 }, { t0: CLEAN, t1: SHUT, tempo: 1.6, gain: .9 }, { t0: SIT, t1: TWIST, style: 'sneaky', gain: .7 }, { t0: MAD, t1: DUR, style: 'quirky', gain: .8 }] };
  const GY = 1560;
  const MESS = [['🍕', 860, 1500, 110], ['🧦', 520, 1560, 80], ['🥤', 160, 1530, 80], ['👕', 700, 1600, 100], ['📦', 330, 1600, 100], ['🍪', 600, 1490, 70],
    ['🧸', 900, 1620, 90], ['🎒', 420, 1520, 90], ['🍟', 760, 1520, 80], ['📚', 240, 1620, 80], ['🧃', 960, 1540, 70], ['🥨', 560, 1640, 70]];
  const CX = 170, CY = 1080; // closet mouth

  function closet(ctx, t) {
    const open = (t >= CLEAN && t < SHUT) || t >= OPEN;
    rr(ctx, 40, 640, 280, 720, 14); inkFill(ctx, '#3d2a1e', 10);
    if (open) { for (let i = 0; i < 6; i++) emo(ctx, MESS[i * 2][0], 110 + (i % 2) * 110, 1240 - Math.floor(i / 2) * 120, 90, (hash(i) - .5) * .8); }
    else { rr(ctx, 50, 650, 260, 700, 10); inkFill(ctx, '#c98a5b', 8); ell(ctx, 280, 1010, 16, 16); inkFill(ctx, '#ffe14d', 6); }
    if (open) { ctx.save(); ctx.translate(320, 650); ctx.transform(1, -.2, 0, 1, 0, 0); rr(ctx, 0, 0, 90, 700, 10); inkFill(ctx, '#b87a4e', 8); ctx.restore(); }
  }
  function couchBack(ctx) { rr(ctx, 350, 1170, 560, 230, 50); inkFill(ctx, '#2bb3c0', 10); for (const s of [0, 1]) { rr(ctx, s ? 860 : 320, 1250, 90, 260, 40); inkFill(ctx, '#239aa6', 9); } }
  function couchFront(ctx) { rr(ctx, 360, 1400, 540, 120, 36); inkFill(ctx, '#33c4d1', 10); ctx.beginPath(); ctx.moveTo(630, 1405); ctx.lineTo(630, 1515); inkLine(ctx, 6, 'rgba(27,21,48,.3)'); }

  function room(ctx, t) {
    bgRoom(ctx, { wall: '#ffb86b', wall2: '#f6a95a', floor: '#c98a5b', floorY: 1350, window: 640 });
    if (t >= CAR && t < CAR + .7) { const k = prog(t, CAR, CAR + .7); ctx.save(); ctx.beginPath(); rr(ctx, 456, 356, 368, 328, 14); ctx.clip(); ctx.globalAlpha = .75; ctx.fillStyle = '#fff7b0'; ctx.fillRect(lerp(300, 900, k), 340, 140, 360); ctx.restore(); }
    closet(ctx, t);
    couchBack(ctx);
    // mess: on the floor until each item flies into the closet; spills back out when the closet opens
    MESS.forEach(([e, x, y, s], i) => {
      const tf = CLEAN + .3 + i * .38;
      if (t < tf) { emo(ctx, e, x, y, s * 1.4, (hash(i) - .5) * .7); return; }
      if (t < tf + .3) { const k = prog(t, tf, tf + .3); emo(ctx, e, lerp(x, CX, k), lerp(y, CY, k) - Math.sin(k * Math.PI) * 200, s * 1.4 * (1 - k * .5)); return; }
      if (t >= OPEN) { const k = E.out(prog(t, OPEN, OPEN + .5 + i * .03)); emo(ctx, e, lerp(CX, 260 + (i % 6) * 120, k), lerp(CY, 1580 + Math.floor(i / 6) * 100, k), s * 1.4, (hash(i + 3) - .5) * 2 * k); }
    });

    const cleaning = t >= CLEAN && t < SHUT, seated = t < CLEAN || t >= SIT;
    if (seated) {
      const angel = t >= SIT && t < MAD;
      const kexpr = (who) => t < CAR + .3 ? 'laugh' : (t < CLEAN ? 'shock' : (t < TWIST ? 'happy' : (t < MAD ? 'shock' : (t >= 13.4 && who === 'pip' ? 'cry' : 'nervous'))));
      const point = t >= 12.3 && t < MAD + 2.5;
      const holdBook = (c) => emo(c, '📖', 0, -95, 85);
      const holdPad = (c, a, b) => controller(c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 8, .8, 0);
      const held = t < CLEAN ? holdPad : (angel ? holdBook : null);
      drawChar(ctx, 'bo', { x: 730, y: 1480, s: .9, noFeet: true, expr: kexpr('bo'), look: t >= TWIST ? [-1, .1] : [0, .2], mouth: talk('bo'),
        hl: point ? [-260, -300] : [-80, -200], hr: [80, -200], held: point ? null : held, squash: t >= FREEZE && t < FREEZE + .2 ? -.1 : 0, sweat: t >= MAD ? 1 : 0 });
      drawChar(ctx, 'pip', { x: 500, y: 1490, s: 1.0, noFeet: true, expr: kexpr('pip'), look: t >= TWIST ? [-1, .1] : [0, .2], mouth: talk('pip'),
        hl: point ? [-280, -220] : [-80, -170], hr: [80, -170], held: point ? null : held, squash: t >= FREEZE && t < FREEZE + .2 ? -.1 : 0, sweat: t >= MAD ? 1 : 0 });
      couchFront(ctx);
      if (angel) for (const x of [500, 730]) { ell(ctx, x, x === 500 ? 1050 : 915, 70, 18); inkLine(ctx, 10, '#ffe14d'); }
      if (t >= SIT && t < SIT + .6) for (let i = 0; i < 5; i++) emo(ctx, '✨', 380 + i * 120, 1000 + Math.sin(i * 2) * 60, 60 * pop(t, SIT + i * .05, .2));
    } else {
      couchFront(ctx);
      // speed-clean: both zip back and forth with ghost trails
      for (const [who, ph, s] of [['pip', 0, 1.0], ['bo', 2.2, .9]]) {
        for (let g = 2; g >= 0; g--) {
          const tt = t - g * .04, x = 560 + Math.sin(tt * 13 + ph) * 330;
          ctx.save(); ctx.globalAlpha *= g ? .25 : 1;
          drawChar(ctx, who, { x, y: GY + (who === 'bo' ? 20 : 40), s, expr: 'focus', look: [Math.cos(tt * 13 + ph) > 0 ? 1 : -1, .3], mouth: talk(who),
            hl: [-120, -220 + Math.sin(tt * 30) * 60], hr: [120, -220 - Math.sin(tt * 30) * 60], tilt: Math.cos(tt * 13 + ph) * .2, noShadow: g > 0 });
          ctx.restore();
        }
      }
      speedLines(ctx, 1150, 1650, 1, t);
    }
    if (t >= SHUT && t < SIT) { burst(ctx, 200, 1000, 120 * pop(t, SHUT, .15), '#ffe14d', 10); txt(ctx, 'SLAM!', 240, 800, 70, { stroke: 12 }); }

    // Mom rises into the doorway on the right
    if (t >= MOM) drawChar(ctx, 'mom', { x: 1020, y: keys(t, [[MOM, 2500], [MOM + .4, 1560, E.out]]), s: 1.0, look: t >= OPEN ? [-1, .4] : [-.8, 0], tilt: t >= MAD && t < MAD + .8 ? Math.sin(t * 30) * .03 : 0 });
    if (t >= MAD) { emo(ctx, '💢', 930, 820 + Math.sin(t * 8) * 10, 110 * pop(t, MAD, .25)); for (let i = 0; i < 2; i++) emo(ctx, '💨', 860 + i * 110, 760 - ((t - MAD) * 120 % 80), 60); }

    // Mochi walks to the closet and paws it open, then sits on top of the pile
    if (t >= TWIST) {
      let mx, my = GY + 10, expr = 'happy';
      if (t < TWIST + .5) { mx = lerp(-120, 230, prog(t, TWIST, TWIST + .5)); my -= Math.abs(Math.sin(t * 9)) * 10; }
      else if (t < OPEN) { mx = 230; expr = 'evil'; }
      else if (t < OPEN + .5) { const k = prog(t, OPEN, OPEN + .5); mx = lerp(230, 330, k); my = lerp(GY + 10, 1640, k) - Math.sin(k * Math.PI) * 200; expr = 'shock'; }
      else { mx = 330; my = 1640; expr = t >= 12.6 ? 'smug' : 'happy'; }
      drawChar(ctx, 'mochi', { x: mx, y: my, s: .85, expr, look: [1, -.2] });
      if (t >= TWIST + .5 && t < OPEN) { const hov = Math.sin(t * 8) * 16; ell(ctx, 300, 1010 + hov, 30, 24); inkFill(ctx, '#a06bff', 7); }
    }
    if (t >= FREEZE && t < CLEAN) { mark(ctx, '!', 500, 960, 120, FREEZE, '#ffe14d', .15); mark(ctx, '!', 730, 800, 120, FREEZE + .08, '#ffe14d', .15); }
    if (t >= OPEN && t < OPEN + .3) burst(ctx, CX, CY, 140 * pop(t, OPEN, .15), '#ffffff', 10);
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep18', title: 'When you hear MOM\'S CAR outside 😱🧹', duration: DUR, thumbT: 2.3, lines, sfx, music,
    draw(ctx, t) {
      const shake = (t >= OPEN && t < OPEN + .3) || (t >= SHUT && t < SHUT + .2) ? 16 : 0;
      cam(ctx, { z: 1.08, x: 560, y: 1300, shake }, () => room(ctx, t));
      if (t >= CLEAN && t < SHUT) { ctx.save(); ctx.translate(880, 470); ctx.rotate(.06); const p = pop(t, CLEAN, .25); ctx.scale(p, p); rr(ctx, -130, -55, 260, 110, 28); inkFill(ctx, '#ff3d5a', 8); txt(ctx, 'x10 ⏩', 0, 4, 60, { stroke: 9 }); ctx.restore(); }
      if (t < TWIST) caption(ctx, 'When you hear *MOM\'S CAR* outside 🚗', 0.0, 250, 88, TWIST);
      else caption(ctx, 'Then the cat opened the *CLOSET* 😹', TWIST, 250, 88);
      if (t >= OPEN && t < OPEN + .08) flash(ctx, .5);
    } };
})();
