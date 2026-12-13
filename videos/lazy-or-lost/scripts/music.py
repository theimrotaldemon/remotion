import json, sys, numpy as np, soundfile as sf
from scipy.signal import fftconvolve, butter, sosfilt
# Original score for "You Are Not Lazy, You Are Lost":
# D minor wandering (Dm Bb F C) for the "lost" half, turning to F major (F C Dm Bb) from part IV,
# airy pad, soft felt-piano motif, wind in the opening, a slow pulse under part VII, low swell on every part card.
root = sys.argv[1]
d = json.load(open(f"{root}/src/timeline.json"))
SR = 44100; T = d["total"] + 1; N = int(T * SR)
t = np.arange(N) / SR
ch = {c["id"]: c["start"] for c in d["chapters"]}
rng = np.random.default_rng(23)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def env_curve(points):
    xs, ys = zip(*points); return np.interp(t, xs, ys)
E = env_curve([(0,0.2),(ch["p1"],0.38),(ch["p2"],0.45),(ch["p3"],0.42),(ch["p4"],0.5),(ch["p5"],0.58),
               (ch["p6"],0.5),(ch["p7"],0.68),(ch["close"],0.85),(d["outroStart"],1.0),(T-1,0.0)])
lost = [[50,57,62,65],[46,53,58,62],[53,57,60,65],[48,55,60,64]]    # Dm Bb F C
found = [[53,57,60,65],[48,55,60,64],[50,57,62,65],[46,53,58,62]]   # F C Dm Bb
BAR = 8.0
turn = ch["p4"]
def chord_at(x):
    b = int(x // BAR) % 4
    return (found if x >= turn else lost)[b]
pad = np.zeros(N); bass = np.zeros(N)
for b in range(int(T // BAR) + 2):
    s0 = b * BAR - 2.0; s1 = (b + 1) * BAR + 2.0
    i0 = max(0, int(s0 * SR)); i1 = min(N, int(s1 * SR))
    if i0 >= i1: continue
    tt = t[i0:i1]; L = tt - s0; dur = s1 - s0
    w = np.clip(np.minimum(L / 3.0, (dur - L) / 3.0), 0, 1) ** 2
    cd = chord_at(b * BAR + 0.1)
    for m in cd:
        for det in (-0.08, 0.0, 0.07):
            ph = 2*np.pi*hz(m + det)*tt + rng.random()*6
            pad[i0:i1] += w * (np.sin(ph) + 0.35*np.sin(2*ph) + 0.12*np.sin(3*ph)) * 0.03
    f = hz(cd[0] - 12)
    bass[i0:i1] += w * (np.sin(2*np.pi*f*tt) + 0.2*np.sin(2*np.pi*2*f*tt)) * 0.2
pad = sosfilt(butter(2, 2200, fs=SR, output="sos"), pad)
pad *= 0.8 + 0.2*np.sin(2*np.pi*t/13)
bass *= env_curve([(0,0),(ch["p1"]-1,0),(ch["p1"]+5,1),(T,1)])
# felt piano: additive partials with fast attack, soft decay
def piano(f, dur=4.0):
    L = int(dur*SR); tt = np.arange(L)/SR
    s = sum(np.sin(2*np.pi*f*n*tt*(1+0.0004*n*n)) * np.exp(-tt*(1.2+0.9*n)) / n**1.5 for n in range(1, 7))
    return s * np.minimum(tt/0.006, 1)
cache = {}; pn = np.zeros(N)
motif_lost = [3, 1, 2, 0, 2, 1]            # restless, circling
motif_found = [0, 1, 2, 3, 4, 3, 2, 4]     # rising
pt = ch["p1"] + 1.0; k = 0
while pt < d["outroStart"] + 4:
    cd = chord_at(pt); notes = cd + [cd[0] + 12]
    mot = motif_found if pt >= turn else motif_lost
    m = notes[mot[k % len(mot)] % len(notes)] + 12
    if m not in cache: cache[m] = piano(hz(m))
    s = cache[m]; i0 = int(pt*SR); L = min(len(s), N - i0)
    pn[i0:i0+L] += s[:L] * 0.09
    k += 1
    # in the maze the notes wander unevenly; later they settle into a steady pace
    if pt < turn: pt += 2.0 + (rng.random() - 0.5) * 1.2
    elif pt < ch["p7"]: pt += 1.33
    else: pt += 0.667
pn *= env_curve([(0,0),(ch["p1"],0),(ch["p1"]+6,1),(T,1)])
# wind in the opening
wind = sosfilt(butter(2, [200, 900], btype="band", fs=SR, output="sos"), rng.standard_normal(N))
wind *= (0.5 + 0.5*np.sin(2*np.pi*t/7.0)) * env_curve([(0,0),(2,1),(ch["p1"]-2,1),(ch["p1"]+3,0),(T,0)]) * 0.05
# slow pulse under part VII and the close
pulse = np.zeros(N); bt = ch["p7"] + 2
while bt < d["outroStart"]:
    i0 = int(bt*SR); L = int(0.6*SR); tt = np.arange(L)/SR
    f = 50*np.exp(-tt*6) + 38
    pulse[i0:i0+L] += np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-tt*7) * 0.3
    bt += 60/66
# low swell + soft bell on each part card
hits = np.zeros(N)
for c in d["chapters"]:
    if not c["label"]: continue
    i0 = int(c["start"]*SR); L = int(3.5*SR); tt = np.arange(L)/SR
    f = 58*np.exp(-tt*2.5) + 36
    boom = np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-tt*1.8) * 0.5
    bell = sum(np.sin(2*np.pi*hz(m)*tt) for m in (86, 93)) * np.exp(-tt*1.4) * np.minimum(tt/0.01,1) * 0.02
    hits[i0:i0+L] += (boom + bell)[:max(0, min(L, N-i0))]
dry = (pad + pn) * E + bass * E + pulse * np.clip(E,0,1) + wind + hits
dry = sosfilt(butter(2, 9000, fs=SR, output="sos"), dry)
irL = int(3.8*SR); it = np.arange(irL)/SR
out = []
for seed in (5, 6):
    ir = np.random.default_rng(seed).standard_normal(irL) * np.exp(-it*1.8)
    ir = sosfilt(butter(1, 3600, fs=SR, output="sos"), ir); ir /= np.sqrt((ir**2).sum())
    out.append(dry*0.6 + fftconvolve(dry, ir)[:N]*0.6)
st = np.stack(out, 1)
st *= np.minimum(1, (T - 0.5 - t) / 4).clip(0,1)[:, None]
st /= np.abs(st).max() / 0.9
sf.write(f"{root}/public/music.wav", st.astype(np.float32), SR)
print("ok", T)
