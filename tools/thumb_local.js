// Renders a designed thumbnail (EPISODE.thumb) without a browser, for quick local previews.
// Needs: npm i @napi-rs/canvas @fontsource/lilita-one @fontsource/fredoka (in this folder or NODE_PATH).
// Usage: node tools/thumb_local.js lf04 [out.png]   -> writes out/lf04_thumb.png (1920x1080)
// GitHub Actions renders the real one in Chrome (render.py --thumb); this is for drafting and QA.
const fs = require('fs'), vm = require('vm'), path = require('path');
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
const nm = p => { for (const b of [process.cwd(), ...(process.env.NODE_PATH || '').split(':').map(x => x.replace(/\/node_modules\/?$/, ''))]) { const f = path.join(b, 'node_modules', p); if (fs.existsSync(f)) return f; const g = path.join(b, p); if (fs.existsSync(g)) return g; } return null; };
const reg = (p, name) => { const f = nm(p); if (f) GlobalFonts.registerFromPath(f, name); };
reg('@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2', 'Lilita One');
reg('@fontsource/fredoka/files/fredoka-latin-700-normal.woff2', 'Fredoka');
if (fs.existsSync('/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf')) GlobalFonts.registerFromPath('/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf', 'Noto Color Emoji');
const ep = process.argv[2]; const out = process.argv[3] || `out/${ep}_thumb.png`;
const sb = { window: {}, document: {}, console, Math, Object, Array, JSON, Symbol, Promise }; sb.window = sb; vm.createContext(sb);
vm.runInContext(fs.readFileSync('engine/engine.js', 'utf8'), sb);
vm.runInContext(fs.readFileSync(`episodes/${ep}.js`, 'utf8'), sb);
vm.runInContext('setupEpisode(window.EPISODE)', sb);
if (!sb.EPISODE.thumb) { console.error('no EPISODE.thumb in', ep); process.exit(3); }
const c = createCanvas(vm.runInContext('W', sb), vm.runInContext('H', sb)); sb.__ctx = c.getContext('2d');
vm.runInContext('drawThumb(__ctx, EPISODE.thumb)', sb);
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, c.toBuffer('image/png')); console.log(out);
