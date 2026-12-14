#!/usr/bin/env python3
"""Build a 16:9 long-form "Blorp Toons Show" episode from existing Shorts.

Why: made-for-kids Shorts only get the Shorts feed. A horizontal video of several minutes is long-form, so it
can show up in suggested videos, on the TV and in YouTube Kids, where families watch longer. It must not be
"clips edited together with little or no narrative" (YouTube's reused/inauthentic content policy), so every
compilation is framed as a show: an optional host intro and outro (vertical engine clips written by the run,
e.g. episodes/hb01.js), a titled "Up next" card before every story, a branded frame with the show title and a
story counter, and a theme that ties the stories together. See data/STRATEGY.md.

Spec file compilations/cNN.json:
  {"id": "c01", "title": "Pip's Gamer Fails", "theme": "gaming",
   "intro": "hb01", "outro": "hb02",            # optional, ids of rendered vertical clips in videos/
   "episodes": ["ep01", "ep03", "ep06"]}        # in play order, all must have videos/epNN.mp4

Usage
  python3 tools/compile.py c01              # writes videos/c01.mp4, thumbs/c01.jpg, qa/c01_sheet.png, qa/c01.txt
  python3 tools/compile.py c01 --max-mb 18  # size cap (jsDelivr serves GitHub files up to about 20 MB)

Needs ffmpeg/ffprobe and Pillow. Runs in the daily run's container (no browser needed); the compile workflow
runs it on GitHub only when the run could not.
"""
import argparse, json, os, re, shutil, subprocess, sys, tempfile

from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H, FPS = 1280, 720, 30
CARD_S = 2.4          # "Up next" card length
BG1, BG2 = (255, 201, 60), (255, 140, 66)      # Pip yellow to warm orange
INK = (45, 42, 74)
WHITE = (255, 255, 255)
ACCENT = (201, 184, 255)                       # Mochi lilac


def sh(*cmd, quiet=True):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        sys.exit(f'command failed: {" ".join(cmd)}\n{r.stderr[-3000:]}')
    return r.stdout


