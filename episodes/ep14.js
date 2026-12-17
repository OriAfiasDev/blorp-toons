// EP14 — Me trying to WRAP a present (F1 relatable skit, holidays / siblings)
// Pip tries to wrap a present: the paper is too short, the tape sticks to his face, and after one big spin
// he has wrapped himself instead of the box. Mochi climbs into the empty box. Big brother Bo unwraps Pip and
// they wrap it together, without seeing the cat. Pip hands the present to Bo, Bo rips it open: SURPRISE,
// Mochi pops out. Pip gives Bo the real gift and they hug. Loop: Mochi climbs back into the box.
// Value beat: teamwork and giving.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const DUR = 15.2, SPIN0 = 3.5, WRAPPED = 4.3, CAT = 5.0, BO = 6.0, TEAR = 6.8, TEAM0 = 7.4, TEAM1 = 8.5, GIVE = 9.2, RIP = 10.0, POP = 10.5, REAL = 12.1, BACK = 13.8;
  const BX = 640, BY = 1650, BW = 300, BH = 230; // the present box (bottom centre)
  const PB = (text, o = {}) => Object.assign({ text, x: 250, y: 900, w: 210, h: 165, tx: 330, ty: 1110 }, o);
  const OB = (text, o = {}) => Object.assign({ text, x: 830, y: 760, w: 210, h: 165, tx: 870, ty: 980 }, o);
  const lines = [
    L('pip', 0.3, .5, 'happy'),
    L('pip', 1.35, .6, 'sad', PB('😐')),
    L('pip', 2.1, .4, 'gasp'),
    L('pip', 2.9, .6, 'angry', PB('😤', { shout: true })),
    L('pip', WRAPPED + .1, .7, 'shush', PB('🆘', { y: 800, ty: 1010 })),
    L('mochi', CAT + .2, .4, 'meow'),
    L('mochi', 5.7, .7, 'purr'),
    L('bo', BO + .25, .7, 'laugh', OB('😂')),
    L('pip', TEAR + .45, .4, 'gasp'),
    L('pip', TEAM1 + .1, .4, 'laugh'), L('bo', TEAM1 + .15, .4, 'happy'),
    L('pip', GIVE, .7, 'happy', PB('🎁➡️', { x: 300 })),
    L('bo', GIVE + .7, .5, 'gasp', OB('😳')),
    L('mochi', POP, .5, 'meow'),
    L('bo', POP + .3, .5, 'shock'), L('pip', POP + .35, .5, 'shock'),
    L('bo', 11.2, .7, 'laugh'),
    L('pip', REAL + .1, .5, 'happy', PB('🎮', { y: 860 })),
    L('bo', 12.7, .7, 'happy', OB('💛')),
    L('mochi', BACK + .3, .5, 'purr'),
  ];
  const sfx = [
    { t: 0.1, name: 'zip', p: 1.2 }, { t: .35, name: 'scribble', dur: .7 }, { t: 1.1, name: 'whoosh', p: 1.2 }, { t: 1.35, name: 'trombone' },
    { t: 2.05, name: 'zip', p: .8 }, { t: 2.1, name: 'whoosh', p: .6 }, { t: 2.55, name: 'zip', p: 1.5 }, { t: 2.8, name: 'zip', p: 1.7 }, { t: 3.0, name: 'scratch' },
    { t: SPIN0, name: 'drumroll', dur: .8 }, { t: SPIN0 + .05, name: 'zoom' }, { t: WRAPPED, name: 'stamp' }, { t: WRAPPED + .2, name: 'crickets', dur: .6 },
    { t: CAT, name: 'tiptoe' }, { t: 5.5, name: 'boing' }, { t: 5.65, name: 'thud', p: 1.4, g: .5 },
    { t: BO, name: 'whoosh' }, { t: TEAR, name: 'zip', p: .7 }, { t: TEAR + .05, name: 'crash', g: .5 }, { t: TEAR + .3, name: 'boing', p: 1.2 },
    { t: TEAM0, name: 'zoom', p: 1.1 }, { t: TEAM0 + .1, name: 'scribble', dur: 1.0 }, { t: TEAM1, name: 'sparkle' }, { t: TEAM1 + .05, name: 'ding' },
    { t: GIVE, name: 'pop' }, { t: RIP, name: 'zip', p: .9 }, { t: RIP + .1, name: 'crash' }, { t: POP, name: 'boing', p: 1.3 }, { t: POP + .1, name: 'rimshot' },
    { t: REAL, name: 'magic' }, { t: REAL + .1, name: 'sparkle' }, { t: 12.7, name: 'ding', p: 1.2 },
    { t: BACK, name: 'pop', p: 1.4 }, { t: BACK + .3, name: 'thud', p: 1.4, g: .5 }, { t: 14.7, name: 'rimshot', g: .6 },
  ];
  const music = { style: 'bouncy', bpm: 118, seed: 14, sections: [{ t0: 0, t1: SPIN0, gain: .75 }, { t0: SPIN0, t1: WRAPPED, tempo: 1.6, gain: .85 }, { t0: BO, t1: GIVE, gain: .8 }, { t0: POP, t1: DUR, gain: .85 }] };

  function stripes(ctx, x, y, w, h, r = 16) { // red paper with green stripes, inside a clip
    ctx.save(); rr(ctx, x, y, w, h, r); inkFill(ctx, '#ff4f6d', 10); rr(ctx, x, y, w, h, r); ctx.clip();
    ctx.fillStyle = '#2bd47d'; for (let i = -6; i < 14; i++) { ctx.save(); ctx.translate(x + i * 60, y); ctx.rotate(.5); ctx.fillRect(0, -40, 22, h + 200); ctx.restore(); }
    ctx.restore(); rr(ctx, x, y, w, h, r); inkLine(ctx, 10);
  }
  // wrapped: 0..1 how much of the box is covered; open: lid off (cat can sit in it)
  function box(ctx, t, o) {
    const x = BX - BW / 2, y = BY - BH;
    if (o.inside) o.inside();
    if (o.ripped) { rr(ctx, x, y, BW, BH, 10); inkFill(ctx, '#d9a066', 10); for (let i = 0; i < 4; i++) emo(ctx, '🟥', x + 30 + i * 70, y + BH - 20 - (i % 2) * 30, 50, i); return; }
    rr(ctx, x, y, BW, BH, 10); inkFill(ctx, '#d9a066', 10);
    ctx.beginPath(); ctx.moveTo(x + 20, y + 30); ctx.lineTo(x + BW - 20, y + 30); inkLine(ctx, 6, 'rgba(27,21,48,.3)');
    if (o.wrapped > 0) { const h = BH * o.wrapped; stripes(ctx, x - 6, y + BH - h - 6, BW + 12, h + 12, 10); }
    if (o.ribbon) { ctx.fillStyle = '#ffd23f'; ctx.fillRect(BX - 16, y - 6, 32, BH + 12); ctx.fillRect(x - 6, y + BH / 2 - 16, BW + 12, 32); emo(ctx, '🎀', BX, y - 40, 150 * o.ribbon); }
  }

  window.EPISODE = { id: 'ep14', title: 'Me trying to WRAP a present 🎁😅', duration: DUR, thumbT: 4.9, lines, sfx, music,
    draw(ctx, t) {
      let shake = 0; if ((t >= WRAPPED && t < WRAPPED + .2) || (t >= RIP && t < RIP + .3) || (t >= POP && t < POP + .2)) shake = 14;
      const zw = t >= WRAPPED && t < CAT + .4 ? (t < CAT ? keys(t, [[WRAPPED, 0], [4.6, 1, E.out]]) : keys(t, [[CAT, 1], [CAT + .4, 0, E.inOut]])) : 0;
      cam(ctx, { z: 1.12 + zw * .2, x: lerp(540, 420, zw), y: lerp(1300, 1350, zw), shake }, () => {
        bgRoom(ctx, { wall: '#ffb3c7', wall2: '#ffa3bb', floor: '#6c5ce7', floorY: 1350, window: 800, snow: true, snowPile: .5 });
        // a little tree on the left wall
        ctx.save(); ctx.translate(120, 1330); ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(0, -320); ctx.lineTo(90, 0); ctx.closePath(); inkFill(ctx, '#2bd47d', 9); emo(ctx, '⭐', 0, -330, 70); ctx.restore();
        // paper roll on the floor (first half)
        if (t < WRAPPED) {
          const long = t >= 2.0 ? keys(t, [[2.0, 0], [2.3, 1, E.out]]) : 0;
          const sheetW = t < 1.1 ? 220 * prog(t, .35, 1.05) : 220 + long * 360;
          if (t >= .35 && t < SPIN0) stripes(ctx, 540 - sheetW, 1680, sheetW, 60, 6);
          ctx.save(); ctx.translate(560, 1710); rr(ctx, -30, -40, 60, 80, 20); inkFill(ctx, '#ff4f6d', 8); ctx.restore();
          if (t >= .35 && t < 1.05) emo(ctx, '✂️', 540 - sheetW, 1650, 110, Math.sin(t * 30) * .3);
        }
        // the box, with Mochi inside from CAT on
        const catIn = t >= 5.65 && t < POP;
        const wrapped = t < 1.1 ? 0 : t < SPIN0 ? .45 : t < TEAM0 ? 0 : t < TEAM1 ? prog(t, TEAM0, TEAM1) : (t < RIP ? 1 : 0);
        const ribbon = t >= TEAM1 && t < RIP ? pop(t, TEAM1, .3) : 0;
        if (t < RIP + .05 || t >= BACK) {
          box(ctx, t, { wrapped, ribbon, inside: catIn ? () => drawChar(ctx, 'mochi', { x: BX, y: BY - BH + 120, s: .62, expr: 'happy', look: [0, -1], noShadow: true }) : null });
          if (catIn && t < TEAM0) { ctx.save(); rr(ctx, BX - BW / 2, BY - BH, BW, BH, 10); inkFill(ctx, '#d9a066', 10); ctx.restore(); }
        } else {
          box(ctx, t, { ripped: true });
        }
        if (catIn && t < TEAM0) { // ears and eyes peek over the rim
          ctx.save(); rr(ctx, BX - BW / 2 - 20, BY - BH - 260, BW + 40, 262, 0); ctx.clip(); drawChar(ctx, 'mochi', { x: BX, y: BY - BH + 120, s: .62, expr: 'happy', look: [-.5, -.2], noShadow: true }); ctx.restore();
        }
        // paper pieces flying when Bo frees Pip and when Bo rips the present
        for (const [t0, cx, cy] of [[TEAR, 300, 1350], [RIP, BX, BY - 120]]) { if (t >= t0 && t < t0 + .9) for (let i = 0; i < 12; i++) { const k = prog(t, t0, t0 + .9); const a = hash(i + t0) * Math.PI * 2;
          ctx.save(); ctx.globalAlpha = 1 - k; ctx.translate(cx + Math.cos(a) * 520 * k, cy + Math.sin(a) * 380 * k + k * k * 500); ctx.rotate(k * 8 + i); rr(ctx, -40, -26, 80, 52, 6); inkFill(ctx, i % 2 ? '#ff4f6d' : '#2bd47d', 6); ctx.restore(); } }
        // Mochi walks in and hops into the box
        if (t >= CAT && t < 5.65) { const k = prog(t, CAT, 5.65);
          drawChar(ctx, 'mochi', { x: lerp(1180, BX, E.out(k)), y: lerp(1730, BY - BH + 60, Math.max(0, (k - .6) / .4)) - Math.sin(Math.max(0, (k - .6) / .4) * Math.PI) * 220, s: .62, expr: 'joy', look: [-1, -.2] }); }
        if (t >= POP && t < BACK) { const k = pop(t, POP, .35);
          drawChar(ctx, 'mochi', { x: BX, y: BY - BH + 20 - (1 - k) * -120, s: .62 * Math.max(k, .3), expr: t < 11.2 ? 'joy' : 'smug', look: [0, 0], noShadow: true });
          if (t < 11.6) for (let i = 0; i < 8; i++) emo(ctx, ['🎉', '✨'][i % 2], BX + Math.cos(i) * 240 * k, BY - BH - 160 + Math.sin(i) * 160 * k, 60); }
        if (t >= BACK) { const k = prog(t, BACK, BACK + .4); const hop = Math.sin(k * Math.PI) * 160;
          if (k < 1) drawChar(ctx, 'mochi', { x: BX, y: BY - BH + 20 + k * 100 - hop, s: .62, expr: 'happy', look: [0, -.5], noShadow: true });
          else { ctx.save(); rr(ctx, BX - BW / 2 - 20, BY - BH - 260, BW + 40, 262, 0); ctx.clip(); drawChar(ctx, 'mochi', { x: BX, y: BY - BH + 120, s: .62, expr: 'happy', look: [0, -1], noShadow: true }); ctx.restore(); emo(ctx, '💤', BX + 120, BY - BH - 130 - (t * 40) % 50, 70); } }

        // Bo
        if (t >= BO) {
          const bx = keys(t, [[BO, 1300], [BO + .35, 900, E.out]]);
          let expr = 'laugh', look = [-1, .2], hl = [-150, -250], hr = [150, -250];
          if (t >= TEAR - .2 && t < TEAM0) { hl = [-260, -320]; }
          if (t >= TEAM0) { expr = 'happy'; look = [-1, .5]; hl = [-230, -120]; }
          if (t >= GIVE + .7) { expr = 'joy'; look = [-1, .4]; }
          if (t >= RIP && t < POP) { hl = [-240, -80 + Math.sin(t * 40) * 30]; hr = [-60, -120]; }
          if (t >= POP + .2) { expr = 'shock'; look = [-.6, .5]; hl = [-170, -420]; hr = [170, -420]; }
          if (t >= 11.2) { expr = 'laugh'; hl = [-160, -260]; hr = [160, -260]; }
          if (t >= REAL + .4) { expr = 'joy'; look = [-1, 0]; hl = [-260, -340]; hr = [150, -260]; }
          drawChar(ctx, 'bo', { x: bx, y: 1670, s: 1.1, expr, look, hl, hr, mouth: talk('bo'), sweat: t >= GIVE + .7 && t < RIP ? .5 : 0 });
        }
        // Pip
        let px = 300, py = 1650, expr = 'happy', look = [1, .4], hl = [-150, -200], hr = [200, -150], tilt = 0, sq = 0, held = null;
        if (t >= .35 && t < 1.05) { expr = 'focus'; hr = [200, -60]; }
        if (t >= 1.3) { expr = 'meh'; look = [.6, .6]; }
        if (t >= 2.0) { expr = 'focus'; hl = [-220, -60]; hr = [120, -60]; }
        if (t >= 2.5) { expr = 'nervous'; look = [0, -.6]; hl = [-170, -300 + Math.sin(t * 24) * 40]; hr = [170, -300 - Math.sin(t * 24) * 40]; }
        if (t >= 2.9) expr = 'angry';
        const spinning = t >= SPIN0 && t < WRAPPED;
        const isWrapped = t >= WRAPPED && t < TEAR;
        if (spinning) { expr = 'spiral'; tilt = Math.sin(t * 30) * .3; sq = Math.sin(t * 30) * .08; hl = [-200, -280]; hr = [200, -280]; }
        if (isWrapped) { expr = 'meh'; look = [0, 0]; hl = [-60, -150]; hr = [60, -150]; }
        if (t >= TEAR) { expr = 'joy'; look = [1, 0]; hl = [-170, -300]; hr = [170, -300]; sq = t < TEAR + .3 ? -.12 : 0; }
        if (t >= TEAM0) { expr = 'joy'; look = [1, .5]; hl = [-120, -120]; hr = [230, -100]; }
        if (t >= TEAM1) { expr = 'laugh'; }
        if (t >= GIVE && t < RIP) { expr = 'happy'; look = [1, 0]; hr = [260, -200]; }
        if (t >= POP + .3) { expr = 'shock'; look = [1, -.2]; hl = [-170, -420]; hr = [170, -420]; }
        if (t >= 11.2) { expr = 'laugh'; hl = [-150, -230]; hr = [150, -230]; }
        if (t >= REAL) { expr = 'joy'; look = [1, 0]; hl = [-150, -250]; hr = [200, -480]; held = (c, a, b) => { controller(c, b[0], b[1] - 40, 1.0, -.2); emo(c, '🎀', b[0], b[1] - 130, 80); }; }
        if (t >= BACK) { expr = 'laugh'; look = [1, .5]; }
        if (spinning) { for (let g = 2; g >= 1; g--) drawChar(ctx, 'pip', { x: px, y: py, s: 1.3, expr, look, tilt: Math.sin((t - g * .04) * 30) * .3, alpha: .3 }); speedLines(ctx, 1300, 1900, 1, t); }
        drawChar(ctx, 'pip', { x: px, y: py, s: 1.3, expr, look, hl, hr, tilt, squash: sq, held, noArms: isWrapped, sweat: t >= 2.5 && t < SPIN0 ? 1 : 0 });
        if (t >= 3.0 && t < SPIN0) { // tape stuck on Pip's face
          ctx.save(); ctx.globalAlpha = .85; ctx.translate(px, py - 375); ctx.rotate(.5); rr(ctx, -125, -24, 250, 48, 6); inkFill(ctx, '#e8f7ff', 6); ctx.rotate(-1.0); rr(ctx, -100, -20, 200, 40, 6); inkFill(ctx, '#e8f7ff', 6); ctx.restore(); }
        if (isWrapped) { stripes(ctx, px - 215, py - 340, 430, 340, 66); emo(ctx, '🎀', px, py - 530, 190, .1); if (t >= 4.4) mark(ctx, '?', px + 260, py - 540, 120, 4.4, '#ffe14d', .2); }
        if (t >= REAL + .4 && t < BACK) for (let i = 0; i < 4; i++) emo(ctx, '💛', 580 + i * 40, 1030 - ((t * 80 + i * 40) % 160), 60);
        drawBubbles(ctx);
      });
      if (t < WRAPPED) caption(ctx, 'Me trying to *WRAP a present* 🎁', 0.0, 260, 92, WRAPPED);
      else if (t < BO) caption(ctx, 'Nailed it ✅', WRAPPED + .1, 260, 100, BO);
      else if (t < GIVE) caption(ctx, 'Plan B: my *BIG brother* 🎀', BO + .1, 260, 92, GIVE);
      else if (t < POP) caption(ctx, 'It\'s a present *for him* 🎁', GIVE, 260, 92, POP);
      else if (t < BACK) caption(ctx, '*SURPRISE!* 😹', POP, 260, 100, BACK);
      else caption(ctx, 'Cats only want the *BOX* 📦', BACK, 260, 92);
      if (t >= POP && t < POP + .08) flash(ctx, .4, '#ffe14d');
    } };
})();