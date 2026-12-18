// Data-driven scenes: every voice line carries a small "beat" spec (from scripts/videos.py) that this file turns into
// hand-drawn stick-figure drawings, synced to the narrator's words.
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {useCues} from './cues';
import {R, Txt, Mark, Arrow, Pop, Fade, INK, ACCENT, GREY, RED, GREEN, BLUE, YELLOW, TITLE, PAPER} from './draw';
import {Stick, P, HERO, Look, Pose, Face, walk, run, poseAt} from './stick';
import * as P1 from './props';
import * as P2 from './props2';
import * as P3 from './props3';
import {Sfx} from './sfx';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const LOOKS: Record<string, Look> = {
	HERO,
	FRIEND: {hair: 'bun'},
	CAP: {hair: 'cap'},
	SPIKY: {hair: 'spiky'},
	LONG: {hair: 'long'},
	SUIT: {hair: 'none', tie: true},
	OLD: {hair: 'bald', glasses: true},
	PLAIN: {hair: 'none'},
	GIRL: {hair: 'long', dress: true, color: INK},
	CURLY: {hair: 'curly'},
	MARCUS: {hair: 'laurel', beard: true, robe: '#7a4f86'},
	NAPOLEON: {hair: 'bicorne', robe: '#34507e'},
	GENGHIS: {hair: 'furhat', beard: true, robe: '#a0653a'},
	MUSASHI: {hair: 'topknot', robe: '#3c3a44'},
	SOLDIER: {hair: 'helmet', robe: '#6f6a58'},
	WARRIOR: {hair: 'warhelm', beard: true, armor: true},
	MONK: {hair: 'bald', robe: '#d08a3a'},
	SCHOLAR: {hair: 'bald', beard: true, robe: '#c9a46a'},
};
const LOOK_CYCLE = ['CAP', 'FRIEND', 'SPIKY', 'SUIT', 'LONG', 'CURLY', 'OLD', 'PLAIN'];

