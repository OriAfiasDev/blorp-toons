// EP39 — Types of kids playing HIDE AND SEEK 🙈 (F2 types)
// The Bad Hider (Kip) covers his eyes in the middle of the room and thinks nobody can see him; the Peeker (Bo) counts
// with his face to the wall, peeks through his fingers and jumps from 3 straight to 10; the Giggler (Pip) hides in the
// closet and his giggles shake the doors open; and the last type is Mochi, the pro: nobody finds her, because she is
// sitting on top of the seeker's head the whole time.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 160, tx, ty });
  const lines = [
    L('pip', 0.5, .7, 'happy', B('🙈🔍', 830, 980, 680, 1150, 220)),
    L('kid1', 3.2, .8, 'happy'), L('bo', 5.6, .6, 'laugh'), L('kid1', 6.2, .5, 'shock'),
    L('bo', 7.8, .4, 'focus'), L('bo', 8.6, .4, 'focus'), L('bo', 9.4, .4, 'focus'), L('bo', 10.4, .7, 'happy'),
    L('pip', 12.8, .5, 'laugh'), L('pip', 13.6, .5, 'laugh'), L('pip', 14.6, .8, 'laugh'), L('bo', 15.4, .6, 'laugh'),
    L('bo', 17.4, .6, 'question'), L('bo', 18.6, .6, 'question'), L('mochi', 19.6, .6, 'meow'), L('bo', 20.0, .5, 'shock'),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 0.9, name: 'sparkle' },
    { t: 2.3, name: 'whoosh' }, { t: 3.0, name: 'magic', p: 1.2 }, ...[4.2, 4.6, 5.0].map(t => ({ t, name: 'tiptoe', p: 1.3 })), { t: 5.6, name: 'boing', p: 1.2 }, { t: 6.2, name: 'rimshot' },
    { t: 7.1, name: 'whoosh' }, ...[7.8, 8.6, 9.4].map((t, i) => ({ t, name: 'tick', p: 1 + i * .1 })), { t: 9.8, name: 'scratch', p: 1.3 }, { t: 10.4, name: 'ding' }, { t: 10.9, name: 'zoom' },
    { t: 11.9, name: 'whoosh' }, ...[12.8, 13.6, 14.2].map(t => ({ t, name: 'creak', p: 1.3 })), { t: 14.6, name: 'slam', p: 1.2 }, { t: 15.4, name: 'rimshot' },
    { t: 16.7, name: 'whoosh' }, { t: 17.2, name: 'tiptoe' }, { t: 18.6, name: 'crickets' }, { t: 19.4, name: 'drumroll', dur: .3 }, { t: 19.6, name: 'boing', p: 1.2 }, { t: 20.6, name: 'rimshot' },
  ];
  const music = { style: 'sneaky', bpm: 112, seed: 39, sections: [{ t0: 0, t1: 2.4, style: 'bouncy', gain: .85 }, { t0: 2.4, t1: 7.2, gain: .6 }, { t0: 7.2, t1: 12.0, style: 'quirky', gain: .6 }, { t0: 12.0, t1: 16.8, gain: .55 }, { t0: 16.8, t1: 21.6, gain: .6 }] };
  const SEG = [2.4, 7.2, 12.0, 16.8, 21.6];

  function room(ctx) { bgRoom(ctx, { wall: '#caffbf', wall2: '#b6f0aa', floor: '#c98a5a', floorY: 1250, window: 300 }); }
  function plant(ctx, x, y) { rr(ctx, x - 60, y - 110, 120, 110, 16); inkFill(ctx, '#c97f45', 7); for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(x, y - 110); ctx.rotate(-.9 + i * .45); ell(ctx, 0, -90, 26, 80); inkFill(ctx, '#2bd47d', 6); ctx.restore(); } }
  function pill(ctx, text, t, t0, t1, w = 520) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -w / 2, -58, w, 116, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 60, { stroke: 10 }); ctx.restore(); }

  function badHider(ctx, t) {
    room(ctx);
    plant(ctx, 360, 1480);
    drawChar(ctx, KID1, { x: 600, y: 1480, s: .95, expr: t >= 6.2 ? 'shock' : 'joy', look: [0, 0], mouth: talk('kid1'), hl: t >= 6.2 ? [-200, -330] : [-120, -200], hr: t >= 6.2 ? [200, -330] : [120, -200] });
    if (t < 6.2) emo(ctx, '🙈', 600, 1300, 170);
    const bx = lerp(1250, 860, prog(t, 4.2, 5.4));
    drawChar(ctx, 'bo', { x: bx, y: 1480, s: .95, expr: t >= 5.6 ? 'laugh' : 'smug', look: [-1, 0], mouth: talk('bo'), step: t < 5.4 ? t * 6 : 0, hl: t >= 5.6 ? [-230, -200] : [-150, -160], hr: [150, -160] });
    if (t >= 6.2) mark(ctx, '!', 600, 1020, 120, 6.2, '#ffe14d', .2);
    pill(ctx, "YOU CAN'T SEE ME 🙈", t, 2.8, 7.2, 640);
    drawBubbles(ctx);
  }
  function peeker(ctx, t) {
    room(ctx);
    const turned = t >= 9.8, run = t >= 10.9;
    const x = run ? lerp(540, 1300, prog(t, 10.9, 11.9)) : 540;
    drawChar(ctx, 'bo', { x, y: 1480, s: .95, expr: turned ? 'smug' : 'focus', look: [turned ? 1 : 0, turned ? 0 : -1], mouth: talk('bo'), step: run ? t * 8 : 0,
      hl: !turned ? [-70, -360] : [-150, -160], hr: !turned ? [70, -360] : [60, -290] });
    if (turned && !run) emo(ctx, '👀', 600, 1140, 90);
    if (run) speedLines(ctx, x - 240, 1340, -1, t);
    const n = t < 7.8 ? 0 : t < 8.6 ? 1 : t < 9.4 ? 2 : t < 10.4 ? 3 : 10;
    if (n) txt(ctx, String(n), 540, 960, 200 * pop(t, [7.8, 8.6, 9.4, 10.4][Math.min(3, n === 10 ? 3 : n - 1)], .2), { stroke: 16, col: n === 10 ? '#ff3d5a' : '#ffe14d' });
    pill(ctx, 'ONE... TWO... TEN! 👀', t, 7.6, 12.0, 640);
    drawBubbles(ctx);
  }
  function giggler(ctx, t) {
    room(ctx);
    const open = t >= 14.6, shake = open ? 0 : Math.sin(t * 40) * (t > 12.6 ? 8 : 0);
    const cx = 480 + shake;
    rr(ctx, cx - 250, 820, 500, 660, 20); inkFill(ctx, '#a0663e', 8);
    if (open) { rr(ctx, cx - 230, 840, 460, 620, 12); inkFill(ctx, '#5b3a25', 0); drawChar(ctx, 'pip', { x: cx, y: 1440, s: .85, expr: 'laugh', look: [1, 0], mouth: talk('pip'), noShadow: true, hl: [-160, -170], hr: [160, -170] });
      rr(ctx, cx - 330, 840, 90, 620, 10); inkFill(ctx, '#b9774a', 7); rr(ctx, cx + 240, 840, 90, 620, 10); inkFill(ctx, '#b9774a', 7); }
    else { rr(ctx, cx - 230, 840, 225, 620, 10); inkFill(ctx, '#b9774a', 7); rr(ctx, cx + 5, 840, 225, 620, 10); inkFill(ctx, '#b9774a', 7); ell(ctx, cx - 30, 1150, 12, 12); inkFill(ctx, '#ffd23f', 4); ell(ctx, cx + 30, 1150, 12, 12); inkFill(ctx, '#ffd23f', 4); }
    [12.8, 13.6, 14.2].forEach((tt, i) => { if (t >= tt && t < tt + 1.4) { const q = prog(t, tt, tt + 1.4); txt(ctx, 'hee', cx + (i - 1) * 180, 1010 - q * 140, 64, { stroke: 10, col: '#ffe14d', alpha: 1 - q }); } });
    drawChar(ctx, 'bo', { x: 900, y: 1480, s: .95, expr: t >= 15.4 ? 'laugh' : 'smug', look: [-1, 0], mouth: talk('bo'), hl: [-150, -160], hr: [150, -160] });
    pill(ctx, 'HEE HEE HEE 🤭', t, 12.4, 16.8, 520);
    drawBubbles(ctx);
  }
  function pro(ctx, t) {
    room(ctx);
    plant(ctx, 860, 1480);
    const look = t < 17.8 ? -1 : t < 18.6 ? 1 : -1, up = t >= 20.0;
    drawChar(ctx, 'bo', { x: 540, y: 1480, s: .95, expr: up ? 'shock' : 'question', look: up ? [0, -1] : [look, 0], mouth: talk('bo'), hl: up ? [-200, -330] : [-160, -200], hr: up ? [200, -330] : [160, -200] });
    if (t < 19.6) { emo(ctx, '❓', 400 + Math.sin(t * 3) * 20, 980, 70); }
    const py = 1020 - (t >= 19.6 ? E.back(prog(t, 19.6, 20.0)) * 50 : 0);
    if (t >= 19.6) drawChar(ctx, 'mochi', { x: 540, y: py, s: .45, expr: 'smug', look: [1, 0], noShadow: true });
    pill(ctx, "WHERE'S MOCHI? 🔍", t, 17.0, 19.6, 600);
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep39', title: 'Types of kids playing HIDE AND SEEK 🙈', duration: 21.6, thumbT: 20.4, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#2bd47d', '#22c06f', t);
        drawChar(ctx, 'pip', { x: 540, y: 1640, s: 1.35, expr: 'happy', look: [0, -.3], mouth: talk('pip'), hl: [-160, -330], hr: [160, -330], held: (c) => emo(c, '🙈', 0, -480, 130) });
        caption(ctx, 'Types of kids playing *HIDE AND SEEK* 🙈', 0.1, 520, 80);
        drawBubbles(ctx);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        cam(ctx, { z: 1.28, x: 540, y: 1140, shake: (i === 2 && t > 14.6 && t < 14.9) ? 12 : 0 }, () => [badHider, peeker, giggler, pro][i](ctx, t));
        const names = [['THE BAD HIDER', '#3a86ff'], ['THE PEEKER', '#2bd47d'], ['THE GIGGLER', '#ff9f1c'], ['THE PRO', '#9b5de5']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 230, names[i][1], t0 + .05, 60);
        if (t > 20.6) caption(ctx, 'Which one are *YOU?* 🤔', 20.6, 1450, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), INK);
    } };
})();
