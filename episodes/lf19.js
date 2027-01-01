// LF19 — Pip and the Balloon Rocket Race (original 16:9 long-form episode, L1, series-style title, ~3:00, genre: science)
// Pip's Science, first weekly test (RUNBOOK 5d 1e): a safe kitchen-table experiment, a balloon rocket on a string.
// Cold open: Pip lets go of a balloon and it zooms around the room and bonks Bo; Pip gets an idea. He and Bo each
// stretch a string across the living room, tape a balloon to a straw and race. Bo wins; Pip's little balloon goes pff.
// Pip blows up a GIANT balloon, it shoots off, loops around the room, chases Mochi and heads straight for Mom's shadow
// in the doorway, then runs out of air at her feet. The brothers test and improve (tighter string, a middle-size
// balloon), the final race is a photo finish, and Mochi gets a mini rocket of her own with a toy mouse on it.
// Value beat (BIBLE rule 7): test, change one thing, test again; bigger is not always better.
(function () {
  const L = (who, t, dur, mood, bubble) => ({ who, t, dur, mood, bubble });
  const B = (text, x, y, tx, ty, w = 220) => ({ text, x, y, w, h: 160, tx, ty });
  const GY = 900, FY = 760, DUR = 180;
  const S = { open: 0, build: 20, race: 42, giant: 64, fly: 86, test: 108, final: 128, party: 148, end: 174 };
  const BCOL = { pip: '#ff3d5a', bo: '#3a86ff', giant: '#ff9f1c', mid: '#2bd47d', mochi: '#ff5fa2' };

  const lines = [
    L('pip', 0.4, .6, 'happy'), L('pip', 2.6, .5, 'shock'), L('bo', 5.6, .5, 'shock'), L('pip', 7.0, .6, 'laugh'), L('pip', 10.4, .8, 'joy', B('💡🎈🚀', 700, 320, 640, 480)), L('bo', 14.0, .6, 'question'),
    L('pip', 24.0, .6, 'focus'), L('bo', 30.0, .6, 'happy'), L('mochi', 34.0, .5, 'meow'), L('pip', 38.0, .7, 'joy'),
    L('bo', 44.0, .6, 'focus'), L('bo', 50.4, .8, 'joy'), L('pip', 52.4, .6, 'sad'), L('bo', 56.0, .7, 'laugh'), L('pip', 60.0, .6, 'angry'),
    L('pip', 66.0, .7, 'evil'), L('bo', 72.0, .6, 'nervous'), L('pip', 78.0, .8, 'laugh'), L('mochi', 82.0, .5, 'meow'),
    L('pip', 88.6, .5, 'focus'), L('pip', 90.4, .8, 'scream'), L('bo', 91.0, .8, 'scream'), L('mochi', 95.0, .6, 'angry'), L('mom', 101.0, .8, 'talk'), L('pip', 104.0, .6, 'nervous'),
    L('bo', 110.0, .6, 'question'), L('pip', 114.0, .6, 'focus'), L('bo', 119.0, .6, 'happy'), L('pip', 123.0, .7, 'joy'),
    L('pip', 131.0, .5, 'focus'), L('bo', 131.2, .5, 'focus'), L('pip', 139.6, .8, 'shock'), L('bo', 140.0, .8, 'shock'), L('pip', 143.0, 1.0, 'laugh'), L('bo', 143.4, 1.0, 'laugh'),
    L('pip', 150.0, .7, 'happy', B('🎈🤝', 640, 330, 700, 480)), L('mochi', 156.0, .6, 'meow'), L('mochi', 162.0, .6, 'purr'), L('pip', 166.0, .9, 'laugh'), L('bo', 166.4, .9, 'laugh'),
    L('pip', 175.0, .8, 'happy', B('👋', 1300, 520, 1120, 660, 180)), L('bo', 175.6, .6, 'happy'), L('mochi', 176.2, .6, 'meow'),
  ];
  const PFF = (t, p = 1, dur) => ({ t, name: 'bloop_down', p, ...(dur ? { dur } : {}) });
  const sfx = [
    { t: 0.2, name: 'bloop_up' }, { t: 2.4, name: 'zip', p: 1.4 }, PFF(2.6, 1.5), { t: 3.4, name: 'whoosh', p: 1.6 }, { t: 4.4, name: 'whoosh', p: 1.5 }, { t: 5.4, name: 'boing', p: 1.4 }, { t: 7.0, name: 'rimshot' }, { t: 10.2, name: 'ding' }, { t: 10.4, name: 'sparkle' },
    { t: 19.8, name: 'whoosh' }, { t: 23.0, name: 'zip' }, { t: 26.0, name: 'scribble', p: 1.3 }, { t: 28.0, name: 'bloop_up', p: .9 }, { t: 31.0, name: 'zip', p: .9 }, { t: 33.0, name: 'bloop_up', p: .8 }, { t: 38.0, name: 'magic' },
    { t: 41.8, name: 'whoosh' }, ...[45, 46, 47].map((t, i) => ({ t, name: 'tick', p: 1 + i * .1 })), { t: 48.0, name: 'zoom' }, PFF(48.1, 1.2), { t: 48.2, name: 'bloop_down', p: .6 }, { t: 50.2, name: 'ding' }, { t: 52.4, name: 'trombone', p: 1.3 },
    { t: 63.8, name: 'whoosh' }, ...Array.from({ length: 8 }, (_, i) => ({ t: 67 + i * 1.2, name: 'bloop_up', p: .9 - i * .06 })), { t: 78.0, name: 'rimshot' }, { t: 82.0, name: 'creak', p: 1.5 },
    { t: 85.8, name: 'whoosh' }, { t: 87.0, name: 'drumroll', dur: 1.4 }, { t: 88.6, name: 'zoom' }, PFF(88.7, .6, 2), { t: 90.0, name: 'whoosh', p: .8 }, { t: 91.4, name: 'crash', p: 1.4 }, { t: 93.0, name: 'whoosh', p: .9 }, { t: 95.0, name: 'zip', p: 1.5 }, { t: 97.0, name: 'whoosh', p: 1 },
    { t: 99.6, name: 'heartbeat' }, PFF(101.6, 1.6), { t: 102.0, name: 'thud', p: 1.4 }, { t: 103.0, name: 'creak' },
    { t: 107.8, name: 'whoosh' }, { t: 112.0, name: 'scribble' }, { t: 115.0, name: 'zip', p: 1.3 }, { t: 117.0, name: 'bloop_up' }, { t: 118.6, name: 'zoom', p: 1.2 }, { t: 122.0, name: 'ding' }, { t: 123.0, name: 'sparkle' },
    { t: 127.8, name: 'whoosh' }, ...[132, 133, 134].map((t, i) => ({ t, name: 'tick', p: 1 + i * .1 })), { t: 135.0, name: 'zoom' }, { t: 135.2, name: 'zoom', p: 1.1 }, { t: 139.0, name: 'drumroll', dur: .5 }, { t: 139.6, name: 'ding', p: 1.3 }, { t: 140.0, name: 'sparkle' }, { t: 143.0, name: 'rimshot' },
    { t: 147.8, name: 'whoosh' }, { t: 154.0, name: 'bloop_up', p: 1.4 }, { t: 157.0, name: 'zoom', p: 1.5 }, { t: 157.2, name: 'tiptoe', p: 1.5 }, { t: 161.0, name: 'boing' }, { t: 166.0, name: 'rimshot' },
    { t: 173.8, name: 'whoosh' }, { t: 174.4, name: 'sparkle' }, { t: 178.6, name: 'rimshot' },
  ];
  const music = { style: 'bouncy', bpm: 118, seed: 1919, sections: [
    { t0: 0, t1: S.build, gain: .85 }, { t0: S.build, t1: S.race, style: 'quirky', gain: .75 }, { t0: S.race, t1: S.giant, gain: .9 }, { t0: S.giant, t1: S.fly, style: 'sneaky', gain: .6 },
    { t0: S.fly, t1: S.test, tempo: 1.3, gain: .95 }, { t0: S.test, t1: S.final, style: 'quirky', gain: .75 }, { t0: S.final, t1: DUR, gain: .9 }] };

  // ---------- helpers ----------
  function room(ctx, t, o = {}) {
    bgRoom(ctx, { wall: '#bde0fe', wall2: '#acd3f7', floor: '#c98a5b', floorY: FY, window: 960, door: o.door });
    // a chair on the left and a bookshelf on the right hold the strings
    rr(ctx, 80, 560, 160, 30, 8); inkFill(ctx, '#e76f51', 6); for (const x of [90, 220]) { rr(ctx, x, 590, 20, 170, 6); inkFill(ctx, '#c0563c', 5); } rr(ctx, 80, 420, 24, 160, 6); inkFill(ctx, '#e76f51', 5);
    rr(ctx, 1700, 300, 200, 460, 10); inkFill(ctx, '#a0663e', 7); for (let i = 0; i < 3; i++) { rr(ctx, 1710, 420 + i * 110, 180, 12, 4); inkFill(ctx, '#7a4a2b', 3); for (let j = 0; j < 5; j++) { rr(ctx, 1720 + j * 32, 360 + i * 110, 24, 60, 4); inkFill(ctx, ['#ff3d5a', '#3a86ff', '#ffd23f', '#2bd47d', '#9b5de5'][(i + j) % 5], 3); } }
  }
  const STR = { pip: 380, bo: 580 }; // string heights
  function string(ctx, y, tight = 1) { ctx.beginPath(); ctx.moveTo(100, y); ctx.quadraticCurveTo(900, y + (1 - tight) * 90, 1700, y); inkLine(ctx, 3, '#5b6b84'); }
  function strY(x, y, tight = 1) { const u = (x - 100) / 1600; return y + (1 - tight) * 90 * 2 * u * (1 - u); }
  function balloon(ctx, x, y, r, col, dir = 1, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(dir, 1);
    ell(ctx, 0, 0, r * 1.25, r); inkFill(ctx, col, Math.max(4, r * .08));
    ctx.beginPath(); ctx.moveTo(-r * 1.25, 0); ctx.lineTo(-r * 1.25 - 16, -10); ctx.lineTo(-r * 1.25 - 16, 10); ctx.closePath(); inkFill(ctx, col, 4);
    ell(ctx, r * .4, -r * .45, r * .22, r * .14); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill();
    ctx.restore();
  }
  // a balloon rocket riding its string: straw on the string, balloon taped under it, puffs behind
  function rocket(ctx, t, x, y, r, col, puff = 0) {
    rr(ctx, x - 50, y - 8, 100, 16, 6); inkFill(ctx, '#ffffff', 4);
    rr(ctx, x - 12, y + 6, 24, 20, 4); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill();
    balloon(ctx, x, y + 8 + r, r, col, 1);
    if (puff > 0) for (let i = 0; i < 4; i++) { const q = (t * 3 + i / 4) % 1; ell(ctx, x - r * 1.25 - 30 - q * 120, y + 8 + r + Math.sin(i * 2) * 14, 12 + q * 20, 10 + q * 16); ctx.fillStyle = `rgba(255,255,255,${(1 - q) * .8 * puff})`; ctx.fill(); }
  }
  function race(t, t0, d, x0 = 160, x1 = 1640) { return lerp(x0, x1, E.out(Math.min(1, Math.max(0, (t - t0) / d)))); }
  function countdownBig(ctx, t, t0) { if (t < t0 || t >= t0 + 3) return; const n = 3 - Math.floor(t - t0); txt(ctx, String(n), 960, 300, 150 * (1 + .2 * (1 - ((t - t0) % 1))), { stroke: 14, col: '#ffd23f' }); }

  // ---------- scenes ----------
  function open(ctx, t) {
    room(ctx, t);
    // Pip blows up a balloon and lets go: it zooms around the room and bonks Bo
    const go = t >= 2.4, r = go ? Math.max(20, 60 - (t - 2.4) * 12) : 20 + Math.min(40, t * 20);
    let bx, by, rot = 0;
    if (!go) { bx = 790; by = 520; }
    else if (t < 5.4) { const u = (t - 2.4) / 3, a = u * Math.PI * 3.2; bx = 960 + Math.cos(a) * 520 * (1 - u * .3); by = 420 + Math.sin(a * 1.3) * 200; rot = a + Math.PI / 2; }
    else { const u = prog(t, 5.4, 6.2); bx = lerp(1420, 1380, u); by = lerp(560, 830, u); rot = 1.2; }
    drawChar(ctx, 'pip', { x: 600, y: GY, s: .95, expr: !go ? 'happy' : t < 6 ? 'shock' : t < 10 ? 'laugh' : 'joy', look: [1, -.3], mouth: talk('pip'), hl: t >= 10.2 && t < 14 ? [-160, -330] : [-150, -160], hr: !go ? [110, -260] : t >= 10.2 && t < 14 ? [170, -330] : [150, -160] });
    drawChar(ctx, 'bo', { x: 1400, y: GY, s: .9, expr: t >= 5.4 && t < 8 ? 'shock' : t >= 12 ? 'question' : 'happy', look: [-1, -.1], mouth: talk('bo'), tilt: t >= 5.4 && t < 6.2 ? -.15 : 0 });
    if (go && t < 5.4) speedLines(ctx, bx - 100 * Math.cos(rot - Math.PI / 2), by, -1, t);
    balloon(ctx, bx, by, r, BCOL.pip, 1, rot);
    if (t >= 5.4 && t < 6.4) for (let i = 0; i < 3; i++) emo(ctx, '⭐', 1400 + Math.cos(t * 6 + i * 2) * 110, 540 + Math.sin(t * 6 + i * 2) * 24, 44);
    if (t >= .6 && t < 3.6) label(ctx, 'Pip and the Balloon Rocket Race 🎈', 960, 120, '#ff3d5a', .6, 54);
    if (t >= 14 && t < 19.6) label(ctx, "Pip's Science! 🔬", 960, 120, '#2bd47d', 14.2, 56);
    drawBubbles(ctx);
  }
  function build(ctx, t) {
    room(ctx, t);
    // two strings go up one after the other; a straw slides on, a balloon is taped under each
    const sp = prog(t, 22, 24), sb = prog(t, 29, 31);
    if (sp > 0) { ctx.beginPath(); ctx.moveTo(100, STR.pip); ctx.lineTo(lerp(100, 1700, sp), STR.pip); inkLine(ctx, 3, '#5b6b84'); }
    if (sb > 0) { ctx.beginPath(); ctx.moveTo(100, STR.bo); ctx.lineTo(lerp(100, 1700, sb), STR.bo); inkLine(ctx, 3, '#5b6b84'); }
    if (t >= 26) rocket(ctx, t, 260, STR.pip, t >= 28 ? 56 : 20, BCOL.pip);
    if (t >= 32) rocket(ctx, t, 260, STR.bo, t >= 33 ? 70 : 24, BCOL.bo);
    drawChar(ctx, 'pip', { x: t < 24 ? lerp(160, 1600, sp) : 420, y: GY, s: .9, expr: t >= 38 ? 'joy' : 'focus', look: [t < 24 ? 1 : -1, -.2], mouth: talk('pip'), step: t >= 22 && t < 24 ? t * 6 : 0, hl: [-150, -200], hr: t >= 38 ? [170, -330] : [170, -300] });
    drawChar(ctx, 'bo', { x: t < 29 ? 1300 : t < 31 ? lerp(160, 1600, sb) : 1300, y: GY, s: .9, expr: 'happy', look: [-1, -.2], mouth: talk('bo'), step: t >= 29 && t < 31 ? t * 6 : 0, hl: [-170, -300], hr: [150, -200] });
    drawChar(ctx, 'mochi', { x: 860, y: GY, s: .55, expr: 'happy', look: [0, -.4] });
    if (t >= 24.6 && t < 28.6) { rr(ctx, 700, 160, 520, 150, 20); inkFill(ctx, '#ffffff', 6); emo(ctx, '🧵', 770, 235, 60); emo(ctx, '🥤', 880, 235, 60); emo(ctx, '🎈', 990, 235, 60); emo(ctx, '📎', 1100, 235, 60); }
    if (t >= 38.2) label(ctx, 'Ready! 🚀', 960, 120, '#3a86ff', 38.2, 56);
    drawBubbles(ctx);
  }
  function raceScene(ctx, t) {
    room(ctx, t); string(ctx, STR.pip); string(ctx, STR.bo);
    const bx = race(t, 48, 2.2, 260), px = race(t, 48, 1.2, 260, 460);
    const br = t < 48 ? 70 : Math.max(20, 70 - (t - 48) * 24), pr = t < 48 ? 56 : Math.max(16, 56 - (t - 48) * 36);
    rocket(ctx, t, t < 48 ? 260 : bx, STR.bo, br, BCOL.bo, t >= 48 && t < 50.2 ? 1 : 0);
    rocket(ctx, t, t < 48 ? 260 : px, STR.pip, pr, BCOL.pip, t >= 48 && t < 49 ? .6 : 0);
    countdownBig(ctx, t, 45);
    drawChar(ctx, 'pip', { x: 560, y: GY, s: .9, expr: t < 48 ? 'focus' : t < 52 ? 'shock' : t < 60 ? 'sad' : 'angry', look: [1, -.3], mouth: talk('pip'), hl: [-150, -160], hr: [150, -160] });
    drawChar(ctx, 'bo', { x: 1240, y: GY, s: .9, expr: t < 48 ? 'focus' : t < 58 ? 'joy' : 'laugh', look: [1, -.3], mouth: talk('bo'), hl: t >= 50.4 ? [-170, -330] : [-150, -160], hr: t >= 50.4 ? [170, -330] : [150, -160] });
    if (t >= 50.4 && t < 56) label(ctx, 'Bo wins! 🏁', 960, 120, '#3a86ff', 50.4, 56);
    if (t >= 52.4 && t < 56) emo(ctx, '💨', 480, 460, 60);
    drawBubbles(ctx);
  }
  function giant(ctx, t) {
    room(ctx, t); string(ctx, STR.pip, .9);
    // Pip pumps a giant balloon: it grows and grows; Bo backs away
    const r = 30 + Math.min(1, prog(t, 66, 77)) * 170;
    const pump = Math.sin(t * 5) > 0;
    rocket(ctx, t, 330, STR.pip, r, BCOL.giant);
    drawChar(ctx, 'pip', { x: 880, y: GY, s: .9, expr: t >= 77 ? 'laugh' : 'evil', look: [-1, -.2], mouth: talk('pip'), hl: [-220, pump ? -120 : -200], hr: [-120, pump ? -120 : -200] });
    rr(ctx, 700, pump ? 760 : 700, 20, 140, 4); inkFill(ctx, '#5b6b84', 4); rr(ctx, 660, pump ? 750 : 690, 100, 16, 6); inkFill(ctx, '#2b2842', 4);
    drawChar(ctx, 'bo', { x: lerp(1300, 1560, prog(t, 70, 76)), y: GY, s: .9, expr: t >= 70 ? 'nervous' : 'question', look: [-1, -.2], mouth: talk('bo'), sweat: t >= 72 ? 1 : 0, hl: [-200, -200], hr: [150, -160] });
    drawChar(ctx, 'mochi', { x: 1120, y: GY, s: .55, expr: t >= 82 ? 'shock' : 'meh', look: [-1, -.3] });
    if (t >= 77.2 && t < 84) label(ctx, 'GIANT rocket! 🎈', 960, 120, '#ff9f1c', 77.2, 56);
    drawBubbles(ctx);
  }
  function fly(ctx, t) {
    // the giant rocket rips the straw off the string and flies wild: loops, chases Mochi, heads for Mom's shadow
    room(ctx, t, { door: 200 }); string(ctx, STR.pip, .9);
    let x, y, rot = 0, r = 200;
    countdownBig(ctx, t, 86);
    if (t < 89) { x = 330; y = STR.pip + 208; }
    else if (t < 98.6) { const u = (t - 89) / 9.6, a = u * Math.PI * 4.2; x = 960 + Math.cos(a) * 640 * (1 - u * .35); y = 430 + Math.sin(a * 1.4) * 230; rot = a + Math.PI / 2; r = lerp(200, 110, u); }
    else { const u = prog(t, 98.6, 101.6); x = lerp(700, 330, u); y = lerp(430, 840, u); rot = -.6; r = lerp(110, 30, u); }
    const momIn = t >= 99 && t < 106;
    if (momIn) drawChar(ctx, 'mom', { x: 220, y: GY, s: .85, look: [1, .2] });
    drawChar(ctx, 'pip', { x: 820, y: GY, s: .9, expr: t < 89 ? 'focus' : t < 99 ? 'shock' : 'nervous', look: [Math.cos(rot) > 0 ? 1 : -1, -.4], mouth: talk('pip'), sweat: t >= 99 ? 1 : 0, hl: t >= 89 && t < 99 ? [-200, -330] : [-150, -160], hr: t >= 89 && t < 99 ? [200, -330] : [150, -160] });
    drawChar(ctx, 'bo', { x: 1240, y: GY, s: .9, expr: t < 89 ? 'nervous' : t < 99 ? 'shock' : 'nervous', look: [-1, -.4], mouth: talk('bo'), hl: t >= 89 && t < 99 ? [-200, -330] : [-150, -160], hr: t >= 89 && t < 99 ? [200, -330] : [150, -160] });
    // Mochi runs from it at 94-97
    const mx = t < 94 ? 1000 : t < 97 ? lerp(1000, 1800, prog(t, 94, 97)) : 1800;
    drawChar(ctx, 'mochi', { x: mx, y: GY, s: .55, expr: t >= 94 ? 'angry' : 'shock', look: [1, 0], step: t >= 94 && t < 97 ? t * 8 : 0 });
    if (t >= 89 && t < 98.6) speedLines(ctx, x, y, -1, t);
    balloon(ctx, x, y, r, BCOL.giant, 1, rot);
    if (t >= 91.2 && t < 91.8) for (let i = 0; i < 5; i++) emo(ctx, '📚', 1700 + (i - 2) * 60, 600 + i * 30, 60);
    if (t >= 89.4 && t < 94) label(ctx, 'WHOOSH! 💨', 960, 120, '#ff3d5a', 89.4, 56);
    if (t >= 102 && t < 106) label(ctx, 'Uh-oh… 😬', 960, 120, '#9b5de5', 102, 54);
    drawBubbles(ctx);
  }
  function test(ctx, t) {
    // a whiteboard with the plan; three quick tests: tighter string, a middle balloon, a longer straw
    room(ctx, t); string(ctx, STR.pip, t >= 115 ? 1 : .85);
    rr(ctx, 620, 150, 680, 260, 16); inkFill(ctx, '#ffffff', 8);
    const rows = [['🧵', 'tight', 112], ['🎈', 'not too big', 115], ['🥤', 'long straw', 118]];
    rows.forEach(([e, w, t1], i) => { if (t >= t1) { emo(ctx, e, 700, 210 + i * 70, 50); txt(ctx, w, 900, 214 + i * 70, 40, { stroke: 0, col: INK }); if (t >= t1 + 1) emo(ctx, '✅', 1200, 210 + i * 70, 44); } });
    const tx = t >= 118.6 ? race(t, 118.6, 1.6) : 220;
    rocket(ctx, t, tx, STR.pip, 60, BCOL.mid, t >= 118.6 && t < 120.2 ? 1 : 0);
    drawChar(ctx, 'pip', { x: 420, y: GY, s: .9, expr: t >= 122 ? 'joy' : 'focus', look: [1, -.3], mouth: talk('pip'), hl: [-150, -160], hr: t >= 122 ? [170, -330] : [190, -260] });
    drawChar(ctx, 'bo', { x: 1400, y: GY, s: .9, expr: t >= 119 ? 'happy' : 'question', look: [-1, -.3], mouth: talk('bo'), hl: [-190, -260], hr: [150, -160] });
    if (t >= 108.4 && t < 112) label(ctx, 'Test and fix 🔧', 960, 120, '#2bd47d', 108.4, 56);
    if (t >= 122 && t < 127.6) label(ctx, 'It works! ✨', 960, 120, '#3a86ff', 122, 56);
    drawBubbles(ctx);
  }
  function finalRace(ctx, t) {
    room(ctx, t); string(ctx, STR.pip); string(ctx, STR.bo);
    const slow = t >= 137.6 && t < 139.6;
    const px = race(t, 135, 3.0, 220, 1640), bx = race(t, 135, 3.0, 220, 1640);
    rocket(ctx, t, px, STR.pip, 60, BCOL.mid, t >= 135 && t < 138 ? 1 : 0);
    rocket(ctx, t, bx, STR.bo, 60, BCOL.bo, t >= 135 && t < 138 ? 1 : 0);
    countdownBig(ctx, t, 132);
    ctx.beginPath(); ctx.moveTo(1640, 300); ctx.lineTo(1640, 760); ctx.setLineDash([20, 14]); inkLine(ctx, 6, '#2b2842'); ctx.setLineDash([]);
    drawChar(ctx, 'pip', { x: 560, y: GY, s: .9, expr: t < 135 ? 'focus' : t < 139.6 ? 'shock' : 'laugh', look: [1, -.3], mouth: talk('pip'), hl: t >= 140 ? [-170, -330] : [-150, -160], hr: t >= 140 ? [170, -330] : [150, -160] });
    drawChar(ctx, 'bo', { x: 1240, y: GY, s: .9, expr: t < 135 ? 'focus' : t < 139.6 ? 'shock' : 'laugh', look: [1, -.3], mouth: talk('bo'), hl: t >= 140 ? [-170, -330] : [-150, -160], hr: t >= 140 ? [170, -330] : [150, -160] });
    if (slow) { ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(0, 0, W, H); txt(ctx, 'PHOTO FINISH', 960, 300, 80, { stroke: 12, col: '#ffd23f' }); }
    if (t >= 139.6 && t < 147.6) label(ctx, "It's a tie! 🤝", 960, 120, '#ff9f1c', 139.6, 58);
    drawBubbles(ctx);
  }
  function party(ctx, t) {
    // Mochi gets a mini rocket with a toy mouse on it and chases it along a low string
    room(ctx, t); string(ctx, 640);
    const mx = t >= 157 ? race(t, 157, 1.6, 220, 1640) : 220;
    rocket(ctx, t, mx, 640, 32, BCOL.mochi, t >= 157 && t < 158.6 ? 1 : 0); emo(ctx, '🐭', mx, 612, 64);
    const cx = t >= 157 ? lerp(160, 1560, E.out(prog(t, 157.2, 159))) : 160;
    drawChar(ctx, 'mochi', { x: t >= 161 ? 1560 : cx, y: GY, s: .55, expr: t >= 161 ? 'smug' : 'focus', look: [1, 0], step: t >= 157 && t < 159 ? t * 8 : 0, noShadow: false });
    drawChar(ctx, 'pip', { x: 620, y: GY, s: .9, expr: t >= 166 ? 'laugh' : 'happy', look: [1, -.2], mouth: talk('pip'), hl: [-150, -160], hr: [170, -300] });
    drawChar(ctx, 'bo', { x: 1100, y: GY, s: .9, expr: t >= 166 ? 'laugh' : 'happy', look: [-1, -.2], mouth: talk('bo'), hl: [-170, -300], hr: [150, -160] });
    if (t >= 150) for (let i = 0; i < 3; i++) { const q = ((t * .5 + i / 3) % 1); balloon(ctx, 300 + i * 650, 700 - q * 700, 40, [BCOL.pip, BCOL.bo, BCOL.mid][i], 1, -Math.PI / 2); }
    if (t >= 154 && t < 157) label(ctx, "Mochi's rocket! 🐭", 960, 120, '#ff5fa2', 154, 56);
    if (t >= 161 && t < 172) label(ctx, 'Science is fun! 🔬', 960, 120, '#2bd47d', 161, 56);
    drawBubbles(ctx);
  }
  function endCard(ctx, t) {
    bgStripes(ctx, '#2bd47d', '#22c06f', t);
    drawChar(ctx, 'bo', { x: 1460, y: 1000, s: .9, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'pip', { x: 960, y: 1000, s: 1.05, expr: 'joy', look: [0, -.2], hl: [-170, -300], hr: [190, -420 + Math.sin(t * 14) * 40] });
    drawChar(ctx, 'mochi', { x: 520, y: 1010, s: .85, expr: 'happy', look: [1, 0] });
    caption(ctx, '*The End*', S.end + .2, 200, 130);
    caption(ctx, 'See you tomorrow! 👋', S.end + 1.0, 360, 80);
    drawBubbles(ctx);
  }

  window.EPISODE = { id: 'lf19', size: 'landscape', title: 'Pip and the Balloon Rocket Race', duration: DUR, thumbT: 92.0, lines, sfx, music,
    thumb: { bg: ['#3a86ff', '#ffd23f'], cx: 760, cy: 560, text: 'Balloon rocket!', textPos: 'tl',
      draw(ctx) {
        ctx.beginPath(); ctx.moveTo(900, 400); ctx.lineTo(W, 400); inkLine(ctx, 6, '#2b2842');
        speedLines(ctx, 1000, 640, -1, 0);
        rocket(ctx, 0, 1420, 400, 190, BCOL.giant, 1);
        drawChar(ctx, 'pip', { x: 560, y: 1200, s: 2.2, expr: 'shock', look: [1, 0], hl: [-170, -330], hr: [170, -330] });
      } },
    draw(ctx, t) {
      cam(ctx, { z: 1, x: W / 2, y: H / 2, shake: (t >= 5.4 && t < 5.7) || (t >= 91.2 && t < 91.6) ? 12 : (t >= 101.6 && t < 101.9 ? 8 : 0) }, () => {
        if (t < S.build) open(ctx, t);
        else if (t < S.race) build(ctx, t);
        else if (t < S.giant) raceScene(ctx, t);
        else if (t < S.fly) giant(ctx, t);
        else if (t < S.test) fly(ctx, t);
        else if (t < S.final) test(ctx, t);
        else if (t < S.party) finalRace(ctx, t);
        else if (t < S.end) party(ctx, t);
        else endCard(ctx, t);
      });
      for (const tc of [S.build, S.race, S.giant, S.fly, S.test, S.final, S.party, S.end]) whipe(ctx, prog(t, tc - .25, tc + .25), INK);
    } };
})();
