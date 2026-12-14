// Hand-drawn drawing engine: Rough.js shapes that draw themselves on, stroke by stroke,
// in the way rough-notation animates its annotations, but driven by the Remotion frame.
import React, {createContext, useContext} from 'react';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import rough from 'roughjs';

export const INK = '#2a2723';
export const PAPER = '#f4efe4';
export const ACCENT = '#c8442f'; // vermilion, like a Chinese seal stamp (also the hero's scarf)
export const BLUE = '#3f6fb5';
export const GREEN = '#4f9a5a';
export const RED = '#cc4b42';
export const GREY = '#8d877d';
export const YELLOW = '#f2c94c';
export const HAND = 'Hand6';
export const TITLE = 'Title6';

const gen = rough.generator();

export type Shape =
	| {t: 'line'; a: [number, number, number, number]}
	| {t: 'lin'; pts: [number, number][]}
	| {t: 'curve'; pts: [number, number][]}
	| {t: 'poly'; pts: [number, number][]}
	| {t: 'rect'; a: [number, number, number, number]}
	| {t: 'circle'; a: [number, number, number]}
	| {t: 'ellipse'; a: [number, number, number, number]}
	| {t: 'arc'; a: [number, number, number, number, number, number]}
	| {t: 'path'; d: string};

export type Opts = {
	stroke?: string;
	sw?: number;
	rough?: number;
	bow?: number;
	fill?: string;
	fillStyle?: 'solid' | 'hachure' | 'cross-hatch' | 'zigzag';
	gap?: number;
	angle?: number;
	single?: boolean;
	fillOpacity?: number;
};

type Built = {strokes: {d: string; len: number}[]; fills: {d: string; solid: boolean}[]};
const cache = new Map<string, Built>();

const estLen = (d: string) => {
	const nums = d.match(/-?\d+\.?\d*(e-?\d+)?/g)?.map(Number) ?? [];
	let len = 0;
	for (let i = 2; i + 1 < nums.length; i += 2) len += Math.hypot(nums[i] - nums[i - 2], nums[i + 1] - nums[i - 1]);
	return Math.max(len, 1);
};

const splitOps = (ops: {op: string; data: number[]}[]) => {
	const out: string[] = [];
	let p = '';
	for (const it of ops) {
		const a = it.data.map((n) => Math.round(n * 10) / 10);
		if (it.op === 'move') {
			if (p) out.push(p);
			p = `M${a[0]} ${a[1]}`;
		} else if (it.op === 'bcurveTo') p += `C${a[0]} ${a[1]} ${a[2]} ${a[3]} ${a[4]} ${a[5]}`;
		else p += `L${a[0]} ${a[1]}`;
	}
	if (p) out.push(p);
	return out;
};

export const build = (s: Shape, o: Opts, seed: number): Built => {
	const key = JSON.stringify([s, o, seed]);
	const hit = cache.get(key);
	if (hit) return hit;
	const ro = {
		seed: seed + 1,
		roughness: o.rough ?? 1.1,
		bowing: o.bow ?? 1,
		strokeWidth: o.sw ?? 4,
		fill: o.fill,
		fillStyle: o.fillStyle ?? 'hachure',
		hachureGap: o.gap ?? 9,
		hachureAngle: o.angle ?? -41,
		fillWeight: (o.sw ?? 4) * 0.6,
		disableMultiStroke: o.single ?? false,
		preserveVertices: false,
	};
	let dr;
	switch (s.t) {
		case 'line': dr = gen.line(...s.a, ro); break;
		case 'lin': dr = gen.linearPath(s.pts, ro); break;
		case 'curve': dr = gen.curve(s.pts, ro); break;
		case 'poly': dr = gen.polygon(s.pts, ro); break;
		case 'rect': dr = gen.rectangle(...s.a, ro); break;
		case 'circle': dr = gen.circle(...s.a, ro); break;
		case 'ellipse': dr = gen.ellipse(...s.a, ro); break;
		case 'arc': dr = gen.arc(...s.a, false, ro); break;
		case 'path': dr = gen.path(s.d, ro); break;
	}
	const b: Built = {strokes: [], fills: []};
	for (const set of dr.sets) {
		if (set.type === 'path') for (const d of splitOps(set.ops)) b.strokes.push({d, len: estLen(d)});
		else if (set.type === 'fillPath') b.fills.push({d: splitOps(set.ops).join(' '), solid: true});
		else b.fills.push({d: splitOps(set.ops).join(' '), solid: false});
	}
	if (cache.size > 6000) cache.clear();
	cache.set(key, b);
	return b;
};

