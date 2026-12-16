// EP11 — The LAST 10 seconds before winter break (F4 micro POV, school / seasonal, built to loop)
// Pip stares at the classroom clock through a slow-motion countdown. The bell rings and he launches out of the
// room, meets Bo in the hall for a mid-air high-five. Day 1 at home: Pip asleep, Mochi knocks the alarm clock,
// it rings like the school bell and Pip launches off the beanbag out of pure reflex. Loop: back to the clock.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const DUR = 15.0, BELL = 6.0, HALL = 6.9, HOME = 8.6, ALARM = 12.3;
  const lines = [
    L('pip', 0.35, .45, 'gasp'),
    L('pip', 2.3, .9, 'whisper', { text: '🙏', x: 260, y: 1220, w: 200, h: 160, tx: 330, ty: 1420 }),
    L('pip', 6.05, .8, 'scream', { text: '🎉', x: 330, y: 1250, w: 220, h: 180, tx: 200, ty: 1450, shout: true }),
    L('pip', 7.35, .5, 'laugh'), L('bo', 7.45, .5, 'laugh'),
    L('pip', 8.05, .35, 'happy'), L('bo', 8.05, .35, 'happy'),
    L('mochi', 9.3, .6, 'purr'),
    L('mochi', 11.55, .5, 'evil'),
    L('pip', 12.5, .6, 'scream'),
    L('mochi', 13.9, .4, 'meow'),
    L('pip', 14.15, .55, 'laugh', { text: '😅', x: 760, y: 1180, w: 190, h: 150, tx: 900, ty: 1370 }),
  ];
  // countdown: the clock reads 10..0, the last seconds stretch out
  const TICKS = [0.4, .9, 1.4, 1.9, 2.4, 2.9, 3.4, 4.0, 4.6, 5.3, BELL];
  const secLeft = (t) => { let n = 10; for (let i = 1; i < TICKS.length; i++) if (t >= TICKS[i]) n = 10 - i; return n; };
  const sfx = [
    { t: 0.05, name: 'zoom' },
    ...TICKS.slice(1, -1).map((t, i) => ({ t, name: 'tick', p: .8 + i * .05 })),
    { t: 3.0, name: 'heartbeat', g: .7 }, { t: 4.0, name: 'heartbeat', g: .8 }, { t: 4.7, name: 'heartbeat' },
    { t: 5.35, name: 'drumroll', dur: .6, g: .8 },
    ...[0, .12, .24, .36, .48].map((d) => ({ t: BELL + d, name: 'ding', p: 1.35, g: .75 })),
    { t: BELL + .05, name: 'zip', p: 1.2 }, { t: BELL + .12, name: 'whoosh' }, { t: BELL + .35, name: 'boing', p: 1.3 },
    { t: HALL - .1, name: 'whoosh' }, { t: 7.0, name: 'zip' }, { t: 7.25, name: 'zip', p: .8 }, { t: 8.0, name: 'hit' }, { t: 8.02, name: 'sparkle' },
    { t: HOME - .1, name: 'whoosh', p: .7 }, { t: 8.9, name: 'crickets', dur: 1.3, g: .45 },
    { t: 10.9, name: 'tiptoe' }, { t: 11.85, name: 'pop', p: 1.2 }, { t: 12.1, name: 'thud', p: 1.3 },
    ...[0, .12, .24, .36, .48].map((d) => ({ t: ALARM + d, name: 'ding', p: 1.35, g: .75 })),
    { t: 12.7, name: 'zip', p: 1.2 }, { t: 12.75, name: 'whoosh' }, { t: 13.05, name: 'crash', g: .7 },
    { t: 13.7, name: 'bloop_down' }, { t: 14.4, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 126, seed: 11, sections: [{ t0: 0, t1: 3.4, gain: .45 }, { t0: BELL, t1: HOME, tempo: 1.35, gain: .95 }, { t0: HOME + .2, t1: 11.0, gain: .45 }, { t0: 12.7, t1: DUR, gain: .85 }] };

  function wallClock(ctx, x, y, r, t) {
    const n = secLeft(t), shake = t >= BELL && t < BELL + .7 ? Math.sin(t * 90) * .08 : 0;
    ctx.save(); ctx.translate(x, y); ctx.rotate(shake);
    if (t >= BELL) for (const s of [-1, 1]) { ell(ctx, s * r * .7, -r * .85, r * .32, r * .32); inkFill(ctx, '#ffd23f', 10); }
    clock(ctx, 0, 0, r, 179 + (60 - n) / 60, { sec: 60 - n });
    ctx.restore();
  }

  function classroom(ctx, t) {
    bgClass(ctx, { board: false }); snowfall(ctx, t, 110, 330, 860, 390, 18, 4, 'rgba(242,242,230,.8)');
    wallClock(ctx, 780, 1080, 150, t);
    const n = secLeft(t);
    if (t < BELL) { const p = pop(t, TICKS[10 - n] || 0, .22); txt(ctx, '0:' + String(n).padStart(2, '0'), 780, 1310, 110 * (.85 + .15 * p), { stroke: 22, col: n <= 3 ? '#ff3d5a' : '#fff' }); }
    if (t >= BELL) { const p = pop(t, BELL, .3); emo(ctx, '🔔', 780, 830, 220 * p, Math.sin(t * 60) * .3); burst(ctx, 780, 1080, 260 * p, '#ffe14d', 14, t * 3); wallClock(ctx, 780, 1080, 150, t); }
    // Pip at his desk, backpack already on
    const gone = t >= BELL + .05;
    const crouch = keys(t, [[5.0, 0], [5.9, .14, E.out], [BELL, -.22]]);
    const jit = t > 3.4 && t < BELL ? noise1(t * 30, 2) * (t - 3.4) * 4 : 0;
    const px = gone ? tw(t, BELL, BELL + .45, 330, -420, E.in) : 330 + jit;
    if (px > -400) {
      emo(ctx, '🎒', px - 160, 1600, 150, -.2);
      drawChar(ctx, 'pip', { x: px, y: 1820, s: 1.15, noFeet: true, expr: gone ? 'joy' : t > 4.0 ? 'focus' : 'nervous', look: gone ? [-1, 0] : [1, -.6],
        sweat: !gone && t > 2.0 ? clamp((t - 2) / 3) : 0, squash: crouch, tilt: gone ? -.25 : 0, hl: gone ? [-200, -260] : undefined, hr: gone ? [160, -300] : undefined });
    }
    if (gone && t < HALL) { speedLines(ctx, 1350, 1700, -1, t); dust(ctx, 330, 1760, t, BELL); for (let i = 0; i < 4; i++) emo(ctx, '📄', 560 + i * 90, 1720 - prog(t, BELL, BELL + .8) * (300 + i * 80), 70, t * (3 + i)); }
    desk(ctx, 1760);
    // chair spins after he leaves
    const spin = gone ? (t - BELL) * 14 : 0;
    ctx.save(); ctx.translate(330, 1880); ctx.scale(Math.cos(spin), 1); rr(ctx, -110, -60, 220, 40, 14); inkFill(ctx, '#ff4f6d', 9); ctx.restore();
    drawBubbles(ctx);
  }

  function hall(ctx, t) {
    bgHall(ctx, { shelf: false });
    snowfall(ctx, t, 170, 384, 200, 102, 8, 3); snowfall(ctx, t, 700, 384, 200, 102, 8, 7);
    speedLines(ctx, 1150, 1500, 1, t, 'rgba(255,255,255,.5)');
    const meet = 8.0, k = prog(t, meet - .35, meet);
    const jump = t > meet - .35 && t < meet + .5 ? -Math.sin(prog(t, meet - .35, meet + .5) * Math.PI) * 260 : 0;
    const pX = t < meet ? tw(t, HALL, meet, -250, 370, E.out) : tw(t, meet + .3, HOME, 370, 1300, E.in);
    const bX = t < meet ? tw(t, HALL + .3, meet, 1330, 740, E.out) : tw(t, meet + .3, HOME, 740, -250, E.in);
    const stepP = t * 3.4;
    drawChar(ctx, 'bo', { x: bX, y: 1680 + jump, s: 1.05, step: stepP, expr: 'joy', look: [-1, -.2], hl: t > meet - .35 && t < meet + .4 ? [-140, -470] : [-150, -230], hr: [150, -200], flip: t > meet + .3 });
    drawChar(ctx, 'pip', { x: pX, y: 1690 + jump, s: 1.05, step: stepP, expr: 'joy', look: [1, -.2], hr: t > meet - .35 && t < meet + .4 ? [150, -400] : [170, -200], hl: [-170, -200], flip: t > meet + .3 });
    emo(ctx, '🎒', pX - 160, 1530 + jump, 120, -.2);
    if (t >= meet && t < meet + .6) { const q = prog(t, meet, meet + .6); ctx.save(); ctx.globalAlpha = 1 - q; burst(ctx, 540, 1180 + jump * 0, 120 + q * 140, '#ffe14d', 12, t); ctx.restore(); emo(ctx, '✋', 540, 1180, 140 * (1 - q * .3)); }
    drawBubbles(ctx);
  }

  function alarmClock(ctx, x, y, t, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot + (t >= ALARM && t < ALARM + .8 ? Math.sin(t * 80) * .12 : 0));
    for (const s of [-1, 1]) { ell(ctx, s * 45, -62, 24, 24); inkFill(ctx, '#ffd23f', 8); rr(ctx, s * 52 - 8, 40, 16, 34, 6); inkFill(ctx, '#3d3a5c', 7); }
    ell(ctx, 0, 0, 72, 72); inkFill(ctx, '#ff4f6d', 10); clock(ctx, 0, 0, 52, 480, {});
    ctx.restore();
  }

  function home(ctx, t) {
    bgRoom(ctx, { window: 790, snow: true, snowPile: .8, poster: 200, wall: '#6f62e8', wall2: '#6253d8' });
    // side table + alarm clock (Mochi knocks it off)
    rr(ctx, 760, 1360, 240, 30, 10); inkFill(ctx, '#e0a46a', 9); rr(ctx, 860, 1390, 40, 230, 6); inkFill(ctx, '#b9824d', 8);
    const fall = prog(t, 11.95, 12.25);
    if (t < 11.95) alarmClock(ctx, 900, 1290, t);
    else alarmClock(ctx, tw(t, 11.95, 12.25, 900, 1010, E.lin), lerp(1290, 1800, E.in(fall)), t, fall * 1.6);
    if (t >= ALARM && t < ALARM + .7) { const q = prog(t, ALARM, ALARM + .7); ctx.save(); ctx.globalAlpha = 1 - q; burst(ctx, 1010, 1800, 140 + q * 100, '#ffe14d', 12, t); ctx.restore(); emo(ctx, '🔔', 960, 1600, 130, Math.sin(t * 60) * .3); }
    // beanbag
    ell(ctx, 420, 1660, 330, 120); inkFill(ctx, '#3fd6a0', 11);
    const launched = t >= 12.65;
    const asleep = t < ALARM + .2;
    if (!launched) {
      drawChar(ctx, 'pip', { x: 420, y: 1640, s: 1.15, noFeet: true, tilt: asleep ? -.35 : 0, expr: asleep ? 'sleepy' : 'shock', blink: asleep ? 1 : 0,
        look: asleep ? [0, 0] : [1, -.3], squash: t > ALARM + .2 ? -.15 : Math.sin(t * 2) * .02 });
      if (asleep) emo(ctx, '💤', 600 + Math.sin(t * 2) * 10, 1300 - (t * 40 % 60), 90, 0, .9);
      if (!asleep) mark(ctx, '!', 560, 1250, 150, ALARM + .2);
    } else if (t < 13.4) {
      const x = tw(t, 12.65, 13.05, 420, 1350, E.in), y = 1640 - Math.sin(prog(t, 12.65, 13.05) * Math.PI) * 200;
      emo(ctx, '🎒', x - 150, y - 180, 130, -.2);
      drawChar(ctx, 'pip', { x, y, s: 1.15, expr: 'scream', tilt: .3, look: [1, 0], hl: [-200, -280], hr: [200, -280] });
      speedLines(ctx, 1350, 1750, 1, t); dust(ctx, 420, 1620, t, 12.65);
    } else {
      // he comes back in, embarrassed
      const x = tw(t, 13.7, 14.3, 1300, 840, E.out);
      drawChar(ctx, 'pip', { x, y: 1700, s: 1.05, step: t < 14.3 ? t * 2 : 0, expr: 'nervous', sweat: 1, look: [-1, 0], flip: true });
    }
    // Mochi: on Pip's belly, then sneaks to the table
    let mx = 470, my = 1520, mexpr = 'sleepy';
    if (t >= 10.9 && t < 11.9) { mx = tw(t, 10.9, 11.7, 470, 820, E.inOut); my = tw(t, 10.9, 11.7, 1520, 1350, E.inOut); mexpr = 'smug'; }
    if (t >= 11.7) { mx = 820; my = 1350; mexpr = t >= 13.4 ? 'laugh' : 'evil'; }
    if (launched && t < 13.4) mexpr = 'shock';
    drawChar(ctx, 'mochi', { x: mx, y: my, s: .8, expr: mexpr, look: t >= 11.7 ? [1, 0] : [0, 0], step: t >= 10.9 && t < 11.7 ? t * 2.5 : 0,
      hr: t >= 11.8 && t < 12.1 ? [110, -120] : undefined });
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep11', title: 'The LAST 10 seconds before WINTER BREAK ❄️🔔', duration: DUR, thumbT: 5.75, lines, sfx, music,
    draw(ctx, t) {
      if (t < HALL) {
        const z = keys(t, [[0, 1.0], [3.4, 1.06], [5.9, 1.3, E.in], [BELL, 1.05, E.out]]);
        cam(ctx, { z, x: t < BELL ? lerp(540, 520, prog(t, 3.4, 5.9)) : 540, y: t < BELL ? lerp(1200, 1420, prog(t, 3.4, 5.9)) : 1200, shake: t >= BELL && t < BELL + .4 ? 20 : 0 }, () => classroom(ctx, t));
        if (t >= BELL && t < BELL + .1) flash(ctx, .6);
      } else if (t < HOME) {
        cam(ctx, { z: 1.0, shake: t >= 8.0 && t < 8.2 ? 14 : 0 }, () => hall(ctx, t));
      } else {
        cam(ctx, { z: t < ALARM ? keys(t, [[HOME, 1.0], [11.0, 1.06]]) : 1.0, shake: t >= ALARM && t < ALARM + .5 ? 16 : 0 }, () => home(ctx, t));
        if (t >= ALARM && t < ALARM + .08) flash(ctx, .5);
      }
      caption(ctx, 'The *LAST 10 SECONDS* before *WINTER BREAK* ❄️', 0.0, 270, 92, BELL);
      if (t >= HALL && t < HOME) caption(ctx, '*FREEDOM!* 🎉', HALL + .05, 300, 120, HOME - .15);
      if (t >= HOME) caption(ctx, 'Day 1 of winter break: 😴', HOME + .1, 270, 88, 12.25);
      if (t >= 13.4) caption(ctx, 'My brain is still *in school* 😅', 13.45, 270, 88);
      for (const tc of [HALL, HOME]) whipe(ctx, prog(t, tc - .18, tc + .18));
      if (t > DUR - .25) flash(ctx, prog(t, DUR - .25, DUR), '#fff');
    } };
})();
