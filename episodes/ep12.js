// EP12 — Me vs my BIG brother at video games (F1 relatable skit, gaming + siblings)
// Bo wins every round without even trying (9-0). Pip bribes Mochi with a fish snack; Mochi lies down on Bo's
// controller and Pip finally wins. Bo is a good sport. Twist: Mochi steps onto Pip's dropped controller and
// wins the next round. Value beat: Bo cheers Pip's first win.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const DUR = 15.0, KO1 = 1.4, FIGHT = 5.0, JUMP = 5.3, LAND = 5.8, KO2 = 8.3, MOCHI = 12.6;
  const PB = (text, o = {}) => Object.assign({ text, x: 300, y: 1060, w: 210, h: 165, tx: 330, ty: 1290 }, o);
  const BB = (text, o = {}) => Object.assign({ text, x: 820, y: 960, w: 210, h: 165, tx: 760, ty: 1180 }, o);
  const lines = [
    L('bo', 0.7, .8, 'whisper', BB('🥱')),
    L('pip', 1.55, .6, 'angry', PB('😤', { shout: true })),
    L('pip', 3.6, .45, 'gasp', PB('💡')),
    L('pip', 4.05, .7, 'whisper', PB('🐟', { x: 560, y: 1180, tx: 860, ty: 1560 })),
    L('mochi', 4.6, .5, 'meow'),
    L('bo', 5.85, .5, 'shock', BB('😳', { shout: true })),
    L('mochi', 6.3, 1.2, 'purr'),
    L('pip', 7.2, .5, 'laugh'),
    L('pip', 8.35, .9, 'scream', PB('🏆', { y: 900, ty: 1100, shout: true })),
    L('bo', 9.4, .6, 'laugh'),
    L('bo', 10.0, .6, 'happy', BB('👍')),
    L('mochi', 11.6, .5, 'evil'),
    L('pip', 12.85, .5, 'shock'), L('bo', 12.9, .5, 'shock'),
    L('mochi', 13.6, .5, 'meow'),
    L('pip', 14.25, .55, 'laugh'), L('bo', 14.3, .55, 'laugh'),
  ];
  const HITS1 = [.3, .6, .9, 1.2], HITS2 = [6.3, 6.7, 7.1, 7.5, 7.9, 8.2];
  const sfx = [
    { t: 0.05, name: 'clicks', dur: 1.3, g: .6 }, ...HITS1.map((t) => ({ t, name: 'hit', p: 1.1 })),
    { t: KO1, name: 'crash', g: .7 }, { t: KO1 + .1, name: 'trombone', g: .7 }, { t: 2.0, name: 'steam' },
    { t: 3.6, name: 'ding' }, { t: 4.1, name: 'magic', g: .6 }, { t: 4.6, name: 'pop', p: 1.2 },
    { t: FIGHT, name: 'stamp' }, { t: JUMP, name: 'boing' }, { t: LAND, name: 'thud', p: 1.2 }, { t: LAND + .05, name: 'zoom' },
    { t: 6.0, name: 'clicks', dur: 2.2, g: .7 }, ...HITS2.map((t, i) => ({ t, name: 'hit', p: .9 + i * .06 })),
    { t: KO2, name: 'crash' }, { t: KO2 + .05, name: 'sparkle' }, { t: KO2 + .1, name: 'magic' },
    { t: 8.7, name: 'boing', p: 1.2 }, { t: 9.0, name: 'boing', p: 1.35 }, { t: 10.0, name: 'ding', p: 1.1 },
    { t: 11.0, name: 'whoosh', p: .7 }, { t: 11.4, name: 'tiptoe' }, { t: 11.9, name: 'pop', p: 1.3 },
    { t: 12.0, name: 'clicks', dur: .6, g: .6 }, { t: MOCHI, name: 'stamp' }, { t: MOCHI + .05, name: 'magic' },
    { t: 13.0, name: 'rimshot' }, { t: 14.5, name: 'rimshot', g: .6 },
  ];
  const music = { style: 'quirky', bpm: 132, seed: 12, sections: [{ t0: 0, t1: KO1, tempo: 1.2, gain: .7 }, { t0: 2.4, t1: FIGHT, gain: .45 }, { t0: FIGHT, t1: KO2, tempo: 1.4, gain: .9 }, { t0: KO2 + .1, t1: 11.0, gain: .9 }, { t0: MOCHI, t1: DUR, gain: .85 }] };

  const score = (t) => t < KO1 ? [8, 0] : t < KO2 ? [9, 0] : [9, 1];

  function screen(t) {
    return (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2b6cb0'); g.addColorStop(1, '#7ee0ff'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = '#3b8a4a'; c.fillRect(0, h * .8, w, h * .2);
      const r1 = t < FIGHT, mash = (hs) => { let k = 0; for (const hh of hs) if (t >= hh && t < hh + .08) k = 1; return k; };
      const hitP = r1 ? 0 : mash(HITS2), hitB = r1 ? mash(HITS1) : 0;
      const pX = w * .32 + (hitB ? -12 : 0), bX = w * .68 + (hitP ? 12 : 0);
      const pDown = r1 && t >= KO1, bDown = !r1 && t >= KO2 && t < MOCHI;
      drawChar(c, 'pip', { x: pX, y: h * .86, s: .28, noShadow: true, mouth: 0, blink: 0, expr: pDown ? 'spiral' : 'angry', tilt: pDown ? -1.3 : 0, look: [1, 0], hr: [180, -150] });
      drawChar(c, 'bo', { x: bX, y: h * .86, s: .28, noShadow: true, mouth: 0, blink: 0, expr: bDown ? 'spiral' : 'smug', tilt: bDown ? 1.3 : 0, look: [-1, 0], hl: [-150, -260], flip: false });
      for (const [hs, x] of [[HITS1, w * .34], [HITS2, w * .66]]) for (const hh of hs) { const k = prog(t, hh, hh + .2); if (k > 0 && k < 1) { c.save(); c.globalAlpha = 1 - k; burst(c, x, h * .62, 30 + k * 40, '#ffe14d', 8, k); c.restore(); } }
      const pHP = r1 ? keys(t, [[0, .3], [1.2, 0]]) : 1, bHP = r1 ? 1 : keys(t, [[6.2, 1], [8.25, 0]]);
      bar(c, 16, 14, w * .44, 34, t < MOCHI ? pHP : 1, '#ffc93c', 'PIP');
      bar(c, w * .56 - 16, 14, w * .44, 34, t < MOCHI ? bHP : 0, '#4cc9f0', 'BO');
      const [b, p] = score(t); txt(c, `${p} - ${b}`, w / 2, 76, 34, { stroke: 7 });
      if (t >= KO1 && t < 2.4) { const q = pop(t, KO1, .25); c.fillStyle = 'rgba(10,6,25,.45)'; c.fillRect(0, 0, w, h); txt(c, 'BO WINS', w / 2, h * .45, 70, { sc: q, stroke: 12, col: '#4cc9f0' }); }
      if (t >= 2.4 && t < FIGHT) { c.fillStyle = 'rgba(10,6,25,.45)'; c.fillRect(0, 0, w, h); txt(c, 'ROUND 10', w / 2, h * .45, 60, { stroke: 10 }); }
      if (t >= FIGHT && t < FIGHT + .8) txt(c, 'FIGHT!', w / 2, h * .42, 80, { sc: pop(t, FIGHT, .25), stroke: 14, col: '#ff3d5a' });
      if (t >= KO2 && t < MOCHI) { const q = pop(t, KO2, .3); c.fillStyle = 'rgba(255,200,60,.35)'; c.fillRect(0, 0, w, h); txt(c, 'PIP WINS!', w / 2, h * .42, 76, { sc: q, stroke: 13, col: '#ffe14d' }); emo(c, '🏆', w / 2, h * .66, 70 * q); }
      if (t >= MOCHI) { const q = pop(t, MOCHI, .3); c.fillStyle = 'rgba(160,120,255,.6)'; c.fillRect(0, 0, w, h); txt(c, 'MOCHI WINS', w / 2, h * .36, 66, { sc: q, stroke: 12, col: '#fff' }); emo(c, '🐱', w / 2, h * .62, 90 * q); emo(c, '👑', w / 2, h * .62 - 60 * q, 56 * q); }
    };
  }

  function couchBack(ctx) { rr(ctx, 70, 1300, 940, 320, [60, 60, 0, 0]); inkFill(ctx, '#ff7b54', 11); rr(ctx, 110, 1340, 860, 240, 40); inkLine(ctx, 7, 'rgba(27,21,48,.3)'); }
  function couchFront(ctx) {
    rr(ctx, 60, 1610, 960, 150, 30); inkFill(ctx, '#ff9466', 11);
    for (const x of [40, 940]) { rr(ctx, x, 1440, 100, 330, 40); inkFill(ctx, '#ff7b54', 11); }
    for (const x of [120, 960]) { rr(ctx, x - 18, 1760, 36, 60, 6); inkFill(ctx, '#7a4e33', 7); }
  }
  const pad = (rot = 0) => (c, hl, hr) => controller(c, (hl[0] + hr[0]) / 2, (hl[1] + hr[1]) / 2 + 8, .95, rot);

  function room(ctx, t) {
    bgRoom(ctx, { wall: '#ff9f68', wall2: '#f48c55', floor: '#7f5ad6' });
    monitor(ctx, 540, 700, 760, 440, screen(t));
    couchBack(ctx);
    const mashP = (t < KO1 || (t >= 6.0 && t < KO2)) ? noise1(t * 24, 3) * 9 : 0;
    const mashB = t < KO1 ? noise1(t * 20, 8) * 4 : 0;
    // Pip
    const party = t >= KO2 && t < 11.0;
    if (!party) {
      let expr = 'focus', look = [.3, -1];
      if (t >= KO1) expr = 'angry';
      if (t >= 3.5) { expr = 'smug'; look = [1, .4]; }
      if (t >= FIGHT) { expr = 'focus'; look = [.3, -1]; }
      if (t >= 7.1) expr = 'joy';
      if (t >= 11.0) { expr = 'happy'; look = [1, .2]; }
      if (t >= MOCHI + .2) { expr = 'shock'; look = [.3, -1]; }
      if (t >= 14.2) expr = 'laugh';
      const holding = t < 3.6 || (t >= FIGHT && t < KO2);
      const showFish = t >= 4.0 && t < JUMP;
      drawChar(ctx, 'pip', { x: 330, y: 1660, s: 1.05, noFeet: true, expr, look, vein: t >= KO1 && t < 3.5,
        hl: holding ? [-78, -122 + mashP] : [-190, -60], hr: holding ? [78, -122 - mashP] : showFish ? [210, -300] : [190, -60],
        held: holding ? pad(mashP * .01) : showFish ? (c, hl, hr) => emo(c, '🐟', hr[0] + 20, hr[1] - 60, 110, -.3) : null });
    } else {
      const y = 1640 - Math.abs(Math.sin((t - KO2) * 5)) * 220;
      drawChar(ctx, 'pip', { x: 330, y, s: 1.05, expr: 'joy', look: [0, -.4], hl: [-190, -380], hr: [190, -380],
        held: (c, hl, hr) => emo(c, '🏆', 0, -470, 160) });
    }
    // Bo
    let bexpr = t < KO1 ? 'meh' : 'sleepy', blook = [0, -1];
    if (t >= KO1 && t < 2.4) bexpr = 'smug';
    if (t >= LAND) { bexpr = 'shock'; blook = [-.2, .8]; }
    if (t >= 6.8) { bexpr = 'nervous'; }
    if (t >= KO2 + .5) { bexpr = 'laugh'; blook = [-1, 0]; }
    if (t >= 10.0) bexpr = 'happy';
    if (t >= MOCHI + .2) { bexpr = 'shock'; blook = [-.3, -1]; }
    if (t >= 14.2) bexpr = 'laugh';
    const trapped = t >= LAND && t < 11.2;
    const boHands = trapped ? { hl: [-70, -150 + Math.sin(t * 9) * 8], hr: [70, -150 - Math.sin(t * 9) * 8] }
      : t >= 9.8 && t < 11.0 ? { hl: [-80, -150], hr: [170, -360] } : { hl: [-70, -150 + mashB], hr: [70, -150 - mashB] };
    drawChar(ctx, 'bo', Object.assign({ x: 740, y: 1660, s: .95, noFeet: true, expr: bexpr, look: blook, sweat: t >= 6.8 && t < KO2 ? .8 : 0,
      held: (t < 9.8 || t >= 11.0) ? pad(0) : null }, boHands));
    // Pip's dropped controller on the cushion during the party and after
    if (party || (t >= 11.0 && t < 14.2)) controller(ctx, 540, 1600, .9, .3);
    // Mochi
    let mx = 960, my = 1880, ms = .7, mexpr = 'sleepy', sq = 0, mlook = [-1, -.3];
    if (t >= 4.4) { mexpr = 'joy'; }
    if (t >= JUMP && t < LAND) { const k = prog(t, JUMP, LAND); mx = lerp(960, 740, k); my = lerp(1880, 1690, k) - Math.sin(k * Math.PI) * 420; mexpr = 'smug'; }
    if (t >= LAND && t < 11.2) { mx = 740; my = 1690; sq = .32; mexpr = t >= KO2 ? 'happy' : 'smug'; mlook = [0, 0]; }
    if (t >= 11.2 && t < 11.9) { const k = prog(t, 11.2, 11.9); mx = lerp(740, 540, k); my = lerp(1690, 1700, k) - Math.sin(k * Math.PI) * 220; mexpr = 'evil'; }
    if (t >= 11.9) { mx = 540; my = 1700; mexpr = t >= MOCHI ? 'smug' : 'evil'; mlook = [.3, -1]; }
    const cat = () => {
      drawChar(ctx, 'mochi', { x: mx, y: my, s: ms, expr: mexpr, squash: sq, look: mlook, noShadow: t >= JUMP });
      if (t >= LAND && t < 11.2) emo(ctx, '💜', 900 + Math.sin(t * 3) * 20, 1420 - ((t * 60) % 80), 56, 0, .8);
      if (t >= MOCHI) { const q = pop(t, MOCHI, .3); emo(ctx, '👑', mx, my - 200, 110 * q); }
    };
    if (t < JUMP) cat();
    couchFront(ctx);
    if (t >= JUMP) cat();
    if (party) for (let i = 0; i < 14; i++) { const k = ((t - KO2) * .7 + hash(i) ) % 1; emo(ctx, ['🎉', '✨', '⭐'][i % 3], hash(i + 3) * W, 300 + k * 1500, 60, k * 6); }
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep12', title: 'Me vs my BIG brother at video games 🎮😤', duration: DUR, thumbT: 7.6, lines, sfx, music,
    draw(ctx, t) {
      let z = 1.0, x = 540, y = 1250, shake = 0;
      if (t >= LAND && t < 7.0) { z = keys(t, [[LAND, 1.0], [6.1, 1.25, E.out], [7.0, 1.25]]); x = 700; y = 1450; shake = t < 6.0 ? 14 : 0; }
      if (t >= 7.0 && t < KO2) { z = keys(t, [[7.0, 1.25], [7.6, 1.0, E.inOut]]); }
      if (t >= KO2 && t < KO2 + .4) shake = 16;
      if (t >= MOCHI && t < MOCHI + .4) shake = 12;
      cam(ctx, { z, x, y, shake }, () => room(ctx, t));
      caption(ctx, 'Playing games with my *BIG brother* 🎮', 0.0, 220, 88, 3.4);
      if (t >= KO2) caption(ctx, 'My *FIRST WIN* ever! 🏆', KO2 + .1, 220, 96, 11.0);
      if (t >= MOCHI) caption(ctx, 'The *REAL* champion 👑🐱', MOCHI + .1, 220, 96);
      if (t >= KO2 && t < KO2 + .1) flash(ctx, .5, '#ffe14d');
    } };
})();
