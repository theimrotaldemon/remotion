# python3 scripts/build.py v01_discipline [...]   -> public/<slug>/voice/*.wav, src/videos/<slug>.json (voice, word timing, schedule)
import json, sys, os, hashlib, importlib, subprocess, numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(__file__)); sys.path.insert(0, os.path.join(os.path.dirname(__file__), "v"))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
from kokoro_onnx import Kokoro
k = None
VOICE, SPEED = "am_michael", 0.9          # the channel's narrator
INTRO, CARD, LEAD, TAIL, OUTRO = 0.6, 3.3, 1.0, 0.7, 7.5
for mod in sys.argv[1:]:
    V = importlib.import_module(mod).VIDEO
    from extra import EXTRA
    from kit import S as _S
    for c in V["chapters"]:
        for l in EXTRA.get(V["slug"], {}).get(c["id"], []):
            ls = c["scenes"][-1]["lines"]
            if c["id"] in ("open", "close"): ls.insert(len(ls) - 1, _S(l)["lines"][0])
            else: ls.append(_S(l)["lines"][0])
    slug = V["slug"]; pub = f"{ROOT}/public/{slug}"; os.makedirs(f"{pub}/voice", exist_ok=True)
    used = set()
    for c in V["chapters"]:
        for s in c["scenes"]:
            for l in s["lines"]:
                key = hashlib.md5((VOICE + l["t"] + str(SPEED)).encode()).hexdigest()[:10]
                l["file"] = f"voice/{key}.wav"; used.add(key)
                path = f"{pub}/{l['file']}"
                if os.path.exists(path):
                    a, sr = sf.read(path)
                else:
                    if k is None: k = Kokoro("/home/user/tts/kokoro-v1.0.onnx", "/home/user/tts/voices-v1.0.bin")
                    a, sr = k.create(l["t"], voice=VOICE, speed=SPEED, lang="en-us")
                    idx = np.where(np.abs(a) > 0.01)[0]
                    a = a[max(0, idx[0] - 1200): idx[-1] + 2400]
                    sf.write(path, a, sr)
                l["dur"] = round(len(a) / sr, 3)
    for f in os.listdir(f"{pub}/voice"):
        if f[:-4] not in used: os.remove(f"{pub}/voice/{f}")
    t = INTRO
    for c in V["chapters"]:
        c["start"] = round(t, 3)
        if c["label"]: c["cardEnd"] = round(t + CARD, 3); t += CARD
        for s in c["scenes"]:
            s["start"] = round(t, 3); t += LEAD
            for l in s["lines"]:
                l["start"] = round(t, 3); t += l["dur"] + l["pause"]
            t += TAIL; s["end"] = round(t, 3)
        c["end"] = round(t, 3)
    V["outroStart"] = round(t, 3); V["total"] = round(t + OUTRO, 3)
    os.makedirs(f"{ROOT}/src/videos", exist_ok=True)
    out = f"{ROOT}/src/videos/{slug}.json"
    json.dump(V, open(out, "w"), indent=1)
    subprocess.run([sys.executable, f"{ROOT}/scripts/align.py", out, pub], check=True)
    print(slug, "total", V["total"], round(V["total"] / 60, 2), "min", sum(len(l["t"].split()) for c in V["chapters"] for s in c["scenes"] for l in s["lines"]), "words", flush=True)
# index for Root.tsx
files = sorted(f[:-5] for f in os.listdir(f"{ROOT}/src/videos") if f.endswith(".json"))
with open(f"{ROOT}/src/videos/index.ts", "w") as fh:
    for i, f in enumerate(files): fh.write(f"import v{i} from './{f}.json';\n")
    fh.write(f"// eslint-disable-next-line @typescript-eslint/no-explicit-any\nconst VIDEOS: any[] = [{', '.join(f'v{i}' for i in range(len(files)))}];\nexport default VIDEOS;\n")
