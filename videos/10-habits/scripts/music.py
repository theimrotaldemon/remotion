import json, sys, numpy as np, soundfile as sf
from scipy.signal import fftconvolve, butter, sosfilt
# Original score for "10 Habits That Quietly Ruin Your Life":
# C minor drift (Cm Ab Eb Bb), bowed-string pad, plucked motif, sub hits on every habit card.
root = sys.argv[1]
d = json.load(open(f"{root}/src/timeline.json"))
SR = 44100; T = d["total"] + 1; N = int(T * SR)
t = np.arange(N) / SR
ch = {c["id"]: c["start"] for c in d["chapters"]}
rng = np.random.default_rng(11)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def env_curve(points):
    xs, ys = zip(*points); return np.interp(t, xs, ys)
E = env_curve([(0,0.25),(ch["h01"],0.4),(ch["h04"],0.5),(ch["h05"],0.42),(ch["h07"],0.5),(ch["h09"],0.62),
               (ch["h10"],0.78),(ch["close"],0.9),(d["outroStart"],1.0),(T-1,0.0)])
chords = [[48,55,60,63],[44,51,56,60],[51,55,58,63],[46,53,58,62]]  # Cm Ab Eb Bb
roots = [36,32,39,34]
BAR = 9.0
# bowed pad: detuned saw-ish partials with slow bow swell
pad = np.zeros(N); bass = np.zeros(N)
nb = int(T // BAR) + 2
for b in range(nb):
    s0 = b * BAR - 2.0; s1 = (b + 1) * BAR + 2.0
    i0 = max(0, int(s0 * SR)); i1 = min(N, int(s1 * SR))
    if i0 >= i1: continue
    tt = t[i0:i1]; L = tt - s0; dur = s1 - s0
    w = np.clip(np.minimum(L / 3.5, (dur - L) / 3.0), 0, 1) ** 2
    ci = b % 4
    for m in chords[ci]:
        for det in (-0.1, 0.0, 0.09):
            f = hz(m + det)
            vib = 1 + 0.002 * np.sin(2*np.pi*5.1*tt + rng.random()*6)
            ph = 2*np.pi*f*tt*vib + rng.random()*6
            for n in range(1, 9):
                pad[i0:i1] += w * np.sin(n*ph) / n**1.4 * 0.028
    f = hz(roots[ci])
    bass[i0:i1] += w * (np.sin(2*np.pi*f*tt) + 0.25*np.sin(2*np.pi*2*f*tt)) * 0.2
pad = sosfilt(butter(2, 2600, fs=SR, output="sos"), pad)
pad *= 0.8 + 0.2*np.sin(2*np.pi*t/17)
bass *= env_curve([(0,0),(ch["h01"]-1,0),(ch["h01"]+5,1),(T,1)])
# plucked motif (Karplus-Strong)
def pluck(f, dur):
    L = int(dur*SR); p = max(2, int(SR/f))
    buf = rng.uniform(-1, 1, p); out = np.zeros(L)
    for i in range(L):
        out[i] = buf[i % p]
        buf[i % p] = 0.5*(buf[i % p] + buf[(i+1) % p]) * 0.996
    return out * np.minimum(np.arange(L)/SR/0.003, 1)
cache = {}
pl = np.zeros(N)
motif = [0, 2, 3, 2, 0, -1, 0, 3]  # chord-tone indexes offsets
pt = ch["h02"]; k = 0
while pt < d["outroStart"] + 3:
    b = int(pt // BAR) % 4
    notes = chords[b] + [chords[b][0]+12]
    idx = motif[k % 8] % len(notes)
    m = notes[idx] + 12
    if m not in cache: cache[m] = pluck(hz(m), 3.0)
    s = cache[m]; i0 = int(pt*SR); L = min(len(s), N - i0)
    pl[i0:i0+L] += s[:L] * 0.07
    k += 1
    pt += 1.5 if pt < ch["h09"] else 0.75
pl *= env_curve([(0,0),(ch["h02"],0),(ch["h02"]+6,1),(ch["h05"],0.6),(ch["h06"],1),(T,1)])
# heartbeat in the last habit and close
pulse = np.zeros(N)
bt = ch["h10"] + 2
while bt < d["outroStart"]:
    for off, a in ((0, 1), (0.3, 0.55)):
        i0 = int((bt+off)*SR); L = int(0.5*SR); tt = np.arange(L)/SR
        f = 55 * np.exp(-tt*6) + 36
        pulse[i0:i0+L] += np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-tt*9) * 0.42 * a
    bt += 60/62
# drip plinks in the opening
drips = np.zeros(N)
for s in np.arange(1.2, ch["h01"] - 1, 4.0):
    i0 = int(s*SR); L = int(1.2*SR); tt = np.arange(L)/SR
    f = 1400*np.exp(-tt*30) + 700
    drips[i0:i0+L] += np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-tt*9) * 0.05
# sub hit + glassy swell on each habit card
hits = np.zeros(N)
for c in d["chapters"]:
    if not c["label"]: continue
    i0 = int(c["start"]*SR); L = int(3.2*SR); tt = np.arange(L)/SR
    f = 64*np.exp(-tt*3) + 32
    boom = np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-tt*2.0) * 0.55
    sh = sum(np.sin(2*np.pi*hz(m)*tt) for m in (84, 91, 96)) * np.exp(-tt*1.1) * np.minimum(tt/0.5,1) * 0.011
    hits[i0:i0+L] += (boom + sh)[:max(0, min(L, N-i0))]
dry = (pad + pl) * E + bass * E + pulse * np.clip(E,0,1) + drips + hits
dry = sosfilt(butter(2, 9000, fs=SR, output="sos"), dry)
irL = int(3.6*SR); it = np.arange(irL)/SR
out = []
for seed in (3, 4):
    ir = np.random.default_rng(seed).standard_normal(irL) * np.exp(-it*1.9)
    ir = sosfilt(butter(1, 3800, fs=SR, output="sos"), ir); ir /= np.sqrt((ir**2).sum())
    wet = fftconvolve(dry, ir)[:N]
    out.append(dry*0.6 + wet*0.6)
st = np.stack(out, 1)
st *= np.minimum(1, (T - 0.5 - t) / 4).clip(0,1)[:, None]
st /= np.abs(st).max() / 0.9
sf.write(f"{root}/public/music.wav", st.astype(np.float32), SR)
print("ok", T)
