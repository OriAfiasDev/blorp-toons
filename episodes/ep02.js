// EP02 — Types of kids during a TEST
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const KID2 = { kind: 'round', color: '#ff8fc7', shade: '#f06aa8', shoe: '#7b5cff', acc: ['bow'], bowCol: '#7b5cff' };
  const lines = [
    L('kid1', 4.35, .9, 'laugh', { text: '😎', x: 840, y: 930, w: 220, h: 170, tx: 720, ty: 1120 }),
    L('bo', 6.6, .5, 'shock'),
    L('pip', 9.75, .45, 'question'),
    L('pip', 12.3, .4, 'gasp'),
    L('bo', 14.15, 1.0, 'whisper'),
    L('bo', 15.35, .5, 'shock'),
    L('kid2', 19.35, 1.1, 'happy', { text: '🎵', x: 850, y: 1000, w: 200, h: 160, tx: 700, ty: 1200 }),
    L('kid2', 21.3, .45, 'shock'),
    L('kid2', 22.4, .8, 'laugh'),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 0.9, name: 'gulp' },
    { t: 2.3, name: 'whoosh' }, { t: 2.65, name: 'whoosh', p: .7 }, { t: 3.2, name: 'scribble', dur: .7 }, { t: 3.95, name: 'slam' }, { t: 4.3, name: 'sparkle' }, { t: 6.55, name: 'boing' },
    { t: 7.8, name: 'whoosh' }, ...[8.6, 9.6, 10.1, 10.4, 10.6, 10.8, 11.0].map(t => ({ t, name: 'tick', p: 1 })), { t: 11.3, name: 'zoom' }, { t: 12.0, name: 'heartbeat' }, { t: 12.2, name: 'crickets', dur: 1.1 },
    { t: 13.3, name: 'whoosh' }, ...[14.2, 14.4, 14.6, 14.8, 15.0].map((t, i) => ({ t, name: 'pop', p: 1 + i * .15 })), { t: 15.25, name: 'heartbeat' }, { t: 16.2, name: 'ding' }, { t: 16.7, name: 'ghost' },
    { t: 18.8, name: 'whoosh' }, { t: 19.3, name: 'scribble', dur: 1.0 }, { t: 20.3, name: 'magic' }, { t: 21.2, name: 'stamp' }, { t: 22.2, name: 'sparkle' }, { t: 23.3, name: 'rimshot' },
  ];
  const music = { style: 'quirky', bpm: 112, seed: 4, sections: [{ t0: 0, t1: 15.2, gain: .9 }, { t0: 15.2, t1: 16.2, tempo: 1.5, cut: true }, { t0: 16.3, t1: 21.2, cut: true, gain: .9 }, { t0: 22.1, t1: 24.8 }] };
  const SEG = [2.4, 7.9, 13.4, 18.9, 24.8];

  function testSheet(c, fill, ans) {
    txt(c, 'TEST', 0, -105, 40, { stroke: 0, col: INK });
    for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-80, -55 + i * 42); c.lineTo(-80 + 160 * clamp(fill * 5 - i), -55 + i * 42); inkLine(c, 7, '#3a5bd9'); }
  }

  function classroom(ctx, o = {}) { bgClass(ctx, o); }

  function speedrunner(ctx, t) {
    classroom(ctx, { boardText: 'TEST TODAY 😬' });
    const stand = keys(t, [[3.9, 0], [4.05, 1, E.back]]);
    const y = 1665 - stand * 190; const fill = prog(t, 3.2, 3.85);
    const scrib = t > 3.2 && t < 3.9;
    const handR = scrib ? [60 + Math.sin(t * 60) * 50, -60 + Math.cos(t * 47) * 20] : (stand ? [120, -430] : [110, -90]);
    drawChar(ctx, KID1, { x: 540, y, s: 1.5, expr: scrib ? 'focus' : (stand ? 'smug' : 'smug'), look: scrib ? [0, .9] : [0, 0], mouth: talk('kid1'),
      hr: handR, hl: stand ? [-200, -150] : [-110, -80],
      held: stand ? (c, hl, hr) => paper(c, hr[0], hr[1] - 120, .9, .12, (cc) => testSheet(cc, 1)) : null });
    if (t >= 4.3) { const dy = keys(t, [[4.3, -600], [4.55, 0, E.out]]); emo(ctx, '😎', 540, y - 300 + dy, 250); }
    desk(ctx, 1600);
    if (!stand) { ctx.save(); ctx.translate(540, 1620); ctx.scale(1, .42); paper(ctx, 0, 0, 1, 0, (cc) => testSheet(cc, fill)); ctx.restore(); }
    if (scrib) { for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(620, 1600, 60 + i * 24, -2.5 + t * 30 + i, -1.2 + t * 30 + i); inkLine(ctx, 8, 'rgba(255,255,255,.7)'); } }
    if (t >= 4.0) mark(ctx, '⚡', 220, 1050, 170, 4.0, '#ffe14d', -.2);
    if (t >= 6.5) drawChar(ctx, 'bo', { x: 90, y: keys(t, [[6.5, 2400], [6.75, 1960, E.back]]), s: 1.1, expr: 'shock', look: [1, -.3] });
    if (t >= 5.2) { const p = pop(t, 5.2, .3); ctx.save(); ctx.translate(540, 340); ctx.scale(p, p); rr(ctx, -150, -55, 300, 110, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, '⏱ 0:07', 0, 4, 64, { stroke: 10 }); ctx.restore(); }
    drawBubbles(ctx);
  }

  function clockWatcher(ctx, t) {
    classroom(ctx, { board: false });
    const k = [8.6, 9.2, 9.6, 9.9, 10.1, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.9, 11.0];
    let n = 0; for (const kk of k) if (t >= kk) n++;
    const atClock = t >= 11.0 || n % 2 === 1;
    const stare = t >= 11.3;
    const cz = stare ? keys(t, [[11.3, 1], [11.6, 1.25, E.back]]) : 1;
    ctx.save(); ctx.translate(760, 560); ctx.scale(cz, cz); clock(ctx, 0, 0, 170, 600, { sec: Math.min(Math.floor(prog(t, 8.6, 11) * 3), 2), face: t >= 12.0 && !(t > 12.9 && t < 13.05) }); ctx.restore();
    if (t >= 12.0) { const p = pop(t, 12.0, .2); if (t > 12.9 && t < 13.05) { } }
    drawChar(ctx, 'pip', { x: 380, y: 1665, s: 1.5, expr: stare ? (t >= 12.0 ? 'shock' : 'focus') : (atClock ? 'meh' : 'meh'), look: atClock ? [.9, -.9] : [0, .9], squash: (t >= 12.0 && t < 12.25) ? -.1 : 0,
      hl: [-150, -90], hr: [140, -95], held: (c, hl, hr) => { c.beginPath(); c.moveTo(hr[0], hr[1]); c.lineTo(hr[0] + 20, hr[1] - 110); inkLine(c, 22, INK); inkLine(c, 12, '#ffd23f'); } });
    if (t > 9.65 && t < 10.6) mark(ctx, '?', 600, 1100, 150, 9.7, '#ffe14d', .2);
    if (t >= 12.0 && t < 13.4) mark(ctx, '!', 110, 1080, 150, 12.0, '#ffe14d', -.2);
    desk(ctx, 1600); ctx.save(); ctx.translate(380, 1620); ctx.scale(1, .42); paper(ctx, 0, 0, 1, 0, (cc) => testSheet(cc, .1)); ctx.restore();
    if (t >= 11.3) { ctx.save(); ctx.globalAlpha = .9; ctx.beginPath(); ctx.moveTo(470, 1355); ctx.lineTo(700, 700); inkLine(ctx, 6, 'rgba(255,60,90,.6)'); ctx.beginPath(); ctx.moveTo(295, 1355); ctx.lineTo(690, 720); inkLine(ctx, 6, 'rgba(255,60,90,.6)'); ctx.restore(); }
    drawBubbles(ctx);
  }

  function panic(ctx, t) {
    classroom(ctx, { boardText: 'Q1: 2 + 2 = ?' });
    const dead = t >= 16.6; const tr = t > 15.2 && t < 16.2 ? noise1(t * 40, 2) * 10 : 0;
    const flip = t >= 16.2;
    drawChar(ctx, 'bo', { x: 540, y: 1665, s: 1.3, expr: dead ? 'spiral' : (t >= 15.2 ? 'shock' : (t >= 14.0 ? 'nervous' : 'meh')), sweat: t >= 14 && !dead ? 1 : 0,
      tilt: dead ? keys(t, [[16.6, 0], [17.2, -.12]]) : 0, look: [0, .6],
      hl: dead ? [-160, -120] : [-150, -400], hr: [175 + tr, -190], held: (c, hl, hr) => paper(c, hr[0] + 60, hr[1] - 60, .85, .12 + tr * .01, (cc) => {
        txt(cc, '2 + 2 =', 0, -60, 50, { stroke: 0, col: INK, font: FONT_B, weight: 700 });
        if (flip) emo(cc, '🐟', 0, 40, 110 * pop(t, 16.2, .3)); else txt(cc, '?', 0, 40, 90, { stroke: 0, col: '#ff3d5a' });
      }) });
    const qs = [[230, 1150, 14.2], [860, 1080, 14.4], [170, 900, 14.6], [900, 860, 14.8], [540, 840, 15.0]];
    if (!dead) for (const [x, y, t0] of qs) if (t >= t0) mark(ctx, '?', x, y, 120, t0, '#ffe14d', (x - 540) * .0006);
    desk(ctx, 1600);
    if (dead) ghost(ctx, 540 + Math.sin(t * 3) * 30, keys(t, [[16.6, 1080], [18.9, 380]]), 1.0, t, .9);
    drawBubbles(ctx);
  }

  function artist(ctx, t) {
    classroom(ctx, { boardText: 'DRAW? NO. TEST!' });
    const up = t >= 20.3; const framed = t >= 22.2; const stamped = t >= 21.2;
    const drawing = (cc) => {
      drawChar(cc, 'mochi', { x: 0, y: 110, s: .42, expr: 'happy', noShadow: true, blink: 0 });
      if (stamped) { const p = keys(t, [[21.2, 2.2], [21.32, 1, E.out]]); cc.save(); cc.translate(40, -40); cc.rotate(-.25); cc.scale(p, p); ell(cc, 0, 0, 70, 70); cc.lineWidth = 12; cc.strokeStyle = 'rgba(230,20,40,.9)'; cc.stroke(); txt(cc, 'F', 0, 6, 100, { stroke: 0, col: 'rgba(230,20,40,.95)' }); cc.restore(); }
      if (framed) { const p = pop(t, 22.2, .3); cc.save(); cc.scale(p, p); rr(cc, -135, -165, 270, 330, 10); cc.lineWidth = 34; cc.strokeStyle = '#f5b82e'; cc.stroke(); cc.lineWidth = 6; cc.strokeStyle = INK; cc.stroke(); rr(cc, -152, -182, 304, 364, 14); cc.stroke(); cc.restore(); }
    };
    const handR = up ? [110, -380] : [80 + Math.sin(t * 11) * 40, -70 + Math.cos(t * 9) * 25];
    drawChar(ctx, KID2, { x: 540, y: 1665, s: 1.5, expr: stamped && !framed ? 'shock' : (up ? (framed ? 'joy' : 'happy') : 'happy'), look: up ? [0, 0] : [0, .9], blush: up ? 1 : .5, mouth: talk('kid2'),
      hr: handR, hl: up ? [-110, -380] : [-120, -80],
      held: up ? (c, hl, hr) => paper(c, 0, -560, .95, 0, drawing) : (c, hl, hr) => { c.beginPath(); c.moveTo(hr[0], hr[1]); c.lineTo(hr[0] + 20, hr[1] - 110); inkLine(c, 22, INK); inkLine(c, 12, '#ff5fa2'); } });
    desk(ctx, 1600);
    if (!up) { ctx.save(); ctx.translate(540, 1620); ctx.scale(1, .42); paper(ctx, 0, 0, 1, 0, (cc) => { drawChar(cc, 'mochi', { x: 0, y: 110, s: .42 * prog(t, 19.3, 20.2), expr: 'happy', noShadow: true, blink: 0 }); }); ctx.restore(); }
    if (framed) { for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + t; emo(ctx, '✨', 540 + Math.cos(a) * 330, 820 + Math.sin(a) * 330, 80); } emo(ctx, '🏆', 880, 1300, 170 * pop(t, 22.4, .3)); }
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep02', title: 'Types of kids during a TEST 📝', duration: 24.8, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#ffcf3f', '#ffbf1f', t);
        drawChar(ctx, 'pip', { x: 540, y: 1650, s: 1.25, expr: 'nervous', sweat: 1, look: [0, .3], hl: [-100, -260], hr: [100, -260],
          held: (c, hl, hr) => paper(c, 0, -330, 1.0, Math.sin(t * 30) * .03, (cc) => testSheet(cc, 0)) });
        caption(ctx, 'Types of kids during a *TEST* 📝', 0.1, 520, 120);
        emo(ctx, '😬', 900, 900, 160 * pop(t, .9, .3), .2);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        const zoomIn = i === 1 ? (t >= 11.3 ? keys(t, [[11.3, 1], [11.6, 1.1, E.out]]) : 1) : (i === 2 && t > 15.2 && t < 16.2 ? 1.12 : 1);
        const shake = (i === 0 && t > 3.95 && t < 4.2) || (i === 3 && t > 21.2 && t < 21.45) ? 16 : 0;
        cam(ctx, { z: zoomIn, x: i === 1 ? 560 : 540, y: i === 1 ? 1000 : 1100, shake }, () => [speedrunner, clockWatcher, panic, artist][i](ctx, t));
        const names = [['THE SPEEDRUNNER', '#ff3d5a'], ['THE CLOCK WATCHER', '#3a86ff'], ['THE PANIC MODE', '#8338ec'], ['THE ARTIST', '#ff5fa2']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 175, names[i][1], t0 + .05, 70);
        if (t > 23.6) caption(ctx, 'Which one are *YOU?* 🤔', 23.6, 1730, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), tc === 2.4 ? INK : INK);
      if (t > 21.2 && t < 21.3) flash(ctx, .35, '#ff2b4a');
    } };
})();
