// ===== Mini cartoon engine: deterministic canvas drawing, time-driven =====
// W, H: 1080x1920 for Shorts; a landscape episode (EPISODE.size === 'landscape', files lfNN.js) switches to 1920x1080 in setupEpisode.
var W = 1080, H = 1920; const FPS = 30;
const INK = '#1b1530';
const LW = 10;
let T = 0; // current time, set per frame
let THUMB = false; // true while drawing a designed thumbnail (no blinks, no talking)

// ---------- math ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (t, a, b) => clamp((t - a) / (b - a));
const E = {
  lin: t => t,
  inOut: t => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  out: t => 1 - Math.pow(1 - t, 3),
  in: t => t * t * t,
  back: t => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  elastic: t => (t === 0 || t === 1) ? t : Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * (2 * Math.PI) / 3) + 1,
  step: t => (t < 1 ? 0 : 1),
};
function tw(t, a, b, v0, v1, ease = E.inOut) { return lerp(v0, v1, ease(prog(t, a, b))); }
function keys(t, k) {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) {
    if (t <= k[i][0]) { const [t0, v0] = k[i - 1], [t1, v1, e] = k[i]; return lerp(v0, v1, (e || E.inOut)(prog(t, t0, t1))); }
  }
  return k[k.length - 1][1];
}
function hash(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function noise1(t, seed = 0) { const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f); return lerp(hash(i + seed * 101), hash(i + 1 + seed * 101), u) * 2 - 1; }
function blinkAt(t, seed = 1) { const p = 2.6 + (seed % 3) * 0.7; const ph = (t + seed * 0.913) % p; return ph < 0.13 ? Math.sin(ph / 0.13 * Math.PI) : 0; }
function pulse(t, a, b) { return t >= a && t < b; }
function pop(t, t0, d = 0.3) { return E.back(prog(t, t0, t0 + d)); }
function bob(t, speed = 2, amt = 6, ph = 0) { return Math.sin(t * speed * Math.PI * 2 + ph) * amt; }

// ---------- drawing primitives ----------
function ell(ctx, x, y, rx, ry, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(.1, Math.abs(rx)), Math.max(.1, Math.abs(ry)), rot, 0, Math.PI * 2); }
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function inkFill(ctx, fill, lw = LW) { ctx.fillStyle = fill; ctx.fill(); if (lw > 0) { ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); } }
function inkLine(ctx, lw = LW, col = INK) { ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
const FONT_T = "'Lilita One', 'Noto Color Emoji', sans-serif";
const FONT_B = "'Fredoka', 'Noto Color Emoji', sans-serif";
function emo(ctx, e, x, y, size, rot = 0, alpha = 1) {
  if (alpha <= 0 || size <= 1) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(rot);
  ctx.font = `${size}px 'Noto Color Emoji'`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(e, 0, size * 0.06); ctx.restore();
}
function txt(ctx, s, x, y, size, o = {}) {
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); if (o.sc !== undefined) ctx.scale(o.sc, o.sc);
  ctx.globalAlpha *= (o.alpha ?? 1);
  ctx.font = `${o.weight || ''} ${size}px ${o.font || FONT_T}`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle';
  if (o.stroke !== 0) { ctx.lineWidth = o.stroke ?? size * 0.2; ctx.strokeStyle = o.strokeCol || INK; ctx.lineJoin = 'round'; ctx.strokeText(s, 0, 0); }
  ctx.fillStyle = o.col || '#fff'; ctx.fillText(s, 0, 0); ctx.restore();
}

// ---------- characters ----------
const CAST = {
  pip:   { kind: 'round', color: '#ffc93c', shade: '#f2a516', shoe: '#ff4f6d', acc: ['headset'] },
  bo:    { kind: 'tall', color: '#4cc9f0', shade: '#2a9fd0', shoe: '#2d2a4a', acc: ['tuft'], expr: 'meh' },
  mochi: { kind: 'cat', color: '#c9b8ff', shade: '#a28cf2' },
  mom:   { kind: 'shadow' },
};
const LIDS = { meh: .45, smug: .42, sleepy: .7, focus: .32, angry: .18, evil: .38 };

function drawChar(ctx, who, o = {}) {
  const base = typeof who === 'string' ? CAST[who] : who;
  o = Object.assign({ expr: base.expr || 'happy', s: 1, x: 0, y: 0, t: T }, base, o);
  if (o.blink === undefined) o.blink = THUMB ? 0 : blinkAt(T, (o.x * 0.013) % 7 + 1);
  if (o.mouth === undefined && typeof who === 'string') o.mouth = THUMB ? 0 : talk(who);
  ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.tilt || 0); ctx.scale(o.s * (o.flip ? -1 : 1), o.s);
  if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
  if (!o.noShadow && o.kind !== 'shadow') { ctx.save(); ctx.globalAlpha *= .18; ell(ctx, 0, 4, o.kind === 'cat' ? 95 : 150, 22); ctx.fillStyle = '#000'; ctx.fill(); ctx.restore(); }
  if (o.kind === 'round') charRound(ctx, o);
  else if (o.kind === 'tall') charTall(ctx, o);
  else if (o.kind === 'cat') charCat(ctx, o);
  else if (o.kind === 'shadow') charShadow(ctx, o);
  ctx.restore();
}

function limbs(ctx, o, shL, shR, restL, restR, armW = 22) {
  const hl = o.hl || restL, hr = o.hr || restR;
  const arm = (sh, h, side) => {
    const mx = (sh[0] + h[0]) / 2 + side * 38, my = (sh[1] + h[1]) / 2 + 18;
    ctx.beginPath(); ctx.moveTo(sh[0], sh[1]); ctx.quadraticCurveTo(mx, my, h[0], h[1]);
    inkLine(ctx, armW + LW * 2, INK); inkLine(ctx, armW, o.color);
  };
  if (!o.noArms) { arm(shL, hl, -1); arm(shR, hr, 1); }
  if (o.held) o.held(ctx, hl, hr);
  if (!o.noArms) for (const h of [hl, hr]) { ell(ctx, h[0], h[1], 26, 26); inkFill(ctx, o.color); }
  if (o.heldFront) o.heldFront(ctx, hl, hr);
}

function face(ctx, o, cx, cy, eyeDX, eyeRX, eyeRY, mouthDY, mouthW) {
  const lx = (o.look ? o.look[0] : 0), ly = (o.look ? o.look[1] : 0);
  const fx = cx + lx * 22, fy = cy + ly * 12;
  for (const side of [-1, 1]) eye(ctx, fx + side * eyeDX, fy, eyeRX * (o.eyeS || 1), eyeRY * (o.eyeS || 1), o, side);
  brows(ctx, o, fx, fy, eyeDX, eyeRX, eyeRY);
  if (o.acc && o.acc.includes('glasses')) { for (const side of [-1, 1]) { ell(ctx, fx + side * eyeDX, fy, eyeRX + 14, eyeRY + 10); inkLine(ctx, 9); } ctx.beginPath(); ctx.moveTo(fx - eyeDX + eyeRX + 14, fy); ctx.lineTo(fx + eyeDX - eyeRX - 14, fy); inkLine(ctx, 9); }
  mouth(ctx, fx, fy + mouthDY, o, mouthW);
  if (o.blush) { ctx.save(); ctx.globalAlpha *= .35 * o.blush; for (const side of [-1, 1]) { ell(ctx, fx + side * (eyeDX + 30), fy + mouthDY - 22, 28, 16); ctx.fillStyle = '#ff5d8f'; ctx.fill(); } ctx.restore(); }
  if (o.sweat) sweat(ctx, fx + eyeDX + eyeRX + 30, fy - eyeRY - 20, o.sweat, o.t);
  if (o.expr === 'cry') tears(ctx, fx, fy, eyeDX, eyeRY, o.t);
  if (o.vein) vein(ctx, fx + eyeDX + 50, fy - eyeRY - 70, 1, o.t);
}

