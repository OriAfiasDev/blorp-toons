// EP19 — Types of kids decorating the TREE (F2 types, holidays)
// The Ornament Hoarder hangs every ornament on one branch until it gives way, the Lights Untangler ends up
// wrapped in the lights himself (and they work), the Star Placer rides on Bo's shoulders and the tree tips over,
// and the last type is Mochi, who climbs inside and pops out at the top where the star should be.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const B = (text, x, y, tx, ty) => ({ text, x, y, w: 200, h: 160, tx, ty });
  const lines = [
    L('pip', 0.5, .7, 'happy', B('🎄', 830, 1000, 680, 1160)),
    L('kid1', 3.0, .7, 'happy'),
    L('kid1', 5.2, .6, 'smug', B('😌', 820, 860, 760, 1000)),
    L('kid1', 6.35, .6, 'shock'),
    L('bo', 8.0, .7, 'talk', B('🤔', 260, 860, 330, 980)),
    L('bo', 9.6, .6, 'nervous'),
    L('bo', 10.8, .8, 'laugh', B('😎', 260, 860, 330, 980)),
    L('pip', 13.0, .6, 'focus'),
    L('bo', 13.6, .5, 'nervous'),
    L('pip', 14.5, .6, 'joy'),
    L('pip', 15.5, .5, 'scream'),
    L('bo', 15.55, .5, 'scream'),
    L('mochi', 19.2, .7, 'purr', B('😼', 820, 820, 700, 960)),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 1.0, name: 'sparkle' },
    { t: 2.3, name: 'whoosh' }, ...[2.9, 3.4, 3.9, 4.4, 4.9, 5.4].map((t, i) => ({ t, name: 'ding', p: 1 + i * .08 })),
    { t: 5.8, name: 'creak' }, { t: 6.3, name: 'crash' }, { t: 6.45, name: 'boing' }, { t: 6.7, name: 'boing', p: 1.2 },
    { t: 7.1, name: 'whoosh' }, { t: 7.9, name: 'scribble', dur: .8, p: .6 }, { t: 9.0, name: 'zip', p: .7 }, { t: 9.5, name: 'zip', p: .8 },
    { t: 10.4, name: 'switch' }, { t: 10.5, name: 'magic' }, { t: 10.6, name: 'sparkle' },
    { t: 11.9, name: 'whoosh' }, { t: 12.6, name: 'boing', p: .8 }, { t: 13.2, name: 'heartbeat' }, { t: 13.9, name: 'heartbeat' },
    { t: 14.4, name: 'magic' }, { t: 14.5, name: 'ding' }, { t: 15.0, name: 'creak' }, { t: 15.6, name: 'crash' }, { t: 15.7, name: 'thud' }, { t: 16.2, name: 'trombone' },
    { t: 16.7, name: 'whoosh' }, { t: 17.5, name: 'scratch' }, { t: 18.1, name: 'scratch', p: 1.2 }, { t: 18.4, name: 'pop' },
    { t: 19.0, name: 'boing', p: 1.3 }, { t: 19.1, name: 'sparkle' }, { t: 20.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 122, seed: 19, sections: [{ t0: 0, t1: 6.3, gain: .85 }, { t0: 7.2, t1: 12.0, gain: .85 }, { t0: 12.0, t1: 15.0, gain: .85 }, { t0: 15.0, t1: 16.8, style: 'quirky', tempo: .8, gain: .6 }, { t0: 16.8, t1: 21.6, style: 'sneaky', gain: .8 }] };
  const SEG = [2.4, 7.2, 12.0, 16.8, 21.6];
  const GY = 1450;
  const ORN = ['#ff3d5a', '#ffe14d', '#3a86ff', '#ff5fa2', '#9b5de5', '#2bd47d'];

  function room(ctx) {
    bgRoom(ctx, { wall: '#2e9e5b', wall2: '#28904f', floor: '#c98a5b', floorY: 1250, window: 840, night: true });
    for (let i = 0; i < 8; i++) { const x = 70 + i * 135; ctx.beginPath(); ctx.moveTo(x, 860); ctx.quadraticCurveTo(x + 67, 905, x + 135, 860); inkLine(ctx, 7, '#e8d9b0'); ell(ctx, x + 67, 896, 12, 12); ctx.fillStyle = ORN[i % 6]; ctx.fill(); }
    rr(ctx, 60, 1110, 240, 140, 16); inkFill(ctx, '#ff3d5a', 8); rr(ctx, 150, 1110, 40, 140, 4); ctx.fillStyle = '#ffe14d'; ctx.fill(); // gift
  }
  // tree: base at (x, by), height ~ 800
  function tree(ctx, x, by, o = {}) {
    ctx.save(); ctx.translate(x, by); if (o.rot) ctx.rotate(o.rot); if (o.sc) ctx.scale(o.sc, o.sc);
    rr(ctx, -70, -110, 140, 110, 18); inkFill(ctx, '#c65d3b', 8); rr(ctx, -24, -170, 48, 70, 8); inkFill(ctx, '#8a5a3b', 7);
    const layers = [[-170, 280, 260], [-370, 230, 240], [-560, 170, 230]];
    for (const [y0, w, h] of layers) { ctx.beginPath(); ctx.moveTo(-w, y0); ctx.lineTo(0, y0 - h); ctx.lineTo(w, y0); ctx.closePath(); inkFill(ctx, '#2fb36a', 9); }
    if (o.lights) for (let i = 0; i < 14; i++) { const a = hash(i + 7), y = -200 - a * 560, w = 260 * (1 + y / 800) * .8, xx = (hash(i + 2) - .5) * 2 * w; ell(ctx, xx, y, 12, 12); ctx.fillStyle = ORN[(i + Math.floor(T * 4)) % 6]; ctx.fill(); }
    (o.orn || []).forEach(([ox, oy, col]) => { ctx.beginPath(); ctx.moveTo(ox, oy - 34); ctx.lineTo(ox, oy - 20); inkLine(ctx, 4); ell(ctx, ox, oy, 22, 22); inkFill(ctx, col, 6); ell(ctx, ox - 7, oy - 7, 6, 6); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); });
    if (o.star) emo(ctx, '⭐', 0, -790, 120);
    if (o.extra) o.extra(ctx);
    ctx.restore();
  }
  const FULL = [[-180, -200, ORN[0]], [120, -230, ORN[1]], [-60, -290, ORN[2]], [200, -190, ORN[3]], [-120, -420, ORN[4]], [100, -440, ORN[5]], [0, -500, ORN[0]], [-60, -620, ORN[1]], [60, -640, ORN[2]]];
  function pill(ctx, text, t, t0, t1, w = 520) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(540, 720); ctx.scale(p, p); ctx.rotate(-.04); rr(ctx, -w / 2, -58, w, 116, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 60, { stroke: 10 }); ctx.restore(); }

  function hoarder(ctx, t) {
    room(ctx);
    const n = Math.min(6, Math.max(0, Math.floor((t - 2.9) / .5) + 1)), fell = t >= 6.3;
    const droop = fell ? 0 : n * 10 + (t >= 5.8 ? 25 : 0);
    tree(ctx, 360, GY, { extra: (c) => {
      // the one overloaded branch on the right
      c.beginPath(); c.moveTo(150, -260); c.quadraticCurveTo(260, -250 + droop * .6, 330, -240 + droop); inkLine(c, 16, '#2fb36a');
      if (!fell) for (let i = 0; i < n; i++) { const ox = 250 + (i % 3) * 30, oy = -200 + droop * .8 + Math.floor(i / 3) * 40 - (i % 3) * 10; c.beginPath(); ell(c, ox, oy, 22, 22); inkFill(c, ORN[i], 6); }
    } });
    if (fell) for (let i = 0; i < 6; i++) { const k = prog(t, 6.3, 6.9), x = 610 + (i - 2.5) * 70 * k * 2, y = lerp(GY - 220, GY + 20, Math.min(1, k * 1.5)) - Math.abs(Math.sin(k * 8 + i)) * 60 * (1 - k); ell(ctx, x, y, 22, 22); inkFill(ctx, ORN[i], 6); }
    const hang = t >= 2.9 && t < 5.9 && ((t - 2.9) % .5) < .25;
    drawChar(ctx, KID1, { x: 880, y: GY + 20, s: .9, expr: fell ? 'shock' : (t >= 5.2 ? 'smug' : 'happy'), look: [-1, -.2], mouth: talk('kid1'),
      hl: hang ? [-210, -230] : [-80, -150], hr: [80, -150], held: hang ? null : (c) => { ell(c, 80, -150, 22, 22); inkFill(c, ORN[n % 6], 6); } });
    pill(ctx, 'ONE BRANCH ONLY 😌', t, 4.0, 5.6, 560);
    if (fell && t < 6.6) mark(ctx, '!', 880, 1020, 110, 6.3, '#ffe14d', .15);
    drawBubbles(ctx);
  }

  function lights(ctx, t) {
    room(ctx);
    tree(ctx, 760, GY, { orn: FULL.slice(0, 5) });
    const on = t >= 10.4, wrap = prog(t, 8.6, 10.2);
    drawChar(ctx, 'bo', { x: 330, y: GY + 20, s: .95, expr: on ? 'smug' : (wrap > .5 ? 'nervous' : 'focus'), look: on ? [0, 0] : [0, .5], mouth: talk('bo'),
      hl: [-60 + Math.sin(t * 14) * 30, -260], hr: [60 - Math.sin(t * 14) * 30, -260], sweat: wrap > .5 && !on ? 1 : 0 });
    // tangle: a ball in his hands that grows into loops around his whole body
    ctx.save();
    for (let i = 0; i < 5 + Math.floor(wrap * 6); i++) {
      const r = 60 + wrap * 110 + hash(i) * 40, cy = GY - 230 - wrap * 30 + (hash(i + 5) - .5) * wrap * 160;
      ctx.beginPath(); ctx.ellipse(330, cy, r * (1 + wrap * .6), r * .45, (hash(i + 9) - .5) * 1.2, 0, Math.PI * 2); inkLine(ctx, 5, '#2b2842');
      for (let j = 0; j < 4; j++) { const a = j * 1.6 + i; ell(ctx, 330 + Math.cos(a) * r * (1 + wrap * .6), cy + Math.sin(a) * r * .45, 10, 10); ctx.fillStyle = on ? ORN[(i + j + Math.floor(t * 6)) % 6] : '#6b6b7a'; ctx.fill(); }
    }
    ctx.restore();
    if (on) { ctx.save(); ctx.globalAlpha = .2 + .1 * Math.sin(t * 10); ell(ctx, 330, GY - 260, 300, 300); ctx.fillStyle = '#ffe14d'; ctx.fill(); ctx.restore(); }
    // plug + socket
    rr(ctx, 540, 1150, 60, 80, 10); inkFill(ctx, '#f4efe2', 6);
    if (t >= 10.0) { ctx.beginPath(); ctx.moveTo(400, GY - 120); ctx.quadraticCurveTo(520, GY, 570, 1200); inkLine(ctx, 6, '#2b2842'); }
    pill(ctx, 'IT WORKS! 💡', t, 10.7, 12.0, 440);
    drawBubbles(ctx);
  }

  function star(ctx, t) {
    room(ctx);
    const placed = t >= 14.4, tip = t >= 15.0, down = t >= 15.6;
    const rot = tip ? -Math.min(1.35, E.in(prog(t, 15.0, 15.6)) * 1.35) : 0;
    tree(ctx, 680, GY, { orn: FULL, lights: true, star: placed, rot });
    // Bo with Pip on his shoulders, reaching for the top
    const wob = !down ? Math.sin(t * 7) * .05 : 0, reach = t >= 12.8 && t < 14.4 ? prog(t, 12.8, 14.3) : (placed ? 1 : 0);
    if (!down) {
      ctx.save(); ctx.translate(400, GY + 20); ctx.rotate(wob); ctx.translate(-400, -(GY + 20));
      drawChar(ctx, 'bo', { x: 400, y: GY + 20, s: .85, expr: t >= 13.4 ? 'nervous' : 'focus', look: [0, -1], mouth: talk('bo'), sweat: t >= 13.4 ? 1 : 0, hl: [-90, -500], hr: [90, -500] });
      drawChar(ctx, 'pip', { x: 400, y: GY - 430, s: .8, expr: placed ? 'joy' : 'focus', look: [1, -.6], mouth: talk('pip'), noShadow: true,
        hl: [-90, -150], hr: [140 + reach * 100, -260 - reach * 140], held: !placed ? (c, a, b) => emo(c, '⭐', b[0] + 20, b[1] - 30, 100) : null });
      ctx.restore();
    } else {
      // buried under the fallen tree: legs and a star on Pip's head
      drawChar(ctx, 'bo', { x: 300, y: GY + 40, s: .85, expr: 'sad', look: [1, -.5], mouth: talk('bo'), tilt: -.3 });
      drawChar(ctx, 'pip', { x: 520, y: GY + 60, s: .8, expr: t >= 16.0 ? 'sad' : 'shock', look: [-1, -.4], mouth: talk('pip'), held: (c) => emo(c, '⭐', 0, -300, 90) });
      tree(ctx, 680, GY, { orn: FULL, lights: true, rot: -1.35 });
      for (let i = 0; i < 3; i++) emo(ctx, '⭐', 420 + Math.cos(t * 6 + i * 2.1) * 120, 1040 + Math.sin(t * 6 + i * 2.1) * 30, 44);
    }
    if (placed && t < 15.0) for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + t * 2; emo(ctx, '✨', 680 + Math.cos(a) * 140, 660 + Math.sin(a) * 80, 44); }
    if (t >= 15.6 && t < 15.9) burst(ctx, 400, GY - 100, 140 * pop(t, 15.6, .15), '#ffe14d', 10);
    drawBubbles(ctx);
  }

  function cat(ctx, t) {
    room(ctx);
    const shake = (t >= 17.5 && t < 17.9) || (t >= 18.1 && t < 18.5) ? Math.sin(t * 60) * .03 : 0, pop1 = t >= 19.0;
    const orn = FULL.filter((o, i) => !(i === 3 && t >= 18.4));
    tree(ctx, 540, GY, { orn, lights: true, rot: shake, sc: .8, extra: (c) => {
      if (pop1) { c.save(); c.translate(0, -770); const p = pop(t, 19.0, .3); c.scale(p, p); drawChar(c, 'mochi', { x: 0, y: 90, s: .7, expr: t >= 19.2 ? 'smug' : 'happy', look: [0, 0], noShadow: true }); c.restore(); }
      else if (t >= 17.2) { for (const s of [-1, 1]) { ell(c, s * 20 - 30, -330, 10, 8); c.fillStyle = '#ffe14d'; c.fill(); } }
    } });
    if (t >= 18.4) { const k = prog(t, 18.4, 18.8); ell(ctx, 700, lerp(GY - 150, GY + 10, Math.min(1, k * 1.4)) - Math.abs(Math.sin(k * 8)) * 40 * (1 - k), 22, 22); inkFill(ctx, ORN[3], 6); }
    emo(ctx, '⭐', 230, GY + 10, 90, .4); // the real star, left on the floor
    if (t >= 19.2) for (let i = 0; i < 3; i++) emo(ctx, '💖', 420 + i * 120, 600 + 200 - ((t - 19.2 + i * .4) * 110 % 160), 50);
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep19', title: 'Types of kids decorating the TREE 🎄', duration: 21.6, thumbT: 15.3, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#2e9e5b', '#28904f', t);
        for (let i = 0; i < 12; i++) emo(ctx, ['⭐', '❄️', '✨'][i % 3], hash(i) * W, 700 + hash(i + 3) * 500, 40 + 20 * Math.sin(t * 4 + i));
        drawChar(ctx, 'pip', { x: 540, y: 1640, s: 1.35, expr: 'joy', look: [0, -.3], mouth: talk('pip'), hl: [-160, -330], hr: [160, -330],
          held: (c) => emo(c, '⭐', 0, -480 + Math.sin(t * 6) * 10, 170) });
        caption(ctx, 'Types of kids decorating the *TREE* 🎄', 0.1, 520, 100);
        drawBubbles(ctx);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        const shake = (i === 2 && t > 15.6 && t < 16.0) || (i === 0 && t > 6.3 && t < 6.5) ? 16 : 0;
        cam(ctx, { z: 1.28, x: 540, y: 1140, shake }, () => [hoarder, lights, star, cat][i](ctx, t));
        const names = [['THE ORNAMENT HOARDER', '#ff3d5a'], ['THE LIGHTS UNTANGLER', '#3a86ff'], ['THE STAR PLACER', '#ff9f1c'], ['THE CAT', '#ff5fa2']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 230, names[i][1], t0 + .05, 60);
        if (t > 20.6) caption(ctx, 'Which one are *YOU?* 🤔', 20.6, 1450, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), INK);
      if (t > 15.6 && t < 15.7) flash(ctx, .5);
    } };
})();
