// EP04 — Winter break: Expectation vs Reality (F3, seasonal)
// Expectation: 14 days of non-stop gaming, LEVEL 99. Reality: Mom's chore list eats a week,
// a never-ending update eats the rest, it hits 100% ... the night before school. Mochi plays instead.
// Ends on the dream room so it loops into frame 1.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const PB = { x: 870, y: 1080, w: 210, h: 165, tx: 740, ty: 1210 }; // Pip's bubble spot
  const lines = [
    L('pip', 0.9, .6, 'happy'),
    L('pip', 5.1, 1.0, 'laugh', Object.assign({ text: '😎' }, PB)),
    L('mochi', 5.4, .8, 'purr'),
    L('pip', 6.9, .45, 'happy'),
    L('pip', 7.5, .35, 'gasp'),
    L('mom', 7.8, 1.2, 'angry', { text: '🧹🧺🍽️!!', x: 565, y: 640, w: 430, h: 215, tx: 900, ty: 1000, shout: true, size: 76 }),
    L('pip', 9.3, .9, 'cry'),
    L('pip', 11.25, .5, 'sad'),
    L('pip', 12.5, .6, 'question', Object.assign({ text: '😩' }, PB)),
    L('pip', 14.05, .6, 'happy', Object.assign({ text: '🎉' }, PB)),
    L('pip', 14.7, .5, 'shock'),
    L('pip', 15.7, 1.6, 'cry'),
    L('mochi', 16.5, .6, 'meow'),
    L('mochi', 17.7, .7, 'evil'),
  ];
  const dreamFlips = Array.from({ length: 13 }, (_, i) => 2.6 + i * .185);           // DAY 2..14
  const choreFlips = Array.from({ length: 8 }, (_, i) => 9.6 + i * .18);             // DAY 2..9
  const waitFlips = [12.4, 12.9, 13.3, 13.6, 13.85];                                // DAY 10..14
  const sfx = [
    { t: 0.05, name: 'magic' }, { t: 0.2, name: 'pop' }, { t: 0.95, name: 'pop', p: 1.2 }, { t: 1.3, name: 'sparkle' },
    ...dreamFlips.map((t, i) => ({ t, name: 'tick', p: 1 + i * .04, g: .8 })),
    { t: 3.0, name: 'pop', p: 1.1 }, { t: 3.8, name: 'pop', p: 1.3 }, { t: 4.5, name: 'pop', p: 1.5 },
    { t: 5.0, name: 'ding' }, { t: 5.05, name: 'sparkle' }, { t: 5.15, name: 'boing', p: 1.2 },
    { t: 6.3, name: 'scratch' }, { t: 6.45, name: 'whoosh' }, { t: 6.75, name: 'pop', p: .8 },
    { t: 7.4, name: 'switch' }, { t: 7.45, name: 'zoom' }, { t: 7.6, name: 'thud', p: .7, g: .7 },
    { t: 9.0, name: 'whoosh' }, { t: 9.05, name: 'zip' }, { t: 9.2, name: 'zip', p: .8 }, { t: 9.35, name: 'zip', p: .6 },
    { t: 9.6, name: 'scribble', dur: 1.4, g: .7 }, ...choreFlips.map((t, i) => ({ t, name: 'tick', p: 1.1 + i * .05, g: .7 })),
    { t: 11.2, name: 'thud' }, { t: 11.35, name: 'bloop_down' }, { t: 11.5, name: 'tiptoe' }, { t: 11.8, name: 'tiptoe', p: 1.15 },
    { t: 11.6, name: 'crickets', dur: 1.3, g: .8 }, ...waitFlips.map(t => ({ t, name: 'tick', p: .9 })),
    { t: 13.85, name: 'bloop_up' }, { t: 14.0, name: 'ding' }, { t: 14.05, name: 'boing' },
    { t: 14.6, name: 'buzzer' }, { t: 14.62, name: 'scratch' }, { t: 14.65, name: 'zoom' },
    { t: 15.6, name: 'trombone' }, { t: 15.62, name: 'whoosh', p: .7 }, { t: 15.95, name: 'thud' }, { t: 16.6, name: 'melt', g: .6 }, { t: 15.95, name: 'whoosh', p: .8 }, { t: 16.25, name: 'boing', p: 1.3 },
    { t: 16.4, name: 'clicks', dur: 2.2, g: .7 }, { t: 17.0, name: 'sparkle' }, { t: 17.9, name: 'ding', p: 1.2 },
    { t: 18.95, name: 'magic' }, { t: 19.15, name: 'whoosh' },
  ];
  const music = { style: 'quirky', bpm: 118, seed: 5, sections: [
    { t0: 0, t1: 6.3, cut: true, gain: .9 }, { t0: 6.7, t1: 7.4, cut: true, gain: .8 },
    { t0: 9.0, t1: 11.15, tempo: 1.5, cut: true, gain: .75 }, { t0: 11.6, t1: 13.85, tempo: .75, cut: true, gain: .45 },
    { t0: 16.2, t1: 19.15, gain: .8 }, { t0: 19.3, t1: 20.0, gain: .9 } ] };

  const lastBefore = (t, arr) => { let k = -1; for (let i = 0; i < arr.length; i++) if (t >= arr[i]) k = i; return k; };

  function room(ctx, dream, pile) {
    bgRoom(ctx, { window: 830, snow: true, snowPile: pile, wall: dream ? '#ff9ad5' : '#6f62e8', wall2: dream ? '#ff8bcd' : '#6253d8', floor: dream ? '#b79cff' : '#c98a5b' });
  }
  function chairBack(ctx) { rr(ctx, 270, 975, 540, 540, [90, 90, 24, 24]); inkFill(ctx, '#ff4f6d', 11); rr(ctx, 320, 1025, 440, 420, 60); inkLine(ctx, 7, 'rgba(27,21,48,.35)'); }
  function seat(ctx) {
    rr(ctx, 250, 1490, 580, 90, 34); inkFill(ctx, '#ff4f6d', 11); rr(ctx, 515, 1580, 50, 120, 6); inkFill(ctx, '#3b3758', 9);
    ctx.beginPath(); ctx.moveTo(330, 1720); ctx.lineTo(750, 1720); inkLine(ctx, 44); inkLine(ctx, 26, '#3b3758');
    for (const wx of [335, 540, 745]) { ell(ctx, wx, 1745, 24, 24); inkFill(ctx, '#2b2842', 8); }
  }
  function hud(ctx, t, line, frac, col, t0, o = {}) {
    const p = pop(t, t0, .3); if (p <= .01) return;
    ctx.save(); ctx.translate(540, 870); ctx.scale(p, p);
    rr(ctx, -330, -82, 660, 164, 36); inkFill(ctx, o.bg || '#2b2842', 9);
    txt(ctx, line, 0, frac === null ? 2 : -30, 58, { stroke: 10, col: o.col || '#fff' });
    if (frac !== null) bar(ctx, -280, 18, 560, 44, frac, col);
    ctx.restore();
  }
  function cobweb(ctx, x, y, k, a0) {
    if (k <= 0) return; const r = 165 * k;
    ctx.save(); ctx.globalAlpha *= .9;
    for (let i = 0; i <= 4; i++) { const a = a0 + i / 4 * Math.PI / 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); inkLine(ctx, 4, '#ffffff'); }
    for (let j = 1; j <= 3; j++) { ctx.beginPath(); for (let i = 0; i <= 4; i++) { const a = a0 + i / 4 * Math.PI / 2, q = r * j / 3; const px = x + Math.cos(a) * q, py = y + Math.sin(a) * q; i ? ctx.quadraticCurveTo((px + x) / 2 + Math.cos(a) * q * .35, (py + y) / 2 + Math.sin(a) * q * .35, px, py) : ctx.moveTo(px, py); } inkLine(ctx, 4, '#ffffff'); }
    ctx.restore();
  }
  function choreList(ctx, t) {
    const un = prog(t, 9.0, 9.5); const top = 1360, bot = lerp(top + 50, 2000, E.out(un)); const x0 = 380, w = 320;
    rr(ctx, x0, top, w, bot - top, 6); inkFill(ctx, '#fffdf2', 8);
    ctx.save(); rr(ctx, x0, top, w, bot - top, 6); ctx.clip();
    const scroll = Math.max(0, t - 9.5) * 240;
    txt(ctx, 'CHORES', x0 + w / 2, top + 52 - scroll, 54, { col: '#ff3d5a', stroke: 0 });
    const items = ['🧹', '🍽️', '🧺', '🗑️', '🛏️', '🧽', '🐟', '❄️', '📦', '🚿', '🧦', '👕'];
    for (let i = 0; i < 24; i++) {
      const y = top + 130 + i * 90 - scroll; if (y < top - 50 || y > 2000) continue;
      emo(ctx, items[i % items.length], x0 + 60, y, 54);
      ctx.beginPath(); ctx.moveTo(x0 + 110, y); ctx.lineTo(x0 + w - 70 - (i % 3) * 25, y); inkLine(ctx, 7, '#b9b4d6');
      if (t > 9.7 + i * .1) txt(ctx, '✓', x0 + w - 32, y, 48, { col: '#4cd964', stroke: 8 });
    }
    ctx.restore();
    if (un < 1) { rr(ctx, x0 - 12, bot - 32, w + 24, 64, 32); inkFill(ctx, '#f4efe2', 8); }
  }
  function sparkles(ctx, e, a = 1) {
    ctx.save(); ctx.globalAlpha *= a;
    const g = ctx.createRadialGradient(W / 2, H / 2, H * .28, W / 2, H / 2, H * .72); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,238,250,.7)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) { const x = 70 + hash(i * 5 + 2) * 940, y = 1950 - (((e + 30) * 90 + hash(i * 9) * 1900) % 1900); emo(ctx, '✨', x, y, 46 + hash(i) * 36, 0, .75); }
    ctx.restore();
  }

  // ---- EXPECTATION (e = local time; also used for the loop tail with e in [-0.7, 0]) ----
  function dream(ctx, e) {
    room(ctx, true, .1);
    const k = lastBefore(e, dreamFlips);
    calendar(ctx, 190, 680, 1, 'DAY', String(k + 2), { sc: k < 0 ? 1 : pop(e, dreamFlips[k], .15), page: '#fff6fb' });
    chairBack(ctx);
    const mash = e > 1.0 ? noise1(e * 22, 5) * 8 : 0;
    const expr = e < 2.6 ? 'happy' : e < 5.0 ? 'focus' : 'joy';
    drawChar(ctx, 'pip', { x: 540, y: 1520, s: 1.45, noFeet: true, noShadow: true, expr, look: [0, 0], blush: .6,
      squash: e >= 5.0 && e < 5.3 ? -Math.sin(prog(e, 5.0, 5.3) * Math.PI) * .1 : 0,
      hl: [-90, -60 + mash], hr: [90, -60 - mash], held: (c) => controller(c, 0, -50, 1, mash * .01) });
    seat(ctx);
    drawChar(ctx, 'mochi', { x: 905, y: 1705, s: .85, expr: e >= 5.3 && e < 6.2 ? 'laugh' : 'happy', look: [-1, -.5] });
    for (const [x, y, t0] of [[140, 1110, 3.0], [945, 1160, 3.8], [150, 1390, 4.5]]) emo(ctx, '🏆', x, y + bob(e, 1.5, 8, x), 125 * pop(e, t0, .3), (x - 540) * -.0004);
    if (e >= 5.0) { const kk = prog(e, 5.0, 5.5); ctx.save(); ctx.globalAlpha *= 1 - kk * .6; burst(ctx, 540, 870, 260 + kk * 80, '#ffe14d', 14, e); ctx.restore(); }
    const lvl = e < 2.6 ? 1 : Math.min(99, Math.round(lerp(1, 99, prog(e, 2.6, 5.0))));
    hud(ctx, e, e >= 5.0 ? 'LEVEL 99 🏆' : `LEVEL ${lvl}`, e < 2.6 ? (e * .35) % 1 : (e >= 5.0 ? 1 : (lvl * 7 % 100) / 100), e >= 5.0 ? '#ffd23f' : '#4cd964', .95);
    if (e >= 5.0) for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + e * 1.5; emo(ctx, '🎊', 540 + Math.cos(a) * 380, 870 + Math.sin(a) * 140, 70 * pop(e, 5.0 + i * .05, .3)); }
    drawBubbles(ctx);
  }

  // ---- REALITY ----
  function calReal(t) {
    if (t >= 14.6) return { head: 'TOMORROW', headSize: 33, big: 'SCHOOL', size: 56, col: '#ff3d5a', t0: 14.6 };
    let k = lastBefore(t, waitFlips); if (k >= 0) return { head: 'DAY', big: String(10 + k), t0: waitFlips[k] };
    k = lastBefore(t, choreFlips); if (k >= 0) return { head: 'DAY', big: String(2 + k), t0: choreFlips[k] };
    return { head: 'DAY', big: '1', t0: -9 };
  }
  function reality(ctx, t) {
    room(ctx, false, keys(t, [[6.6, 0], [9.6, .05], [11, .4], [13.85, 1]]));
    const cs = calReal(t);
    calendar(ctx, 190, 680, 1, cs.head, cs.big, { sc: pop(t, cs.t0, .15), bigSize: cs.size, bigCol: cs.col, headSize: cs.headSize, headCol: t >= 14.6 ? '#2b2842' : undefined });
    if (t >= 14.6) emo(ctx, '🎒', 190, 772, 58 * pop(t, 14.7, .25));
    if (t >= 7.4 && t < 9.5) drawChar(ctx, 'mom', { x: 960, y: keys(t, [[7.4, 2500], [7.65, 1500, E.out], [9.0, 1500], [9.45, 2500, E.in]]), s: 1.05, look: [-.8, 0] });
    chairBack(ctx);
    const melting = t >= 15.6;
    // pip pose
    let expr = 'happy', look = [0, 0], sw = 0, sq = 0, lid, hl = [-90, -60], hr = [90, -60], held = (c) => controller(c, 0, -50, 1);
    if (t >= 7.45) { expr = 'shock'; sw = 1; sq = t < 7.7 ? -Math.sin(prog(t, 7.45, 7.7) * Math.PI) * .12 : 0; }
    if (t >= 8.0) { expr = 'nervous'; look = [.8, -.3]; }
    if (t >= 9.0) { expr = t < 9.4 ? 'shock' : 'spiral'; look = [0, .4]; hl = [-130, -100]; hr = [130, -100]; held = null; }
    if (t >= 11.2) { expr = 'meh'; look = [0, .1]; sw = .8; hl = [-90, -60]; hr = [90, -60]; held = (c) => controller(c, 0, -50, 1); sq = t < 11.45 ? Math.sin(prog(t, 11.2, 11.45) * Math.PI) * .12 : 0; }
    if (t >= 12.2) { expr = 'sleepy'; sw = 0; lid = keys(t, [[12.2, .7], [13.8, .9]]); }
    if (t >= 14.0) { expr = 'joy'; lid = undefined; sq = t < 14.3 ? -Math.sin(prog(t, 14.0, 14.3) * Math.PI) * .1 : 0; }
    if (t >= 14.6) { expr = 'shock'; look = [-1, -.7]; sw = 1; sq = t < 14.85 ? -.12 : 0; }
    if (!melting) drawChar(ctx, 'pip', { x: 540, y: 1520, s: 1.45, noFeet: true, noShadow: true, expr, look, sweat: sw, squash: sq, lid, hl, hr, held });
    // mochi takes the seat
    if (t >= 15.9) {
      const my = keys(t, [[15.9, -300], [16.25, 1505, E.out]]);
      const mex = t >= 16.5 && t < 17.3 ? 'laugh' : (t >= 17.7 && t < 18.5 ? 'evil' : 'smug');
      drawChar(ctx, 'mochi', { x: 540, y: my, s: 1.05, expr: mex, look: [0, 0], squash: t > 16.25 && t < 16.45 ? Math.sin(prog(t, 16.25, 16.45) * Math.PI) * .15 : 0,
        hl: [-75, -70], hr: [75, -70], held: t >= 16.25 ? (c) => controller(c, 0, -62, .72, noise1(t * 20, 3) * .05) : null });
    }
    seat(ctx);
    if (melting) {
      const k = prog(t, 15.6, 15.95);
      drawChar(ctx, 'pip', { x: lerp(540, 215, E.inOut(k)), y: lerp(1520, 1745, E.in(k)) - Math.sin(k * Math.PI) * 60, s: lerp(1.45, 1.25, k), noFeet: k < 1, noShadow: k < 1,
        expr: t < 15.75 ? 'shock' : 'cry', look: [.6, -.2], tilt: Math.sin(k * Math.PI) * -.3,
        squash: t > 15.95 && t < 16.2 ? Math.sin(prog(t, 15.95, 16.2) * Math.PI) * .2 : keys(t, [[16.2, 0], [17.0, .18]]), hl: [-150, -40], hr: [150, -40] });
    }
    // mochi strolls in, naps, gets startled
    if (t >= 11.4 && t < 14.4) {
      const mx = keys(t, [[11.4, 1250], [12.0, 885]]); const my = t < 14.0 ? 1765 - (t < 12.0 ? Math.abs(Math.sin(t * 10)) * 18 : 0) : keys(t, [[14.0, 1765], [14.35, -250, E.in]]);
      const asleep = t >= 12.1 && t < 14.0;
      drawChar(ctx, 'mochi', { x: mx, y: my, s: .8, expr: asleep ? 'sleepy' : (t >= 14.0 ? 'shock' : 'meh'), lid: asleep ? 1 : undefined, look: [-1, 0] });
      if (asleep) txt(ctx, 'z', 985 + Math.sin(t * 2) * 10, 1500 - ((t * 60) % 120), 60, { col: '#fff', alpha: .9 });
    }
    cobweb(ctx, 282, 988, keys(t, [[12.5, 0], [13.8, 1]]) * (t < 14.0 ? 1 : 0), 0);
    cobweb(ctx, 798, 988, keys(t, [[12.9, 0], [13.8, .8]]) * (t < 14.0 ? 1 : 0), Math.PI / 2);
    if (t >= 9.0 && t < 11.2) choreList(ctx, t);
    if (t >= 7.45 && t < 8.2) mark(ctx, '!', 300, 1080, 150, 7.47, '#ffe14d', -.2);
    if (t >= 14.6 && t < 15.6) mark(ctx, '!!', 385, 600, 110, 14.62, '#ffe14d', -.15);
    // HUD
    if (t < 7.4) { if (Math.floor(t * 3) % 2 === 0 || t < 6.9) hud(ctx, t, 'PRESS START ▶', null, null, 6.8); }
    else if (t >= 11.3 && t < 14.0) { const pc = t < 12.3 ? 1 : t < 12.7 ? 2 : t < 13.2 ? 3 : t < 13.85 ? 4 : 99; hud(ctx, t, `UPDATING... ${pc}%`, pc / 100, '#4cc9f0', 11.35); }
    else if (t >= 14.0 && t < 14.6) hud(ctx, t, 'UPDATE DONE ✓', 1, '#4cd964', 13.98);
    else if (t >= 16.3) hud(ctx, t, 'LEVEL 99 😼', 1, '#ffd23f', 16.35);
    if (t >= 17.9) for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + t; emo(ctx, '✨', 540 + Math.cos(a) * 360, 1150 + Math.sin(a) * 120, 60 * pop(t, 17.9 + i * .05, .3)); }
    if (t < 7.4) { nightTint(ctx, .38); lightCone(ctx, 540, 1250, 520, .25, '150,220,255'); }
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep04', title: 'Winter break: Expectation vs Reality ❄️😭', duration: 20.0, lines, sfx, music,
    draw(ctx, t) {
      if (t < 6.6) {
        const z = keys(t, [[0, 1.0], [5.0, 1.07], [5.12, 1.15, E.out], [6.3, 1.15]]);
        cam(ctx, { z, x: 540, y: 1150, shake: t > 5.0 && t < 5.2 ? 10 : 0 }, () => dream(ctx, t));
        sparkles(ctx, t);
        caption(ctx, 'My *winter break* plans vs *REALITY* ❄️', 0.0, 260, 88, 2.6);
        label(ctx, 'EXPECTATION ✨', 540, 440, '#ff5fa2', 0.15, 66);
      } else if (t < 19.3) {
        let z = 1, cx = 540, cy = 1150, shake = 0;
        if (t >= 7.45 && t < 7.95) { z = keys(t, [[7.45, 1], [7.55, 1.25, E.out]]); cy = 1260; shake = t < 7.7 ? 14 : 0; }
        else if (t >= 9.0 && t < 11.2) { z = keys(t, [[9.0, 1.0], [11.2, 1.1]]); cy = 1300; }
        else if (t >= 11.2 && t < 14.0) { z = keys(t, [[11.2, 1.0], [13.9, 1.1]]); cy = 1150; }
        else if (t >= 14.0 && t < 14.6) { z = 1.1; cy = 1150; }
        else if (t >= 14.6 && t < 15.55) { z = keys(t, [[14.6, 1.3], [14.75, 2.1, E.out], [15.5, 2.2]]); cx = 200; cy = 690; shake = t < 14.9 ? 16 : 0; }
        else if (t >= 15.55) { z = keys(t, [[15.55, 1.0], [18.9, 1.06]]); cy = 1250; shake = t > 15.7 && t < 16.0 ? 8 : 0; }
        cam(ctx, { z, x: cx, y: cy, shake }, () => reality(ctx, t));
        if (t < 7.4 || t >= 7.5) label(ctx, 'REALITY 💀', 540, 440, '#e63946', 6.75, 66);
        if (t >= 7.4 && t < 7.55) flash(ctx, .85, '#fff6c9');
        if (t >= 14.6 && t < 14.7) flash(ctx, .4, '#ff2b4a');
        if (t >= 18.95) sparkles(ctx, t, prog(t, 18.95, 19.3));
      } else {
        const e = t - 20.0; // -0.7 .. 0 : same state as frame 0, so the video loops cleanly
        cam(ctx, { z: 1.0, x: 540, y: 1150 }, () => dream(ctx, e));
        sparkles(ctx, e);
      }
      whipe(ctx, prog(t, 6.42, 6.78));
      whipe(ctx, prog(t, 19.12, 19.48), '#ff9ad5');
    } };
})();
