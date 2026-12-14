// Props for The Art of War: scrolls, banners, a temple, walls, a seal stamp, an alarm clock and more.
// Same rules as props.tsx: each draws itself on from frame `at`, anchored at (x, y).
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {R, INK, ACCENT, BLUE, GREEN, GREY, YELLOW, PAPER, Txt, TITLE} from './draw';
import {G} from './props';

type PP = {x: number; y: number; at: number; s?: number; out?: number; seed?: number; rot?: number};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const WOOD = '#8a5a35';
export const SILK = '#f3e3bf';

// a horizontal scroll that unrolls from the middle; children are drawn inside, clipped to the open part
export const Scroll: React.FC<PP & {w?: number; h?: number; children?: React.ReactNode; openDur?: number}> = ({x, y, at, s = 1, out, seed = 401, w = 900, h = 300, children, openDur = 18}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const p = interpolate(f, [at, at + openDur], [0.04, 1], {...clamp, easing: (t) => 1 - (1 - t) ** 3});
	const op = out === undefined ? 1 : interpolate(f, [out, out + 10], [1, 0], clamp);
	if (op <= 0) return null;
	const hw = (w / 2) * p;
	const id = `scr${seed}_${at}`;
	return (
		<g opacity={op} transform={`translate(${x} ${y}) scale(${s})`}>
			<rect x={-hw} y={-h / 2} width={hw * 2} height={h} fill={SILK} stroke={INK} strokeWidth={4} />
			<rect x={-hw} y={-h / 2 + 12} width={hw * 2} height={6} fill={ACCENT} opacity={0.5} />
			<rect x={-hw} y={h / 2 - 18} width={hw * 2} height={6} fill={ACCENT} opacity={0.5} />
			<clipPath id={id}><rect x={-hw} y={-h / 2} width={hw * 2} height={h} /></clipPath>
			<g clipPath={`url(#${id})`}>{children}</g>
			{[-1, 1].map((k) => (
				<g key={k}>
					<rect x={k * hw - 16} y={-h / 2 - 22} width={32} height={h + 44} rx={10} fill={WOOD} stroke={INK} strokeWidth={4} />
					<circle cx={k * hw} cy={-h / 2 - 28} r={10} fill={INK} />
					<circle cx={k * hw} cy={h / 2 + 28} r={10} fill={INK} />
				</g>
			))}
		</g>
	);
};

// bamboo-slip book: vertical slats tied together
export const Bamboo: React.FC<PP & {n?: number}> = ({x, y, at, s = 1, out, seed = 411, n = 9}) => {
	const f = useCurrentFrame();
	return (
	<G x={x} y={y} s={s}>
		{Array.from({length: n}).map((_, i) => (
			<R key={i} s={{t: 'rect', a: [-n * 15 + i * 30, -150, 26, 300]}} o={{sw: 3, fill: '#d9c27a', fillStyle: 'solid', rough: 0.6}} at={at + i * 2} dur={8} seed={seed + i} out={out} />
		))}
		<R s={{t: 'line', a: [-n * 15 - 10, -90, n * 15 + 10, -88]}} o={{sw: 4, stroke: '#6b4a2b'}} at={at + n * 2} dur={8} seed={seed + 30} out={out} />
		<R s={{t: 'line', a: [-n * 15 - 10, 90, n * 15 + 10, 92]}} o={{sw: 4, stroke: '#6b4a2b'}} at={at + n * 2 + 3} dur={8} seed={seed + 31} out={out} />
		{Array.from({length: n}).map((_, i) => (
			<g key={'t' + i} opacity={f > at + 20 + i && (out === undefined || f < out) ? 0.6 : 0}>
				{[0, 1, 2, 3].map((k) => <rect key={k} x={-n * 15 + i * 30 + 8} y={-120 + k * 40 + ((i * 7) % 3) * 6} width={10} height={14 + ((i + k) % 3) * 6} fill={INK} />)}
			</g>
		))}
	</G>
	);
};

// war banner on a pole, gently waving
export const Banner: React.FC<PP & {color?: string; mark?: string; h?: number}> = ({x, y, at, s = 1, out, seed = 421, color = ACCENT, mark = '', h = 380}) => {
	const f = useCurrentFrame();
	const wv = Math.sin(f / 9 + seed) * 10;
	return (
		<G x={x} y={y} s={s}>
			<R s={{t: 'line', a: [0, 0, 0, -h]}} o={{sw: 6, stroke: WOOD}} at={at} dur={10} seed={seed} out={out} />
			{f > at + 8 && (out === undefined || f < out + 10) && (
				<g opacity={out === undefined ? 1 : interpolate(f, [out, out + 10], [1, 0], clamp)}>
					<path d={`M4 ${-h + 6} Q60 ${-h + wv} 130 ${-h + 10} L130 ${-h + 180 + wv * 0.6} Q60 ${-h + 170 - wv} 4 ${-h + 176} Z`} fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
					{mark && <text x={66} y={-h + 115} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={72} fill={PAPER}>{mark}</text>}
				</g>
			)}
		</G>
	);
};

