import React from 'react';
import {Easing, interpolate, random, useCurrentFrame} from 'remotion';
// Rough.js, built from theimrotaldemon/rough (bundled/rough.esm.js)
import rough from './vendor/rough/rough.esm.js';

export const INK = '#22201c';
export const PAPER = '#f7f2e7';
export const PAPER2 = '#fffdf7';
export const RED = '#e4572e';
export const YEL = '#ffc93c';
export const BLUE = '#3d8bd9';
export const SKY = '#8fc7f0';
export const GREEN = '#4daa57';
export const PINK = '#f08aa6';
export const ORANGE = '#f29632';
export const GREY = '#9a958c';
export const PURPLE = '#8a6fd1';
export const HAND = 'Kalam';
export const CAPTION = 'Patrick';

const gen = rough.generator();
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = Easing.bezier(0.45, 0, 0.2, 1);

/** eased 0..1 between a and b */
export const ramp = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], {...clamp, easing: ease});
export const lin = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], clamp);
/** pop-in with a little overshoot */
export const pop = (t: number, at: number, dur = 0.45) =>
	interpolate(t, [at, at + dur], [0, 1], {...clamp, easing: Easing.bezier(0.3, 1.6, 0.5, 1)});
export const win = (t: number, a: number, b: number, f = 0.3) => Math.min(ramp(t, a, a + f), ramp(t, b - f, b, 1, 0));
/** keyframes: [[time, value], ...] with eased segments */
export const kf = (t: number, keys: [number, number][]) => {
	if (t <= keys[0][0]) return keys[0][1];
	for (let i = 1; i < keys.length; i++) {
		if (t <= keys[i][0]) return ramp(t, keys[i - 1][0], keys[i][0], keys[i - 1][1], keys[i][1]);
	}
	return keys[keys.length - 1][1];
};
export const noise = (seed: string, x: number) => {
	const i = Math.floor(x);
	const f = x - i;
	const a = random(`${seed}-${i}`);
	const b = random(`${seed}-${i + 1}`);
	const u = f * f * (3 - 2 * f);
	return (a + (b - a) * u) * 2 - 1;
};

const hash = (s: string) => {
	let h = 2166136261;
	for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
	return Math.abs(h);
};

/** the line "boils": every 4 frames each shape is redrawn with a new seed, like hand-drawn animation */
const useSeed = (id: string) => {
	const frame = useCurrentFrame();
	return ((hash(id) + Math.floor(frame / 4) * 7919) % 2147483646) + 1;
};

export type RO = {
	c?: string;
	w?: number;
	f?: string;
	fs?: 'hachure' | 'solid' | 'zigzag' | 'cross-hatch' | 'dots' | 'dashed' | 'zigzag-line';
	r?: number;
	bow?: number;
	hg?: number;
	fw?: number;
	ha?: number;
	/** draw-on progress 0..1 */
	d?: number;
	o?: number;
	id?: string;
};

type Drawable = ReturnType<typeof gen.line>;

const Out: React.FC<{dr: Drawable; o: RO}> = ({dr, o}) => {
	const d = o.d ?? 1;
	if (d <= 0) return null;
	const paths = gen.toPaths(dr);
	return (
		<g opacity={o.o ?? 1}>
			{paths.map((p, i) => {
				const isFill = p.fill && p.fill !== 'none';
				const isHatch = !isFill && p.stroke !== (o.c ?? INK);
				if (isFill) return <path key={i} d={p.d} fill={p.fill} stroke="none" opacity={Math.min(1, d * 1.5)} />;
				return (
					<path
						key={i}
						d={p.d}
						fill="none"
						stroke={p.stroke}
						strokeWidth={p.strokeWidth}
						strokeLinecap="round"
						strokeLinejoin="round"
						pathLength={d < 1 ? 1 : undefined}
						strokeDasharray={d < 1 ? `${isHatch ? Math.min(1, d * 1.3) : d} 1.01` : undefined}
						opacity={isHatch ? Math.min(1, d * 2) : 1}
					/>
				);
			})}
		</g>
	);
};

