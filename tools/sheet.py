"""Contact sheet for checking frames.
  python3 tools/sheet.py stills ep04            -> out/ep04_sheet.png from out/ep04_still_*.png
  python3 tools/sheet.py video ep04 1.5,4,8,12  -> out/ep04_vsheet.png from videos/ep04.mp4"""
import sys, glob, subprocess
from PIL import Image
mode, ep = sys.argv[1], sys.argv[2]
TW, TH = (480, 270) if ep.startswith('lf') else (360, 640)  # landscape originals (lfNN) vs Shorts
if mode == 'stills':
    fs = sorted(glob.glob(f'out/{ep}_still_*.png'), key=lambda f: float(f.rsplit('_', 1)[1][:-4]))
    ims = [Image.open(f).resize((TW, TH)) for f in fs]; out = f'out/{ep}_sheet.png'
else:
    ims = []
    for s in sys.argv[3].split(','):
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', s, '-i', f'videos/{ep}.mp4', '-frames:v', '1', '-vf', f'scale={TW}:{TH}', f'/tmp/_f{s}.png'], check=True)
        ims.append(Image.open(f'/tmp/_f{s}.png'))
    out = f'out/{ep}_vsheet.png'
cols = 4; rows = (len(ims) + cols - 1) // cols
sh = Image.new('RGB', (TW * cols, TH * rows))
for i, im in enumerate(ims): sh.paste(im, ((i % cols) * TW, (i // cols) * TH))
sh.save(out); print(out)
