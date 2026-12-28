// EP34 — Types of kids on a ROAD TRIP 🚗 (F2 types)
// Inside the car, looking at the back seat with the side window behind it. ARE WE THERE YET? asks again and again while
// a road sign says there's still a long way to go; the Snack Eater eats the whole trip's snacks five minutes in; the
// Window Artist draws on the foggy window; and the last type is Mochi, who meows the whole way and falls asleep the
// second the car arrives.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 160, tx, ty });
  const lines = [
    L('pip', 0.5, .7, 'joy', B('🚗💨', 830, 980, 680, 1150, 220)),
    L('pip', 2.8, .6, 'question'), L('pip', 4.0, .6, 'question'), L('pip', 5.0, .7, 'question'), L('pip', 6.4, .6, 'cry'),
    L('kid1', 7.8, .6, 'happy'), L('kid1', 10.8, .7, 'laugh'),
    L('bo', 12.6, .5, 'whisper'), L('bo', 15.6, .7, 'happy'),
    L('mochi', 17.0, .4, 'meow'), L('mochi', 17.6, .4, 'meow'), L('mochi', 18.2, .4, 'meow', B('😾', 300, 840, 400, 1000, 170)), L('mochi', 18.8, .5, 'meow'), L('pip', 19.6, .6, 'joy'),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 0.6, name: 'honk' },
    { t: 2.3, name: 'whoosh' }, { t: 3.4, name: 'boing', p: 1.2 }, { t: 4.6, name: 'boing', p: 1.4 }, { t: 5.6, name: 'zip', p: .7 }, { t: 6.0, name: 'trombone' },
    { t: 7.1, name: 'whoosh' }, ...[8.2, 8.5, 8.8, 9.1, 9.4, 9.9, 10.2].map((t, i) => ({ t, name: 'clicks', p: .9 + (i % 3) * .1 })), { t: 10.5, name: 'gulp' }, { t: 11.0, name: 'rimshot' },
    { t: 11.9, name: 'whoosh' }, { t: 12.6, name: 'steam', p: 1.2 }, { t: 13.4, name: 'scribble' }, { t: 14.4, name: 'scribble', p: 1.1 }, { t: 15.4, name: 'sparkle' },
    { t: 16.7, name: 'whoosh' }, { t: 19.3, name: 'crash', p: 1.6 }, { t: 19.4, name: 'ding' }, { t: 19.8, name: 'bloop_down' }, { t: 20.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 124, seed: 34, sections: [{ t0: 0, t1: 2.4, gain: .85 }, { t0: 2.4, t1: 7.2, gain: .8 }, { t0: 7.2, t1: 12.0, style: 'quirky', gain: .8 }, { t0: 12.0, t1: 16.8, style: 'sneaky', gain: .5 }, { t0: 16.8, t1: 19.4, style: 'quirky', gain: .85 }, { t0: 19.4, t1: 21.6, gain: .8 }] };
  const SEG = [2.4, 7.2, 12.0, 16.8, 21.6];
  const STOP = 19.3;

  // ---------- the car ----------
  function scenery(ctx, t) {
    const d = t < STOP ? t * 900 : STOP * 900; // distance driven
    ctx.fillStyle = '#9ed8ff'; ctx.fillRect(0, 560, W, 640);
    ctx.fillStyle = '#ffffff'; for (let i = 0; i < 3; i++) { const x = ((i * 420 - d * .05) % 1260 + 1260) % 1260 - 100; ell(ctx, x, 680 + i * 40, 80, 30); ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(0, 1000); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, 960 - Math.sin((x + d * .2) / 160) * 50); ctx.lineTo(W, 1200); ctx.lineTo(0, 1200); ctx.closePath(); ctx.fillStyle = '#7ed957'; ctx.fill();
    for (let i = 0; i < 5; i++) { const x = ((i * 360 - d) % 1800 + 1800) % 1800 - 300; rr(ctx, x - 14, 950, 28, 120, 6); ctx.fillStyle = '#8a5a3b'; ctx.fill(); ell(ctx, x, 930, 70, 80); ctx.fillStyle = '#2bd47d'; ctx.fill(); }
    if (t > 2.4 && t < 7.2) { const x = lerp(1300, -300, prog(t, 5.3, 6.4)); rr(ctx, x - 6, 900, 12, 200, 4); ctx.fillStyle = '#777'; ctx.fill(); rr(ctx, x - 150, 820, 300, 130, 14); inkFill(ctx, '#1f8a4c', 6); txt(ctx, 'BEACH 300', x, 885, 50, { stroke: 0, col: '#fff' }); }
  }
  function car(ctx, t, o = {}) {
    const bump = t < STOP ? Math.sin(t * 22) * 4 : 0;
    ctx.save(); ctx.translate(0, bump);
    scenery(ctx, t);
    if (o.fog) { ctx.save(); ctx.globalAlpha = o.fog; ell(ctx, 700, 900, 230, 190); ctx.fillStyle = '#eef4fa'; ctx.fill(); ctx.restore(); }
    if (o.draw) o.draw(ctx);
    // the car's inside: roof, pillars, door panel, seat
    ctx.fillStyle = '#4d4a66'; ctx.fillRect(0, 0, W, 580); ctx.fillRect(0, 1180, W, H - 1180);
    rr(ctx, 60, 560, 960, 640, 40); ctx.lineWidth = 34; ctx.strokeStyle = '#3b3852'; ctx.stroke();
    rr(ctx, 40, 1200, 1000, 360, 60); inkFill(ctx, '#3a86ff', 9);
    for (const x of [300, 780]) { rr(ctx, x - 6, 1230, 12, 300, 6); ctx.fillStyle = 'rgba(27,21,48,.2)'; ctx.fill(); }
    ctx.restore();
  }
  function belt(ctx, x, y) { ctx.beginPath(); ctx.moveTo(x - 140, y - 330); ctx.lineTo(x + 130, y - 40); inkLine(ctx, 26, '#2b2842'); ctx.beginPath(); ctx.moveTo(x - 140, y - 330); ctx.lineTo(x + 130, y - 40); inkLine(ctx, 14, '#6c6987'); }
  function pill(ctx, text, t, t0, t1, w = 520) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -w / 2, -58, w, 116, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 60, { stroke: 10 }); ctx.restore(); }

  function thereYet(ctx, t) {
    car(ctx, t);
    const n = t < 2.8 ? 0 : t < 4.0 ? 1 : t < 5.0 ? 2 : 3, bounce = t < 6.0 ? Math.abs(Math.sin(t * 9)) * 50 : 0, flop = t >= 6.2;
    drawChar(ctx, 'pip', { x: 540, y: 1470 - bounce, s: 1.0, expr: flop ? 'cry' : n >= 3 ? 'angry' : 'joy', look: [0, -.2], mouth: talk('pip'), squash: flop ? .1 : 0,
      hl: flop ? [-150, -60] : [-200, -330], hr: flop ? [150, -60] : [200, -330] });
    if (n) pill(ctx, n < 3 ? 'ARE WE THERE YET?' : 'ARE WE THERE YET?!', t, 2.8, 5.5, 640);
    if (n) txt(ctx, `x${[0, 1, 2, 99][n]}`, 860, 1000, 90, { stroke: 12, col: '#ffd23f', rot: .1 });
    drawBubbles(ctx);
  }

  function snacks(ctx, t) {
    car(ctx, t);
    const eat = prog(t, 8.0, 10.4), full = t >= 10.4;
    drawChar(ctx, KID1, { x: 540, y: 1480, s: 1.05, expr: full ? 'smug' : 'joy', look: [.3, .1], mouth: talk('kid1'), hl: [-200, -110], hr: full ? [190, -110] : [150 + Math.sin(t * 16) * 20, -230 + Math.abs(Math.sin(t * 16)) * 60] });
    // the snack pile on the seat empties into wrappers
    const foods = ['🍟', '🍪', '🍌', '🥪', '🍫', '🧃'], left = Math.round(foods.length * (1 - eat));
    foods.forEach((f, i) => { const x = 800 + (i % 3) * 70, y = 1300 + Math.floor(i / 3) * 80; emo(ctx, i < left ? f : '🗑️', x, y, i < left ? 76 : 0); });
    for (let i = 0; i < Math.round(eat * 10); i++) { ell(ctx, 380 + hash(i) * 340, 1250 + hash(i + 7) * 200, 10, 7); ctx.fillStyle = '#e8b04b'; ctx.fill(); }
    pill(ctx, '5 MINUTES IN... 🍟', t, 10.6, 12.0, 560);
    drawBubbles(ctx);
  }

  function artist(ctx, t) {
    // Bo fogs the window with his breath, then draws a smiley and a heart with one finger
    const fog = Math.min(1, prog(t, 12.6, 13.2)), k1 = prog(t, 13.4, 14.4), k2 = prog(t, 14.4, 15.2);
    car(ctx, t, { fog: fog * .85, draw(c) {
      c.save(); c.globalAlpha = .9; c.lineCap = 'round';
      if (k1 > 0) { c.beginPath(); c.arc(660, 890, 90, -Math.PI / 2, -Math.PI / 2 + k1 * Math.PI * 2); c.lineWidth = 16; c.strokeStyle = '#9ed8ff'; c.stroke(); }
      if (k1 > .5) { for (const s of [-1, 1]) { ell(c, 660 + s * 32, 865, 10, 14); c.fillStyle = '#9ed8ff'; c.fill(); } }
      if (k1 > .8) { c.beginPath(); c.arc(660, 900, 46, .2 * Math.PI, .8 * Math.PI); c.lineWidth = 12; c.stroke(); }
      if (k2 > 0) { c.beginPath(); const hx = 840, hy = 880; c.moveTo(hx, hy + 50); c.bezierCurveTo(hx - 90, hy - 10, hx - 40, hy - 70, hx, hy - 20); if (k2 > .5) c.bezierCurveTo(hx + 40, hy - 70, hx + 90, hy - 10, hx, hy + 50); c.lineWidth = 12; c.strokeStyle = '#ff9fc6'; c.stroke(); }
      c.restore(); } });
    const drawing = k1 > 0 && k2 < 1, tip = k2 > 0 ? [840, 880] : [660 + Math.cos(-Math.PI / 2 + k1 * Math.PI * 2) * 90, 890 + Math.sin(-Math.PI / 2 + k1 * Math.PI * 2) * 90];
    const bx = 360, by = 1500;
    drawChar(ctx, 'bo', { x: bx, y: by, s: 1.0, expr: t >= 15.4 ? 'joy' : t < 13.2 ? 'focus' : 'happy', look: [1, -.4], mouth: t < 13.2 && t >= 12.6 ? .8 : talk('bo'), hl: [-150, -150], hr: drawing ? [tip[0] - bx, tip[1] - by] : t >= 15.4 ? [220, -420] : [150, -150] });
    if (t >= 12.6 && t < 13.2) for (let i = 0; i < 3; i++) { const q = prog(t, 12.6 + i * .1, 13.2); ell(ctx, 470 + q * 180, 1050 - q * 120, 20 + q * 30, 14 + q * 20); ctx.fillStyle = `rgba(255,255,255,${.7 * (1 - q)})`; ctx.fill(); }
    pill(ctx, 'WINDOW ARTIST ✏️', t, 15.6, 16.8, 540);
    drawBubbles(ctx);
  }

  function cat(ctx, t) {
    car(ctx, t);
    const here = t >= STOP, asleep = t >= 19.8;
    drawChar(ctx, 'pip', { x: 720, y: 1480, s: .95, expr: here ? 'joy' : 'meh', look: [-1, .1], mouth: talk('pip'), hl: here ? [-200, -330] : [-170, -250], hr: here ? [200, -330] : [170, -250] });
    drawChar(ctx, 'mochi', { x: 330, y: 1470, s: .85, expr: asleep ? 'sleepy' : 'angry', look: [.2, -.4], mouth: asleep ? null : talk('mochi'), squash: asleep ? .06 : 0, hl: [-120, -60], hr: [120, -60] });
    if (!here) { const n = Math.min(4, Math.floor((t - 16.8) / .6) + 1); for (let i = 0; i < n; i++) txt(ctx, 'MEOW', 240 + (i % 2) * 220, 1080 - i * 70, 54, { stroke: 10, col: '#9b5de5', rot: (i % 2 ? .12 : -.12) }); }
    if (asleep) for (let i = 0; i < 3; i++) { const q = ((t * .7 + i / 3) % 1); emo(ctx, '💤', 400 + q * 80, 1150 - q * 150, 56, 0, 1 - q); }
    pill(ctx, "WE'RE HERE! 🏖️", t, STOP + .1, 20.6, 480);
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep34', title: 'Types of kids on a ROAD TRIP 🚗', duration: 21.6, thumbT: 5.2, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#ff9f1c', '#f28c00', t);
        drawChar(ctx, 'pip', { x: 540, y: 1640, s: 1.35, expr: 'joy', look: [0, -.3], mouth: talk('pip'), hl: [-160, -330], hr: [160, -330], held: (c) => emo(c, '🚗', 0, -480, 130) });
        caption(ctx, 'Types of kids on a *ROAD TRIP* 🚗', 0.1, 520, 92);
        drawBubbles(ctx);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        cam(ctx, { z: 1.28, x: 540, y: 1140, shake: (i === 3 && t > STOP && t < STOP + .25) ? 14 : 0 }, () => [thereYet, snacks, artist, cat][i](ctx, t));
        const names = [['ARE WE THERE YET?', '#3a86ff'], ['THE SNACK EATER', '#ff3d5a'], ['THE WINDOW ARTIST', '#ff9f1c'], ['THE CAT', '#9b5de5']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 230, names[i][1], t0 + .05, 60);
        if (t > 20.6) caption(ctx, 'Which one are *YOU?* 🤔', 20.6, 1450, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), INK);
    } };
})();
