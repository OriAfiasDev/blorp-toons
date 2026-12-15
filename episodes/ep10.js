// EP10 — Cleaning my room in 10 seconds (F1 relatable skit, home / chores)
// Mom says clean your room. Pip speed-crams everything into the closet and passes the inspection ...
// until Mochi opens the closet door. Bo digs him out, they put it all away properly together, and Pip
// finds the controller he lost weeks ago. Loop: Mochi knocks one sock back onto the floor.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const lines = [
    L('mom', 0.2, 1.1, 'angry', { text: '🧹❗', x: 520, y: 640, w: 300, h: 200, tx: 300, ty: 860, shout: true, size: 96 }),
    L('pip', 1.1, .5, 'gasp'),
    L('pip', 1.95, .5, 'shock'),
    L('pip', 5.45, .7, 'laugh', { text: '😎', x: 260, y: 1020, w: 200, h: 160, tx: 400, ty: 1180 }),
    L('mom', 6.7, .8, 'happy', { text: '👍', x: 520, y: 700, w: 220, h: 170, tx: 300, ty: 900 }),
    L('pip', 7.5, .5, 'happy'),
    L('mochi', 8.55, .5, 'evil'),
    L('pip', 9.05, .5, 'scream', { text: '❌', x: 260, y: 1020, w: 190, h: 150, tx: 420, ty: 1180, shout: true }),
    L('pip', 10.05, .9, 'cry'),
    L('bo', 11.25, .8, 'laugh'),
    L('bo', 11.95, .6, 'talk', { text: '🤝', x: 230, y: 760, w: 200, h: 160, tx: 230, ty: 940 }),
    L('pip', 12.5, .8, 'happy', { text: '🎮❗', x: 760, y: 820, w: 240, h: 170, tx: 620, ty: 1020 }),
    L('pip', 14.3, .4, 'laugh'),
    L('bo', 14.35, .4, 'laugh'),
    L('mochi', 15.6, .4, 'meow'),
    L('pip', 16.0, .5, 'sad'),
  ];
  const ITEMS = [['🧦', 200, 1640], ['👕', 380, 1760], ['📚', 640, 1660], ['🧸', 110, 1840], ['⚽', 700, 1830], ['🎒', 300, 1560], ['🧩', 560, 1560], ['👟', 470, 1880]];
  const T_IN = (i) => 2.1 + i * .36; // when item i lands in the closet
  const sfx = [
    { t: 0.05, name: 'switch' }, { t: 0.15, name: 'zoom' }, { t: 1.05, name: 'heartbeat' }, { t: 1.8, name: 'zip', p: 1.3 },
    ...ITEMS.map((_, i) => ({ t: T_IN(i) - .25, name: 'whoosh', p: 1 + i * .08 })), ...ITEMS.map((_, i) => ({ t: T_IN(i), name: 'thud', p: 1.3, g: .5 })),
    { t: 5.2, name: 'slam' }, { t: 5.4, name: 'sparkle' }, { t: 6.2, name: 'zoom', p: .8 }, { t: 6.9, name: 'ding' }, { t: 7.9, name: 'whoosh', p: .7 },
    { t: 8.3, name: 'tiptoe' }, { t: 8.75, name: 'drumroll', dur: .6 }, { t: 9.35, name: 'creak', p: .8 }, { t: 9.6, name: 'crash' }, { t: 9.62, name: 'scratch' },
    { t: 9.8, name: 'whoosh', p: .6 }, { t: 10.0, name: 'thud' }, { t: 10.4, name: 'crickets', dur: .7 },
    { t: 11.05, name: 'whoosh' }, { t: 11.9, name: 'boing' }, { t: 12.4, name: 'magic' },
    { t: 12.9, name: 'ding', p: .9 }, { t: 13.3, name: 'ding', p: 1.0 }, { t: 13.7, name: 'ding', p: 1.15 }, { t: 14.05, name: 'ding', p: 1.3 },
    { t: 14.3, name: 'hit' }, { t: 14.35, name: 'sparkle' }, { t: 15.55, name: 'pop', p: 1.3 }, { t: 15.75, name: 'whoosh', p: 1.4 }, { t: 16.0, name: 'bloop_down' }, { t: 16.2, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 120, seed: 10, sections: [{ t0: 1.8, t1: 5.2, tempo: 1.5, gain: .85 }, { t0: 5.4, t1: 9.6, gain: .75 }, { t0: 11.9, t1: 16.0, gain: .85 }] };
  const DUR = 16.6, CX = 840, CTOP = 760, CBOT = 1490;

  function closet(ctx, t) {
    const bulge = t >= 5.2 && t < 9.6 ? .5 + .5 * Math.sin(t * 6) : (t >= 3 && t < 5.2 ? prog(t, 3, 5.2) : 0);
    const open = t >= 9.4 ? keys(t, [[9.4, 0], [9.6, 1, E.out]]) : (t >= 2.0 && t < 5.15 ? .55 : 0);
    ctx.save(); ctx.translate(CX, CBOT); ctx.scale(1 + bulge * .07, 1 - bulge * .02);
    rr(ctx, -170, CTOP - CBOT, 340, CBOT - CTOP, 16); inkFill(ctx, '#b0703f', 12);
    rr(ctx, -150, CTOP - CBOT + 20, 300, CBOT - CTOP - 40, 10); inkFill(ctx, '#3a2a1f', 8); // inside
    if (t >= 14.6) { rr(ctx, -150, -470, 300, 18, 4); inkFill(ctx, '#d9a66b', 6); } // shelf at the end
    if (t >= 14.6 && t < 15.75) emo(ctx, '🧦', 70 + prog(t, 15.5, 15.75) * 60, -500, 70);
    if (t >= 14.6) drawChar(ctx, 'mochi', { x: -30, y: -40, s: .85, expr: t >= 15.5 ? 'smug' : 'happy', look: [-1, 0], hr: [60, -150], noShadow: true });
    for (const s of [-1, 1]) { // doors
      const w = 150 * (1 - open * .85);
      ctx.save(); ctx.translate(s * 150, 0);
      rr(ctx, s > 0 ? -w : 0, CTOP - CBOT + 20, w, CBOT - CTOP - 40, 8); inkFill(ctx, '#c98a5b', 10);
      ell(ctx, s > 0 ? -w + 22 : w - 22, (CTOP - CBOT) / 2, 10, 10); inkFill(ctx, '#ffd23f', 6);
      ctx.restore();
    }
    ctx.restore();
    if (bulge > .2 && t < 9.6) { emo(ctx, '🧦', CX + 170, CBOT - 380, 60, .6); if (t > 7.2) mark(ctx, '!', CX - 220, CTOP - 40, 100, 7.2, '#ffe14d', -.2); }
  }

  function pile(ctx, t, h) { // the avalanche pile over Pip
    for (let i = 0; i < 30; i++) { const a = hash(i + 4) * Math.PI; const r = 360 * h * Math.sqrt(hash(i + 11));
      emo(ctx, ['🧦', '👕', '📚', '🧸', '⚽', '🎒', '🧩', '👟'][i % 8], 500 + Math.cos(a) * r * 1.5, 1880 - Math.sin(a) * r * 1.1, 160, i); }
  }

  window.EPISODE = { id: 'ep10', title: 'Cleaning my room in 10 seconds 🧹😅', duration: DUR, thumbT: 10.8, lines, sfx, music,
    draw(ctx, t) {
      const shake = (t > 5.2 && t < 5.4) || (t > 9.6 && t < 10.1) ? 18 : 0;
      const z = t >= 9.6 && t < 10.9 ? 1.08 : 1;
      cam(ctx, { z, x: 560, y: 1200, shake }, () => {
        bgRoom(ctx, { wall: '#f08a5d', wall2: '#e47c50', poster: 520, floor: '#b97a4e' });
        closet(ctx, t);
        // floor mess
        ITEMS.forEach(([e, x, y], i) => {
          const ti = T_IN(i); if (t >= ti && t < 14.6) return; if (t >= 14.6) return;
          if (t >= ti - .3) { const p = prog(t, ti - .3, ti); emo(ctx, e, lerp(x, CX, p), lerp(y, 1150, p) - Math.sin(p * Math.PI) * 300, 110 * (1 - p * .4), p * 8); }
          else emo(ctx, e, x, y, 110, i * .4);
        });
        // avalanche flight + pile
        if (t >= 9.6 && t < 12.4) {
          for (let i = 0; i < 10; i++) { const st = 9.6 + i * .06; if (t < st) continue; const p = prog(t, st, st + .45); if (p >= 1) continue;
            emo(ctx, ['🧦', '👕', '📚', '🧸', '⚽'][i % 5], lerp(CX, 420 + i * 18, p), lerp(1100, 1700, p) - Math.sin(p * Math.PI) * 200, 120, p * 6); }
          pile(ctx, t, keys(t, [[9.75, 0], [10.1, 1, E.back], [11.9, 1], [12.4, .2]]));
          if (t >= 10.1 && t < 12.4) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1660); ctx.clip();
            drawChar(ctx, 'pip', { x: 500, y: 1850, s: 1.4, expr: 'cry', look: [0, -.6], noArms: true, tilt: Math.sin(t * 7) * .04 }); ctx.restore();
            ['👕', '🧦', '📚', '🧸', '👟'].forEach((e, i) => emo(ctx, e, 320 + i * 90, 1730 + (i % 2) * 30, 150, i));
            if (t >= 10.3) mark(ctx, '!', 820, 1250, 130, 10.3, '#ffe14d', .2); }
        }
        // shelf items being put away properly
        if (t >= 12.6) {
          rr(ctx, 150, 900, 420, 22, 6); inkFill(ctx, '#d9a66b', 7);
          ['📚', '🧸', '🧩', '⚽'].forEach((e, i) => { const st = 12.6 + i * .4; if (t < st) return; const p = Math.min(prog(t, st, st + .3), 1);
            emo(ctx, e, lerp(470, 210 + i * 100, p), lerp(1600, 850, p) - Math.sin(p * Math.PI) * 200, 90); });
        }
        // Mom
        if (t < 1.8) drawChar(ctx, 'mom', { x: 150, y: keys(t, [[0, 2500], [.2, 1560, E.out], [1.5, 1560], [1.8, 2500, E.in]]), s: 1.0, look: [.7, 0] });
        if (t >= 6.2 && t < 8.1) drawChar(ctx, 'mom', { x: 150, y: keys(t, [[6.2, 2500], [6.45, 1560, E.out], [7.8, 1560], [8.1, 2500, E.in]]), s: 1.0, look: [t < 6.7 ? .2 : .9, 0] });
        // Mochi opens the closet
        if (t >= 8.1 && t < 10.0) { const k = prog(t, 8.1, 9.2);
          drawChar(ctx, 'mochi', { x: lerp(1180, CX + 40, E.out(k)), y: 1700 - (t >= 9.2 && t < 9.6 ? 120 * Math.sin(prog(t, 9.2, 9.6) * Math.PI) : 0), s: .95, expr: t >= 9.6 ? 'shock' : 'evil', look: [-1, -.3],
            hl: t >= 9.2 && t < 9.6 ? [-120, -330] : undefined }); }
        // Bo
        if (t >= 11.0) {
          const bx = keys(t, [[11.0, -250], [11.3, 220, E.out]]);
          const pull = t >= 11.9 && t < 12.4;
          drawChar(ctx, 'bo', { x: bx, y: 1820, s: 1.15, expr: t < 11.9 ? 'laugh' : (t >= 14.3 ? 'joy' : 'happy'), look: [1, .2], mouth: talk('bo'),
            hl: [-150, -200], hr: t >= 14.25 && t < 14.7 ? [190, -560] : (pull ? [220, -230] : [160, -260]) });
        }
        // Pip
        if (t < 1.8) drawChar(ctx, 'pip', { x: 480, y: 1760, s: 1.4, expr: t >= 1.05 ? 'shock' : 'meh', look: [-.8, -.3], squash: t >= 1.05 && t < 1.3 ? -.12 : 0, sweat: t >= 1.05 ? 1 : 0 });
        else if (t < 5.2) { // speed cleaning: zip back and forth with trails
          for (let g = 3; g >= 0; g--) { const tt = t - g * .03; const x = 470 + Math.sin(tt * 11) * 260;
            drawChar(ctx, 'pip', { x, y: 1760, s: 1.4, expr: 'focus', look: [Math.cos(tt * 11) > 0 ? 1 : -1, 0], alpha: g ? .25 : 1, tilt: Math.cos(tt * 11) * .2, hl: [-160, -260], hr: [160, -260] }); }
          speedLines(ctx, 1300, 1800, 1, t);
        } else if (t < 9.6) {
          const lean = t < 8.6;
          drawChar(ctx, 'pip', { x: lean ? 620 : 560, y: 1760, s: 1.4, expr: t >= 9.0 ? 'shock' : (lean ? 'smug' : 'nervous'), look: t >= 8.6 ? [1, 0] : [-.8, -.2], tilt: lean ? .12 : 0,
            sweat: t >= 8.6 ? 1 : 0, hr: lean ? [190, -330] : [200, -420], hl: lean ? [-150, -140] : [-180, -300] });
          if (t >= 5.4 && t < 6.2) for (let i = 0; i < 5; i++) emo(ctx, '✨', 200 + i * 150, 1500 + Math.sin(t * 6 + i) * 30, 70);
        } else if (t < 12.4) {
          if (t < 10.1) drawChar(ctx, 'pip', { x: 470, y: 1760, s: 1.4, expr: 'shock', look: [1, -.4], squash: -.1 });
          
        } else {
          const up = t < 14.6;
          drawChar(ctx, 'pip', { x: up ? 560 : 480, y: keys(t, [[12.4, 1950], [12.6, 1760, E.back]]), s: 1.4, expr: t >= 15.95 ? 'meh' : (t >= 14.3 ? 'laugh' : 'joy'), look: t >= 15.6 ? [1, -.3] : [-.3, -.2],
            hl: up ? (t >= 14.25 && t < 14.7 ? [-200, -460] : [-170, -430]) : [-90, -160], hr: up ? [170, -430] : [90, -160],
            held: (c, hl, hr) => (up && !(t >= 14.25 && t < 14.7)) ? controller(c, (hl[0] + hr[0]) / 2, hl[1] - 70, 1.1, 0) : (!up ? controller(c, 0, -170, 1.0, Math.sin(t * 8) * .05) : null) });
          if (t >= 12.5 && t < 13.6) { const p = pop(t, 12.5, .3); ctx.save(); ctx.translate(560, 560); ctx.scale(p, p); rr(ctx, -230, -55, 460, 110, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, 'FOUND IT! 🎮', 0, 4, 58, { stroke: 10 }); ctx.restore(); }
          if (t >= 14.3 && t < 14.7) burst(ctx, 390, 1240, 90 * pop(t, 14.3, .2), '#ffe14d', 10);
          if (t >= 15.75) { const p = prog(t, 15.75, 16.0); emo(ctx, '🧦', CX + 130, lerp(1000, 1700, p * p), 90, p * 3); }
        }
        drawBubbles(ctx);
      });
      if (t < 1.8) caption(ctx, 'When Mom says *CLEAN YOUR ROOM* 🧹', 0.1, 330, 96, 1.8);
      if (t >= 1.8 && t < 5.2) { const p = pop(t, 1.85, .25); ctx.save(); ctx.translate(540, 330); ctx.scale(p, p); rr(ctx, -160, -55, 320, 110, 30); inkFill(ctx, '#2b2842', 8);
        txt(ctx, '⏱ 0:' + String(Math.max(0, 10 - Math.floor(prog(t, 1.9, 5.1) * 10))).padStart(2, '0'), 0, 4, 64, { stroke: 10 }); ctx.restore(); }
      if (t >= 14.6) caption(ctx, 'Clean... for *now* 😅', 14.6, 330, 96);
      if (t > 9.6 && t < 9.7) flash(ctx, .45);
    } };
})();
