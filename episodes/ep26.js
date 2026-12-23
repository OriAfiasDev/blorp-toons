// EP26 — Types of kids on CHRISTMAS MORNING 🎄 (F2 types, holidays)
// The Early Bird sits by the tree at 5 AM with everyone asleep, the Paper Tornado rips gifts open so fast he ends
// up buried in paper, the Polite One opens socks and gives a very brave smile, and the last type is Mochi, who
// ignores the new toy and climbs into the box.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 160, tx, ty });
  const lines = [
    L('pip', 0.5, .7, 'joy', B('🎄🎁', 830, 980, 680, 1150, 220)),
    L('pip', 3.0, .6, 'whisper'), L('pip', 4.6, .6, 'whisper', B('⏰5️⃣❓', 620, 840, 520, 1000, 220)),
    L('pip', 6.2, .6, 'sad'),
    L('kid1', 7.8, .5, 'joy'), L('kid1', 8.6, 1.0, 'laugh'), L('kid1', 10.6, .6, 'shock'),
    L('bo', 12.8, .6, 'happy'), L('bo', 13.8, .5, 'meh'),
    L('bo', 14.6, .8, 'happy', B('🧦🙂', 300, 820, 420, 980, 220)),
    L('pip', 17.6, .6, 'joy'),
    L('mochi', 19.2, .5, 'meow'),
    L('mochi', 20.0, .7, 'purr', B('📦😻', 620, 760, 680, 920)),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 1.0, name: 'sparkle' },
    { t: 2.3, name: 'whoosh' }, { t: 2.6, name: 'crickets', dur: 1.4 }, { t: 4.0, name: 'tick' }, { t: 4.4, name: 'tick' }, { t: 4.8, name: 'tick' }, { t: 5.2, name: 'tick' }, { t: 6.0, name: 'bloop_down' },
    { t: 7.1, name: 'whoosh' }, ...Array.from({ length: 10 }, (_, i) => ({ t: 7.8 + i * .26, name: 'scratch', p: 1.2 + (i % 3) * .1 })), { t: 10.6, name: 'thud', p: .8 }, { t: 11.0, name: 'pop' },
    { t: 11.9, name: 'whoosh' }, { t: 12.6, name: 'scratch' }, { t: 13.6, name: 'crickets', dur: .7 }, { t: 14.6, name: 'ding', p: .8 }, { t: 15.6, name: 'trombone', p: 1.2 },
    { t: 16.7, name: 'whoosh' }, { t: 17.6, name: 'ding' }, { t: 18.0, name: 'sparkle' }, { t: 18.8, name: 'boing', p: 1.2 }, { t: 19.2, name: 'pop' }, { t: 20.0, name: 'magic' }, { t: 20.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 120, seed: 26, sections: [{ t0: 0, t1: 2.4, gain: .85 }, { t0: 2.4, t1: 7.2, style: 'sneaky', gain: .55 }, { t0: 7.2, t1: 12.0, tempo: 1.3, gain: .9 }, { t0: 12.0, t1: 16.8, style: 'quirky', gain: .7 }, { t0: 16.8, t1: 21.6, gain: .85 }] };
  const SEG = [2.4, 7.2, 12.0, 16.8, 21.6];

  function room(ctx, t, night) {
    bgRoom(ctx, { wall: night ? '#3b3f8f' : '#ffb86b', wall2: night ? '#363a86' : '#f6a95a', floor: '#a8643c', floorY: 1250, window: 820, night: !!night, snow: true, snowPile: .7 });
    // the tree on the left with lights
    ctx.beginPath(); ctx.moveTo(190, 1250); ctx.lineTo(190, 1200); inkLine(ctx, 18, '#8a5a3b');
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(190 - 150 + i * 30, 1200 - i * 120); ctx.lineTo(190, 1040 - i * 120); ctx.lineTo(190 + 150 - i * 30, 1200 - i * 120); ctx.closePath(); inkFill(ctx, '#1f9e5a', 8); }
    for (let i = 0; i < 9; i++) { const on = Math.sin(t * 4 + i) > -.3; ell(ctx, 110 + hash(i) * 160, 880 + hash(i + 5) * 300, 9, 9); ctx.fillStyle = on ? ['#ff3d5a', '#ffe14d', '#3a86ff'][i % 3] : '#2b2842'; ctx.fill(); }
    emo(ctx, '⭐', 190, 800, 60);
  }
  function gift(ctx, x, w, h, col, rib) { const y = 1450 - h; rr(ctx, x - w / 2, y, w, h, 10); inkFill(ctx, col, 8); ctx.fillStyle = rib; ctx.fillRect(x - 12, y + 4, 24, h - 8); ctx.fillRect(x - w / 2 + 4, y + h * .42, w - 8, 22); rr(ctx, x - w / 2, y, w, h, 10); inkLine(ctx, 8); }
  function pill(ctx, text, t, t0, t1, w = 520) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -w / 2, -58, w, 116, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 60, { stroke: 10 }); ctx.restore(); }
  function paperBit(ctx, x, y, rot, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(-40, -20); ctx.lineTo(30, -30); ctx.lineTo(44, 18); ctx.lineTo(-30, 26); ctx.closePath(); inkFill(ctx, col, 6); ctx.restore(); }

  function early(ctx, t) {
    room(ctx, t, true);
    clock(ctx, 880, 600, 80, lerp(4 * 60 + 58, 5 * 60, prog(t, 3, 5.4)));
    gift(ctx, 330, 130, 110, '#3a86ff', '#ffe14d'); gift(ctx, 460, 100, 80, '#ff3d5a', '#fff');
    drawChar(ctx, 'pip', { x: 640, y: 1460, s: 1.0, expr: t >= 6.0 ? 'sad' : 'joy', look: t >= 4.4 && t < 6.0 ? [1, -.3] : [-1, .4], mouth: talk('pip'),
      hl: [-150, -100], hr: [150, -100], squash: .04 });
    if (t >= 6.0) { const p = pop(t, 6.0, .3); ctx.save(); ctx.translate(820, 900); ctx.scale(p, p); emo(ctx, '😴', 0, 0, 80); emo(ctx, '😴', 80, 30, 70); ctx.restore(); }
    pill(ctx, '5:00 AM 🌙', t, 3.4, 6.0, 420);
    pill(ctx, 'EVERYONE IS ASLEEP 😩', t, 6.0, 7.2, 660);
    drawBubbles(ctx);
  }

  function tornado(ctx, t) {
    room(ctx, t);
    const k = prog(t, 7.8, 10.4), buried = t >= 10.6;
    const pile = Math.min(1, k * 1.1);
    const cols = ['#ff3d5a', '#3a86ff', '#ffe14d', '#2bd47d', '#ff5fa2'];
    // the kid rips gifts at blur speed
    if (!buried) drawChar(ctx, KID1, { x: 560 + (t >= 7.8 && t < 10.4 ? Math.sin(t * 30) * 20 : 0), y: 1450, s: 1.0, expr: t >= 7.8 ? 'laugh' : 'joy', look: [0, .6], mouth: talk('kid1'),
      hl: [-180 + Math.sin(t * 40) * 50, -200 + Math.cos(t * 35) * 60], hr: [180 + Math.cos(t * 38) * 50, -210 + Math.sin(t * 33) * 60] });
    if (t < 7.8) { gift(ctx, 560, 160, 120, '#3a86ff', '#ffe14d'); }
    // flying paper while ripping
    if (t >= 7.8 && t < 10.6) for (let i = 0; i < 14; i++) { const ph = ((t - 7.8) * 1.3 + hash(i)) % 1; paperBit(ctx, 560 + (hash(i + 3) - .5) * 900 * ph, 1300 - Math.sin(ph * Math.PI) * 500, ph * 9 + i, cols[i % 5]); }
    if (t >= 7.8 && t < 10.4) speedLines(ctx, 1100, 1450, 1, t);
    // the pile of paper grows until it covers him
    for (let i = 0; i < Math.floor(pile * 26); i++) paperBit(ctx, 360 + hash(i * 3) * 400, 1450 - hash(i * 7) * (80 + pile * (buried ? 300 : 160)), hash(i) * 6, cols[i % 5]);
    if (buried) { ell(ctx, 520, 1240, 14, 18); ctx.fillStyle = '#2b2842'; ctx.fill(); ell(ctx, 580, 1240, 14, 18); ctx.fill(); emo(ctx, '🧢', 550, 1150, 70); }
    pill(ctx, 'RIIIIP! 🎁', t, 8.0, 10.4, 420);
    pill(ctx, '...WHERE DID HE GO?', t, 10.8, 12.0, 640);
    drawBubbles(ctx);
  }

  function polite(ctx, t) {
    room(ctx, t);
    const open = t >= 13.6;
    drawChar(ctx, 'bo', { x: 420, y: 1450, s: .95, expr: !open ? 'happy' : (t < 14.6 ? 'meh' : 'happy'), look: open && t < 14.6 ? [1, .6] : [1, -.1], mouth: talk('bo'), sweat: t >= 14.6 ? 1 : 0,
      hl: [-150, -150], hr: t >= 14.6 ? [190, -420] : [190, -220],
      held: open ? (c, a, b) => { if (t < 14.6) { emo(c, '🧦', b[0] + 10, b[1] - 20, 90); } else { emo(c, '👍', b[0], b[1] - 30, 80); } } : (c, a, b) => { rr(c, b[0] - 60, b[1] - 80, 120, 90, 8); inkFill(c, '#2bd47d', 7); c.fillStyle = '#ff3d5a'; c.fillRect(b[0] - 10, b[1] - 78, 20, 86); } });
    if (t >= 14.6) { emo(ctx, '🧦', 640, 1200, 80, -.3); emo(ctx, '🧦', 700, 1230, 80, .3); for (let i = 0; i < 3; i++) emo(ctx, '✨', 560 + i * 90, 1100 + Math.sin(t * 6 + i) * 20, 40); }
    if (t >= 13.6 && t < 14.4) emo(ctx, '💭', 600, 1000, 80);
    pill(ctx, 'SOCKS... 🧦', t, 13.8, 14.6, 400);
    pill(ctx, 'I LOVE THEM! 😁', t, 14.8, 16.8, 520);
    drawBubbles(ctx);
  }

  function cat(ctx, t) {
    room(ctx, t);
    const out = t >= 17.4, inBox = t >= 19.2;
    // Pip unboxes a bouncy mouse toy for Mochi; she ignores it and climbs into the box
    rr(ctx, 520, 1300, 240, 150, 8); inkFill(ctx, '#d9a066', 9); ctx.beginPath(); ctx.moveTo(520, 1340); ctx.lineTo(760, 1340); inkLine(ctx, 5, 'rgba(27,21,48,.3)');
    for (const sd of [-1, 1]) { ctx.save(); ctx.translate(640 + sd * 120, 1300); ctx.rotate(sd * .7); rr(ctx, sd > 0 ? 0 : -110, -14, 110, 28, 6); inkFill(ctx, '#e8b57a', 8); ctx.restore(); }
    if (inBox) { const p = E.back(prog(t, 19.2, 19.5)); drawChar(ctx, 'mochi', { x: 640, y: lerp(1420, 1330, p), s: .8, expr: t >= 20.0 ? 'smug' : 'joy', look: [-1, .2], noShadow: true });
      rr(ctx, 520, 1330, 240, 120, 8); inkFill(ctx, '#d9a066', 9); }
    else drawChar(ctx, 'mochi', { x: t >= 18.8 ? lerp(880, 640, prog(t, 18.8, 19.2)) : 880, y: t >= 18.8 ? 1440 - Math.sin(prog(t, 18.8, 19.2) * Math.PI) * 200 : 1460, s: .8, expr: t >= 18.0 && t < 18.8 ? 'meh' : 'happy', look: t >= 18.0 && t < 18.8 ? [1, 0] : [-1, .3] });
    drawChar(ctx, 'pip', { x: 330, y: 1450, s: 1.0, expr: t >= 19.6 ? 'shock' : 'joy', look: inBox ? [1, .5] : [1, .2], mouth: talk('pip'), hl: [-150, -120], hr: out && !inBox ? [200, -280] : [150, -120],
      held: out && !inBox ? (c, a, b) => emo(c, '🐭', b[0] + 30, b[1] - 30, 80, Math.sin(t * 10) * .3) : null });
    if (inBox) emo(ctx, '🐭', 420, 1440, 60, .4, .8);
    if (t >= 20.0) for (let i = 0; i < 3; i++) emo(ctx, '💖', 580 + i * 60, 1080 - ((t - 20 + i * .4) * 90 % 120), 40);
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep26', title: 'Types of kids on CHRISTMAS MORNING 🎄', duration: 21.6, thumbT: 9.0, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#2bd47d', '#25c171', t);
        for (let i = 0; i < 10; i++) emo(ctx, ['🎄', '🎁', '⭐', '🧦'][i % 4], hash(i) * W, 700 + hash(i + 3) * 500, 60 + 10 * Math.sin(t * 4 + i));
        drawChar(ctx, 'pip', { x: 540, y: 1640, s: 1.35, expr: 'joy', look: [0, -.3], mouth: talk('pip'), hl: [-160, -330], hr: [160, -330],
          held: (c) => { rr(c, -110, -560, 220, 170, 12); inkFill(c, '#ff3d5a', 8); c.fillStyle = '#ffe14d'; c.fillRect(-14, -556, 28, 162); } });
        caption(ctx, 'Types of kids on *CHRISTMAS MORNING* 🎄', 0.1, 520, 96);
        drawBubbles(ctx);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        cam(ctx, { z: 1.28, x: 540, y: 1140, shake: (i === 1 && t > 10.6 && t < 10.8) ? 14 : 0 }, () => [early, tornado, polite, cat][i](ctx, t));
        const names = [['THE EARLY BIRD', '#3a86ff'], ['THE PAPER TORNADO', '#ff3d5a'], ['THE POLITE ONE', '#2bd47d'], ['THE CAT', '#ff5fa2']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 230, names[i][1], t0 + .05, 62);
        if (t > 20.6) caption(ctx, 'Which one are *YOU?* 🤔', 20.6, 1450, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), INK);
    } };
})();