function eye(ctx, x, y, rx, ry, o, side) {
  const ex = o.expr;
  if (ex === 'laugh' || ex === 'joy') { ctx.beginPath(); ctx.moveTo(x - rx * .8, y + ry * .2); ctx.quadraticCurveTo(x, y - ry * 1.1, x + rx * .8, y + ry * .2); inkLine(ctx, 11); return; }
  if (ex === 'spiral') { ctx.beginPath(); for (let a = 0; a < 14; a += .2) { const r = a * rx * .065; const px = x + Math.cos(a + o.t * 8 * side) * r, py = y + Math.sin(a + o.t * 8 * side) * r; a === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py); } ell(ctx, x, y, rx, ry); ctx.fillStyle = '#fff'; ctx.fill(); inkLine(ctx, 8); ctx.beginPath(); for (let a = 0; a < 14; a += .2) { const r = a * rx * .065; const px = x + Math.cos(a + o.t * 8 * side) * r, py = y + Math.sin(a + o.t * 8 * side) * r; a === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py); } inkLine(ctx, 6); return; }
  let lid = Math.max(o.lid ?? LIDS[ex] ?? 0, o.blink || 0);
  if (ex === 'shock') { rx *= 1.12; ry *= 1.15; }
  if (lid >= .93) { ctx.beginPath(); ctx.moveTo(x - rx, y + ry * .1); ctx.quadraticCurveTo(x, y + ry * .45, x + rx, y + ry * .1); inkLine(ctx, 10); return; }
  ell(ctx, x, y, rx, ry); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.save(); ell(ctx, x, y, rx, ry); ctx.clip();
  let pr = rx * .5 * (o.pupil || 1); if (ex === 'shock' || ex === 'nervous') pr *= .5;
  const lx = o.look ? o.look[0] : 0, ly = o.look ? o.look[1] : 0;
  const px = x + lx * rx * .42, py = y + ly * ry * .42 + (ex === 'sad' || ex === 'cry' ? ry * .15 : 0);
  ell(ctx, px, py, pr, pr * 1.08); ctx.fillStyle = INK; ctx.fill();
  ell(ctx, px - pr * .35, py - pr * .4, pr * .32, pr * .32); ctx.fillStyle = '#fff'; ctx.fill();
  if (o.glow) { ell(ctx, px, py, pr * .9, pr * .9); ctx.fillStyle = o.glow; ctx.fill(); }
  if (lid > 0) {
    const tilt = (ex === 'angry' || ex === 'evil' || ex === 'focus') ? side * ry * .35 : (ex === 'sad' ? -side * ry * .3 : 0);
    const yl = y - ry + ry * 2 * lid;
    ctx.beginPath(); ctx.moveTo(x - rx - 5, y - ry - 5); ctx.lineTo(x + rx + 5, y - ry - 5); ctx.lineTo(x + rx + 5, yl - tilt); ctx.lineTo(x - rx - 5, yl + tilt); ctx.closePath();
    ctx.fillStyle = o.color === undefined ? '#999' : o.color; ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - rx - 5, yl + tilt); ctx.lineTo(x + rx + 5, yl - tilt); inkLine(ctx, 9);
  }
  ctx.restore();
  ell(ctx, x, y, rx, ry); inkLine(ctx, 8);
}

function brows(ctx, o, fx, fy, dx, rx, ry) {
  const ex = o.expr; const by = fy - ry - 26;
  const b = (side, a, lift = 0) => { ctx.beginPath(); const cx = fx + side * dx; ctx.moveTo(cx - rx * .75, by - lift + side * a); ctx.lineTo(cx + rx * .75, by - lift - side * a); inkLine(ctx, 12); };
  if (ex === 'angry' || ex === 'focus' || ex === 'evil') for (const s of [-1, 1]) b(s, ex === 'focus' ? 8 : 18);
  else if (ex === 'sad' || ex === 'cry' || ex === 'nervous') for (const s of [-1, 1]) b(s, -14);
  else if (ex === 'shock') for (const s of [-1, 1]) b(s, 0, 30);
  else if (ex === 'smug') { b(-1, 0, 4); b(1, 10, 18); }
}

function mouth(ctx, x, y, o, w = 70) {
  const ex = o.expr; let m = clamp(o.mouth || 0);
  const forced = { shock: .75, laugh: .8, scream: 1, cry: .35 }[ex];
  if (forced && m < forced * .5) m = Math.max(m, forced * (ex === 'cry' ? 1 : .8));
  const dark = '#5c1838', tongue = '#ff7d9c';
  if (m > .06) {
    ctx.beginPath();
    if (ex === 'happy' || ex === 'laugh' || ex === 'joy' || ex === 'smug' || ex === 'evil') {
      const hh = w * (.35 + .75 * m);
      ctx.moveTo(x - w * .7, y - 6); ctx.quadraticCurveTo(x, y - 14, x + w * .7, y - 6); ctx.quadraticCurveTo(x + w * .6, y + hh, x, y + hh); ctx.quadraticCurveTo(x - w * .6, y + hh, x - w * .7, y - 6);
    } else if (ex === 'angry' || ex === 'scream') {
      const hh = w * (.3 + .8 * m); ctx.moveTo(x - w * .75, y - hh * .25); ctx.lineTo(x + w * .75, y - hh * .25); ctx.lineTo(x + w * .5, y + hh); ctx.lineTo(x - w * .5, y + hh); ctx.closePath();
    } else { ell(ctx, x, y + w * .2, w * (.32 + .18 * m), w * (.18 + .5 * m)); }
    ctx.fillStyle = dark; ctx.fill();
    ctx.save(); ctx.clip(); ell(ctx, x, y + w * (.2 + .6 * m), w * .45, w * .3); ctx.fillStyle = tongue; ctx.fill();
    if (ex === 'angry' || ex === 'scream' || ex === 'evil') { ctx.fillStyle = '#fff'; ctx.fillRect(x - w, y - w, w * 2, w * .78 + (ex === 'evil' ? 0 : 0)); }
    ctx.restore(); inkLine(ctx, 9); return;
  }
  ctx.beginPath();
  switch (ex) {
    case 'sad': case 'cry': ctx.moveTo(x - w * .5, y + 16); ctx.quadraticCurveTo(x, y - 18, x + w * .5, y + 16); break;
    case 'meh': case 'sleepy': ctx.moveTo(x - w * .4, y + 4); ctx.lineTo(x + w * .4, y + 4); break;
    case 'smug': ctx.moveTo(x - w * .5, y + 6); ctx.quadraticCurveTo(x + w * .1, y + 20, x + w * .6, y - 14); break;
    case 'nervous': { ctx.moveTo(x - w * .6, y); for (let i = 1; i <= 6; i++) ctx.lineTo(x - w * .6 + i * w * .2, y + (i % 2 ? -10 : 10)); break; }
    case 'shock': ell(ctx, x, y + 10, w * .2, w * .26); ctx.fillStyle = dark; ctx.fill(); break;
    case 'focus': ctx.moveTo(x - w * .4, y + 4); ctx.lineTo(x + w * .3, y + 4); inkLine(ctx, 9); ell(ctx, x + w * .32, y + 16, 16, 18); ctx.fillStyle = tongue; ctx.fill(); inkLine(ctx, 7); return;
    case 'angry': rr(ctx, x - w * .55, y - 12, w * 1.1, 34, 10); ctx.fillStyle = '#fff'; ctx.fill(); inkLine(ctx, 9); ctx.beginPath(); for (let i = 1; i < 5; i++) { ctx.moveTo(x - w * .55 + i * w * .22, y - 12); ctx.lineTo(x - w * .55 + i * w * .22, y + 22); } ctx.moveTo(x - w * .55, y + 5); ctx.lineTo(x + w * .55, y + 5); inkLine(ctx, 5); return;
    case 'evil': ctx.moveTo(x - w * .8, y - 10); ctx.quadraticCurveTo(x, y + 50, x + w * .8, y - 10); ctx.quadraticCurveTo(x, y + 18, x - w * .8, y - 10); ctx.fillStyle = '#fff'; ctx.fill(); break;
    default: ctx.moveTo(x - w * .55, y - 4); ctx.quadraticCurveTo(x, y + w * .5, x + w * .55, y - 4);
  }
  inkLine(ctx, 10);
}

