"""Manim visuals for "You Are Not Lazy, You Are Lost".
Rendered to transparent-free black-background clips and laid over the Remotion grade.
Durations come from src/timeline.json so the clips match the narration."""
import json, os, random
import numpy as np
from manim import *

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TL = json.load(open(os.path.join(ROOT, "src", "timeline.json")))
CH = {c["id"]: c for c in TL["chapters"]}
ids = [c["id"] for c in TL["chapters"]]
def span(cid):
    i = ids.index(cid)
    end = TL["total"] if i == len(ids) - 1 else TL["chapters"][i + 1]["start"] + 1.6
    return end - CH[cid]["start"]

GOLD = "#e8c48a"
DIM = "#8a8a94"
config.background_color = "#000000"


class Maze(MovingCameraScene):
    """A lone light wandering a maze with no exit: sprinting, then slowing, then stopping."""
    def construct(self):
        random.seed(7)
        cols, rows, s = 27, 15, 0.5
        ox, oy = -cols * s / 2, -rows * s / 2
        walls = {(c, r): [True, True, True, True] for c in range(cols) for r in range(rows)}  # N E S W
        seen = {(0, 0)}; stack = [(0, 0)]
        dirs = [(0, 1, 0, 2), (1, 0, 1, 3), (0, -1, 2, 0), (-1, 0, 3, 1)]
        while stack:
            c, r = stack[-1]
            nb = [(c + dc, r + dr, a, b) for dc, dr, a, b in dirs if (c + dc, r + dr) in walls and (c + dc, r + dr) not in seen]
            if not nb: stack.pop(); continue
            nc, nr, a, b = random.choice(nb)
            walls[(c, r)][a] = False; walls[(nc, nr)][b] = False
            seen.add((nc, nr)); stack.append((nc, nr))
        segs = VGroup()
        for (c, r), w in walls.items():
            x0, y0 = ox + c * s, oy + r * s
            if w[0]: segs.add(Line([x0, y0 + s, 0], [x0 + s, y0 + s, 0]))
            if w[1]: segs.add(Line([x0 + s, y0, 0], [x0 + s, y0 + s, 0]))
            if r == 0 and w[2]: segs.add(Line([x0, y0, 0], [x0 + s, y0, 0]))
            if c == 0 and w[3]: segs.add(Line([x0, y0, 0], [x0, y0 + s, 0]))
        segs.set_stroke(DIM, width=1.6, opacity=0.55)

        # a wandering walk through the maze graph (random, with backtracking)
        def open_nb(c, r):
            return [(c + dc, r + dr) for dc, dr, a, _ in dirs if not walls[(c, r)][a]]
        cur = (cols // 2, rows // 2); prev = None; path = [cur]
        for _ in range(170):
            nb = open_nb(*cur)
            choices = [n for n in nb if n != prev] or nb
            prev, cur = cur, random.choice(choices)
            path.append(cur)
        pts = [np.array([ox + (c + 0.5) * s, oy + (r + 0.5) * s, 0]) for c, r in path]

        total = span("p2")
        self.camera.frame.scale(1.0)
        self.add(segs)
        segs.set_opacity(0)
        dot = Dot(pts[0], radius=0.07, color=GOLD)
        halo = Dot(pts[0], radius=0.22, color=GOLD).set_opacity(0.18)
        halo.add_updater(lambda m: m.move_to(dot))
        trail = TracedPath(dot.get_center, stroke_color=GOLD, stroke_width=3, stroke_opacity=[0, 0.8], dissipating_time=2.5)
        self.play(segs.animate.set_stroke(opacity=0.5), FadeIn(dot), FadeIn(halo), run_time=3.0)
        self.add(trail, halo, dot)
        # pace: fast, then slower, then it stops
        t_used = 3.0
        move_time = total - t_used - 7.0
        n = len(pts) - 1
        # weight each step: early steps short, later longer (slowing down)
        w = np.linspace(0.45, 2.6, n) ** 1.6
        w = w / w.sum() * move_time
        cam = self.camera.frame
        for i in range(n):
            self.play(dot.animate(rate_func=smooth if w[i] > 0.4 else linear).move_to(pts[i + 1]),
                      cam.animate(rate_func=linear).scale(0.9985).shift((pts[i + 1] - cam.get_center()) * 0.004),
                      run_time=w[i])
        # it sits down: the light dims
        self.play(halo.animate.set_opacity(0.06), dot.animate.set_opacity(0.45), run_time=3.0)
        self.wait(max(0.1, total - t_used - move_time - 3.0))


class Constellation(Scene):
    """Scattered stars; the detours connect into one path that ends at a bright star."""
    def construct(self):
        rng = np.random.default_rng(3)
        total = span("close")
        stars = VGroup()
        for _ in range(260):
            x, y = rng.uniform(-7.6, 7.6), rng.uniform(-4.3, 4.3)
            r = 0.008 + rng.random() ** 3 * 0.03
            stars.add(Dot([x, y, 0], radius=r, color="#d9d4ea").set_opacity(0.25 + rng.random() * 0.6))
        # the winding path: left-bottom to upper-right, with loops back (the detours)
        key = [(-6.2, -2.6), (-5.0, -1.6), (-5.6, -0.4), (-4.2, 0.2), (-3.4, -1.0), (-2.2, -1.7), (-1.6, -0.5),
               (-2.4, 0.7), (-1.2, 1.4), (0.1, 0.5), (0.8, -0.8), (2.0, -0.3), (1.6, 1.0), (2.8, 1.8), (4.0, 1.1), (4.9, 2.4)]
        kp = [np.array([x, y, 0]) for x, y in key]
        kdots = VGroup(*[Dot(p, radius=0.045, color="#f1e6cf").set_opacity(0.85) for p in kp])
        final = VGroup(Dot(kp[-1], radius=0.5, color=GOLD).set_opacity(0.08), Dot(kp[-1], radius=0.25, color=GOLD).set_opacity(0.18),
                       Dot(kp[-1], radius=0.09, color="#fff4dc"))
        self.play(FadeIn(stars, lag_ratio=0.002), FadeIn(kdots, lag_ratio=0.05), run_time=3.0)
        lines = [Line(kp[i], kp[i + 1]).set_stroke(GOLD, width=2.4, opacity=0.75) for i in range(len(kp) - 1)]
        draw = min(16.0, total * 0.5)
        per = draw / len(lines)
        for i, ln in enumerate(lines):
            self.play(Create(ln), kdots[i + 1].animate.set_color(GOLD).scale(1.4), run_time=per, rate_func=linear)
        self.play(FadeIn(final, scale=0.3), run_time=2.5)
        rest = total - 3.0 - draw - 2.5
        tw = ValueTracker(0)
        final[0].add_updater(lambda m: m.set_opacity(0.08 + 0.05 * np.sin(tw.get_value())))
        self.play(tw.animate.set_value(rest * 1.6), self.camera.frame.animate.scale(1) if hasattr(self.camera, "frame") else Wait(), run_time=max(0.5, rest), rate_func=linear)


class Compass(Scene):
    """A compass needle spinning, then settling on one direction."""
    def construct(self):
        total = span("p7")
        ring = Circle(radius=2.6).set_stroke(DIM, 2, opacity=0.6)
        ring2 = Circle(radius=2.3).set_stroke(DIM, 1, opacity=0.35)
        ticks = VGroup()
        for k in range(72):
            a = k * TAU / 72
            L = 0.28 if k % 18 == 0 else (0.16 if k % 6 == 0 else 0.08)
            ticks.add(Line([np.cos(a) * 2.6, np.sin(a) * 2.6, 0], [np.cos(a) * (2.6 - L), np.sin(a) * (2.6 - L), 0]).set_stroke(DIM, 1.6, opacity=0.7))
        labels = VGroup(*[Text(t, font="serif", weight=LIGHT).scale(0.42).set_color("#cfc6b6").move_to([np.cos(a) * 1.95, np.sin(a) * 1.95, 0])
                          for t, a in (("N", PI / 2), ("E", 0), ("S", -PI / 2), ("W", PI))])
        ang = ValueTracker(0.0)
        def make_needle():
            a = ang.get_value()
            n = Polygon([0, 2.0, 0], [0.13, 0, 0], [-0.13, 0, 0]).set_fill(GOLD, 0.95).set_stroke(width=0)
            so = Polygon([0, -2.0, 0], [0.13, 0, 0], [-0.13, 0, 0]).set_fill("#4a4a54", 1).set_stroke(width=0)
            return VGroup(n, so).rotate(a, about_point=ORIGIN)
        needle = always_redraw(make_needle)
        hub = Dot(ORIGIN, radius=0.09, color="#f1e6cf")
        dial = VGroup(ring, ring2, ticks, labels).rotate(0.0)
        self.play(FadeIn(dial), FadeIn(needle), FadeIn(hub), run_time=2.5)
        target = 9 * TAU + 0.35  # spins, then settles a little east of north
        spin = total * 0.55
        self.play(ang.animate.set_value(target), run_time=spin, rate_func=lambda x: 1 - (1 - x) ** 3 + 0.04 * np.sin(x * 40) * (1 - x) ** 2 * x)
        glow = VGroup(*[Dot(ORIGIN, radius=r, color=GOLD).set_opacity(o) for r, o in ((3.4, 0.03), (2.9, 0.04))])
        self.play(FadeIn(glow), run_time=2.0)
        self.wait(max(0.1, total - 2.5 - spin - 2.0))
