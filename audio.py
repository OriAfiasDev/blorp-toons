"""Procedural audio: gibberish cartoon voices, cartoon SFX and original background music.
Usage: python3 audio.py out/ep01.json out/ep01.wav"""
import sys, json, math, zlib
import numpy as np
from scipy.signal import lfilter, butter, sosfilt
from scipy.io import wavfile

SR = 48000
def tt(d): return np.arange(int(d * SR)) / SR
def env_adsr(n, a=.01, d=.05, s=.7, r=.05):
    e = np.ones(n) * s; A, D, R = int(a * SR), int(d * SR), int(r * SR)
    A = min(A, n); e[:A] = np.linspace(0, 1, A, endpoint=False)
    D = min(D, n - A); e[A:A + D] = np.linspace(1, s, D, endpoint=False)
    R = min(R, n); e[n - R:] *= np.linspace(1, 0, R)
    return e
def expdec(n, k): return np.exp(-np.arange(n) / SR * k)
def sweep_phase(f): return 2 * np.pi * np.cumsum(f) / SR
def saw(f): ph = np.cumsum(f) / SR; return 2 * (ph % 1) - 1
def sq(f, duty=.5): ph = np.cumsum(f) / SR; return np.where(ph % 1 < duty, 1., -1.)
def tri(f): ph = np.cumsum(f) / SR; return 2 * np.abs(2 * (ph % 1) - 1) - 1
def noise(n, rng=np.random): return rng.uniform(-1, 1, n)
def bp(x, lo, hi, order=2):
    hi = min(hi, SR / 2 - 100); lo = max(lo, 20)
    return sosfilt(butter(order, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lp(x, f, order=2): return sosfilt(butter(order, min(f, SR / 2 - 100), 'lowpass', fs=SR, output='sos'), x)
def hp(x, f, order=2): return sosfilt(butter(order, f, 'highpass', fs=SR, output='sos'), x)
def peak(x, f0, q):  # RBJ constant-peak bandpass
    w = 2 * np.pi * f0 / SR; al = np.sin(w) / (2 * q)
    b = np.array([al, 0, -al]); a = np.array([1 + al, -2 * np.cos(w), 1 - al]); return lfilter(b / a[0], a / a[0], x)
def norm(x, p=1.0): m = np.max(np.abs(x)) + 1e-9; return x / m * p
def add(buf, x, t, g=1.0):
    i = int(t * SR);
    if i >= len(buf): return
    j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i] * g

# ---------------- voices ----------------
VOWELS = {'a': (800, 1250, 2600), 'e': (520, 1850, 2550), 'i': (320, 2300, 3000), 'o': (520, 900, 2450), 'u': (360, 780, 2300)}
VOICE = {
    'pip': dict(f0=300, fs=1.18, rate=10.5, bright=1.0),
    'bo': dict(f0=128, fs=.9, rate=6.8, bright=.8),
    'mom': dict(f0=205, fs=1.04, rate=8.5, bright=.9),
    'kid1': dict(f0=270, fs=1.12, rate=9.5, bright=.95), 'kid2': dict(f0=340, fs=1.22, rate=11, bright=1.05),
    'kid3': dict(f0=230, fs=1.08, rate=8.5, bright=.9), 'teacher': dict(f0=170, fs=1.0, rate=7, bright=.85),
}
CONS = list('bdgkptmnlswhyr')

def formant_voice(f0, n, vowel, fs, bright, rng, breath=.04, drive=1.0):
    src = saw(f0) * .7 + sq(f0, .3) * .15 + noise(n, rng) * breath
    F = VOWELS[vowel]; out = np.zeros(n)
    for k, (fr, g) in enumerate(zip(F, (1, .55 * bright, .3 * bright))):
        out += peak(src, fr * fs, 5 + 3 * k) * g
    if drive > 1: out = np.tanh(out * drive) / np.tanh(drive)
    return out

def syllable(v, f0a, f0b, dur, rng, vowel=None, cons=None, mood='talk'):
    n = int(dur * SR); fs, br = v['fs'], v['bright']
    cons = cons if cons is not None else rng.choice(CONS); vowel = vowel or rng.choice(list('aeiou'), p=[.3, .2, .15, .2, .15])
    cn = int(min(.045, dur * .3) * SR)
    f = np.linspace(f0a, f0b, n) * (1 + .012 * np.sin(2 * np.pi * 5.5 * np.arange(n) / SR))
    drive = 2.6 if mood in ('angry', 'scream') else 1.0
    voiced = formant_voice(f, n, vowel, fs, br, rng, .03 if mood != 'whisper' else 1.0, drive)
    if mood == 'whisper': voiced = formant_voice(f, n, vowel, fs, br, rng, 1.0) * 0 + peak(noise(n, rng), VOWELS[vowel][1] * fs, 4) * .6 + peak(noise(n, rng), VOWELS[vowel][0] * fs, 3) * .4
    e = env_adsr(n, .012, .05, .8, min(.04, dur * .3)); out = voiced * e
    if cons in 'ptkbdg':
        b = bp(noise(cn, rng), 1500 if cons in 'pb' else 3000, 6000) * expdec(cn, 90) * (.9 if cons in 'ptk' else .5)
        out[:cn] = out[:cn] * np.linspace(0, 1, cn) ** 2 + b
    elif cons in 'sh':
        b = (hp(noise(cn * 2, rng), 4000) if cons == 's' else bp(noise(cn * 2, rng), 800, 3000)) * env_adsr(cn * 2, .01, .02, .8, .02) * .45
        out = np.concatenate([b, out])
    elif cons in 'mn':
        out[:cn] = lp(out[:cn], 400) * 1.4
    return out

def voice_line(who, mood, dur, seed):
    rng = np.random.RandomState(seed)
    if who == 'mochi': return cat_line(mood, dur, rng)
    v = VOICE.get(who, VOICE['kid1']); f0 = v['f0']; parts = []
    if mood == 'laugh':
        k = max(2, int(dur / .17)); vw = 'a' if who != 'pip' else 'e'
        for i in range(k):
            fa = f0 * (1.45 - .4 * i / k); parts.append(syllable(v, fa, fa * .9, .12, rng, vw, 'h')); parts.append(np.zeros(int(.045 * SR)))
    elif mood == 'shock':
        parts.append(syllable(v, f0 * 1.5, f0 * 2.0, dur * .85, rng, 'a', 'w'))
    elif mood == 'scream':
        n = int(dur * SR); f = f0 * 1.9 * (1 + .05 * np.sin(2 * np.pi * 7 * np.arange(n) / SR)) * np.linspace(1, .8, n)
        parts.append(formant_voice(f, n, 'a', v['fs'], v['bright'], rng, .2, 3) * env_adsr(n, .02, .1, .9, .15))
    elif mood == 'cry':
        n = int(dur * SR); f = f0 * 1.35 * (1 + .09 * np.sin(2 * np.pi * 6.5 * np.arange(n) / SR)) * np.linspace(1.1, .75, n)
        a = formant_voice(f, n, 'u', v['fs'], v['bright'], rng, .08) * .5 + formant_voice(f, n, 'a', v['fs'], v['bright'], rng, .08) * np.linspace(0, 1, n) ** .5
        parts.append(a * env_adsr(n, .05, .1, .9, .2) * (.75 + .25 * np.sin(2 * np.pi * 3 * np.arange(n) / SR)))
    elif mood == 'shush':
        n = int(dur * SR); parts.append(bp(noise(n, rng), 1800, 7000) * env_adsr(n, .05, .1, .8, .15) * .6)
    elif mood == 'gasp':
        n = int(dur * SR); parts.append(bp(noise(n, rng), 700, 4000) * np.linspace(0, 1, n) ** 2 * env_adsr(n, .01, .01, 1, .03) * .7)
    else:
        k = max(1, int(round(dur * v['rate']))); sd = dur / k
        for i in range(k):
            x = i / max(1, k - 1)
            if mood == 'happy': c = 1.1 + .25 * math.sin(x * math.pi)
            elif mood == 'angry': c = 1.0 + .2 * (1 - x) + rng.uniform(-.1, .1)
            elif mood == 'question': c = .95 + .6 * x ** 2
            elif mood == 'sad': c = 1.0 - .25 * x
            elif mood == 'whisper': c = 1
            else: c = 1.0 + .18 * math.sin(x * math.pi * 1.3) + rng.uniform(-.08, .08)
            fa = f0 * c * rng.uniform(.92, 1.1); fb = fa * rng.uniform(.9, 1.08)
            if mood == 'question' and i == k - 1: fb = fa * 1.35
            parts.append(syllable(v, fa, fb, sd * rng.uniform(.75, .95), rng, mood=mood))
            parts.append(np.zeros(int(sd * .12 * SR)))
    out = np.concatenate(parts)
    g = {'angry': 1.0, 'scream': .9, 'whisper': .55, 'shush': .7}.get(mood, .85)
    return norm(out, g)

def cat_line(mood, dur, rng):
    n = int(max(dur, .3) * SR); x = np.linspace(0, 1, n)
    if mood == 'purr':
        f = 26 + 0 * x; src = (sq(f, .2) * .5 + noise(n, rng) * .5); return norm(lp(src, 500) * env_adsr(n, .05, .1, .9, .1), .6)
    base = 560 if mood != 'evil' else 300
    f = base * (1 + .55 * np.sin(np.pi * x) - .15 * x)
    src = saw(f) * .7 + noise(n, rng) * .05
    f1 = np.interp(x, [0, .35, 1], [350, 900, 420]); f2 = np.interp(x, [0, .35, 1], [2300, 1300, 800])
    out = np.zeros(n); blk = 480
    for s in range(0, n, blk):
        e = min(n, s + blk); m = (s + e) // 2
        out[s:e] = peak(src[max(0, s - 960):e], f1[m] * 1.3, 6)[-(e - s):] + .6 * peak(src[max(0, s - 960):e], f2[m] * 1.3, 8)[-(e - s):]
    if mood == 'evil': out = np.tanh(out * 2)
    return norm(out * env_adsr(n, .04, .1, .85, .12), .75)

# ---------------- SFX ----------------
def S_pop(p=1):
    d = tt(.09); f = np.linspace(500 * p, 1300 * p, len(d)); return np.sin(sweep_phase(f)) * expdec(len(d), 40) * .8
def S_hit(p=1):
    n = int(.22 * SR); th = np.sin(sweep_phase(np.linspace(220, 50, n))) * expdec(n, 18)
    pew = sq(np.linspace(1400 * p, 300, int(.09 * SR))) * expdec(int(.09 * SR), 25) * .25
    out = th * .8 + lp(noise(n), 2500) * expdec(n, 40) * .6; out[:len(pew)] += pew; return out
def S_clicks(dur=2, p=1):
    out = np.zeros(int(dur * SR)); rng = np.random.RandomState(3); t = 0
    while t < dur - .05:
        n = int(.012 * SR); c = hp(noise(n, rng), 2500) * expdec(n, 300) * .5 + np.sin(sweep_phase(np.full(n, 2200 + rng.uniform(-300, 300)))) * expdec(n, 400) * .25
        add(out, c, t); t += rng.uniform(.035, .08)
    return out
def S_ding(p=1):
    n = int(1.0 * SR); d = tt(1.0); return (np.sin(2 * np.pi * 1318 * p * d) + .5 * np.sin(2 * np.pi * 2637 * p * d) + .25 * np.sin(2 * np.pi * 3951 * p * d)) * expdec(n, 5) * .45
def S_bloop_down(p=1):
    n = int(.2 * SR); f = np.linspace(300 + 600 * p, 90 + 200 * p, n) * (1 + .05 * np.sin(2 * np.pi * 30 * np.arange(n) / SR)); return lp(sq(f), 2000) * env_adsr(n, .005, .02, .8, .05) * .45
def S_bloop_up(p=1):
    n = int(.16 * SR); f = np.linspace(200 + 200 * p, 500 + 800 * p, n); return lp(sq(f), 2500) * env_adsr(n, .005, .02, .8, .04) * .4
def S_scratch(p=1):
    n = int(.42 * SR); x = np.linspace(0, 1, n); fc = np.interp(x, [0, .3, .55, 1], [500, 2600, 700, 1800])
    src = noise(n) * .6 + saw(fc * .5) * .4; out = np.zeros(n); blk = 240
    for s in range(0, n, blk):
        e = min(n, s + blk); out[s:e] = peak(src[max(0, s - 480):e], fc[(s + e) // 2], 3)[-(e - s):]
    return norm(out * env_adsr(n, .005, .05, .9, .06), .8)
def S_zoom(p=1):
    n = int(.5 * SR); x = np.linspace(0, 1, n); return (bp(noise(n), 400, 3000) * x ** 2 * .4 + np.sin(sweep_phase(np.linspace(60, 140, n))) * x * .5) * env_adsr(n, .01, .01, 1, .05)
def S_crickets(dur=1.5, p=1):
    out = np.zeros(int(dur * SR)); t = 0; k = 0
    while t < dur - .1:
        for j in range(3):
            n = int(.022 * SR); c = np.sin(2 * np.pi * (4400 + 300 * (k % 2)) * np.arange(n) / SR) * np.sin(np.pi * np.arange(n) / n) * .18; add(out, c, t + j * .03)
        t += .42 + .1 * (k % 2); k += 1
    return out
def S_whoosh(p=1):
    n = int(.36 * SR); x = np.linspace(0, 1, n); fc = np.interp(x, [0, .5, 1], [300, 3200 * p, 700]); src = noise(n); out = np.zeros(n); blk = 240
    for s in range(0, n, blk):
        e = min(n, s + blk); out[s:e] = peak(src[max(0, s - 480):e], fc[(s + e) // 2], 1.5)[-(e - s):]
    return norm(out * np.sin(np.pi * x) ** 1.5, .7)
def S_zip(p=1):
    n = int(.2 * SR); x = np.linspace(0, 1, n); return norm(bp(noise(n), 1500, 7000) * np.sin(np.pi * x) ** 2 + sq(np.linspace(900 * p, 400 * p, n)) * .15 * np.sin(np.pi * x), .6)
def S_notif(p=1):
    a = np.sin(2 * np.pi * 880 * tt(.14)) * expdec(int(.14 * SR), 18); b = np.sin(2 * np.pi * 1320 * tt(.5)) * expdec(int(.5 * SR), 8)
    return np.concatenate([a, b]) * .45
def S_steam(p=1):
    n = int(1.3 * SR); x = np.linspace(0, 1, n); return hp(noise(n), 3500) * env_adsr(n, .1, .1, .9, .3) * (.7 + .3 * np.sin(2 * np.pi * 9 * x * 1.3)) * .35 + np.sin(sweep_phase(np.linspace(1800, 2600, n))) * env_adsr(n, .3, .1, .9, .2) * .08
def S_crash(p=1):
    n = int(1.4 * SR); d = tt(1.4); out = lp(noise(n), 3000) * expdec(n, 4) * .8
    for f in (523, 787, 1213, 1677, 2311): out += np.sin(2 * np.pi * f * d + np.random.rand() * 6) * expdec(n, 3 + f / 600) * .15
    for k in range(4): add(out, np.sin(sweep_phase(np.linspace(160, 40, int(.2 * SR)))) * expdec(int(.2 * SR), 15) * .7, .08 * k + np.random.rand() * .05)
    return norm(out, .9)
def S_buzzer(p=1):
    n = int(.6 * SR); d = np.arange(n); return lp(sq(np.full(n, 118.)) + sq(np.full(n, 124.)), 1800) * env_adsr(n, .01, .05, .9, .05) * .28
def S_trombone(p=1):
    notes = [(293.7, .36), (277.2, .36), (261.6, .36), (246.9, 1.2)]; parts = []
    for i, (f, d) in enumerate(notes):
        n = int(d * SR); x = np.linspace(0, 1, n); fv = f * (1 + (.03 * np.sin(2 * np.pi * 6 * x * d) * x if i == 3 else 0 * x))
        src = saw(fv) * .8; cut = np.interp(x, [0, .25, .8, 1], [350, 1600, 900, 300]); out = np.zeros(n); blk = 240
        for s in range(0, n, blk):
            e = min(n, s + blk); out[s:e] = lp(src[max(0, s - 480):e], cut[(s + e) // 2])[-(e - s):]
        parts.append(out * env_adsr(n, .03, .05, .85, .06))
    return norm(np.concatenate(parts), .6)
def S_melt(p=1):
    n = int(1.1 * SR); x = np.linspace(0, 1, n); f = np.interp(x, [0, 1], [700, 70]) * (1 + .08 * np.sin(2 * np.pi * 11 * x * 1.1)); return lp(saw(f), 1500) * env_adsr(n, .02, .1, .8, .2) * .45
def S_boing(p=1):
    n = int(.65 * SR); x = np.arange(n) / SR; f = 260 * p + 160 * p * np.sin(2 * np.pi * 9 * x) * np.exp(-4 * x); return np.sin(sweep_phase(f)) * np.exp(-5 * x) * .6
def S_thud(p=1):
    n = int(.3 * SR); return (np.sin(sweep_phase(np.linspace(140 * p, 40, n))) * .9 + lp(noise(n), 800) * .4) * expdec(n, 14)
def S_slam(p=1):
    n = int(.5 * SR); return norm((np.sin(sweep_phase(np.linspace(180, 45, n))) * .9 + lp(noise(n), 2500) * .7) * expdec(n, 10), .9)
def S_tick(p=1):
    n = int(.03 * SR); return bp(noise(n), 2500 * p, 6000) * expdec(n, 200) * .6
def S_stamp(p=1):
    n = int(.25 * SR); return norm(lp(noise(n), 1200) * expdec(n, 25) + np.sin(sweep_phase(np.linspace(120, 50, n))) * expdec(n, 20), .85)
def S_scribble(dur=.6, p=1):
    n = int(dur * SR); x = np.arange(n) / SR; return bp(noise(n), 2000, 7000) * (.5 + .5 * np.abs(np.sin(2 * np.pi * 13 * x))) * env_adsr(n, .02, .02, .9, .05) * .35
def S_sparkle(p=1):
    out = np.zeros(int(.9 * SR))
    for k, f in enumerate([1568, 2093, 2637, 3136, 4186]): add(out, np.sin(2 * np.pi * f * tt(.4)) * expdec(int(.4 * SR), 10) * .18, k * .07)
    return out
def S_gulp(p=1):
    n = int(.25 * SR); return np.sin(sweep_phase(np.interp(np.linspace(0, 1, n), [0, .4, 1], [500, 200, 350]))) * env_adsr(n, .01, .05, .8, .08) * .5
def S_creak(p=1):
    n = int(.6 * SR); x = np.linspace(0, 1, n); f = 180 * p + 60 * np.sin(2 * np.pi * 1.5 * x); src = sq(f, .15) * (1 + np.random.rand(n) * .3)
    return norm(peak(src, 900, 4) * env_adsr(n, .05, .1, .8, .15) * (np.random.rand(n) > .3), .55)
def S_switch(p=1):
    n = int(.06 * SR); return hp(noise(n), 1500) * expdec(n, 120) * .7 + np.sin(2 * np.pi * 1800 * tt(.06)) * expdec(n, 150) * .3
def S_rimshot(p=1):
    out = np.zeros(int(1.2 * SR))
    for k in range(2): add(out, (np.sin(sweep_phase(np.linspace(300, 180, int(.12 * SR)))) * .5 + bp(noise(int(.12 * SR)), 1000, 4000) * .5) * expdec(int(.12 * SR), 30), k * .18)
    add(out, hp(noise(int(1 * SR)), 5000) * expdec(int(1 * SR), 5) * .5 + bp(noise(int(1 * SR)), 3000, 9000) * expdec(int(1 * SR), 4) * .3, .4)
    return out
def S_ghost(p=1):
    n = int(1.2 * SR); x = np.linspace(0, 1, n); f = 420 * (1 + .1 * np.sin(2 * np.pi * 4 * x * 1.2)) * np.interp(x, [0, .3, 1], [.8, 1.2, .9])
    return np.sin(sweep_phase(f)) * env_adsr(n, .2, .1, .9, .3) * .35
def S_tiptoe(p=1):
    n = int(.08 * SR); return np.sin(2 * np.pi * 900 * p * tt(.08)) * expdec(n, 50) * .4 + bp(noise(n), 2000, 5000) * expdec(n, 80) * .2
def S_drumroll(dur=1.0, p=1):
    out = np.zeros(int(dur * SR)); t = 0
    while t < dur - .03:
        add(out, bp(noise(int(.03 * SR)), 1500, 6000) * expdec(int(.03 * SR), 60) * (.3 + .4 * t / dur), t); t += .035
    return out
def S_heartbeat(p=1):
    out = np.zeros(int(.8 * SR))
    for k, g in [(0, 1), (.18, .7)]: add(out, np.sin(sweep_phase(np.linspace(70, 40, int(.12 * SR)))) * expdec(int(.12 * SR), 25) * g * .9, k)
    return out
def S_magic(p=1):
    n = int(.8 * SR); out = np.zeros(n)
    for k in range(10): add(out, np.sin(2 * np.pi * (1200 + k * 180) * tt(.15)) * expdec(int(.15 * SR), 20) * .15, k * .05)
    return out
def S_flush(p=1):
    n = int(1.2 * SR); x = np.linspace(0, 1, n); return lp(noise(n), 1200) * np.sin(np.pi * x) * .6
def S_honk(p=1):
    n = int(.35 * SR); return lp(saw(np.full(n, 330 * p)) + saw(np.full(n, 415 * p)), 2500) * env_adsr(n, .01, .05, .9, .05) * .3
def S_fart_free_horn(p=1): return S_honk(p)
def S_rewind(dur=1.0, p=1):  # warbly VHS tape rewind (added 2026-12-08)
    n = int(dur * SR); x = np.linspace(0, 1, n)
    f = (900 + 600 * np.sin(2 * np.pi * 9 * x * dur)) * p * (1 + .6 * x)
    tone = sq(f, .3) * .12 + saw(f * 1.5) * .06
    hiss = bp(noise(n), 2500, 9000) * .35
    chirp = np.sin(sweep_phase(np.interp((x * dur * 7) % 1, [0, 1], [2400 * p, 600 * p]))) * .15
    env = np.minimum(1, x / .05) * np.minimum(1, (1 - x) / .08)
    return norm((tone + hiss + chirp) * env, .6)

SFX = {k[2:]: v for k, v in globals().items() if k.startswith('S_')}

# ---------------- music ----------------
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)
def ks_pluck(f, d, bright=.5, rng=np.random):
    n = int(d * SR); N = max(2, int(SR / f)); buf = rng.uniform(-1, 1, N) * 1.0; buf = lp(buf, 2000 + 6000 * bright, 1) if N > 20 else buf
    out = np.zeros(n); idx = 0; prev = 0
    for i in range(n):
        v = buf[idx]; nv = .5 * (v + buf[(idx + 1) % N]) * .996; buf[idx] = nv; out[i] = v; idx = (idx + 1) % N
    return out * env_adsr(n, .002, .05, 1, .03)
_ks_cache = {}
def pluck(f, d, bright=.5):
    key = (round(f, 2), round(d, 3), bright)
    if key not in _ks_cache: _ks_cache[key] = ks_pluck(f, d, bright, np.random.RandomState(int(f)))
    return _ks_cache[key]
def glock(f, d):
    x = tt(d); n = len(x); return (np.sin(2 * np.pi * f * x) + .4 * np.sin(2 * np.pi * f * 2.76 * x) * expdec(n, 12) + .2 * np.sin(2 * np.pi * f * 5.4 * x) * expdec(n, 25)) * expdec(n, 6) * env_adsr(n, .002, .01, 1, .02)
def bassnote(f, d, kind='sq'):
    n = int(d * SR); src = sq(np.full(n, f), .4) if kind == 'sq' else tri(np.full(n, f)); return lp(src, 900) * env_adsr(n, .005, .08, .6, .03)
def kick(): n = int(.25 * SR); return np.sin(sweep_phase(np.linspace(150, 45, n))) * expdec(n, 14)
def snare(): n = int(.18 * SR); return bp(noise(n), 1000, 7000) * expdec(n, 22) * .55 + np.sin(2 * np.pi * 200 * tt(.18)) * expdec(n, 30) * .3
def hat(): n = int(.05 * SR); return hp(noise(n), 7000) * expdec(n, 90) * .35
def clap():
    n = int(.2 * SR); out = np.zeros(n)
    for k in range(3): add(out, bp(noise(int(.02 * SR)), 1200, 4000) * .5, k * .011)
    out += bp(noise(n), 1200, 4000) * expdec(n, 25) * .4; return out
def snap(): n = int(.06 * SR); return bp(noise(n), 1800, 5000) * expdec(n, 80) * .6

PROG = {'bouncy': [(0, 'maj'), (7, 'maj'), (9, 'min'), (5, 'maj')], 'quirky': [(0, 'maj'), (5, 'maj'), (2, 'min'), (7, 'maj')],
        'sneaky': [(0, 'min'), (0, 'min'), (8, 'maj'), (7, 'maj')]}
def chord_notes(root, q): return [root, root + (4 if q == 'maj' else 3), root + 7]

def music_loop(style, bpm, seed, bars=8):
    rng = np.random.RandomState(seed); key = 48 + seed % 7 if style != 'sneaky' else 45 + seed % 5
    beat = 60 / bpm; L = bars * 4 * beat; out = np.zeros(int(L * SR) + SR); prog = PROG[style]
    lead_prev = 0
    for b in range(bars):
        root, q = prog[b % 4]; cn = chord_notes(key + root, q); t0 = b * 4 * beat
        for s in range(8):  # eighths
            t = t0 + s * beat / 2
            if style in ('bouncy', 'quirky'):
                if s in (0, 4): add(out, kick(), t, .9)
                if s in (2, 6): add(out, snare() if style == 'bouncy' else clap(), t, .6)
                add(out, hat(), t, .5 if s % 2 else .3)
                if s in (0, 3, 4, 6): add(out, bassnote(NOTE(cn[0] - 12 + (12 if s == 6 else 0)), beat * .45), t, .55)
                if s % 2 == 1 and style == 'bouncy': [add(out, pluck(NOTE(m + 12), beat * .5, .6), t, .16) for m in cn]
                if style == 'quirky' and s % 2 == 0: [add(out, pluck(NOTE(m + 12), beat * .9, .7), t + i * .012, .14) for i, m in enumerate(cn)]
            else:  # sneaky
                if s % 2 == 0:
                    walk = [cn[0], cn[0] + 3, cn[0] + 5, cn[0] + 6, cn[0] + 7, cn[0] + 6, cn[0] + 5, cn[0] + 3][s]
                    add(out, pluck(NOTE(walk - 12), beat * .3, .3), t, .5)
                if s in (2, 6): add(out, snap(), t, .55)
                if s in (0, 4): add(out, kick(), t, .35)
            # lead
            if rng.rand() < (.55 if style != 'sneaky' else .22):
                cand = [m + 24 for m in cn] + [cn[0] + 26, cn[0] + 33]
                m = cand[min(len(cand) - 1, max(0, lead_prev + rng.randint(-2, 3)))]; lead_prev = cand.index(m) if m in cand else 0
                add(out, glock(NOTE(m), beat * .9), t, .2 if style != 'sneaky' else .16)
    return out[:int(L * SR)]

def build_music(spec, dur):
    out = np.zeros(int(dur * SR) + SR); style, bpm, seed = spec.get('style', 'bouncy'), spec.get('bpm', 120), spec.get('seed', 1)
    cache = {}
    for sec in spec.get('sections', [{'t0': 0, 't1': dur}]):
        tempo = sec.get('tempo', 1); k = (tempo,)
        if k not in cache: cache[k] = music_loop(sec.get('style', style), bpm * tempo, seed)
        loop = cache[k]; n = int((sec['t1'] - sec['t0']) * SR); reps = n // len(loop) + 1
        seg = np.tile(loop, reps)[:n].copy(); fi = int(.02 * SR); fo = int((.01 if sec.get('cut') else .25) * SR)
        seg[:fi] *= np.linspace(0, 1, fi); seg[-fo:] *= np.linspace(1, 0, fo); add(out, seg, sec['t0'], sec.get('gain', 1))
    return out[:int(dur * SR)]

def main(meta_path, wav_path):
    m = json.load(open(meta_path)); dur = m['duration']; n = int(dur * SR) + 1
    voice = np.zeros(n); fx = np.zeros(n); duck = np.ones(n)
    for i, l in enumerate(m['lines']):
        v = voice_line(l['who'], l['mood'], l['dur'], seed=zlib.crc32(f"{l['who']}{l['t']:.2f}".encode()) % 100000 + i)
        add(voice, v, l['t'])
        a, b = int(l['t'] * SR), int((l['t'] + l['dur']) * SR); duck[a:b] = np.minimum(duck[a:b], .5)
    for s in m['sfx']:
        f = SFX[s['name']]; kw = {'p': s.get('p', 1)}
        if 'dur' in s: kw['dur'] = s['dur']
        add(fx, f(**kw), s['t'], s.get('g', 1))
    duck = np.convolve(duck, np.ones(4800) / 4800, mode='same')
    mus = build_music(m['music'], dur)[:n] if m.get('music') else np.zeros(n)
    mus = np.pad(mus, (0, n - len(mus)))
    mix = voice * .95 + fx * .8 + mus * .34 * duck
    mix = np.tanh(mix * 1.1) / np.tanh(1.1); mix = norm(mix, .95)
    st = np.stack([mix, mix], 1); wavfile.write(wav_path, SR, (st * 32767).astype(np.int16)); print('audio ok', wav_path)

if __name__ == '__main__': main(sys.argv[1], sys.argv[2])