function charRound(ctx, o) {
  const sq = o.squash || 0; const rx = 165 * (1 + sq * .5), ry = 170 * (1 - sq); const cy = -ry - 8;
  if (!o.noFeet) for (const s of [-1, 1]) { const lift = o.step ? Math.max(0, Math.sin(o.step * Math.PI * 2 + (s > 0 ? Math.PI : 0))) * 40 : 0; ell(ctx, s * 62, -14 - lift, 50, 26); inkFill(ctx, o.shoe || '#333'); }
  ell(ctx, 0, cy, rx, ry); ctx.fillStyle = o.color; ctx.fill();
  ctx.save(); ctx.clip(); ell(ctx, rx * .25, cy + ry * .35, rx * 1.05, ry * .9); ctx.fillStyle = o.shade; ctx.globalAlpha *= .45; ctx.fill(); ctx.restore();
  ell(ctx, 0, cy, rx, ry); inkLine(ctx, LW);
  accBack(ctx, o, 0, cy, rx, ry);
  face(ctx, o, 0, cy - 25, 58, 44, 54, 88, 64);
  accFront(ctx, o, 0, cy, rx, ry);
  limbs(ctx, o, [-rx * .85, cy + ry * .25], [rx * .85, cy + ry * .25], [-rx - 28, cy + ry * .75], [rx + 28, cy + ry * .75]);
}

function charTall(ctx, o) {
  const sq = o.squash || 0; const w = 230 * (1 + sq * .5), h = 450 * (1 - sq);
  if (!o.noFeet) for (const s of [-1, 1]) { const lift = o.step ? Math.max(0, Math.sin(o.step * Math.PI * 2 + (s > 0 ? Math.PI : 0))) * 40 : 0; ell(ctx, s * 52, -14 - lift, 46, 24); inkFill(ctx, o.shoe || '#333'); }
  rr(ctx, -w / 2, -h - 10, w, h, [w / 2, w / 2, 60, 60]); ctx.fillStyle = o.color; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = o.shade; ctx.globalAlpha *= .45; rr(ctx, w * .05, -h - 10, w, h + 20, 60); ctx.fill(); ctx.restore();
  // hoodie pocket line
  ctx.beginPath(); ctx.moveTo(-w * .3, -h * .28); ctx.quadraticCurveTo(0, -h * .2, w * .3, -h * .28); inkLine(ctx, 7, 'rgba(27,21,48,.35)');
  rr(ctx, -w / 2, -h - 10, w, h, [w / 2, w / 2, 60, 60]); inkLine(ctx, LW);
  accBack(ctx, o, 0, -h + 90, w / 2, 120);
  face(ctx, o, 0, -h + 120, 46, 38, 46, 86, 56);
  accFront(ctx, o, 0, -h + 90, w / 2, 120);
  limbs(ctx, o, [-w * .42, -h * .55], [w * .42, -h * .55], [-w * .62, -h * .3], [w * .62, -h * .3]);
}

function charCat(ctx, o) {
  const sq = o.squash || 0; const t = o.t;
  // tail
  ctx.beginPath(); ctx.moveTo(60, -60); ctx.bezierCurveTo(170, -60, 120 + Math.sin(t * 3) * 40, -230, 170 + Math.sin(t * 3 + 1) * 50, -280);
  inkLine(ctx, 34 + LW * 2); inkLine(ctx, 34, o.color);
  ell(ctx, 0, -72, 92 * (1 + sq * .4), 74 * (1 - sq)); inkFill(ctx, o.color);
  for (const s of [-1, 1]) { ell(ctx, s * 45, -10, 34, 20); inkFill(ctx, o.color); }
  const hy = -210 * (1 - sq * .5);
  for (const s of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(s * 95, hy - 30); ctx.lineTo(s * 30, hy - 85); ctx.lineTo(s * 92, hy - 140); ctx.closePath(); inkFill(ctx, o.color);
    ctx.beginPath(); ctx.moveTo(s * 80, hy - 55); ctx.lineTo(s * 50, hy - 85); ctx.lineTo(s * 82, hy - 115); ctx.closePath(); ctx.fillStyle = '#ff9ec1'; ctx.fill();
  }
  ell(ctx, 0, hy, 112 * (1 + sq * .3), 100 * (1 - sq * .2)); inkFill(ctx, o.color);
  face(ctx, Object.assign({}, o, { acc: [] }), 0, hy - 10, 44, 36, 42, 58, 44);
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 70, hy + 35); ctx.lineTo(s * 135, hy + 25); ctx.moveTo(s * 70, hy + 48); ctx.lineTo(s * 135, hy + 55); inkLine(ctx, 5); }
  ell(ctx, 0, hy + 38, 12, 9); ctx.fillStyle = '#ff6fa0'; ctx.fill();
  if (o.hl || o.hr || o.held) limbs(ctx, o, [-60, -110], [60, -110], [-70, -40], [70, -40], 18);
}

function charShadow(ctx, o) {
  const h = 760, w = 400; const col = '#140f26';
  ctx.save();
  ell(ctx, 0, -h - 40, 70, 60); ctx.fillStyle = col; ctx.fill(); // bun
  rr(ctx, -w / 2, -h, w, h, [w / 2, w / 2, 30, 30]); ctx.fill();
  // crossed arms
  rr(ctx, -w * .55, -h * .52, w * 1.1, 90, 45); ctx.fillStyle = '#211a3b'; ctx.fill();
  // eyes
  for (const s of [-1, 1]) {
    ctx.beginPath(); const ex = s * 70, ey = -h + 190;
    ctx.moveTo(ex - 50, ey - 20 - s * -18); ctx.lineTo(ex + 50, ey - 20 + s * -18 * -1); ctx.lineTo(ex + 40 * s * 0 + 45, ey + 18); ctx.lineTo(ex - 45, ey + 18); ctx.closePath();
    ctx.fillStyle = '#fff'; ctx.fill();
    ell(ctx, ex + (o.look ? o.look[0] * 14 : 0), ey + 4, 13, 13); ctx.fillStyle = '#e8172f'; ctx.fill();
  }
  const m = talk('mom');
  if (m > .05) { ell(ctx, 0, -h + 300, 70, 20 + 60 * m); ctx.fillStyle = '#ff2b4a'; ctx.fill(); }
  else { ctx.beginPath(); ctx.moveTo(-60, -h + 300); ctx.quadraticCurveTo(0, -h + 270, 60, -h + 300); inkLine(ctx, 12, '#fff'); }
  ctx.restore();
}

