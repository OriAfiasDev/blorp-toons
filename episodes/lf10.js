// LF10 — Pip's Paper Airplane Flies Away! ✈️ (original 16:9 long-form episode, L1, problem-style title, ~3:02)
// Cold open: Pip throws his best paper airplane, it loops around the room and sails out of the open window. He chases it
// down the street, past the pond (a duck tries to keep it), up a tree (Bo lifts Pip on his shoulders, Mochi knocks it
// loose), until the wind blows it all the way home. Back in his room, Mochi is already asleep on it. So the brothers
// fold a whole fleet together and have a launch contest in the yard.
// Value beat (BIBLE rule 7): keep trying, and turn a lost thing into a game together.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 220) => ({ text, x, y, w, h: 160, tx, ty });
  const GY = 900, FY = 760, DUR = 182;
  const S = { room: 0, street: 20, pond: 45, tree: 70, wind: 98, home: 112, fleet: 128, tag: 162, end: 176 };
  const PCOL = '#fff8e8';

  const lines = [
    L('pip', 0.4, .6, 'focus'), L('pip', 2.6, .7, 'joy', B('✈️✨', 760, 360, 700, 520)), L('bo', 6.0, .5, 'shock'), L('mochi', 8.0, .5, 'meow'), L('pip', 11.0, .6, 'shock'), L('pip', 13.4, .9, 'scream'),
    L('pip', 22.0, .6, 'focus'), L('pip', 28.6, .5, 'shock'), L('pip', 33.0, .6, 'focus'), L('pip', 38.6, .7, 'cry'),
    L('pip', 48.0, .6, 'happy'), L('pip', 54.0, .6, 'focus'), L('pip', 58.6, .6, 'angry'), L('pip', 63.4, .6, 'shock'), L('pip', 66.0, .7, 'laugh'),
    L('pip', 72.0, .7, 'sad'), L('bo', 75.0, .7, 'happy', B('💪', 1500, 300, 1420, 450, 180)), L('pip', 80.0, .5, 'focus'), L('bo', 83.0, .5, 'nervous'), L('mochi', 88.0, .5, 'evil'), L('pip', 91.0, .6, 'joy'), L('pip', 94.0, .6, 'shock'),
    L('pip', 100.0, .6, 'shock'), L('bo', 104.0, .6, 'laugh'),
    L('pip', 114.0, .7, 'meh'), L('pip', 118.0, .5, 'shock'), L('mochi', 119.0, .6, 'purr'), L('pip', 121.0, .9, 'laugh'), L('bo', 121.2, .9, 'laugh'),
    L('bo', 129.0, .8, 'happy', B('✈️✈️✈️', 1300, 320, 1220, 470, 240)), L('pip', 133.0, .6, 'joy'), L('pip', 142.0, .6, 'focus'), L('bo', 146.0, .6, 'focus'), L('pip', 150.0, .8, 'laugh'), L('bo', 154.0, .8, 'laugh'),
    L('mochi', 165.0, .6, 'purr'), L('pip', 168.0, .9, 'laugh'), L('bo', 168.4, .8, 'laugh'),
    L('pip', 177.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 177.6, .6, 'happy'), L('mochi', 178.2, .6, 'meow'),
  ];
  const sfx = [
    { t: 0.1, name: 'scratch', p: 1.4 }, { t: .8, name: 'scratch', p: 1.6 }, { t: 1.6, name: 'sparkle' }, { t: 3.4, name: 'whoosh' }, { t: 4.6, name: 'zoom', p: 1.2 }, { t: 6.0, name: 'boing', p: .8 }, { t: 7.8, name: 'zip', p: 1.5 }, { t: 9.4, name: 'whoosh', p: .7 }, { t: 11.0, name: 'zoom', p: .8 }, { t: 13.4, name: 'ding', p: .6 }, { t: 15.0, name: 'slam' }, ...[15.6, 16.0, 16.4, 16.8].map(t => ({ t, name: 'tiptoe' })),
    { t: 19.8, name: 'whoosh' }, ...Array.from({ length: 10 }, (_, i) => ({ t: 21 + i * .5, name: 'tiptoe', p: 1.1 })), { t: 28.4, name: 'hit' }, { t: 28.6, name: 'boing' }, { t: 33.4, name: 'boing', p: 1.2 }, { t: 34.0, name: 'zoom' }, { t: 38.0, name: 'thud' }, { t: 38.6, name: 'trombone', p: 1.2 }, { t: 41.0, name: 'whoosh', p: .6 },
    { t: 44.8, name: 'whoosh' }, { t: 46.6, name: 'bloop_down', p: .8 }, { t: 50.0, name: 'honk', p: 1.6 }, { t: 52.0, name: 'honk', p: 1.7 }, { t: 55.0, name: 'scratch' }, { t: 58.4, name: 'honk', p: 1.5 }, { t: 61.0, name: 'flush', p: 1.2 }, { t: 63.2, name: 'whoosh' }, { t: 63.4, name: 'zoom', p: 1.3 },
    { t: 69.8, name: 'whoosh' }, { t: 71.0, name: 'creak', p: 1.3 }, { t: 73.0, name: 'boing', p: .6 }, { t: 76.0, name: 'tiptoe' }, { t: 79.0, name: 'boing', p: .8 }, { t: 82.0, name: 'heartbeat', p: .7 }, { t: 86.0, name: 'tiptoe', p: 1.3 }, { t: 89.0, name: 'scratch', p: 1.4 }, { t: 90.0, name: 'pop' }, { t: 91.0, name: 'sparkle' }, { t: 93.6, name: 'whoosh', p: .6 }, { t: 94.0, name: 'zoom', p: .7 },
    { t: 97.8, name: 'whoosh' }, ...Array.from({ length: 8 }, (_, i) => ({ t: 99 + i * .6, name: 'tiptoe', p: 1.2 })), { t: 104.0, name: 'whoosh', p: .5 }, { t: 107.0, name: 'zoom', p: .6 },
    { t: 111.8, name: 'whoosh' }, { t: 112.6, name: 'creak' }, { t: 115.0, name: 'crickets', dur: 1.4 }, { t: 118.0, name: 'ding' }, { t: 119.0, name: 'heartbeat', p: .5 }, { t: 121.0, name: 'rimshot' },
    { t: 127.8, name: 'whoosh' }, ...Array.from({ length: 6 }, (_, i) => ({ t: 131 + i * .8, name: 'scratch', p: 1.4 })), { t: 136.2, name: 'sparkle' }, ...[141.0, 145.0, 149.0, 153.0].map(t => ({ t, name: 'zoom', p: 1.1 })), { t: 144.0, name: 'thud', p: 1.2 }, { t: 152.0, name: 'boing' }, { t: 156.0, name: 'ding' }, { t: 156.2, name: 'sparkle' },
    { t: 161.8, name: 'whoosh' }, { t: 163.0, name: 'zoom' }, { t: 164.2, name: 'boing', p: 1.4 }, { t: 165.0, name: 'magic' }, { t: 168.0, name: 'rimshot' },
    { t: 175.8, name: 'whoosh' }, { t: 176.4, name: 'sparkle' }, { t: 180.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 122, seed: 1010, sections: [
    { t0: 0, t1: S.street, gain: .9 }, { t0: S.street, t1: S.pond, tempo: 1.2, gain: .9 }, { t0: S.pond, t1: S.tree, style: 'quirky', gain: .8 }, { t0: S.tree, t1: S.wind, style: 'sneaky', gain: .6 },
    { t0: S.wind, t1: S.home, tempo: 1.3, gain: .9 }, { t0: S.home, t1: S.fleet, style: 'sneaky', gain: .5 }, { t0: S.fleet, t1: DUR, gain: .9 }] };

  // ---------- helpers ----------
  function plane(ctx, x, y, rot, s = 1, col = PCOL) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(70, 0); ctx.lineTo(-60, -34); ctx.lineTo(-30, 0); ctx.lineTo(-60, 34); ctx.closePath(); inkFill(ctx, col, 6);
    ctx.beginPath(); ctx.moveTo(70, 0); ctx.lineTo(-30, 0); inkLine(ctx, 4, 'rgba(27,21,48,.4)'); ctx.restore();
  }
  function trail(ctx, pts) { ctx.save(); ctx.setLineDash([14, 16]); ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); inkLine(ctx, 5, 'rgba(255,255,255,.9)'); ctx.restore(); }
  function sky(ctx) { ctx.fillStyle = '#9fdcff'; ctx.fillRect(0, 0, W, FY); for (const [x, y] of [[300, 160], [1100, 120], [1600, 220]]) { ell(ctx, x, y, 110, 40); ctx.fillStyle = '#fff'; ctx.fill(); ell(ctx, x + 70, y - 20, 70, 40); ctx.fill(); } }
  function grass(ctx) { ctx.fillStyle = '#7ed957'; ctx.fillRect(0, FY, W, H - FY); ctx.beginPath(); ctx.moveTo(0, FY); ctx.lineTo(W, FY); inkLine(ctx, 6, 'rgba(27,21,48,.25)'); }
  function room(ctx, t, winOpen) {
    bgRoom(ctx, { wall: '#7bdcb5', wall2: '#6fd0a8', floor: '#c98a5b', floorY: FY });
    // window on the right, open
    rr(ctx, 1460, 200, 360, 320, 16); inkFill(ctx, '#9fdcff', 10); ell(ctx, 1560, 330, 70, 26); ctx.fillStyle = '#fff'; ctx.fill();
    if (winOpen) { rr(ctx, 1440, 190, 60, 340, 8); inkFill(ctx, '#f4efe2', 8); } else { ctx.beginPath(); ctx.moveTo(1640, 200); ctx.lineTo(1640, 520); inkLine(ctx, 10); }
    rr(ctx, 1440, 515, 400, 28, 8); inkFill(ctx, '#f4efe2', 8);
    // desk on the left
    rr(ctx, 200, 640, 460, 30, 10); inkFill(ctx, '#e39b5c', 8); for (const x of [230, 610]) { rr(ctx, x, 670, 24, 230, 6); inkFill(ctx, '#c97f45', 6); }
  }
  function house(ctx, x, w = 360, col = '#ffd1a1') { rr(ctx, x - w / 2, 380, w, 380, 0); inkFill(ctx, col, 9); ctx.beginPath(); ctx.moveTo(x - w / 2 - 30, 390); ctx.lineTo(x, 230); ctx.lineTo(x + w / 2 + 30, 390); ctx.closePath(); inkFill(ctx, '#e85d75', 9); rr(ctx, x - 50, 600, 100, 160, [10, 10, 0, 0]); inkFill(ctx, '#8a5a3b', 7); rr(ctx, x - 130, 450, 80, 80, 8); inkFill(ctx, '#fff6c9', 6); rr(ctx, x + 50, 450, 80, 80, 8); inkFill(ctx, '#fff6c9', 6); }
  function pill(ctx, text, t, t0, t1, w) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(W / 2, 80); ctx.scale(p, p); ctx.rotate(-.03); rr(ctx, -w / 2, -54, w, 108, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 56, { stroke: 10 }); ctx.restore(); }
  const bez = (u, a, b, c, d) => { const v = 1 - u; return v * v * v * a + 3 * v * v * u * b + 3 * v * u * u * c + u * u * u * d; };

  // ---------- scenes ----------
  function roomScene(ctx, t) {
    const open = t >= 0;
    room(ctx, t, open);
    // the throw: a loop around the room, then out of the window
    let px = 520, py = 560, pr = 0;
    if (t < 3.4) { px = 520; py = 600; pr = -.2; }
    else if (t < 9.4) { const a = prog(t, 3.4, 9.4) * Math.PI * 2; px = 960 + Math.cos(a - Math.PI) * 520; py = 420 + Math.sin(a - Math.PI) * 220; pr = a - Math.PI / 2; }
    else if (t < 13.4) { const k = prog(t, 9.4, 13.4); px = bez(k, 440, 900, 1400, 2100); py = bez(k, 420, 600, 300, 260); pr = -.2; }
    else px = 3000;
    if (t >= 3.4 && t < 13.4) trail(ctx, Array.from({ length: 6 }, (_, i) => { const tt = t - i * .12; if (tt < 9.4) { const a = prog(tt, 3.4, 9.4) * Math.PI * 2; return [960 + Math.cos(a - Math.PI) * 520, 420 + Math.sin(a - Math.PI) * 220]; } const k = prog(tt, 9.4, 13.4); return [bez(k, 440, 900, 1400, 2100), bez(k, 420, 600, 300, 260)]; }));
    const ducking = t >= 5.6 && t < 7.0;
    drawChar(ctx, 'bo', { x: 1180, y: GY + (ducking ? 60 : 0), s: .9, expr: t >= 9.6 ? 'shock' : ducking ? 'shock' : 'happy', look: [-1, -.3], mouth: talk('bo'), squash: ducking ? .25 : 0, hl: ducking ? [-150, -260] : [-150, -150], hr: ducking ? [150, -260] : [150, -150] });
    drawChar(ctx, 'mochi', { x: 820, y: GY - (t >= 7.6 && t < 8.4 ? Math.sin(prog(t, 7.6, 8.4) * Math.PI) * 220 : 0), s: .6, expr: t >= 7.6 && t < 8.6 ? 'evil' : 'happy', look: [0, -1], hr: t >= 7.6 && t < 8.4 ? [100, -300] : [110, -60], noShadow: t >= 7.6 && t < 8.4 });
    const runOut = t >= 15.0;
    drawChar(ctx, 'pip', { x: runOut ? lerp(480, -300, prog(t, 15.0, 17.4)) : 480, y: GY, s: .95, expr: t >= 13.4 ? 'scream' : t >= 11 ? 'shock' : t >= 3.4 ? 'joy' : 'focus', look: t >= 3.4 ? [1, -.5] : [.4, .5], mouth: talk('pip'), step: runOut ? t * 6 : 0,
      hl: t < 2.4 ? [-70, -70] : t >= 11 ? [-200, -330] : [-150, -150], hr: t < 2.4 ? [70, -70] : t < 3.6 ? [220, -380] : t >= 11 ? [200, -330] : [150, -150] });
    if (t < 2.4) plane(ctx, 480, 850, -.1 + Math.sin(t * 8) * .1, .6 + t * .15);
    else if (t < 3.4) plane(ctx, 690, 520, -.4, 1.0);
    else plane(ctx, px, py, pr, 1.1);
    if (t >= 1.0 && t < 3.4) label(ctx, "Pip's Paper Airplane Flies Away! ✈️", 960, 80, '#3a86ff', 1.0, 52);
    pill(ctx, 'COME BACK! 😱', t, 13.6, 18.6, 440);
    drawBubbles(ctx);
  }

  function streetScene(ctx, t) {
    sky(ctx); house(ctx, 300); house(ctx, 1000, 320, '#bde0fe'); house(ctx, 1650, 380, '#ffe7a3');
    ctx.fillStyle = '#9aa4b1'; ctx.fillRect(0, FY, W, H - FY); ctx.fillStyle = '#c8d0da'; ctx.fillRect(0, FY, W, 50);
    // lamp post
    rr(ctx, 1290, 380, 24, 400, 6); inkFill(ctx, '#5b6b84', 6); ell(ctx, 1302, 380, 40, 26); inkFill(ctx, '#ffe14d', 6);
    const k = prog(t, 20, 44);
    let px = lerp(-100, 2100, k), py = 420 + Math.sin(t * 2) * 60, pr = Math.cos(t * 2) * .2;
    if (t >= 28.2 && t < 29.2) { px = 1300 + (t - 28.2) * 40; py = 380 + (t - 28.2) * 260; pr = 1.2; }
    plane(ctx, px, py, pr, 1.0);
    // Pip runs behind it; jumps at 33.4 and misses; trips over Mochi at 38
    const jump = t >= 33.4 && t < 34.4 ? Math.sin(prog(t, 33.4, 34.4) * Math.PI) * 280 : 0, fell = t >= 38 && t < 42;
    const pipx = Math.max(px - 320, 160 + (t - 20) * 20);
    drawChar(ctx, 'pip', { x: Math.min(pipx, 1700), y: GY - jump, s: .9, expr: fell ? 'cry' : jump ? 'focus' : t >= 28.4 && t < 30 ? 'shock' : 'focus', look: [1, -.5], mouth: talk('pip'), step: fell ? 0 : t * 6, tilt: fell ? -.35 : 0,
      hl: jump ? [-160, -380] : [-160, -200], hr: jump ? [200, -420] : [160, -200], noShadow: jump > 20 });
    if (t >= 36.6) drawChar(ctx, 'mochi', { x: Math.min(pipx, 1700) + 160, y: GY, s: .55, expr: 'smug', look: [-1, 0], step: t < 38 ? t * 6 : 0 });
    if (!fell && !jump) speedLines(ctx, Math.min(pipx, 1700) - 260, GY - 120, -1, t);
    if (fell) for (let i = 0; i < 3; i++) emo(ctx, '⭐', Math.min(pipx, 1700) + Math.cos(t * 5 + i * 2) * 120, 560 + Math.sin(t * 5 + i * 2) * 30, 46);
    pill(ctx, 'SO CLOSE! 🙀', t, 34.4, 37.6, 420);
    drawBubbles(ctx);
  }

  function pondScene(ctx, t) {
    sky(ctx); grass(ctx);
    for (const x of [200, 1750]) { rr(ctx, x - 20, 480, 40, 280, 8); inkFill(ctx, '#8a5a3b', 6); ell(ctx, x, 440, 140, 120); inkFill(ctx, '#2bd47d', 8); }
    ell(ctx, 1000, 880, 560, 120); inkFill(ctx, '#4cc3ff', 9);
    // the plane lands on the water, a duck paddles over and pushes it around
    const land = prog(t, 45.4, 47.4);
    let px = lerp(600, 1050, land), py = land < 1 ? lerp(300, 860, land) : 860 + Math.sin(t * 3) * 6, pr = land < 1 ? .5 : 0;
    if (t >= 50 && t < 62) { px = 1050 + Math.sin((t - 50) * 1.2) * 220; }
    if (t >= 63.2) { const k = prog(t, 63.2, 67); px = lerp(1050, 2100, k); py = lerp(860, 200, k); pr = -.5; }
    plane(ctx, px, py, pr, .9);
    if (t < 64) { const dx = t < 49 ? lerp(1700, 1250, prog(t, 47, 49)) : px + 140; emo(ctx, '🦆', dx, 830 + Math.sin(t * 3) * 6, 160); }
    // Pip on the shore with a stick; leans, splashes, the wind takes the plane
    const reach = t >= 54 && t < 62;
    drawChar(ctx, 'pip', { x: 440, y: GY, s: .9, expr: t >= 66 ? 'laugh' : t >= 63.2 ? 'shock' : t >= 58.4 ? 'angry' : reach ? 'focus' : 'happy', look: [1, .2], mouth: talk('pip'), tilt: reach ? .2 : 0,
      hl: [-150, -150], hr: reach ? [220, -200] : [150, -150], held: reach ? (c, a, b) => { c.beginPath(); c.moveTo(b[0], b[1]); c.lineTo(b[0] + 300, b[1] + 80); inkLine(c, 10, '#8a5a3b'); } : null });
    if (t >= 61 && t < 61.8) for (let i = 0; i < 8; i++) { ell(ctx, 700 + (hash(i) - .5) * 200, 820 - hash(i + 2) * 160 * Math.sin(prog(t, 61, 61.8) * Math.PI), 16, 22); inkFill(ctx, '#bfe6ff', 4); }
    pill(ctx, 'HEY, DUCK! 🦆', t, 50.4, 55.0, 420);
    pill(ctx, 'THE WIND! 💨', t, 63.4, 68.4, 400);
    drawBubbles(ctx);
  }

  function treeScene(ctx, t) {
    sky(ctx); grass(ctx);
    rr(ctx, 1040, 300, 80, 470, 16); inkFill(ctx, '#8a5a3b', 8); ell(ctx, 1080, 260, 300, 200); inkFill(ctx, '#2bd47d', 9); ell(ctx, 960, 330, 160, 110); inkFill(ctx, '#25c171', 8);
    const free = t >= 89.4;
    let px = 1180, py = 230, pr = .3;
    if (t < 71.4) { const k = prog(t, 70, 71.4); px = lerp(-100, 1180, k); py = lerp(200, 230, k); }
    if (free) { const k = prog(t, 89.4, 91.0); px = lerp(1180, 900, k); py = lerp(230, 560, k); pr = .3 - k; if (t >= 93.6) { const q = prog(t, 93.6, 97.4); px = lerp(900, 2100, q); py = lerp(560, 120, q); pr = -.4; } }
    plane(ctx, px, py, pr, .9);
    // Pip jumps, can't reach; Bo comes and lifts Pip onto his shoulders; still short; Mochi climbs and knocks it free
    const ride = t >= 79 && t < 93.6;
    const bx = keys(t, [[74, 2100], [75.6, 1000, E.out]]);
    if (t >= 74) drawChar(ctx, 'bo', { x: bx, y: GY, s: .95, expr: t >= 91 ? 'joy' : ride ? (t >= 82 ? 'nervous' : 'focus') : 'happy', look: [0, -.6], mouth: talk('bo'), sweat: t >= 82 && t < 89 ? 1 : 0, hl: ride ? [-120, -440] : [-150, -150], hr: ride ? [120, -440] : [150, -150] });
    const jumpP = t >= 72.6 && t < 73.6 ? Math.sin(prog(t, 72.6, 73.6) * Math.PI) * 200 : 0;
    drawChar(ctx, 'pip', { x: ride ? 1000 : 820, y: ride ? GY - 470 : GY - jumpP, s: ride ? .75 : .9, expr: t >= 94 ? 'shock' : t >= 91 ? 'joy' : ride ? 'focus' : t >= 72 ? 'sad' : 'focus', look: [.4, -.8], mouth: talk('pip'),
      hl: [-150, -200], hr: ride || jumpP ? [200, -400] : [150, -150], noShadow: ride || jumpP > 10 });
    if (t >= 85) { const k = prog(t, 85, 88.4); drawChar(ctx, 'mochi', { x: lerp(1500, 1170, k), y: lerp(GY, 290, k), s: .5, expr: t >= 89 ? 'smug' : 'evil', look: [-1, -.2], noShadow: true, hl: t >= 88.8 && t < 89.6 ? [-160, -40] : [-110, -60], hr: [110, -60] }); }
    pill(ctx, 'TOO HIGH 😩', t, 72.0, 75.0, 380);
    pill(ctx, 'TEAMWORK! 💪', t, 79.4, 84.0, 420);
    drawBubbles(ctx);
  }

  function windScene(ctx, t) {
    // the wind carries the plane all the way home; the brothers run back
    sky(ctx); grass(ctx);
    const pan = (t - S.wind) * 260;
    ctx.save(); ctx.translate(-pan % 1920, 0); for (let i = 0; i < 4; i++) { house(ctx, 300 + i * 960, 300, ['#ffd1a1', '#bde0fe', '#ffe7a3', '#ffd1a1'][i]); } ctx.restore();
    plane(ctx, 1200 + Math.sin(t * 3) * 80, 300 + Math.sin(t * 2) * 60, Math.cos(t * 3) * .2, 1.0);
    for (let i = 0; i < 5; i++) { const k = ((t * .8 + i / 5) % 1); ctx.beginPath(); ctx.moveTo(W - k * W * 1.2, 200 + i * 80); ctx.lineTo(W - k * W * 1.2 + 160, 200 + i * 80); inkLine(ctx, 6, 'rgba(255,255,255,.8)'); }
    drawChar(ctx, 'pip', { x: 820, y: GY, s: .9, expr: t >= 104 ? 'laugh' : 'focus', look: [1, -.4], mouth: talk('pip'), step: t * 6, hl: [-160, -200], hr: [160, -200] });
    drawChar(ctx, 'bo', { x: 400, y: GY, s: .9, expr: 'laugh', look: [1, -.3], mouth: talk('bo'), step: t * 6 + 1, hl: [-160, -200], hr: [160, -200] });
    drawChar(ctx, 'mochi', { x: 1120, y: GY, s: .55, expr: 'happy', look: [1, 0], step: t * 7 });
    speedLines(ctx, 300, GY - 120, -1, t);
    pill(ctx, 'BACK HOME?! 🏠', t, 100.0, 106.0, 460);
    drawBubbles(ctx);
  }

  function homeScene(ctx, t) {
    room(ctx, t, true);
    // Mochi's bed by the desk with the plane in it... and Mochi already asleep on top
    rr(ctx, 760, 820, 280, 90, 40); inkFill(ctx, '#ff9fc6', 8);
    plane(ctx, 900, 820, -.1, .9);
    if (t >= 116) drawChar(ctx, 'mochi', { x: 900, y: 880, s: .55, expr: t >= 119 ? 'smug' : 'sleepy', look: [0, .2], noShadow: true, noFeet: true });
    if (t < 119 && t >= 116) for (let i = 0; i < 2; i++) { const q = ((t - 116) * .5 + i / 2) % 1; emo(ctx, '💤', 980 + q * 80, 680 - q * 120, 40, 0, 1 - q); }
    const ix = keys(t, [[112, -200], [113.6, 480, E.out]]);
    drawChar(ctx, 'pip', { x: ix, y: GY, s: .95, expr: t >= 121 ? 'laugh' : t >= 118 ? 'shock' : 'meh', look: [1, .3], mouth: talk('pip'), sweat: t < 118 ? 1 : 0, step: t < 113.6 ? t * 5 : 0, hl: t >= 121 ? [-200, -330] : [-150, -150], hr: t >= 121 ? [200, -330] : [150, -150] });
    drawChar(ctx, 'bo', { x: keys(t, [[112.6, -200], [114.2, 1300, E.out]]), y: GY, s: .9, expr: t >= 121 ? 'laugh' : 'meh', look: [-1, .3], mouth: talk('bo'), sweat: t < 118 ? 1 : 0, step: t < 114.2 ? t * 5 : 0, hl: [-150, -150], hr: [150, -150] });
    pill(ctx, 'MOCHI GOT HOME FIRST 😹', t, 119.0, 126.0, 700);
    drawBubbles(ctx);
  }

  function fleetScene(ctx, t) {
    if (t < 138) {
      room(ctx, t, true);
      // folding a whole fleet on the desk
      const n = Math.min(6, Math.floor((t - 130) / .9));
      for (let i = 0; i < n; i++) plane(ctx, 260 + i * 70, 610 - (i % 2) * 20, -.2, .55, ['#ff9fc6', '#ffe14d', '#9fdcff', '#7ed957', '#ffb347', '#c9a7ff'][i]);
      drawChar(ctx, 'pip', { x: 560, y: GY, s: .95, expr: t >= 133 ? 'joy' : 'focus', look: [-1, .4], mouth: talk('pip'), hl: [-230, -110 + Math.sin(t * 10) * 20], hr: [-90, -110 - Math.sin(t * 10) * 20] });
      drawChar(ctx, 'bo', { x: 1100, y: GY, s: .9, expr: 'happy', look: [-1, .2], mouth: talk('bo'), hl: [-150, -150], hr: [150, -150] });
      pill(ctx, 'A WHOLE FLEET! ✈️', t, 131.0, 137.6, 560);
    } else {
      // launch contest in the yard
      sky(ctx); grass(ctx);
      for (let i = 0; i < 6; i++) { const x = 300 + i * 300; ctx.beginPath(); ctx.moveTo(x, FY + 20); ctx.lineTo(x, FY + 60); inkLine(ctx, 6, '#fff'); }
      const throws = [[141, 'bo', '#9fdcff', 1700, 'far'], [145, 'pip', '#ff9fc6', 900, 'loop'], [149, 'bo', '#7ed957', 1500, 'far'], [153, 'pip', '#ffe14d', 1800, 'far']];
      for (const [t0, who, col, xEnd, kind] of throws) {
        if (t < t0) continue; const k = Math.min(1, (t - t0) / 3); const sx = who === 'pip' ? 340 : 760;
        let x, y, r;
        if (kind === 'loop' && k < 1) { const a = k * Math.PI * 2; x = sx + 200 + k * 400 + Math.cos(a - Math.PI / 2) * 160; y = 420 + Math.sin(a - Math.PI / 2) * 160; r = a; }
        else { x = lerp(sx, xEnd, k); y = 520 - Math.sin(k * Math.PI) * 300 + k * 330; r = k < .5 ? -.3 : .3; }
        plane(ctx, x, y, r, .8, col);
      }
      const pipThrow = [145, 153].some(x => t >= x - .4 && t < x + .3), boThrow = [141, 149].some(x => t >= x - .4 && t < x + .3);
      drawChar(ctx, 'pip', { x: 340, y: GY, s: .9, expr: t >= 150 ? 'laugh' : 'focus', look: [1, -.4], mouth: talk('pip'), hl: [-150, -150], hr: pipThrow ? [220, -380] : [150, -200] });
      drawChar(ctx, 'bo', { x: 760, y: GY, s: .85, expr: t >= 154 ? 'laugh' : 'focus', look: [1, -.4], mouth: talk('bo'), hl: [-150, -150], hr: boThrow ? [220, -420] : [150, -200] });
      drawChar(ctx, 'mochi', { x: lerp(1050, 1750, (Math.sin(t * .8) + 1) / 2), y: GY, s: .55, expr: 'joy', look: [1, -.5], step: t * 6 });
      pill(ctx, 'LAUNCH CONTEST! 🏆', t, 139.0, 144.6, 560);
      pill(ctx, 'LOOP-DE-LOOP! 🌀', t, 145.6, 149.6, 520);
      if (t >= 156) emo(ctx, '🏆', 1800, 600, 90 * pop(t, 156, .3));
    }
    drawBubbles(ctx);
  }

  function tagScene(ctx, t) {
    sky(ctx); grass(ctx);
    // the last plane comes back like a boomerang; Mochi catches it in her mouth and proudly brings it back
    const k = prog(t, 162.4, 164.4);
    if (t < 164.4) plane(ctx, lerp(2000, 1200, k), lerp(200, 700, k), Math.PI + .3, .8, '#c9a7ff');
    const mx = t < 164.4 ? 1200 : lerp(1200, 900, prog(t, 165.4, 167.4));
    const jumpM = t >= 164 && t < 164.8 ? Math.sin(prog(t, 164, 164.8) * Math.PI) * 220 : 0;
    drawChar(ctx, 'mochi', { x: mx, y: GY - jumpM, s: .65, expr: t >= 164.4 ? 'smug' : 'focus', look: [1, -.6], step: t >= 165.4 && t < 167.4 ? t * 5 : 0, noShadow: jumpM > 10,
      held: t >= 164.4 ? (c) => { c.save(); c.translate(0, -120); plane(c, 20, 0, 0, .6, '#c9a7ff'); c.restore(); } : null });
    drawChar(ctx, 'pip', { x: 620, y: GY, s: .9, expr: t >= 167.6 ? 'laugh' : 'shock', look: [1, -.3], mouth: talk('pip'), hl: t >= 167.6 ? [-200, -330] : [-150, -150], hr: t >= 167.6 ? [200, -330] : [150, -150] });
    drawChar(ctx, 'bo', { x: 240, y: GY, s: .85, expr: t >= 168 ? 'laugh' : 'shock', look: [1, -.3], mouth: talk('bo'), hl: [-150, -150], hr: [150, -150] });
    pill(ctx, 'BEST CATCH 😼', t, 165.0, 175.4, 460);
    drawBubbles(ctx);
  }

  function endCard(ctx, t) {
    bgStripes(ctx, '#3a86ff', '#2f76ee', t);
    for (let i = 0; i < 4; i++) plane(ctx, ((t * 300 + i * 520) % 2300) - 200, 160 + i * 60, 0, .6, ['#ff9fc6', '#ffe14d', '#9fdcff', '#7ed957'][i]);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', S.end + .2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', S.end + 1.0, 360, 80);
    drawBubbles(ctx);
  }

  const SCENES = [[S.room, roomScene], [S.street, streetScene], [S.pond, pondScene], [S.tree, treeScene], [S.wind, windScene], [S.home, homeScene], [S.fleet, fleetScene], [S.tag, tagScene], [S.end, endCard]];
  window.EPISODE = { id: 'lf10', size: 'landscape', title: "Pip's Paper Airplane Flies Away! ✈️", duration: DUR, thumbT: 11.6, lines, sfx, music,
    thumb: { t: 11.6, zoom: { z: 1.3, x: 1000, y: 520 }, text: 'Come back!', textPos: 'tl' },
    draw(ctx, t) {
      let i = 0; while (i + 1 < SCENES.length && t >= SCENES[i + 1][0]) i++;
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake: (t >= 38 && t < 38.3) ? 10 : 0 }, () => SCENES[i][1](ctx, t));
      for (const [tc] of SCENES.slice(1)) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
