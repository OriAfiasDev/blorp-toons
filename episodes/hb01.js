// HB01 — host intro for show c01 "Best of the week" (vertical clip, used inside the 16:9 show)
// Pip slides in, waves, holds up a sign "BEST OF THE WEEK!", Bo leans in with a thumbs-up and Mochi pops up
// from behind the sign. Bouncy music, Blorpish lines.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const DUR = 6.4, SIGN = 1.6, BO = 3.2, CAT = 4.3;
  const lines = [
    L('pip', 0.5, .8, 'happy', { text: '👋', x: 300, y: 900, w: 200, h: 160, tx: 440, ty: 1110 }),
    L('pip', SIGN + .3, .9, 'laugh'),
    L('bo', BO + .3, .6, 'happy', { text: '👍', x: 840, y: 860, w: 200, h: 160, tx: 840, ty: 1060 }),
    L('mochi', CAT + .1, .5, 'meow'),
    L('pip', 5.2, .6, 'laugh'),
  ];
  const sfx = [
    { t: 0.1, name: 'whoosh' }, { t: .45, name: 'boing', p: 1.2 }, { t: SIGN, name: 'stamp' }, { t: SIGN + .05, name: 'sparkle' },
    { t: BO, name: 'whoosh', p: .8 }, { t: BO + .3, name: 'ding', p: 1.2 }, { t: CAT, name: 'pop', p: 1.3 }, { t: CAT + .1, name: 'magic', g: .6 }, { t: 5.9, name: 'rimshot', g: .6 },
  ];
  const music = { style: 'bouncy', bpm: 126, seed: 101, sections: [{ t0: 0, t1: DUR, gain: .9 }] };

  window.EPISODE = { id: 'hb01', title: 'Blorp Toons Show: Best of the week', duration: DUR, thumbT: 4.8, lines, sfx, music,
    draw(ctx, t) {
      cam(ctx, { z: 1.25, x: 580, y: 1500, shake: t >= SIGN && t < SIGN + .15 ? 10 : 0 }, () => {
        bgRoom(ctx, { wall: '#ffc93c', wall2: '#ffb92e', floor: '#7f5ad6' });
        for (let i = 0; i < 10; i++) emo(ctx, ['⭐', '✨'][i % 2], 80 + hash(i + 2) * 920, 200 + hash(i + 7) * 700 + Math.sin(t * 2 + i) * 20, 70);
        // Bo leans in from the right
        if (t >= BO) drawChar(ctx, 'bo', { x: keys(t, [[BO, 1300], [BO + .35, 860, E.out]]), y: 1860, s: 1.0, expr: 'happy', look: [-1, 0], tilt: -.08, mouth: talk('bo'),
          hl: [-150, -260], hr: t >= BO + .3 ? [170, -470] : [150, -260] });
        // Pip with the sign
        const px = keys(t, [[0, -300], [.4, 400, E.back]]);
        const signUp = t >= SIGN;
        drawChar(ctx, 'pip', { x: px, y: 1840, s: 1.2, expr: t >= SIGN + .3 ? 'joy' : 'happy', look: [.3, -.2], mouth: talk('pip'),
          hl: signUp ? [-150, -520] : [-170, -300], hr: signUp ? [150, -520] : (t >= .5 && t < 1.4 ? [200, -480 + Math.sin(t * 18) * 40] : [170, -260]) });
        if (signUp) {
          const k = pop(t, SIGN, .35);
          // Mochi pops up from behind the sign
          if (t >= CAT) drawChar(ctx, 'mochi', { x: px + 150, y: 1060 - pop(t, CAT, .3) * 160 + 160, s: .7, expr: 'joy', look: [0, 0], noShadow: true });
          ctx.save(); ctx.translate(px, 1180); ctx.rotate(Math.sin(t * 3) * .03); ctx.scale(k, k);
          ctx.beginPath(); ctx.moveTo(-170, 120); ctx.lineTo(-170, 260); ctx.moveTo(170, 120); ctx.lineTo(170, 260); ctx.lineWidth = 0;
          rr(ctx, -300, -140, 600, 280, 30); inkFill(ctx, '#ffffff', 12);
          txt(ctx, 'BEST OF', 0, -45, 96, { stroke: 12, col: '#ff4f6d' });
          txt(ctx, 'THE WEEK!', 0, 75, 96, { stroke: 12, col: '#6c5ce7' });
          ctx.restore();
          if (t < SIGN + .6) burst(ctx, px, 1180, 360 * prog(t, SIGN, SIGN + .6), '#ffe14d', 14);
        }
        drawBubbles(ctx);
      });
      caption(ctx, '*Blorp Toons* Show 📺', 0.0, 260, 100);
    } };
})();