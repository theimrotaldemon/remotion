import json, sys
root = sys.argv[1]
p = f"{root}/src/timeline.json"
d = json.load(open(p))
PAUSE, CARD, INTRO, OUTRO = 1.15, 2.8, 0.6, 7.0
t = INTRO
for c in d["chapters"]:
    c["start"] = round(t, 3)
    if c["label"]:
        c["cardEnd"] = round(t + CARD, 3); t += CARD
    else:
        c["cardEnd"] = round(t, 3)
    for l in c["lines"]:
        l["start"] = round(t, 3)
        t += l["dur"] + l["pause"] * PAUSE
    c["end"] = round(t, 3)
d["outroStart"] = round(t, 3)
d["total"] = round(t + OUTRO, 3)
json.dump(d, open(p, "w"), indent=1)
print(d["total"], [(c["id"], c["start"]) for c in d["chapters"]])
