// EP28 — Types of kids playing VIDEO GAMES 🎮 (F2 types, gaming)
// The Rage Quitter loses and tosses the controller onto the cushion, the Button Masher smashes every button
// and wins by accident, the Backseat Gamer points and shouts tips at the screen, and the last type is Mochi,
// who lies down on the controller and pauses the game.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 160, tx, ty });
  const lines = [
    L('pip', 0.5, .7, 'joy', B('🎮🔥', 830, 980, 680, 1150, 220)),
    L('kid1', 3.0, .6, 'focus'), L('kid1', 4.6, .5, 'shock'), L('kid1', 5.2, .9, 'angry', B('😤', 640, 840, 560, 1000)),
    L('bo', 8.0, 1.0, 'scream'), L('bo', 10.2, .7, 'shock'), L('bo', 10.9, .7, 'laugh'),
    L('pip', 12.8, .6, 'talk', B('⬅️⬆️❗', 620, 820, 560, 980, 220)), L('pip', 14.0, .6, 'talk'), L('pip', 15.2, .7, 'scream'), L('bo', 16.0, .6, 'meh'),
    L('pip', 17.8, .5, 'happy'), L('mochi', 18.8, .6, 'purr'), L('pip', 19.6, .6, 'shock'), L('mochi', 20.2, .6, 'purr', B('😼⏸️', 230, 1130, 460, 1300)),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 1.0, name: 'sparkle' },
    { t: 2.3, name: 'whoosh' }, { t: 2.8, name: 'clicks', dur: 1.6 }, { t: 4.5, name: 'buzzer' }, { t: 5.4, name: 'zip', p: 1.3 }, { t: 5.8, name: 'boing', p: .7 }, { t: 6.4, name: 'crickets', dur: .7 },
    { t: 7.1, name: 'whoosh' }, { t: 7.6, name: 'clicks', dur: 2.4 }, { t: 10.1, name: 'ding' }, { t: 10.3, name: 'sparkle' }, { t: 10.6, name: 'trombone', p: 1.4 },
    { t: 11.9, name: 'whoosh' }, { t: 12.6, name: 'clicks', dur: 1.0 }, { t: 15.0, name: 'buzzer', p: .9 }, { t: 15.6, name: 'thud', p: 1.2 }, { t: 16.2, name: 'rimshot', p: .8 },
    { t: 16.7, name: 'whoosh' }, { t: 17.6, name: 'clicks', dur: .6 }, { t: 18.6, name: 'tiptoe' }, { t: 19.0, name: 'notif', p: .7 }, { t: 19.6, name: 'scratch' }, { t: 20.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 124, seed: 28, sections: [{ t0: 0, t1: 2.4, gain: .85 }, { t0: 2.4, t1: 7.2, gain: .8 }, { t0: 7.2, t1: 12.0, tempo: 1.5, gain: .9 }, { t0: 12.0, t1: 16.8, style: 'quirky', gain: .8 }, { t0: 16.8, t1: 21.6, style: 'sneaky', gain: .65 }] };
  const SEG = [2.4, 7.2, 12.0, 16.8, 21.6];

  function room(ctx, t, screen) {
    bgRoom(ctx, { wall: '#3a86ff', wall2: '#2f74e8', floor: '#c98a5b', floorY: 1250, poster: 860 });
    monitor(ctx, 380, 860, 360, 230, (c, w, h) => { c.fillStyle = '#1e1640'; c.fillRect(0, 0, w, h); screen(c, w, h); });
    rr(ctx, 160, 1250, 440, 26, 8); inkFill(ctx, '#8a5a3b', 8); // TV bench edge
  }
  function pill(ctx, text, t, t0, t1, w = 520) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -w / 2, -58, w, 116, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 60, { stroke: 10 }); ctx.restore(); }
  const game = (label, col = '#ffe14d') => (c, w, h) => txt(c, label, w / 2, h / 2, 42, { stroke: 6, col });

  function rage(ctx, t) {
    const lost = t >= 4.5;
    room(ctx, t, lost ? game('GAME OVER', '#ff3d5a') : (c, w, h) => { c.fillStyle = '#2bd47d'; c.fillRect(0, h * .65, w, h * .35); emo(c, '🏃', w * .3 + Math.sin(t * 6) * 30, h * .6, 60); emo(c, '👾', w * .75, h * .55, 60); });
    rr(ctx, 640, 1360, 220, 70, 30); inkFill(ctx, '#ff9fc6', 8); // floor cushion
    const thrown = t >= 5.4;
    drawChar(ctx, KID1, { x: 720, y: 1460, s: 1.0, expr: thrown ? 'angry' : (lost ? 'shock' : 'focus'), look: [-1, -.2], mouth: talk('kid1'), squash: thrown && t < 5.7 ? .1 : 0,
      hl: thrown ? [-200, -330] : [-60, -110], hr: thrown ? [200, -330] : [60, -110],
      held: !thrown ? (c, a, b) => controller(c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, .75, Math.sin(t * 20) * .1) : null });
    if (thrown) { const k = Math.min(1, prog(t, 5.4, 5.9)); controller(ctx, lerp(720, 760, k), lerp(1350, 1370, k) - Math.sin(k * Math.PI) * 240, .75, k * 6); }
    if (thrown) for (let i = 0; i < 3; i++) emo(ctx, '💢', 620 + i * 100, 1020 + Math.sin(t * 8 + i) * 14, 50);
    pill(ctx, 'RAGE QUIT! 😤', t, 5.6, 7.2, 480);
    drawBubbles(ctx);
  }

  function masher(ctx, t) {
    const won = t >= 10.1;
    room(ctx, t, won ? game('YOU WIN!', '#2bd47d') : (c, w, h) => { for (let i = 0; i < 6; i++) emo(c, ['💥', '⭐', '💫'][i % 3], hash(i + Math.floor(t * 8)) * w, hash(i + 7 + Math.floor(t * 8)) * h, 40); });
    const mash = t >= 7.6 && t < 10.1;
    drawChar(ctx, 'bo', { x: 730, y: 1460, s: .95, expr: won ? (t >= 10.8 ? 'laugh' : 'shock') : (mash ? 'focus' : 'happy'), look: [-1, -.1], mouth: talk('bo'), sweat: mash ? 1 : 0,
      tilt: mash ? Math.sin(t * 40) * .04 : 0, hl: won ? [-200, -400] : [-70 + (mash ? Math.sin(t * 50) * 20 : 0), -200], hr: won ? [200, -400] : [70 + (mash ? Math.cos(t * 47) * 20 : 0), -200],
      held: !won ? (c, a, b) => controller(c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, .8, 0) : null });
    if (mash) for (let i = 0; i < 6; i++) { const k = ((t * 3 + i / 6) % 1); emo(ctx, ['🅰️', '🅱️', '⬆️', '⬇️'][i % 4], 560 - Math.abs(Math.cos(i * 1.1)) * 260 * k, 1330 - k * 300, 46, 0, 1 - k); }
    pill(ctx, 'HOW?! 😂', t, 10.3, 12.0, 360);
    drawBubbles(ctx);
  }

  function backseat(ctx, t) {
    const fail = t >= 15.0;
    room(ctx, t, fail ? game('OOPS', '#ff3d5a') : (c, w, h) => { c.fillStyle = '#2bd47d'; c.fillRect(0, h * .65, w, h * .35); emo(c, '🏃', w * .35, h * .6, 60); emo(c, '🕳️', w * .7, h * .75, 60); });
    // Bo plays sitting on the left, Pip stands behind, pointing and shouting
    drawChar(ctx, 'bo', { x: 470, y: 1470, s: .9, expr: t >= 15.8 ? 'meh' : 'focus', look: t >= 15.8 ? [1, -.2] : [-1, -.2], mouth: talk('bo'), hl: [-70, -200], hr: [70, -200],
      held: (c, a, b) => controller(c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, .75, 0) });
    const pt = Math.floor(t * 2.5) % 3;
    drawChar(ctx, 'pip', { x: 780, y: 1450, s: .95, expr: fail ? 'shock' : 'angry', look: [-1, -.3], mouth: talk('pip'),
      hl: [-190, [-260, -340, -220][pt]], hr: [160, -140], tilt: -.08 });
    if (!fail) for (let i = 0; i < 3; i++) if (Math.floor(t * 2.5 + i) % 2) emo(ctx, ['⬅️', '⬆️', '❗'][i], 560 + i * 80, 950 - i * 30, 50);
    pill(ctx, 'JUMP! NO, LEFT! 😫', t, 13.0, 15.0, 600);
    pill(ctx, 'YOU PLAY THEN 🙄', t, 15.8, 16.8, 560);
    drawBubbles(ctx);
  }

  function cat(ctx, t) {
    const paused = t >= 19.0;
    room(ctx, t, paused ? game('⏸ PAUSED', '#fff') : (c, w, h) => { c.fillStyle = '#2bd47d'; c.fillRect(0, h * .65, w, h * .35); emo(c, '🏎️', w * .3 + Math.sin(t * 4) * 50, h * .6, 60); });
    // Pip plays sitting; he sets the controller down for a second; Mochi lies down right on it
    const set = t >= 17.8;
    drawChar(ctx, 'pip', { x: 770, y: 1460, s: .95, expr: t >= 19.6 ? 'shock' : 'happy', look: t >= 18.6 ? [-1, .6] : [-1, -.1], mouth: talk('pip'), hl: [-140, -110], hr: set ? [150, -110] : [60, -110],
      held: !set ? (c, a, b) => controller(c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, .75, 0) : null });
    if (set) controller(ctx, 520, 1450, .75, 0);
    if (t >= 18.2) {
      const mx = keys(t, [[18.2, 160], [18.8, 520, E.out]]);
      drawChar(ctx, 'mochi', { x: mx, y: t >= 18.8 ? 1450 : 1470, s: .8, expr: t >= 20.0 ? 'smug' : (t >= 18.8 ? 'sleepy' : 'happy'), look: [1, .2], squash: t >= 18.8 ? .25 : 0, step: t < 18.8 ? t * 3 : 0 });
    }
    if (t >= 19.0 && t < 19.4) burst(ctx, 380, 860, 120 * pop(t, 19.0, .2), '#ffe14d', 8);
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep28', title: 'Types of kids playing VIDEO GAMES 🎮', duration: 21.6, thumbT: 5.8, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#9b5de5', '#8c4fd8', t);
        for (let i = 0; i < 10; i++) emo(ctx, ['🎮', '👾', '🕹️', '⭐'][i % 4], hash(i) * W, 700 + hash(i + 3) * 500, 60 + 10 * Math.sin(t * 4 + i));
        drawChar(ctx, 'pip', { x: 540, y: 1640, s: 1.35, expr: 'joy', look: [0, -.3], mouth: talk('pip'), hl: [-160, -420], hr: [160, -420], held: (c) => controller(c, 0, -470, 1.2, Math.sin(t * 6) * .15) });
        caption(ctx, 'Types of kids playing *VIDEO GAMES* 🎮', 0.1, 520, 96);
        drawBubbles(ctx);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        cam(ctx, { z: 1.28, x: 540, y: 1140, shake: (i === 0 && t > 5.4 && t < 5.6) ? 14 : 0 }, () => [rage, masher, backseat, cat][i](ctx, t));
        const names = [['THE RAGE QUITTER', '#ff3d5a'], ['THE BUTTON MASHER', '#ff9f1c'], ['THE BACKSEAT GAMER', '#2bd47d'], ['THE CAT', '#ff5fa2']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 230, names[i][1], t0 + .05, 62);
        if (t > 20.6) caption(ctx, 'Which one are *YOU?* 🤔', 20.6, 1450, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), INK);
    } };
})();