// "boil": hand-drawn lines wobble a little, redrawn every few frames like a pencil animation
export const boilSeed = (frame: number, base: number) => base * 7 + (Math.floor(frame / 6) % 3);

const ease = Easing.bezier(0.45, 0, 0.3, 1);

// R draws a shape on, starting at frame `at` and taking `dur` frames. out = frame it erases (fades).
export const R: React.FC<{s: Shape; o?: Opts; at?: number; dur?: number; seed?: number; out?: number; boil?: boolean; opacity?: number}> = ({
	s, o = {}, at = 0, dur = 18, seed = 1, out, boil = true, opacity = 1,
}) => {
	const f = useCurrentFrame() - useContext(TimeShift);
	if (f < at) return null;
	const sd = boil ? boilSeed(f, seed) : seed;
	const b = build(s, o, sd);
	const p = dur <= 0 ? 1 : ease(Math.min(1, (f - at) / dur));
	const op = out === undefined ? 1 : interpolate(f, [out, out + 10], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	if (op <= 0) return null;
	const total = b.strokes.reduce((a, x) => a + x.len, 0);
	let acc = 0;
	const stroke = o.stroke ?? INK;
	const fillOp = interpolate(p, [0.5, 1], [0, 1], {extrapolateLeft: 'clamp'});
	return (
		<g opacity={op * opacity}>
			{fillOp > 0 && b.fills.map((x, i) => (
				<path key={'f' + i} d={x.d} fill={x.solid ? o.fill : 'none'} stroke={x.solid ? 'none' : o.fill}
					strokeWidth={(o.sw ?? 4) * 0.6} opacity={fillOp * (o.fillOpacity ?? 1)} strokeLinecap="round" />
			))}
			{b.strokes.map((x, i) => {
				const s0 = acc / total;
				acc += x.len;
				const s1 = acc / total;
				const lp = Math.max(0, Math.min(1, (p - s0) / Math.max(1e-6, s1 - s0)));
				if (lp <= 0) return null;
				return (
					<path key={i} d={x.d} fill="none" stroke={stroke} strokeWidth={o.sw ?? 4} strokeLinecap="round" strokeLinejoin="round"
						pathLength={1} strokeDasharray={lp >= 1 ? undefined : '1 1'} strokeDashoffset={lp >= 1 ? undefined : 1 - lp} />
				);
			})}
		</g>
	);
};

// lets a group of drawings run on a local clock (used by scenes to place things relative to a cue)
export const TimeShift = createContext(0);

// Handwritten text that writes itself on from left to right
export const Txt: React.FC<{
	x: number; y: number; at?: number; dur?: number; size?: number; color?: string; font?: string;
	anchor?: 'start' | 'middle' | 'end'; children: string; out?: number; weight?: number; rot?: number; w?: number;
}> = ({x, y, at = 0, dur, size = 56, color = INK, font = HAND, anchor = 'middle', children, out, weight = 400, rot = 0, w}) => {
	const f = useCurrentFrame() - useContext(TimeShift);
	if (f < at) return null;
	const width = w ?? children.length * size * 0.5;
	const d = dur ?? Math.max(8, Math.min(40, children.length * 1.2));
	const p = ease(Math.min(1, (f - at) / d));
	const op = out === undefined ? 1 : interpolate(f, [out, out + 10], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	if (op <= 0) return null;
	const x0 = anchor === 'middle' ? x - width / 2 - 20 : anchor === 'end' ? x - width - 20 : x - 20;
	const id = `c${Math.round(x)}_${Math.round(y)}_${at}_${children.length}`;
	return (
		<g opacity={op} transform={`rotate(${rot} ${x} ${y})`}>
			<clipPath id={id}><rect x={x0} y={y - size * 1.2} width={(width + 40) * p} height={size * 1.7} /></clipPath>
			<text x={x} y={y} fontFamily={font} fontSize={size} fill={color} textAnchor={anchor} clipPath={`url(#${id})`} fontWeight={weight}>{children}</text>
		</g>
	);
};

// Pops an element in with a small overshoot, at frame `at`
export const Pop: React.FC<{at: number; x: number; y: number; children: React.ReactNode; out?: number; s?: number}> = ({at, x, y, children, out, s = 1}) => {
	const f = useCurrentFrame() - useContext(TimeShift);
	if (f < at) return null;
	const k = interpolate(f - at, [0, 7, 12], [0, 1.12, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
	const op = out === undefined ? 1 : interpolate(f, [out, out + 10], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	if (op <= 0) return null;
	return <g opacity={op} transform={`translate(${x} ${y}) scale(${k * s})`}>{children}</g>;
};

export const Fade: React.FC<{at: number; out?: number; children: React.ReactNode; dur?: number}> = ({at, out, children, dur = 10}) => {
	const f = useCurrentFrame() - useContext(TimeShift);
	const a = interpolate(f, [at, at + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const b = out === undefined ? 1 : interpolate(f, [out, out + dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	if (a * b <= 0) return null;
	return <g opacity={a * b}>{children}</g>;
};

// rough-notation style marks around a box (x, y = top-left)
export const Mark: React.FC<{type: 'underline' | 'circle' | 'box' | 'highlight' | 'cross' | 'strike'; x: number; y: number; w: number; h: number; at: number; color?: string; dur?: number; seed?: number; out?: number; sw?: number}> = ({
	type, x, y, w, h, at, color = ACCENT, dur = 14, seed = 3, out, sw = 5,
}) => {
	if (type === 'underline') return <R s={{t: 'line', a: [x, y + h + 6, x + w, y + h + 4]}} o={{stroke: color, sw, rough: 1.4}} at={at} dur={dur} seed={seed} out={out} />;
	if (type === 'strike') return <R s={{t: 'line', a: [x - 6, y + h / 2, x + w + 6, y + h / 2 - 3]}} o={{stroke: color, sw, rough: 1.4}} at={at} dur={dur} seed={seed} out={out} />;
	if (type === 'circle') return <R s={{t: 'ellipse', a: [x + w / 2, y + h / 2, w + 40, h + 30]}} o={{stroke: color, sw, rough: 1.6}} at={at} dur={dur} seed={seed} out={out} />;
	if (type === 'box') return <R s={{t: 'rect', a: [x - 12, y - 10, w + 24, h + 20]}} o={{stroke: color, sw, rough: 1.4}} at={at} dur={dur} seed={seed} out={out} />;
	if (type === 'cross')
		return (
			<>
				<R s={{t: 'line', a: [x, y, x + w, y + h]}} o={{stroke: color, sw, rough: 1.5, single: true}} at={at} dur={dur / 2} seed={seed} out={out} />
				<R s={{t: 'line', a: [x + w, y, x, y + h]}} o={{stroke: color, sw, rough: 1.5, single: true}} at={at + dur / 2} dur={dur / 2} seed={seed + 1} out={out} />
			</>
		);
	return <R s={{t: 'line', a: [x, y + h / 2, x + w, y + h / 2]}} o={{stroke: color, sw: h * 0.9, rough: 2.5, single: true}} at={at} dur={dur} seed={seed} out={out} opacity={0.35} />;
};

export const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; at: number; dur?: number; color?: string; seed?: number; out?: number; bend?: number; sw?: number}> = ({
	x1, y1, x2, y2, at, dur = 16, color = INK, seed = 5, out, bend = 0, sw = 4,
}) => {
	const mx = (x1 + x2) / 2 - (y2 - y1) * bend;
	const my = (y1 + y2) / 2 + (x2 - x1) * bend;
	const a = Math.atan2(y2 - my, x2 - mx);
	const h = 26;
	return (
		<>
			<R s={{t: 'curve', pts: [[x1, y1], [mx, my], [x2, y2]]}} o={{stroke: color, sw, single: true}} at={at} dur={dur} seed={seed} out={out} />
			<R s={{t: 'lin', pts: [[x2 - h * Math.cos(a - 0.5), y2 - h * Math.sin(a - 0.5)], [x2, y2], [x2 - h * Math.cos(a + 0.5), y2 - h * Math.sin(a + 0.5)]]}}
				o={{stroke: color, sw, single: true}} at={at + dur} dur={6} seed={seed + 1} out={out} />
		</>
	);
};
