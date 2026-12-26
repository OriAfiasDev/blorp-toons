import sys, base64, json, subprocess, os, argparse
from playwright.sync_api import sync_playwright
ap = argparse.ArgumentParser(); ap.add_argument('ep'); ap.add_argument('--stills'); ap.add_argument('--thumb', action='store_true'); ap.add_argument('--fps', type=int, default=30)
a = ap.parse_args()
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
with sync_playwright() as p:
    exe = next((c for c in ('/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser') if os.path.exists(c)), None)
    b = p.chromium.launch(executable_path=exe, args=['--no-sandbox', '--disable-gpu']) if exe else p.chromium.launch(args=['--no-sandbox'])
    land = a.ep.startswith('lf')
    pg = b.new_page(viewport={'width': 1920, 'height': 1080} if land else {'width': 1080, 'height': 1920})
    pg.on('console', lambda m: print('[console]', m.text) if m.type in ('error', 'warning') else None)
    pg.on('pageerror', lambda e: print('[pageerror]', e))
    pg.goto(f'file://{HERE}/engine/index.html?ep={a.ep}')
    pg.wait_for_function('window.READY === true', timeout=30000)
    meta = pg.evaluate('getMeta()')
    json.dump(meta, open(f'{OUT}/{a.ep}.json', 'w'), indent=1)
    if a.thumb:
        d = pg.evaluate('thumbPNG()')
        if not d: print('no designed thumb'); b.close(); sys.exit(3)
        fn = f'{OUT}/{a.ep}_thumb.png'; open(fn, 'wb').write(base64.b64decode(d.split(',')[1])); print(fn); b.close(); sys.exit(0)
    if a.stills:
        for s in a.stills.split(','):
            d = pg.evaluate(f'framePNG({float(s)})')
            fn = f'{OUT}/{a.ep}_still_{s}.png'; open(fn, 'wb').write(base64.b64decode(d.split(',')[1])); print(fn)
        b.close(); sys.exit(0)
    n = int(round(meta['duration'] * a.fps)); tmp = f'{OUT}/{a.ep}_video.tmp.mp4'
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(a.fps), '-c:v', 'mjpeg', '-i', '-',
                           '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
    B = 8
    for i in range(0, n, B):
        ts = [k / a.fps for k in range(i, min(n, i + B))]
        for d in pg.evaluate('ts => frameJPEG(ts)', ts): ff.stdin.write(base64.b64decode(d.split(',')[1]))
    ff.stdin.close(); rc = ff.wait(); b.close()
    if rc == 0: os.replace(tmp, f'{OUT}/{a.ep}_video.mp4'); print('video ok', n, 'frames')
    else: print('ffmpeg failed', rc); sys.exit(1)