const opts = (o: RO, seed: number) => ({
	stroke: o.c ?? INK,
	strokeWidth: o.w ?? 3,
	roughness: o.r ?? 1.1,
	bowing: o.bow ?? 1,
	fill: o.f,
	fillStyle: o.fs ?? 'hachure',
	hachureGap: o.hg ?? 9,
	fillWeight: o.fw ?? 2.2,
	hachureAngle: o.ha ?? -41,
	seed,
	disableMultiStroke: false,
	preserveVertices: false,
});

export const RLine: React.FC<RO & {x1: number; y1: number; x2: number; y2: number}> = (p) => {
	const seed = useSeed(p.id ?? 'l');
	return <Out dr={gen.line(p.x1, p.y1, p.x2, p.y2, opts(p, seed))} o={p} />;
};
export const RRect: React.FC<RO & {x: number; y: number; wd: number; ht: number}> = (p) => {
	const seed = useSeed(p.id ?? 'r');
	return <Out dr={gen.rectangle(p.x, p.y, p.wd, p.ht, opts(p, seed))} o={p} />;
};
export const RCircle: React.FC<RO & {cx: number; cy: number; dia: number}> = (p) => {
	const seed = useSeed(p.id ?? 'c');
	return <Out dr={gen.circle(p.cx, p.cy, p.dia, opts(p, seed))} o={p} />;
};
export const REllipse: React.FC<RO & {cx: number; cy: number; wd: number; ht: number}> = (p) => {
	const seed = useSeed(p.id ?? 'e');
	return <Out dr={gen.ellipse(p.cx, p.cy, p.wd, p.ht, opts(p, seed))} o={p} />;
};
export const RPath: React.FC<RO & {path: string}> = (p) => {
	const seed = useSeed(p.id ?? 'p');
	return <Out dr={gen.path(p.path, opts(p, seed))} o={p} />;
};
export const RPoly: React.FC<RO & {pts: [number, number][]; open?: boolean}> = (p) => {
	const seed = useSeed(p.id ?? 'y');
	return <Out dr={p.open ? gen.linearPath(p.pts, opts(p, seed)) : gen.polygon(p.pts, opts(p, seed))} o={p} />;
};
export const RCurve: React.FC<RO & {pts: [number, number][]}> = (p) => {
	const seed = useSeed(p.id ?? 'v');
	return <Out dr={gen.curve(p.pts, opts(p, seed))} o={p} />;
};
export const RArc: React.FC<RO & {cx: number; cy: number; wd: number; ht: number; a0: number; a1: number; closed?: boolean}> = (p) => {
	const seed = useSeed(p.id ?? 'a');
	return <Out dr={gen.arc(p.cx, p.cy, p.wd, p.ht, p.a0, p.a1, p.closed ?? false, opts(p, seed))} o={p} />;
};

/** rounded rectangle path */
export const rr = (x: number, y: number, w: number, h: number, r: number) =>
	`M${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h} H${x + r} Q${x},${y + h} ${x},${y + h - r} V${y + r} Q${x},${y} ${x + r},${y} Z`;

export const T: React.FC<{
	x: number;
	y: number;
	size?: number;
	c?: string;
	a?: 'start' | 'middle' | 'end';
	b?: boolean;
	rot?: number;
	o?: number;
	font?: string;
	children: React.ReactNode;
}> = ({x, y, size = 48, c = INK, a = 'middle', b = true, rot = 0, o = 1, font = HAND, children}) => (
	<text
		x={x}
		y={y}
		fontFamily={font}
		fontWeight={b ? 700 : 400}
		fontSize={size}
		fill={c}
		textAnchor={a}
		dominantBaseline="middle"
		opacity={o}
		transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}
	>
		{children}
	</text>
);

/** scale around a point */
export const At: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; children: React.ReactNode}> = ({x, y, s = 1, r = 0, o = 1, children}) =>
	o <= 0 || s <= 0 ? null : (
		<g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
			{children}
		</g>
	);
