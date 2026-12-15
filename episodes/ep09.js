// EP09 — Types of kids opening a PRESENT (F2 types, seasonal / gift opening)
// The Shredder buries himself in paper, the Shaker hears a CRASH (it was a puzzle), the Careful One takes
// three hours on one piece of tape, and the last type is Mochi: Pip gives her a present and she sits in the box.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const lines = [
    L('pip', 0.5, .7, 'happy', { text: '🤩', x: 830, y: 980, w: 210, h: 165, tx: 680, ty: 1150 }),
    L('kid1', 3.0, .6, 'scream'),
    L('kid1', 5.35, .9, 'laugh', { text: '🧸', x: 830, y: 900, w: 210, h: 165, tx: 690, ty: 1080 }),
    L('pip', 7.9, .6, 'question', { text: '❓', x: 830, y: 880, w: 200, h: 160, tx: 690, ty: 1060 }),
    L('pip', 9.85, .45, 'gasp'),
    L('pip', 10.95, .8, 'laugh', { text: '😅', x: 830, y: 880, w: 200, h: 160, tx: 690, ty: 1060 }),
    L('bo', 12.9, .9, 'whisper', { text: '🤫', x: 860, y: 760, w: 200, h: 160, tx: 720, ty: 960 }),
    L('pip', 14.9, 1.0, 'sad'),
    L('bo', 16.0, .5, 'happy'),
    L('pip', 17.6, .7, 'happy', { text: '🎁', x: 300, y: 980, w: 200, h: 160, tx: 360, ty: 1160 }),
    L('mochi', 19.2, .7, 'purr'),
    L('pip', 20.0, .9, 'laugh'),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 1.0, name: 'sparkle' },
    { t: 2.3, name: 'whoosh' }, { t: 3.0, name: 'zip', p: 1.2 }, { t: 3.2, name: 'zip', p: 1.5 }, { t: 3.4, name: 'zip', p: 1.1 }, { t: 3.6, name: 'zip', p: 1.6 },
    { t: 3.8, name: 'zip', p: 1.3 }, { t: 4.1, name: 'whoosh', p: .7 }, { t: 4.6, name: 'thud', p: .8 }, { t: 5.2, name: 'boing' }, { t: 5.3, name: 'sparkle' },
    { t: 7.1, name: 'whoosh' }, { t: 7.6, name: 'clicks', dur: .6 }, { t: 8.6, name: 'clicks', dur: .9, p: 1.3 }, { t: 9.75, name: 'crash' }, { t: 9.8, name: 'scratch' },
    { t: 9.9, name: 'heartbeat' }, { t: 10.3, name: 'creak', p: 1.3 }, { t: 10.6, name: 'pop' }, { t: 10.9, name: 'ding' },
    { t: 11.9, name: 'whoosh' }, { t: 12.4, name: 'tiptoe' }, { t: 13.2, name: 'creak', p: 1.6, g: .6 }, { t: 14.1, name: 'rewind', dur: .8, p: 1.5 },
    { t: 15.0, name: 'crickets', dur: 1.0 }, { t: 16.0, name: 'magic' },
    { t: 16.7, name: 'whoosh' }, { t: 17.5, name: 'pop' }, { t: 18.2, name: 'zip' }, { t: 18.7, name: 'boing' }, { t: 19.0, name: 'thud', p: 1.3 }, { t: 19.15, name: 'sparkle' }, { t: 20.9, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 118, seed: 9, sections: [{ t0: 0, t1: 9.75, gain: .85 }, { t0: 10.9, t1: 14.1, gain: .8 }, { t0: 14.1, t1: 15.0, style: 'quirky', tempo: 1.6, gain: .7 }, { t0: 16.0, t1: 22.0, gain: .85 }] };
  const SEG = [2.4, 7.2, 12.0, 16.8, 22.0];

  // a wrapped present; open: 0..1 lid lift; paperLeft: 1 = fully wrapped, 0 = bare box
  function gift(c, x, y, w, h, col, rib, o = {}) {
    const open = o.open || 0, wrap = o.wrap === undefined ? 1 : o.wrap;
    c.save(); c.translate(x, y); c.rotate(o.rot || 0);
    rr(c, -w / 2, -h, w, h, 14); inkFill(c, wrap > .5 ? col : '#d9a66b', 10);
    if (wrap > .5) { c.fillStyle = rib; c.fillRect(-w * .07, -h + 5, w * .14, h - 10); }
    else { c.beginPath(); c.moveTo(-w / 2 + 20, -h + 40); c.lineTo(w / 2 - 20, -h + 40); inkLine(c, 6, 'rgba(27,21,48,.3)'); }
    if (o.content) o.content(c, -h);
    c.save(); c.translate(-w / 2 - 10, -h); c.rotate(-open * 1.1); c.translate(0, -open * 30);
    rr(c, 0, -h * .2, w + 20, h * .2, 12); inkFill(c, wrap > .5 ? col : '#d9a66b', 10);
    if (wrap > .5) {
      c.fillStyle = rib; c.fillRect((w + 20) / 2 - w * .07, -h * .2 + 5, w * .14, h * .2 - 10);
      for (const s of [-1, 1]) { ell(c, (w + 20) / 2 + s * w * .14, -h * .2 - 26, w * .14, 30, s * .5); inkFill(c, rib, 8); }
      ell(c, (w + 20) / 2, -h * .2 - 14, 18, 18); inkFill(c, rib, 8);
    }
    c.restore(); c.restore();
  }

  function room(ctx) { bgRoom(ctx, { wall: '#4fb58a', wall2: '#45a67d', window: 820, snow: true, snowPile: .4, floor: '#c98a5b' }); }

  function scraps(ctx, t, t0, t1) { // flying wrapping paper
    for (let i = 0; i < 26; i++) {
      const st = t0 + hash(i) * (t1 - t0); if (t < st) continue; const k = t - st;
      const x = 540 + (hash(i + 3) - .5) * 900 * Math.min(k * 1.6, 1); const y = 1450 - 900 * k + 1100 * k * k;
      if (y > 1700) continue;
      ctx.save(); ctx.translate(x, y); ctx.rotate(k * 9 + i); rr(ctx, -34, -24, 68, 48, 6); inkFill(ctx, i % 2 ? '#ff3d5a' : '#ffd23f', 6); ctx.restore();
    }
  }

  function shredder(ctx, t) {
    room(ctx);
    const rip = t >= 3.0; const buried = t >= 4.4 && t < 5.2; const out = t >= 5.2;
    if (!buried) {
      const shake = rip && t < 4.4 ? Math.sin(t * 70) * 40 : 0;
      drawChar(ctx, KID1, { x: 540 + (out ? 0 : shake * .3), y: out ? keys(t, [[5.2, 1500], [5.45, 1700, E.back]]) : 1700, s: 1.45,
        expr: out ? 'joy' : (rip ? 'focus' : 'joy'), look: out ? [0, 0] : [0, .9], mouth: talk('kid1'),
        hl: out ? [-180, -470] : (rip ? [-120 + shake, -60] : [-150, -80]), hr: out ? [180, -470] : (rip ? [120 - shake, -60] : [150, -80]),
        held: out ? (c, hl, hr) => emo(c, '🧸', 0, -590, 230 * pop(t, 5.2, .3)) : null });
    }
    if (!out) gift(ctx, 540, 1740, 300, 210, '#ff3d5a', '#ffd23f', { wrap: t < 4.0 ? 1 : 0, open: prog(t, 4.0, 4.3), rot: rip && t < 4.0 ? Math.sin(t * 50) * .05 : 0 });
    scraps(ctx, t, 3.0, 4.4);
    if (t >= 4.2) { // paper mountain
      const h = keys(t, [[4.2, 0], [4.5, 1, E.back], [5.2, 1], [5.4, .3]]);
      for (let i = 0; i < 18; i++) { const a = hash(i + 40) * Math.PI; const r = 330 * h * Math.sqrt(hash(i + 7));
        ctx.save(); ctx.translate(540 + Math.cos(a) * r * 1.3 - r * .1, 1760 - Math.sin(a) * r * 1.3); ctx.rotate(i);
        rr(ctx, -70, -50, 140, 100, 12); inkFill(ctx, i % 3 === 0 ? '#ffd23f' : '#ff3d5a', 8); ctx.restore(); }
    }
    if (buried) { emo(ctx, '😵', 540 + Math.sin(t * 20) * 20, 1350, 120, Math.sin(t * 9) * .3); }
    if (out) for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + t; emo(ctx, '✨', 540 + Math.cos(a) * 360, 1050 + Math.sin(a) * 260, 70); }
    if (t >= 3.0 && t < 4.4) speedLines(ctx, 1100, 1700, 1, t);
    drawBubbles(ctx);
  }

  function shaker(ctx, t) {
    room(ctx);
    const crash = t >= 9.75; const open = t >= 10.55;
    const sh = t >= 7.6 && t < 9.75 ? Math.sin(t * (t > 8.6 ? 55 : 30)) * (t > 8.6 ? 120 : 55) : 0;
    const boxX = 130 + sh, boxY = -390 + (t > 8.6 && t < 9.75 ? Math.cos(t * 40) * 40 : 0);
    drawChar(ctx, 'pip', { x: 420, y: 1720, s: 1.5, expr: open ? (t >= 10.9 ? 'laugh' : 'shock') : (crash ? 'shock' : (t > 8.6 ? 'focus' : 'happy')),
      sweat: crash && !open ? 1 : 0, squash: crash && t < 10.0 ? -.12 : 0, look: open ? [.8, .4] : [.8, -.2],
      hl: open ? [-150, -120] : [boxX - 160, boxY + 20], hr: open ? [150, -120] : [boxX + 120, boxY + 30],
      held: open ? null : (c) => gift(c, boxX, boxY + 110, 210, 170, '#3a86ff', '#ffffff') });
    if (open) {
      gift(ctx, 790, 1760, 250, 170, '#3a86ff', '#ffffff', { open: 1, content: (c, top) => { emo(c, '🧩', -40, top - 30 - 90 * pop(t, 10.6, .3), 120); emo(c, '🧩', 50, top - 10 - 140 * pop(t, 10.7, .3), 110, .5); } });
      if (t >= 10.85) { const p = pop(t, 10.85, .3); ctx.save(); ctx.translate(790, 1180); ctx.scale(p, p); rr(ctx, -200, -55, 400, 110, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, 'A PUZZLE 🧩', 0, 4, 58, { stroke: 10 }); ctx.restore(); }
    }
    if (t > 7.7 && t < 9.75) { for (const [x, y, t0] of [[180, 1000, 7.7], [700, 900, 8.2], [860, 1150, 8.8]]) if (t >= t0) mark(ctx, '?', x, y, 120, t0, '#ffe14d', .15); }
    if (crash && !open) { burst(ctx, 560, 1240, 150 * pop(t, 9.75, .2), '#ffe14d', 12); txt(ctx, 'CRASH!', 560, 1250, 74, { stroke: 12 }); }
    drawBubbles(ctx);
  }

  function careful(ctx, t) {
    room(ctx);
    const later = t >= 14.1; const done = t >= 16.0;
    // Pip waiting in the back, asleep after the time jump
    drawChar(ctx, 'pip', { x: 200, y: 1560, s: .95, expr: later ? 'sleepy' : 'meh', look: [1, .4], tilt: later ? -.15 : 0 });
    drawChar(ctx, 'mochi', { x: 900, y: 1580, s: .8, expr: later ? 'sleepy' : 'meh', look: [-1, .4] });
    if (later && !done) for (let i = 0; i < 3; i++) emo(ctx, '💤', 280 + i * 40 + Math.sin(t * 2 + i) * 10, 1080 - i * 60 - ((t * 60) % 60), 60 - i * 8);
    const peel = done ? 1 : (later ? .15 + prog(t, 14.1, 16.0) * .2 : prog(t, 12.4, 14.1) * .15);
    drawChar(ctx, 'bo', { x: 560, y: 1800, s: 1.25, expr: done ? 'joy' : 'focus', look: [0, .9], mouth: talk('bo'), tilt: done ? 0 : .05,
      hl: done ? [-180, -560] : [-60, -230], hr: done ? [180, -560] : [80 + peel * 80, -260 - peel * 40],
      held: done ? (c) => emo(c, '🎧', 0, -680, 220 * pop(t, 16.0, .3)) : null });
    if (!done) {
      gift(ctx, 560, 1640, 260, 180, '#8338ec', '#ffd23f');
      ctx.beginPath(); ctx.moveTo(500, 1560); ctx.lineTo(500 + peel * 200, 1560 - peel * 120); inkLine(ctx, 14, 'rgba(255,255,255,.9)');
    } else {
      for (let i = 0; i < 6; i++) { rr(ctx, 760, 1720 - i * 22, 200, 22, 4); inkFill(ctx, i % 2 ? '#8338ec' : '#a46bff', 5); } // neatly folded paper
    }
    if (later && !done) {
      const p = pop(t, 14.1, .3); ctx.save(); ctx.translate(540, 430); ctx.scale(p, p); rr(ctx, -300, -60, 600, 120, 30); inkFill(ctx, '#2b2842', 8);
      txt(ctx, '3 HOURS LATER ⏳', 0, 4, 60, { stroke: 10 }); ctx.restore();
    }
    drawBubbles(ctx);
  }

  function cat(ctx, t) {
    room(ctx);
    const given = t >= 17.5; const opened = t >= 18.2; const inBox = t >= 19.0;
    drawChar(ctx, 'pip', { x: 290, y: 1720, s: 1.4, expr: t >= 20.0 ? 'laugh' : (inBox ? 'shock' : 'happy'), look: [1, .3],
      hl: given ? [-150, -110] : [60, -300], hr: given ? [150, -110] : [220, -300],
      held: given ? null : (c) => gift(c, 140, -190, 200, 150, '#ff5fa2', '#ffffff') });
    const bx = 760;
    if (given) {
      if (opened && !inBox) emo(ctx, '🐟', 560, 1600 + (1 - pop(t, 18.3, .3)) * 80, 110, -.3);
      if (opened && inBox) emo(ctx, '🐟', 560, 1700, 100, -1.2);
      const jump = t >= 18.6 && t < 19.0 ? prog(t, 18.6, 19.0) : (inBox ? 1 : 0);
      if (!inBox) drawChar(ctx, 'mochi', { x: lerp(930, bx, jump), y: 1760 - Math.sin(jump * Math.PI) * 360, s: 1.0, expr: opened ? 'happy' : 'meh', look: [-1, -.2], tilt: jump * -.4 });
      gift(ctx, bx, 1780, 280, 170, '#ff5fa2', '#ffffff', { open: opened ? 1 : 0, wrap: opened ? 0 : 1, content: inBox ? (c, top) => {
        drawChar(c, 'mochi', { x: 0, y: top + 120, s: 1.0, expr: 'joy', look: [-.4, 0], squash: t < 19.2 ? .15 : 0, noShadow: true }); } : null });
      if (inBox) { rr(ctx, bx - 140, 1700, 280, 80, 10); inkFill(ctx, '#d9a66b', 10); }
      if (inBox) for (let i = 0; i < 3; i++) emo(ctx, '💖', bx - 120 + i * 120, 1280 - ((t - 19 + i * .4) * 120 % 180), 70);
    } else drawChar(ctx, 'mochi', { x: 930, y: 1760, s: 1.0, expr: 'meh', look: [-1, -.2] });
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep09', title: 'Types of kids opening a PRESENT 🎁', duration: 22.0, thumbT: 19.6, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#ff4f6d', '#e8334f', t);
        drawChar(ctx, 'pip', { x: 540, y: 1700, s: 1.35, expr: 'joy', look: [0, -.3], hl: [-150, -300], hr: [150, -300],
          held: (c) => gift(c, 0, -230 + Math.sin(t * 12) * 8, 300, 220, '#3ec46d', '#ffd23f') });
        caption(ctx, 'Types of kids opening a *PRESENT* 🎁', 0.1, 520, 112);
        emo(ctx, '✨', 210, 1000, 120 * pop(t, .9, .3), -.2);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        const shake = (i === 1 && t > 9.75 && t < 10.1) || (i === 0 && t > 4.4 && t < 4.6) ? 18 : 0;
        const z = i === 1 && t > 9.75 && t < 10.55 ? 1.12 : 1;
        cam(ctx, { z, x: 540, y: 1150, shake }, () => [shredder, shaker, careful, cat][i](ctx, t));
        const names = [['THE SHREDDER', '#ff3d5a'], ['THE SHAKER', '#3a86ff'], ['THE CAREFUL ONE', '#8338ec'], ['THE CAT', '#ff5fa2']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 175, names[i][1], t0 + .05, 70);
        if (t > 20.8) caption(ctx, 'Which one are *YOU?* 🤔', 20.8, 1730, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), INK);
      if (t > 9.75 && t < 9.85) flash(ctx, .5);
    } };
})();