// --- a few extra props -----------------------------------------------------------------------------------------
type PP = {x: number; y: number; at: number; s?: number; out?: number; seed?: number; rot?: number};
const G: React.FC<{x: number; y: number; s?: number; rot?: number; children: React.ReactNode}> = ({x, y, s = 1, rot = 0, children}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{children}</g>
);
export const Sword: React.FC<PP> = ({x, y, at, s = 1, out, seed = 801, rot = 0}) => (
	<G x={x} y={y} s={s} rot={rot}>
		<R s={{t: 'poly', pts: [[-8, -40], [8, -40], [6, -260], [0, -290], [-6, -260]]}} o={{sw: 4, fill: '#dfe4ea', fillStyle: 'solid'}} at={at} dur={12} seed={seed} out={out} />
		<R s={{t: 'line', a: [-46, -40, 46, -40]}} o={{sw: 9, stroke: '#8a5a35'}} at={at + 6} dur={6} seed={seed + 1} out={out} />
		<R s={{t: 'line', a: [0, -40, 0, 30]}} o={{sw: 11, stroke: INK}} at={at + 8} dur={6} seed={seed + 2} out={out} />
	</G>
);
export const Crown: React.FC<PP> = ({x, y, at, s = 1, out, seed = 811}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'poly', pts: [[-80, 40], [-80, -30], [-40, 10], [0, -50], [40, 10], [80, -30], [80, 40]]}} o={{sw: 5, fill: '#f2c94c', fillStyle: 'hachure', gap: 7}} at={at} dur={16} seed={seed} out={out} />
	</G>
);
export const Horse: React.FC<PP> = ({x, y, at, s = 1, out, seed = 821}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'ellipse', a: [0, -150, 240, 100]}} o={{sw: 5, fill: '#a0653a', fillStyle: 'hachure', gap: 9}} at={at} dur={14} seed={seed} out={out} />
		<R s={{t: 'lin', pts: [[100, -170], [150, -260], [200, -250], [170, -200], [120, -140]]}} o={{sw: 5, fill: '#a0653a', fillStyle: 'hachure', gap: 9}} at={at + 6} dur={10} seed={seed + 1} out={out} />
		{[-80, -40, 50, 90].map((lx, i) => <R key={i} s={{t: 'line', a: [lx, -110, lx + (i % 2 ? 8 : -8), 0]}} o={{sw: 6}} at={at + 10} dur={8} seed={seed + 2 + i} out={out} />)}
		<R s={{t: 'curve', pts: [[-118, -160], [-150, -120], [-140, -80]]}} o={{sw: 6}} at={at + 12} dur={6} seed={seed + 8} out={out} />
	</G>
);
export const Weight: React.FC<PP> = ({x, y, at, s = 1, out, seed = 831}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'line', a: [-110, 0, 110, 0]}} o={{sw: 8}} at={at} dur={8} seed={seed} out={out} />
		{[-90, 90].map((dx, i) => <R key={i} s={{t: 'rect', a: [dx - 14, -50, 28, 100]}} o={{sw: 5, fill: INK, fillStyle: 'solid'}} at={at + 4} dur={8} seed={seed + 1 + i} out={out} />)}
	</G>
);
export const Brain: React.FC<PP & {color?: string}> = ({x, y, at, s = 1, out, seed = 841, color = '#f0b7b0'}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'ellipse', a: [0, 0, 220, 160]}} o={{sw: 5, fill: color, fillStyle: 'hachure', gap: 8}} at={at} dur={14} seed={seed} out={out} />
		<R s={{t: 'curve', pts: [[-70, -40], [-30, -10], [-60, 30]]}} o={{sw: 4}} at={at + 8} dur={8} seed={seed + 1} out={out} />
		<R s={{t: 'curve', pts: [[0, -70], [10, 0], [-10, 70]]}} o={{sw: 4}} at={at + 10} dur={8} seed={seed + 2} out={out} />
		<R s={{t: 'curve', pts: [[60, -40], [30, 0], [70, 40]]}} o={{sw: 4}} at={at + 12} dur={8} seed={seed + 3} out={out} />
	</G>
);
export const Tent: React.FC<PP> = ({x, y, at, s = 1, out, seed = 851}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'poly', pts: [[-140, 0], [140, 0], [110, -120], [0, -170], [-110, -120]]}} o={{sw: 5, fill: '#efe2c6', fillStyle: 'solid'}} at={at} dur={14} seed={seed} out={out} />
		<R s={{t: 'poly', pts: [[-30, 0], [30, 0], [0, -90]]}} o={{sw: 4, fill: INK, fillStyle: 'solid'}} at={at + 8} dur={8} seed={seed + 1} out={out} />
		<R s={{t: 'line', a: [0, -170, 0, -230]}} o={{sw: 4}} at={at + 10} dur={6} seed={seed + 2} out={out} />
	</G>
);
export const Bridge: React.FC<PP> = ({x, y, at, s = 1, out, seed = 861}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'curve', pts: [[-260, 0], [0, -120], [260, 0]]}} o={{sw: 6}} at={at} dur={16} seed={seed} out={out} />
		{[-180, -90, 0, 90, 180].map((dx, i) => <R key={i} s={{t: 'line', a: [dx, -Math.round(120 * (1 - (dx / 260) ** 2)) + 10, dx, 0]}} o={{sw: 4}} at={at + 8 + i * 2} dur={6} seed={seed + 1 + i} out={out} />)}
	</G>
);
export const Bed2 = P1.Bed;

// name -> component, for the specs
export const REG: Record<string, React.FC<any>> = {
	...(P1 as unknown as Record<string, React.FC<any>>),
	...(P2 as unknown as Record<string, React.FC<any>>),
	...(P3 as unknown as Record<string, React.FC<any>>),
	Sword, Crown, Horse, Weight, Brain, Tent, Bridge,
};

// --- spec types --------------------------------------------------------------------------------------------------
type Kw = string | number | undefined; // a word of the line to sync to, or a frame offset from the beat's start
export type FigS = {x: number; y?: number; look?: string; pose?: string | string[]; face?: Face | string; dir?: 1 | -1; s?: number; kw?: Kw; walk?: number; run?: number; faceAt?: [string, Face][]; poseKw?: [string, string][]};
export type PropS = {n: string; x: number; y: number; s?: number; kw?: Kw; [k: string]: unknown};
export type TxtS = {t: string; x: number; y: number; size?: number; color?: string; kw?: Kw; font?: 'title' | 'hand'; anchor?: 'start' | 'middle' | 'end'; mark?: 'underline' | 'circle' | 'box' | 'strike' | 'highlight'};
export type Beat = {
	k: 'say' | 'word' | 'vs' | 'list' | 'stat' | 'quote' | 'think' | 'chart' | 'climb' | 'fig' | 'crowd' | 'path';
	[key: string]: any;
};

