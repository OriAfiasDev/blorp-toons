// EP38 — Types of kids on the FIRST DAY BACK at school 🎒 (F2 types)
// The Sleepyhead sleeps through the alarm and runs out in pajamas; the Over-Packer (Kip) has a backpack so full it
// tips him over backwards; the Forgetter (Bo) gets to the door and remembers his homework is still on the table;
// and the last type is Mochi, who rides to school hidden in Pip's backpack and pops out at the end.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 160, tx, ty });
  const lines = [
    L('pip', 0.5, .7, 'happy', B('🎒🏫', 830, 980, 680, 1150, 220)),
    L('pip', 4.2, .5, 'shock'), L('pip', 5.0, 1.0, 'scream'),
    L('kid1', 8.0, .6, 'happy'), L('kid1', 10.4, .6, 'shock'),
    L('bo', 13.0, .6, 'happy'), L('bo', 14.6, .5, 'gasp'), L('bo', 15.4, .6, 'nervous'),
    L('pip', 18.0, .5, 'happy'), L('mochi', 19.2, .6, 'meow'), L('pip', 19.8, .5, 'shock'),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 0.9, name: 'sparkle' },
    { t: 2.3, name: 'whoosh' }, ...[2.8, 3.2, 3.6, 4.0].map(t => ({ t, name: 'notif', p: 1.3 })), { t: 4.2, name: 'boing', p: 1.3 }, { t: 5.0, name: 'zoom' }, ...[5.4, 5.8, 6.2].map(t => ({ t, name: 'tiptoe', p: 1.5 })),
    { t: 7.1, name: 'whoosh' }, ...[7.8, 8.4, 9.0, 9.6].map(t => ({ t, name: 'pop', p: 1.2 })), { t: 10.4, name: 'creak' }, { t: 10.8, name: 'thud' }, { t: 11.2, name: 'trombone', p: 1.3 },
    { t: 11.9, name: 'whoosh' }, { t: 12.6, name: 'tiptoe' }, { t: 14.6, name: 'ding' }, { t: 15.4, name: 'zoom', p: .9 }, { t: 16.2, name: 'rimshot' },
    { t: 16.7, name: 'whoosh' }, { t: 17.2, name: 'tiptoe', p: 1.2 }, { t: 18.8, name: 'drumroll', dur: .4 }, { t: 19.2, name: 'boing', p: 1.2 }, { t: 20.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 116, seed: 38, sections: [{ t0: 0, t1: 2.4, gain: .85 }, { t0: 2.4, t1: 7.2, tempo: 1.2, gain: .7 }, { t0: 7.2, t1: 12.0, style: 'quirky', gain: .6 }, { t0: 12.0, t1: 16.8, gain: .55 }, { t0: 16.8, t1: 21.6, style: 'quirky', gain: .6 }] };
  const SEG = [2.4, 7.2, 12.0, 16.8, 21.6];

  function hall(ctx) { bgRoom(ctx, { wall: '#ffd6a5', wall2: '#ffc98c', floor: '#c98a5a', floorY: 1250, door: 820 }); }
  function backpack(ctx, x, y, s = 1, col = '#ff5a5f', full = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + full * .5), s * (1 + full * .8));
    rr(ctx, -70, -100, 140, 160, 30); inkFill(ctx, col, 7); rr(ctx, -50, -10, 100, 50, 14); inkFill(ctx, 'rgba(0,0,0,.12)', 0);
    if (full) { emo(ctx, '📚', -30, -110, 50); emo(ctx, '🧸', 30, -120, 50); emo(ctx, '🍎', 0, -140, 44); }
    ctx.restore();
  }
  function pill(ctx, text, t, t0, t1, w = 520) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -w / 2, -58, w, 116, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 60, { stroke: 10 }); ctx.restore(); }

  function sleepy(ctx, t) {
    bgRoom(ctx, { wall: '#a0c4ff', wall2: '#8fb6f7', floor: '#8a5a3b', floorY: 1250, window: 760 });
    const up = t >= 4.2, run = t >= 5.0;
    rr(ctx, 260, 1330, 600, 150, 20); inkFill(ctx, '#c97f45', 8); rr(ctx, 240, 1180, 40, 300, 12); inkFill(ctx, '#c97f45', 8);
    // the alarm clock rings and hops on the shelf
    const hop = !up ? Math.abs(Math.sin(t * 20)) * 14 : 0; emo(ctx, '⏰', 230, 1100 - hop, 100, Math.sin(t * 30) * .2);
    if (!run) { drawChar(ctx, 'pip', { x: 560, y: up ? 1320 : 1340, s: .85, expr: up ? 'shock' : 'sleepy', look: [0, -.2], mouth: up ? talk('pip') : 0, noShadow: true, hl: up ? [-200, -300] : [-100, -40], hr: up ? [200, -300] : [100, -40], sweat: up ? 1 : 0 }); rr(ctx, 280, 1250, 540, 120, 40); inkFill(ctx, '#ffd23f', 8); if (!up) for (let i = 0; i < 3; i++) { const q = ((t * .6 + i / 3) % 1); emo(ctx, '💤', 640 + q * 90, 1020 - q * 140, 60, 0, 1 - q); } }
    else { rr(ctx, 280, 1250, 540, 120, 40); inkFill(ctx, '#ffd23f', 8); const x = lerp(560, 1200, prog(t, 5.0, 6.4)); drawChar(ctx, 'pip', { x, y: 1480, s: .9, expr: 'shock', look: [1, 0], mouth: talk('pip'), step: t * 8, hl: [-160, -200], hr: [160, -200], held: (c, a, b) => backpack(c, b[0], b[1] + 30, .7) }); speedLines(ctx, x - 240, 1340, -1, t); }
    pill(ctx, 'ALARM? WHAT ALARM? ⏰', t, 2.8, 7.2, 660);
    drawBubbles(ctx);
  }
  function overpack(ctx, t) {
    hall(ctx);
    const n = Math.min(4, Math.floor((t - 7.6) / .6) + 1), tip = t >= 10.4 ? E.out(prog(t, 10.4, 10.9)) : 0;
    ctx.save(); ctx.translate(540, 1480); ctx.rotate(-tip * 1.3); ctx.translate(-540, -1480);
    drawChar(ctx, KID1, { x: 600, y: 1480, s: .95, expr: t >= 10.4 ? 'shock' : 'happy', look: [1, -.1], mouth: talk('kid1'), hl: [-170, -160], hr: [160, -160] });
    backpack(ctx, 390, 1330, 1.1, '#3a86ff', Math.max(0, n) / 4);
    ctx.restore();
    for (let i = 0; i < n; i++) { const it = ['📚', '🧸', '🍎', '🎮'][i]; const u = prog(t, 7.6 + i * .6, 8.0 + i * .6); if (u < 1) emo(ctx, it, lerp(900, 400, u), lerp(1100, 1180, u) - Math.sin(u * Math.PI) * 200, 80); }
    if (tip > .9) for (let i = 0; i < 3; i++) emo(ctx, '⭐', 380 + Math.cos(t * 5 + i * 2) * 110, 1180 + Math.sin(t * 5 + i * 2) * 24, 50);
    pill(ctx, 'PACKED EVERYTHING 🎒', t, 7.6, 12.0, 620);
    drawBubbles(ctx);
  }
  function forgot(ctx, t) {
    hall(ctx);
    rr(ctx, 180, 1250, 260, 24, 6); inkFill(ctx, '#a0663e', 6); rr(ctx, 200, 1274, 20, 200, 6); rr(ctx, 400, 1274, 20, 200, 6); inkFill(ctx, '#a0663e', 6);
    emo(ctx, '📄', 310, 1220, 80);
    const back = t >= 15.4, x = !back ? lerp(300, 740, prog(t, 12.2, 14.2)) : lerp(740, 380, prog(t, 15.4, 16.4));
    drawChar(ctx, 'bo', { x, y: 1480, s: .95, expr: t >= 14.6 ? 'shock' : 'happy', look: [back || t >= 14.6 ? -1 : 1, 0], mouth: talk('bo'), step: (t < 14.2 || back) ? t * 7 : 0, hl: t >= 14.6 && !back ? [-200, -330] : [-150, -160], hr: t >= 14.6 && !back ? [200, -330] : [150, -160], held: (c, a, b) => backpack(c, a[0] - 20, a[1] + 40, .6, '#2bd47d') });
    if (t >= 14.6 && t < 15.4) mark(ctx, '!', x, 1000, 120, 14.6, '#ffe14d', .2);
    if (back) speedLines(ctx, x + 240, 1340, 1, t);
    pill(ctx, 'MY HOMEWORK!! 📄', t, 14.6, 16.8, 540);
    drawBubbles(ctx);
  }
  function cat(ctx, t) {
    hall(ctx);
    const x = lerp(1000, 560, prog(t, 16.8, 18.0)), popped = t >= 19.2;
    drawChar(ctx, 'pip', { x, y: 1480, s: .95, expr: t >= 19.8 ? 'shock' : 'happy', look: [t >= 19.6 ? 1 : -1, -.1], mouth: talk('pip'), step: t < 18 ? t * 6 : 0, hl: t >= 19.8 ? [-200, -330] : [-150, -160], hr: t >= 19.8 ? [200, -330] : [150, -160] });
    const bx = x + 150, by = 1340;
    if (popped) drawChar(ctx, 'mochi', { x: bx, y: by - 90 - E.back(prog(t, 19.2, 19.6)) * 40, s: .5, expr: 'smug', look: [-1, 0], noShadow: true });
    backpack(ctx, bx, by, .9, '#ff5a5f');
    if (!popped && t > 18.2) { const w = Math.sin(t * 24) * 6; ctx.save(); ctx.translate(bx + w, by - 40); emo(ctx, '❓', 0, -140, 60); ctx.restore(); }
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep38', title: 'Types of kids on the FIRST DAY BACK at school 🎒', duration: 21.6, thumbT: 19.6, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#ff9f1c', '#f59210', t);
        drawChar(ctx, 'pip', { x: 540, y: 1640, s: 1.35, expr: 'happy', look: [0, -.3], mouth: talk('pip'), hl: [-160, -330], hr: [160, -330], held: (c) => emo(c, '🎒', 0, -480, 130) });
        caption(ctx, 'Types of kids on the *FIRST DAY BACK* at school 🎒', 0.1, 520, 80);
        drawBubbles(ctx);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        cam(ctx, { z: 1.28, x: 540, y: 1140, shake: (i === 1 && t > 10.8 && t < 11.1) ? 12 : 0 }, () => [sleepy, overpack, forgot, cat][i](ctx, t));
        const names = [['THE SLEEPYHEAD', '#3a86ff'], ['THE OVER-PACKER', '#2bd47d'], ['THE FORGETTER', '#ff9f1c'], ['THE CAT', '#9b5de5']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 230, names[i][1], t0 + .05, 60);
        if (t > 20.6) caption(ctx, 'Which one are *YOU?* 🤔', 20.6, 1450, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), INK);
    } };
})();
