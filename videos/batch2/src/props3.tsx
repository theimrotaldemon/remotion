// Props for "7 Lessons From Hitler's Life and War": the cast, plus easel, banknotes, bread, bar chart, staircase, radio,
// newspaper, dominoes, leaflets, a rose, a candle, ruined city, warning signs, magnifier, microphone and more.
// Same rules as props.tsx: each draws itself on from frame `at`, anchored at (x, y). No political symbols anywhere.
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {R, INK, ACCENT, GREY, YELLOW, PAPER, Txt, TITLE, HAND} from './draw';
import {G} from './props';
import type {Look} from './stick';

type PP = {x: number; y: number; at: number; s?: number; out?: number; seed?: number; rot?: number};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const fadeOut = (f: number, out?: number) => (out === undefined ? 1 : interpolate(f, [out, out + 10], [1, 0], clamp));

// the cast
export const DICTATOR: Look = {hair: 'sidepart', mustache: true, robe: '#6f6a58'};
export const YOUNG: Look = {hair: 'sidepart', mustache: true};
export const SOLDIER: Look = {hair: 'helmet', robe: '#6f6a58'};
export const SUIT: Look = {hair: 'none', tie: true};
export const STUDENT: Look = {hair: 'long', dress: true, color: INK};

export const Easel: React.FC<PP & {fill?: string}> = ({x, y, at, s = 1, out, seed = 601, fill = '#bcd3e6'}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'line', a: [-70, 0, 0, -300]}} o={{sw: 5, stroke: '#8a5a35'}} at={at} dur={8} seed={seed} out={out} />
		<R s={{t: 'line', a: [70, 0, 0, -300]}} o={{sw: 5, stroke: '#8a5a35'}} at={at + 2} dur={8} seed={seed + 1} out={out} />
		<R s={{t: 'rect', a: [-110, -280, 220, 170]}} o={{sw: 5, fill, fillStyle: 'solid'}} at={at + 6} dur={10} seed={seed + 2} out={out} />
		<R s={{t: 'poly', pts: [[-100, -120], [-40, -200], [10, -140], [50, -180], [100, -120]]}} o={{sw: 3, stroke: '#4f7a4a', fill: '#8cb07f', fillStyle: 'hachure', gap: 7}} at={at + 14} dur={10} seed={seed + 3} out={out} />
	</G>
);

// a stack of banknotes that grows: n = how many notes
export const Notes: React.FC<PP & {n: number}> = ({x, y, at, s = 1, out, n}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const op = fadeOut(f, out);
	return (
		<G x={x} y={y} s={s}>
			<g opacity={op}>
				{Array.from({length: Math.floor(n)}).map((_, i) => (
					<g key={i} transform={`translate(${((i * 37) % 23) - 11} ${-i * 13}) rotate(${((i * 53) % 9) - 4})`}>
						<rect x={-90} y={-24} width={180} height={48} rx={4} fill="#cfe0c2" stroke={INK} strokeWidth={3} />
						<circle cx={0} cy={0} r={13} fill="none" stroke="#5c7d4f" strokeWidth={2.5} />
					</g>
				))}
			</g>
		</G>
	);
};

export const Bread: React.FC<PP> = ({x, y, at, s = 1, out, seed = 611}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'path', d: 'M-110 0 Q-130 -80 -40 -90 Q0 -110 40 -90 Q130 -80 110 0 Z'}} o={{sw: 5, stroke: '#7a4b1e', fill: '#d9a35b', fillStyle: 'solid'}} at={at} dur={12} seed={seed} out={out} />
		{[-50, 0, 50].map((cx, i) => <R key={i} s={{t: 'line', a: [cx - 18, -70, cx + 12, -40]}} o={{sw: 4, stroke: '#7a4b1e'}} at={at + 10 + i * 2} dur={5} seed={seed + 1 + i} out={out} />)}
	</G>
);