const COLORS: Record<string, string> = {ink: INK, accent: ACCENT, grey: GREY, red: RED, green: GREEN, blue: BLUE, yellow: YELLOW};
const col = (c?: string) => (c ? COLORS[c] ?? c : undefined);
const pose = (p: string | undefined, f: number): Pose => {
	if (!p) return P.stand;
	if (p === 'walk') return walk(f);
	if (p === 'run') return run(f);
	return P[p] ?? P.stand;
};
const look = (l?: string): Look => (l ? LOOKS[l] ?? HERO : HERO);
const fit = (text: string, size: number, maxW: number) => Math.min(size, maxW / Math.max(1, text.length * 0.5));

// --- the renderer --------------------------------------------------------------------------------------------------
export const BeatView: React.FC<{v: Beat; i: number; b: number; seed: number}> = ({v, i, b, seed}) => {
	const f = useCurrentFrame();
	const {L, E, W} = useCues();
	// a word cue, but never leave the screen empty for long: main elements show by ~1.5 s in at the latest
	const at = (kw: Kw, d = 0, cap = 45) => {
		if (typeof kw === 'number') return b + kw;
		if (typeof kw === 'string') {
			try {
				return Math.min(W(i, kw), b + Math.max(cap, d));
			} catch {
				return b + d;
			}
		}
		return b + d;
	};
	const span = Math.max(30, E(i) - L(i));

	const Fig = (g: FigS, k: number) => {
		const a = at(g.kw, 4 + k * 4);
		let ps: Pose = pose(Array.isArray(g.pose) ? g.pose[0] : g.pose, f);
		if (g.poseKw && g.poseKw.length) {
			ps = poseAt(f, [[0, ps], ...g.poseKw.map(([w, p]) => [at(w, 20), pose(p, f)] as [number, Pose])]);
		}
		let face = (g.face as Face) ?? 'calm';
		if (g.faceAt) for (const [w, fc] of g.faceAt) if (f >= at(w, 20)) face = fc;
		let x = g.x;
		if (g.walk) {
			x = g.x + (f - a) * g.walk;
			ps = walk(f, 1);
		}
		if (g.run) {
			x = g.x + (f - a) * g.run;
			ps = run(f, 1);
		}
		return <Stick key={'g' + k} x={x} y={g.y ?? 860} s={g.s ?? 1} pose={ps} look={look(g.look)} face={face} dir={g.dir ?? 1} at={a} seed={seed + k * 7} />;
	};
	const Prop = (p: PropS, k: number) => {
		const C = REG[p.n];
		if (!C) return <Txt key={'p' + k} x={p.x} y={p.y} at={at(p.kw, 6)} size={40} color={GREY}>{p.n}</Txt>;
		const {n, kw, ...rest} = p;
		const extra: Record<string, unknown> = {};
		if (n === 'Plant') extra.grow = interpolate(f, [at(kw, 6), at(kw, 6) + span * 0.8], [0.1, (rest.grow as number) ?? 1], clamp);
		if (n === 'Battery' && rest.level === undefined) extra.level = interpolate(f, [b, b + span], [0.9, 0.1], clamp);
		if (n === 'Alarm') {
			extra.ringFrom = at(kw, 6);
			extra.ringTo = at(kw, 6) + 50;
		}
		if (n === 'Domino') extra.fall = at(rest.fallKw as Kw, 30);
		if (n === 'Clock' && rest.spin === undefined) extra.spin = 1;
		const children = rest.label && (n === 'Phone' || n === 'Post') ? <text y={10} textAnchor="middle" fontFamily={TITLE} fontSize={40} fill={INK}>{String(rest.label)}</text> : undefined;
		return <C key={'p' + k} {...rest} {...extra} at={at(kw, 6 + k * 4)} seed={seed + 100 + k * 13}>{children}</C>;
	};
	const T = (t: TxtS, k: number) => {
		const a = at(t.kw, 2 + k * 6);
		const size = t.size ?? 64;
		const anchor = t.anchor ?? 'middle';
		const w = t.t.length * size * 0.5;
		const x0 = anchor === 'middle' ? t.x - w / 2 : anchor === 'end' ? t.x - w : t.x;
		return (
			<g key={'t' + k}>
				<Txt x={t.x} y={t.y} at={a} size={size} color={col(t.color) ?? INK} font={t.font === 'title' ? TITLE : undefined} weight={t.font === 'title' ? 700 : 400} anchor={anchor} w={w}>{t.t}</Txt>
				{t.mark && <Mark type={t.mark} x={x0} y={t.y - size * 0.78} w={w} h={size * 0.85} at={a + 12} color={ACCENT} seed={seed + k} />}
			</g>
		);
	};
	const Ground = (y = 860, x1 = 80, x2 = 1840) => <R s={{t: 'line', a: [x1, y, x2, y + 2]}} o={{sw: 4, rough: 0.8}} at={b} dur={14} seed={seed + 3} />;

	// shared extras every layout accepts
	const extras = (
		<>
			{(v.props ?? []).map((p: PropS, k: number) => Prop(p, k + 10))}
			{(v.figs ?? []).map((g: FigS, k: number) => Fig(g, k + 10))}
			{(v.texts ?? []).map((t: TxtS, k: number) => T(t, k + 10))}
			{v.stamp && <P3.Stamp x={v.stamp.x ?? 1400} y={v.stamp.y ?? 700} at={at(v.stamp.kw, 20, 1e9)} text={v.stamp.t} size={v.stamp.size ?? 80} rot={v.stamp.rot ?? -8} color={col(v.stamp.color) ?? ACCENT} />}
			{v.stamp && <Sfx at={at(v.stamp.kw, 20, 1e9)} n="thud" v={0.4} />}
			{v.sfx && <Sfx at={at(v.sfx[1], 10)} n={v.sfx[0]} v={0.3} />}
		</>
	);

	switch (v.k) {
		// a figure on one side, a handwritten headline (and sub) on the other
		case 'say': {
			const L_ = v.side === 'l';
			const fx = L_ ? 1450 : 470;
			const tx = L_ ? 700 : 1230;
			const title: string = v.title ?? '';
			const tsize = fit(title, v.size ?? 104, 1100);
			return (
				<g>
					{Ground()}
					{Fig({x: fx, look: v.look, pose: v.pose ?? 'present', face: v.face ?? 'calm', dir: (L_ ? -1 : 1) as 1 | -1, s: v.s ?? 1.15, kw: 0, faceAt: v.faceAt, poseKw: v.poseKw}, 0)}
					{title && <Txt x={tx} y={v.sub ? 330 : 400} at={at(v.kw, 4)} size={tsize} font={TITLE} weight={700} color={col(v.color) ?? INK} w={title.length * tsize * 0.5}>{title}</Txt>}
					{v.mark && title && <Mark type={v.mark} x={tx - (title.length * tsize * 0.5) / 2} y={(v.sub ? 330 : 400) - tsize * 0.8} w={title.length * tsize * 0.5} h={tsize * 0.9} at={at(v.kw, 4) + 16} seed={seed} />}
					{v.sub && <Txt x={tx} y={460} at={at(v.subKw, 24)} size={fit(v.sub, 60, 1100)} color={col(v.subColor) ?? GREY}>{v.sub}</Txt>}
					{(v.p ?? []).map((p: PropS, k: number) => Prop({...p, x: p.x ?? (L_ ? 700 - 220 + k * 440 : 1230 - 220 + k * 440), y: p.y ?? 760}, k))}
					{extras}
				</g>
			);
		}
		// one huge word (or two), circled or underlined
		case 'word': {
			const w: string = v.w;
			const size = fit(w, v.size ?? 220, 1600);
			const ww = w.length * size * 0.5;
			const y = v.sub ? 470 : 540;
			return (
				<g>
					{v.pre && <Txt x={960} y={y - size * 0.95} at={at(v.preKw, 0)} size={64} color={GREY}>{v.pre}</Txt>}
					<Txt x={960} y={y} at={at(v.kw, 6)} size={size} font={TITLE} weight={700} color={col(v.color) ?? INK} w={ww} dur={16}>{w}</Txt>
					<Mark type={v.mark ?? 'underline'} x={960 - ww / 2} y={y - size * 0.75} w={ww} h={size * 0.82} at={at(v.kw, 6) + 18} color={col(v.markColor) ?? ACCENT} seed={seed} sw={7} />
					{v.sub && <Txt x={960} y={y + 150} at={at(v.subKw, 30)} size={fit(v.sub, 64, 1500)} color={col(v.subColor) ?? INK}>{v.sub}</Txt>}
					{v.walker !== false && Fig({x: -100, y: 940, s: 0.42, look: v.look ?? 'HERO', walk: 3.2, kw: 0, face: 'calm'}, 0)}
					<Sfx at={at(v.kw, 6)} n="pencil" v={0.22} />
					{extras}
				</g>
			);
		}
		// two sides compared: left (usually the bad way) vs right (the better way)
		case 'vs': {
			const [lt, lf, lp, ll] = v.l as [string, Face, string?, string?];
			const [rt, rf, rp, rl] = v.r as [string, Face, string?, string?];
			const a2 = at(v.kwr, Math.round(span * 0.45), 1e9);
			return (
				<g>
					{v.title && <Txt x={960} y={150} at={at(v.kw, 0)} size={fit(v.title, 84, 1600)} font={TITLE} weight={700}>{v.title}</Txt>}
					<R s={{t: 'line', a: [960, 230, 962, 900]}} o={{sw: 3, rough: 1, stroke: GREY}} at={b} dur={14} seed={seed + 1} />
					{Ground(860, 140, 860)}
					{Ground(860, 1060, 1780)}
					{Fig({x: 500, look: ll ?? v.lookL, pose: lp ?? 'sad', face: lf ?? 'sad', kw: at(v.kwl, 4) - b}, 0)}
					<Txt x={500} y={330} at={at(v.kwl, 8)} size={fit(lt, 64, 760)} color={col(v.lc) ?? RED}>{lt}</Txt>
					{Fig({x: 1420, look: rl ?? v.lookR, pose: rp ?? 'cheer', face: rf ?? 'smile', kw: a2 - b, dir: -1}, 1)}
					<Txt x={1420} y={330} at={a2 + 4} size={fit(rt, 64, 760)} color={col(v.rc) ?? GREEN}>{rt}</Txt>
					{(v.pl ?? []).map((p: PropS, k: number) => Prop({...p, x: p.x ?? 260, y: p.y ?? 760, kw: p.kw ?? at(v.kwl, 10) - b}, k))}
					{(v.pr ?? []).map((p: PropS, k: number) => Prop({...p, x: p.x ?? 1680, y: p.y ?? 760, kw: p.kw ?? a2 + 6 - b}, k + 4))}
					{extras}
				</g>
			);
		}
		// a notebook page with items that tick (or cross) in one by one
		case 'list': {
			const items: string[] = v.items;
			const kws: Kw[] = v.kws ?? [];
			const step = (span * 0.85) / items.length;
			const x0 = v.side === 'r' ? 1000 : 260;
			return (
				<g>
					<P1.Notebook x={x0 + 330} y={520} at={b} w={700} h={640 + Math.max(0, items.length - 5) * 70} seed={seed} />
					{v.title && <Txt x={x0 + 330} y={300} at={b + 6} size={fit(v.title, 70, 620)} font={TITLE} weight={700} color={ACCENT}>{v.title}</Txt>}
					{items.map((it, k) => {
						const a = kws[k] !== undefined ? at(kws[k], 0, 1e9) : b + 10 + Math.round(step * k);
						const y = 400 + k * Math.min(90, 460 / Math.max(1, items.length - 1 || 1));
						return (
							<g key={k}>
								{v.mark === 'cross' ? <Mark type="cross" x={x0 + 60} y={y - 34} w={34} h={34} at={a} color={RED} dur={8} seed={seed + k} /> : v.mark === 'num' ? <Txt x={x0 + 76} y={y} at={a} size={52} font={TITLE} weight={700} color={ACCENT}>{`${k + 1}.`}</Txt> : <P1.Check x={x0 + 78} y={y - 16} at={a} s={0.7} seed={seed + k} />}
								<Txt x={x0 + 130} y={y} at={a + 4} size={fit(it, 52, 560)} anchor="start" w={it.length * 26}>{it}</Txt>
								<Sfx at={a} n="tick" v={0.25} />
							</g>
						);
					})}
					{Fig({x: v.side === 'r' ? 560 : 1500, look: v.look, pose: v.pose ?? 'point', face: v.face ?? 'calm', dir: v.side === 'r' ? 1 : -1, s: 1.1, kw: 4}, 0)}
					{Ground(860, v.side === 'r' ? 200 : 1180, v.side === 'r' ? 900 : 1840)}
					{extras}
				</g>
			);
		}
		// a big number that counts / stamps in, with a label
		case 'stat': {
			const a = at(v.kw, 6);
			const n: string = v.n;
			const size = fit(n, v.size ?? 260, 1100);
			const k = interpolate(f - a, [0, 6, 12], [1.4, 0.95, 1], clamp);
			return (
				<g>
					{f >= a && (
						<g transform={`translate(${v.side === 'l' ? 1280 : 700} 470) scale(${k})`} opacity={interpolate(f - a, [0, 4], [0, 1], clamp)}>
							<text textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={size} fill={col(v.color) ?? ACCENT}>{n}</text>
						</g>
					)}
					<Txt x={v.side === 'l' ? 1280 : 700} y={600} at={a + 10} size={fit(v.label, 64, 900)} w={v.label.length * 32}>{v.label}</Txt>
					{v.sub && <Txt x={v.side === 'l' ? 1280 : 700} y={700} at={at(v.subKw, 40)} size={fit(v.sub, 50, 900)} color={GREY}>{v.sub}</Txt>}
					{Fig({x: v.side === 'l' ? 420 : 1480, look: v.look, pose: v.pose ?? 'think', face: v.face ?? 'open', dir: v.side === 'l' ? 1 : -1, s: 1.1, kw: 2}, 0)}
					{Ground(860, v.side === 'l' ? 120 : 1100, v.side === 'l' ? 820 : 1840)}
					<Sfx at={a} n="pop" v={0.35} />
					{extras}
				</g>
			);
		}
		// a quote unrolling on a scroll, the speaker beside it
		case 'quote': {
			const q: string = v.q;
			const words = q.split(' ');
			const lines: string[] = [];
			let cur = '';
			for (const w of words) {
				if ((cur + ' ' + w).length > 34 && cur) {
					lines.push(cur);
					cur = w;
				} else cur = cur ? cur + ' ' + w : w;
			}
			if (cur) lines.push(cur);
			const h = 120 + lines.length * 72;
			const start = 420 - h / 2 + 40;
			return (
				<g>
					<P2.Scroll x={1180} y={430} w={1100} h={h} at={b} seed={seed} />
					{lines.map((ln, k) => (
						<Txt key={k} x={1180} y={start + 50 + k * 72} at={b + 18 + Math.round(((span * 0.7) / lines.length) * k)} size={56} w={ln.length * 27} dur={Math.round((span * 0.6) / lines.length)}>{ln}</Txt>
					))}
					{v.by && <Txt x={1180} y={430 + h / 2 + 80} at={b + Math.round(span * 0.6)} size={52} color={ACCENT} font={TITLE} weight={700}>{`– ${v.by}`}</Txt>}
					{Fig({x: 300, look: v.look ?? 'SCHOLAR', pose: v.pose ?? 'present', face: v.face ?? 'calm', s: 1.1, kw: 2}, 0)}
					{Ground(860, 80, 540)}
					<Sfx at={b} n="whoosh" v={0.25} />
					{extras}
				</g>
			);
		}
		// a figure with thought bubbles popping up around their head
		case 'think': {
			const items: string[] = v.items;
			const kws: Kw[] = v.kws ?? [];
			const spots: [number, number][] = [[1180, 230], [1520, 420], [1220, 620], [1560, 760], [820, 160]];
			const step = (span * 0.8) / items.length;
			return (
				<g>
					{Ground(860, 120, 960)}
					{v.sit !== false && <R s={{t: 'rect', a: [440, 800, 220, 60]}} o={{sw: 4, fill: '#8a5a35', fillStyle: 'hachure'}} at={b} dur={8} seed={seed + 5} />}
					{Fig({x: 560, look: v.look, pose: v.pose ?? (v.sit !== false ? 'headInHands' : 'think'), face: v.face ?? 'worry', s: 1.15, kw: 2}, 0)}
					{items.map((it, k) => {
						const a = kws[k] !== undefined ? at(kws[k], 0, 1e9) : b + 8 + Math.round(step * k);
						const [x, y] = spots[k % spots.length];
						const w = Math.max(260, it.length * 26 + 80);
						return (
							<g key={k}>
								<P1.Bubble x={x} y={y} w={w} h={130} at={a} thought tail={[-0.4, 1]} seed={seed + 20 + k} />
								<Txt x={x} y={y + 14} at={a + 6} size={fit(it, 50, w - 40)} color={col(v.color) ?? INK}>{it}</Txt>
								<Sfx at={a} n="pop" v={0.25} />
							</g>
						);
					})}
					{extras}
				</g>
			);
		}
		// two curves: tiny daily gains vs tiny daily losses
		case 'chart': {
			const a = at(v.kw, 6);
			const p = interpolate(f, [a, a + Math.min(90, span * 0.7)], [0, 1], clamp);
			const curve = (g: number) => Array.from({length: 25}).map((_, k) => {
				const t = (k / 24) * p;
				const val = Math.pow(g, t * 365);
				return [300 + t * 1300, g > 1 ? 700 - ((val - 1) / 36.8) * 500 : 700 + (1 - val) * 110] as [number, number];
			});
			const up = curve(1.01);
			const down = curve(0.99);
			const d = (ps: [number, number][]) => 'M' + ps.map((q) => q.map(Math.round).join(' ')).join(' L');
			return (
				<g>
					<R s={{t: 'lin', pts: [[300, 200], [300, 820], [1680, 820]]}} o={{sw: 4}} at={b} dur={14} seed={seed} />
					<path d={d(up)} stroke={GREEN} strokeWidth={8} fill="none" strokeLinecap="round" />
					{v.down !== false && <path d={d(down)} stroke={RED} strokeWidth={8} fill="none" strokeLinecap="round" />}
					{v.down !== false && <Txt x={1500} y={900} at={a + 70} size={52} color={RED} font={TITLE} weight={700}>{v.bottom ?? '1% worse'}</Txt>}
					<Txt x={1400} y={170} at={a + 60} size={64} color={GREEN} font={TITLE} weight={700}>{v.top ?? '37x better'}</Txt>
					<Txt x={960} y={880} at={a + 20} size={46} color={GREY}>{v.axis ?? 'one year'}</Txt>
					{v.label && <Txt x={760} y={260} at={a} size={64} font={TITLE} weight={700}>{v.label}</Txt>}
					{Fig({x: 1760, y: 820, look: v.look, pose: 'cheer', face: 'big', s: 0.7, kw: a + 70 - b, dir: -1}, 0)}
					{extras}
				</g>
			);
		}
		// a staircase the hero climbs one step at a time
		case 'climb': {
			const n = v.steps ?? 6;
			const sw = 200, sh = 90;
			const x0 = 360, y0 = 880;
			const prog = interpolate(f, [b + 10, b + span * 0.9], [0, n - 1], clamp);
			const k = Math.floor(prog);
			const tt = prog - k;
			const hx = x0 + sw * 0.5 + (k + tt) * sw;
			const hy = y0 - k * sh - (tt > 0.5 ? sh : 0);
			return (
				<g>
					<R s={{t: 'lin', pts: Array.from({length: n}).flatMap((_, j) => [[x0 + j * sw, y0 - j * sh], [x0 + (j + 1) * sw, y0 - j * sh], [x0 + (j + 1) * sw, y0 - (j + 1) * sh]]) as [number, number][]}} o={{sw: 5}} at={b} dur={24} seed={seed} />
					{(v.labels ?? []).map((t: string, j: number) => <Txt key={j} x={x0 + j * sw + sw / 2} y={y0 - j * sh + 54} at={b + 14 + j * 8} size={36} color={GREY}>{t}</Txt>)}
					<Stick x={hx} y={hy} s={0.62} pose={tt > 0.1 && tt < 0.9 ? walk(f, 1.4) : P.stand} look={look(v.look)} face="calm" at={b + 4} seed={seed + 2} />
					{v.top && <Txt x={x0 + n * sw - 80} y={y0 - n * sh - 80} at={b + 20} size={70} font={TITLE} weight={700} color={ACCENT}>{v.top}</Txt>}
					{v.title && <Txt x={600} y={220} at={at(v.kw, 0)} size={fit(v.title, 84, 900)} font={TITLE} weight={700}>{v.title}</Txt>}
					{extras}
				</g>
			);
		}
		// a row of people (crowd), optional hero among them
		case 'crowd': {
			const n = v.n ?? 7;
			const gap = Math.min(220, 1500 / n);
			const x0 = 960 - ((n - 1) * gap) / 2;
			return (
				<g>
					{Ground()}
					{Array.from({length: n}).map((_, k) => {
						const hero = v.hero !== undefined && k === v.hero;
						return (
							<Stick key={k} x={x0 + k * gap} y={860 + (k % 2) * 8} s={hero ? 0.95 : 0.8} pose={hero ? pose(v.heroPose ?? 'stand', f) : pose(v.pose ?? (k % 3 === 0 ? 'phone' : 'stand'), f)}
								look={hero ? look(v.heroLook ?? 'HERO') : look(LOOK_CYCLE[k % LOOK_CYCLE.length])} face={hero ? (v.heroFace ?? 'calm') : (v.face ?? 'flat')}
								at={b + 2 + k * 3} seed={seed + k * 5} dir={k % 2 ? -1 : 1} />
						);
					})}
					{v.title && <Txt x={960} y={220} at={at(v.kw, 4)} size={fit(v.title, 96, 1600)} font={TITLE} weight={700} color={col(v.color) ?? INK}>{v.title}</Txt>}
					{v.sub && <Txt x={960} y={330} at={at(v.subKw, 24)} size={fit(v.sub, 60, 1500)} color={GREY}>{v.sub}</Txt>}
					{extras}
				</g>
			);
		}
		// a winding road from A to B, the hero walking along it
		case 'path': {
			const pts: [number, number][] = [[140, 860], [520, 760], [860, 840], [1200, 640], [1500, 680], [1780, 420]];
			const p = interpolate(f, [b + 10, b + span * 0.95], [0, 1], clamp);
			const seg = p * (pts.length - 1);
			const j = Math.min(pts.length - 2, Math.floor(seg));
			const tt = seg - j;
			const hx = pts[j][0] + (pts[j + 1][0] - pts[j][0]) * tt;
			const hy = pts[j][1] + (pts[j + 1][1] - pts[j][1]) * tt;
			return (
				<g>
					<R s={{t: 'curve', pts}} o={{sw: 6, stroke: GREY}} at={b} dur={30} seed={seed} />
					<P1.Flag x={1780} y={420} at={b + 20} />
					{v.from && <Txt x={200} y={940} at={b + 6} size={48} color={GREY}>{v.from}</Txt>}
					{v.to && <Txt x={1700} y={330} at={b + 26} size={56} color={ACCENT} font={TITLE} weight={700}>{v.to}</Txt>}
					<Stick x={hx} y={hy} s={0.6} pose={walk(f, 1.2)} look={look(v.look)} face="calm" at={b + 4} seed={seed + 3} />
					{v.title && <Txt x={760} y={220} at={at(v.kw, 0)} size={fit(v.title, 84, 1100)} font={TITLE} weight={700}>{v.title}</Txt>}
					{extras}
				</g>
			);
		}
		// free composition: figs, props, texts only
		case 'fig':
		default:
			return (
				<g>
					{v.ground !== false && Ground(v.groundY ?? 860)}
					{v.title && <Txt x={v.tx ?? 960} y={v.ty ?? 200} at={at(v.kw, 4)} size={fit(v.title, v.size ?? 92, v.tw ?? 1600)} font={TITLE} weight={700} color={col(v.color) ?? INK}>{v.title}</Txt>}
					{v.sub && <Txt x={v.tx ?? 960} y={(v.ty ?? 200) + 100} at={at(v.subKw, 24, 1e9)} size={fit(v.sub, 58, v.tw ?? 1500)} color={GREY}>{v.sub}</Txt>}
					{(v.arrows ?? []).map((a: [number, number, number, number, Kw?, string?], k: number) => <Arrow key={k} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} at={at(a[4], 14)} color={col(a[5]) ?? INK} seed={seed + 40 + k} bend={0.15} />)}
					{extras}
				</g>
			);
	}
};

// One scene = several lines; each line shows its beat (or keeps the previous one when the spec is null).
export const AutoScene: React.FC<{beats: (Beat | null)[]; seed: number}> = ({beats, seed}) => {
	const {L, out} = useCues();
	const groups: {v: Beat; i: number; from: number; to: number}[] = [];
	beats.forEach((v, i) => {
		const from = i === 0 ? 0 : L(i) - 8;
		if (v || i === 0) groups.push({v: v ?? {k: 'fig'}, i, from, to: out});
		if (groups.length > 1 && v) groups[groups.length - 2].to = from;
	});
	return (
		<g>
			{groups.map((g, k) => (
				<Fade key={k} at={g.from} out={g === groups[groups.length - 1] ? out : g.to} dur={9}>
					<BeatView v={g.v} i={g.i} b={g.from + 4} seed={seed + k * 31} />
				</Fade>
			))}
		</g>
	);
};
