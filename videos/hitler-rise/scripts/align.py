# Word-level timing for every voice line (captions + keyword-synced animation).
# WhisperX needs model downloads from huggingface.co, which this environment can't reach, so this does
# forced alignment with PocketSphinx (its English model ships inside the pip package) against the known
# script text. Falls back to spreading words by syllable count if a line can't be aligned.
import json, sys, re, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from pocketsphinx import Decoder, get_model_path
import os
root = sys.argv[1]
p = f"{root}/src/timeline.json"
d = json.load(open(p))
mp = get_model_path()
dic = {}
for line in open(os.path.join(mp, "en-us", "cmudict-en-us.dict")):
    w = line.split()[0]
    dic.setdefault(w.split("(")[0], 1)

ALIAS = {"niemoller": "nemo"}  # sound-alike dictionary words for names the dictionary lacks
ONES = "zero one two three four five six seven eight nine".split()
TENS = {2: "twenty", 3: "thirty", 4: "forty", 5: "fifty", 6: "sixty", 7: "seventy", 8: "eighty", 9: "ninety"}
TEENS = "ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()

def year(y):  # 19xx as spoken: nineteen oh seven, nineteen eighteen, nineteen forty five
    yy = int(y[2:]); out = ["nineteen"]
    if yy < 10: out += ["oh", ONES[yy]]
    elif yy < 20: out.append(TEENS[yy - 10])
    else: out += [TENS[yy // 10]] + ([ONES[yy % 10]] if yy % 10 else [])
    return out  # sound-alike dictionary words for names the dictionary lacks

def norm(w):
    n = re.sub(r"[^a-z']", "", w.lower().replace("’", "'"))
    return ALIAS.get(n, n)

def syl(w):
    return max(1, len(re.findall(r"[aeiouy]+", w.lower())))

ok = bad = 0
for c in d["chapters"]:
    for s in c["scenes"]:
        for l in s["lines"]:
            a, sr = sf.read(f"{root}/public/{l['file']}")
            a16 = resample_poly(a, 16000, sr)
            pcm = (np.clip(a16, -1, 1) * 32767).astype(np.int16).tobytes()
            disp = l["t"].replace("-", " - ").split()
            disp = [w for w in disp if w != "-"]
            # keep hyphenated words together for display, but align their parts
            raw = l["t"].split()
            toks = []  # (display word, [align words])
            for w in raw:
                m = re.match(r"^(19\d\d)", w)
                parts = year(m.group(1)) if m else [norm(x) for x in w.split("-") if norm(x)]
                toks.append((w, parts))
            words = [x for _, ps in toks for x in ps]
            times = None
            if all(w in dic for w in words) and words:
                try:
                    dec = Decoder(hmm=os.path.join(mp, "en-us", "en-us"), dict=os.path.join(mp, "en-us", "cmudict-en-us.dict"), loglevel="FATAL")
                    dec.set_align_text(" ".join(words))
                    dec.start_utt(); dec.process_raw(pcm, full_utt=True); dec.end_utt()
                    seg = [(x.word, x.start_frame / 100, (x.end_frame + 1) / 100) for x in dec.seg() if x.word not in ("<s>", "</s>", "<sil>", "[NOISE]")]
                    if len(seg) == len(words):
                        times = [(st, en) for _, st, en in seg]
                except Exception as e:
                    print("err", e)
            if times is None:
                bad += 1; print("fallback:", l["t"])
                tot = l["dur"] - 0.2
                ws = [syl(w) + 0.5 for w in words]
                acc = 0.1; times = []
                for w in ws:
                    dd = tot * w / sum(ws); times.append((acc, acc + dd)); acc += dd
            else:
                ok += 1
            out = []; k = 0
            for disp_w, parts in toks:
                if not parts:
                    if out: out[-1]["w"] += " " + disp_w
                    continue
                out.append({"w": disp_w, "s": round(times[k][0], 3), "e": round(times[k + len(parts) - 1][1], 3)})
                k += len(parts)
            l["words"] = out
json.dump(d, open(p, "w"), indent=1)
print("aligned", ok, "fallback", bad)