// price tag with a number that counts up
export const Tag: React.FC<PP & {text: string}> = ({x, y, at, s = 1, out, seed = 621, text}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'poly', pts: [[-30, -40], [230, -40], [230, 40], [-30, 40], [-60, 0]]}} o={{sw: 4, fill: '#fffaf0', fillStyle: 'solid'}} at={at} dur={10} seed={seed} out={out} />
		<R s={{t: 'circle', a: [-30, 0, 14]}} o={{sw: 3}} at={at + 6} dur={4} seed={seed + 1} out={out} />
		<Txt x={100} y={14} at={at + 8} size={40} dur={6} out={out}>{text}</Txt>
	</G>
);

// a bar that grows from the baseline (y) to height h
export const Bar: React.FC<{x: number; y: number; w: number; h: number; at: number; dur?: number; color?: string; out?: number; seed?: number}> = ({x, y, w, h, at, dur = 20, color = GREY, out, seed = 631}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const k = interpolate(f, [at, at + dur], [0, 1], {...clamp, easing: (t) => 1 - (1 - t) ** 3});
	return (
		<g opacity={fadeOut(f, out)}>
			<rect x={x - w / 2} y={y - h * k} width={w} height={h * k} fill={color} opacity={0.85} stroke={INK} strokeWidth={4} />
		</g>
	);
};

export const Radio: React.FC<PP & {waves?: boolean}> = ({x, y, at, s = 1, out, seed = 641, waves = true}) => {
	const f = useCurrentFrame();
	return (
		<G x={x} y={y} s={s}>
			<R s={{t: 'rect', a: [-80, -130, 160, 130]}} o={{sw: 5, fill: '#5a3b24', fillStyle: 'solid'}} at={at} dur={10} seed={seed} out={out} />
			<R s={{t: 'ellipse', a: [0, -80, 110, 70]}} o={{sw: 4, fill: '#d8c39a', fillStyle: 'cross-hatch', gap: 7}} at={at + 6} dur={8} seed={seed + 1} out={out} />
			<R s={{t: 'circle', a: [-40, -24, 18]}} o={{sw: 3, fill: PAPER, fillStyle: 'solid'}} at={at + 10} dur={4} seed={seed + 2} out={out} />
			<R s={{t: 'circle', a: [40, -24, 18]}} o={{sw: 3, fill: PAPER, fillStyle: 'solid'}} at={at + 10} dur={4} seed={seed + 3} out={out} />
			{waves && f > at + 14 && [0, 1, 2].map((i) => {
				const ph = ((f - at) / 18 + i / 3) % 1;
				return <path key={i} d={`M${100 + ph * 50} ${-120 - ph * 20} q${30 + ph * 30} ${40 + ph * 20} 0 ${90 + ph * 40}`} stroke={INK} strokeWidth={4} fill="none" opacity={(1 - ph) * fadeOut(f, out)} strokeLinecap="round" />;
			})}
		</G>
	);
};

export const Newspaper: React.FC<PP & {head?: string}> = ({x, y, at, s = 1, out, seed = 651, head = 'NEWS', rot = 0}) => (
	<G x={x} y={y} s={s} rot={rot}>
		<R s={{t: 'rect', a: [-120, -160, 240, 320]}} o={{sw: 4, fill: '#fbf7ee', fillStyle: 'solid'}} at={at} dur={10} seed={seed} out={out} />
		<Txt x={0} y={-108} at={at + 6} size={44} font={TITLE} weight={700} dur={6} out={out}>{head}</Txt>
		{[0, 1, 2, 3, 4, 5].map((i) => <R key={i} s={{t: 'line', a: [-96, -60 + i * 34, i % 3 === 2 ? 30 : 96, -60 + i * 34]}} o={{sw: 3, stroke: GREY}} at={at + 10 + i} dur={4} seed={seed + 1 + i} out={out} />)}
	</G>
);

// a red rubber stamp word (REJECTED, CONTROLLED, BANNED...) that slams on
export const Stamp: React.FC<{x: number; y: number; at: number; text: string; size?: number; rot?: number; out?: number; color?: string}> = ({x, y, at, text, size = 80, rot = -10, out, color = ACCENT}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const k = interpolate(f - at, [0, 4, 8], [1.7, 0.94, 1], clamp);
	const op = interpolate(f - at, [0, 3], [0, 1], clamp) * fadeOut(f, out);
	const w = text.length * size * 0.62 + 40;
	return (
		<g opacity={op} transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
			<rect x={-w / 2} y={-size * 0.72} width={w} height={size * 1.12} rx={10} fill="none" stroke={color} strokeWidth={7} />
			<text y={size * 0.26} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={size} fill={color} letterSpacing={3}>{text}</text>
		</g>
	);
};

