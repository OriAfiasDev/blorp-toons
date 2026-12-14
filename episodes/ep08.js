// EP08 — Having a BIG brother be like (F6 "when you..." chain, Pip + Bo, Mochi ending)
// Three quick gags: Bo holds the TV remote out of reach, Bo's WiFi works and Pip's spins, then the last cookie.
// The tug ends with Bo breaking it and giving Pip the bigger half (value beat: share), and Mochi steals both halves.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (x, y, w, h, tx, ty, text, o = {}) => Object.assign({ x, y, w, h, tx, ty, text }, o);
  const DUR = 17.5;
  const SEG = [0, 4.6, 9.0, DUR];
  const lines = [
    L('pip', 0.9, .6, 'angry'),
    L('bo', 3.2, .8, 'laugh', B(760, 820, 220, 160, 720, 1000, '😏')),
    L('bo', 6.6, .7, 'laugh'),
    L('pip', 7.6, .8, 'angry', B(380, 1000, 260, 180, 360, 1260, '😤📶', { shout: true })),
    L('pip', 9.7, .3, 'gasp'), L('bo', 9.75, .3, 'gasp'),
    L('pip', 10.6, .9, 'angry'), L('bo', 10.7, .9, 'angry'),
    L('bo', 12.1, .7, 'talk', B(780, 980, 240, 170, 760, 1250, '🍪➡️')),
    L('pip', 12.8, .7, 'happy', B(330, 1050, 220, 170, 330, 1330, '🥹')),
    L('mochi', 13.9, .6, 'evil'),
    L('pip', 14.6, .35, 'shock'), L('bo', 14.62, .35, 'shock'),
    L('pip', 15.4, 1.2, 'laugh'), L('bo', 15.45, 1.2, 'laugh'),
  ];
  const hops = [0.7, 1.3, 1.9, 2.5];
  const sfx = [
    { t: 0.05, name: 'zoom' }, ...hops.map((t, i) => ({ t: t + .02, name: 'boing', p: 1 + i * .1 })), { t: 3.1, name: 'tick' }, { t: 3.3, name: 'rimshot', g: .6 },
    { t: 4.5, name: 'whoosh' }, { t: 4.9, name: 'notif' }, { t: 5.3, name: 'clicks', dur: 1.2, g: .35 }, { t: 6.8, name: 'bloop_down' }, { t: 7.55, name: 'steam', g: .7 },
    { t: 8.9, name: 'whoosh' }, { t: 9.6, name: 'zoom' }, { t: 9.65, name: 'scratch' }, { t: 10.25, name: 'whoosh', p: 1.4 },
    { t: 10.6, name: 'creak', g: .7 }, { t: 11.2, name: 'creak', p: 1.2, g: .7 }, { t: 11.9, name: 'hit', p: 1.3 }, { t: 12.3, name: 'pop' }, { t: 12.85, name: 'sparkle', g: .6 },
    { t: 13.75, name: 'whoosh', p: .8 }, { t: 14.1, name: 'zip' }, { t: 14.3, name: 'gulp' }, { t: 14.6, name: 'boing' }, { t: 15.4, name: 'magic', g: .5 }, { t: 16.8, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 118, seed: 23, sections: [{ t0: 0, t1: 9.6, gain: .8 }, { t0: 9.65, t1: 11.9, cut: true, gain: .7, tempo: 1.3 }, { t0: 12.2, t1: 17.5, gain: .85 }] };
  const NAMES = [['THE TV REMOTE', '#ff3d5a'], ['THE WIFI', '#3a86ff'], ['THE LAST COOKIE', '#f5b82e']];

  function remote(c, x, y, s = 1, rot = 0) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    rr(c, -30, -90, 60, 180, 22); inkFill(c, '#2a2740', 8);
    ell(c, 0, -55, 14, 14); c.fillStyle = '#ff3d5a'; c.fill();
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { ell(c, -12 + j * 24, -10 + i * 30, 8, 8); c.fillStyle = '#c9c4e8'; c.fill(); }
    c.restore();
  }
  function cookie(c, x, y, s = 1, half = 0, rot = 0) { // half: 0 whole, -1 left half, 1 right half
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    c.beginPath(); if (half === 0) c.arc(0, 0, 60, 0, Math.PI * 2); else { c.arc(0, 0, 60, half < 0 ? Math.PI * .5 : -Math.PI * .5, half < 0 ? Math.PI * 1.5 : Math.PI * .5); c.closePath(); }
    inkFill(c, '#d9a066', 8);
    for (const [cx, cy] of [[-25, -20], [20, -30], [5, 10], [-30, 25], [30, 20]]) if (half === 0 || Math.sign(cx) === half) { ell(c, cx, cy, 9, 8); c.fillStyle = '#5b3418'; c.fill(); }
    c.restore();
  }
  const bars = (cc) => { cc.fillStyle = '#ff5fa2'; cc.fillRect(-40, -70, 80, 140); emo(cc, '🎬', 0, 0, 50); };
  const spinScreen = (cc) => { cc.fillStyle = '#2b2842'; cc.fillRect(-40, -70, 80, 140); spinner(cc, 0, 0, 22, T); };

  function remoteGag(ctx, t) {
    bgRoom(ctx, { window: 540, poster: 900, floorY: 1500 });
    let hop = 0; for (const h of hops) if (t >= h && t < h + .5) hop = Math.sin(prog(t, h, h + .5) * Math.PI);
    const tease = t >= 3.0;
    drawChar(ctx, 'bo', { x: 770, y: 1760, s: 1.3, expr: tease ? 'smug' : 'smug', look: [-1, .6], mouth: talk('bo'),
      hr: [60 + Math.sin(t * 3) * 20, -640], hl: [-150, -200],
      held: (c, hl, hr) => remote(c, hr[0], hr[1] - 70, 1.0, .2) });
    drawChar(ctx, 'pip', { x: 320, y: 1760 - hop * 260, s: 1.2, expr: t >= 3.0 ? 'angry' : 'focus', vein: t >= 3.0 ? 1 : 0, look: [.6, -1],
      squash: hop > 0 ? -.08 : 0, hl: [-40, -430], hr: [110, -470], noFeet: false });
    if (hop > .2) dust(ctx, 320, 1760, t, hops.find(h => t >= h && t < h + .5), 4);
    drawBubbles(ctx);
  }
  function wifiGag(ctx, t) {
    bgRoom(ctx, { wall: '#5fd1b0', wall2: '#4fc19f', poster: 540, floorY: 1500 });
    const mad = t >= 7.4;
    drawChar(ctx, 'bo', { x: 780, y: 1760, s: 1.2, expr: t >= 6.5 ? 'laugh' : 'happy', look: [0, .6], mouth: talk('bo'),
      hl: [-110, -320], hr: [150, -160], held: (c, hl, hr) => phone(c, hl[0] - 10, hl[1] - 60, 1.0, -.1, '#ff5fa2', .6, bars) });
    drawChar(ctx, 'pip', { x: 330, y: 1760, s: 1.25, expr: mad ? 'angry' : 'meh', vein: mad ? 1 : 0, look: mad ? [1, 0] : [.2, .7], sweat: 0,
      hr: [120, -260], hl: [-170, -90], held: (c, hl, hr) => phone(c, hr[0] + 5, hr[1] - 70, .95, .1, '#2b2842', 0, spinScreen) });
    // big status icons over each head
    const p1 = pop(t, 4.9, .3), p2 = pop(t, 5.3, .3);
    if (p1 > .01) { ctx.save(); ctx.translate(780, 700); ctx.scale(p1, p1); rr(ctx, -110, -90, 220, 180, 30); inkFill(ctx, '#2b2842', 9); wifi(ctx, 0, 40, 1.3, 3, '#4cd964'); ctx.restore(); }
    if (p2 > .01) { ctx.save(); ctx.translate(330, 700 + (t >= 6.8 ? 8 * Math.sin(t * 30) : 0)); ctx.scale(p2, p2); rr(ctx, -110, -90, 220, 180, 30); inkFill(ctx, '#2b2842', 9); if (t < 6.8) spinner(ctx, 0, 0, 50, t); else wifi(ctx, 0, 40, 1.3, 0, '#ff3d5a'); ctx.restore(); }
    if (mad && t < 8.6) { for (let i = 0; i < 3; i++) emo(ctx, '💨', 200 + i * 40, 1250 - ((t * 200 + i * 70) % 200), 60); }
    drawBubbles(ctx);
  }
  function cookieGag(ctx, t) {
    bgKitchen(ctx, { counterY: 1400, floorY: 1880, window: 540 });
    const PL = [540, 1395];
    rr(ctx, PL[0] - 120, PL[1] - 22, 240, 30, 14); inkFill(ctx, '#f4efe2', 7); // plate
    const seen = t >= 9.6, grab = t >= 10.25, tug = t >= 10.4 && t < 11.9, snapped = t >= 11.9, handed = t >= 12.3;
    const stolen = t >= 14.1, laugh = t >= 15.3;
    const tugX = tug ? Math.sin(t * 22) * 25 : 0;
    // cookie(s)
    let cw = [PL[0] + tugX, PL[1] - 70];
    const pipHand = handed ? [430, 1330] : (grab ? [cw[0] - 40, cw[1]] : [210, 1640]);
    const boHand = handed ? [650, 1300] : (grab ? [cw[0] + 40, cw[1]] : [890, 1560]);
    const showHalves = snapped && !stolen;
    // Mochi leap: arc from left edge to the counter, snatching the halves
    let mochi = null;
    if (t >= 13.75) {
      const k = prog(t, 13.75, 14.3);
      mochi = t < 14.3 ? [lerp(-120, 540, k), 1395 - Math.sin(k * Math.PI) * 420] : [540, 1395];
    }
    drawChar(ctx, 'pip', { x: 310, y: 1890, s: 1.3, expr: laugh ? 'laugh' : (stolen ? 'shock' : (handed ? 'joy' : (tug ? 'angry' : (seen ? 'shock' : 'happy')))),
      blush: handed && !stolen ? .9 : 0, vein: tug ? 1 : 0, look: stolen ? [.8, -.4] : (laugh ? [.6, -.2] : [1, -.6]), squash: (t >= 9.6 && t < 9.85) || (t >= 14.6 && t < 14.85) ? -.1 : 0,
      hr: [(pipHand[0] - 310) / 1.3, (pipHand[1] - 1890) / 1.3], hl: laugh ? [-180, -330] : [-170, -100],
      held: showHalves ? (c, hl, hr) => cookie(c, hr[0] + 10, hr[1] - 40, 1.0, -1, -.2) : null });
    drawChar(ctx, 'bo', { x: 780, y: 1890, s: 1.12, expr: laugh ? 'laugh' : (stolen ? 'shock' : (handed ? 'happy' : (tug ? 'angry' : (seen ? 'shock' : 'meh')))),
      vein: tug ? 1 : 0, look: stolen ? [-.8, -.4] : [-1, -.4], mouth: talk('bo'),
      hl: [(boHand[0] - 780) / 1.12, (boHand[1] - 1890) / 1.12], hr: laugh ? [200, -420] : [140, -160],
      held: showHalves ? (c, hl, hr) => cookie(c, hl[0] - 10, hl[1] - 40, .75, 1, .2) : null });
    if (!snapped) cookie(ctx, cw[0], cw[1], 1.0);
    if (snapped && t < 12.3) burst(ctx, cw[0], cw[1] - 60, 70 * pop(t, 11.9, .2), '#ffe14d', 10);
    if (tug) { mark(ctx, '!', 300, 1140, 110, 10.4, '#ff3d5a', -.2); mark(ctx, '!', 800, 1100, 110, 10.45, '#ff3d5a', .2); }
    if (seen && t < 10.25) emo(ctx, '😮', 540, 1150, 120 * pop(t, 9.65, .25));
    if (mochi) {
      drawChar(ctx, 'mochi', { x: mochi[0], y: mochi[1], s: .8, expr: t >= 14.3 ? 'happy' : 'evil', look: [0, -.6], squash: t >= 14.3 && t < 14.45 ? .15 : 0 });
      if (t < 14.3) speedLines(ctx, mochi[1] - 200, mochi[1] + 40, 1, t, 'rgba(255,255,255,.7)');
      if (t >= 14.3) { dust(ctx, 540, 1390, t, 14.3, 6); emo(ctx, '😇', 540, 1010 + bob(t, 1, 8), 100 * pop(t, 14.9, .3)); }
    }
    drawBubbles(ctx);
  }

  function shot(t) {
    if (t < 4.6) return { z: t < .5 ? keys(t, [[0, 1.25], [.5, 1.05, E.out]]) : 1.05, x: 560, y: 1250 };
    if (t < 9.0) return { z: 1.05, x: 540, y: 1250, shake: t > 7.5 && t < 7.8 ? 10 : 0 };
    if (t < 10.4) return { z: keys(t, [[9.0, 1.0], [9.6, 1.0], [9.75, 1.15, E.out]]), x: 540, y: 1350 };
    if (t < 11.9) return { z: 1.2, x: 540, y: 1380, shake: 6 };
    if (t < 13.7) return { z: keys(t, [[11.9, 1.15], [12.4, 1.05, E.out]]), x: 540, y: 1350 };
    return { z: 1.0, x: 540, y: 1300, shake: t > 14.3 && t < 14.5 ? 12 : 0 };
  }

  window.EPISODE = { id: 'ep08', title: 'Having a BIG brother be like 😤🍪', duration: DUR, thumbT: 13.0, lines, sfx, music,
    draw(ctx, t) {
      let i = 0; while (t >= SEG[i + 1]) i++;
      cam(ctx, shot(t), () => [remoteGag, wifiGag, cookieGag][i](ctx, t));
      caption(ctx, 'Having a *BIG* brother be like 😤', 0.0, 470, 104, 2.6);
      if (t >= 2.6 || i > 0) label(ctx, NAMES[i][0], 540, 175, NAMES[i][1], i === 0 ? 2.65 : SEG[i] + .05, 66);
      if (t >= 15.4) caption(ctx, 'Sharing is *caring*... 🍪😇', 15.4, 1760, 84);
      for (const tc of SEG.slice(1, 3)) whipe(ctx, prog(t, tc - .18, tc + .18));
    } };
})();
