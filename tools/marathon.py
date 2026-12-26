#!/usr/bin/env python3
"""Full-episode marathon: joins finished originals (videos/lfNN.mp4) into one long 16:9 video for kids'
TV-style sessions. Each episode's opening title card and its end card are cut (kept on the last one),
so the marathon plays as one show; chapters carry each episode's title.

Usage: python3 tools/marathon.py m01 lf01 lf02 lf03 ... [--title "..."] [--kbps 1100]
Writes out/m01.mp4 (NOT committed: too big for git; upload it straight to Zernio, RUNBOOK 5c),
thumbs/m01.jpg, qa/m01.txt (duration, size, chapters) and qa/m01_sheet.png.
Why (data/STRATEGY.md 3e): kids' biggest YouTube videos are 20+ minute compilations watched on TV;
our originals get one day of views and stop, a marathon gives YouTube a long session to recommend.
"""
import json, os, re, subprocess, sys, argparse
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(HERE)

def sec(s):
    p = [int(x) for x in s.split(':')]; return p[0] * 60 + p[1] if len(p) == 2 else p[0] * 3600 + p[1] * 60 + p[2]

def fmt(t):
    t = int(round(t)); return f"{t // 3600}:{t % 3600 // 60:02d}:{t % 60:02d}" if t >= 3600 else f"{t // 60}:{t % 60:02d}"

def probe(f):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).decode().strip())

def cut_points(e, dur):
    ch = [(sec(c.split(' ', 1)[0]), c.split(' ', 1)[1] if ' ' in c else '') for c in e.get('chapters', [])]
    start = ch[1][0] if len(ch) > 1 and 'blorp toons' in ch[0][1].lower() else 0
    end = next((t for t, n in ch if n.strip().lower().startswith('the end')), dur)
    return start, end

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('id'); ap.add_argument('eps', nargs='+')
    ap.add_argument('--title'); ap.add_argument('--kbps', type=int, default=1100)
    a = ap.parse_args()
    log = json.load(open('data/log.json')); L = log if isinstance(log, list) else log['episodes']
    by = {e['id']: e for e in L}
    os.makedirs('out', exist_ok=True); os.makedirs('qa', exist_ok=True); os.makedirs('thumbs', exist_ok=True)
    parts, chapters, t = [], [], 0.0
    for i, ep in enumerate(a.eps):
        f = f'videos/{ep}.mp4'
        if not os.path.exists(f): sys.exit(f'missing {f}')
        e = by.get(ep) or sys.exit(f'{ep} not in log'); dur = probe(f)
        s, en = cut_points(e, dur)
        if i == len(a.eps) - 1: en = dur  # keep the last end card ("See you tomorrow!")
        if i == 0: s = 0                  # keep the very first opening
        title = re.sub(r'\s*\|.*$', '', e.get('title', ep))
        chapters.append(f"{fmt(t)} {title}"); parts.append((f, s, en)); t += en - s
    # concat with re-encode (filter) so every cut is frame-accurate
    inp, fl = [], []
    for k, (f, s, en) in enumerate(parts):
        inp += ['-ss', f'{s:.2f}', '-to', f'{en:.2f}', '-i', f]
        fl.append(f'[{k}:v]scale=1280:720,setsar=1,fps=30[v{k}];[{k}:a]aresample=48000[a{k}]')
    fl.append(''.join(f'[v{k}][a{k}]' for k in range(len(parts))) + f'concat=n={len(parts)}:v=1:a=1[v][a0];[a0]loudnorm=I=-14:TP=-1.5:LRA=11[a]')
    out = f'out/{a.id}.mp4'
    cmd = ['ffmpeg', '-y', '-loglevel', 'error', *inp, '-filter_complex', ';'.join(fl), '-map', '[v]', '-map', '[a]',
           '-c:v', 'libx264', '-preset', 'medium', '-b:v', f'{a.kbps}k', '-maxrate', f'{a.kbps * 3 // 2}k', '-bufsize', f'{a.kbps * 2}k',
           '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', out]
    subprocess.check_call(cmd)
    D = probe(out); mb = os.path.getsize(out) / 1e6
    # thumbnail: the four first episodes' designed thumbnails in a 2x2 grid with a banner
    from PIL import Image, ImageDraw, ImageFont
    th = [f'thumbs/{ep}.jpg' for ep in a.eps if os.path.exists(f'thumbs/{ep}.jpg')][:4]
    W, H = 1280, 720; img = Image.new('RGB', (W, H), '#1b1530')
    for k, p in enumerate(th):
        im = Image.open(p).convert('RGB').resize((W // 2, H // 2)); img.paste(im, ((k % 2) * W // 2, (k // 2) * H // 2))
    d = ImageDraw.Draw(img)
    fp = next((p for p in ['node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'] if os.path.exists(p)), None)
    words = f"{int(D // 60)} Minutes!" if D >= 600 else "Full Episodes!"
    try: font = ImageFont.truetype(fp, 100) if fp else ImageFont.load_default()
    except Exception: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 110)
    bw = d.textlength(words, font=font); x0, y0 = (W - bw) / 2, H / 2 - 75
    d.rounded_rectangle([x0 - 40, y0 - 10, x0 + bw + 40, y0 + 150], 40, fill='#ffe14d', outline='#1b1530', width=12)
    d.text((x0, y0), words, font=font, fill='#1b1530')
    img.save(f'thumbs/{a.id}.jpg', quality=92)
    # QA sheet: 12 frames
    times = [D * (i + .5) / 12 for i in range(12)]; tiles = []
    for k, tt in enumerate(times):
        fn = f'out/{a.id}_q{k}.png'
        subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{tt:.2f}', '-i', out, '-frames:v', '1', '-vf', 'scale=480:270', fn]); tiles.append(fn)
    sheet = Image.new('RGB', (480 * 4, 270 * 3))
    for k, fn in enumerate(tiles): sheet.paste(Image.open(fn), ((k % 4) * 480, (k // 4) * 270)); os.remove(fn)
    sheet.save(f'qa/{a.id}_sheet.png')
    open(f'qa/{a.id}.txt', 'w').write(f"duration {D:.1f}s ({fmt(D)})\nsize {mb:.1f} MB\nepisodes {' '.join(a.eps)}\nchapters:\n" + '\n'.join(chapters) + '\n')
    print(open(f'qa/{a.id}.txt').read())

if __name__ == '__main__':
    main()
