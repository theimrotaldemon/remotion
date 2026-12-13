import json, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
# Original score for "Why You Can't Stop Scrolling":
# a light, playful lo-fi groove (F  Am  Dm  Bb at 88 bpm): soft electric-piano chords, plucked bass,
# brushed drums, a little marimba hook. Night-time pads for the cold open, drums drop out for the
# "machine" part and the ending, and the music ducks under the voice.
root = sys.argv[1]
d = json.load(open(f"{root}/src/timeline.json"))
SR = 44100; T = d["total"] + 0.5; N = int(T * SR)
t = np.arange(N) / SR
ch = {c["id"]: c for c in d["chapters"]}
rng = np.random.default_rng(7)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
BPM = 88; BEAT = 60 / BPM; BAR = 4 * BEAT
groove_in = ch["open"]["lines"][5]["start"] - 0.3   # title line
prog = [[53, 57, 60, 64], [52, 57, 60, 64], [50, 57, 60, 65], [46, 53, 58, 62]]  # Fmaj7 Am7 Dm7 Bbmaj7
dark = [[50, 53, 57, 60], [46, 50, 53, 57], [43, 50, 53, 58], [45, 49, 52, 57]]  # Dm Bb Gm A
def sec(x):
    if x < groove_in: return "night"
    if ch["p4"]["start"] <= x < ch["p5"]["start"]: return "dark"
    if x >= ch["close"]["start"]: return "end"
    return "groove"
out = np.zeros(N)
def add(sig, at, gain=1.0):
    i0 = int(at * SR)
    if i0 >= N or i0 < 0: return
    L = min(len(sig), N - i0); out[i0:i0 + L] += sig[:L] * gain
def ep(f, dur):  # soft electric piano
    L = int(dur * SR); tt = np.arange(L) / SR
    s = np.sin(2*np.pi*f*tt + 0.6*np.sin(2*np.pi*f*tt)*np.exp(-tt*3)) * np.exp(-tt*1.1)
    s += 0.25*np.sin(2*np.pi*f*7*tt) * np.exp(-tt*9)
    s *= (1 + 0.15*np.sin(2*np.pi*4.5*tt)) * np.minimum(tt/0.005, 1) * np.minimum(1, (dur - tt) / 0.08)
    return s
def pluck(f, dur):  # Karplus-Strong bass
    L = int(dur * SR); p = int(SR / f)
    buf = rng.uniform(-1, 1, p); y = np.zeros(L)
    for i in range(L):
        y[i] = buf[i % p]; buf[i % p] = 0.5 * (buf[i % p] + buf[(i + 1) % p]) * 0.996
    return sosfilt(butter(2, 900, fs=SR, output="sos"), y)
def marimba(f):
    L = int(0.9 * SR); tt = np.arange(L) / SR
    return (np.sin(2*np.pi*f*tt) + 0.3*np.sin(2*np.pi*f*4*tt)*np.exp(-tt*20)) * np.exp(-tt*6) * np.minimum(tt/0.002, 1)
def kick():
    L = int(0.35*SR); tt = np.arange(L)/SR
    return np.sin(2*np.pi*np.cumsum(50 + 90*np.exp(-tt*35))/SR) * np.exp(-tt*9)
def snare():
    L = int(0.25*SR); tt = np.arange(L)/SR
    n = sosfilt(butter(2, [900, 6000], btype="band", fs=SR, output="sos"), rng.standard_normal(L))
    return n * np.exp(-tt*16) * 0.5
def hat():
    L = int(0.06*SR); tt = np.arange(L)/SR
    return sosfilt(butter(2, 7000, btype="high", fs=SR, output="sos"), rng.standard_normal(L)) * np.exp(-tt*60) * 0.25
cache = {}
def cached(k, fn):
    if k not in cache: cache[k] = fn()
    return cache[k]
K, S, H = kick(), snare(), hat()
hook = [72, 69, 72, 74, 72, 69, 67, 69]
nbars = int(T // BAR) + 1
for b in range(nbars):
    t0 = b * BAR
    s = sec(t0 + 0.01)
    chord = (dark if s == "dark" else prog)[b % 4]
    if s == "night":
        # slow pad: long soft chords
        for m in chord:
            add(cached(("ep", m + 12, 4), lambda: ep(hz(m + 12), BAR + 0.5)), t0, 0.05)
        continue
    # chords on 1 and the "and" of 2
    for at, g in ((0, 0.07), (1.5 * BEAT, 0.045), (3 * BEAT, 0.03)):
        for m in chord:
            add(cached(("ep", m + 12, 1), lambda: ep(hz(m + 12), 1.4)), t0 + at, g)
    # bass
    bl = [(0, chord[0] - 12), (1.5 * BEAT, chord[0] - 12), (2.5 * BEAT, chord[0] - 5), (3.5 * BEAT, chord[0] - 12)]
    for at, m in bl:
        add(cached(("b", m), lambda: pluck(hz(m), 0.6)), t0 + at, 0.35 if s != "end" else 0.2)
    if s == "groove":
        for k in range(8):
            add(H, t0 + k * BEAT / 2 + (0.03 if k % 2 else 0), 0.8 if k % 2 else 0.5)
        add(K, t0, 0.7); add(K, t0 + 2.5 * BEAT, 0.5)
        add(S, t0 + BEAT, 0.5); add(S, t0 + 3 * BEAT, 0.5)
        # marimba hook every 4th bar pair
        if b % 8 in (3, 7):
            for i, m in enumerate(hook):
                add(cached(("m", m), lambda: marimba(hz(m))), t0 + i * BEAT / 2, 0.06)
    elif s == "dark":
        add(K, t0, 0.5); add(K, t0 + 2 * BEAT, 0.35)
        for k in range(4): add(H, t0 + k * BEAT, 0.3)
# final chord
add(sum(ep(hz(m + 12), 5) for m in prog[0]), d["outroStart"] + 0.3, 0.07)
# tape-ish warmth
out = sosfilt(butter(2, 7500, fs=SR, output="sos"), out)
irL = int(1.6*SR); it = np.arange(irL)/SR
st = []
for seed in (1, 2):
    ir = np.random.default_rng(seed).standard_normal(irL) * np.exp(-it*4)
    ir = sosfilt(butter(1, 3000, fs=SR, output="sos"), ir); ir /= np.sqrt((ir**2).sum())
    st.append(out + fftconvolve(out, ir)[:N] * 0.25)
st = np.stack(st, 1)
# duck under the voice
duck = np.ones(N)
for c in d["chapters"]:
    for l in c["lines"]:
        a, b = int((l["start"] - 0.1) * SR), int((l["start"] + l["dur"] + 0.15) * SR)
        duck[max(0, a):min(N, b)] = 0.55
k = int(0.25*SR); duck = np.convolve(duck, np.ones(k)/k, mode="same")
st *= duck[:, None]
fade = np.clip(np.minimum(t / 1.5, (T - t) / 2.5), 0, 1)
st *= fade[:, None]
st /= np.abs(st).max() / 0.9
sf.write(f"{root}/public/music.wav", st.astype(np.float32), SR)
print("music ok", T)