def duration(path):
    return float(sh('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path).strip())


def font(size, bold=True):
    names = ['DejaVuSans-Bold.ttf', 'DejaVuSans.ttf'] if bold else ['DejaVuSans.ttf']
    dirs = ['/usr/share/fonts/truetype/dejavu', '/usr/share/fonts/dejavu', '/usr/share/fonts/TTF']
    for d in dirs:
        for n in names:
            p = os.path.join(d, n)
            if os.path.exists(p):
                return ImageFont.truetype(p, size)
    out = subprocess.run(['fc-match', '-f', '%{file}', 'sans:bold' if bold else 'sans'], capture_output=True, text=True).stdout
    if out and os.path.exists(out):
        return ImageFont.truetype(out, size)
    return ImageFont.load_default()


def clean(text):
    """Titles carry emoji and #shorts; the cards use a plain font, so drop both."""
    text = re.sub(r'#\w+', '', text)
    text = ''.join(ch for ch in text if ord(ch) < 0x2190 or ch in '’‘“”…')
    return re.sub(r'\s+', ' ', text).strip()


_GRAD = {}


def gradient(w, h):
    if (w, h) in _GRAD:
        return _GRAD[(w, h)].copy()
    img = Image.new('RGB', (w, h), BG1)
    px = img.load()
    for y in range(h):
        for x in range(0, w, 4):
            t = (x / w * .6 + y / h * .4)
            c = tuple(int(BG1[i] + (BG2[i] - BG1[i]) * t) for i in range(3))
            for k in range(4):
                if x + k < w:
                    px[x + k, y] = c
    d = ImageDraw.Draw(img, 'RGBA')
    # soft Blorpish speech-bubble dots, fixed positions so every frame of the show matches
    for i in range(26):
        cx, cy = (i * 197) % w, (i * 131 + 40) % h
        r = 18 + (i * 7) % 34
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(255, 255, 255, 38))
    _GRAD[(w, h)] = img.copy()
    return img


def wrap(draw, text, fnt, maxw):
    words, lines, cur = text.split(), [], ''
    for wd in words:
        test = (cur + ' ' + wd).strip()
        if draw.textlength(test, font=fnt) <= maxw:
            cur = test
        else:
            if cur:
                lines.append(cur)
            cur = wd
    if cur:
        lines.append(cur)
    return lines


def outlined(draw, xy, text, fnt, fill=WHITE, stroke=INK, sw=6, anchor='la'):
    draw.text(xy, text, font=fnt, fill=fill, stroke_width=sw, stroke_fill=stroke, anchor=anchor)


def frame_bg(show_title, n, total, logo):
    """Background for a story: the vertical clip sits in the middle (405 px wide); side panels carry the show."""
    img = gradient(W, H)
    d = ImageDraw.Draw(img, 'RGBA')
    vw = int(H * 9 / 16)
    x0 = (W - vw) // 2
    d.rounded_rectangle([x0 - 14, -20, x0 + vw + 14, H + 20], radius=26, fill=INK)
    # left panel: show title
    side = x0 - 40
    f = font(46)
    lines = wrap(d, show_title, f, side - 40)[:4]
    y = H // 2 - len(lines) * 30
    for ln in lines:
        outlined(d, (40 + (side - 40) // 2, y), ln, f, anchor='ma'); y += 60
    if logo:
        lg = logo.resize((120, 120))
        img.paste(lg, (40 + (side - 40) // 2 - 60, 40), lg if lg.mode == 'RGBA' else None)
    # right panel: story counter
    rx = x0 + vw + 40
    cx = rx + (W - rx - 40) // 2
    outlined(d, (cx, H // 2 - 70), 'STORY', font(40), anchor='ma')
    outlined(d, (cx, H // 2 - 15), f'{n} of {total}', font(64), anchor='ma')
    outlined(d, (cx, H - 70), 'BLORP TOONS', font(30), fill=ACCENT, anchor='ma', sw=5)
    return img


def card(show_title, kicker, title, still, logo):
    img = gradient(W, H)
    d = ImageDraw.Draw(img, 'RGBA')
    if still is not None:
        sw_, sh_ = 300, 533
        st = still.resize((sw_, sh_))
        mask = Image.new('L', (sw_, sh_), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, sw_, sh_], radius=28, fill=255)
        shadow = Image.new('RGBA', (sw_ + 40, sh_ + 40), (0, 0, 0, 0))
        ImageDraw.Draw(shadow).rounded_rectangle([20, 20, sw_ + 20, sh_ + 20], radius=28, fill=(0, 0, 0, 90))
        shadow = shadow.filter(ImageFilter.GaussianBlur(10))
        img.paste(shadow, (W - sw_ - 110, (H - sh_) // 2 - 10), shadow)
        img.paste(st, (W - sw_ - 120, (H - sh_) // 2 - 20), mask)
        d = ImageDraw.Draw(img, 'RGBA')
    textw = (W - 300 - 120 - 80 - 40) if still is not None else W - 160
    outlined(d, (80, 90), kicker.upper(), font(52), fill=ACCENT)
    y = 190
    for ln in wrap(d, title, font(78), textw)[:3]:
        outlined(d, (80, y), ln, font(78), sw=8); y += 96
    outlined(d, (80, H - 90), show_title, font(34), sw=5)
    if logo:
        lg = logo.resize((90, 90))
        img.paste(lg, (W - 110, H - 110), lg if lg.mode == 'RGBA' else None)
    return img


def thumbnail(show_title, stills, out):
    """1280x720: 2-4 big words (spec "thumbTitle"), three story frames as tilted cards. Calm colors, no scary
    faces, no red arrows (STRATEGY.md section 5)."""
    img = gradient(W, H)
    n = len(stills)
    for i, st in enumerate(stills[:3]):
        cw, ch = 250, 444
        c = st.resize((cw, ch)).convert('RGBA')
        border = Image.new('RGBA', (cw + 20, ch + 20), (*WHITE, 255))
        border.paste(c, (10, 10), c)
        rot = border.rotate([-8, 4, -3][i], expand=True, resample=Image.BICUBIC)
        x = 470 + i * 260
        img.paste(rot, (x, 120 + (i % 2) * 40), rot)
    d = ImageDraw.Draw(img, 'RGBA')
    f = font(84)
    lines = wrap(d, show_title.upper(), f, 410)
    while len(lines) > 3 and f.size > 56:
        f = font(f.size - 8); lines = wrap(d, show_title.upper(), f, 410)
    lines = lines[:3]
    y = H // 2 - len(lines) * (f.size + 18) // 2
    for ln in lines:
        outlined(d, (40, y), ln, f, sw=10); y += f.size + 18
    img.convert('RGB').save(out, quality=90)


def still_of(video, t):
    tmp = tempfile.mktemp(suffix='.png')
    sh('ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{t:.2f}', '-i', video, '-frames:v', '1', tmp)
    im = Image.open(tmp).convert('RGB'); os.remove(tmp)
    return im


def best_still(ep, src, log):
    """The episode's own thumbnail moment (thumbT in episodes/epNN.js, or thumbnailFrame in the log); otherwise
    the brightest, busiest of six frames, so a dark beat (lights out, a dead screen) never becomes the face."""
    t = None
    js = os.path.join(ROOT, 'episodes', f'{ep}.js')
    if os.path.exists(js):
        m = re.search(r'thumbT:\s*([0-9.]+)', open(js).read())
        t = float(m.group(1)) if m else None
    if t is None:
        try:
            t = float(log.get(ep, {}).get('thumbnailFrame'))
        except (TypeError, ValueError):
            t = None
    if t is not None:
        return still_of(src, t)
    d = duration(src)
    best, score = None, -1
    for f in (.3, .4, .5, .6, .7, .8):
        im = still_of(src, d * f)
        g = im.convert('L').resize((90, 160))
        px = list(g.getdata()); mean = sum(px) / len(px)
        var = sum((p - mean) ** 2 for p in px) / len(px)
        sc = mean * (var ** .5)
        if sc > score:
            best, score = im, sc
    return best


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('cid')
    ap.add_argument('--max-mb', type=float, default=18.0)
    a = ap.parse_args()
    spec_p = os.path.join(ROOT, 'compilations', f'{a.cid}.json')
    spec = json.load(open(spec_p))
    log = {e['id']: e for e in json.load(open(os.path.join(ROOT, 'data', 'log.json')))}
    show = clean(spec['title'])
    eps = spec['episodes']
    for ep in eps + [x for x in (spec.get('intro'), spec.get('outro')) if x]:
        if not os.path.exists(os.path.join(ROOT, 'videos', f'{ep}.mp4')):
            sys.exit(f'videos/{ep}.mp4 is missing')
    logo_p = os.path.join(ROOT, 'data', 'channel_avatar.png')
    logo = Image.open(logo_p).convert('RGBA') if os.path.exists(logo_p) else None
    if logo:
        m = Image.new('L', logo.size, 0); ImageDraw.Draw(m).ellipse([0, 0, *logo.size], fill=255); logo.putalpha(m)

    work = tempfile.mkdtemp(prefix=f'{a.cid}_')
    segs = []
    vw = int(H * 9 / 16)
    norm = ['-r', str(FPS), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-pix_fmt', 'yuv420p',
            '-c:a', 'aac', '-b:a', '160k', '-ar', '44100', '-ac', '2']

    def place(src, n, total, label):
        bg = os.path.join(work, f'bg_{label}.png')
        frame_bg(show, n, total, logo).save(bg)
        out = os.path.join(work, f'seg_{len(segs):02d}.mp4')
        sh('ffmpeg', '-y', '-loglevel', 'error', '-loop', '1', '-i', bg, '-i', src,
           '-filter_complex', f'[1:v]scale={vw}:{H}:flags=lanczos,setsar=1[v];[0:v][v]overlay=(W-w)/2:0:shortest=1,format=yuv420p[o]',
           '-map', '[o]', '-map', '1:a', *norm, '-shortest', out)
        segs.append(out)

    def add_card(kicker, title, still):
        png = os.path.join(work, f'card_{len(segs):02d}.png')
        card(show, kicker, title, still, logo).save(png)
        out = os.path.join(work, f'seg_{len(segs):02d}.mp4')
        # a soft two-note chime so the card is not silent
        chime = "aevalsrc='0.18*sin(2*PI*660*t)*exp(-6*t)+0.15*sin(2*PI*880*(t-0.18))*exp(-6*(t-0.18))*gte(t,0.18)':s=44100:d=%s" % CARD_S
        sh('ffmpeg', '-y', '-loglevel', 'error', '-loop', '1', '-t', str(CARD_S), '-i', png, '-f', 'lavfi', '-i', chime,
           '-filter_complex', f"[0:v]zoompan=z='min(1.0+0.0008*on,1.05)':d={int(CARD_S * FPS)}:s={W}x{H}:fps={FPS},format=yuv420p[v]",
           '-map', '[v]', '-map', '1:a', *norm, '-t', str(CARD_S), out)
        segs.append(out)

    total = len(eps)
    if spec.get('intro'):
        place(os.path.join(ROOT, 'videos', f"{spec['intro']}.mp4"), 0, total, 'intro')
    for i, ep in enumerate(eps, 1):
        src = os.path.join(ROOT, 'videos', f'{ep}.mp4')
        still = best_still(ep, src, log)
        title = clean(log.get(ep, {}).get('title', ep))
        add_card('Up next' if i > 1 else 'First up', title, still)
        place(src, i, total, ep)
    if spec.get('outro'):
        place(os.path.join(ROOT, 'videos', f"{spec['outro']}.mp4"), total, total, 'outro')
    else:
        add_card('Thanks for watching', 'More Blorp Toons every day!', None)

    lst = os.path.join(work, 'list.txt')
    open(lst, 'w').write(''.join(f"file '{s}'\n" for s in segs))
    joined = os.path.join(work, 'joined.mp4')
    sh('ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', joined)
    dur = duration(joined)

    out = os.path.join(ROOT, 'videos', f'{a.cid}.mp4')
    abr = 128
    for attempt in range(3):
        vk = int((a.max_mb * 8 * 1024 * (0.93 - attempt * 0.08)) / dur - abr)
        vk = max(300, min(vk, 2500))
        sh('ffmpeg', '-y', '-loglevel', 'error', '-i', joined, '-c:v', 'libx264', '-preset', 'slow', '-b:v', f'{vk}k',
           '-maxrate', f'{int(vk * 1.4)}k', '-bufsize', f'{vk * 2}k', '-pix_fmt', 'yuv420p', '-r', str(FPS),
           '-c:a', 'aac', '-b:a', f'{abr}k', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-movflags', '+faststart', out)
        mb = os.path.getsize(out) / 1048576
        if mb <= a.max_mb:
            break
    else:
        sys.exit(f'{out} is {mb:.1f} MB, over {a.max_mb} MB')

    os.makedirs(os.path.join(ROOT, 'thumbs'), exist_ok=True)
    os.makedirs(os.path.join(ROOT, 'qa'), exist_ok=True)
    stills = []
    for ep in eps[:3]:
        src = os.path.join(ROOT, 'videos', f'{ep}.mp4')
        stills.append(best_still(ep, src, log))
    thumbnail(clean(spec.get('thumbTitle', show)), stills, os.path.join(ROOT, 'thumbs', f'{a.cid}.jpg'))
    times = ','.join(f'{dur * (i + .5) / 12:.2f}' for i in range(12))
    sheet = os.path.join(ROOT, 'qa', f'{a.cid}_sheet.png')
    tiles = [still_of(out, dur * (i + .5) / 12).resize((426, 240)) for i in range(12)]
    sh_img = Image.new('RGB', (426 * 4, 240 * 3), WHITE)
    for i, tl in enumerate(tiles):
        sh_img.paste(tl, ((i % 4) * 426, (i // 4) * 240))
    sh_img.save(sheet)
    vb = sh('ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,bit_rate', '-of', 'csv=p=0', out).strip()
    info = {'id': a.cid, 'duration': round(dur, 2), 'mb': round(mb, 2), 'video': vb, 'stories': eps,
            'chapters': chapters(spec, eps, log, segs)}
    open(os.path.join(ROOT, 'qa', f'{a.cid}.txt'), 'w').write(json.dumps(info, indent=1, ensure_ascii=False) + '\n')
    print(json.dumps(info, ensure_ascii=False))
    shutil.rmtree(work, ignore_errors=True)


def chapters(spec, eps, log, segs):
    """Chapter list for the description (YouTube needs 00:00 first, 3+ chapters, each 10 s or more)."""
    t, out, i = 0.0, [], 0
    names = []
    if spec.get('intro'):
        names.append('Hello from Pip!')
    for ep in eps:
        names += [None, clean(log.get(ep, {}).get('title', ep))]   # the card belongs to the story after it
    names.append('See you next time!' if spec.get('outro') else None)
    cur = None
    for s, nm in zip(segs, names):
        d = duration(s)
        if nm is None:   # card: merge into the next chapter's start
            cur = cur if cur is not None else t
        else:
            out.append((cur if cur is not None else t, nm)); cur = None
        t += d
    return [f'{int(s // 60)}:{int(s % 60):02d} {n}' for s, n in out]


if __name__ == '__main__':
    main()
