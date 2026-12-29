// EP35 — Types of kids at the SUPERMARKET 🛒 (F2 types)
// The Cart Racer rides the cart down the aisle and knocks over a tower of cans; the Sample Taster takes a free sample,
// then comes back in sunglasses for more; the "Can We Get This?" kid fills the cart to the top; and the last type is
// Mochi, who hides in a cereal box and the box walks off on its own.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 160, tx, ty });
  const lines = [
    L('pip', 0.5, .7, 'joy', B('🛒💨', 830, 980, 680, 1150, 220)),
    L('pip', 3.0, .8, 'laugh'), L('pip', 5.4, .5, 'shock'), L('pip', 6.2, .6, 'nervous'),
    L('kid1', 8.0, .6, 'happy'), L('kid1', 10.2, .6, 'whisper'), L('kid1', 11.2, .5, 'laugh'),
    L('bo', 12.8, .5, 'question'), L('bo', 13.8, .5, 'question'), L('bo', 14.8, .5, 'question'), L('bo', 16.0, .6, 'happy'),
    L('mochi', 18.0, .5, 'evil'), L('pip', 19.6, .5, 'shock'), L('mochi', 20.4, .6, 'purr'),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 0.9, name: 'sparkle' },
    { t: 2.3, name: 'whoosh' }, { t: 2.8, name: 'zoom', p: .9 }, { t: 5.2, name: 'crash' }, { t: 5.4, name: 'clicks', p: 1.2 }, { t: 6.2, name: 'trombone' },
    { t: 7.1, name: 'whoosh' }, { t: 8.2, name: 'gulp' }, { t: 9.0, name: 'whoosh', p: 1.3 }, { t: 9.8, name: 'tiptoe' }, { t: 10.8, name: 'gulp', p: 1.2 }, { t: 11.2, name: 'rimshot' },
    { t: 11.9, name: 'whoosh' }, ...[12.8, 13.8, 14.8, 15.6].map((t, i) => ({ t, name: 'pop', p: 1 + i * .15 })), { t: 16.2, name: 'boing', p: .8 },
    { t: 16.7, name: 'whoosh' }, { t: 17.6, name: 'bloop_down' }, ...[18.4, 18.8, 19.2, 19.6, 20.0].map(t => ({ t, name: 'tiptoe', p: 1.4 })), { t: 19.6, name: 'bloop_up' }, { t: 20.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 124, seed: 35, sections: [{ t0: 0, t1: 2.4, gain: .85 }, { t0: 2.4, t1: 7.2, gain: .85 }, { t0: 7.2, t1: 12.0, style: 'sneaky', gain: .6 }, { t0: 12.0, t1: 16.8, style: 'quirky', gain: .8 }, { t0: 16.8, t1: 21.6, style: 'sneaky', gain: .6 }] };
  const SEG = [2.4, 7.2, 12.0, 16.8, 21.6];

  // ---------- the store ----------
  const PROD = ['#ff3d5a', '#3a86ff', '#ffd23f', '#2bd47d', '#ff9fc6', '#ff9f1c'];
  function store(ctx, t) {
    ctx.fillStyle = '#eef3f8'; ctx.fillRect(0, 0, W, 1250); ctx.fillStyle = '#dfe7ef'; ctx.fillRect(0, 1250, W, H - 1250);
    for (let x = 0; x < W; x += 160) { ctx.fillStyle = 'rgba(0,0,0,.05)'; ctx.fillRect(x, 1250, 6, H - 1250); }
    // two shelf units with rows of boxes
    for (let r = 0; r < 4; r++) {
      const y = 600 + r * 160; rr(ctx, 60, y + 120, W - 120, 24, 6); inkFill(ctx, '#b8c2cc', 6);
      for (let i = 0; i < 9; i++) { const x = 90 + i * 100, h = 90 + (hash(i + r * 9) * 30 | 0); rr(ctx, x, y + 120 - h, 80, h, 8); inkFill(ctx, PROD[(i + r * 2) % 6], 5); rr(ctx, x + 14, y + 140 - h, 52, 20, 4); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); }
    }
  }
  function cart(ctx, x, y, s = 1, fill = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (fill > 0) { const items = ['🍫', '🧸', '🍭', '🥤', '🍪', '🎮', '🍩', '🧃', '🍿']; const n = Math.round(fill * items.length); for (let i = 0; i < n; i++) emo(ctx, items[i], -150 + (i % 3) * 120, -150 - Math.floor(i / 3) * 90, 90); }
    ctx.beginPath(); ctx.moveTo(-230, -220); ctx.lineTo(220, -220); ctx.lineTo(180, -40); ctx.lineTo(-200, -40); ctx.closePath(); inkFill(ctx, 'rgba(160,180,200,.55)', 8);
    for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-230 + i * 90, -220); ctx.lineTo(-200 + i * 76, -40); inkLine(ctx, 4, '#8a8fa0'); }
    ctx.beginPath(); ctx.moveTo(220, -220); ctx.lineTo(300, -300); inkLine(ctx, 10, '#8a8fa0'); rr(ctx, 280, -320, 70, 26, 10); inkFill(ctx, '#ff3d5a', 5);
    ctx.beginPath(); ctx.moveTo(-200, -40); ctx.lineTo(-200, 0); ctx.moveTo(180, -40); ctx.lineTo(180, 0); inkLine(ctx, 8, '#8a8fa0');
    for (const wx of [-190, 170]) { ell(ctx, wx, 14, 22, 22); inkFill(ctx, '#2b2842', 5); }
    ctx.restore();
  }
  function can(ctx, x, y) { rr(ctx, x - 36, y - 90, 72, 90, 10); inkFill(ctx, '#ff9f1c', 5); rr(ctx, x - 36, y - 66, 72, 34, 4); ctx.fillStyle = '#fff'; ctx.fill(); }
  function pill(ctx, text, t, t0, t1, w = 520) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -w / 2, -58, w, 116, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 60, { stroke: 10 }); ctx.restore(); }

  function racer(ctx, t) {
    store(ctx, t);
    // a tower of cans on the right; Pip rides the cart from the left into it at 5.2
    const hit = t >= 5.2;
    if (!hit) { for (let r = 0; r < 4; r++) for (let i = 0; i <= 3 - r; i++) can(ctx, 760 + i * 76 + r * 38, 1450 - r * 92); }
    else for (let i = 0; i < 10; i++) { const q = prog(t, 5.2, 6.0); const x = 840 + (hash(i) - .3) * 500 * q, y = 1450 - Math.sin(q * Math.PI) * 300 * hash(i + 4) - (1 - q) * hash(i + 2) * 200; ctx.save(); ctx.translate(x, y); ctx.rotate(q * (hash(i + 7) - .5) * 6); can(ctx, 0, 0); ctx.restore(); }
    const cx = t < 5.2 ? lerp(220, 640, E.in(prog(t, 2.6, 5.2))) : 640;
    cart(ctx, cx, 1460, .75);
    drawChar(ctx, 'pip', { x: cx + 40, y: 1340, s: .8, expr: hit ? (t >= 6.0 ? 'nervous' : 'shock') : 'laugh', look: [1, -.1], mouth: talk('pip'), noShadow: true, noFeet: true, hl: hit ? [-160, -120] : [-180, -320], hr: hit ? [160, -120] : [180, -320] });
    if (!hit) speedLines(ctx, cx - 200, 1300, -1, t);
    pill(ctx, 'OOPS... 😬', t, 6.0, 7.2, 380);
    drawBubbles(ctx);
  }

  function taster(ctx, t) {
    store(ctx, t);
    // a sample table; Kip takes one, walks off, comes back in sunglasses
    rr(ctx, 560, 1260, 360, 30, 8); inkFill(ctx, '#e39b5c', 7); rr(ctx, 600, 1290, 280, 180, 6); inkFill(ctx, '#c97f45', 6);
    rr(ctx, 640, 1200, 200, 60, 20); inkFill(ctx, '#ffffff', 6); for (let i = 0; i < 3; i++) emo(ctx, '🧀', 690 + i * 50, 1210, 48);
    rr(ctx, 600, 1090, 280, 70, 14); inkFill(ctx, '#ffd23f', 6); txt(ctx, 'FREE!', 740, 1130, 50, { stroke: 0, col: '#2b2842' });
    const away = t >= 8.8 && t < 9.8, back = t >= 9.8;
    const kx = t < 8.8 ? 400 : away ? lerp(400, -200, prog(t, 8.8, 9.6)) : lerp(-200, 400, prog(t, 9.8, 10.4));
    drawChar(ctx, KID1, { x: kx, y: 1480, s: 1.0, expr: back ? 'smug' : 'joy', look: [1, .1], mouth: talk('kid1'), step: away || (back && t < 10.4) ? t * 6 : 0, hl: [-150, -150], hr: t >= 7.8 && t < 8.6 ? [240, -260] : t >= 10.6 ? [240, -260] : [150, -150] });
    if (back) { rr(ctx, kx - 95, 1480 - 285, 80, 46, 14); ctx.fillStyle = '#2b2842'; ctx.fill(); rr(ctx, kx + 15, 1480 - 285, 80, 46, 14); ctx.fill(); ctx.beginPath(); ctx.moveTo(kx - 15, 1480 - 265); ctx.lineTo(kx + 15, 1480 - 265); inkLine(ctx, 8, '#2b2842'); }
    pill(ctx, 'ONE MORE... 🕶️', t, 10.6, 12.0, 460);
    drawBubbles(ctx);
  }

  function canWe(ctx, t) {
    store(ctx, t);
    // Bo drops things in the cart: it fills to the top
    const fill = Math.min(1, Math.max(0, (t - 12.6) / 3.4));
    cart(ctx, 640, 1480, .85, fill);
    const hand = Math.floor((t - 12.6) * 1) % 2;
    drawChar(ctx, 'bo', { x: 240, y: 1480, s: 1.0, expr: t >= 16 ? 'joy' : 'happy', look: [1, -.2], mouth: talk('bo'), hl: [-150, -150], hr: t >= 12.6 && t < 16 ? [230 + hand * 30, -320] : [150, -150],
      held: t >= 12.6 && t < 16 ? (c, a, b) => emo(c, ['🍫', '🧸', '🍭', '🎮'][Math.floor(t - 12.6) % 4], b[0] + 20, b[1] - 50, 80) : null });
    pill(ctx, 'CAN WE GET THIS?', t, 12.8, 16.8, 600);
    drawBubbles(ctx);
  }

  function cat(ctx, t) {
    store(ctx, t);
    // Mochi hops into a cereal box on the bottom shelf; the box walks away on four paws
    const inBox = t >= 17.6, walk = t >= 18.4;
    const bx = walk ? lerp(470, -40, prog(t, 18.4, 21.4)) : 470;
    if (!inBox) drawChar(ctx, 'mochi', { x: lerp(120, 450, prog(t, 16.8, 17.4)), y: 1480 - (t > 17.2 ? Math.sin(prog(t, 17.2, 17.6) * Math.PI) * 200 : 0), s: .8, expr: 'evil', look: [1, 0], step: t < 17.2 ? t * 5 : 0 });
    rr(ctx, bx - 90, 1240 - (walk ? Math.abs(Math.sin(t * 12)) * 16 : 0), 180, 240, 10); inkFill(ctx, '#ffd23f', 7); txt(ctx, 'CEREAL', bx, 1330 - (walk ? Math.abs(Math.sin(t * 12)) * 16 : 0), 40, { stroke: 0, col: '#ff3d5a' }); emo(ctx, '🥣', bx, 1400 - (walk ? Math.abs(Math.sin(t * 12)) * 16 : 0), 70);
    if (inBox && !walk) { for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(bx + s * 30 - 18, 1250); ctx.lineTo(bx + s * 30, 1210); ctx.lineTo(bx + s * 30 + 18, 1250); ctx.closePath(); inkFill(ctx, '#c6b6f6', 5); } }
    if (walk) for (const s of [-1, 1]) { ell(ctx, bx + s * 50 + Math.sin(t * 20 + s) * 10, 1486, 22, 13); inkFill(ctx, '#c6b6f6', 5); }
    drawChar(ctx, 'pip', { x: 800, y: 1480, s: .9, expr: t >= 19.4 ? 'shock' : 'happy', look: [-1, .1], mouth: talk('pip'), hl: t >= 19.4 ? [-200, -330] : [-150, -150], hr: t >= 19.4 ? [200, -330] : [150, -150] });
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep35', title: 'Types of kids at the SUPERMARKET 🛒', duration: 21.6, thumbT: 5.5, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#2bd47d', '#22bf6e', t);
        drawChar(ctx, 'pip', { x: 540, y: 1640, s: 1.35, expr: 'joy', look: [0, -.3], mouth: talk('pip'), hl: [-160, -330], hr: [160, -330], held: (c) => emo(c, '🛒', 0, -480, 130) });
        caption(ctx, 'Types of kids at the *SUPERMARKET* 🛒', 0.1, 520, 88);
        drawBubbles(ctx);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        cam(ctx, { z: 1.28, x: 540, y: 1140, shake: (i === 0 && t > 5.2 && t < 5.5) ? 16 : 0 }, () => [racer, taster, canWe, cat][i](ctx, t));
        const names = [['THE CART RACER', '#3a86ff'], ['THE SAMPLE TASTER', '#ff3d5a'], ['CAN WE GET THIS?', '#ff9f1c'], ['THE CAT', '#9b5de5']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 230, names[i][1], t0 + .05, 60);
        if (t > 20.6) caption(ctx, 'Which one are *YOU?* 🤔', 20.6, 1450, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), INK);
    } };
})();
