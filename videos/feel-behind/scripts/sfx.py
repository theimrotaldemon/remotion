# Small synthesized sound effects (pencil scribble, pop, whoosh, ding, tick, scratch-out)
import numpy as np, soundfile as sf, sys
from scipy.signal import butter, sosfilt
root = sys.argv[1]; SR = 44100; rng = np.random.default_rng(1)
def save(n, a): a = a / np.abs(a).max() * 0.8; sf.write(f"{root}/public/sfx/{n}.wav", a.astype(np.float32), SR)
def t(d): return np.arange(int(d * SR)) / SR
# pencil: band noise with stroke-like bursts
x = t(0.9); n = rng.standard_normal(len(x))
n = sosfilt(butter(2, [2500, 7000], btype='band', fs=SR, output='sos'), n)
strokes = np.clip(np.sin(2 * np.pi * 5.5 * x + 0.8 * np.sin(2 * np.pi * 1.3 * x)), 0, 1) ** 0.6
save("pencil", n * strokes * np.minimum(1, (0.9 - x) / 0.15) * np.minimum(1, x / 0.03))
# short pencil tick
x = t(0.25); n = sosfilt(butter(2, [2000, 6000], btype='band', fs=SR, output='sos'), rng.standard_normal(len(x)))
save("tick", n * np.exp(-x * 18))
# pop
x = t(0.18); f = 700 * np.exp(-x * 14) + 260
save("pop", np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 26) * np.minimum(1, x / 0.003))
# whoosh
x = t(0.7); n = rng.standard_normal(len(x)); out = np.zeros_like(n)
for i in range(0, len(x), 512):
    fc = 300 + 2500 * np.sin(np.pi * i / len(x)); seg = n[i:i + 512]
    out[i:i + 512] = sosfilt(butter(2, [fc * 0.7, fc * 1.3], btype='band', fs=SR, output='sos'), seg)
save("whoosh", out * np.sin(np.pi * x / 0.7) ** 2)
# ding (soft bell)
x = t(1.6); save("ding", sum(np.sin(2 * np.pi * f * x) * a for f, a in [(1318, 1), (2637, 0.4), (3950, 0.15)]) * np.exp(-x * 3) * np.minimum(1, x / 0.004))
# scratch-out (fast back and forth)
x = t(0.5); n = sosfilt(butter(2, [1500, 5000], btype='band', fs=SR, output='sos'), rng.standard_normal(len(x)))
save("scratch", n * np.abs(np.sin(2 * np.pi * 9 * x)) * np.minimum(1, (0.5 - x) / 0.1))
# soft thud
x = t(0.5); f = 90 * np.exp(-x * 8) + 45
save("thud", np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 9))
print("ok")
