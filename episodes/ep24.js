// EP24 — Types of kids WAITING for Santa 🎅 (F2 types, holidays)
// The Spy watches the fireplace with binoculars and falls asleep at 11:59, the Cookie Tester "checks" Santa's
// cookies until the plate is empty, the Trap Builder catches himself in his own box trap, and the last type is
// Mochi, who is already inside the stocking.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 160, tx, ty });
  const lines = [
    L('pip', 0.5, .7, 'joy', B('🎅❓', 830, 980, 680, 1150, 220)),
    L('pip', 2.8, .6, 'whisper'),
    L('pip', 4.4, .5, 'focus'),
    L('pip', 5.6, .9, 'sleepy'),
    L('bo', 7.8, .6, 'happy', B('🍪1️⃣', 280, 860, 400, 1010, 220)),
    L('bo', 9.4, .5, 'laugh'),
    L('bo', 10.8, .6, 'nervous'),
    L('kid1', 12.6, .7, 'smug', B('😎🪤', 300, 860, 400, 1010, 220)),
    L('kid1', 15.0, .5, 'shock'),
    L('kid1', 15.9, .7, 'sad'),
    L('pip', 17.6, .5, 'happy'),
    L('mochi', 18.6, .5, 'meow'),
    L('pip', 19.2, .5, 'shock'),
    L('mochi', 20.0, .7, 'purr', B('🎅😼', 640, 640, 600, 800)),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 1.0, name: 'sparkle' },
    { t: 2.3, name: 'whoosh' }, ...[3.0, 3.6, 4.2, 4.8].map(t => ({ t, name: 'tick' })), { t: 5.4, name: 'bloop_down' }, { t: 5.8, name: 'crickets', dur: .8 }, { t: 6.6, name: 'thud', p: .8 },
    { t: 7.1, name: 'whoosh' }, { t: 8.4, name: 'gulp' }, { t: 9.0, name: 'gulp', p: 1.1 }, { t: 9.6, name: 'gulp', p: 1.2 }, { t: 10.2, name: 'gulp', p: 1.3 }, { t: 10.8, name: 'buzzer', p: 1.2 }, { t: 11.2, name: 'trombone' },
    { t: 11.9, name: 'whoosh' }, { t: 12.4, name: 'scratch' }, { t: 13.0, name: 'scratch', p: 1.2 }, { t: 13.8, name: 'tiptoe' }, { t: 14.6, name: 'zip', p: 1.4 }, { t: 14.9, name: 'slam' }, { t: 15.6, name: 'crickets', dur: .7 },
    { t: 16.7, name: 'whoosh' }, { t: 17.4, name: 'tiptoe' }, { t: 18.4, name: 'boing', p: 1.2 }, { t: 18.8, name: 'boing', p: 1.4 }, { t: 19.2, name: 'pop' }, { t: 20.0, name: 'magic' }, { t: 20.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 118, seed: 24, sections: [{ t0: 0, t1: 2.4, gain: .85 }, { t0: 2.4, t1: 7.2, style: 'sneaky', gain: .65 }, { t0: 7.2, t1: 12.0, gain: .85 }, { t0: 12.0, t1: 16.8, style: 'quirky', gain: .8 }, { t0: 16.8, t1: 21.6, gain: .85 }] };
  const SEG = [2.4, 7.2, 12.0, 16.8, 21.6];
  const FX = 720; // fireplace centre

  function room(ctx, t, o = {}) {
    bgRoom(ctx, { wall: '#2bd47d', wall2: '#25c171', floor: '#a8643c', floorY: 1250, night: true });
    // fireplace with a warm fire, mantel, and the stockings
    rr(ctx, FX - 220, 940, 440, 310, 10); inkFill(ctx, '#c65d3b', 10);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { rr(ctx, FX - 210 + c * 110 + (r % 2) * 50, 960 + r * 58, 96, 48, 4); ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(FX - 130, 1250); ctx.lineTo(FX - 130, 1080); ctx.quadraticCurveTo(FX, 990, FX + 130, 1080); ctx.lineTo(FX + 130, 1250); ctx.closePath(); inkFill(ctx, '#2b2842', 8);
    for (let i = 0; i < 3; i++) { const fl = Math.sin(t * 9 + i * 2) * 12; ctx.beginPath(); ctx.moveTo(FX - 70 + i * 70 - 40, 1240); ctx.quadraticCurveTo(FX - 70 + i * 70, 1110 + fl, FX - 70 + i * 70 + 40, 1240); ctx.closePath(); ctx.fillStyle = i === 1 ? '#ffe14d' : '#ff8c1a'; ctx.fill(); }
    rr(ctx, FX - 260, 910, 520, 44, 10); inkFill(ctx, '#8a5a3b', 9);
    for (const sx of o.stockings || [FX - 150, FX + 150]) stocking(ctx, sx, 954, 0);
    // a little tree on the left and a garland
    ctx.beginPath(); ctx.moveTo(160, 1250); ctx.lineTo(160, 1200); inkLine(ctx, 18, '#8a5a3b');
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(160 - 130 + i * 25, 1200 - i * 110); ctx.lineTo(160, 1060 - i * 110); ctx.lineTo(160 + 130 - i * 25, 1200 - i * 110); ctx.closePath(); inkFill(ctx, '#1f9e5a', 8); }
    emo(ctx, '⭐', 160, 820, 60);
  }
  function stocking(ctx, x, y, wig, col = '#ff3d5a') {
    ctx.save(); ctx.translate(x, y); ctx.rotate(wig);
    rr(ctx, -40, 0, 80, 130, 10); inkFill(ctx, col, 7); ell(ctx, 10, 140, 60, 36); inkFill(ctx, col, 7); rr(ctx, -40, 0, 80, 120, 10); ctx.fillStyle = col; ctx.fill();
    rr(ctx, -50, -6, 100, 40, 14); inkFill(ctx, '#ffffff', 7); ctx.restore();
  }
  function pill(ctx, text, t, t0, t1, w = 520) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -w / 2, -58, w, 116, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 60, { stroke: 10 }); ctx.restore(); }
  function santaHat(c, y = -300, s = 1) { c.save(); c.translate(0, y); c.scale(s, s); c.beginPath(); c.moveTo(-110, 0); c.quadraticCurveTo(-20, -190, 120, -120); c.lineTo(110, 0); c.closePath(); inkFill(c, '#ff3d5a', 7); rr(c, -125, -16, 250, 40, 18); inkFill(c, '#fff', 7); ell(c, 128, -124, 28, 28); inkFill(c, '#fff', 6); c.restore(); }

  function spy(ctx, t) {
    room(ctx, t);
    clock(ctx, 880, 560, 80, lerp(23 * 60 + 50, 23 * 60 + 59, prog(t, 2.6, 5.4)));
    const asleep = t >= 5.4;
    const nod = asleep ? Math.min(1, prog(t, 5.4, 6.4)) : 0;
    drawChar(ctx, 'pip', { x: 360, y: 1450, s: 1.05, expr: asleep ? 'sleepy' : (t >= 4.4 ? 'nervous' : 'focus'), look: [1, -.2], mouth: talk('pip'), tilt: nod * .25,
      hl: asleep ? [-140, -100] : [40, -230], hr: asleep ? [140, -100] : [120, -230],
      held: !asleep ? (c) => { for (const d of [-1, 1]) { ell(c, 30 + d * 40, -215, 34, 34); inkFill(c, '#2b2842', 7); ell(c, 30 + d * 40, -215, 20, 20); c.fillStyle = '#7ef0ff'; c.fill(); } } : null });
    if (asleep) for (let i = 0; i < 3; i++) { const k = ((t - 5.4) * .6 + i / 3) % 1; emo(ctx, '💤', 470 + k * 120, 1080 - k * 220, 50 + i * 6, 0, 1 - k); }
    pill(ctx, '11:59 PM... 😴', t, 5.8, 7.2, 500);
    drawBubbles(ctx);
  }

  function tester(ctx, t) {
    room(ctx, t);
    // little table with Santa's plate in front of the fireplace (right), Bo on the left of it
    rr(ctx, 520, 1290, 260, 24, 8); inkFill(ctx, '#f4efe2', 7); rr(ctx, 540, 1314, 20, 120, 6); inkFill(ctx, '#d6cdb8', 6); rr(ctx, 740, 1314, 20, 120, 6); inkFill(ctx, '#d6cdb8', 6);
    ell(ctx, 650, 1286, 100, 22); inkFill(ctx, '#fff', 7);
    const left = Math.max(0, 4 - Math.floor(Math.max(0, t - 8.2) / .6));
    for (let i = 0; i < left; i++) emo(ctx, '🍪', 600 + i * 34, 1262, 50);
    emo(ctx, '🥛', 760, 1240, 70);
    rr(ctx, 590, 1180, 120, 60, 8); inkFill(ctx, '#fff8e8', 6); txt(ctx, 'SANTA', 650, 1212, 26, { stroke: 0, col: '#ff3d5a' });
    const eating = t >= 8.2 && t < 10.6;
    drawChar(ctx, 'bo', { x: 330, y: 1450, s: .95, expr: t >= 10.8 ? 'nervous' : (eating ? 'joy' : 'happy'), look: [1, .4], mouth: talk('bo'), sweat: t >= 10.8 ? 1 : 0,
      hl: [-150, -150], hr: eating ? [180 + Math.sin(t * 10) * 30, -260] : [150, -150],
      held: eating ? (c, a, b) => emo(c, '🍪', b[0] + 10, b[1] - 20, 50) : null });
    if (t >= 9.0) { for (let i = 0; i < 6; i++) emo(ctx, '🟫', 280 + hash(i) * 120, 1180 + hash(i + 2) * 60, 14); }
    pill(ctx, 'JUST CHECKING 🍪', t, 8.0, 10.6, 520);
    pill(ctx, 'SORRY SANTA 😬', t, 10.8, 12.0, 500);
    drawBubbles(ctx);
  }

  function trap(ctx, t) {
    room(ctx, t);
    // box trap propped on a stick with a string and a cookie as bait, in front of the fireplace
    const fell = t >= 14.9;
    const kid = keys(t, [[12.0, 330], [13.6, 330], [14.6, 560, E.inOut]]);
    if (!fell) {
      emo(ctx, '🍪', 760, 1440, 56);
      ctx.save(); ctx.translate(780, 1450); ctx.rotate(-.35); rr(ctx, -140, -220, 280, 220, 8); inkFill(ctx, '#d9a066', 9); ctx.restore();
      ctx.beginPath(); ctx.moveTo(700, 1450); ctx.lineTo(700, 1300); inkLine(ctx, 10, '#8a5a3b');
      ctx.beginPath(); ctx.moveTo(700, 1440); ctx.quadraticCurveTo(450, 1490, kid + 60, 1360); inkLine(ctx, 4, '#fff');
    }
    drawChar(ctx, KID1, { x: fell ? 560 : kid, y: 1450, s: 1.0, expr: fell ? 'sad' : (t >= 13.6 ? 'focus' : 'smug'), look: t >= 13.6 ? [1, .6] : [1, -.2], mouth: talk('kid1'),
      hl: [-150, -120], hr: t < 13.6 ? [180, -300] : [160, -60], step: t >= 13.6 && t < 14.6 ? t * 3 : 0 });
    if (fell) {
      const k = E.out(prog(t, 14.9, 15.1));
      rr(ctx, 560 - 160, lerp(1150, 1250, k), 320, 220, 8); inkFill(ctx, '#d9a066', 9); emo(ctx, '📦', 640, lerp(1270, 1370, k), 46, 0, .5);
      if (t >= 15.6) { ell(ctx, 520, 1410, 18, 18); ctx.fillStyle = '#2b2842'; ctx.fill(); ell(ctx, 580, 1410, 18, 18); ctx.fill(); }
    }
    if (t >= 14.9 && t < 15.3) burst(ctx, 560, 1350, 200 * pop(t, 14.9, .2), '#ffe14d', 10);
    pill(ctx, 'GOTCHA! ...ME? 🪤', t, 15.2, 16.8, 560);
    drawBubbles(ctx);
  }

  function cat(ctx, t) {
    // the right stocking is fat and wiggles, then Mochi pops out in a Santa hat
    room(ctx, t, { stockings: [FX + 150] });
    const out = t >= 19.2;
    const wig = t >= 18.2 && t < 19.2 ? Math.sin(t * 30) * .15 : 0;
    ctx.save(); ctx.translate(FX - 150, 954); ctx.rotate(wig); ctx.scale(1.35, 1.35); stocking(ctx, 0, 0, 0, '#3a86ff'); ctx.restore();
    if (out) {
      const p = E.back(prog(t, 19.2, 19.5));
      drawChar(ctx, 'mochi', { x: FX - 150, y: lerp(1060, 970, p), s: .62, expr: t >= 20.0 ? 'smug' : 'joy', look: [-1, .5], noShadow: true, held: (c) => santaHat(c, -230, .85) });
      ctx.save(); ctx.translate(FX - 150, 954); ctx.scale(1.35, 1.35); rr(ctx, -50, -6, 100, 40, 14); inkFill(ctx, '#ffffff', 7); ctx.restore();
    }
    const px = keys(t, [[16.8, -100], [17.8, 300, E.out]]);
    drawChar(ctx, 'pip', { x: px, y: 1450, s: 1.0, expr: t >= 19.2 ? (t >= 20.4 ? 'laugh' : 'shock') : 'happy', look: t >= 18.2 ? [1, -.6] : [1, 0], mouth: talk('pip'), step: t < 17.8 ? t * 3 : 0,
      hl: [-150, -120], hr: t >= 20.4 ? [190, -320] : [150, -120], held: (c) => santaHat(c, -320, 1) });
    if (t >= 19.2 && t < 19.8) mark(ctx, '!', 300, 1000, 110, 19.2, '#ffe14d', .15);
    if (t >= 20.0) for (let i = 0; i < 3; i++) emo(ctx, '💖', FX - 210 + i * 60, 760 - ((t - 20 + i * .4) * 90 % 120), 40);
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep24', title: 'Types of kids WAITING for Santa 🎅', duration: 21.6, thumbT: 15.6, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#ff3d5a', '#ee2f4c', t);
        for (let i = 0; i < 10; i++) emo(ctx, ['🎅', '🍪', '🎁', '⭐'][i % 4], hash(i) * W, 700 + hash(i + 3) * 500, 60 + 10 * Math.sin(t * 4 + i));
        drawChar(ctx, 'pip', { x: 540, y: 1640, s: 1.35, expr: 'joy', look: [0, -.3], mouth: talk('pip'), hl: [-180, -330], hr: [180, -330], held: (c) => santaHat(c, -330, 1.05) });
        caption(ctx, 'Types of kids *WAITING* for Santa 🎅', 0.1, 520, 100);
        drawBubbles(ctx);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        cam(ctx, { z: 1.28, x: 540, y: 1140, shake: (i === 2 && t > 14.9 && t < 15.1) ? 14 : 0 }, () => [spy, tester, trap, cat][i](ctx, t));
        const names = [['THE SPY', '#2bd47d'], ['THE COOKIE TESTER', '#ff9f1c'], ['THE TRAP BUILDER', '#3a86ff'], ['THE CAT', '#ff5fa2']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 230, names[i][1], t0 + .05, 62);
        if (t > 20.6) caption(ctx, 'Which one are *YOU?* 🤔', 20.6, 1450, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), INK);
    } };
})();
