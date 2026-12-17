# Works out when every scene, line and part card starts (seconds), into src/timeline.json
import json, sys
root = sys.argv[1]
p = f"{root}/src/timeline.json"
d = json.load(open(p))
INTRO, CARD, LEAD, TAIL, OUTRO = 0.6, 3.3, 1.0, 0.7, 7.5
t = INTRO
for c in d["chapters"]:
    c["start"] = round(t, 3)
    if c["label"]:
        c["cardEnd"] = round(t + CARD, 3); t += CARD
    for s in c["scenes"]:
        s["start"] = round(t, 3)
        t += LEAD
        for l in s["lines"]:
            l["start"] = round(t, 3)
            t += l["dur"] + l["pause"]
        t += TAIL
        s["end"] = round(t, 3)
    c["end"] = round(t, 3)
d["outroStart"] = round(t, 3)
d["total"] = round(t + OUTRO, 3)
json.dump(d, open(p, "w"), indent=1)
print("total", d["total"], round(d["total"] / 60, 2), "min")