// a domino tile that tips over to the right at frame `fall`
export const Domino: React.FC<{x: number; y: number; at: number; fall: number; label?: string; out?: number; h?: number; seed?: number}> = ({x, y, at, fall, out, h = 240, seed = 661}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const a = interpolate(f, [fall, fall + 12], [0, 64], {...clamp, easing: (t) => t * t});
	return (
		<g opacity={fadeOut(f, out)} transform={`rotate(${a} ${x + 35} ${y})`}>
			<R s={{t: 'rect', a: [x - 35, y - h, 70, h]}} o={{sw: 5, fill: '#3b3a38', fillStyle: 'solid'}} at={at} dur={10} seed={seed} boil={a === 0} />
			<line x1={x - 26} y1={y - h / 2} x2={x + 26} y2={y - h / 2} stroke={PAPER} strokeWidth={4} />
			{[[0, -h * 0.75], [0, -h * 0.25], [-14, -h * 0.32], [14, -h * 0.18]].map(([dx, dy], i) => <circle key={i} cx={x + dx} cy={y + dy} r={7} fill={PAPER} />)}
		</g>
	);
};

export const Flame: React.FC<PP> = ({x, y, at, s = 1, out}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const k = interpolate(f, [at, at + 12], [0.2, 1], clamp);
	const w = Math.sin(f / 3) * 6;
	return (
		<g opacity={fadeOut(f, out)} transform={`translate(${x} ${y}) scale(${s * k})`}>
			<path d={`M0 0 Q-70 -20 -40 -110 Q-30 -60 -10 -80 Q${-20 + w} -150 ${20 + w} -190 Q20 -120 50 -100 Q60 -140 60 -150 Q100 -60 60 0 Z`} fill="#e9a23b" stroke="#b5332a" strokeWidth={5} strokeLinejoin="round" />
			<path d={`M0 -6 Q-30 -30 -10 -80 Q${10 + w} -50 20 -90 Q50 -40 30 -6 Z`} fill={YELLOW} />
		</g>
	);
};

// a column building with a dome (a parliament)
export const Parliament: React.FC<PP> = ({x, y, at, s = 1, out, seed = 671}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'rect', a: [-250, -40, 500, 40]}} o={{sw: 5, fill: '#cfc6b4', fillStyle: 'solid'}} at={at} dur={10} seed={seed} out={out} />
		{[-190, -95, 0, 95, 190].map((px, i) => <R key={i} s={{t: 'rect', a: [px - 16, -230, 32, 190]}} o={{sw: 4, fill: '#e6dfcf', fillStyle: 'solid'}} at={at + 4 + i * 2} dur={8} seed={seed + 1 + i} out={out} />)}
		<R s={{t: 'poly', pts: [[-270, -230], [0, -320], [270, -230]]}} o={{sw: 5, fill: '#cfc6b4', fillStyle: 'solid'}} at={at + 14} dur={10} seed={seed + 8} out={out} />
		<R s={{t: 'path', d: 'M-90 -296 Q-90 -390 0 -392 Q90 -390 90 -296 Z'}} o={{sw: 5, fill: '#a7b5c9', fillStyle: 'hachure', gap: 8}} at={at + 20} dur={10} seed={seed + 9} out={out} />
	</G>
);

