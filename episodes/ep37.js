// EP37 — Types of kids when the WIFI goes out 📶 (F2 types)
// The Panicker sees the loading circle and runs in circles screaming; the Restarter (Kip) unplugs the router and plugs it
// back in again and again; the Calm One (Bo) shrugs and opens a book; and the last type is Mochi, who was lying on the
// router cable the whole time and looks very pleased about it.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 160, tx, ty });
  const lines = [
    L('pip', 0.5, .7, 'happy', B('📶❌', 830, 980, 680, 1150, 220)),
    L('pip', 3.4, .5, 'shock'), L('pip', 4.4, 1.2, 'scream'),
    L('kid1', 8.0, .5, 'focus'), L('kid1', 9.6, .5, 'question'), L('kid1', 11.2, .5, 'angry'),
    L('bo', 13.2, .7, 'happy'),
    L('pip', 17.8, .5, 'question'), L('mochi', 19.0, .6, 'purr'), L('pip', 19.8, .5, 'shock'),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 0.9, name: 'sparkle' },
    { t: 2.3, name: 'whoosh' }, { t: 2.8, name: 'notif', p: .7 }, { t: 3.4, name: 'buzzer' }, { t: 4.4, name: 'zoom' }, ...[5.0, 5.6, 6.2].map(t => ({ t, name: 'tiptoe', p: 1.5 })),
    { t: 7.1, name: 'whoosh' }, ...[7.8, 9.4, 11.0].map(t => ({ t, name: 'switch' })), ...[8.4, 10.0, 11.6].map(t => ({ t, name: 'ding', p: .8 })),
    { t: 11.9, name: 'whoosh' }, { t: 13.0, name: 'scribble', p: .8 }, { t: 14.0, name: 'sparkle', p: .7 }, { t: 16.0, name: 'rimshot' },
    { t: 16.7, name: 'whoosh' }, { t: 17.4, name: 'tiptoe' }, { t: 18.6, name: 'drumroll', dur: .4 }, { t: 19.2, name: 'bloop_down' }, { t: 20.6, name: 'rimshot' },
  ];
  const music = { style: 'quirky', bpm: 112, seed: 37, sections: [{ t0: 0, t1: 2.4, style: 'bouncy', gain: .85 }, { t0: 2.4, t1: 7.2, tempo: 1.3, gain: .7 }, { t0: 7.2, t1: 12.0, gain: .6 }, { t0: 12.0, t1: 16.8, style: 'sneaky', gain: .4 }, { t0: 16.8, t1: 21.6, style: 'sneaky', gain: .55 }] };
  const SEG = [2.4, 7.2, 12.0, 16.8, 21.6];

  function living(ctx, t) { bgRoom(ctx, { wall: '#7ec8e3', wall2: '#6bb9d6', floor: '#c98a5a', floorY: 1250, window: 760 }); }
  function router(ctx, x, y, on = true, t = 0) {
    rr(ctx, x - 120, y - 70, 240, 70, 14); inkFill(ctx, '#2b2842', 7);
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + s * 90, y - 70); ctx.lineTo(x + s * 110, y - 180); inkLine(ctx, 12, '#2b2842'); }
    for (let i = 0; i < 4; i++) { ell(ctx, x - 70 + i * 46, y - 35, 10, 10); ctx.fillStyle = on ? (Math.floor(t * 6 + i) % 2 ? '#2bd47d' : '#a8f0c6') : '#ff3d5a'; ctx.fill(); }
  }
  function tablet(ctx, x, y, t, ok = false) {
    rr(ctx, x - 150, y - 100, 300, 200, 24); inkFill(ctx, '#2b2842', 8); rr(ctx, x - 130, y - 80, 260, 160, 12); ctx.fillStyle = '#eaf6ff'; ctx.fill();
    if (!ok) { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 6); ctx.beginPath(); ctx.arc(0, 0, 40, 0, Math.PI * 1.5); inkLine(ctx, 12, '#3a86ff'); ctx.restore(); }
    else emo(ctx, '🎮', x, y, 90);
  }
  function pill(ctx, text, t, t0, t1, w = 520) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -w / 2, -58, w, 116, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 60, { stroke: 10 }); ctx.restore(); }

  function panic(ctx, t) {
    living(ctx, t);
    const run = t >= 4.4, a = (t - 4.4) * 4;
    const x = run ? 540 + Math.cos(a) * 220 : 420, y = run ? 1480 + Math.sin(a) * 60 : 1480;
    rr(ctx, 700, 1250, 200, 24, 6); inkFill(ctx, '#a0663e', 6); rr(ctx, 790, 1274, 20, 200, 6); inkFill(ctx, '#a0663e', 6);
    if (!run) tablet(ctx, 800, 1150, t);
    drawChar(ctx, 'pip', { x, y, s: .95, expr: t < 3.4 ? 'happy' : 'shock', look: run ? [Math.sin(a) > 0 ? -1 : 1, 0] : [1, .1], mouth: talk('pip'), step: run ? t * 8 : 0, sweat: t >= 3.4 ? 1 : 0,
      hl: t >= 3.4 ? [-200, -330] : [-150, -150], hr: t >= 3.4 ? [200, -330] : [150, -150] });
    if (run) { speedLines(ctx, x + (Math.sin(a) > 0 ? 220 : -220), y - 160, Math.sin(a) > 0 ? 1 : -1, t); tablet(ctx, 800, 1150, t); }
    pill(ctx, 'NO WIFI?! 😱', t, 3.4, 7.2, 460);
    drawBubbles(ctx);
  }
  function restart(ctx, t) {
    living(ctx, t);
    const k = (t - 7.2) % 1.6, n = Math.min(3, Math.floor((t - 7.2) / 1.6) + 1), unplug = k > .4 && k < 1.1;
    rr(ctx, 600, 1160, 300, 24, 6); inkFill(ctx, '#a0663e', 6);
    router(ctx, 750, 1160, !unplug, t);
    // the plug in Kip's hand goes in and out of the wall socket
    rr(ctx, 860, 1290, 60, 80, 10); inkFill(ctx, '#ffffff', 6);
    const px = unplug ? 720 : 870;
    drawChar(ctx, KID1, { x: 420, y: 1480, s: .95, expr: t >= 11.2 ? 'angry' : 'focus', look: [1, .1], mouth: talk('kid1'), hl: [-150, -150], hr: [unplug ? 300 : 450, -150],
      held: (c, a, b) => { rr(c, b[0] - 10, b[1] - 20, 50, 40, 8); inkFill(c, '#5b6b84', 5); } });
    ctx.beginPath(); ctx.moveTo(750, 1160); ctx.quadraticCurveTo(820, 1300, px + 30, 1330); inkLine(ctx, 8, '#2b2842');
    txt(ctx, `x${n}`, 860, 960, 90, { stroke: 12, col: '#ffd23f', rot: .1 });
    pill(ctx, 'OFF AND ON AGAIN 🔌', t, 7.6, 12.0, 620);
    drawBubbles(ctx);
  }
  function calm(ctx, t) {
    living(ctx, t);
    rr(ctx, 240, 1340, 600, 150, 40); inkFill(ctx, '#ff7b7b', 8);
    const read = t >= 13.0;
    drawChar(ctx, 'bo', { x: 540, y: 1420, s: .95, expr: read ? 'happy' : 'meh', look: read ? [0, .4] : [1, 0], mouth: talk('bo'), hl: read ? [-120, -160] : [-200, -260], hr: read ? [120, -160] : [200, -260],
      held: read ? (c, a, b) => { rr(c, a[0] - 10, a[1] - 110, (b[0] - a[0]) + 20, 120, 8); inkFill(c, '#ffd23f', 6); ctx.beginPath(); c.moveTo((a[0] + b[0]) / 2, a[1] - 110); c.lineTo((a[0] + b[0]) / 2, a[1] + 10); inkLine(c, 5); } : null });
    if (!read) emo(ctx, '🤷', 760, 1000, 90);
    if (read) for (let i = 0; i < 3; i++) { const q = ((t * .6 + i / 3) % 1); emo(ctx, '✨', 420 + i * 120, 1060 - q * 120, 50, 0, 1 - q); }
    pill(ctx, 'I HAVE A BOOK 📖', t, 13.6, 16.8, 520);
    drawBubbles(ctx);
  }
  function cat(ctx, t) {
    living(ctx, t);
    rr(ctx, 600, 1160, 300, 24, 6); inkFill(ctx, '#a0663e', 6);
    const reveal = t >= 18.6;
    router(ctx, 750, 1160, false, t);
    // the cable is under Mochi: she lies on it, squashing it flat
    ctx.beginPath(); ctx.moveTo(750, 1160); ctx.quadraticCurveTo(700, 1420, 220, 1460); inkLine(ctx, 8, '#2b2842');
    drawChar(ctx, 'mochi', { x: 360, y: 1470, s: .75, expr: reveal ? 'smug' : 'sleepy', look: [1, 0] });
    drawChar(ctx, 'pip', { x: lerp(1100, 800, prog(t, 16.8, 17.6)), y: 1490, s: .82, expr: t >= 19.8 ? 'shock' : 'question', look: [-1, .3], mouth: talk('pip'), step: t < 17.6 ? t * 6 : 0, hl: t >= 19.8 ? [-200, -330] : [-150, -150], hr: t >= 19.8 ? [200, -330] : [150, -150] });
    if (reveal) { const p = pop(t, 18.6, .3); ctx.save(); ctx.translate(360, 1410); ctx.scale(p, p); ell(ctx, 0, 0, 160, 80); ctx.lineWidth = 12; ctx.strokeStyle = '#ff3d5a'; ctx.stroke(); ctx.restore(); }
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep37', title: 'Types of kids when the WIFI goes out 📶', duration: 21.6, thumbT: 19.6, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#3a86ff', '#2f76ea', t);
        drawChar(ctx, 'pip', { x: 540, y: 1640, s: 1.35, expr: 'shock', look: [0, -.3], mouth: talk('pip'), hl: [-160, -330], hr: [160, -330], held: (c) => emo(c, '📶', 0, -480, 130) });
        caption(ctx, 'Types of kids when the *WIFI* goes out 📶', 0.1, 520, 84);
        drawBubbles(ctx);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        cam(ctx, { z: 1.28, x: 540, y: 1140, shake: (i === 0 && t > 4.4 && t < 4.7) ? 12 : 0 }, () => [panic, restart, calm, cat][i](ctx, t));
        const names = [['THE PANICKER', '#ff3d5a'], ['THE RESTARTER', '#2bd47d'], ['THE CALM ONE', '#ff9f1c'], ['THE CAT', '#9b5de5']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 230, names[i][1], t0 + .05, 60);
        if (t > 20.6) caption(ctx, 'Which one are *YOU?* 🤔', 20.6, 1450, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), INK);
    } };
})();
