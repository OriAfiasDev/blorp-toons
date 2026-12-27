// LF09 — Pip and the New Year's Countdown (original 16:9 long-form episode, ~3:16)
// Cold open: it's New Year's Eve at 8 PM and Pip wants to stay up for the midnight fireworks, but he keeps yawning.
// Big brother Bo makes a stay-awake plan: a dance game, a snack, a homemade banner. Then Bo is the one who falls asleep,
// and Pip has to keep him awake. At 11:59 both of them nod off on the couch... until Mochi knocks a pot lid off the
// shelf. CLANG! They wake up just in time for the countdown and the fireworks. Afterwards the brothers sleep on the
// couch, and Mochi is the only one still awake, in a party hat.
// Value beat (BIBLE rule 7): help each other reach a goal.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 220) => ({ text, x, y, w, h: 160, tx, ty });
  const GY = 900, FY = 760, DUR = 196;
  const S = { open: 0, plan: 30, snack: 60, bo: 90, late: 120, count: 150, after: 175, end: 190 };
  const CX = 1500, CY = 300; // wall clock
  const CON = ['#ff3d5a', '#ffe14d', '#3a86ff', '#2bd47d', '#ff5fa2', '#9b5de5'];

  const lines = [
    L('pip', 0.4, .8, 'joy', B('🎆🕛', 760, 330, 700, 480)), L('pip', 4.0, 1.0, 'meh'), L('pip', 8.4, .5, 'shock'), L('bo', 9.0, .6, 'laugh'),
    L('pip', 11.6, .5, 'focus'), L('pip', 13.0, .5, 'focus'), L('pip', 19.4, .7, 'meh'), L('pip', 26.4, .4, 'shock'), L('bo', 27.0, .7, 'laugh'),
    L('bo', 31.0, .8, 'happy', B('📝💡', 1320, 300, 1240, 450)), L('pip', 33.4, .6, 'joy'), L('pip', 40.0, .6, 'laugh'), L('bo', 44.0, .6, 'laugh'), L('pip', 50.0, .6, 'joy'), L('pip', 55.0, .8, 'meh'),
    L('pip', 62.0, .6, 'happy'), L('bo', 66.0, .6, 'happy'), L('mochi', 71.0, .5, 'purr'), L('pip', 73.4, .6, 'shock'), L('bo', 76.0, .8, 'laugh'), L('pip', 77.0, .8, 'laugh'),
    L('pip', 92.0, .6, 'focus'), L('bo', 97.0, 1.0, 'meh'), L('pip', 103.0, .5, 'shock'), L('pip', 106.0, .6, 'focus'), L('bo', 109.0, .5, 'shock'), L('pip', 112.0, .8, 'laugh'), L('bo', 113.0, .7, 'laugh'),
    L('pip', 122.0, .8, 'meh'), L('bo', 125.0, .9, 'meh'), L('mochi', 136.0, .5, 'evil'), L('pip', 139.2, .5, 'scream'), L('bo', 139.3, .5, 'scream'), L('pip', 142.0, .7, 'shock', B('🕛❗', 760, 330, 700, 480)),
    L('pip', 152.0, .4, 'joy'), L('bo', 156.0, .4, 'joy'), L('pip', 160.4, 1.2, 'laugh'), L('bo', 160.6, 1.2, 'laugh'), L('mochi', 163.0, .6, 'meow'), L('mom', 167.0, .8, 'talk'), L('pip', 169.0, .8, 'joy'),
    L('mochi', 184.0, .6, 'purr'),
    L('pip', 191.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 191.6, .6, 'happy'), L('mochi', 192.2, .6, 'meow'),
  ];
  const sfx = [
    { t: 0.1, name: 'pop' }, { t: .5, name: 'boing', p: 1.2 }, { t: 1.0, name: 'sparkle' }, { t: 4.0, name: 'bloop_down', p: .8 }, { t: 6.4, name: 'heartbeat', p: .6 }, { t: 8.2, name: 'honk' }, { t: 8.4, name: 'boing', p: .6 },
    ...[11.2, 11.8, 12.4, 13.0, 13.6].map(t => ({ t, name: 'boing', p: 1.3 })), { t: 15.0, name: 'rewind' }, { t: 16.6, name: 'tick' }, { t: 19.0, name: 'bloop_down' }, { t: 22.0, name: 'heartbeat', p: .5 }, { t: 24.4, name: 'thud', p: .8 }, { t: 26.2, name: 'honk' }, { t: 26.4, name: 'boing', p: .5 },
    { t: 29.8, name: 'whoosh' }, { t: 31.0, name: 'scribble' }, { t: 32.4, name: 'scribble' }, { t: 33.6, name: 'ding' }, ...Array.from({ length: 10 }, (_, i) => ({ t: 37 + i * .8, name: i % 2 ? 'stamp' : 'boing', p: 1.1 })), { t: 46.0, name: 'sparkle' }, { t: 50.0, name: 'rewind' }, { t: 55.0, name: 'bloop_down' },
    { t: 59.8, name: 'whoosh' }, { t: 62.0, name: 'pop' }, ...[63.0, 63.4, 63.8, 64.2, 64.6].map(t => ({ t, name: 'pop', p: 1.4 })), { t: 68.0, name: 'tiptoe' }, { t: 71.0, name: 'gulp' }, { t: 71.6, name: 'gulp', p: 1.2 }, { t: 73.4, name: 'boing', p: .6 }, { t: 76.0, name: 'rimshot' }, { t: 80.0, name: 'rewind' },
    { t: 89.8, name: 'whoosh' }, { t: 91.0, name: 'scribble' }, { t: 93.0, name: 'scribble' }, { t: 95.0, name: 'zip' }, { t: 97.0, name: 'bloop_down' }, { t: 100.0, name: 'heartbeat', p: .5 }, { t: 103.0, name: 'ding', p: .7 }, ...[105.4, 106.0, 106.6].map(t => ({ t, name: 'boing', p: 1.4 })), { t: 108.8, name: 'honk' }, { t: 109.0, name: 'boing', p: .5 }, { t: 112.0, name: 'rimshot' }, { t: 116.0, name: 'rewind' },
    { t: 119.8, name: 'whoosh' }, { t: 124.0, name: 'heartbeat', p: .4 }, { t: 128.0, name: 'tick' }, { t: 130.0, name: 'tick' }, { t: 132.0, name: 'tick' }, { t: 134.0, name: 'tiptoe' }, { t: 136.2, name: 'creak' }, { t: 138.6, name: 'whoosh', p: .7 }, { t: 139.0, name: 'crash' }, { t: 139.1, name: 'slam' }, { t: 142.0, name: 'ding' },
    { t: 149.8, name: 'whoosh' }, ...Array.from({ length: 10 }, (_, i) => ({ t: 150.4 + i * .9, name: 'tick', p: 1 + i * .05 })), { t: 159.6, name: 'drumroll', dur: .6 }, { t: 160.4, name: 'crash' }, { t: 160.5, name: 'sparkle' }, ...[161.0, 162.0, 163.0, 164.0, 165.0].map(t => ({ t, name: 'pop', p: .6 })), { t: 167.0, name: 'magic' },
    { t: 174.8, name: 'whoosh' }, { t: 177.0, name: 'heartbeat', p: .4 }, { t: 182.0, name: 'tiptoe' }, { t: 184.6, name: 'honk', p: 1.4 }, { t: 185.4, name: 'rimshot' },
    { t: 189.8, name: 'whoosh' }, { t: 190.4, name: 'sparkle' }, { t: 194.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 120, seed: 909, sections: [
    { t0: 0, t1: S.plan, gain: .85 }, { t0: S.plan, t1: S.snack, tempo: 1.15, gain: .9 }, { t0: S.snack, t1: S.bo, style: 'quirky', gain: .75 }, { t0: S.bo, t1: S.late, gain: .8 },
    { t0: S.late, t1: 138.8, style: 'sneaky', gain: .35 }, { t0: 138.8, t1: S.count, gain: .8 }, { t0: S.count, t1: 160.4, style: 'sneaky', gain: .5 }, { t0: 160.4, t1: S.after, tempo: 1.2, gain: 1 },
    { t0: S.after, t1: S.end, style: 'sneaky', gain: .4 }, { t0: S.end, t1: DUR, gain: .9 }] };

  // ---------- helpers ----------
  const clockAt = t => keys(t, [[0, 480], [14.4, 480], [16.6, 540, E.out], [S.plan, 560], [50, 560], [52, 600, E.out], [S.snack, 610], [80, 610], [82, 640, E.out], [S.bo, 660], [116, 660], [118, 690, E.out], [S.late, 705], [132, 719, E.out], [S.count, 719.5], [160.4, 720]]);
  function room(ctx, t, o = {}) {
    bgRoom(ctx, { wall: '#3b3a7a', wall2: '#34336e', floor: '#7a5a46', floorY: FY, window: 420, night: true });
    if (o.fire) { ctx.save(); rr(ctx, 236, 356, 368, 328, 14); ctx.clip(); for (let i = 0; i < 5; i++) { const k = ((t * .7 + i / 5) % 1); burst(ctx, 280 + hash(i) * 280, 560 - k * 140, 30 + k * 110, CON[i % 6], 10); } ctx.restore(); }
    clock(ctx, CX, CY, 100, clockAt(t));
    if (o.banner) { const p = Math.min(1, o.banner); ctx.save(); ctx.translate(960, 150); ctx.scale(p, p); for (let i = 0; i < 12; i++) { const x = -440 + i * 80; ctx.beginPath(); ctx.moveTo(x - 36, -40); ctx.lineTo(x + 36, -40); ctx.lineTo(x, 40); ctx.closePath(); inkFill(ctx, CON[i % 6], 5); } txt(ctx, 'HAPPY NEW YEAR', 0, 100, 54, { stroke: 9, col: '#ffe14d' }); ctx.restore(); }
  }
  function couchBack(ctx) { rr(ctx, 620, 560, 680, 240, 50); inkFill(ctx, '#e85d75', 10); for (const s of [-1, 1]) { rr(ctx, 960 + s * 340 - 50, 640, 100, 240, 40); inkFill(ctx, '#d14c64', 9); } }
  function couchFront(ctx) { rr(ctx, 660, 830, 600, 90, 36); inkFill(ctx, '#d14c64', 9); }
  function hat(c, y, col) { c.save(); c.translate(0, y); c.beginPath(); c.moveTo(-48, 40); c.lineTo(0, -100); c.lineTo(48, 40); c.closePath(); inkFill(c, col, 7); ell(c, 0, -100, 15, 15); inkFill(c, '#fff', 5); c.restore(); }
  function zzz(ctx, t, x, y, t0) { for (let i = 0; i < 2; i++) { const k = ((t - t0) * .5 + i / 2) % 1; emo(ctx, '💤', x + k * 90, y - k * 140, 46, 0, 1 - k); } }
  function horn(c, a, len) { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(a[0] - len, a[1] - 10); inkLine(c, 16, '#ff3d5a'); ell(c, a[0] - len, a[1] - 10, 14, 18); inkFill(c, '#ffe14d', 5); }
  function pill(ctx, text, t, t0, t1, w) { if (t < t0 || t >= t1) return; const p = pop(t, t0, .3); ctx.save(); ctx.translate(W / 2, 420); ctx.scale(p, p); ctx.rotate(-.03); rr(ctx, -w / 2, -54, w, 108, 30); inkFill(ctx, '#2b2842', 8); txt(ctx, text, 0, 4, 56, { stroke: 10 }); ctx.restore(); }
  function confetti(ctx, t, t0, n, seed) { for (let i = 0; i < n; i++) { const k = Math.min(1, (t - t0) * (.4 + hash(i + seed) * .4)); if (k <= 0) continue; const x = 80 + hash(i * 3 + seed) * 1760, y = lerp(-40, 760 + hash(i + 7) * 280, k); ctx.save(); ctx.translate(x + Math.sin(t * 4 + i) * 20 * (1 - k), y); ctx.rotate(t * 3 + i); rr(ctx, -12, -6, 24, 12, 3); ctx.fillStyle = CON[i % 6]; ctx.fill(); ctx.restore(); } }

  // ---------- scenes ----------
  function openScene(ctx, t) {
    room(ctx, t);
    // Pip bounces with excitement, then the yawns start; Bo keeps waking him up
    const droop = t >= 6.0 && t < 8.2, jacks = t >= 11.0 && t < 14.2, flop = t >= 23.0 && t < 26.2;
    const pipY = GY - (t < 3 ? Math.abs(Math.sin(t * 6)) * 60 : 0) - (jacks ? Math.abs(Math.sin(t * 5)) * 80 : 0);
    const expr = t < 3.6 ? 'joy' : t < 6 ? 'meh' : droop ? 'sleepy' : t < 9 ? 'shock' : jacks ? 'focus' : t < 18 ? 'happy' : t < 23 ? 'meh' : flop ? 'sleepy' : 'shock';
    drawChar(ctx, 'pip', { x: 760, y: pipY, s: 1.0, expr, look: t >= 14.4 && t < 17 ? [1, -.6] : [0, 0], mouth: talk('pip'), tilt: flop ? .6 : (droop ? .2 : 0),
      hl: jacks ? [-200, Math.sin(t * 10) > 0 ? -380 : -120] : (t < 3 ? [-180, -340] : [-150, -150]), hr: jacks ? [200, Math.sin(t * 10) > 0 ? -380 : -120] : (t < 3 ? [180, -340] : [150, -150]),
      held: (c) => hat(c, -330, '#ffe14d') });
    if (t >= 4.0 && t < 5.2) emo(ctx, '🥱', 900, 560, 80);
    if (droop || flop) zzz(ctx, t, 860, 560, droop ? 6 : 23);
    // Bo comes in with a party horn at 7.4 and again at 25.4
    const bx = keys(t, [[7.0, 2200], [7.8, 1120, E.out], [10.4, 1120], [11.0, 2200], [25.0, 2200], [25.8, 1120, E.out]]);
    if (bx < 2100) drawChar(ctx, 'bo', { x: bx, y: GY, s: .95, expr: (t >= 8.6 && t < 10.4) || t >= 26.6 ? 'laugh' : 'smug', look: [-1, 0], mouth: talk('bo'), hl: [-170, -230], hr: [150, -150], held: (c, a) => horn(c, a, (t >= 8.2 && t < 8.8) || (t >= 26.2 && t < 26.8) ? 180 : 90) });
    if (t >= 8.2 && t < 8.6) mark(ctx, '!', 760, 420, 110, 8.2, '#ffe14d', .2);
    if (t >= 14.4 && t < 17.2) emo(ctx, '😮', 1500, 470, 70);
    // Mochi asleep in a basket makes Pip yawn again
    rr(ctx, 280, 830, 240, 90, 40); inkFill(ctx, '#c97f45', 8);
    drawChar(ctx, 'mochi', { x: 400, y: 880, s: .55, expr: 'sleepy', look: [0, 0], noShadow: true, noFeet: true });
    rr(ctx, 280, 860, 240, 60, 30); inkFill(ctx, '#e39b5c', 8);
    zzz(ctx, t, 470, 700, 0);
    if (t >= 1.0 && t < 3.4) label(ctx, "Pip and the New Year's Countdown 🎆", 960, 80, '#9b5de5', 1.0, 54);
    pill(ctx, 'STAY UP TILL 12! 🕛', t, 3.6, 7.0, 560);
    pill(ctx, 'ONLY 9 PM?! 😩', t, 16.8, 21.0, 460);
    drawBubbles(ctx);
  }

  function planScene(ctx, t) {
    room(ctx, t);
    // Bo writes the plan on a big paper, then the dance game: both dance on light-up tiles
    const dancing = t >= 36.6 && t < 49;
    for (let i = 0; i < 4; i++) { const on = dancing && Math.floor(t * 2.5 + i) % 4 === 0; rr(ctx, 560 + i * 200, 900, 180, 60, 10); inkFill(ctx, on ? CON[i] : '#5a4a7a', 6); }
    if (t < 36.6) { rr(ctx, 1180, 360, 300, 380, 12); inkFill(ctx, '#fff8e8', 8); ['🕺', '🍿', '🎉'].forEach((e, i) => { if (t >= 31 + i * .9) { emo(ctx, e, 1260, 450 + i * 100, 60); ctx.beginPath(); ctx.moveTo(1310, 450 + i * 100); ctx.lineTo(1430, 450 + i * 100); inkLine(ctx, 6, '#8a5a3b'); } }); }
    const beat = Math.floor(t * 2.5) % 4;
    drawChar(ctx, 'pip', { x: dancing ? 760 + Math.sin(t * 4) * 60 : 760, y: GY - (dancing ? Math.abs(Math.sin(t * 5)) * 60 : 0), s: .95, expr: t >= 55 ? 'meh' : t >= 50 && t < 53 ? 'shock' : dancing ? 'laugh' : 'happy', look: dancing ? [Math.sin(t * 4) > 0 ? 1 : -1, -.2] : [1, -.2], mouth: talk('pip'),
      tilt: dancing ? Math.sin(t * 5) * .15 : 0, hl: dancing ? [[-200, -360], [-200, -120], [-120, -380], [-220, -200]][beat] : [-150, -150], hr: dancing ? [[200, -120], [200, -360], [220, -200], [120, -380]][(beat + 1) % 4] : [150, -150], held: (c) => hat(c, -330, '#ffe14d') });
    drawChar(ctx, 'bo', { x: dancing ? 1180 + Math.sin(t * 4 + 1) * 50 : 1040, y: GY - (dancing ? Math.abs(Math.sin(t * 5 + 1)) * 50 : 0), s: .9, expr: dancing ? 'laugh' : 'happy', look: dancing ? [-1, -.2] : [1, -.2], mouth: talk('bo'),
      tilt: dancing ? Math.sin(t * 5 + 1) * .15 : 0, hl: dancing ? [[-200, -120], [-200, -380], [-220, -200], [-120, -400]][beat] : [-150, -150], hr: dancing ? [[200, -380], [200, -120], [120, -400], [220, -200]][beat] : (t < 34 ? [200, -280] : [150, -150]),
      held: t < 34 ? (c, a, b) => { c.beginPath(); c.moveTo(b[0], b[1]); c.lineTo(b[0] + 30, b[1] - 70); inkLine(c, 10, '#3a86ff'); } : null });
    if (dancing) for (let i = 0; i < 3; i++) emo(ctx, '🎵', 600 + i * 300, 560 - ((t * 1.2 + i * .3) % 1) * 160, 50);
    if (t >= 50 && t < 52.6) emo(ctx, '😮', 1500, 470, 70);
    if (t >= 55) zzz(ctx, t, 860, 560, 55);
    pill(ctx, 'THE PLAN 📝', t, 31.2, 35.6, 400);
    pill(ctx, 'DANCE BREAK! 🕺', t, 38.0, 44.0, 520);
    drawBubbles(ctx);
  }

  function snackScene(ctx, t) {
    room(ctx, t);
    // popcorn on a little table; Mochi sneaks in and eats it
    rr(ctx, 840, 760, 240, 30, 10); inkFill(ctx, '#e39b5c', 8); for (const s of [-1, 1]) { rr(ctx, 960 + s * 100 - 10, 790, 20, 110, 6); inkFill(ctx, '#c97f45', 6); }
    const left = t < 69 ? 1 : Math.max(0, 1 - (t - 69) / 3);
    rr(ctx, 900, 680, 120, 90, [10, 10, 30, 30]); inkFill(ctx, '#ff3d5a', 7); for (let i = 0; i < Math.round(left * 9); i++) { ell(ctx, 920 + (i % 5) * 20, 670 - Math.floor(i / 5) * 20, 16, 14); inkFill(ctx, '#fff6c9', 3); }
    if (t >= 62 && t < 65) for (let i = 0; i < 6; i++) { const k = ((t - 62) * 1.4 + i / 6) % 1; ell(ctx, 960 + Math.cos(i) * 120 * k, 660 - k * 160 + k * k * 120, 14, 12); inkFill(ctx, '#fff6c9', 3); }
    const mx = t < 67 ? -200 : t < 68.6 ? lerp(-200, 960, prog(t, 67, 68.6)) : 960;
    const my = t < 67.8 ? GY : t < 68.6 ? lerp(GY, 760, prog(t, 67.8, 68.6)) - Math.sin(prog(t, 67.8, 68.6) * Math.PI) * 100 : 760;
    if (t >= 67) drawChar(ctx, 'mochi', { x: mx, y: my, s: .55, expr: t >= 73 ? 'smug' : t >= 69 ? 'joy' : 'evil', look: [1, .3], noShadow: my < GY, step: t < 68.6 ? t * 5 : 0, hl: t >= 69 && t < 72 ? [80, -100 + Math.sin(t * 12) * 20] : [-110, -60], hr: [110, -60] });
    const noticed = t >= 73.2;
    drawChar(ctx, 'pip', { x: 560, y: GY, s: .95, expr: t >= 80 ? 'meh' : t >= 76.8 ? 'laugh' : noticed ? 'shock' : 'happy', look: noticed ? [1, .2] : [-1, 0], mouth: talk('pip'), hl: t >= 76.8 && t < 80 ? [-200, -330] : [-150, -150], hr: t >= 76.8 && t < 80 ? [200, -330] : [150, -150], held: (c) => hat(c, -330, '#ffe14d') });
    drawChar(ctx, 'bo', { x: 1400, y: GY, s: .9, expr: t >= 76 ? 'laugh' : noticed ? 'shock' : 'happy', look: noticed ? [-1, .2] : [1, 0], mouth: talk('bo'), hl: [-150, -150], hr: [150, -150] });
    if (t >= 80) zzz(ctx, t, 660, 560, 80);
    pill(ctx, 'SNACK TIME 🍿', t, 61.0, 66.0, 460);
    pill(ctx, 'MOCHI! 😹', t, 73.6, 79.0, 320);
    drawBubbles(ctx);
  }

  function boScene(ctx, t) {
    room(ctx, t, { banner: t >= 95 ? E.back(prog(t, 95, 95.6)) : 0 });
    // they make the banner, then Bo is the sleepy one; Pip tickles him awake
    const sleepy = t >= 97 && t < 108.8, tickle = t >= 105 && t < 108.8;
    drawChar(ctx, 'bo', { x: 1160, y: GY, s: .9, expr: t >= 112.8 ? 'laugh' : t >= 108.8 ? 'shock' : sleepy ? 'sleepy' : 'focus', look: [-1, .2], mouth: talk('bo'), tilt: sleepy ? .25 : 0, hl: [-150, -150], hr: [150, -150] });
    if (sleepy) zzz(ctx, t, 1260, 520, 97);
    drawChar(ctx, 'pip', { x: tickle ? 960 : 720, y: GY, s: .95, expr: t >= 112 ? 'laugh' : tickle ? 'smug' : t >= 103 ? 'shock' : 'focus', look: [1, -.1], mouth: talk('pip'),
      hl: tickle ? [150, -80 + Math.sin(t * 20) * 20] : (t < 95 ? [-160, -260] : [-150, -150]), hr: tickle ? [220, -60 - Math.sin(t * 20) * 20] : (t < 95 ? [160, -260] : [150, -150]), held: (c) => hat(c, -330, '#ffe14d') });
    if (t < 95) for (let i = 0; i < 3; i++) emo(ctx, ['✂️', '🖍️', '⭐'][i], 840 + i * 120, 600 + Math.sin(t * 6 + i) * 20, 50);
    if (t >= 108.8 && t < 109.4) burst(ctx, 1160, 560, 120 * pop(t, 108.8, .15), '#ffe14d', 9);
    pill(ctx, "BO'S TURN 😴", t, 98.0, 103.0, 420);
    pill(ctx, 'TICKLE ATTACK! 🤭', t, 105.2, 109.0, 560);
    drawBubbles(ctx);
  }

  function lateScene(ctx, t) {
    room(ctx, t, { banner: 1 });
    couchBack(ctx);
    const asleep = t >= 124 && t < 139, woke = t >= 139;
    drawChar(ctx, 'pip', { x: 780, y: 850, s: .9, noFeet: true, expr: woke ? (t >= 142 ? 'shock' : 'scream') : asleep ? 'sleepy' : 'meh', look: woke ? [1, -.4] : [0, .3], mouth: talk('pip'), tilt: asleep ? -.35 : 0, hl: woke ? [-200, -330] : [-120, -60], hr: woke ? [200, -330] : [120, -60], held: (c) => { c.save(); c.rotate(asleep ? .15 : 0); hat(c, -320, '#ffe14d'); c.restore(); } });
    drawChar(ctx, 'bo', { x: 1140, y: 860, s: .85, noFeet: true, expr: woke ? (t >= 142 ? 'shock' : 'scream') : asleep ? 'sleepy' : 'meh', look: woke ? [1, -.4] : [0, .3], mouth: talk('bo'), tilt: asleep ? .35 : 0, hl: woke ? [-200, -380] : [-120, -60], hr: woke ? [200, -380] : [120, -60] });
    couchFront(ctx);
    if (asleep) { zzz(ctx, t, 640, 500, 124); zzz(ctx, t, 1280, 480, 124.6); }
    // Mochi walks along the shelf under the clock and knocks a pot lid down
    rr(ctx, 1300, 470, 420, 24, 8); inkFill(ctx, '#c97f45', 6);
    const mx = t < 134 ? 1760 : t < 136.4 ? lerp(1760, 1560, prog(t, 134, 136.4)) : 1560;
    drawChar(ctx, 'mochi', { x: mx, y: 470, s: .45, expr: t >= 137 ? 'smug' : 'evil', look: [-1, .3], noShadow: true, step: t >= 134 && t < 136.4 ? t * 5 : 0, hl: t >= 136.4 && t < 137.2 ? [-160, -30] : [-100, -40], hr: [100, -40] });
    const lidT = prog(t, 137.0, 139.0);
    if (lidT < 1) { ctx.save(); ctx.translate(lerp(1430, 1380, lidT), lerp(450, 860, lidT * lidT)); ctx.rotate(lidT * 9); ell(ctx, 0, 0, 60, 16); inkFill(ctx, '#9aa4b1', 7); ell(ctx, 0, -12, 14, 10); inkFill(ctx, '#2b2842', 4); ctx.restore(); }
    else { ell(ctx, 1380, 900, 60, 16); inkFill(ctx, '#9aa4b1', 7); }
    if (t >= 139 && t < 139.6) burst(ctx, 1380, 880, 160 * pop(t, 139, .15), '#ffe14d', 12);
    if (t >= 139 && t < 140.2) txt(ctx, 'CLANG!', 1380, 700, 80, { stroke: 12, col: '#ffe14d' });
    pill(ctx, '11:59... 😴', t, 128.0, 134.0, 360);
    pill(ctx, 'ONE MINUTE LEFT! ⏰', t, 142.4, 149.6, 600);
    drawBubbles(ctx);
  }

  function countScene(ctx, t) {
    const boom = t >= 160.4;
    room(ctx, t, { banner: 1, fire: boom });
    // 10...1 in big numbers, then fireworks, confetti and Mom's shadow with a hug
    if (!boom) { const n = 10 - Math.floor((t - 150.4) / .9); if (t >= 150.4 && n >= 1) { const f = ((t - 150.4) / .9) % 1, p = 1 + .3 * (1 - Math.min(1, f * 4)); ctx.save(); ctx.translate(960, 420); ctx.scale(p, p); txt(ctx, String(n), 0, 0, 220, { stroke: 18, col: n <= 3 ? '#ff3d5a' : '#ffe14d' }); ctx.restore(); } }
    else { confetti(ctx, t, 160.4, 70, 9); txt(ctx, '2027! 🎉', 1560, 620, 110, { stroke: 14, col: '#ffe14d' }); }
    const jump = boom ? Math.abs(Math.sin((t - 160.4) * 4)) * 90 * Math.max(0, 1 - (t - 160.4) / 5) : 0;
    drawChar(ctx, 'pip', { x: 720, y: GY - jump, s: 1.0, expr: boom ? 'laugh' : 'focus', look: [0, -.4], mouth: talk('pip'), hl: boom ? [-200, -360] : [-150, -150], hr: boom ? [200, -360] : [150, -150], held: (c) => hat(c, -330, '#ffe14d') });
    drawChar(ctx, 'bo', { x: 1150, y: GY - jump * .8, s: .95, expr: boom ? 'laugh' : 'focus', look: [0, -.4], mouth: talk('bo'), hl: boom ? [-200, -400] : [-150, -150], hr: boom ? [200, -400] : [150, -150], held: (c) => hat(c, -450, '#3a86ff') });
    drawChar(ctx, 'mochi', { x: 960, y: GY, s: .6, expr: boom ? 'joy' : 'happy', look: [0, -.4], hl: boom ? [-140, -260] : [-110, -60], hr: boom ? [140, -260] : [110, -60] });
    if (t >= 166.4) drawChar(ctx, 'mom', { x: 1700, y: keys(t, [[166.4, 1500], [167.0, 1080, E.out]]), s: .7, look: [-1, .2] });
    if (t >= 168.4) for (let i = 0; i < 3; i++) { const k = ((t * .8 + i / 3) % 1); emo(ctx, '💛', 1500 + (i - 1) * 70, 560 - k * 160, 46, 0, 1 - k); }
    drawBubbles(ctx);
  }

  function afterScene(ctx, t) {
    room(ctx, t, { banner: 1 });
    couchBack(ctx);
    drawChar(ctx, 'pip', { x: 780, y: 850, s: .9, noFeet: true, expr: 'sleepy', look: [0, .3], tilt: -.35, hl: [-120, -60], hr: [120, -60] });
    drawChar(ctx, 'bo', { x: 1140, y: 860, s: .85, noFeet: true, expr: 'sleepy', look: [0, .3], tilt: .35, hl: [-120, -60], hr: [120, -60] });
    couchFront(ctx);
    zzz(ctx, t, 640, 500, 175); zzz(ctx, t, 1280, 480, 175.6);
    confetti(ctx, 200, 160.4, 40, 9);
    // Mochi wide awake in a party hat, blows a party horn very quietly
    const mx = keys(t, [[180, 2100], [182.4, 1460, E.out]]);
    drawChar(ctx, 'mochi', { x: mx, y: GY, s: .65, expr: t >= 184.4 ? 'smug' : 'joy', look: [-1, -.2], step: t < 182.4 ? t * 5 : 0, hl: [-150, -170], hr: [120, -60],
      held: (c, a) => { hat(c, -300, '#ff5fa2'); horn(c, a, t >= 184.6 && t < 185.2 ? 140 : 70); } });
    pill(ctx, 'STILL AWAKE: MOCHI 😼', t, 182.8, 189.6, 640);
    drawBubbles(ctx);
  }

  function endCard(ctx, t) {
    bgStripes(ctx, '#9b5de5', '#8a4fd4', t);
    for (let i = 0; i < 5; i++) { const k = ((t * .7 + i / 5) % 1); burst(ctx, 200 + hash(i) * 1500, 300 + hash(i + 3) * 300, 30 + k * 100, CON[i % 6], 10); }
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40], held: (c) => hat(c, -330, '#ffe14d') });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', S.end + .2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', S.end + 1.0, 360, 80);
    drawBubbles(ctx);
  }

  const SCENES = [[S.open, openScene], [S.plan, planScene], [S.snack, snackScene], [S.bo, boScene], [S.late, lateScene], [S.count, countScene], [S.after, afterScene], [S.end, endCard]];
  window.EPISODE = { id: 'lf09', size: 'landscape', title: "Pip and the New Year's Countdown", duration: DUR, thumbT: 161.6, lines, sfx, music,
    thumb: { t: 161.6, zoom: { z: 1.4, x: 960, y: 560 }, text: 'Midnight!', textPos: 'tl' },
    draw(ctx, t) {
      let i = 0; while (i + 1 < SCENES.length && t >= SCENES[i + 1][0]) i++;
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake: (t >= 139 && t < 139.4) ? 16 : (t >= 160.4 && t < 160.8 ? 10 : 0) }, () => SCENES[i][1](ctx, t));
      for (const [tc] of SCENES.slice(1)) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