export const Leaflet: React.FC<{x: number; y: number; at: number; rot?: number; out?: number; seed?: number}> = ({x, y, at, rot = 0, out, seed = 681}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const t = (f - at) / 30;
	const fy = y + Math.min(t, 3) * 60 - 160 + 160 * Math.min(1, t * 0.6);
	const fx = x + Math.sin(t * 2 + seed) * 30;
	return (
		<g opacity={fadeOut(f, out)} transform={`translate(${fx} ${fy}) rotate(${rot + Math.sin(t * 3 + seed) * 14})`}>
			<rect x={-50} y={-66} width={100} height={132} fill="#fffaf0" stroke={INK} strokeWidth={3} />
			{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-34} y1={-40 + i * 20} x2={i === 4 ? 0 : 34} y2={-40 + i * 20} stroke={GREY} strokeWidth={3} />)}
		</g>
	);
};

export const Rose: React.FC<PP> = ({x, y, at, s = 1, out, seed = 691}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'curve', pts: [[0, 0], [10, -80], [-6, -170], [0, -240]]}} o={{sw: 5, stroke: '#4f7a4a'}} at={at} dur={12} seed={seed} out={out} />
		<R s={{t: 'ellipse', a: [-30, -130, 60, 26]}} o={{sw: 3, stroke: '#4f7a4a', fill: '#8cb07f', fillStyle: 'solid'}} at={at + 8} dur={6} seed={seed + 1} out={out} />
		<R s={{t: 'circle', a: [0, -270, 110]}} o={{sw: 4, fill: '#ffffff', fillStyle: 'solid'}} at={at + 12} dur={10} seed={seed + 2} out={out} />
		<R s={{t: 'curve', pts: [[-30, -270], [-10, -300], [20, -280], [10, -250], [-14, -260], [0, -280]]}} o={{sw: 3}} at={at + 20} dur={10} seed={seed + 3} out={out} />
		<R s={{t: 'curve', pts: [[-50, -250], [-20, -220], [30, -230], [50, -260]]}} o={{sw: 3}} at={at + 24} dur={8} seed={seed + 4} out={out} />
	</G>
);

export const Candle: React.FC<PP> = ({x, y, at, s = 1, out, seed = 701}) => {
	const f = useCurrentFrame();
	const w = Math.sin(f / 4) * 3;
	return (
		<G x={x} y={y} s={s}>
			<R s={{t: 'rect', a: [-24, -150, 48, 150]}} o={{sw: 4, fill: '#fbf3dc', fillStyle: 'solid'}} at={at} dur={10} seed={seed} out={out} />
			{f > at + 10 && <g opacity={fadeOut(f, out)}>
				<ellipse cx={w * 0.5} cy={-182} rx={34} ry={46} fill={YELLOW} opacity={0.25} />
				<path d={`M0 -152 Q-16 -170 ${w} -210 Q16 -170 0 -152 Z`} fill="#e9a23b" stroke="#b5332a" strokeWidth={3} />
			</g>}
		</G>
	);
};

// warning road sign: a triangle with "!" and a label under it
export const Warn: React.FC<PP & {label?: string; size?: number}> = ({x, y, at, s = 1, out, seed = 711, label, size = 44}) => (
	<g>
		<G x={x} y={y} s={s}>
			<R s={{t: 'poly', pts: [[0, -110], [100, 60], [-100, 60]]}} o={{sw: 7, stroke: ACCENT, fill: YELLOW, fillStyle: 'solid', rough: 0.8}} at={at} dur={10} seed={seed} out={out} />
			<Txt x={0} y={40} at={at + 6} size={110} font={TITLE} weight={700} dur={4} out={out}>!</Txt>
		</G>
		{label && <Txt x={x} y={y + 60 * s + size + 10} at={at + 6} size={size} out={out}>{label}</Txt>}
	</g>
);

export const Magnifier: React.FC<PP> = ({x, y, at, s = 1, out, seed = 721, rot = -30}) => (
	<G x={x} y={y} s={s} rot={rot}>
		<R s={{t: 'line', a: [0, 70, 0, 200]}} o={{sw: 14, stroke: '#5a3b24'}} at={at + 8} dur={6} seed={seed + 1} out={out} />
		<R s={{t: 'circle', a: [0, 0, 140]}} o={{sw: 9, fill: '#dceaf7', fillStyle: 'solid', fillOpacity: 0.5}} at={at} dur={10} seed={seed} out={out} />
	</G>
);

