// EP21 — Types of kids at the DINNER table (F2 types, home / food)
// The Picky Eater hides his broccoli until Mom shows up (and then likes it), the Speed Eater empties his plate in
// a blink, the Talker never gets to eat, and the last type is Mochi, who politely takes Pip's chicken.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 160, tx, ty });
  const lines = [
    L('pip', 0.5, .7, 'happy', B('🍝', 830, 1000, 680, 1160)),
    L('pip', 3.0, .7, 'meh', B('🥦😖', 800, 860, 680, 1000, 220)),
    L('mom', 5.0, .7, 'talk'),
    L('pip', 5.9, .5, 'nervous'),
    L('pip', 6.5, .6, 'joy'),
    L('bo', 8.5, .6, 'laugh'),
    L('bo', 9.2, .6, 'happy', B('🍽️➕', 820, 860, 680, 1000, 220)),
    L('bo', 11.0, .7, 'laugh'),
    L('kid1', 12.5, 1.2, 'talk'), L('kid1', 13.9, 1.0, 'laugh'), L('kid1', 15.1, .6, 'talk'), L('kid1', 16.2, .5, 'sad'),
    L('pip', 15.4, .5, 'happy'),
    L('mochi', 18.0, .6, 'purr'),
    L('pip', 19.6, .6, 'shock'),
    L('mochi', 20.0, .6, 'purr', B('😇', 300, 860, 400, 1000)),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 1.0, name: 'sparkle' },
    { t: 2.3, name: 'whoosh' }, { t: 3.4, name: 'scratch', p: 1.4 }, { t: 4.2, name: 'tiptoe' }, { t: 4.9, name: 'creak' }, { t: 5.0, name: 'stamp' },
    { t: 5.8, name: 'gulp' }, { t: 6.4, name: 'ding' }, { t: 6.5, name: 'sparkle' },
    { t: 7.1, name: 'whoosh' }, { t: 8.0, name: 'zip', p: 1.6 }, { t: 8.3, name: 'pop' }, { t: 9.9, name: 'zip', p: 1.9 }, { t: 10.1, name: 'pop', p: 1.2 }, { t: 10.6, name: 'boing', p: .7 },
    { t: 11.9, name: 'whoosh' }, { t: 12.6, name: 'pop', p: 1.2 }, { t: 13.3, name: 'pop', p: 1.3 }, { t: 14.0, name: 'pop', p: 1.4 }, { t: 14.7, name: 'pop', p: 1.5 },
    { t: 15.4, name: 'tiptoe' }, { t: 16.0, name: 'crickets', dur: .6 },
    { t: 16.7, name: 'whoosh' }, { t: 17.6, name: 'gulp' }, { t: 18.6, name: 'zip', p: .7 }, { t: 19.5, name: 'scratch' }, { t: 20.0, name: 'ding' }, { t: 20.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 120, seed: 21, sections: [{ t0: 0, t1: 4.9, gain: .85 }, { t0: 4.9, t1: 6.4, style: 'sneaky', gain: .7 }, { t0: 6.4, t1: 12.0, gain: .85 }, { t0: 12.0, t1: 16.8, gain: .85 }, { t0: 16.8, t1: 21.6, style: 'quirky', gain: .8 }] };
  const SEG = [2.4, 7.2, 12.0, 16.8, 21.6];
  const TY = 1310; // table top

  function room(ctx) {
    bgRoom(ctx, { wall: '#ffb86b', wall2: '#f6a95a', floor: '#c98a5b', floorY: 1250, window: 840 });
    // hanging lamp
    ctx.beginPath(); ctx.moveTo(540, 300); ctx.lineTo(540, 780); inkLine(ctx, 6); ctx.beginPath(); ctx.moveTo(440, 860); ctx.quadraticCurveTo(540, 720, 640, 860); ctx.closePath(); inkFill(ctx, '#ffe14d', 8);
  }
  function table(ctx) {
    rr(ctx, 40, TY, W - 80, 46, 14); inkFill(ctx, '#fff3d6', 10);
    rr(ctx, 70, TY + 46, W - 140, 300, 0); inkFill(ctx, '#e39b5c', 10);
    for (let x = 160; x < W - 120; x += 190) { ctx.beginPath(); ctx.moveTo(x, TY + 56); ctx.lineTo(x, TY + 330); inkLine(ctx, 6, 'rgba(27,21,48,.25)'); }
  }
  function plate(ctx, x, food, n = 1) { ell(ctx, x, TY + 4, 120, 30); inkFill(ctx, '#ffffff', 7); ell(ctx, x, TY + 2, 80, 18); ctx.fillStyle = '#eef0f6'; ctx.fill(); if (food && n > 0) emo(ctx, food, x, TY - 30, 90 * n); }
  function pill(ctx, text, t, t0, t1, w = 520) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -w / 2, -58, w, 116, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 60, { stroke: 10 }); ctx.restore(); }

  function picky(ctx, t) {
    room(ctx);
    const mom = t >= 4.9, ate = t >= 5.8;
    if (mom) drawChar(ctx, 'mom', { x: 930, y: keys(t, [[4.9, 2300], [5.2, 1480, E.out]]), s: .85, look: [-1, .3] });
    const push = t >= 3.0 && t < 4.9;
    drawChar(ctx, 'pip', { x: 460, y: 1390, s: 1.05, noFeet: true, expr: ate ? (t >= 6.4 ? 'joy' : 'nervous') : (push ? 'meh' : 'happy'), look: mom && !ate ? [1, 0] : [0, .7], mouth: talk('pip'), sweat: mom && t < 6.4 ? 1 : 0,
      hl: [-150, -120], hr: ate && t < 6.4 ? [60, -250] : [170, -110 + (push ? Math.sin(t * 9) * 20 : 0)] });
    table(ctx);
    plate(ctx, 500);
    // broccoli pushed to the edge, hidden under the napkin, then eaten
    if (!ate) { const bx = push ? lerp(500, 640, prog(t, 3.0, 4.2)) : 500; emo(ctx, '🥦', bx, TY - 30, 80); if (t >= 4.2) { ctx.save(); ctx.translate(650, TY - 22); rr(ctx, -70, -40, 140, 60, 12); inkFill(ctx, '#ff9fc6', 7); ctx.restore(); } }
    if (t >= 6.4) { for (let i = 0; i < 3; i++) emo(ctx, '✨', 360 + i * 110, 1000 + Math.sin(t * 6 + i) * 20, 50); }
    pill(ctx, "...IT'S GOOD?! 🥦", t, 6.4, 7.2, 560);
    if (t >= 4.9 && t < 5.6) mark(ctx, '!', 460, 980, 110, 4.9, '#ff3d5a', .15);
    drawBubbles(ctx);
  }

  function speed(ctx, t) {
    room(ctx);
    const e1 = t >= 8.3, refill = t >= 9.4, e2 = t >= 10.1;
    const n = !e1 ? 1 : (refill && !e2 ? 1.2 : 0);
    drawChar(ctx, 'bo', { x: 520, y: 1440, s: .95, noFeet: true, expr: (t >= 8.0 && t < 8.3) || (t >= 9.9 && t < 10.1) ? 'focus' : (e2 ? 'laugh' : (e1 ? 'smug' : 'happy')), look: [0, .6], mouth: talk('bo'),
      squash: e2 ? -.06 : 0, hl: t >= 9.0 && t < 9.4 ? [-120, -360] : [-150, -150], hr: t >= 9.0 && t < 9.4 ? [130, -360] : [150, -150],
      held: t >= 9.0 && t < 9.4 ? (c) => { ell(c, 0, -400, 110, 26); inkFill(c, '#fff', 7); } : null });
    if (e1) { ell(ctx, 520, 1080, 70, 16); ctx.fillStyle = '#e8432f'; ctx.fill(); } // sauce mustache
    table(ctx);
    if (!(t >= 9.0 && t < 9.4)) plate(ctx, 520, '🍝', n);
    for (const t0 of [8.0, 9.9]) if (t >= t0 && t < t0 + .3) { speedLines(ctx, 1150, 1450, 1, t); for (let i = 0; i < 5; i++) emo(ctx, '💨', 380 + i * 70, 1200 + Math.sin(i * 3) * 60, 60, 0, .8); }
    pill(ctx, '0.3 SECONDS ⏱️', t, 8.4, 9.4, 500);
    pill(ctx, 'SECONDS?! 🍝', t, 10.2, 12.0, 460);
    drawBubbles(ctx);
  }

  function talker(ctx, t) {
    room(ctx);
    const left = t >= 15.4;
    const pipX = left ? lerp(820, 1300, prog(t, 15.4, 16.0)) : 820;
    drawChar(ctx, 'pip', { x: pipX, y: left ? 1480 : 1410, s: .85, noFeet: !left, expr: left ? 'happy' : 'sleepy', look: [-1, 0], mouth: talk('pip'), hl: [-140, -120], hr: left ? [170, -300] : [140, -120], step: left ? t * 3 : 0 });
    drawChar(ctx, KID1, { x: 360, y: 1390, s: 1.05, noFeet: true, expr: t >= 16.2 ? 'sad' : 'laugh', look: [1, -.1], mouth: talk('kid1'),
      hl: [-180 + Math.sin(t * 8) * 40, -260 + Math.cos(t * 7) * 40], hr: [180 + Math.cos(t * 9) * 40, -250 + Math.sin(t * 6) * 50] });
    table(ctx);
    plate(ctx, 360, t >= 16.0 ? '🧊' : '🍝', 1); plate(ctx, 820);
    const topics = ['⚽', '🎮', '🦖', '🚀', '🍕', '🏰'];
    for (let i = 0; i < 6; i++) { const t0 = 12.4 + i * .55; if (t >= t0 && t < 16.2) emo(ctx, topics[i], 220 + (i % 3) * 120, 960 - Math.floor(i / 3) * 120 - (t - t0) * 30, 80 * pop(t, t0, .2)); }
    pill(ctx, 'STILL HASN\'T EATEN 🍝', t, 14.2, 16.0, 620);
    if (t >= 16.0) { ctx.save(); ctx.globalAlpha = .6; txt(ctx, '❄️', 360, TY - 120, 60); ctx.restore(); }
    drawBubbles(ctx);
  }

  function cat(ctx, t) {
    room(ctx);
    const turned = t >= 18.4 && t < 19.5, taken = t >= 18.8;
    drawChar(ctx, 'pip', { x: 760, y: 1400, s: .95, noFeet: true, expr: t >= 19.5 ? 'shock' : (turned ? 'happy' : 'happy'), look: turned ? [1, -.3] : [-1, .6], mouth: talk('pip'), hl: [-150, -120], hr: turned ? [180, -300] : [150, -120] });
    // Mochi on a booster pile of cushions with a napkin bib
    rr(ctx, 200, 1150, 260, 160, 30); inkFill(ctx, '#9b5de5', 8);
    drawChar(ctx, 'mochi', { x: 330, y: 1180, s: .85, expr: t >= 20.0 ? 'smug' : (t >= 18.6 && t < 19.4 ? 'evil' : 'happy'), look: taken ? [0, 0] : [1, .3], noShadow: true });
    ctx.beginPath(); ctx.moveTo(270, 1090); ctx.lineTo(390, 1090); ctx.lineTo(330, 1170); ctx.closePath(); inkFill(ctx, '#ffffff', 6);
    table(ctx);
    plate(ctx, 330, t < 17.6 ? '🐟' : null);
    const cx = taken ? lerp(760, 430, Math.min(1, prog(t, 18.8, 19.3))) : 760;
    plate(ctx, cx, '🍗');
    if (t >= 18.6 && t < 19.4) { ell(ctx, lerp(440, cx - 60, prog(t, 18.6, 18.8)), TY - 30, 30, 22); inkFill(ctx, '#c9b8ff', 6); }
    if (turned) txt(ctx, '👋', 960, 1000, 80);
    if (t >= 20.0) for (let i = 0; i < 3; i++) emo(ctx, '💖', 260 + i * 70, 1000 - ((t - 20 + i * .4) * 100 % 140), 46);
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep21', title: 'Types of kids at the DINNER table 🍝', duration: 21.6, thumbT: 8.6, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#ff9f1c', '#f48f12', t);
        for (let i = 0; i < 10; i++) emo(ctx, ['🍝', '🥦', '🍗', '🍕'][i % 4], hash(i) * W, 700 + hash(i + 3) * 500, 60 + 10 * Math.sin(t * 4 + i));
        drawChar(ctx, 'pip', { x: 540, y: 1640, s: 1.35, expr: 'joy', look: [0, -.3], mouth: talk('pip'), hl: [-160, -330], hr: [160, -330],
          held: (c) => { ell(c, 0, -440, 160, 40); inkFill(c, '#fff', 8); emo(c, '🍝', 0, -490, 130); } });
        caption(ctx, 'Types of kids at the *DINNER* table 🍝', 0.1, 520, 100);
        drawBubbles(ctx);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        cam(ctx, { z: 1.28, x: 540, y: 1140, shake: (i === 0 && t > 4.9 && t < 5.1) ? 14 : 0 }, () => [picky, speed, talker, cat][i](ctx, t));
        const names = [['THE PICKY EATER', '#2bd47d'], ['THE SPEED EATER', '#ff3d5a'], ['THE TALKER', '#3a86ff'], ['THE CAT', '#ff5fa2']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 230, names[i][1], t0 + .05, 62);
        if (t > 20.6) caption(ctx, 'Which one are *YOU?* 🤔', 20.6, 1450, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), INK);
    } };
})();
