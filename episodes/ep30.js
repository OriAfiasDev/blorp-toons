// EP30 — Types of kids at a BIRTHDAY PARTY 🎂 (F2 types, school / friends)
// The Cake Starer can't take his eyes off the cake, the Dance Machine dances so hard the balloons fly, the Shy One
// hides behind the balloons and then shows one tiny dance move, and the last type is Mochi, who pops a balloon and
// makes everyone jump.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const B = (text, x, y, tx, ty, w = 200) => ({ text, x, y, w, h: 160, tx, ty });
  const lines = [
    L('pip', 0.5, .7, 'joy', B('🎂🎉', 830, 980, 680, 1150, 220)),
    L('pip', 3.0, .8, 'happy', B('🎂😍', 300, 820, 420, 980, 220)), L('pip', 5.4, .6, 'joy'),
    L('kid1', 7.8, 1.2, 'laugh'), L('kid1', 9.6, .8, 'joy'), L('kid1', 11.0, .6, 'shock'),
    L('bo', 13.0, .5, 'nervous'), L('bo', 14.8, .6, 'happy'), L('bo', 15.8, .6, 'laugh'),
    L('mochi', 18.4, .5, 'evil'), L('pip', 19.0, .5, 'scream'), L('bo', 19.1, .5, 'scream'), L('mochi', 20.0, .6, 'purr', B('🎈😼', 560, 760, 660, 920)),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 1.0, name: 'sparkle' },
    { t: 2.3, name: 'whoosh' }, { t: 3.4, name: 'heartbeat', p: 1.2 }, { t: 4.6, name: 'gulp' }, { t: 5.4, name: 'sparkle' }, { t: 6.2, name: 'crickets', dur: .7 },
    { t: 7.1, name: 'whoosh' }, ...[7.6, 8.0, 8.4, 8.8, 9.2, 9.6, 10.0, 10.4].map((t, i) => ({ t, name: i % 2 ? 'boing' : 'stamp', p: 1.1 })), { t: 10.8, name: 'zoom', p: .8 }, { t: 11.2, name: 'pop', p: 1.3 },
    { t: 11.9, name: 'whoosh' }, { t: 12.6, name: 'tiptoe' }, { t: 14.6, name: 'drumroll', dur: .6 }, { t: 15.3, name: 'boing', p: 1.5 }, { t: 15.6, name: 'ding' },
    { t: 16.7, name: 'whoosh' }, { t: 17.6, name: 'tiptoe' }, { t: 18.6, name: 'pop', p: .6 }, { t: 18.62, name: 'crash' }, { t: 19.0, name: 'boing', p: .6 }, { t: 20.0, name: 'magic' }, { t: 20.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 124, seed: 30, sections: [{ t0: 0, t1: 2.4, gain: .85 }, { t0: 2.4, t1: 7.2, style: 'quirky', gain: .75 }, { t0: 7.2, t1: 12.0, tempo: 1.4, gain: .95 }, { t0: 12.0, t1: 16.8, style: 'sneaky', gain: .6 }, { t0: 16.8, t1: 18.6, style: 'sneaky', gain: .55 }, { t0: 18.6, t1: 21.6, gain: .9 }] };
  const SEG = [2.4, 7.2, 12.0, 16.8, 21.6];
  const BCOL = ['#ff3d5a', '#ffe14d', '#3a86ff', '#2bd47d', '#ff5fa2', '#9b5de5'];

  function room(ctx, t) {
    bgRoom(ctx, { wall: '#ffd1e6', wall2: '#ffc2dd', floor: '#c98a5b', floorY: 1250 });
    // bunting across the top of the wall (kept below the label)
    for (let i = 0; i < 9; i++) { const x = 160 + i * 95, y = 640 + Math.sin(i / 8 * Math.PI) * 40; ctx.beginPath(); ctx.moveTo(x - 40, y); ctx.lineTo(x + 40, y); ctx.lineTo(x, y + 60); ctx.closePath(); inkFill(ctx, BCOL[i % 6], 5); }
  }
  function balloon(ctx, x, y, col, s = 1, string = 200) {
    ctx.beginPath(); ctx.moveTo(x, y + 60 * s); ctx.quadraticCurveTo(x + 20, y + 60 * s + string / 2, x, y + 60 * s + string); inkLine(ctx, 3, 'rgba(27,21,48,.6)');
    ell(ctx, x, y, 48 * s, 60 * s); inkFill(ctx, col, 6); ell(ctx, x - 16 * s, y - 20 * s, 10 * s, 16 * s); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill();
  }
  function table(ctx) { rr(ctx, 480, 1300, 460, 30, 10); inkFill(ctx, '#fff3d6', 8); rr(ctx, 500, 1330, 420, 140, 0); inkFill(ctx, '#ff9fc6', 8); }
  function cake(ctx, x, y, s = 1, eaten = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(ctx, -110, -110, 220, 110, 14); inkFill(ctx, '#ffe9a8', 8); rr(ctx, -110, -110, 220, 34, 14); ctx.fillStyle = '#ff5fa2'; ctx.fill(); rr(ctx, -110, -110, 220, 110, 14); inkLine(ctx, 8);
    for (let i = -1; i <= 1; i++) { rr(ctx, i * 50 - 7, -170, 14, 60, 4); inkFill(ctx, BCOL[i + 2], 4); ell(ctx, i * 50, -182, 9, 14); ctx.fillStyle = '#ffb347'; ctx.fill(); }
    ctx.restore();
  }
  function pill(ctx, text, t, t0, t1, w = 520) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -w / 2, -58, w, 116, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 60, { stroke: 10 }); ctx.restore(); }

  function starer(ctx, t) {
    room(ctx, t);
    table(ctx); cake(ctx, 760, 1300, 1);
    const lean = Math.min(1, prog(t, 2.6, 5.0));
    drawChar(ctx, 'pip', { x: 420 + lean * 60, y: 1450, s: 1.0, expr: t >= 5.4 ? 'joy' : 'happy', look: [1, .4], mouth: talk('pip'), tilt: lean * .18, hl: [-140, -120], hr: [140, -120] });
    // drool and hearts
    if (t >= 3.4) { ell(ctx, 520 + lean * 60, 1340 + ((t * 120) % 80), 8, 12); ctx.fillStyle = '#7ef0ff'; ctx.fill(); }
    for (let i = 0; i < 3; i++) { const k = ((t * .8 + i / 3) % 1); emo(ctx, '💖', 600 + i * 50, 1100 - k * 200, 40, 0, 1 - k); }
    pill(ctx, '...STILL STARING 👀', t, 4.4, 7.2, 600);
    drawBubbles(ctx);
  }

  function dancer(ctx, t) {
    room(ctx, t);
    const flying = t >= 10.8;
    for (let i = 0; i < 4; i++) { const bx = 200 + i * 220, up = flying ? (t - 10.8) * 600 * (1 + i * .2) : Math.sin(t * 2 + i) * 10; balloon(ctx, bx + (flying ? Math.sin(t * 6 + i) * 40 : 0), 1000 - up, BCOL[i], 1, 240); }
    const beat = Math.floor(t * 2.5) % 4;
    drawChar(ctx, KID1, { x: 560 + Math.sin(t * 5) * 80, y: 1450 - Math.abs(Math.sin(t * 5)) * 70, s: 1.0, expr: t >= 11.0 ? 'shock' : 'laugh', look: [Math.sin(t * 5) > 0 ? 1 : -1, -.2], mouth: talk('kid1'),
      tilt: Math.sin(t * 5) * .2, hl: [[-200, -350], [-200, -100], [-120, -380], [-220, -200]][beat], hr: [[200, -100], [200, -350], [220, -200], [120, -380]][beat] });
    if (!flying) for (let i = 0; i < 3; i++) emo(ctx, '🎵', 300 + i * 220, 1100 - ((t * 1.2 + i * .3) % 1) * 200, 50);
    pill(ctx, 'NON-STOP 🕺', t, 7.6, 10.6, 460);
    pill(ctx, 'THE BALLOONS! 🎈', t, 11.0, 12.0, 520);
    drawBubbles(ctx);
  }

  function shy(ctx, t) {
    room(ctx, t);
    const peek = t >= 13.6, move = t >= 15.2;
    // Bo behind a bunch of balloons; he peeks out, then does one tiny dance move
    const bx = move ? 760 : 520;
    drawChar(ctx, 'bo', { x: bx, y: 1460, s: .95, expr: move ? (t >= 15.8 ? 'laugh' : 'happy') : (peek ? 'nervous' : 'meh'), look: peek ? [1, 0] : [0, .3], mouth: talk('bo'), sweat: peek && !move ? 1 : 0,
      tilt: move && t < 15.8 ? -.25 : 0, hl: move ? [-220, -380] : [-120, -160], hr: move ? [120, -120] : [120, -160] });
    for (let i = 0; i < 6; i++) balloon(ctx, 460 + (i % 3) * 80 + (peek ? -120 : 0), 1080 + Math.floor(i / 3) * 90 + Math.sin(t * 2 + i) * 8, BCOL[i], 1, 200);
    if (move && t < 15.8) for (let i = 0; i < 4; i++) emo(ctx, '✨', bx - 200 + i * 130, 1000 + Math.sin(t * 8 + i) * 20, 44);
    pill(ctx, 'ONE TINY MOVE 😎', t, 15.4, 16.8, 520);
    drawBubbles(ctx);
  }

  function cat(ctx, t) {
    room(ctx, t);
    const popped = t >= 18.6;
    table(ctx); cake(ctx, 760, 1300, .9);
    if (!popped) balloon(ctx, 560, 1000, '#3a86ff', 1.2, 280); else { burst(ctx, 560, 1000, 160 * pop(t, 18.6, .2), '#3a86ff', 10); for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(560 + Math.cos(i) * 140 * Math.min(1, (t - 18.6) * 4), 1000 + Math.sin(i * 2) * 100 * Math.min(1, (t - 18.6) * 4)); ctx.rotate(i); rr(ctx, -14, -8, 28, 16, 4); ctx.fillStyle = '#3a86ff'; ctx.fill(); ctx.restore(); } }
    const jump = popped && t < 19.8 ? Math.sin(prog(t, 18.6, 19.4) * Math.PI) * 180 : 0;
    drawChar(ctx, 'pip', { x: 300, y: 1450 - jump, s: .9, expr: popped ? (t >= 20.2 ? 'laugh' : 'shock') : 'happy', look: [1, -.2], mouth: talk('pip'), hl: popped ? [-200, -330] : [-140, -120], hr: popped ? [200, -330] : [140, -120], noShadow: jump > 10 });
    drawChar(ctx, 'bo', { x: 900, y: 1460 - jump * .8, s: .85, expr: popped ? (t >= 20.2 ? 'laugh' : 'shock') : 'happy', look: [-1, -.2], mouth: talk('bo'), hl: popped ? [-200, -380] : [-140, -150], hr: popped ? [200, -380] : [140, -150], noShadow: jump > 10 });
    // Mochi on the table edge reaching for the balloon string with a claw
    drawChar(ctx, 'mochi', { x: 560, y: 1300, s: .7, expr: popped ? (t >= 20.0 ? 'smug' : 'joy') : 'evil', look: [0, -1], noShadow: true, hl: [-120, -200], hr: t >= 18.0 && !popped ? [60, -330] : [120, -200] });
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep30', title: 'Types of kids at a BIRTHDAY PARTY 🎂', duration: 21.6, thumbT: 9.4, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#ff5fa2', '#f24f95', t);
        for (let i = 0; i < 10; i++) emo(ctx, ['🎂', '🎈', '🎉', '🎁'][i % 4], hash(i) * W, 700 + hash(i + 3) * 500, 60 + 10 * Math.sin(t * 4 + i));
        drawChar(ctx, 'pip', { x: 540, y: 1640, s: 1.35, expr: 'joy', look: [0, -.3], mouth: talk('pip'), hl: [-160, -330], hr: [160, -330],
          held: (c) => { c.save(); c.translate(0, -560); c.rotate(-.1); c.beginPath(); c.moveTo(-60, 60); c.lineTo(0, -120); c.lineTo(60, 60); c.closePath(); inkFill(c, '#ffe14d', 8); ell(c, 0, -120, 20, 20); inkFill(c, '#ff3d5a', 6); c.restore(); } });
        caption(ctx, 'Types of kids at a *BIRTHDAY PARTY* 🎂', 0.1, 520, 96);
        drawBubbles(ctx);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        cam(ctx, { z: 1.28, x: 540, y: 1140, shake: (i === 3 && t > 18.6 && t < 18.8) ? 16 : 0 }, () => [starer, dancer, shy, cat][i](ctx, t));
        const names = [['THE CAKE STARER', '#ff9f1c'], ['THE DANCE MACHINE', '#3a86ff'], ['THE SHY ONE', '#2bd47d'], ['THE CAT', '#ff5fa2']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 230, names[i][1], t0 + .05, 62);
        if (t > 20.6) caption(ctx, 'Which one are *YOU?* 🤔', 20.6, 1450, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), INK);
    } };
})();