// microphone on a stand (for speeches)
export const Mic: React.FC<PP> = ({x, y, at, s = 1, out, seed = 731}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'line', a: [0, 0, 0, -230]}} o={{sw: 5}} at={at} dur={8} seed={seed} out={out} />
		<R s={{t: 'line', a: [-50, 0, 50, 0]}} o={{sw: 6}} at={at} dur={6} seed={seed + 1} out={out} />
		<R s={{t: 'ellipse', a: [0, -255, 34, 56]}} o={{sw: 4, fill: '#3b3a38', fillStyle: 'solid'}} at={at + 6} dur={6} seed={seed + 2} out={out} />
	</G>
);

// a small grave cross, used in rows to stand for lives lost
export const Cross: React.FC<{x: number; y: number; at: number; s?: number; out?: number}> = ({x, y, at, s = 1, out}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const op = interpolate(f, [at, at + 6], [0, 1], clamp) * fadeOut(f, out);
	return (
		<g opacity={op * 0.8} transform={`translate(${x} ${y}) scale(${s})`}>
			<path d="M0 0 L0 -44 M-14 -30 L14 -30" stroke={GREY} strokeWidth={5} strokeLinecap="round" />
		</g>
	);
};

// rows of crosses, revealed left to right between at and at+dur
export const Field: React.FC<{x: number; y: number; cols: number; rows: number; at: number; dur?: number; gap?: number; out?: number; s?: number}> = ({x, y, cols, rows, at, dur = 40, gap = 46, out, s = 0.8}) => (
	<g>
		{Array.from({length: rows}).flatMap((_, r) => Array.from({length: cols}).map((_, c) => (
			<Cross key={r + '_' + c} x={x + c * gap + (r % 2) * gap * 0.5} y={y + r * gap * 0.8} at={at + Math.round(((c + r * 0.6) / cols) * dur)} s={s * (0.8 + r * 0.08)} out={out} />
		)))}
	</g>
);

// ruined city skyline: broken buildings and smoke
export const Ruins: React.FC<PP> = ({x, y, at, s = 1, out, seed = 741}) => {
	const f = useCurrentFrame();
	const B: [number, number, number][] = [[-420, 120, 260], [-280, 100, 180], [-150, 140, 300], [0, 110, 210], [140, 130, 280], [290, 100, 160], [410, 120, 240]];
	return (
		<G x={x} y={y} s={s}>
			{B.map(([bx, w, h], i) => (
				<R key={i} s={{t: 'poly', pts: [[bx - w / 2, 0], [bx - w / 2, -h], [bx - w / 6, -h + 40], [bx, -h - 10], [bx + w / 4, -h + 50], [bx + w / 2, -h + 20], [bx + w / 2, 0]]}}
					o={{sw: 4, fill: '#8d877d', fillStyle: 'hachure', gap: 10}} at={at + i * 3} dur={12} seed={seed + i} out={out} />
			))}
			{f > at + 20 && [-280, 140].map((sx, i) => (
				<g key={i} opacity={0.35 * fadeOut(f, out)}>
					{[0, 1, 2].map((k) => {
						const ph = ((f - at) / 50 + k / 3 + i * 0.2) % 1;
						return <circle key={k} cx={sx + Math.sin(ph * 4) * 20} cy={-200 - ph * 260} r={30 + ph * 50} fill={GREY} opacity={1 - ph} />;
					})}
				</g>
			))}
		</G>
	);
};

export const Snow: React.FC<{at: number; out?: number; n?: number}> = ({at, out, n = 60}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const op = interpolate(f, [at, at + 15], [0, 1], clamp) * fadeOut(f, out);
	return (
		<g opacity={op}>
			{Array.from({length: n}).map((_, i) => {
				const sx = (i * 397) % 1920;
				const sp = 1.4 + ((i * 13) % 7) * 0.25;
				const sy = ((i * 211 + (f - at) * sp) % 980) + 20;
				return <circle key={i} cx={sx + Math.sin((f + i * 10) / 20) * 14} cy={sy} r={3 + (i % 3)} fill="#ffffff" stroke={GREY} strokeWidth={1} />;
			})}
		</g>
	);
};

export {HAND};