function accBack(ctx, o, cx, cy, rx, ry) {
  const a = o.acc || [];
  if (a.includes('pigtails')) for (const s of [-1, 1]) { ell(ctx, cx + s * (rx + 25), cy - ry * .5, 50, 60); inkFill(ctx, o.hair || '#6b3d1f'); }
}
function accFront(ctx, o, cx, cy, rx, ry) {
  const a = o.acc || [];
  if (a.includes('headset')) {
    ctx.beginPath(); ctx.arc(cx, cy + 10, ry + 16, Math.PI * 1.14, Math.PI * 1.86); inkLine(ctx, 26 + LW * 2); inkLine(ctx, 26, '#ff4f6d');
    for (const s of [-1, 1]) { ell(ctx, cx + s * (rx + 4), cy - 10, 30, 46); inkFill(ctx, '#ff4f6d'); }
    ctx.beginPath(); ctx.moveTo(cx - rx - 4, cy + 20); ctx.quadraticCurveTo(cx - rx + 10, cy + 105, cx - 70, cy + 92); inkLine(ctx, 9); ell(ctx, cx - 66, cy + 92, 13, 13); inkFill(ctx, '#444', 6);
  }
  if (a.includes('tuft')) { ctx.beginPath(); const y0 = cy - ry + 35; ctx.moveTo(cx - 70, y0 + 20); ctx.lineTo(cx - 60, y0 - 50); ctx.lineTo(cx - 20, y0 - 5); ctx.lineTo(cx + 5, y0 - 70); ctx.lineTo(cx + 30, y0 - 5); ctx.lineTo(cx + 75, y0 - 40); ctx.lineTo(cx + 65, y0 + 25); ctx.quadraticCurveTo(cx, y0 - 10, cx - 70, y0 + 20); inkFill(ctx, o.hair || '#2d3a6b', 8); }
  if (a.includes('cap')) { const y0 = cy - ry * .62; ctx.beginPath(); ctx.ellipse(cx, y0, rx * .78, ry * .48, 0, Math.PI, 0); ctx.closePath(); inkFill(ctx, o.capCol || '#ff3d5a'); rr(ctx, cx - 10, y0 - 12, rx * .95, 26, 13); inkFill(ctx, o.capCol || '#ff3d5a'); }
  if (a.includes('bow')) { const bx = cx + rx * .55, by = cy - ry * .78; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + s * 70, by - 40); ctx.lineTo(bx + s * 70, by + 40); ctx.closePath(); inkFill(ctx, o.bowCol || '#ff5fa2'); } ell(ctx, bx, by, 22, 22); inkFill(ctx, o.bowCol || '#ff5fa2'); }
  if (a.includes('curl')) { ctx.beginPath(); ctx.arc(cx, cy - ry - 18, 26, Math.PI * .2, Math.PI * 1.9); inkLine(ctx, 10); }
}

