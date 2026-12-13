import json, sys, numpy as np, soundfile as sf
from scipy.signal import fftconvolve, butter, sosfilt
root = sys.argv[1]
d = json.load(open(f"{root}/src/timeline.json"))
SR = 44100; T = d["total"] + 1; N = int(T * SR)
t = np.arange(N) / SR
ch = {c["id"]: c["start"] for c in d["chapters"]}
rng = np.random.default_rng(7)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def env_curve(points):
    xs, ys = zip(*points); return np.interp(t, xs, ys)
# intensity curve
E = env_curve([(0,0.22),(ch["l01"],0.4),(ch["l05"],0.5),(ch["l10"],0.45),(ch["l11"],0.38),(ch["l12"],0.5),
               (ch["l16"],0.6),(ch["l19"],0.8),(ch["l20"],0.92),(ch["close"],1.0),(d["outroStart"],0.9),(T-1,0.0)])
chords = [[50,57,62,65],[46,53,58,62],[53,57,60,65],[48,55,60,64]]  # Dm Bb F C
roots = [38,34,41,36]
BAR = 8.0
pad = np.zeros(N); bass = np.zeros(N)
nb = int(T // BAR) + 2
for b in range(nb):
    s0 = b * BAR - 1.5; s1 = (b + 1) * BAR + 1.5
    i0 = max(0, int(s0 * SR)); i1 = min(N, int(s1 * SR))
    if i0 >= i1: continue
    tt = t[i0:i1]; L = tt - s0; dur = s1 - s0
    w = np.clip(np.minimum(L / 2.5, (dur - L) / 2.5), 0, 1) ** 1.5
    ci = b % 4
    for m in chords[ci]:
        for det in (-0.08, 0, 0.07):
            f = hz(m + det)
            for n in range(1, 7):
                pad[i0:i1] += w * np.sin(2*np.pi*f*n*tt + rng.random()*6) / n**1.8 * 0.05
    f = hz(roots[ci])
    bass[i0:i1] += w * (np.sin(2*np.pi*f*tt) + 0.3*np.sin(2*np.pi*2*f*tt)) * 0.18
# slow filter-like movement
pad *= 0.8 + 0.2*np.sin(2*np.pi*t/13)
bass *= env_curve([(0,0),(ch["l01"]-1,0),(ch["l01"]+4,1),(T,1)])
# piano notes
piano = np.zeros(N)
scale = [69,72,76,74,72,71,67,64]
pt = ch["l03"]; k = 0
while pt < d["outroStart"] + 4:
    b = int(pt // BAR) % 4
    notes = chords[b]
    m = notes[k % 4] + 12 * (1 if k % 8 < 4 else 0)
    i0 = int(pt*SR); L = min(N - i0, int(3.5*SR))
    tt = np.arange(L)/SR; f = hz(m)
    tone = (np.sin(2*np.pi*f*tt) + 0.4*np.sin(2*np.pi*2*f*tt) + 0.15*np.sin(2*np.pi*3*f*tt)) * np.exp(-tt*1.6) * np.minimum(tt/0.005,1)
    piano[i0:i0+L] += tone * 0.06
    k += 1
    pt += 1.0 if pt < ch["l16"] else 0.5
piano *= env_curve([(0,0),(ch["l03"],0.0),(ch["l03"]+6,1),(ch["l11"],0.55),(ch["l12"],1),(T,1)])
# heartbeat pulses in action + close
pulse = np.zeros(N)
bt = ch["l19"] + 2
while bt < d["outroStart"]:
    for off, a in ((0, 1), (0.28, 0.6)):
        i0 = int((bt+off)*SR); L = int(0.5*SR); tt = np.arange(L)/SR
        f = 55 * np.exp(-tt*6) + 38
        pulse[i0:i0+L] += np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-tt*9) * 0.45 * a
    bt += 60/66
# ticks for opening
ticks = np.zeros(N)
for s in np.arange(ch["l09"] + 0.5, ch["l10"] - 0.5, 1.0):
    i0 = int(s*SR); L = int(0.03*SR)
    nz = rng.standard_normal(L) * np.exp(-np.arange(L)/SR*250)
    ticks[i0:i0+L] += nz * 0.25
sos = butter(2, [1500, 6000], btype="band", fs=SR, output="sos"); ticks = sosfilt(sos, ticks)
ticks *= env_curve([(0,0),(ch["l09"],0),(ch["l09"]+1,1),(ch["l10"]-2,1),(ch["l10"],0),(T,0)])
# soft low boom + shimmer on every lesson card
hits = np.zeros(N)
for c in d["chapters"]:
    if not c["label"]: continue
    i0 = int(c["start"]*SR); L = int(3.0*SR); tt = np.arange(L)/SR
    f = 70*np.exp(-tt*3) + 34
    boom = np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-tt*2.2) * 0.5
    sh = sum(np.sin(2*np.pi*hz(m)*tt) for m in (86, 93, 98)) * np.exp(-tt*1.2) * np.minimum(tt/0.4,1) * 0.012
    hits[i0:i0+L] += (boom + sh)[:max(0, min(L, N-i0))]
dry = (pad + piano) * E + bass * E + pulse * np.clip(E,0,1) + ticks + hits
sos = butter(2, 9000, fs=SR, output="sos"); dry = sosfilt(sos, dry)
# reverb
irL = int(3.2*SR); it = np.arange(irL)/SR
out = []
for seed in (1, 2):
    ir = np.random.default_rng(seed).standard_normal(irL) * np.exp(-it*2.2)
    ir = sosfilt(butter(1, 4000, fs=SR, output="sos"), ir); ir /= np.sqrt((ir**2).sum())
    wet = fftconvolve(dry, ir)[:N]
    out.append(dry*0.6 + wet*0.55)
st = np.stack(out, 1)
st *= np.minimum(1, (T - 0.5 - t) / 4).clip(0,1)[:, None]
st /= np.abs(st).max() / 0.9
sf.write(f"{root}/public/music.wav", st.astype(np.float32), SR)
print("ok", T)
