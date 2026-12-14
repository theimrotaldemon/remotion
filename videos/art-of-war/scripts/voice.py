# Reads script.json aloud with Kokoro (kokoro-onnx) and writes public/voice/*.wav + src/timeline.json
import json, sys, os, soundfile as sf, numpy as np
from kokoro_onnx import Kokoro
root = sys.argv[1]
only = set(sys.argv[2:])  # optional: regenerate only these line keys, e.g. 03_1_2
k = Kokoro("/home/user/tts/kokoro-v1.0.onnx", "/home/user/tts/voices-v1.0.bin")
d = json.load(open(f"{root}/script.json"))
old = {}
if os.path.exists(f"{root}/src/timeline.json"):
    for c in json.load(open(f"{root}/src/timeline.json"))["chapters"]:
        for s in c["scenes"]:
            for l in s["lines"]: old[l["file"]] = l
out = []
for ci, c in enumerate(d["chapters"]):
    scenes = []
    for si, s in enumerate(c["scenes"]):
        lines = []
        for li, l in enumerate(s["lines"]):
            import hashlib
            key = hashlib.md5((d["voice"] + l["t"] + str(l.get("speed", 0.9))).encode()).hexdigest()[:10]
            name = f"voice/{key}.wav"
            path = f"{root}/public/{name}"
            if os.path.exists(path) and key not in only:
                a, sr = sf.read(path)
            else:
                a, sr = k.create(l["t"], voice=d["voice"], speed=l.get("speed", 0.9), lang="en-us")
                idx = np.where(np.abs(a) > 0.01)[0]
                a = a[max(0, idx[0] - 1200): idx[-1] + 2400]
                sf.write(path, a, sr)
                print("tts", key, flush=True)
            lines.append({**l, "file": name, "dur": round(len(a) / sr, 3)})
        scenes.append({**s, "lines": lines})
    out.append({**c, "scenes": scenes})
json.dump({"title": d["title"], "chapters": out}, open(f"{root}/src/timeline.json", "w"), indent=1)
print("speech", round(sum(l["dur"] + l["pause"] for c in out for s in c["scenes"] for l in s["lines"]), 1))
