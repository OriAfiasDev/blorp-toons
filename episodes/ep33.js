// EP33 — Types of kids on a SNOW DAY ❄️ (F2 types, winter)
// The Snow Angel makes a perfect angel until the tree drops its snow on him, the Snowball Sniper throws one straight at
// the camera, the One Who Stays In waves from the window with cocoa and a blanket, and the last type is Mochi, who
// touches the snow with one paw, runs back inside and steals the blanket.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 160, tx, ty });
  const lines = [
    L('pip', 0.5, .7, 'joy', B('❄️⛄', 830, 980, 680, 1150, 220)),
    L('pip', 3.0, .6, 'laugh'), L('pip', 5.2, .5, 'shock'), L('pip', 6.0, .7, 'laugh'),
    L('kid1', 8.0, .5, 'focus'), L('kid1', 10.4, .8, 'laugh'),
    L('bo', 13.0, .6, 'happy', B('☕😌', 760, 840, 660, 990)), L('bo', 15.6, .6, 'happy'),
    L('mochi', 17.6, .4, 'meow'), L('mochi', 18.4, .5, 'angry'), L('bo', 19.8, .5, 'shock'), L('mochi', 20.4, .6, 'purr', B('🧣😼', 700, 760, 680, 920)),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 0.9, name: 'sparkle' },
    { t: 2.3, name: 'whoosh' }, ...[2.8, 3.3, 3.8, 4.3].map(t => ({ t, name: 'zip', p: .8 })), { t: 5.0, name: 'creak' }, { t: 5.2, name: 'thud' }, { t: 6.0, name: 'rimshot' },
    { t: 7.1, name: 'whoosh' }, { t: 8.2, name: 'scratch' }, { t: 9.4, name: 'zoom', p: 1.2 }, { t: 9.8, name: 'slam' }, { t: 10.0, name: 'boing', p: .7 },
    { t: 11.9, name: 'whoosh' }, { t: 12.6, name: 'steam' }, { t: 14.4, name: 'gulp' }, { t: 15.4, name: 'magic', p: .8 },
    { t: 16.7, name: 'whoosh' }, { t: 17.6, name: 'tiptoe' }, { t: 18.2, name: 'bloop_up', p: 1.5 }, { t: 18.5, name: 'zip', p: 1.6 }, { t: 19.6, name: 'whoosh', p: 1.3 }, { t: 20.0, name: 'boing', p: .8 }, { t: 20.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 120, seed: 33, sections: [{ t0: 0, t1: 2.4, gain: .85 }, { t0: 2.4, t1: 7.2, gain: .8 }, { t0: 7.2, t1: 12.0, style: 'quirky', gain: .8 }, { t0: 12.0, t1: 16.8, style: 'sneaky', gain: .5 }, { t0: 16.8, t1: 21.6, style: 'quirky', gain: .85 }] };
  const SEG = [2.4, 7.2, 12.0, 16.8, 21.6];

  function outside(ctx, t) {
    ctx.fillStyle = '#bfe6ff'; ctx.fillRect(0, 0, W, 1250); ctx.fillStyle = '#f4f8ff'; ctx.fillRect(0, 1250, W, H - 1250);
    ctx.beginPath(); ctx.moveTo(0, 1252); ctx.lineTo(W, 1252); inkLine(ctx, 6, 'rgba(27,21,48,.2)');
    snowfall(ctx, t, 0, 0, W, H, 40, 5);
  }
  function tree(ctx, x, y, snow) { rr(ctx, x - 24, y - 200, 48, 200, 8); inkFill(ctx, '#8a5a3b', 7); for (let i = 0; i < 3; i++) { const w = 220 - i * 50, ty = y - 160 - i * 130; ctx.beginPath(); ctx.moveTo(x - w, ty); ctx.lineTo(x, ty - 200); ctx.lineTo(x + w, ty); ctx.closePath(); inkFill(ctx, '#2bd47d', 8); if (snow) { ctx.beginPath(); ctx.moveTo(x - w * .6, ty - 80); ctx.lineTo(x, ty - 200); ctx.lineTo(x + w * .6, ty - 80); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); } } }
  function inside(ctx, t) {
    bgRoom(ctx, { wall: '#ffd1a1', wall2: '#f2c48d', floor: '#c98a5b', floorY: 1250, window: 540, snow: true, snowPile: .5 });
  }
  function pill(ctx, text, t, t0, t1, w = 520) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -w / 2, -58, w, 116, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 60, { stroke: 10 }); ctx.restore(); }

  function angel(ctx, t) {
    outside(ctx, t);
    tree(ctx, 700, 1250, t < 5.0);
    // the angel shape grows in the snow behind Pip
    const flap = t < 4.8 ? Math.sin(t * 10) : 0;
    ctx.save(); ctx.globalAlpha = Math.min(1, (t - 2.6) * .8); ell(ctx, 480, 1340, 260 + flap * 20, 120); ctx.fillStyle = '#dbeeff'; ctx.fill(); ctx.restore();
    drawChar(ctx, 'pip', { x: 480, y: 1440, s: 1.0, expr: t >= 6.0 ? 'laugh' : t >= 5.2 ? 'shock' : 'joy', look: [0, -.6], mouth: talk('pip'), hl: [-220, -180 - flap * 120], hr: [220, -180 - flap * 120] });
    // the tree drops its snow on Pip
    if (t >= 5.0) { const k = Math.min(1, (t - 5.0) / .3); for (let i = 0; i < 9; i++) { ell(ctx, 480 + (hash(i) - .5) * 260, lerp(900, 1110 - hash(i + 3) * 40, k), 70, 40); inkFill(ctx, '#ffffff', 5); } }
    pill(ctx, 'PERFECT... 😇', t, 3.0, 5.0, 440);
    drawBubbles(ctx);
  }

  function sniper(ctx, t) {
    outside(ctx, t);
    // a snow fort; kid1 pops up, packs a snowball and throws it at the camera
    const up = t >= 7.8;
    drawChar(ctx, KID1, { x: 540, y: up ? 1300 : 1560, s: 1.0, expr: t >= 10.2 ? 'laugh' : 'smug', look: [0, .2], mouth: talk('kid1'), hl: t < 9.4 ? [-170, -380] : [-160, -160], hr: t < 9.4 ? [170, -380] : [180, -380],
      held: t >= 8.2 && t < 9.4 ? (c) => { ell(c, 0, -470, 50, 50); inkFill(c, '#fff', 6); } : null });
    for (let i = 0; i < 6; i++) { rr(ctx, 260 + i * 95, 1290, 90, 70, 16); inkFill(ctx, '#ffffff', 6); } for (let i = 0; i < 5; i++) { rr(ctx, 305 + i * 95, 1230, 90, 70, 16); inkFill(ctx, '#ffffff', 6); }
    if (t >= 9.4 && t < 9.8) { const k = prog(t, 9.4, 9.8); ell(ctx, lerp(720, 540, k), lerp(1020, 1100, k), 50 + k * 200, 50 + k * 200); inkFill(ctx, '#fff', 6); }
    drawBubbles(ctx);
  }

  function stayIn(ctx, t) {
    inside(ctx, t);
    // Bo by the window in a blanket with cocoa, waving at the kids outside
    drawChar(ctx, 'bo', { x: 640, y: 1450, s: .95, expr: 'happy', look: [-.6, -.3], mouth: talk('bo'), hl: t >= 14.8 ? [-200, -380 + Math.sin(t * 14) * 40] : [-150, -150], hr: [120, -150],
      held: (c, a, b) => emo(c, '☕', b[0] + 10, b[1] - 40, 70) });
    rr(ctx, 520, 1330, 260, 140, 40); inkFill(ctx, '#ff5fa2', 8);
    for (let i = 0; i < 2; i++) { const k = ((t * .7 + i / 2) % 1); ell(ctx, 780 + Math.sin(t * 3 + i) * 10, 1150 - k * 90, 12, 16); ctx.fillStyle = `rgba(255,255,255,${.8 * (1 - k)})`; ctx.fill(); }
    pill(ctx, 'NOPE, TOO COLD 🧣', t, 13.6, 16.8, 560);
    drawBubbles(ctx);
  }

  function cat(ctx, t) {
    const out = t < 18.8;
    if (out) {
      outside(ctx, t);
      drawChar(ctx, 'mochi', { x: t < 18.2 ? lerp(300, 520, prog(t, 16.8, 17.8)) : lerp(520, 1200, prog(t, 18.5, 18.8)), y: 1440 - (t >= 18.2 && t < 18.5 ? 120 : 0), s: .85, expr: t >= 18.2 ? 'shock' : 'focus', look: [1, .4], step: t < 17.8 ? t * 5 : 0, hl: [-120, -60], hr: t >= 17.6 && t < 18.2 ? [160, 20] : [120, -60] });
      if (t >= 18.2 && t < 18.8) txt(ctx, 'COLD!', 540, 1050, 90, { stroke: 12, col: '#3a86ff' });
    } else {
      inside(ctx, t);
      const stolen = t >= 19.6;
      drawChar(ctx, 'bo', { x: 640, y: 1450, s: .95, expr: stolen ? (t >= 20.4 ? 'meh' : 'shock') : 'happy', look: [-1, .2], mouth: talk('bo'), sweat: stolen ? 1 : 0, hl: [-150, -150], hr: [120, -150], held: (c, a, b) => emo(c, '☕', b[0] + 10, b[1] - 40, 70) });
      if (!stolen) { rr(ctx, 520, 1330, 260, 140, 40); inkFill(ctx, '#ff5fa2', 8); }
      const mx = t < 19.6 ? lerp(-100, 520, prog(t, 18.8, 19.6)) : 340;
      drawChar(ctx, 'mochi', { x: mx, y: 1450, s: .8, expr: stolen ? 'smug' : 'evil', look: [1, .2], step: t < 19.6 ? t * 6 : 0, noShadow: true });
      if (stolen) { rr(ctx, 230, 1320, 220, 140, 40); inkFill(ctx, '#ff5fa2', 8); }
    }
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep33', title: 'Types of kids on a SNOW DAY ❄️', duration: 21.6, thumbT: 9.7, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#3a86ff', '#2f76ee', t); snowfall(ctx, t, 0, 0, W, H, 50, 2);
        drawChar(ctx, 'pip', { x: 540, y: 1640, s: 1.35, expr: 'joy', look: [0, -.3], mouth: talk('pip'), hl: [-160, -330], hr: [160, -330], held: (c) => emo(c, '❄️', 0, -470, 120) });
        caption(ctx, 'Types of kids on a *SNOW DAY* ❄️', 0.1, 520, 92);
        drawBubbles(ctx);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        cam(ctx, { z: 1.28, x: 540, y: 1140, shake: (i === 1 && t > 9.8 && t < 10.0) ? 16 : 0 }, () => [angel, sniper, stayIn, cat][i](ctx, t));
        // the snowball splats on the screen
        if (i === 1 && t >= 9.8) { const k = Math.min(1, (t - 9.8) * 6); ctx.save(); ctx.globalAlpha = Math.max(0, 1 - (t - 11.2) * 1.5); for (let j = 0; j < 9; j++) { ell(ctx, 540 + (hash(j) - .5) * 600 * k, 1000 + (hash(j + 5) - .5) * 500 * k, 120 + hash(j + 2) * 80, 100); inkFill(ctx, '#ffffff', 6); } ctx.restore(); }
        const names = [['THE SNOW ANGEL', '#3a86ff'], ['THE SNOWBALL SNIPER', '#ff3d5a'], ['THE ONE WHO STAYS IN', '#ff9f1c'], ['THE CAT', '#9b5de5']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 230, names[i][1], t0 + .05, 60);
        if (t > 20.6) caption(ctx, 'Which one are *YOU?* 🤔', 20.6, 1450, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), INK);
    } };
})();
