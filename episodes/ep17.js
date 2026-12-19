// EP17 — Types of kids at a SLEEPOVER (F2 types, winter break / sleepover)
// The First One Asleep is out cold at 8 PM, the Snack Hider pulls a whole party out of a sleeping bag,
// the Story Teller's flashlight dies and two glowing eyes appear (it's Mochi), and Mochi is also the Bed Hog.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const B = (text, x, y, tx, ty) => ({ text, x, y, w: 200, h: 160, tx, ty });
  const lines = [
    L('pip', 0.5, .7, 'happy', B('🌙', 830, 1000, 680, 1160)),
    L('pip', 2.7, .8, 'happy', B('🎮🍕', 260, 880, 300, 1060)),
    L('pip', 4.7, .5, 'talk'),
    L('kid1', 5.7, .4, 'laugh'),
    L('pip', 6.5, .6, 'sad'),
    L('kid1', 7.6, .6, 'happy', B('🍿?', 830, 880, 820, 1080)),
    L('pip', 8.0, .7, 'smug', B('😏', 250, 880, 320, 1080)),
    L('kid1', 10.9, .8, 'shock', B('🤯', 830, 880, 820, 1080)),
    L('kid1', 12.6, 1.0, 'whisper', B('🌑', 820, 820, 760, 1020)),
    L('bo', 15.0, .6, 'scream'),
    L('pip', 15.05, .6, 'scream'),
    L('mochi', 15.8, .7, 'purr', B('😺', 820, 860, 700, 1180)),
    L('pip', 18.6, .5, 'shock'),
    L('mochi', 19.6, .7, 'purr'),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 1.0, name: 'sparkle' },
    { t: 2.3, name: 'whoosh' }, { t: 3.2, name: 'bloop_down' }, { t: 3.6, name: 'crickets', dur: .8 }, { t: 4.6, name: 'pop', p: 1.4 },
    { t: 4.9, name: 'zip', p: .4 }, { t: 5.6, name: 'honk' }, { t: 6.0, name: 'zip', p: .35 }, { t: 6.5, name: 'trombone' },
    { t: 7.1, name: 'whoosh' }, { t: 7.9, name: 'zip' }, { t: 8.4, name: 'pop', p: .8 }, { t: 8.75, name: 'pop', p: .9 }, { t: 9.1, name: 'pop', p: 1.0 },
    { t: 9.45, name: 'pop', p: 1.1 }, { t: 9.8, name: 'pop', p: 1.2 }, { t: 10.15, name: 'pop', p: 1.3 }, { t: 10.5, name: 'magic' }, { t: 10.6, name: 'drumroll', dur: .3 },
    { t: 10.9, name: 'stamp' }, { t: 11.9, name: 'whoosh' }, { t: 12.3, name: 'switch' }, { t: 13.0, name: 'heartbeat' }, { t: 13.7, name: 'heartbeat' },
    { t: 14.2, name: 'switch', p: .8 }, { t: 14.3, name: 'bloop_down' }, { t: 14.6, name: 'ghost' }, { t: 14.85, name: 'switch' }, { t: 15.0, name: 'crash' },
    { t: 15.05, name: 'boing' }, { t: 15.8, name: 'ding' }, { t: 16.7, name: 'whoosh' }, { t: 17.0, name: 'crickets', dur: .7 }, { t: 17.7, name: 'creak' },
    { t: 18.5, name: 'boing', p: 1.2 }, { t: 18.85, name: 'thud' }, { t: 19.5, name: 'gulp' }, { t: 20.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 120, seed: 17, sections: [{ t0: 0, t1: 6.6, gain: .85 }, { t0: 7.2, t1: 12.0, gain: .85 }, { t0: 12.0, t1: 15.0, style: 'sneaky', gain: .75 }, { t0: 15.0, t1: 16.8, gain: .85 }, { t0: 16.8, t1: 21.6, style: 'quirky', gain: .8 }] };
  const SEG = [2.4, 7.2, 12.0, 16.8, 21.6];
  const GY = 1560;

  function nightRoom(ctx, o = {}) {
    bgRoom(ctx, { wall: o.dark ? '#1f1c45' : '#3b3680', wall2: o.dark ? '#1a173d' : '#342f74', floor: o.dark ? '#3a2a4a' : '#6b4a7a', floorY: 1350, window: 840, night: true });
    // fairy lights along the wall
    for (let i = 0; i < 9; i++) { const x = 60 + i * 120, y = 760 + Math.sin(i * 1.3) * 26; ell(ctx, x, y, 14, 18); ctx.fillStyle = ['#ffe14d', '#ff5fa2', '#7fd8ff'][i % 3]; ctx.fill(); }
    ctx.beginPath(); for (let i = 0; i < 9; i++) { const x = 60 + i * 120, y = 744 + Math.sin(i * 1.3) * 26; ctx[i ? 'lineTo' : 'moveTo'](x, y); } inkLine(ctx, 5, 'rgba(27,21,48,.6)');
    if (o.clock) { rr(ctx, 120, 880, 220, 110, 20); inkFill(ctx, '#2b2842', 8); txt(ctx, o.clock, 230, 940, 54, { stroke: 0, col: '#ff4f6d' }); }
  }
  function bag(ctx, x, y, col, w = 190) { rr(ctx, x - w, y - 270, w * 2, 300, 60); inkFill(ctx, col, 9); ctx.beginPath(); ctx.moveTo(x + w * .55, y - 250); ctx.lineTo(x + w * .55, y - 10); inkLine(ctx, 6, 'rgba(27,21,48,.45)'); rr(ctx, x - w - 20, y - 290, w * 2 + 40, 60, 30); inkFill(ctx, col, 9); }
  function pill(ctx, text, t, t0, t1, w = 520) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -w / 2, -58, w, 116, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 60, { stroke: 10 }); ctx.restore(); }
  function zzz(ctx, t, x, y, big) { for (let i = 0; i < 3; i++) { const k = ((t * .8 + i / 3) % 1); ctx.save(); ctx.globalAlpha *= 1 - k; txt(ctx, 'Z', x + k * 120 + i * 10, y - k * 200, (big ? 90 : 56) * (.6 + k), { stroke: 8, col: '#cfe8ff' }); ctx.restore(); } }

  function asleep(ctx, t) {
    nightRoom(ctx, { clock: '8:00' });
    const poke = t >= 4.6 && t < 5.3, horn = t >= 5.6 && t < 6.3, big = t >= 4.8;
    drawChar(ctx, 'bo', { x: 700, y: GY, s: 1.0, noFeet: true, expr: 'sleepy', look: [0, .6], tilt: .12 + Math.sin(t * 2) * .03, mouth: talk('bo'),
      squash: horn ? .05 : 0, hl: [-90, -120], hr: [90, -120] });
    bag(ctx, 700, GY, '#3a86ff', 210);
    ell(ctx, 700, GY + 30, 240, 30); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
    if (t >= 3.0) zzz(ctx, t, 820, 900, big);
    drawChar(ctx, 'pip', { x: 280, y: GY + 20, s: 1.05, expr: t >= 6.4 ? 'meh' : (poke ? 'focus' : 'joy'), look: [1, -.2], mouth: talk('pip'),
      hl: horn ? [70, -260] : [-90, -200], hr: poke ? [330, -330] : (horn ? [130, -260] : [90, -200]),
      held: horn ? (c) => emo(c, '🎉', 200, -300, 110, -.3) : (t < 4.6 ? (c, a, b) => emo(c, '🍿', b[0], b[1] - 20, 90) : null) });
    if (horn) for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + t * 3; emo(ctx, '✨', 540 + Math.cos(a) * 140, 1050 + Math.sin(a) * 60, 44); }
    pill(ctx, 'ALREADY ASLEEP 😴', t, 3.4, 4.5);
    drawBubbles(ctx);
  }

  function snacks(ctx, t) {
    nightRoom(ctx, { clock: '9:30' });
    const items = ['🍫', '🍪', '🍿', '🥤', '🍕', '🍩', '🧃', '🍬'];
    drawChar(ctx, KID1, { x: 820, y: GY + 20, s: 1.0, expr: t >= 10.9 ? 'shock' : (t >= 9.0 ? 'nervous' : 'happy'), look: [-1, .1], mouth: talk('kid1'),
      hl: t >= 10.9 ? [-130, -330] : [-80, -150], hr: t >= 10.9 ? [130, -330] : [80, -150] });
    const dig = t >= 7.9 && t < 10.5;
    drawChar(ctx, 'pip', { x: 300, y: GY, s: 1.05, noFeet: true, expr: t >= 10.5 ? 'smug' : (dig ? 'focus' : 'smug'), look: dig ? [0, .9] : [1, 0], mouth: talk('pip'),
      hl: dig ? [-60, -160 + Math.sin(t * 20) * 40] : [-90, -150], hr: t >= 10.5 ? [140, -380] : (dig ? [60, -160 - Math.sin(t * 20) * 40] : [90, -150]),
      held: t >= 10.5 ? (c) => emo(c, '🎂', 150, -460, 130 * pop(t, 10.5, .25)) : null });
    bag(ctx, 300, GY, '#ff5fa2');
    // snack pile growing between them
    items.forEach((e, i) => {
      const t0 = 8.4 + i * .3; if (t < t0) return;
      const k = Math.min(1, (t - t0) / .35), tx = 540 + ((i % 3) - 1) * 80, ty = GY - 40 - Math.floor(i / 3) * 80;
      emo(ctx, e, lerp(320, tx, k), lerp(GY - 260, ty, k) - Math.sin(k * Math.PI) * 220, 90, (hash(i) - .5) * .6);
    });
    if (t >= 10.9 && t < 11.3) mark(ctx, '!', 820, 1050, 120, 10.9, '#ffe14d', .15);
    pill(ctx, 'HOW?! 🤯', t, 11.0, 12.0, 380);
    drawBubbles(ctx);
  }

  function story(ctx, t) {
    const off = t >= 14.2 && t < 14.85, back = t >= 14.85;
    nightRoom(ctx, { dark: true });
    ctx.save(); ctx.globalAlpha = .45; ctx.fillStyle = '#05030f'; ctx.fillRect(0, 0, W, H); ctx.restore();
    const scared = back && t < 15.8;
    // Bo and Pip hugging on the left
    const sh = t < 14.2 ? Math.sin(t * 60) * 5 : (scared ? Math.sin(t * 70) * 9 : 0);
    const jump = scared ? Math.max(0, Math.sin(prog(t, 14.95, 15.5) * Math.PI)) * 120 : 0;
    drawChar(ctx, 'bo', { x: 360 + sh, y: GY - jump, s: .95, expr: scared ? 'shock' : 'nervous', look: [1, 0], mouth: talk('bo'), sweat: 1, hl: [-80, -330], hr: [170, -300] });
    drawChar(ctx, 'pip', { x: 300 - sh, y: GY + 30 - jump * 1.2, s: .9, expr: scared ? 'shock' : 'nervous', look: [1, 0], mouth: talk('pip'), sweat: 1, hl: [-110, -200], hr: [110, -200] });
    // story teller with a flashlight under the chin
    const fx = 780, light = !off;
    if (light) { ctx.save(); ctx.globalAlpha = .28; ctx.beginPath(); ctx.moveTo(fx - 40, GY - 230); ctx.lineTo(fx - 220, GY - 760); ctx.lineTo(fx + 220, GY - 760); ctx.closePath(); ctx.fillStyle = '#fff3a8'; ctx.fill(); ctx.restore(); }
    drawChar(ctx, KID1, { x: fx, y: GY + 20, s: 1.0, expr: back && t < 15.8 ? 'shock' : 'evil', look: [-.6, -.2], mouth: talk('kid1'),
      hl: [-60, -230], hr: [60, -230], held: (c) => { rr(c, -30, -250, 60, 110, 14); inkFill(c, '#4d4d5c', 7); ell(c, 0, -255, 34, 14); c.fillStyle = light ? '#fff6a0' : '#555'; c.fill(); } });
    if (back) drawChar(ctx, 'mochi', { x: 560, y: GY + 30, s: 1.0, expr: t >= 15.8 ? 'smug' : 'happy', look: [0, 0], squash: t < 15.0 ? .05 : 0 });
    if (off) {
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
      if (t >= 14.5) for (const s of [-1, 1]) { ell(ctx, 560 + s * 70, 1320, 34, 26 * (Math.sin(t * 9) > -.8 ? 1 : .1)); ctx.fillStyle = '#ffe14d'; ctx.fill(); ell(ctx, 560 + s * 70, 1320, 10, 22); ctx.fillStyle = '#111'; ctx.fill(); }
    }
    if (scared) { burst(ctx, 540, 1100, 140 * pop(t, 15.0, .2), '#ffe14d', 10); txt(ctx, 'AAAH!', 540, 940, 90, { stroke: 13 }); }
    if (t >= 15.8) for (let i = 0; i < 3; i++) emo(ctx, '💖', 480 + i * 80, 1150 - ((t - 15.8 + i * .4) * 110 % 160), 50);
    drawBubbles(ctx);
  }

  function hog(ctx, t) {
    nightRoom(ctx, { clock: '3:00' });
    const stretch = t >= 17.7, pushed = t >= 18.5;
    // three pillows in a row, Mochi sprawled across the middle and growing wider
    for (const x of [300, 540, 780]) { rr(ctx, x - 110, GY - 120, 220, 110, 40); inkFill(ctx, '#f4efe2', 8); }
    const sw = stretch ? 1 + .55 * E.out(prog(t, 17.7, 18.4)) : 1;
    ctx.save(); ctx.translate(540, GY - 40); ctx.scale(sw, 1); drawChar(ctx, 'mochi', { x: 0, y: 0, s: 1.15, expr: t >= 19.5 ? 'smug' : 'sleepy', look: [0, 0], noShadow: true }); ctx.restore();
    if (stretch && t < 18.6) txt(ctx, 'STRETCH...', 540, 1000, 64, { stroke: 10 });
    // Pip on the right edge, pushed onto the floor
    const px = pushed ? lerp(880, 1000, E.out(prog(t, 18.5, 18.85))) : 880, py = pushed ? lerp(GY - 60, GY + 120, prog(t, 18.5, 18.85)) - Math.sin(prog(t, 18.5, 18.85) * Math.PI) * 120 : GY - 60;
    drawChar(ctx, 'pip', { x: px, y: py, s: .85, expr: pushed ? (t >= 19.2 ? 'sad' : 'shock') : 'sleepy', look: [-1, -.3], mouth: talk('pip'), tilt: pushed ? .5 : .2 });
    // Bo squished on the left edge
    drawChar(ctx, 'bo', { x: 170, y: GY + 60, s: .8, expr: stretch ? 'meh' : 'sleepy', look: [1, 0], tilt: -.35, squash: stretch ? -.08 : 0 });
    if (t < 17.7) zzz(ctx, t, 600, 1250, false);
    if (pushed && t < 19.1) { burst(ctx, 1000, GY + 40, 90 * pop(t, 18.85, .15), '#ffe14d', 10); }
    if (t >= 19.6) for (let i = 0; i < 3; i++) emo(ctx, '👑', 540, 1180 - ((t - 19.6) * 60 % 40), 70 * pop(t, 19.6, .3));
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep17', title: 'Types of kids at a SLEEPOVER 🌙', duration: 21.6, thumbT: 15.3, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#3b3680', '#342f74', t);
        for (let i = 0; i < 14; i++) emo(ctx, '⭐', hash(i) * W, 700 + hash(i + 3) * 500, 40 + 20 * Math.sin(t * 4 + i));
        drawChar(ctx, 'pip', { x: 540, y: 1640, s: 1.35, expr: 'joy', look: [0, -.3], mouth: talk('pip'), hl: [-160, -330], hr: [160, -330],
          held: (c) => { rr(c, -150, -540, 300, 160, 60); inkFill(c, '#f4efe2', 9); } });
        caption(ctx, 'Types of kids at a *SLEEPOVER* 🌙', 0.1, 520, 104);
        emo(ctx, '✨', 210, 1000, 120 * pop(t, .9, .3), -.2);
        drawBubbles(ctx);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        const shake = (i === 2 && t > 15.0 && t < 15.4) || (i === 0 && t > 5.6 && t < 5.8) ? 16 : 0;
        cam(ctx, { z: 1.2, x: 540, y: 1120, shake }, () => [asleep, snacks, story, hog][i](ctx, t));
        const names = [['THE FIRST ONE ASLEEP', '#3a86ff'], ['THE SNACK HIDER', '#ff5fa2'], ['THE STORY TELLER', '#9b5de5'], ['THE BED HOG', '#ff9f1c']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 230, names[i][1], t0 + .05, 62);
        if (t > 20.6) caption(ctx, 'Which one are *YOU?* 🤔', 20.6, 1450, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), INK);
      if (t > 14.85 && t < 14.95) flash(ctx, .5);
    } };
})();