// small temple / pagoda hall
export const Temple: React.FC<PP> = ({x, y, at, s = 1, out, seed = 431}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'rect', a: [-260, -30, 520, 30]}} o={{sw: 5, fill: GREY, fillStyle: 'hachure', gap: 10}} at={at} dur={12} seed={seed} out={out} />
		{[-200, -70, 70, 200].map((px, i) => <R key={i} s={{t: 'rect', a: [px - 14, -250, 28, 220]}} o={{sw: 4, fill: '#b5332a', fillStyle: 'solid'}} at={at + 6 + i * 2} dur={10} seed={seed + 1 + i} out={out} />)}
		<R s={{t: 'path', d: 'M-330 -240 Q-260 -260 -220 -300 L220 -300 Q260 -260 330 -240 Z'}} o={{sw: 5, fill: '#3b3a38', fillStyle: 'solid'}} at={at + 14} dur={12} seed={seed + 6} out={out} />
		<R s={{t: 'path', d: 'M-250 -300 Q-200 -320 -170 -370 L170 -370 Q200 -320 250 -300 Z'}} o={{sw: 5, fill: '#3b3a38', fillStyle: 'solid'}} at={at + 22} dur={10} seed={seed + 7} out={out} />
	</G>
);

// low table with a map, little flags and arrows
export const MapTable: React.FC<PP & {arrows?: number}> = ({x, y, at, s = 1, out, seed = 441, arrows = 0}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'rect', a: [-260, -20, 520, 24]}} o={{sw: 5, fill: WOOD, fillStyle: 'solid'}} at={at} dur={10} seed={seed} out={out} />
		<R s={{t: 'line', a: [-220, 4, -220, 110]}} o={{sw: 6}} at={at + 4} dur={6} seed={seed + 1} out={out} />
		<R s={{t: 'line', a: [220, 4, 220, 110]}} o={{sw: 6}} at={at + 4} dur={6} seed={seed + 2} out={out} />
		<R s={{t: 'poly', pts: [[-230, -24], [230, -24], [190, -90], [-190, -90]]}} o={{sw: 4, fill: SILK, fillStyle: 'solid'}} at={at + 8} dur={10} seed={seed + 3} out={out} />
		<R s={{t: 'curve', pts: [[-170, -40], [-90, -70], [0, -50], [90, -75], [170, -45]]}} o={{sw: 3, stroke: BLUE}} at={at + 14} dur={10} seed={seed + 4} out={out} />
		<R s={{t: 'poly', pts: [[-120, -40], [-80, -84], [-40, -40]]}} o={{sw: 3, stroke: GREEN, fill: '#8cc78f', fillStyle: 'hachure', gap: 6}} at={at + 18} dur={8} seed={seed + 5} out={out} />
		{arrows > 0 && <R s={{t: 'curve', pts: [[-150, -36], [-30, -80], [100, -60]]}} o={{sw: 4, stroke: ACCENT}} at={at + 22} dur={10} seed={seed + 6} out={out} />}
		{arrows > 1 && <R s={{t: 'curve', pts: [[150, -36], [60, -40], [20, -70]]}} o={{sw: 4, stroke: INK}} at={at + 30} dur={10} seed={seed + 7} out={out} />}
	</G>
);

// brick wall that builds itself row by row; rows = how many rows are built (can be fractional)
export const Wall: React.FC<{x: number; y: number; w: number; rows: number; at: number; out?: number; seed?: number; color?: string; bh?: number}> = ({x, y, w, rows, at, out, seed = 451, color = '#c9a27a', bh = 46}) => {
	const bw = 92;
	const items: React.ReactNode[] = [];
	for (let r = 0; r < Math.ceil(rows); r++) {
		const n = Math.ceil(w / bw) + 1;
		for (let c = 0; c < n; c++) {
			const k = r + c / n;
			if (k > rows) continue;
			const off = r % 2 ? bw / 2 : 0;
			const bx = x - w / 2 + c * bw - off;
			const x0 = Math.max(x - w / 2, bx), x1 = Math.min(x + w / 2, bx + bw - 4);
			if (x1 - x0 < 10) continue;
			items.push(<R key={r + '_' + c} s={{t: 'rect', a: [x0, y - (r + 1) * bh, x1 - x0, bh - 4]}} o={{sw: 3, fill: color, fillStyle: 'hachure', gap: 10, rough: 0.8}} at={at} dur={4} seed={seed + r * 20 + c} out={out} />);
		}
	}
	return <g>{items}</g>;
};

