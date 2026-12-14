# Original score for "The Art of War": a calm felt-piano bed with pentatonic melody and soft taiko-style drums on each lesson card (AudioCraft's MusicGen needs
# model downloads from huggingface.co, which this environment can't reach, so the music is synthesized here).
# A minor-leaning (Am F C G) for the "behind" half, opening into F major (F C Dm Bb -> C) from Part 5,
# soft pad, felt piano arpeggios, gentle low swell on each part card, slower and brighter in the close.
import json, sys, numpy as np, soundfile as sf
from scipy.signal import fftconvolve, butter, sosfilt
root = sys.argv[1]
d = json.load(open(f"{root}/src/timeline.json"))
SR = 44100; T = d["total"] + 1; N = int(T * SR)
t = np.arange(N) / SR
ch = {c["id"]: c["start"] for c in d["chapters"]}
rng = np.random.default_rng(7)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def curve(pts):
    xs, ys = zip(*pts); return np.interp(t, xs, ys)
E = curve([(0, 0.45), (ch["p1"], 0.55), (ch["p2"], 0.6), (ch["p3"], 0.6), (ch["p4"], 0.65), (ch["p5"], 0.7),
           (ch["p6"], 0.7), (ch["p7"], 0.75), (ch["close"], 0.85), (d["outroStart"], 1.0), (T - 1, 0.0)])
heavy = [[50, 57, 62, 65], [46, 53, 62, 65], [48, 55, 60, 64], [45, 52, 60, 64]]   # Dm Bb C Am
light = [[53, 60, 65, 69], [48, 55, 64, 67], [50, 57, 62, 65], [46, 53, 62, 65]]   # F C Dm Bb
BAR = 6.4
turn = ch["p5"]
def chord(x):
    b = int(x // BAR) % 4
    return (light if x >= turn else heavy)[b]
pad = np.zeros(N); bass = np.zeros(N)
for b in range(int(T // BAR) + 2):
    s0 = b * BAR - 1.5; s1 = (b + 1) * BAR + 1.5
    i0 = max(0, int(s0 * SR)); i1 = min(N, int(s1 * SR))
    if i0 >= i1: continue
    tt = t[i0:i1]; Lr = tt - s0; dur = s1 - s0
    w = np.clip(np.minimum(Lr / 2.0, (dur - Lr) / 2.0), 0, 1) ** 2
    cd = chord(b * BAR + 0.1)
    for m in cd:
        for det in (-0.06, 0.0, 0.05):
            ph = 2 * np.pi * hz(m + det) * tt + rng.random() * 6
            pad[i0:i1] += w * (np.sin(ph) + 0.3 * np.sin(2 * ph)) * 0.022
    f = hz(cd[0] - 12)
    bass[i0:i1] += w * (np.sin(2 * np.pi * f * tt) + 0.15 * np.sin(4 * np.pi * f * tt)) * 0.16
pad = sosfilt(butter(2, 1800, fs=SR, output="sos"), pad)
def piano(f, dur=3.5):
    Lp = int(dur * SR); tt = np.arange(Lp) / SR
    s = sum(np.sin(2 * np.pi * f * n * tt * (1 + 0.0004 * n * n)) * np.exp(-tt * (1.4 + 1.0 * n)) / n ** 1.6 for n in range(1, 7))
    return s * np.minimum(tt / 0.008, 1)
cache = {}; pn = np.zeros(N)
pt = 1.0; k = 0
pattern = [0, 2, 1, 3, 2, 1]
while pt < T - 4:
    cd = chord(pt)
    penta = [62, 65, 67, 69, 72, 74] if pt < turn else [60, 62, 65, 67, 69, 72]   # D minor / F major pentatonic
    notes = sorted([n for n in penta if (n - cd[0]) % 12 in (0, 3, 4, 7, 10, 5)] or penta)
    m = notes[pattern[k % len(pattern)] % len(notes)]
    if m not in cache: cache[m] = piano(hz(m))
    s = cache[m]; i0 = int(pt * SR); Lp = min(len(s), N - i0)
    vel = 0.07 * (0.8 + 0.4 * rng.random())
    pn[i0:i0 + Lp] += s[:Lp] * vel
    k += 1
    pt += 0.8 if pt < ch["close"] else 1.07
# low swell + soft bell on each part card
hits = np.zeros(N)
for c in d["chapters"]:
    if not c["label"]: continue
    i0 = int(c["start"] * SR); Lh = int(3.0 * SR); tt = np.arange(Lh) / SR
    sw = np.sin(np.pi * np.clip(tt / 3.0, 0, 1)) ** 2 * 0.05
    noise = sosfilt(butter(2, [300, 1200], btype="band", fs=SR, output="sos"), rng.standard_normal(Lh)) * sw
    bell = sum(np.sin(2 * np.pi * hz(m) * tt) for m in (74, 81)) * np.exp(-tt * 1.6) * np.minimum(tt / 0.01, 1) * 0.018
    drum = np.zeros(Lh)
    for k2, dt in enumerate((0.0, 0.42)):   # two soft low drum hits (taiko-like: pitched-down sine + thump)
        j = int(dt * SR); tl = np.arange(Lh - j) / SR
        fr = 70 * np.exp(-tl * 6) + 48
        drum[j:] += np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-tl * 5.5) * (0.22 if k2 == 0 else 0.15)
    hits[i0:i0 + Lh] += (noise + bell + drum)[:max(0, min(Lh, N - i0))]
dry = (pad + pn + bass) * E + hits
dry = sosfilt(butter(2, 8000, fs=SR, output="sos"), dry)
irL = int(3.2 * SR); it = np.arange(irL) / SR
out = []
for seed in (5, 6):
    ir = np.random.default_rng(seed).standard_normal(irL) * np.exp(-it * 2.0)
    ir = sosfilt(butter(1, 3200, fs=SR, output="sos"), ir); ir /= np.sqrt((ir ** 2).sum())
    out.append(dry * 0.65 + fftconvolve(dry, ir)[:N] * 0.55)
st = np.stack(out, 1)
st *= np.minimum(1, (T - 0.5 - t) / 4).clip(0, 1)[:, None] * np.minimum(1, t / 1.5)[:, None]
st /= np.abs(st).max() / 0.9
sf.write(f"{root}/public/music.wav", st.astype(np.float32), SR)
print("ok", T)
