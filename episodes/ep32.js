// EP32 — Types of kids on NEW YEAR'S EVE 🎆 (F2 types, holidays)
// The Early Counter starts the countdown at 9 PM, the Sleeper is out cold in his party hat, the Confetti Cannon pops
// confetti until the room is buried, and the last type is Mochi, who blows a party horn in the Sleeper's ear right at
// midnight.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 160, tx, ty });
  const lines = [
    L('pip', 0.5, .7, 'joy', B('🎆🥳', 830, 980, 680, 1150, 220)),
    L('pip', 2.8, .5, 'joy', B('🔟❗', 300, 820, 420, 980)), L('pip', 3.6, .4, 'joy'), L('pip', 4.4, .4, 'joy'), L('pip', 5.6, .7, 'shock'),
    L('kid1', 12.6, .6, 'laugh'), L('kid1', 14.0, .6, 'laugh'), L('kid1', 15.6, .8, 'joy'),
    L('mochi', 18.0, .5, 'evil'), L('bo', 18.9, .5, 'scream'), L('pip', 19.6, .8, 'laugh'), L('mochi', 20.2, .6, 'purr', B('🎉😼', 680, 760, 700, 920)),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 0.8, name: 'sparkle' },
    { t: 2.3, name: 'whoosh' }, ...[2.8, 3.6, 4.4].map(t => ({ t, name: 'ding', p: 1.2 })), { t: 5.4, name: 'tick' }, { t: 5.6, name: 'boing', p: .6 }, { t: 6.2, name: 'crickets', dur: .8 },
    { t: 7.1, name: 'whoosh' }, { t: 8.0, name: 'heartbeat', p: .6 }, { t: 9.6, name: 'pop', p: 1.4 }, { t: 10.6, name: 'tiptoe' },
    { t: 11.9, name: 'whoosh' }, ...[12.4, 13.4, 14.4, 15.4].map(t => ({ t, name: 'pop', p: .9 })), { t: 12.45, name: 'sparkle' }, { t: 15.8, name: 'zoom', p: .7 },
    { t: 16.7, name: 'whoosh' }, { t: 17.4, name: 'tiptoe' }, { t: 18.6, name: 'honk' }, { t: 18.7, name: 'boing', p: .5 }, { t: 19.2, name: 'crash' }, { t: 19.4, name: 'sparkle' }, { t: 20.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 126, seed: 32, sections: [{ t0: 0, t1: 2.4, gain: .85 }, { t0: 2.4, t1: 7.2, gain: .8 }, { t0: 7.2, t1: 12.0, style: 'sneaky', gain: .4 }, { t0: 12.0, t1: 16.8, tempo: 1.3, gain: .9 }, { t0: 16.8, t1: 18.6, style: 'sneaky', gain: .5 }, { t0: 18.6, t1: 21.6, gain: .95 }] };
  const SEG = [2.4, 7.2, 12.0, 16.8, 21.6];
  const CON = ['#ff3d5a', '#ffe14d', '#3a86ff', '#2bd47d', '#ff5fa2', '#9b5de5'];

  function room(ctx, t, fire) {
    bgRoom(ctx, { wall: '#3b3a7a', wall2: '#34336e', floor: '#7a5a46', floorY: 1250, window: 760, night: true });
    if (fire) for (let i = 0; i < 3; i++) { const k = ((t * .9 + i / 3) % 1); burst(ctx, 640 + i * 110, 520 - k * 40, 30 + k * 90, CON[(i * 2) % 6], 9); }
  }
  function couch(ctx, x) { rr(ctx, x - 300, 1240, 600, 80, 30); inkFill(ctx, '#e85d75', 9); rr(ctx, x - 330, 1160, 60, 220, 26); inkFill(ctx, '#d14c64', 8); rr(ctx, x + 270, 1160, 60, 220, 26); inkFill(ctx, '#d14c64', 8); }
  function couchFront(ctx, x) { rr(ctx, x - 290, 1360, 580, 110, 26); inkFill(ctx, '#d14c64', 9); }
  function hat(c, y, col) { c.save(); c.translate(0, y); c.beginPath(); c.moveTo(-50, 40); c.lineTo(0, -110); c.lineTo(50, 40); c.closePath(); inkFill(c, col, 7); ell(c, 0, -110, 16, 16); inkFill(c, '#fff', 5); c.restore(); }
  function confetti(ctx, t, t0, n, seed, floorY = 1450) {
    for (let i = 0; i < n; i++) { const h = hash(i + seed), k = Math.min(1, (t - t0) * (.6 + h * .5)); if (k <= 0) continue; const x = 140 + hash(i * 3 + seed) * 800, y = lerp(700, floorY - hash(i + 7) * 200, k);
      ctx.save(); ctx.translate(x + Math.sin(t * 4 + i) * 20 * (1 - k), y); ctx.rotate(t * 3 + i); rr(ctx, -10, -5, 20, 10, 3); ctx.fillStyle = CON[i % 6]; ctx.fill(); ctx.restore(); }
  }
  function pill(ctx, text, t, t0, t1, w = 520) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -w / 2, -58, w, 116, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 60, { stroke: 10 }); ctx.restore(); }

  function counter(ctx, t) {
    room(ctx, t, false);
    clock(ctx, 300, 760, 90, 21 * 60);
    const n = t < 3.6 ? 10 : t < 4.4 ? 9 : t < 5.4 ? 8 : 8;
    drawChar(ctx, 'pip', { x: 600, y: 1450, s: 1.0, expr: t >= 5.4 ? 'shock' : 'joy', look: t >= 5.4 ? [-1, -.6] : [0, -.2], mouth: talk('pip'), sweat: t >= 5.6 ? 1 : 0,
      hl: t < 5.4 ? [-200, -330] : [-150, -150], hr: t < 5.4 ? [200, -330] : [150, -150], held: (c) => hat(c, -330, '#ffe14d') });
    if (t >= 2.6 && t < 5.4) txt(ctx, String(n), 860, 1080, 140, { stroke: 12, col: '#ffe14d' });
    pill(ctx, "IT'S 9 PM 😅", t, 5.6, 7.2, 440);
    drawBubbles(ctx);
  }

  function sleeper(ctx, t) {
    room(ctx, t, false);
    couch(ctx, 540);
    drawChar(ctx, 'bo', { x: 540, y: 1380, s: .9, noFeet: true, expr: 'sleepy', look: [0, .4], mouth: talk('bo'), tilt: .18 + Math.sin(t * 1.5) * .03, hl: [-140, -60], hr: [140, -60], held: (c) => { c.save(); c.rotate(.5); hat(c, -470, '#3a86ff'); c.restore(); } });
    couchFront(ctx, 540);
    for (let i = 0; i < 2; i++) { const k = ((t - 7.2) * .45 + i / 2) % 1; emo(ctx, '💤', 680 + k * 100, 1000 - k * 160, 50, 0, 1 - k); }
    // a party popper goes off next to him... still asleep
    if (t >= 9.6) { confetti(ctx, t, 9.6, 30, 3, 1380); }
    pill(ctx, 'STILL ASLEEP 😴', t, 10.0, 12.0, 520);
    drawBubbles(ctx);
  }

  function cannon(ctx, t) {
    room(ctx, t, false);
    const pops = [12.4, 13.4, 14.4, 15.4];
    let n = 0; for (const p of pops) if (t >= p) n++;
    // confetti piles up on the floor with every pop
    rr(ctx, 0, 1460 - n * 30, W, 600, 0); ctx.fillStyle = 'rgba(255,255,255,.0)'; ctx.fill();
    for (let j = 0; j < n; j++) confetti(ctx, t, pops[j], 26, 11 + j * 5, 1470 - j * 20);
    const recoil = pops.some(p => t >= p && t < p + .2);
    drawChar(ctx, KID1, { x: 520 - (recoil ? 20 : 0), y: 1450, s: 1.0, expr: t >= 15.6 ? 'joy' : 'laugh', look: [.6, -.5], mouth: talk('kid1'), hl: [-120, -260], hr: [160, -300],
      held: (c, a, b) => { c.save(); c.translate(b[0] + 20, b[1] - 20); c.rotate(-.7); rr(c, -24, -90, 48, 110, 10); inkFill(c, '#ff5fa2', 6); c.restore(); } });
    for (const p of pops) if (t >= p && t < p + .3) burst(ctx, 720, 1060, 120 * pop(t, p, .15), '#ffe14d', 10);
    pill(ctx, 'ONE MORE! 🎊', t, 14.6, 16.8, 460);
    drawBubbles(ctx);
  }

  function cat(ctx, t) {
    const midnight = t >= 18.6;
    room(ctx, t, midnight);
    couch(ctx, 600);
    const jump = midnight && t < 19.6 ? Math.sin(prog(t, 18.6, 19.4) * Math.PI) * 260 : 0;
    drawChar(ctx, 'bo', { x: 640, y: 1380 - jump, s: .9, noFeet: !jump, expr: midnight ? (t >= 19.6 ? 'laugh' : 'shock') : 'sleepy', look: midnight ? [-1, -.3] : [0, .4], mouth: talk('bo'), tilt: midnight ? 0 : .18,
      hl: midnight ? [-200, -380] : [-140, -60], hr: midnight ? [200, -380] : [140, -60], noShadow: jump > 10 });
    couchFront(ctx, 600);
    drawChar(ctx, 'pip', { x: 220, y: 1450, s: .85, expr: midnight ? 'laugh' : 'happy', look: [1, -.2], mouth: talk('pip'), hl: midnight ? [-200, -330] : [-140, -120], hr: midnight ? [200, -330] : [140, -120], held: (c) => hat(c, -300, '#ffe14d') });
    // Mochi tiptoes up onto the couch arm with a party horn
    const mx = t < 17.8 ? lerp(1020, 900, prog(t, 16.8, 17.8)) : 900;
    drawChar(ctx, 'mochi', { x: mx, y: 1250, s: .7, expr: midnight ? (t >= 20.0 ? 'smug' : 'joy') : 'evil', look: [-1, -.2], noShadow: true, step: t < 17.8 ? t * 4 : 0, hl: [-150, -170], hr: [120, -60],
      held: (c, a) => { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(a[0] - 90 - (t >= 18.6 && t < 19.2 ? 60 : 0), a[1] + 10); inkLine(c, 16, '#ff3d5a'); } });
    if (midnight) { confetti(ctx, t, 18.6, 30, 21); txt(ctx, '12:00', 540, 1060, 72, { stroke: 10, col: '#ffe14d' }); }
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep32', title: "Types of kids on NEW YEAR'S EVE 🎆", duration: 21.6, thumbT: 18.9, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#3b3a7a', '#34336e', t);
        for (let i = 0; i < 6; i++) { const k = ((t * .8 + i / 6) % 1); burst(ctx, 160 + hash(i) * 760, 720 + hash(i + 3) * 300, 40 + k * 90, CON[i % 6], 9); }
        drawChar(ctx, 'pip', { x: 540, y: 1640, s: 1.35, expr: 'joy', look: [0, -.3], mouth: talk('pip'), hl: [-160, -330], hr: [160, -330], held: (c) => hat(c, -470, '#ffe14d') });
        caption(ctx, "Types of kids on *NEW YEAR'S EVE* 🎆", 0.1, 520, 92);
        drawBubbles(ctx);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        cam(ctx, { z: 1.28, x: 540, y: 1140, shake: (i === 3 && t > 18.6 && t < 18.8) ? 16 : 0 }, () => [counter, sleeper, cannon, cat][i](ctx, t));
        const names = [['THE EARLY COUNTER', '#ff9f1c'], ['THE SLEEPER', '#3a86ff'], ['THE CONFETTI CANNON', '#ff5fa2'], ['THE CAT', '#2bd47d']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 230, names[i][1], t0 + .05, 62);
        if (t > 20.6) caption(ctx, 'Which one are *YOU?* 🤔', 20.6, 1450, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), INK);
    } };
})();