export const Rock: React.FC<PP & {w?: number; h?: number}> = ({x, y, at, s = 1, out, seed = 461, w = 200, h = 130}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'path', d: `M${-w / 2} 0 Q${-w / 2} ${-h * 0.8} ${-w * 0.1} ${-h} Q${w * 0.4} ${-h} ${w / 2} ${-h * 0.3} L${w / 2} 0 Z`}} o={{sw: 5, fill: '#9a948a', fillStyle: 'cross-hatch', gap: 12}} at={at} dur={14} seed={seed} out={out} />
	</G>
);

export const Bolt: React.FC<PP & {color?: string}> = ({x, y, at, s = 1, out, seed = 471, color = YELLOW}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'poly', pts: [[10, -120], [-50, 10], [0, 10], [-20, 120], [60, -20], [10, -20], [40, -120]]}} o={{sw: 5, stroke: '#a77b12', fill: color, fillStyle: 'solid'}} at={at} dur={8} seed={seed} out={out} />
	</G>
);

export const Mirror: React.FC<PP> = ({x, y, at, s = 1, out, seed = 481}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'ellipse', a: [0, -260, 230, 330]}} o={{sw: 9, stroke: WOOD, fill: '#e6eef3', fillStyle: 'solid'}} at={at} dur={14} seed={seed} out={out} />
		<R s={{t: 'lin', pts: [[-70, 0], [0, -96], [70, 0]]}} o={{sw: 7, stroke: WOOD}} at={at + 10} dur={8} seed={seed + 1} out={out} />
		<R s={{t: 'line', a: [-60, -330, -20, -370]}} o={{sw: 4, stroke: '#fff', single: true}} at={at + 14} dur={4} seed={seed + 2} out={out} />
	</G>
);

// square red seal stamp with characters (or short text), stamped on with a bounce
export const Seal: React.FC<{x: number; y: number; at: number; text: string; size?: number; rot?: number; out?: number}> = ({x, y, at, text, size = 120, rot = -6, out}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const k = interpolate(f - at, [0, 4, 8], [1.6, 0.92, 1], clamp);
	const op = interpolate(f - at, [0, 3], [0, 1], clamp) * (out === undefined ? 1 : interpolate(f, [out, out + 10], [1, 0], clamp));
	return (
		<g opacity={op} transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
			<rect x={-size / 2} y={-size / 2} width={size} height={size} rx={10} fill={ACCENT} opacity={0.92} />
			<rect x={-size / 2 + 8} y={-size / 2 + 8} width={size - 16} height={size - 16} rx={6} fill="none" stroke={PAPER} strokeWidth={4} />
			<text y={size * 0.22} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={size * 0.66} fill={PAPER}>{text}</text>
		</g>
	);
};

