// LF14 — Pip's Bubble Gum Bubble Gets Too Big! 🫧 (original 16:9 long-form episode, L1, problem-style title, ~3:00)
// Cold open: Pip blows a bubble gum bubble that won't stop growing. It lifts him off the floor and out of the open window.
// He floats over the town (a bird lands on the bubble), past the houses (Bo jumps and misses) and toward a tall tree.
// Bo climbs the tree with Mochi on his head and catches Pip's hand... then Mochi pokes the bubble. POP! All three drop
// into a soft snowbank, sticky and laughing. At home Pip shares his gum, and they blow small bubbles together.
// Value beat (BIBLE rule 7): listen when someone warns you, and share.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 220) => ({ text, x, y, w, h: 160, tx, ty });
  const GY = 900, FY = 760, DUR = 180;
  const S = { room: 0, float: 22, street: 44, park: 68, tree: 92, pop: 114, land: 128, share: 146, end: 174 };
  const GUM = '#ff8fc8';

  const lines = [
    L('pip', 0.4, .6, 'happy'), L('bo', 3.0, .7, 'shush', B('🙅', 1380, 330, 1300, 480, 170)), L('pip', 6.6, .5, 'shock'), L('pip', 9.0, .8, 'scream'), L('bo', 11.2, .6, 'shock'), L('mochi', 12.4, .5, 'meow'), L('bo', 16.0, .7, 'scream'),
    L('pip', 24.0, .6, 'nervous'), L('pip', 29.0, .6, 'shock'), L('pip', 31.6, .6, 'whisper'), L('pip', 37.0, .7, 'happy'),
    L('bo', 48.0, .6, 'focus'), L('bo', 53.4, .5, 'angry'), L('pip', 56.0, .6, 'sad'), L('mochi', 60.0, .5, 'meow'),
    L('pip', 72.0, .6, 'happy'), L('pip', 79.6, .6, 'shock'), L('pip', 82.0, .8, 'scream'),
    L('bo', 96.0, .6, 'focus'), L('mochi', 100.0, .5, 'purr'), L('bo', 104.6, .7, 'joy'), L('pip', 105.4, .7, 'joy'),
    L('mochi', 114.6, .5, 'evil'), L('pip', 116.4, .4, 'shock'), L('pip', 117.0, .8, 'scream'), L('bo', 117.2, .8, 'scream'),
    L('bo', 132.0, .6, 'laugh'), L('pip', 134.0, .8, 'laugh'), L('mochi', 138.0, .5, 'angry'),
    L('pip', 150.0, .7, 'happy', B('🫧🤝', 700, 330, 760, 480)), L('bo', 152.0, .6, 'joy'), L('pip', 160.0, .6, 'laugh'), L('bo', 164.0, .6, 'shock'), L('mochi', 166.4, .6, 'purr'), L('pip', 168.0, .9, 'laugh'),
    L('pip', 175.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 175.6, .6, 'happy'), L('mochi', 176.2, .6, 'meow'),
  ];
  const sfx = [
    { t: 0.2, name: 'pop', p: 1.5 }, ...[0.8, 1.4, 2.0].map(t => ({ t, name: 'clicks', p: .7 })), { t: 4.0, name: 'bloop_up', p: .7 }, { t: 5.4, name: 'bloop_up', p: .6 }, { t: 6.8, name: 'bloop_up', p: .5 }, { t: 8.0, name: 'magic', p: .6 }, { t: 11.6, name: 'whoosh', p: .7 }, { t: 12.4, name: 'boing', p: 1.4 },
    { t: 13.8, name: 'whoosh' }, { t: 21.8, name: 'whoosh' }, { t: 28.4, name: 'tiptoe', p: 1.5 }, { t: 29.0, name: 'heartbeat' }, ...[30.4, 31.4, 32.4].map(t => ({ t, name: 'boing', p: 1.6 })), { t: 36.0, name: 'whoosh', p: 1.4 },
    { t: 43.8, name: 'whoosh' }, ...[50.0, 53.0].map(t => ({ t, name: 'boing', p: .8 })), { t: 53.4, name: 'thud' }, { t: 54.0, name: 'trombone', p: 1.2 },
    { t: 67.8, name: 'whoosh' }, { t: 79.0, name: 'heartbeat' }, { t: 81.0, name: 'heartbeat', p: 1.2 }, { t: 85.0, name: 'creak' },
    { t: 91.8, name: 'whoosh' }, ...Array.from({ length: 6 }, (_, i) => ({ t: 95 + i * .9, name: 'creak', p: 1 + i * .05 })), { t: 101.0, name: 'tiptoe' }, { t: 104.4, name: 'ding' }, { t: 104.8, name: 'sparkle' },
    { t: 113.8, name: 'whoosh' }, { t: 114.4, name: 'tiptoe', p: 1.4 }, { t: 116.0, name: 'crash', p: 1.5 }, { t: 116.1, name: 'pop', p: .6 }, { t: 116.6, name: 'zoom', p: .6 }, { t: 118.4, name: 'thud', p: .7 }, { t: 118.6, name: 'bloop_down' },
    { t: 127.8, name: 'whoosh' }, { t: 130.0, name: 'pop' }, { t: 131.0, name: 'pop', p: 1.2 }, { t: 132.0, name: 'rimshot' },
    { t: 145.8, name: 'whoosh' }, { t: 150.0, name: 'ding' }, ...[156.0, 158.0, 160.0, 162.0].map(t => ({ t, name: 'pop', p: 1.4 })), { t: 165.6, name: 'bloop_up', p: .8 }, { t: 166.4, name: 'magic' }, { t: 168.0, name: 'rimshot' },
    { t: 173.8, name: 'whoosh' }, { t: 174.4, name: 'sparkle' }, { t: 178.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 116, seed: 1414, sections: [
    { t0: 0, t1: 8, gain: .85 }, { t0: 8, t1: S.street, style: 'quirky', gain: .8 }, { t0: S.street, t1: S.park, gain: .9 }, { t0: S.park, t1: S.pop, style: 'sneaky', gain: .55 },
    { t0: S.pop, t1: S.share, tempo: 1.3, gain: .95 }, { t0: S.share, t1: DUR, gain: .9 }] };

  // ---------- helpers ----------
  function gumBubble(ctx, x, y, r, wob = 0) {
    ell(ctx, x, y, r * (1 + wob * .03), r * (1 - wob * .03)); inkFill(ctx, GUM, Math.max(5, r * .04));
    ell(ctx, x - r * .35, y - r * .4, r * .18, r * .26); ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.fill();
    ell(ctx, x + r * .3, y + r * .45, r * .08, r * .06); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill();
  }
  // Pip with his bubble: the bubble sits behind and above his head, joined to his mouth by a strip of gum
  function pipGum(ctx, t, x, y, s, r, o = {}) {
    const mouthX = x + 30 * s, mouthY = y - 150 * s, bx = x + (o.bx || 0), by = Math.min(mouthY - r * .2, y - 420 * s - r + 120 * s);
    if (r > 40) { ctx.beginPath(); ctx.moveTo(mouthX, mouthY); ctx.quadraticCurveTo(mouthX + 60 * s, mouthY - 60 * s, bx + 10, by + r * .9); inkLine(ctx, 18 * s + 6, GUM); }
    gumBubble(ctx, bx, by, r, Math.sin(t * 6));
    drawChar(ctx, 'pip', { x, y, s, expr: o.expr || 'happy', look: o.look || [0, -.5], mouth: o.mouth !== undefined ? o.mouth : .3, noShadow: !!o.float, hl: o.hl || [-130, -330], hr: o.hr || [130, -330], tilt: o.tilt || 0, sweat: o.sweat || 0 });
    if (r <= 40) gumBubble(ctx, mouthX, mouthY, r, 0);
  }
  function room(ctx, t) {
    bgRoom(ctx, { wall: '#7bd3c4', wall2: '#6cc6b6', floor: '#c98a5b', floorY: FY, poster: 300 });
    // the window, open on the right
    rr(ctx, 1380, 160, 440, 420, 18); inkFill(ctx, '#bfe6ff', 12); snowfall(ctx, t, 1380, 160, 440, 420, 14, 4);
    rr(ctx, 1380, 160, 70, 420, 6); inkFill(ctx, '#f4efe2', 8); rr(ctx, 1350, 570, 500, 30, 8); inkFill(ctx, '#f4efe2', 8);
  }
  function sky(ctx, t, off, o = {}) {
    ctx.fillStyle = '#a9dcff'; ctx.fillRect(-W, -H, 3 * W, 3 * H);
    for (let i = 0; i < 6; i++) { const x = ((i * 420 - off * .5) % 2520 + 2520) % 2520 - 300, y = 160 + (i % 3) * 170; ell(ctx, x, y, 140, 48); ctx.fillStyle = '#fff'; ctx.fill(); ell(ctx, x + 70, y - 24, 90, 44); ctx.fill(); }
    if (o.town) for (let i = 0; i < 8; i++) { const x = ((i * 300 - off) % 2400 + 2400) % 2400 - 300, h = 180 + (i % 3) * 60; rr(ctx, x, H - h, 220, h, 0); inkFill(ctx, ['#ffd1a1', '#bfe0ff', '#ffe9a8'][i % 3], 7); ctx.beginPath(); ctx.moveTo(x - 20, H - h); ctx.lineTo(x + 110, H - h - 90); ctx.lineTo(x + 240, H - h); ctx.closePath(); inkFill(ctx, '#e85d75', 7); rr(ctx, x + 40, H - h + 40, 50, 50, 6); inkFill(ctx, '#fff6c9', 5); rr(ctx, x + 130, H - h + 40, 50, 50, 6); inkFill(ctx, '#fff6c9', 5); }
    snowfall(ctx, t, -300, -300, W + 600, H + 300, 20, 5);
  }
  function street(ctx, t, off) {
    ctx.fillStyle = '#a9dcff'; ctx.fillRect(-W, -H, 3 * W, FY + H);
    for (let i = 0; i < 12; i++) { const x = ((i * 360 - off) % 4320 + 4320) % 4320 - 1000; rr(ctx, x, 380, 260, FY - 380, 0); inkFill(ctx, ['#ffd1a1', '#bfe0ff', '#ffe9a8'][i % 3], 8); ctx.beginPath(); ctx.moveTo(x - 20, 380); ctx.lineTo(x + 130, 260); ctx.lineTo(x + 280, 380); ctx.closePath(); inkFill(ctx, '#e85d75', 8); rr(ctx, x + 100, FY - 160, 70, 160, 6); inkFill(ctx, '#8a5a3b', 6); }
    ctx.fillStyle = '#f4f8ff'; ctx.fillRect(-W, FY, 3 * W, 2 * H); ctx.beginPath(); ctx.moveTo(-W, FY); ctx.lineTo(2 * W, FY); inkLine(ctx, 6, 'rgba(27,21,48,.2)');
    snowfall(ctx, t, -300, -300, W + 600, H + 300, 25, 5);
  }
  function park(ctx, t, o = {}) {
    ctx.fillStyle = '#a9dcff'; ctx.fillRect(-W, -H, 3 * W, FY + H);
    ctx.fillStyle = '#f4f8ff'; ctx.fillRect(-W, FY, 3 * W, 2 * H); ctx.beginPath(); ctx.moveTo(-W, FY); ctx.lineTo(2 * W, FY); inkLine(ctx, 6, 'rgba(27,21,48,.2)');
    if (o.pond !== undefined) { ell(ctx, o.pond, GY + 40, 520, 70); inkFill(ctx, '#bfe9ff', 8); emo(ctx, '🦆', o.pond - 120, GY + 10, 80); emo(ctx, '🦆', o.pond + 160, GY + 20, 70); }
    if (o.tree !== undefined) bigTree(ctx, o.tree);
    if (o.pile !== undefined) { ctx.beginPath(); ctx.moveTo(o.pile - 360, GY + 10); ctx.quadraticCurveTo(o.pile, GY - 320, o.pile + 360, GY + 10); ctx.closePath(); inkFill(ctx, '#ffffff', 9); }
    snowfall(ctx, t, -300, -300, W + 600, H + 300, 25, 5);
  }
  function bigTree(ctx, x) { rr(ctx, x - 50, 260, 100, FY - 250, 14); inkFill(ctx, '#8a5a3b', 8); for (const [dx, dy, a] of [[-1, 420, -.5], [1, 520, .5], [-1, 640, -.4], [1, 330, .4]]) { ctx.beginPath(); ctx.moveTo(x, dy); ctx.lineTo(x + dx * 260, dy - 120); inkLine(ctx, 22, '#8a5a3b'); } ell(ctx, x, 230, 260, 170); inkFill(ctx, '#2bd47d', 9); for (let i = 0; i < 5; i++) { ell(ctx, x - 180 + i * 90, 170 + (i % 2) * 40, 40, 22); ctx.fillStyle = '#fff'; ctx.fill(); } }
  function pill(ctx, text, t, t0, t1, w) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3) / ZC; ctx.save(); ctx.translate(W / 2, H * .92 + (80 - H * .92) / ZC); ctx.scale(p, p); ctx.rotate(-.03); rr(ctx, -w / 2, -54, w, 108, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 56, { stroke: 10 }); ctx.restore(); }
  const R = t => t < 3.4 ? lerp(10, 40, prog(t, 0.6, 3.4)) : lerp(40, 230, E.inOut(prog(t, 3.4, 8.4)));
  let ZC = 1;
  function zoomOut(ctx, z, fn) { ZC = z; ctx.save(); ctx.translate(W / 2, H * .92); ctx.scale(z, z); ctx.translate(-W / 2, -H * .92); fn(); ctx.restore(); ZC = 1; }

  // ---------- scenes ----------
  function roomScene(ctx, t) {
    if (t < 13.8) {
      room(ctx, t);
      const lift = t < 8.4 ? 0 : E.inOut(prog(t, 8.4, 12.6)), px = lerp(820, 1700, lift), py = lerp(GY, 800, lift);
      pipGum(ctx, t, px, py, .9, R(t), { expr: t >= 8.8 ? 'shock' : t >= 6.4 ? 'nervous' : 'happy', float: lift > 0, look: t >= 8.8 ? [0, .4] : [0, -.5], hl: lift > 0 ? [-200, -240] : [-130, -330], hr: lift > 0 ? [200, -240] : [130, -330], sweat: t >= 6.4 ? 1 : 0 });
      drawChar(ctx, 'bo', { x: 360, y: GY, s: .9, expr: t >= 11.0 ? 'shock' : t >= 2.8 ? 'nervous' : 'happy', look: [1, -.3], mouth: talk('bo'), hl: t >= 11 ? [-200, -330] : [-150, -150], hr: t >= 2.8 && t < 8 ? [260, -250] : t >= 11 ? [200, -330] : [150, -150] });
      drawChar(ctx, 'mochi', { x: 560, y: GY - (t >= 12.2 && t < 12.8 ? 120 : 0), s: .55, expr: t >= 12 ? 'shock' : 'happy', look: [1, -.4] });
      if (t >= 1.0 && t < 3.6) label(ctx, "Pip's Bubble Gum Bubble 🫧", 960, 160, '#ff5fa2', 1.0, 54);
      pill(ctx, 'TOO BIG! 😱', t, 8.8, 12.8, 360);
    } else {
      // outside the house: Pip floats up past the window, Bo leans out
      sky(ctx, t, 0);
      rr(ctx, 300, 300, 900, H, 0); inkFill(ctx, '#ffd1a1', 10); rr(ctx, 560, 460, 380, 300, 14); inkFill(ctx, '#5b6b84', 9);
      ctx.beginPath(); ctx.moveTo(260, 300); ctx.lineTo(750, 60); ctx.lineTo(1240, 300); ctx.closePath(); inkFill(ctx, '#e85d75', 10);
      const k = prog(t, 13.8, 21.6);
      pipGum(ctx, t, lerp(1120, 1500, k), lerp(1150, 760, k), .75, 230, { expr: 'scream', float: true, look: [0, .5], hl: [-200, -220], hr: [200, -220], tilt: Math.sin(t * 2) * .08 });
      drawChar(ctx, 'bo', { x: 750, y: 900, s: .75, expr: 'shock', look: [1, -.4], mouth: talk('bo'), noShadow: true, hl: [-200, -330], hr: [240, -280] });
      rr(ctx, 540, 740, 420, 30, 8); inkFill(ctx, '#f4efe2', 8);
      if (t >= 17) drawChar(ctx, 'mochi', { x: 890, y: 740, s: .4, expr: 'shock', look: [1, -.4], noShadow: true });
      pill(ctx, 'COME BACK! 🫧', t, 15.6, 20.6, 420);
    }
    drawBubbles(ctx);
  }

  function floatScene(ctx, t) {
    // up in the clouds: a bird lands on the bubble and bounces
    const off = (t - S.float) * 200;
    sky(ctx, t, off);
    const x = 900 + Math.sin(t * .8) * 60, y = 770 + Math.sin(t * 1.3) * 20;
    pipGum(ctx, t, x, y, .7, 220, { expr: t >= 29 && t < 36 ? 'nervous' : t >= 36 ? 'happy' : 'nervous', float: true, look: t >= 28 && t < 36 ? [0, -1] : [1, -.2], hl: [-200, -230], hr: [200, -230], sweat: t >= 29 && t < 36 ? 1 : 0, tilt: Math.sin(t) * .06 });
    const top = y - 300 * .7 - 440;
    let bx, byy;
    if (t < 28.4) { bx = lerp(2100, x, prog(t, 25, 28.4)); byy = lerp(200, top, prog(t, 25, 28.4)); }
    else if (t < 36) { bx = x + Math.sin(t * 2) * 30; byy = top - Math.abs(Math.sin((t - 28.4) * Math.PI)) * 50; }
    else { bx = lerp(x, -200, prog(t, 36, 39)); byy = lerp(top, 100, prog(t, 36, 39)); }
    if (t >= 25 && t < 39) emo(ctx, '🐦', bx, byy - 30, 90);
    pill(ctx, "DON'T POP IT! 🐦", t, 29.4, 34.6, 480);
    drawBubbles(ctx);
  }

  function streetScene(ctx, t) {
    // over the street: Bo runs and jumps to catch Pip's foot, but he's too high
    const off = (t - S.street) * 300;
    street(ctx, t, off);
    const x = 1100, y = -150 + Math.sin(t * 1.2) * 20;
    pipGum(ctx, t, x, y, .7, 200, { expr: t >= 55 ? 'sad' : 'nervous', float: true, look: [0, .8], hl: [-200, -200], hr: [200, -200] });
    const jump = (t >= 49.6 && t < 51) ? Math.sin(prog(t, 49.6, 51) * Math.PI) * 300 : (t >= 52.6 && t < 54) ? Math.sin(prog(t, 52.6, 54) * Math.PI) * 340 : 0;
    const bx = t < 48 ? lerp(-200, 980, prog(t, 45, 48)) : 980;
    drawChar(ctx, 'bo', { x: bx, y: GY - jump, s: .9, expr: t >= 53.4 && t < 56 ? 'angry' : 'focus', look: [.4, -1], mouth: talk('bo'), step: t < 48 ? t * 6 : 0, noShadow: jump > 0, hl: jump > 0 ? [-60, -420] : [-150, -150], hr: jump > 0 ? [60, -440] : [150, -150] });
    drawChar(ctx, 'mochi', { x: t < 48 ? bx - 220 : 760, y: GY, s: .55, expr: 'focus', look: [1, -1], step: t < 48 ? t * 6 : 0 });
    pill(ctx, 'TOO HIGH! 🙌', t, 54.0, 59.0, 380);
    drawBubbles(ctx);
  }

  function parkScene(ctx, t) {
    // over the park and the pond, drifting toward a tall tree with pointy branches
    const tx = lerp(2400, 1480, prog(t, 70, 88));
    park(ctx, t, { pond: lerp(900, 300, prog(t, 68, 92)), tree: tx });
    const x = 760 + Math.sin(t * .9) * 40, y = 720 + Math.sin(t * 1.3) * 15;
    pipGum(ctx, t, x, y, .7, 220, { expr: t >= 79.4 ? 'shock' : 'happy', float: true, look: t >= 79 ? [1, -.3] : [0, .6], hl: [-200, -220], hr: [200, -220], sweat: t >= 80 ? 1 : 0 });
    if (t >= 80 && t < 86) mark(ctx, '!', tx - 180, 380, 100, 80, '#ffe14d', .2);
    pill(ctx, 'THE TREE! 😬', t, 80.4, 86.0, 380);
    drawBubbles(ctx);
  }

  function treeScene(ctx, t) {
    // Bo climbs the tree with Mochi on his head and catches Pip's hand
    park(ctx, t, { tree: 1180 });
    const climb = prog(t, 94, 102), bx = 1180 - 120, by = lerp(GY + 200, 740, climb);
    const x = 760 + Math.sin(t * .9) * (t < 104 ? 30 : 0), y = 720;
    pipGum(ctx, t, x, y, .7, 220, { expr: t >= 104.4 ? 'joy' : 'nervous', float: true, look: [1, 0], hl: [-200, -220], hr: t >= 103 ? [300, -120] : [200, -220] });
    drawChar(ctx, 'bo', { x: bx, y: by, s: .8, expr: t >= 104.4 ? 'joy' : 'focus', look: [-1, -.2], mouth: talk('bo'), noShadow: true, sweat: climb < 1 ? 1 : 0, hl: t >= 103 ? [-170, -150] : [-150, -350 + Math.sin(t * 8) * 40], hr: [150, -350 - Math.sin(t * 8) * 40] });
    drawChar(ctx, 'mochi', { x: bx + 10, y: by - 370, s: .42, expr: t >= 100 ? 'joy' : 'happy', look: [-1, 0], noShadow: true });
    if (t >= 104.6) for (let i = 0; i < 3; i++) { const q = ((t * .8 + i / 3) % 1); emo(ctx, '💛', 920 + (i - 1) * 60, 300 - q * 140, 44, 0, 1 - q); }
    pill(ctx, 'GOT YOU! 🤝', t, 105.0, 110.4, 380);
    drawBubbles(ctx);
  }

  function popScene(ctx, t) {
    // Mochi pokes the bubble: POP! All three drop into the snowbank below
    const popped = t >= 116, fall = prog(t, 116.4, 118.4);
    park(ctx, t, { tree: 1180, pile: 900 });
    if (!popped) {
      pipGum(ctx, t, 760, 720, .7, 220, { expr: t >= 115.6 ? 'shock' : 'joy', float: true, look: [1, 0], hl: [-200, -220], hr: [300, -120] });
      drawChar(ctx, 'bo', { x: 1060, y: 740, s: .8, expr: t >= 115.6 ? 'shock' : 'joy', look: [-1, -.2], mouth: talk('bo'), noShadow: true, hl: [-170, -150], hr: [150, -330] });
      drawChar(ctx, 'mochi', { x: 1070, y: 370, s: .42, expr: 'evil', look: [-1, 0], noShadow: true, hl: t >= 114.4 ? [-200, -80] : [-120, -60] });
    } else if (fall < 1) {
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, q = prog(t, 116, 116.6); ell(ctx, 780 + Math.cos(a) * 300 * q, 290 + Math.sin(a) * 200 * q, 40 * (1 - q) + 8, 24 * (1 - q) + 6); ctx.fillStyle = GUM; ctx.fill(); }
      const y0 = [720, 740, 370], xs = [760, 1060, 1070];
      ['pip', 'bo', 'mochi'].forEach((w, i) => drawChar(ctx, w, { x: lerp(xs[i], 820 + i * 90, fall), y: lerp(y0[i], GY - 140, E.in(fall)), s: [.7, .8, .42][i], expr: 'shock', look: [0, -1], noShadow: true, hl: [-200, -300], hr: [200, -300] }));
    } else {
      // only their heads stick out of the snow, with gum on top
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, GY - 120); ctx.clip();
      drawChar(ctx, 'pip', { x: 760, y: GY - 10, s: .7, expr: 'shock', look: [0, 0], noShadow: true }); drawChar(ctx, 'bo', { x: 1000, y: GY + 40, s: .7, expr: 'shock', look: [0, 0], noShadow: true }); drawChar(ctx, 'mochi', { x: 1180, y: GY - 60, s: .45, expr: 'shock', look: [0, 0], noShadow: true });
      ctx.restore();
      ctx.beginPath(); ctx.moveTo(400, GY - 100); ctx.quadraticCurveTo(900, GY - 170, 1400, GY - 100); ctx.lineTo(1400, GY + 10); ctx.lineTo(400, GY + 10); ctx.closePath(); inkFill(ctx, '#ffffff', 9);
      for (const [gx, gy, gr] of [[760, GY - 290, 60], [1000, GY - 340, 54], [1180, GY - 190, 34]]) { ell(ctx, gx, gy, gr, gr * .6); ctx.fillStyle = GUM; ctx.fill(); }
    }
    if (popped && t < 116.5) { txt(ctx, 'POP!', 780, 290, 160 * pop(t, 116, .2), { stroke: 16, col: GUM }); }
    pill(ctx, 'POP! 💥', t, 116.4, 120.6, 280);
    drawBubbles(ctx);
  }

  function landScene(ctx, t) {
    // they climb out, sticky and laughing; gum on Bo's spikes and Mochi's tail
    park(ctx, t, { pile: 1300 });
    const out = prog(t, 129.4, 130.4);
    drawChar(ctx, 'pip', { x: lerp(1200, 700, out), y: GY - Math.sin(out * Math.PI) * 150, s: .85, expr: t >= 133.6 ? 'laugh' : 'happy', look: [1, -.2], mouth: talk('pip'), hl: t >= 133.6 ? [-200, -330] : [-150, -150], hr: t >= 133.6 ? [200, -330] : [150, -150] });
    ell(ctx, lerp(1200, 700, out) - 60, GY - Math.sin(out * Math.PI) * 150 - 330, 40, 22); ctx.fillStyle = GUM; ctx.fill();
    drawChar(ctx, 'bo', { x: 1000, y: GY, s: .9, expr: 'laugh', look: [-1, -.2], mouth: talk('bo'), hl: [-200, -380], hr: [200, -380] });
    ell(ctx, 1000, GY - 470, 70, 30); ctx.fillStyle = GUM; ctx.fill();
    drawChar(ctx, 'mochi', { x: 1600, y: GY, s: .55, expr: t >= 137.6 ? 'angry' : 'meh', look: [-1, .3], mouth: talk('mochi') });
    ell(ctx, 1690, GY - 230, 36, 26); ctx.fillStyle = GUM; ctx.fill();
    pill(ctx, 'STICKY! 😂', t, 132.0, 137.0, 340);
    drawBubbles(ctx);
  }

  function shareScene(ctx, t) {
    // home: Pip shares his gum, they blow small bubbles; Mochi pops each one, then blows her own
    room(ctx, t);
    const blow = (k, t0) => t >= t0 && t < t0 + 2 ? Math.sin(prog(t, t0, t0 + 2) * Math.PI) * 60 : 0;
    drawChar(ctx, 'pip', { x: 620, y: GY, s: .9, expr: t >= 159.6 ? 'laugh' : 'happy', look: [1, -.1], mouth: talk('pip'), hl: [-150, -150], hr: t >= 149.6 && t < 152 ? [260, -150] : [150, -150] });
    drawChar(ctx, 'bo', { x: 1120, y: GY, s: .9, expr: t >= 163.6 && t < 166 ? 'shock' : 'joy', look: [-1, -.1], mouth: talk('bo'), hl: t >= 150.6 && t < 152.4 ? [-240, -150] : [-150, -150], hr: [150, -150] });
    if (t >= 149.6 && t < 152.4) { rr(ctx, 860, GY - 170, 70, 30, 8); inkFill(ctx, GUM, 5); }
    for (const [t0, x] of [[155.4, 650], [157.4, 1150], [159.4, 650], [161.4, 1150]]) { const r = blow(0, t0); if (r > 4 && t < t0 + 0.6 + .6) gumBubble(ctx, x + (x < 900 ? 30 : -30), GY - 140, Math.min(r, 50), 0); }
    const mx = 880 + Math.sin(t * 2) * 60;
    drawChar(ctx, 'mochi', { x: mx, y: GY - (t % 2 < .3 && t < 163 && t > 155 ? 80 : 0), s: .55, expr: t >= 166 ? 'smug' : 'evil', look: [0, -.3], hl: [-120, -60], hr: t < 163 ? [120, -60 - Math.max(0, Math.sin(t * 3)) * 160] : [120, -60] });
    if (t >= 165.6) gumBubble(ctx, mx + 20, GY - 150, lerp(10, 90, prog(t, 165.6, 167.4)), 0);
    pill(ctx, 'SMALL ONES ONLY 🫧', t, 152.4, 157.6, 520);
    pill(ctx, "MOCHI'S TURN 😼", t, 166.4, 172.6, 460);
    drawBubbles(ctx);
  }

  function endCard(ctx, t) {
    bgStripes(ctx, '#ff5fa2', '#f04d93', t);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', S.end + .2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', S.end + 1.0, 360, 80);
    drawBubbles(ctx);
  }

  const SCENES = [[S.room, roomScene], [S.float, floatScene], [S.street, (c, t) => zoomOut(c, .55, () => streetScene(c, t))], [S.park, parkScene], [S.tree, treeScene], [S.pop, popScene], [S.land, landScene], [S.share, shareScene], [S.end, endCard]];
  window.EPISODE = { id: 'lf14', size: 'landscape', title: "Pip's Bubble Gum Bubble Gets Too Big! 🫧", duration: DUR, thumbT: 8.6, lines, sfx, music,
    thumb: { t: 8.6, zoom: { z: 1.25, x: 1050, y: 520 }, text: 'Too big!', textPos: 'tl' },
    draw(ctx, t) {
      let i = 0; while (i + 1 < SCENES.length && t >= SCENES[i + 1][0]) i++;
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake: (t >= 116 && t < 116.4) ? 16 : (t >= 118.4 && t < 118.7 ? 12 : 0) }, () => SCENES[i][1](ctx, t));
      for (const [tc] of SCENES.slice(1)) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
