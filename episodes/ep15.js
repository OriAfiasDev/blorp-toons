// EP15 — Types of kids on a SNOW DAY (F2 types, seasonal / snow day)
// The Pro Thrower aims forever and gets a bullseye, the Fort Builder spends ages on a fort that one tiny snowball
// knocks down, the Kid Without Gloves freezes into an ice cube, and the last type is Mochi: warm inside, unbothered.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const KID1 = { kind: 'round', color: '#7ed957', shade: '#58b636', shoe: '#333', acc: ['cap'], capCol: '#ff3d5a' };
  const lines = [
    L('pip', 0.5, .7, 'happy', { text: '❄️', x: 830, y: 1000, w: 210, h: 165, tx: 680, ty: 1160 }),
    L('kid1', 3.2, .8, 'whisper', { text: '🤫', x: 260, y: 820, w: 200, h: 160, tx: 330, ty: 1000 }),
    L('bo', 5.95, .5, 'shock'),
    L('kid1', 6.3, .8, 'laugh', { text: '🎯', x: 260, y: 820, w: 200, h: 160, tx: 330, ty: 1000 }),
    L('bo', 9.4, .8, 'happy', { text: '😎', x: 820, y: 640, w: 200, h: 160, tx: 680, ty: 820 }),
    L('bo', 10.6, .6, 'scream'),
    L('pip', 11.3, .6, 'laugh'),
    L('pip', 12.3, .6, 'happy'),
    L('pip', 13.3, .9, 'shock', { text: '🥶', x: 830, y: 820, w: 200, h: 160, tx: 680, ty: 1000 }),
    L('pip', 15.3, .6, 'scream'),
    L('mochi', 18.4, .7, 'purr'),
    L('mochi', 19.7, .7, 'evil', { text: '☕', x: 830, y: 820, w: 200, h: 160, tx: 680, ty: 1000 }),
  ];
  const sfx = [
    { t: 0.05, name: 'whoosh' }, { t: 0.35, name: 'pop' }, { t: 1.0, name: 'sparkle' },
    { t: 2.3, name: 'whoosh' }, { t: 2.7, name: 'scribble', dur: .7, p: .6 }, { t: 4.0, name: 'tiptoe' }, { t: 4.4, name: 'heartbeat' },
    { t: 5.4, name: 'whoosh', p: 1.3 }, { t: 5.92, name: 'hit' }, { t: 5.95, name: 'stamp' }, { t: 6.2, name: 'ding' },
    { t: 7.1, name: 'whoosh' }, { t: 7.5, name: 'pop', p: .8 }, { t: 7.9, name: 'pop', p: .9 }, { t: 8.3, name: 'pop', p: 1.0 }, { t: 8.7, name: 'pop', p: 1.1 },
    { t: 9.1, name: 'pop', p: 1.2 }, { t: 9.3, name: 'sparkle' }, { t: 10.1, name: 'whoosh', p: 1.6 }, { t: 10.35, name: 'pop', p: 1.8 },
    { t: 10.5, name: 'creak' }, { t: 10.7, name: 'crash' }, { t: 11.0, name: 'thud' }, { t: 11.3, name: 'trombone' },
    { t: 11.9, name: 'whoosh' }, { t: 12.3, name: 'scribble', dur: .5, p: .7 }, { t: 12.9, name: 'clicks', dur: .7, p: 1.6 },
    { t: 13.6, name: 'zip', p: .7 }, { t: 14.0, name: 'magic', p: .7 }, { t: 14.6, name: 'clicks', dur: .6, p: 1.8 },
    { t: 15.3, name: 'boing' }, { t: 15.6, name: 'boing', p: 1.2 }, { t: 16.0, name: 'slam' },
    { t: 16.7, name: 'whoosh' }, { t: 17.0, name: 'crickets', dur: .9 }, { t: 17.95, name: 'hit', p: .8 }, { t: 18.0, name: 'thud', p: 1.4 },
    { t: 18.9, name: 'gulp' }, { t: 19.25, name: 'hit', p: .9 }, { t: 19.3, name: 'thud', p: 1.5 }, { t: 20.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 122, seed: 15, sections: [{ t0: 0, t1: 5.9, gain: .85 }, { t0: 6.2, t1: 10.6, gain: .85 }, { t0: 11.3, t1: 16.0, gain: .85 }, { t0: 16.0, t1: 17.9, style: 'quirky', tempo: .8, gain: .6 }, { t0: 17.9, t1: 21.6, gain: .85 }] };
  const SEG = [2.4, 7.2, 12.0, 16.8, 21.6];
  const GY = 1560; // snow ground line

  function snowball(c, x, y, r) { ell(c, x, y, r, r); inkFill(c, '#ffffff', Math.max(4, r * .18)); ell(c, x - r * .3, y - r * .3, r * .3, r * .25); c.fillStyle = '#e3f3ff'; c.fill(); }
  function splat(c, x, y, s) {
    if (s <= 0) return; c.save(); c.translate(x, y); c.scale(s, s);
    c.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = i % 2 ? 70 : 120 + hash(i) * 30; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
    c.closePath(); inkFill(c, '#ffffff', 8); c.restore();
  }

  function yard(ctx, t, o = {}) {
    ctx.fillStyle = '#8fd3ff'; ctx.fillRect(0, 0, W, GY); ctx.fillStyle = '#a9ddff'; ctx.fillRect(0, GY - 520, W, 520);
    for (const [x, y, s] of [[200, 330, 1], [760, 250, .8], [960, 420, .6]]) { ell(ctx, x, y, 110 * s, 46 * s); ctx.fillStyle = '#fff'; ctx.fill(); ell(ctx, x + 70 * s, y - 25 * s, 80 * s, 50 * s); ctx.fill(); }
    ell(ctx, 220, GY - 60, 420, 220); inkFill(ctx, '#eef8ff', 9); ell(ctx, 900, GY - 40, 380, 180); inkFill(ctx, '#f6fbff', 9);
    if (o.tree !== false) { const tx = o.tree || 920; rr(ctx, tx - 22, GY - 220, 44, 140, 8); inkFill(ctx, '#8a5a3b', 8);
      for (let i = 0; i < 3; i++) { const y0 = GY - 260 - i * 150, w = 200 - i * 45; ctx.beginPath(); ctx.moveTo(tx - w, y0); ctx.lineTo(tx, y0 - 210); ctx.lineTo(tx + w, y0); ctx.closePath(); inkFill(ctx, '#2e9e5b', 9);
        ctx.beginPath(); ctx.moveTo(tx - w * .55, y0 - 95); ctx.lineTo(tx, y0 - 210); ctx.lineTo(tx + w * .55, y0 - 95); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); } }
    for (let x = -20; x < W; x += 120) { rr(ctx, x, GY - 230, 34, 200, 6); inkFill(ctx, '#d9a66b', 7); ell(ctx, x + 17, GY - 232, 26, 12); ctx.fillStyle = '#fff'; ctx.fill(); }
    rr(ctx, -10, GY - 180, W + 20, 26, 6); inkFill(ctx, '#d9a66b', 7);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, GY - 40, W, H - GY + 40); ctx.beginPath(); ctx.moveTo(0, GY - 40); ctx.lineTo(W, GY - 40); inkLine(ctx, 8, 'rgba(27,21,48,.25)');
    ctx.fillStyle = 'rgba(120,170,230,.18)'; for (let i = 0; i < 6; i++) { ell(ctx, hash(i + 4) * W, GY + 60 + hash(i + 8) * 250, 120, 22); ctx.fill(); }
    snowfall(ctx, t, 0, 0, W, GY + 200, 40, 3);
  }

  function sniper(ctx, t) {
    yard(ctx, t, { tree: 960 });
    const aim = t >= 4.0 && t < 5.4, thrown = t >= 5.4, hit = t >= 5.92;
    // Bo far away, building a snowman, unaware
    drawChar(ctx, 'bo', { x: 800, y: GY + 10, s: .8, expr: hit ? 'shock' : 'happy', look: hit ? [-1, 0] : [1, .4], mouth: talk('bo'),
      hl: hit ? [-120, -200] : [70, -60], hr: hit ? [120, -200] : [130, -70], squash: hit && t < 6.2 ? -.1 : 0 });
    snowball(ctx, 920, GY - 40, 70); snowball(ctx, 920, GY - 150, 50); emo(ctx, '🥕', 945, GY - 160, 36, -.4);
    if (hit) { ctx.save(); ctx.beginPath(); ell(ctx, 800, GY - 290, 120, 110); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); splat(ctx, 800, GY - 300, .9 * pop(t, 5.92, .2)); }
    const crouch = t < 4.0 ? Math.min(1, (t - 2.4) * 2) : 0;
    drawChar(ctx, KID1, { x: 300, y: GY + 40, s: 1.25, expr: aim ? 'focus' : (hit ? 'joy' : 'happy'), look: aim ? [1, -.1] : (hit ? [0, 0] : [0, .9]), mouth: talk('kid1'),
      squash: crouch * .12, hl: thrown ? (hit ? [-160, -430] : [-120, -100]) : (aim ? [-170, -200] : [-80, -40 + Math.sin(t * 18) * 15]),
      hr: thrown ? (hit ? [160, -430] : [220, -380]) : (aim ? [190, -330] : [80, -40 - Math.sin(t * 18) * 15]),
      held: !thrown ? (c, hl, hr) => snowball(c, aim ? 150 : 0, aim ? -330 : -60, 42 + (t < 4 ? prog(t, 2.4, 4.0) * 10 : 10)) : null });
    if (aim) { // crosshair drifting onto Bo
      const k = prog(t, 4.0, 5.2), cx = lerp(620, 800, E.out ? E.out(k) : k), cy = lerp(1000, GY - 300, k);
      ctx.save(); ctx.beginPath(); ell(ctx, cx, cy, 70, 70); inkLine(ctx, 9, '#ff3d5a'); ctx.beginPath(); ctx.moveTo(cx - 100, cy); ctx.lineTo(cx + 100, cy); ctx.moveTo(cx, cy - 100); ctx.lineTo(cx, cy + 100); inkLine(ctx, 7, '#ff3d5a'); ctx.restore();
    }
    if (thrown && !hit) { const k = prog(t, 5.4, 5.92); snowball(ctx, lerp(450, 800, k), lerp(1150, GY - 300, k) - Math.sin(k * Math.PI) * 220, 44); }
    if (hit && t < 7.0) { const p = pop(t, 6.0, .3); ctx.save(); ctx.translate(560, 560); ctx.scale(p, p); ctx.rotate(-.05); rr(ctx, -250, -60, 500, 120, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, 'BULLSEYE 🎯', 0, 4, 64, { stroke: 10 }); ctx.restore(); }
    drawBubbles(ctx);
  }

  function fort(ctx, t) {
    yard(ctx, t, { tree: 150 });
    const done = t >= 9.3, fall = t >= 10.45;
    const blocks = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) blocks.push([c, r]);
    const fk = fall ? prog(t, 10.45, 11.0) : 0;
    // Bo behind the fort
    const boY = GY + 10;
    drawChar(ctx, 'bo', { x: 640, y: boY, s: 1.05, expr: fall ? (t >= 11.0 ? 'sad' : 'shock') : (done ? 'joy' : 'focus'), look: done && !fall ? [0, 0] : [-.3, .5], mouth: talk('bo'),
      hl: done ? [-130, -420] : [-140, -120 + Math.sin(t * 14) * 30], hr: done ? [130, -420] : [140, -120 - Math.sin(t * 14) * 30],
      held: done && !fall ? (c) => { c.beginPath(); c.moveTo(130, -420); c.lineTo(130, -640); inkLine(c, 10, '#8a5a3b'); c.beginPath(); c.moveTo(130, -640); c.lineTo(250, -600); c.lineTo(130, -560); c.closePath(); inkFill(c, '#ff3d5a', 7); } : null });
    blocks.forEach(([c, r], i) => {
      const t0 = 7.4 + i * .12; if (t < t0) return; const p = pop(t, t0, .2);
      let x = 400 + c * 120, y = GY + 20 - r * 105;
      let rot = 0;
      if (fall) { const d = fk; x += (c - 2) * 140 * d + Math.sin(i * 3) * 40 * d; y += (r * 105 + 40) * d * d + Math.sin(i) * 20 * d; rot = (hash(i) - .5) * 1.6 * d; }
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(p, p); rr(ctx, -58, -100, 116, 100, 14); inkFill(ctx, r % 2 ? '#eef7ff' : '#ffffff', 8); ctx.restore();
    });
    if (fall) { ell(ctx, 640, GY + 30, 360 * Math.min(1, fk * 1.4), 40 + 250 * fk); inkFill(ctx, '#ffffff', 8); ell(ctx, 560, GY - 120 * fk, 90 * fk, 40 * fk); ctx.fillStyle = '#e3f3ff'; ctx.fill(); if (t >= 11.0) { for (let i = 0; i < 3; i++) emo(ctx, '⭐', 640 + Math.cos(t * 6 + i * 2.1) * 120, GY - 560 + Math.sin(t * 6 + i * 2.1) * 30, 50); ctx.beginPath(); ctx.moveTo(770, GY - 200); ctx.lineTo(790, GY - 400); inkLine(ctx, 10, '#8a5a3b'); ctx.beginPath(); ctx.moveTo(790, GY - 400); ctx.lineTo(900, GY - 360); ctx.lineTo(785, GY - 320); ctx.closePath(); inkFill(ctx, '#ff3d5a', 7); } }
    if (t >= 10.1 && t < 10.45) { const k = prog(t, 10.1, 10.45); snowball(ctx, lerp(-40, 380, k), lerp(1100, GY - 160, k) - Math.sin(k * Math.PI) * 120, 26); }
    if (t >= 10.45 && t < 10.7) burst(ctx, 400, GY - 170, 90 * pop(t, 10.45, .15), '#ffffff', 10);
    if (done && !fall) for (let i = 0; i < 4; i++) emo(ctx, '✨', 300 + i * 160, 1050 + Math.sin(t * 5 + i) * 30, 60);
    if (t >= 10.0 && t < 10.5) mark(ctx, '!', 380, 1020, 120, 10.0, '#ffe14d', .15);
    if (t >= 7.4 && t < 9.3) { const p = pop(t, 7.4, .3); ctx.save(); ctx.translate(540, 560); ctx.scale(p, p); rr(ctx, -270, -55, 540, 110, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, '2 HOURS LATER ⏳', 0, 4, 56, { stroke: 10 }); ctx.restore(); }
    drawBubbles(ctx);
  }

  function gloves(ctx, t) {
    yard(ctx, t, { tree: 940 });
    const cold = t >= 12.9, frozen = t >= 14.0, run = t >= 15.2;
    const sh = cold && !frozen ? Math.sin(t * 80) * 10 : 0;
    const px = run ? lerp(480, -300, E.in ? E.in(prog(t, 15.4, 16.0)) : prog(t, 15.4, 16.0)) : 480;
    const hop = run ? Math.abs(Math.sin(t * 16)) * 60 : 0;
    if (frozen) { ctx.save(); ctx.translate(px, GY + 40 - hop); rr(ctx, -230, -560, 460, 580, 40); ctx.fillStyle = 'rgba(160,225,255,.55)'; ctx.fill(); ctx.restore(); }
    drawChar(ctx, 'pip', { x: px + sh, y: GY + 40 - hop, s: 1.3, expr: frozen ? 'shock' : (cold ? 'nervous' : 'joy'), look: cold ? [0, .6] : [0, .8], mouth: talk('pip'), sweat: 0,
      hl: frozen ? [-110, -230] : [-70 + sh, -110], hr: frozen ? [110, -230] : [70 - sh, -110],
      held: !frozen ? (c) => { snowball(c, 0, -150, 50); if (cold) { emo(c, '🧊', -90, -150, 70); emo(c, '🧊', 90, -150, 70); } } : null });
    if (frozen) {
      ctx.save(); ctx.translate(px, GY + 40 - hop); rr(ctx, -230, -560, 460, 580, 40); inkLine(ctx, 10, '#5cc6ff');
      ctx.beginPath(); ctx.moveTo(-170, -520); ctx.lineTo(-90, -520); ctx.moveTo(-180, -480); ctx.lineTo(-140, -480); inkLine(ctx, 10, 'rgba(255,255,255,.9)');
      for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-160 + i * 80, -560); ctx.lineTo(-140 + i * 80, -480 - hash(i) * 40); ctx.lineTo(-120 + i * 80, -560); ctx.closePath(); inkFill(ctx, '#bfeaff', 6); }
      ctx.restore();
      if (!run) emo(ctx, '🥶', 830, 1000 + Math.sin(t * 30) * 6, 120 * pop(t, 14.0, .3));
    }
    if (cold && !frozen) for (const [x, y, t0] of [[260, 1020, 12.9], [720, 980, 13.3]]) if (t >= t0) mark(ctx, '!', x, y, 110, t0, '#7fd8ff', .15);
    if (run) speedLines(ctx, 1150, 1600, -1, t);
    if (t >= 15.9) { burst(ctx, 120, 1300, 120 * pop(t, 15.9, .2), '#ffe14d', 10); txt(ctx, 'SLAM!', 200, 1100, 70, { stroke: 12 }); }
    drawBubbles(ctx);
  }

  function cat(ctx, t) {
    ctx.fillStyle = '#ff9f6b'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#f48f5b'; for (let x = -40; x < W; x += 160) ctx.fillRect(x, 0, 70, H);
    // big window onto the snowy yard
    ctx.save(); rr(ctx, 120, 360, 840, 820, 24); ctx.clip(); ctx.translate(0, -380); yard(ctx, t, { tree: 860 }); ctx.restore();
    // snowballs flying at the glass
    for (const [t0, x, y] of [[17.5, 700, 700], [18.8, 360, 820]]) {
      const th = t0 + .45;
      if (t >= t0 && t < th) { const k = prog(t, t0, th); snowball(ctx, x, y, 12 + k * 60); }
      if (t >= th) splat(ctx, x, y, .7 * pop(t, th, .15));
    }
    rr(ctx, 120, 360, 840, 820, 24); inkLine(ctx, 16, '#f4efe2'); ctx.beginPath(); ctx.moveTo(540, 360); ctx.lineTo(540, 1180); ctx.moveTo(120, 770); ctx.lineTo(960, 770); inkLine(ctx, 14, '#f4efe2');
    rr(ctx, 120, 360, 840, 820, 24); inkLine(ctx, 8);
    // windowsill + warm radiator
    rr(ctx, 80, 1170, 920, 50, 14); inkFill(ctx, '#f4efe2', 9);
    rr(ctx, 180, 1250, 720, 300, 20); inkFill(ctx, '#e8e0d0', 9); for (let i = 0; i < 6; i++) { rr(ctx, 220 + i * 112, 1280, 70, 240, 30); inkFill(ctx, '#f6f0e4', 7); }
    for (let i = 0; i < 3; i++) { const y = 1230 - ((t * 60 + i * 40) % 120); ctx.beginPath(); ctx.moveTo(300 + i * 220, y); ctx.quadraticCurveTo(320 + i * 220, y - 30, 300 + i * 220, y - 60); inkLine(ctx, 6, 'rgba(255,255,255,.7)'); }
    const blink = (t > 18.35 && t < 18.6) || (t > 19.65 && t < 19.9);
    drawChar(ctx, 'mochi', { x: 400, y: 1180, s: 1.35, expr: blink ? 'sleepy' : (t >= 19.7 ? 'smug' : 'happy'), look: [.4, -.1], squash: .05, noShadow: true });
    emo(ctx, '☕', 720, 1095, 140, -.05);
    for (let i = 0; i < 2; i++) { const y = 990 - ((t * 50 + i * 50) % 100); ctx.beginPath(); ctx.moveTo(700 + i * 40, y); ctx.quadraticCurveTo(720 + i * 40, y - 25, 700 + i * 40, y - 50); inkLine(ctx, 6, 'rgba(255,255,255,.85)'); }
    if (t >= 19.7) for (let i = 0; i < 3; i++) emo(ctx, '💖', 260 + i * 140, 880 - ((t - 19.7 + i * .4) * 110 % 160), 60);
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'ep15', title: 'Types of kids on a SNOW DAY ❄️', duration: 21.6, thumbT: 6.4, lines, sfx, music,
    draw(ctx, t) {
      if (t < SEG[0]) {
        bgStripes(ctx, '#3a86ff', '#2f74e8', t);
        snowfall(ctx, t, 0, 0, W, H, 40, 9);
        drawChar(ctx, 'pip', { x: 540, y: 1640, s: 1.35, expr: 'joy', look: [0, -.3], mouth: talk('pip'), hl: [-160, -330], hr: [160, -330],
          held: (c) => snowball(c, 0, -470 + Math.sin(t * 10) * 10, 95) });
        caption(ctx, 'Types of kids on a *SNOW DAY* ❄️', 0.1, 520, 104);
        emo(ctx, '✨', 210, 1000, 120 * pop(t, .9, .3), -.2);
        drawBubbles(ctx);
      } else {
        let i = 0; while (t >= SEG[i + 1]) i++;
        const t0 = SEG[i];
        const shake = (i === 1 && t > 10.45 && t < 10.9) || (i === 0 && t > 5.92 && t < 6.1) ? 18 : 0;
        cam(ctx, { z: i === 3 ? 1.06 : 1.2, x: 540, y: i === 3 ? 1080 : 1120, shake }, () => [sniper, fort, gloves, cat][i](ctx, t));
        const names = [['THE PRO THROWER', '#ff3d5a'], ['THE FORT BUILDER', '#3a86ff'], ['THE NO GLOVES KID', '#2bb3c0'], ['THE CAT', '#ff5fa2']];
        label(ctx, `#${i + 1}  ${names[i][0]}`, 540, 230, names[i][1], t0 + .05, 66);
        if (t > 20.6) caption(ctx, 'Which one are *YOU?* 🤔', 20.6, 1450, 96);
      }
      for (const tc of SEG.slice(0, 4)) whipe(ctx, prog(t, tc - .18, tc + .18), INK);
      if (t > 10.45 && t < 10.55) flash(ctx, .5);
    } };
})();