// alarm clock with bells; rings (shakes) between ringFrom and ringTo
export const Alarm: React.FC<PP & {ringFrom?: number; ringTo?: number}> = ({x, y, at, s = 1, out, seed = 491, ringFrom = 1e9, ringTo = 1e9}) => {
	const f = useCurrentFrame();
	const ring = f > ringFrom && f < ringTo;
	const sh = ring ? Math.sin(f * 2.2) * 7 : 0;
	return (
		<G x={x} y={y} s={s} rot={sh}>
			<R s={{t: 'circle', a: [-62, -88, 56]}} o={{sw: 5, fill: '#cc4b42', fillStyle: 'solid'}} at={at + 8} dur={8} seed={seed + 1} out={out} />
			<R s={{t: 'circle', a: [62, -88, 56]}} o={{sw: 5, fill: '#cc4b42', fillStyle: 'solid'}} at={at + 8} dur={8} seed={seed + 2} out={out} />
			<R s={{t: 'circle', a: [0, 0, 200]}} o={{sw: 6, fill: '#fffaf0', fillStyle: 'solid'}} at={at} dur={12} seed={seed} out={out} />
			<R s={{t: 'lin', pts: [[0, -60], [0, 0], [42, 18]]}} o={{sw: 7, single: true}} at={at + 10} dur={8} seed={seed + 3} out={out} />
			<R s={{t: 'line', a: [-60, 92, -80, 120]}} o={{sw: 6}} at={at + 12} dur={4} seed={seed + 4} out={out} />
			<R s={{t: 'line', a: [60, 92, 80, 120]}} o={{sw: 6}} at={at + 12} dur={4} seed={seed + 5} out={out} />
			{ring && [0, 1, 2].map((i) => (
				<g key={i} opacity={(f + i * 4) % 12 < 8 ? 1 : 0.2}>
					<path d={`M${-130 - i * 18} ${-90 - i * 10} q-14 30 0 60 M${130 + i * 18} ${-90 - i * 10} q14 30 0 60`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
				</g>
			))}
		</G>
	);
};

// a simple hardback book
export const Book: React.FC<PP & {color?: string; w?: number; h?: number}> = ({x, y, at, s = 1, out, seed = 501, color = BLUE, w = 160, h = 210, rot = 0}) => (
	<G x={x} y={y} s={s} rot={rot}>
		<R s={{t: 'rect', a: [-w / 2, -h / 2, w, h]}} o={{sw: 5, fill: color, fillStyle: 'solid'}} at={at} dur={10} seed={seed} out={out} />
		<R s={{t: 'line', a: [-w / 2 + 18, -h / 2, -w / 2 + 18, h / 2]}} o={{sw: 4}} at={at + 6} dur={6} seed={seed + 1} out={out} />
		<R s={{t: 'rect', a: [-w / 2 + 40, -h / 2 + 30, w - 64, 34]}} o={{sw: 3, fill: PAPER, fillStyle: 'solid'}} at={at + 8} dur={6} seed={seed + 2} out={out} />
	</G>
);

// a box of junk food (cookies)
export const Cookies: React.FC<PP> = ({x, y, at, s = 1, out, seed = 511}) => {
	const f = useCurrentFrame();
	return (
	<G x={x} y={y} s={s}>
		<R s={{t: 'rect', a: [-90, -120, 180, 120]}} o={{sw: 5, fill: '#e9a23b', fillStyle: 'hachure', gap: 10}} at={at} dur={10} seed={seed} out={out} />
		{[-50, 0, 50].map((cx, i) => (
			<g key={i}>
				<R s={{t: 'circle', a: [cx, -140, 56]}} o={{sw: 4, fill: '#c98a3a', fillStyle: 'solid'}} at={at + 6 + i * 2} dur={6} seed={seed + 1 + i} out={out} />
				{f > at + 12 && (out === undefined || f < out) && [[-10, -6], [8, 4], [4, -14]].map(([dx, dy], k) => <circle key={k} cx={cx + dx} cy={-140 + dy} r={4} fill="#4a2f1a" />)}
			</g>
		))}
		<Txt x={0} y={-48} at={at + 8} size={34} color={INK} out={out}>snacks</Txt>
	</G>
	);
};

export const Shield: React.FC<PP & {color?: string}> = ({x, y, at, s = 1, out, seed = 521, color = BLUE}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'path', d: 'M0 -110 Q60 -90 90 -96 Q96 20 0 110 Q-96 20 -90 -96 Q-60 -90 0 -110 Z'}} o={{sw: 6, fill: color, fillStyle: 'hachure', gap: 9}} at={at} dur={12} seed={seed} out={out} />
	</G>
);

// a battery that drains: level 0..1
export const Battery: React.FC<PP & {level: number}> = ({x, y, at, s = 1, out, seed = 531, level}) => {
	const f = useCurrentFrame();
	const op = out === undefined ? 1 : interpolate(f, [out, out + 10], [1, 0], clamp);
	if (f < at || op <= 0) return null;
	const c = level > 0.5 ? GREEN : level > 0.25 ? YELLOW : '#cc4b42';
	return (
		<G x={x} y={y} s={s}>
			<rect x={-110} y={-50} width={220 * level} height={100} fill={c} opacity={op * 0.9} rx={8} />
			<R s={{t: 'rect', a: [-120, -60, 240, 120]}} o={{sw: 6}} at={at} dur={10} seed={seed} out={out} />
			<R s={{t: 'rect', a: [120, -24, 20, 48]}} o={{sw: 5, fill: INK, fillStyle: 'solid'}} at={at + 6} dur={6} seed={seed + 1} out={out} />
		</G>
	);
};

// the cast for this video
import type {Look} from './stick';
export const SUNTZU: Look = {hair: 'topknot', beard: true, robe: '#c9a46a'};
export const SOLDIER: Look = {hair: 'helmet', robe: '#7d6a4f'};
export const WARRIOR: Look = {hair: 'warhelm', beard: true, armor: true};
