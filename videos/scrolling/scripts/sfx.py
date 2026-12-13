import json, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
# Small original sound effects, placed on the timeline: a soft swish on each new scene,
# a paper flip + thump on part cards, a pop for each big-text word.
root = sys.argv[1]
d = json.load(open(f"{root}/src/timeline.json"))
SR = 44100; T = d["total"] + 0.5; N = int(T * SR)
rng = np.random.default_rng(11)
out = np.zeros(N)
def add(sig, at, g):
    i0 = int(at * SR)
    if 0 <= i0 < N:
        L = min(len(sig), N - i0); out[i0:i0+L] += sig[:L] * g
def swish(dur=0.32, lo=600, hi=4000):
    L = int(dur*SR); tt = np.arange(L)/SR
    n = sosfilt(butter(2, [lo, hi], btype="band", fs=SR, output="sos"), rng.standard_normal(L))
    return n * np.sin(np.pi * tt / dur) ** 2
def thump():
    L = int(0.4*SR); tt = np.arange(L)/SR
    return np.sin(2*np.pi*np.cumsum(60 + 80*np.exp(-tt*30))/SR) * np.exp(-tt*10)
def popsnd():
    L = int(0.12*SR); tt = np.arange(L)/SR
    return np.sin(2*np.pi*np.cumsum(300 + 900*np.exp(-tt*40))/SR) * np.exp(-tt*35)
prev = None
for c in d["chapters"]:
    if c["label"]:
        add(swish(0.5, 300, 3000), c["start"], 0.25); add(thump(), c["start"] + 0.05, 0.35)
        prev = None
    for l in c["lines"]:
        if l["v"] != prev and prev is not None:
            add(swish(), l["start"] - 0.25, 0.12)
        prev = l["v"]
        if l.get("big"):
            n = len(l["big"].split())
            for i in range(n):
                add(popsnd(), l["start"] + (i / n) * l["dur"] * 0.55, 0.25)
add(swish(0.6, 300, 2500), d["outroStart"], 0.2)
st = np.stack([out, out], 1)
sf.write(f"{root}/public/sfx.wav", st.astype(np.float32), SR)
print("sfx ok")
