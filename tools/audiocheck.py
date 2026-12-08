"""Audio sanity check for a finished video: peak, loudness per second, long silences, plus a waveform/spectrogram png.
  python3 tools/audiocheck.py ep04"""
import sys, json, subprocess, numpy as np
from scipy.io import wavfile
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
ep = sys.argv[1]
subprocess.run(f'ffmpeg -y -loglevel error -i videos/{ep}.mp4 -ac 1 -ar 16000 /tmp/_a.wav', shell=True, check=True)
sr, x = wavfile.read('/tmp/_a.wav'); x = x / 32768
rms = np.array([np.sqrt(np.mean(x[i:i + sr // 2] ** 2)) for i in range(0, len(x), sr // 2)])
quiet = np.where(rms < 0.003)[0]
runs, cur = [], []
for q in quiet:
    if cur and q != cur[-1] + 1: runs.append(cur); cur = []
    cur.append(q)
if cur: runs.append(cur)
long_sil = [(r[0] / 2, (r[-1] + 1) / 2) for r in runs if len(r) >= 6]
print('peak', round(float(np.abs(x).max()), 3), '| mean rms', round(float(rms.mean()), 4), '| silences >=3s:', long_sil or 'none')
fig, ax = plt.subplots(2, 1, figsize=(16, 6), sharex=True)
ax[0].plot(np.arange(len(x)) / sr, x, lw=.3); ax[0].set_ylim(-1, 1)
try:
    m = json.load(open(f'out/{ep}.json'))
    for l in m['lines']: ax[0].axvspan(l['t'], l['t'] + l['dur'], color='orange', alpha=.25)
    for s in m['sfx']: ax[0].axvline(s['t'], color='r', lw=.4)
except FileNotFoundError: pass
ax[1].specgram(x, NFFT=512, Fs=sr, noverlap=256, cmap='magma'); ax[1].set_ylim(0, 8000)
plt.tight_layout(); plt.savefig(f'out/{ep}_audio.png', dpi=70); print(f'out/{ep}_audio.png')
