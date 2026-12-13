import json, sys, soundfile as sf, numpy as np
from kokoro_onnx import Kokoro
root = sys.argv[1]
k = Kokoro("/home/user/tts/kokoro-v1.0.onnx", "/home/user/tts/voices-v1.0.bin")
d = json.load(open(f"{root}/script.json"))
out = []
for ci, c in enumerate(d["chapters"]):
    lines = []
    for li, l in enumerate(c["lines"]):
        s, sr = k.create(l["t"].replace("...", ","), voice=d["voice"], speed=l.get("speed", d.get("speed", 0.9)), lang="en-us")
        # trim silence
        idx = np.where(np.abs(s) > 0.01)[0]
        s = s[max(0, idx[0]-1200): idx[-1]+2400]
        name = f"voice/{ci:02d}_{li:02d}.wav"
        sf.write(f"{root}/public/{name}", s, sr)
        lines.append({**l, "file": name, "dur": round(len(s)/sr, 3)})
    out.append({**c, "lines": lines})
json.dump({"title": d["title"], "chapters": out}, open(f"{root}/src/timeline.json", "w"), indent=1)
print(sum(l["dur"]+l["pause"] for c in out for l in c["lines"]))
