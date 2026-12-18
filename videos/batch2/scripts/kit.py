# Tiny helpers so each video script reads like a storyboard: S(scene lines), and one beat spec per line.
def S(*lines):
    return {"lines": [{"t": l[0], "pause": round(l[1] * 0.8, 2), "v": (l[2] if len(l) > 2 else None)} for l in lines]}

def C(cid, label, *scenes):
    return {"id": cid, "label": label, "scenes": list(scenes)}

def _b(k, **kw):
    return {"k": k, **{a.rstrip("_"): b for a, b in kw.items() if b is not None}}

def say(title, sub=None, **kw): return _b("say", title=title, sub=sub, **kw)
def word(w, sub=None, **kw): return _b("word", w=w, sub=sub, **kw)
def vs(l, r, **kw): return _b("vs", l=l, r=r, **kw)
def lst(title, items, **kw): return _b("list", title=title, items=items, **kw)
def stat(n, label, **kw): return _b("stat", n=n, label=label, **kw)
def quote(q, by=None, **kw): return _b("quote", q=q, by=by, **kw)
def think(items, **kw): return _b("think", items=items, **kw)
def chart(**kw): return _b("chart", **kw)
def climb(**kw): return _b("climb", **kw)
def crowd(**kw): return _b("crowd", **kw)
def path(**kw): return _b("path", **kw)
def fig(**kw): return _b("fig", **kw)
def pr(n, x=None, y=None, **kw):
    d = {"n": n, **kw}
    if x is not None: d["x"] = x
    if y is not None: d["y"] = y
    return d
def F(x, **kw): return {"x": x, **kw}
def T(t, x, y, **kw): return {"t": t, "x": x, "y": y, **kw}