// ---------- little effects ----------
function sweat(ctx, x, y, amt, t) {
  for (let i = 0; i < 2; i++) {
    const ph = ((t * 1.6 + i * .5) % 1); const yy = y + ph * 90 + i * 30, xx = x + i * 26;
    ctx.save(); ctx.globalAlpha *= amt * (1 - ph * .6);
    ctx.beginPath(); ctx.moveTo(xx, yy - 30); ctx.quadraticCurveTo(xx + 20, yy, xx, yy + 10); ctx.quadraticCurveTo(xx - 20, yy, xx, yy - 30); inkFill(ctx, '#7fd8ff', 6); ctx.restore();
  }
}
function tears(ctx, fx, fy, dx, ry, t) {
  for (const s of [-1, 1]) { const x = fx + s * dx; ctx.save(); ctx.globalAlpha *= .9; rr(ctx, x - 14, fy + ry * .6, 28, 200 + Math.sin(t * 9 + s) * 20, 14); ctx.fillStyle = '#7fd8ff'; ctx.fill(); inkLine(ctx, 5); ctx.restore(); }
}
function vein(ctx, x, y, s, t) {
  const k = 1 + Math.sin(t * 14) * .12; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
  for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.moveTo(10, -32); ctx.quadraticCurveTo(10, -10, 32, -10); inkLine(ctx, 22); inkLine(ctx, 12, '#ff2b4a'); ctx.restore(); }
  ctx.restore();
}
function burst(ctx, x, y, r, col = '#ffe14d', n = 12, rot = 0) {
  ctx.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot + i * Math.PI / n; const rr2 = i % 2 ? r * .55 : r; ctx.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } ctx.closePath(); inkFill(ctx, col);
}
function mark(ctx, ch, x, y, size, t0, col = '#ffe14d', rot = .15) {
  const p = pop(T, t0, .25); if (p <= 0) return; txt(ctx, ch, x, y + bob(T, 3, 6), size, { sc: p, rot, col, stroke: size * .22 });
}
function speedLines(ctx, y0, y1, dir, t, col = 'rgba(255,255,255,.75)', seed = 3) {
  for (let i = 0; i < 16; i++) {
    const y = lerp(y0, y1, hash(i + seed)); const len = 160 + hash(i * 3 + seed) * 300; const sp = 2600 + hash(i * 7) * 1600;
    const x = ((hash(i * 5 + seed) * (W + 600) - t * sp * dir) % (W + 600) + (W + 600)) % (W + 600) - 300;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len * dir, y); inkLine(ctx, 10, col);
  }
}
function dust(ctx, x, y, t, t0, n = 5) {
  const p = prog(t, t0, t0 + .6); if (p <= 0 || p >= 1) return;
  for (let i = 0; i < n; i++) { const a = Math.PI + (i / (n - 1)) * Math.PI * .9 - .1; const d = 40 + p * 120; ctx.save(); ctx.globalAlpha *= 1 - p; ell(ctx, x + Math.cos(a) * d * 1.5, y + Math.sin(a) * d * .5, 30 + p * 30, 26 + p * 26); inkFill(ctx, '#e8e4f5', 7); ctx.restore(); }
}
function flash(ctx, a, col = '#fff') { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function vignette(ctx, a = .45) { const g = ctx.createRadialGradient(W / 2, H / 2, H * .25, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function ghost(ctx, x, y, s, t, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-90, 40); ctx.lineTo(-90, -60); ctx.arc(0, -60, 90, Math.PI, 0); ctx.lineTo(90, 40);
  for (let i = 0; i < 4; i++) ctx.quadraticCurveTo(90 - i * 45 - 22, 40 + (i % 2 ? -25 : 25) + Math.sin(t * 8 + i) * 8, 90 - (i + 1) * 45, 40);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,.88)'; ctx.fill(); inkLine(ctx, 8);
  for (const sx of [-1, 1]) { ell(ctx, sx * 32, -60, 14, 20); ctx.fillStyle = INK; ctx.fill(); }
  ell(ctx, 0, -18, 16, 20); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
}

// ---------- props ----------
function controller(ctx, x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-95, -30); ctx.quadraticCurveTo(0, -48, 95, -30); ctx.quadraticCurveTo(140, 40, 100, 55); ctx.quadraticCurveTo(70, 60, 45, 25); ctx.lineTo(-45, 25); ctx.quadraticCurveTo(-70, 60, -100, 55); ctx.quadraticCurveTo(-140, 40, -95, -30); inkFill(ctx, '#3b3758');
  ctx.fillStyle = '#e9e6ff'; ctx.fillRect(-72, -10, 36, 12); ctx.fillRect(-60, -22, 12, 36);
  [['#ff4f6d', 62, -18], ['#4cd964', 82, -2], ['#4cc9f0', 42, -2], ['#ffcc00', 62, 14]].forEach(([c, bx, by]) => { ell(ctx, bx, by, 9, 9); ctx.fillStyle = c; ctx.fill(); });
  ctx.restore();
}
function phone(ctx, x, y, s = 1, rot = 0, screen = '#7ef0ff', glow = 0, content) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (glow) { const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 380); g.addColorStop(0, `rgba(160,240,255,${.55 * glow})`); g.addColorStop(1, 'rgba(160,240,255,0)'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 800, 800); }
  rr(ctx, -45, -80, 90, 160, 18); inkFill(ctx, '#2a2740', 8); rr(ctx, -36, -68, 72, 136, 10); ctx.fillStyle = screen; ctx.fill();
  if (content) { ctx.save(); rr(ctx, -36, -68, 72, 136, 10); ctx.clip(); content(ctx); ctx.restore(); }
  ctx.restore();
}
function monitor(ctx, x, y, w, h, screenFn) {
  rr(ctx, x - 32, y + h / 2 + 10, 64, 110, 10); inkFill(ctx, '#3d3a5c'); rr(ctx, x - 120, y + h / 2 + 105, 240, 34, 17); inkFill(ctx, '#3d3a5c');
  rr(ctx, x - w / 2 - 24, y - h / 2 - 24, w + 48, h + 48, 28); inkFill(ctx, '#2b2842');
  ctx.save(); rr(ctx, x - w / 2, y - h / 2, w, h, 12); ctx.clip(); ctx.translate(x - w / 2, y - h / 2); screenFn(ctx, w, h); ctx.restore();
  rr(ctx, x - w / 2, y - h / 2, w, h, 12); inkLine(ctx, 6);
  ell(ctx, x, y + h / 2 + 10, 7, 7); ctx.fillStyle = '#4cd964'; ctx.fill();
}
function bar(ctx, x, y, w, h, frac, fg = '#ff3d5a', label) {
  rr(ctx, x, y, w, h, h / 2); inkFill(ctx, '#2b2842', 7);
  if (frac > 0.002) { rr(ctx, x + 6, y + 6, Math.max(h - 12, (w - 12) * clamp(frac)), h - 12, (h - 12) / 2); ctx.fillStyle = fg; ctx.fill(); }
  if (label) txt(ctx, label, x + w / 2, y + h / 2 + 2, h * .62, { stroke: h * .12 });
}
function wifi(ctx, x, y, s, bars, col = '#fff') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(0, 0, 32 + i * 30, Math.PI * 1.25, Math.PI * 1.75); inkLine(ctx, 26, INK); inkLine(ctx, 14, i < bars ? col : 'rgba(255,255,255,.25)'); }
  ell(ctx, 0, -4, 13, 13); inkFill(ctx, bars > 0 ? col : 'rgba(255,255,255,.3)', 6);
  if (bars === 0) { ctx.beginPath(); ctx.moveTo(-40, -95); ctx.lineTo(40, -15); ctx.moveTo(40, -95); ctx.lineTo(-40, -15); inkLine(ctx, 26, INK); inkLine(ctx, 14, '#ff3d5a'); }
  ctx.restore();
}
function spinner(ctx, x, y, r, t) {
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + Math.floor(t * 10) / 8 * Math.PI * 2; ell(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, r * .17, r * .17); ctx.fillStyle = `rgba(255,255,255,${.2 + .8 * (i / 8)})`; ctx.fill(); }
}
function clock(ctx, x, y, r, minutes, o = {}) {
  ell(ctx, x, y, r, r); inkFill(ctx, '#fff8e8', 12);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78); ctx.lineTo(x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9); inkLine(ctx, 7); }
  if (o.face) { for (const s of [-1, 1]) { ell(ctx, x + s * r * .3, y - r * .2, r * .13, r * .17); ctx.fillStyle = INK; ctx.fill(); } ctx.beginPath(); ctx.moveTo(x - r * .25, y + r * .35); ctx.lineTo(x + r * .25, y + r * .35); inkLine(ctx, 8); return; }
  const ha = (minutes / 720) * Math.PI * 2 - Math.PI / 2, ma = (minutes / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ha) * r * .5, y + Math.sin(ha) * r * .5); inkLine(ctx, 13);
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ma) * r * .75, y + Math.sin(ma) * r * .75); inkLine(ctx, 9);
  if (o.sec !== undefined) { const sa = (o.sec / 60) * Math.PI * 2 - Math.PI / 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(sa) * r * .82, y + Math.sin(sa) * r * .82); inkLine(ctx, 5, '#ff3d5a'); }
  ell(ctx, x, y, 10, 10); ctx.fillStyle = INK; ctx.fill();
}
function paper(ctx, x, y, s = 1, rot = 0, content) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(ctx, -110, -140, 220, 280, 8); inkFill(ctx, '#ffffff', 8);
  if (content) content(ctx); else { for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-80, -90 + i * 40); ctx.lineTo(80 - (i % 3) * 25, -90 + i * 40); inkLine(ctx, 6, '#b9b4d6'); } }
  ctx.restore();
}
function boss(ctx, x, y, s, t, hit = 0, hp = 1) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 3) * 10); ctx.scale(s, s);
  ctx.beginPath(); const n = 11; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2; const r = i % 2 ? 120 : 165 + Math.sin(t * 6 + i) * 8; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); inkFill(ctx, hit > 0 ? '#ffffff' : '#8e44ff', 9);
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 50, -120); ctx.quadraticCurveTo(sx * 120, -200, sx * 70, -240); ctx.quadraticCurveTo(sx * 75, -170, sx * 20, -125); inkFill(ctx, '#ffd23f', 8); }
  ell(ctx, 0, -20, 62, 54); inkFill(ctx, '#fff', 8); ell(ctx, Math.sin(t * 2) * 15, -16, 24, 30); ctx.fillStyle = '#ff2b4a'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-50, -70); ctx.lineTo(50, -50); inkLine(ctx, 14);
  ctx.beginPath(); ctx.moveTo(-60, 55); ctx.quadraticCurveTo(0, 95, 60, 55); ctx.lineTo(-60, 55); inkFill(ctx, '#2a0f3a', 8);
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 22 - 9, 57); ctx.lineTo(i * 22, 75); ctx.lineTo(i * 22 + 9, 57); ctx.fillStyle = '#fff'; ctx.fill(); }
  ctx.restore();
}
function bubble(ctx, x, y, w, h, tx, ty, content, sc = 1, o = {}) {
  if (sc <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  const dx = tx - x, dy = ty - y; const ang = Math.atan2(dy, dx); const len = Math.min(Math.hypot(dx, dy), (o.tail || 150));
  const tipX = Math.cos(ang) * len, tipY = Math.sin(ang) * len;
  const bx = clamp(tipX * .3, -w / 2 + 40, w / 2 - 40), by = clamp(tipY * .3, -h / 2 + 30, h / 2 - 30);
  const perp = ang + Math.PI / 2; const bw = 34;
  const tail = () => { ctx.beginPath(); ctx.moveTo(bx + Math.cos(perp) * bw, by + Math.sin(perp) * bw); ctx.lineTo(tipX, tipY); ctx.lineTo(bx - Math.cos(perp) * bw, by - Math.sin(perp) * bw); ctx.closePath(); };
  const body = () => { if (o.shout) { ctx.beginPath(); const n = 18; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n; const k = i % 2 ? .82 : 1.08; ctx.lineTo(Math.cos(a) * w / 2 * k, Math.sin(a) * h / 2 * k); } ctx.closePath(); } else rr(ctx, -w / 2, -h / 2, w, h, Math.min(h / 2, 60)); };
  const fill = o.fill || '#fff';
  ctx.lineJoin = 'round'; ctx.lineWidth = 18; ctx.strokeStyle = INK;
  tail(); ctx.stroke(); body(); ctx.stroke();
  ctx.fillStyle = fill; tail(); ctx.fill(); body(); ctx.fill();
  if (typeof content === 'function') content(ctx);
  else if (content) { ctx.font = `700 ${o.size || 84}px ${FONT_B}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = o.col || INK; ctx.fillText(content, 0, 6); }
  ctx.restore();
}
// hook caption with *highlighted* words, auto-wrapped
function caption(ctx, text, t0 = 0, y = 270, size = 92, t1 = 1e9) {
  const p = pop(T, t0, .35) * (1 - prog(T, t1, t1 + .25)); if (p <= 0.01) return;
  ctx.save(); ctx.translate(W / 2, y); ctx.scale(p, p); ctx.font = `${size}px ${FONT_T}`;
  const words = text.split(' ').map(wd => ({ w: wd.replace(/\*/g, ''), hi: wd.includes('*') }));
  const lines = []; let cur = [], cw = 0; const space = size * .28;
  for (const wd of words) { const m = ctx.measureText(wd.w).width; if (cur.length && cw + space + m > 950) { lines.push([cur, cw]); cur = []; cw = 0; } cur.push(Object.assign(wd, { m })); cw += (cur.length > 1 ? space : 0) + m; }
  if (cur.length) lines.push([cur, cw]);
  const lh = size * 1.12; let yy = -(lines.length - 1) * lh / 2;
  for (const [ws, lw] of lines) { let xx = -lw / 2; for (const wd of ws) { ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineWidth = size * .24; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.strokeText(wd.w, xx, yy); ctx.fillStyle = wd.hi ? '#ffe14d' : '#fff'; ctx.fillText(wd.w, xx, yy); xx += wd.m + space; } yy += lh; }
  ctx.restore();
}
function label(ctx, text, x, y, col, t0, size = 76, rot = -.04) {
  const p = pop(T, t0, .3); if (p <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(p, p); ctx.font = `${size}px ${FONT_T}`;
  const w = ctx.measureText(text).width + size * 1.1, h = size * 1.45;
  rr(ctx, -w / 2 + 10, -h / 2 + 14, w, h, h / 2); ctx.fillStyle = INK; ctx.fill();
  rr(ctx, -w / 2, -h / 2, w, h, h / 2); inkFill(ctx, col, 9);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = size * .2; ctx.strokeStyle = INK; ctx.strokeText(text, 0, 4); ctx.fillStyle = '#fff'; ctx.fillText(text, 0, 4);
  ctx.restore();
}

// ---------- backgrounds ----------
function bgRoom(ctx, o = {}) {
  const wall = o.wall || '#7b6cf6', wall2 = o.wall2 || '#6a5ae0', floor = o.floor || '#c98a5b', fy = o.floorY || 1480;
  ctx.fillStyle = wall; ctx.fillRect(0, 0, W, fy);
  ctx.fillStyle = wall2; for (let x = -40; x < W; x += 160) ctx.fillRect(x, 0, 70, fy); // stripes
  if (o.window !== undefined) {
    const wx = o.window, wy = 520; rr(ctx, wx - 190, wy - 170, 380, 340, 18); inkFill(ctx, o.night ? '#1f2b6b' : '#8fe3ff', 12);
    if (o.night) { ell(ctx, wx + 90, wy - 70, 48, 48); ctx.fillStyle = '#fff6c9'; ctx.fill(); for (let i = 0; i < 7; i++) { ell(ctx, wx - 160 + hash(i) * 300, wy - 140 + hash(i + 9) * 260, 5, 5); ctx.fillStyle = '#fff'; ctx.fill(); } }
    else { ell(ctx, wx - 70, wy + 40, 90, 40); ctx.fillStyle = '#fff'; ctx.fill(); ell(ctx, wx + 20, wy + 25, 70, 45); ctx.fill(); }
    if (o.snow) { // optional: falling snow + a pile that grows with o.snowPile (0..1)
      ctx.save(); rr(ctx, wx - 184, wy - 164, 368, 328, 14); ctx.clip(); snowfall(ctx, T, wx - 190, wy - 170, 380, 340, 26, 5);
      ell(ctx, wx, wy + 175, 230, 30 + (o.snowPile || 0) * 150); inkFill(ctx, '#ffffff', 8); ctx.restore();
    }
    ctx.beginPath(); ctx.moveTo(wx, wy - 170); ctx.lineTo(wx, wy + 170); ctx.moveTo(wx - 190, wy); ctx.lineTo(wx + 190, wy); inkLine(ctx, 12);
    rr(ctx, wx - 220, wy + 165, 440, 30, 10); inkFill(ctx, '#f4efe2', 9);
  }
  if (o.poster !== undefined) { const px = o.poster, py = 470; ctx.save(); ctx.translate(px, py); ctx.rotate(.05); rr(ctx, -110, -150, 220, 300, 8); inkFill(ctx, '#ffe14d', 9); burst(ctx, 0, -20, 70, '#ff4f6d', 5, -Math.PI / 2); rr(ctx, -70, 80, 140, 26, 8); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); }
  if (o.door !== undefined) { const dx = o.door; rr(ctx, dx - 150, fy - 760, 300, 760, [14, 14, 0, 0]); inkFill(ctx, o.doorCol || '#8a5a3b', 12); rr(ctx, dx - 110, fy - 700, 220, 260, 10); inkLine(ctx, 8, 'rgba(27,21,48,.4)'); rr(ctx, dx - 110, fy - 400, 220, 300, 10); inkLine(ctx, 8, 'rgba(27,21,48,.4)'); ell(ctx, dx + 105, fy - 380, 18, 18); inkFill(ctx, '#ffd23f', 7); }
  ctx.fillStyle = floor; ctx.fillRect(0, fy, W, H - fy);
  ctx.fillStyle = 'rgba(0,0,0,.08)'; for (let x = 0; x < W; x += 180) ctx.fillRect(x, fy, 8, H - fy);
  rr(ctx, -10, fy - 26, W + 20, 34, 0); inkFill(ctx, '#f4efe2', 8);
}
function bgClass(ctx, o = {}) {
  ctx.fillStyle = '#9fe0c4'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#8ad1b3'; ctx.fillRect(0, 900, W, 30);
  rr(ctx, 70, 290, 940, 470, 18); inkFill(ctx, '#b07a4f', 12); rr(ctx, 100, 320, 880, 410, 8); inkFill(ctx, '#2f5e4e', 8);
  if (o.board !== false) { ctx.save(); ctx.globalAlpha = .85; txt(ctx, o.boardText || '2 + 2 = ?', 540, 470, 110, { font: FONT_B, weight: 600, stroke: 0, col: '#f2f2e6' }); ctx.beginPath(); ctx.moveTo(220, 610); ctx.bezierCurveTo(380, 560, 520, 660, 860, 600); inkLine(ctx, 8, 'rgba(242,242,230,.6)'); ctx.restore(); }
  if (o.clock !== undefined) clock(ctx, 900, 160, 95, o.clock, o.clockO || {});
  ctx.fillStyle = '#d8b48a'; ctx.fillRect(0, 1450, W, H - 1450);
}
function desk(ctx, y = 1400, col = '#e0a46a') {
  rr(ctx, 40, y, W - 80, 60, 14); inkFill(ctx, col, 12); rr(ctx, 90, y + 60, W - 180, 340, 0); inkFill(ctx, '#b9824d', 12);
}
function bgHall(ctx, o = {}) {
  ctx.fillStyle = '#5a4bb0'; ctx.fillRect(0, 0, W, 1500); ctx.fillStyle = '#5243a6'; for (let x = 0; x < W; x += 140) ctx.fillRect(x, 0, 60, 1500);
  for (const fx of [270, 800]) { rr(ctx, fx - 100, 360, 200, 150, 8); inkFill(ctx, '#f3c26b', 10); rr(ctx, fx - 76, 384, 152, 102, 4); ctx.fillStyle = '#7ec8ff'; ctx.fill(); }
  if (o.shelf !== false) { rr(ctx, 620, 820, 320, 30, 8); inkFill(ctx, '#8a5a3b', 9); }
  ctx.fillStyle = '#7a4e33'; ctx.fillRect(0, 1500, W, H - 1500); ctx.fillStyle = 'rgba(0,0,0,.12)'; for (let x = 0; x < W; x += 200) ctx.fillRect(x, 1500, 10, H - 1500);
  rr(ctx, -10, 1474, W + 20, 34, 0); inkFill(ctx, '#e9dcc6', 8);
}
function vase(ctx, x, y, rot = 0, broken = false) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  if (broken) { for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(-120 + i * 48, -10 + (i % 2) * 14); ctx.rotate(i * 1.3); ctx.beginPath(); ctx.moveTo(-26, 10); ctx.lineTo(0, -28); ctx.lineTo(28, 12); ctx.closePath(); inkFill(ctx, '#ff7b54', 7); ctx.restore(); } ctx.restore(); return; }
  ctx.beginPath(); ctx.moveTo(-30, -150); ctx.lineTo(30, -150); ctx.quadraticCurveTo(25, -110, 60, -70); ctx.quadraticCurveTo(80, -10, 40, 0); ctx.lineTo(-40, 0); ctx.quadraticCurveTo(-80, -10, -60, -70); ctx.quadraticCurveTo(-25, -110, -30, -150); inkFill(ctx, '#ff7b54', 9);
  ctx.beginPath(); ctx.moveTo(-62, -60); ctx.quadraticCurveTo(0, -40, 62, -60); inkLine(ctx, 8, '#fff2c4');
  for (const [dx, c] of [[-20, '#ff4f9a'], [15, '#ffe14d'], [0, '#7dff8a']]) { ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(dx * 2, -230); inkLine(ctx, 7, '#2e8b57'); burst(ctx, dx * 2, -240, 26, c, 6, 0); }
  ctx.restore();
}
function bgStripes(ctx, c1, c2, t, ang = -.5) {
  ctx.fillStyle = c1; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(ang); ctx.fillStyle = c2;
  const off = (t * 120) % 240; for (let x = -2200 + off; x < 2200; x += 240) ctx.fillRect(x, -2200, 120, 4400); ctx.restore();
}
// ---------- seasonal / kitchen additions (2026-12-08) ----------
function snowfall(ctx, t, x, y, w, h, n = 30, seed = 1, col = '#ffffff') {
  ctx.save(); ctx.fillStyle = col;
  for (let i = 0; i < n; i++) {
    const sp = 70 + hash(i * 7 + seed) * 90, r = 4 + hash(i * 11 + seed) * 6;
    const fy = y + ((hash(i * 3 + seed) * h + t * sp) % h), fx = x + hash(i + seed) * w + Math.sin(t * 1.4 + i) * 14;
    ell(ctx, fx, fy, r, r); ctx.fill();
  }
  ctx.restore();
}
// wall calendar: red header with small text, big text on the page (sc for flip pops)
function calendar(ctx, x, y, s, head, big, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  rr(ctx, -110, -130, 220, 260, 16); inkFill(ctx, o.page || '#ffffff', 9);
  ctx.save(); rr(ctx, -110, -130, 220, 260, 16); ctx.clip(); ctx.fillStyle = o.headCol || '#ff3d5a'; ctx.fillRect(-120, -140, 240, 82); ctx.restore();
  rr(ctx, -110, -130, 220, 260, 16); inkLine(ctx, 9);
  for (const rx of [-55, 55]) { rr(ctx, rx - 9, -150, 18, 44, 9); inkFill(ctx, '#c9c4e0', 6); }
  txt(ctx, head, 0, -90, o.headSize || 42, { stroke: 8 });
  const k = o.sc === undefined ? 1 : o.sc;
  txt(ctx, big, 0, 30, o.bigSize || 110, { col: o.bigCol || INK, stroke: 0, sc: k });
  ctx.restore();
}
// plastic cup with straw; y = bottom
function cup(ctx, x, y, s = 1, rot = 0, fill = '#b04cff', level = .75) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(10, -150); ctx.lineTo(60, -250); inkLine(ctx, 22, INK); inkLine(ctx, 12, '#ff4f6d');
  const body = () => { ctx.beginPath(); ctx.moveTo(-58, -160); ctx.lineTo(58, -160); ctx.lineTo(42, 0); ctx.lineTo(-42, 0); ctx.closePath(); };
  body(); ctx.fillStyle = 'rgba(230,245,255,.9)'; ctx.fill();
  ctx.save(); body(); ctx.clip(); ctx.fillStyle = fill; ctx.fillRect(-70, -160 * level, 140, 170); ctx.restore();
  body(); inkLine(ctx, 9);
  ctx.beginPath(); ctx.moveTo(-36, -130); ctx.lineTo(-28, -30); inkLine(ctx, 8, 'rgba(255,255,255,.7)');
  ctx.restore();
}
function bgKitchen(ctx, o = {}) {
  const cy = o.counterY || 1150, ce = o.counterEnd ?? W + 20, fy = o.floorY || 1720;
  ctx.fillStyle = o.wall || '#9be3c3'; ctx.fillRect(0, 0, W, fy);
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 5;
  for (let y = 760; y < cy; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  for (let x = 0; x < W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 760); ctx.lineTo(x, cy); ctx.stroke(); }
  for (const [x0, x1] of (o.cabinets || [[-20, 330], [750, 1100]])) { rr(ctx, x0, 380, x1 - x0, 330, 14); inkFill(ctx, o.cab || '#ff9f68', 10); ell(ctx, (x0 + x1) / 2, 650, 14, 14); inkFill(ctx, '#ffd23f', 6); }
  if (o.window !== undefined) {
    const wx = o.window, wy = 560; rr(ctx, wx - 170, wy - 160, 340, 300, 16); inkFill(ctx, '#bfe9ff', 11);
    ctx.save(); rr(ctx, wx - 165, wy - 155, 330, 290, 12); ctx.clip(); snowfall(ctx, T, wx - 170, wy - 160, 340, 300, 22, 8); ell(ctx, wx, wy + 150, 200, 40); inkFill(ctx, '#ffffff', 7); ctx.restore();
    ctx.beginPath(); ctx.moveTo(wx, wy - 160); ctx.lineTo(wx, wy + 140); ctx.moveTo(wx - 170, wy - 10); ctx.lineTo(wx + 170, wy - 10); inkLine(ctx, 11);
  }
  ctx.fillStyle = o.floor || '#f6d6a8'; ctx.fillRect(0, fy, W, H - fy);
  ctx.fillStyle = o.floor2 || '#ebbf86'; for (let x = 0; x < W; x += 120) for (let y = fy; y < H; y += 120) if (((x + y - fy) / 120) % 2 === 0) ctx.fillRect(x, y, 120, 120);
  rr(ctx, -20, cy + 40, ce + 20, fy - cy - 40, 0); inkFill(ctx, o.cab || '#ff9f68', 10);
  for (let x = 30; x < ce - 120; x += 240) { rr(ctx, x, cy + 85, 200, fy - cy - 130, 12); inkLine(ctx, 7, 'rgba(27,21,48,.35)'); ell(ctx, x + 170, cy + 140, 11, 11); inkFill(ctx, '#ffd23f', 5); }
  rr(ctx, -20, cy, ce + 20 + 30, 50, 12); inkFill(ctx, o.top || '#f4efe2', 10);
}
function nightTint(ctx, a = .5) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(40,40,120,${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function lightCone(ctx, x, y, r, a = .5, col = '170,240,255') { const g = ctx.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }

// ---------- camera & transitions ----------
function cam(ctx, o, fn) {
  ctx.save(); const z = o.z || 1, sh = o.shake || 0; const hw = W / 2 / z, hh = H / 2 / z; const cx = z >= 1 ? clamp(o.x ?? W / 2, hw, W - hw) : W / 2, cy = z >= 1 ? clamp(o.y ?? H / 2, hh, H - hh) : H / 2;
  const dx = sh ? noise1(T * 28, 1) * sh : 0, dy = sh ? noise1(T * 28, 2) * sh : 0;
  ctx.translate(W / 2 + dx, H / 2 + dy); ctx.rotate(o.r || 0); ctx.scale(z, z); ctx.translate(-cx, -cy); fn(); ctx.restore();
}
function iris(ctx, k, x = W / 2, y = H / 2) { // k: 0 open .. 1 closed
  if (k <= 0) return; const r = (1 - k) * 1300; ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(x, y, Math.max(0, r), 0, Math.PI * 2, true); ctx.fillStyle = INK; ctx.fill('evenodd'); ctx.restore();
}
function whipe(ctx, k, col = INK) { if (k <= 0 || k >= 1) return; const x = lerp(-W * 1.3, W * 1.3, k); ctx.save(); ctx.translate(x, 0); ctx.rotate(.12); ctx.fillStyle = col; ctx.fillRect(-W * .7, -200, W * 1.4, H + 400); ctx.restore(); }

// ---------- dialogue ----------
let LINES = [];
function talk(who) {
  for (const l of LINES) if (l.who === who && T >= l.t && T < l.t + l.dur) {
    const k = T - l.t; const env = clamp(k / .06) * clamp((l.dur - k) / .08);
    if (l.mood === 'shush' || l.mood === 'whisper' && false) return .1;
    if (l.mood === 'laugh') return env * (.5 + .5 * Math.abs(Math.sin(k * 14)));
    if (l.mood === 'scream' || l.mood === 'shock') return env;
    return env * (.25 + .75 * Math.abs(Math.sin(k * 17 + l.t))) * (.7 + .3 * Math.abs(noise1(k * 9, l.t)));
  }
  return 0;
}
function drawBubbles(ctx) {
  for (const l of LINES) { if (!l.bubble) continue; const b = l.bubble; const end = l.t + Math.max(l.dur, b.hold || 0) + .15;
    const sc = pop(T, l.t, .22) * (1 - prog(T, end, end + .15)); if (sc <= .01) continue;
    bubble(ctx, b.x, b.y, b.w || 300, b.h || 190, b.tx, b.ty, b.text, sc, b); }
}


// ---------- designed thumbnails (long-form, 1920x1080; see BIBLE "Thumbnails") ----------
// EPISODE.thumb = { bg: ['#ff5a5f', '#ffb703'], text: 'Tangled!', textPos: 'tl'|'tr'|'tc', draw(ctx) { ...characters BIG... } }
// Rules: 2 or 3 characters drawn large (s 2–3, faces in the top 2/3), one clear prop, warm or surprised faces
// (no crying, screaming or danger), at most 3 words of text, never all caps, nothing important in the bottom-right corner (timestamp).
function thumbBg(ctx, c1 = '#ff5a5f', c2 = '#ffb703', cx = W * .5, cy = H * .55) {
  ctx.fillStyle = c1; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(cx, cy); ctx.fillStyle = c2; const n = 18;
  for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = a0 + Math.PI / n; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a0) * 3000, Math.sin(a0) * 3000); ctx.lineTo(Math.cos(a1) * 3000, Math.sin(a1) * 3000); ctx.closePath(); ctx.fill(); }
  const g = ctx.createRadialGradient(0, 0, 40, 0, 0, 900); g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(-2000, -2000, 4000, 4000);
  ctx.restore(); vignette(ctx, .35);
}
function thumbText(ctx, s, pos = 'tl') {
  let size = 230; ctx.save(); ctx.font = `${size}px ${FONT_T}`;
  while (ctx.measureText(s).width > 1050 && size > 120) { size -= 10; ctx.font = `${size}px ${FONT_T}`; }
  const w = ctx.measureText(s).width, x = pos === 'tr' ? W - 90 - w / 2 : pos === 'tc' ? W / 2 : 90 + w / 2, y = 175;
  txt(ctx, s, x + 12, y + 14, size, { rot: -.05, col: INK, stroke: size * .26 });
  txt(ctx, s, x, y, size, { rot: -.05, col: '#ffe14d', stroke: size * .26 });
  ctx.restore();
}
function drawThumb(ctx, th) {
  THUMB = true; T = th.t ?? 0; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  if (th.zoom) { // a key moment of the episode itself, zoomed in on the faces: { t, zoom: { z, x, y } }
    const keep = THUMB; THUMB = false; ctx.save(); if ('filter' in ctx) ctx.filter = 'saturate(1.25) contrast(1.06)';
    cam(ctx, { z: th.zoom.z || 1.8, x: th.zoom.x, y: th.zoom.y }, () => EP.draw(ctx, th.t)); ctx.restore(); THUMB = keep;
  } else { const bg = th.bg || []; thumbBg(ctx, bg[0], bg[1], th.cx, th.cy); }
  if (th.draw) th.draw(ctx);
  if (th.text) thumbText(ctx, th.text, th.textPos);
  THUMB = false;
}

// ---------- runtime ----------
let EP = null;
function setupEpisode(ep) { EP = ep; LINES = ep.lines || []; if (ep.size === 'landscape') { W = 1920; H = 1080; } else { W = 1080; H = 1920; } }
function renderFrame(ctx, t) { T = t; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); EP.draw(ctx, t); }
