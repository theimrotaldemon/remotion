// Hand-drawn props. Each draws itself on from frame `at`, centered/anchored at (x, y).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {R, INK, ACCENT, BLUE, GREEN, RED, GREY, YELLOW, PAPER, Txt, HAND} from './draw';

type PP = {x: number; y: number; at: number; s?: number; out?: number; seed?: number; rot?: number};
const G: React.FC<{x: number; y: number; s?: number; rot?: number; children: React.ReactNode}> = ({x, y, s = 1, rot = 0, children}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{children}</g>
);

export const Phone: React.FC<PP & {children?: React.ReactNode; w?: number; h?: number}> = ({x, y, at, s = 1, out, seed = 21, rot = 0, children, w = 120, h = 210}) => (
	<G x={x} y={y} s={s} rot={rot}>
		<R s={{t: 'rect', a: [-w / 2, -h / 2, w, h]}} o={{sw: 5, fill: '#3a3733', fillStyle: 'solid'}} at={at} dur={14} seed={seed} out={out} />
		<R s={{t: 'rect', a: [-w / 2 + 9, -h / 2 + 16, w - 18, h - 34]}} o={{sw: 2, stroke: '#cfe3f7', fill: '#dceaf7', fillStyle: 'solid', rough: 0.6}} at={at + 8} dur={8} seed={seed + 1} out={out} />
		{children}
	</G>
);

export const House: React.FC<PP & {color?: string}> = ({x, y, at, s = 1, out, seed = 31, color = RED}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'rect', a: [-70, -110, 140, 110]}} o={{sw: 4, fill: '#f1e2c4', fillStyle: 'hachure', gap: 12}} at={at} dur={14} seed={seed} out={out} />
		<R s={{t: 'poly', pts: [[-88, -108], [0, -180], [88, -108]]}} o={{sw: 4, fill: color, fillStyle: 'hachure', gap: 8}} at={at + 8} dur={12} seed={seed + 1} out={out} />
		<R s={{t: 'rect', a: [-18, -58, 36, 58]}} o={{sw: 4, fill: '#8a5a35', fillStyle: 'solid'}} at={at + 16} dur={8} seed={seed + 2} out={out} />
		<R s={{t: 'rect', a: [30, -88, 28, 26]}} o={{sw: 3, fill: '#bfe0f5', fillStyle: 'solid'}} at={at + 20} dur={6} seed={seed + 3} out={out} />
	</G>
);

export const Ring: React.FC<PP> = ({x, y, at, s = 1, out, seed = 41}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'circle', a: [0, 10, 70]}} o={{sw: 7, stroke: '#d4a531'}} at={at} dur={12} seed={seed} out={out} />
		<R s={{t: 'poly', pts: [[-18, -26], [0, -48], [18, -26], [0, -18]]}} o={{sw: 3, stroke: BLUE, fill: '#cfe6ff', fillStyle: 'solid'}} at={at + 10} dur={8} seed={seed + 1} out={out} />
	</G>
);

export const Briefcase: React.FC<PP & {color?: string}> = ({x, y, at, s = 1, out, seed = 51, color = '#8a5a35'}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'rect', a: [-60, -40, 120, 80]}} o={{sw: 4, fill: color, fillStyle: 'hachure', gap: 9}} at={at} dur={12} seed={seed} out={out} />
		<R s={{t: 'rect', a: [-20, -58, 40, 18]}} o={{sw: 4}} at={at + 8} dur={8} seed={seed + 1} out={out} />
		<R s={{t: 'line', a: [-60, -8, 60, -8]}} o={{sw: 3}} at={at + 12} dur={6} seed={seed + 2} out={out} />
	</G>
);

export const Coin: React.FC<PP> = ({x, y, at, s = 1, out, seed = 61}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'circle', a: [0, 0, 80]}} o={{sw: 4, stroke: '#b88a1e', fill: YELLOW, fillStyle: 'solid'}} at={at} dur={10} seed={seed} out={out} />
		<Txt x={0} y={16} at={at + 8} size={48} color="#8a6512" dur={6} out={out}>$</Txt>
	</G>
);

export const Heart: React.FC<PP & {color?: string; fill?: boolean}> = ({x, y, at, s = 1, out, seed = 71, color = RED, fill = true}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'path', d: 'M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30 Z'}} o={{sw: 4, stroke: color, fill: fill ? color : undefined, fillStyle: 'solid', rough: 0.8}} at={at} dur={10} seed={seed} out={out} />
	</G>
);

export const Bubble: React.FC<PP & {w: number; h: number; tail?: [number, number]; thought?: boolean; color?: string}> = ({x, y, at, w, h, tail = [-0.3, 1], out, seed = 81, thought = false, color = INK}) => {
	const tx = x + tail[0] * w * 0.5;
	const ty = y + tail[1] * h * 0.5;
	return (
		<g>
			<R s={{t: 'ellipse', a: [x, y, w, h]}} o={{sw: 4, stroke: color, fill: '#fffaf0', fillStyle: 'solid', rough: 1.2}} at={at} dur={14} seed={seed} out={out} />
			{thought ? (
				<>
					<R s={{t: 'circle', a: [tx, ty + 30, 26]}} o={{sw: 3, stroke: color}} at={at + 10} dur={5} seed={seed + 1} out={out} />
					<R s={{t: 'circle', a: [tx - 20, ty + 64, 16]}} o={{sw: 3, stroke: color}} at={at + 13} dur={4} seed={seed + 2} out={out} />
				</>
			) : (
				<R s={{t: 'lin', pts: [[tx - 22, ty - 12], [tx - 30, ty + 40], [tx + 16, ty - 6]]}} o={{sw: 4, stroke: color}} at={at + 10} dur={6} seed={seed + 1} out={out} />
			)}
		</g>
	);
};

export const Clock: React.FC<PP & {spin?: number; color?: string}> = ({x, y, at, s = 1, out, seed = 91, spin = 1, color = INK}) => {
	const f = useCurrentFrame();
	const a = ((f - at) * 6 * spin * Math.PI) / 180;
	return (
		<G x={x} y={y} s={s}>
			<R s={{t: 'circle', a: [0, 0, 150]}} o={{sw: 5, stroke: color, fill: '#fffaf0', fillStyle: 'solid'}} at={at} dur={14} seed={seed} out={out} />
			{f >= at + 10 && (
				<g opacity={out !== undefined && f > out ? 0 : 1}>
					<line x1={0} y1={0} x2={Math.sin(a) * 55} y2={-Math.cos(a) * 55} stroke={color} strokeWidth={5} strokeLinecap="round" />
					<line x1={0} y1={0} x2={Math.sin(a / 12) * 35} y2={-Math.cos(a / 12) * 35} stroke={color} strokeWidth={7} strokeLinecap="round" />
					{[0, 1, 2, 3].map((i) => (
						<line key={i} x1={Math.sin((i * Math.PI) / 2) * 60} y1={-Math.cos((i * Math.PI) / 2) * 60} x2={Math.sin((i * Math.PI) / 2) * 68} y2={-Math.cos((i * Math.PI) / 2) * 68} stroke={color} strokeWidth={4} />
					))}
				</g>
			)}
		</G>
	);
};

export const Bed: React.FC<PP> = ({x, y, at, s = 1, out, seed = 101}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'rect', a: [-330, -40, 660, 60]}} o={{sw: 5, fill: '#b98b5e', fillStyle: 'hachure', gap: 12}} at={at} dur={16} seed={seed} out={out} />
		<R s={{t: 'rect', a: [-350, -150, 28, 210]}} o={{sw: 5, fill: '#8a5a35', fillStyle: 'solid'}} at={at + 6} dur={10} seed={seed + 1} out={out} />
		<R s={{t: 'rect', a: [322, -90, 28, 150]}} o={{sw: 5, fill: '#8a5a35', fillStyle: 'solid'}} at={at + 8} dur={10} seed={seed + 2} out={out} />
		<R s={{t: 'ellipse', a: [-255, -62, 110, 44]}} o={{sw: 4, fill: '#fffaf0', fillStyle: 'solid'}} at={at + 12} dur={8} seed={seed + 3} out={out} />
	</G>
);

export const Blanket: React.FC<PP> = ({x, y, at, s = 1, out, seed = 111}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'path', d: 'M-150 -40 Q20 -92 300 -60 L318 4 L-150 6 Z'}} o={{sw: 5, fill: BLUE, fillStyle: 'hachure', gap: 10, stroke: '#2f548c'}} at={at} dur={14} seed={seed} out={out} />
	</G>
);

export const Moon: React.FC<PP> = ({x, y, at, s = 1, out, seed = 121}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'path', d: 'M20 -60 A62 62 0 1 0 60 40 A50 50 0 1 1 20 -60 Z'}} o={{sw: 4, stroke: '#c39a2d', fill: '#f6d68a', fillStyle: 'solid'}} at={at} dur={14} seed={seed} out={out} />
	</G>
);

export const Star: React.FC<PP & {color?: string}> = ({x, y, at, s = 1, out, seed = 131, color = '#d4a531'}) => {
	const pts: [number, number][] = [];
	for (let i = 0; i < 10; i++) {
		const r = i % 2 ? 14 : 34;
		const a = (i * Math.PI) / 5 - Math.PI / 2;
		pts.push([Math.cos(a) * r, Math.sin(a) * r]);
	}
	return (
		<G x={x} y={y} s={s}>
			<R s={{t: 'poly', pts}} o={{sw: 3, stroke: color, fill: color, fillStyle: 'solid', rough: 0.6}} at={at} dur={10} seed={seed} out={out} />
		</G>
	);
};

export const Train: React.FC<PP> = ({x, y, at, s = 1, out, seed = 141}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'rect', a: [-160, -120, 240, 110]}} o={{sw: 5, fill: BLUE, fillStyle: 'hachure', gap: 10}} at={at} dur={12} seed={seed} out={out} />
		<R s={{t: 'rect', a: [80, -90, 90, 80]}} o={{sw: 5, fill: BLUE, fillStyle: 'hachure', gap: 10}} at={at + 6} dur={10} seed={seed + 1} out={out} />
		<R s={{t: 'rect', a: [110, -150, 34, 60]}} o={{sw: 5, fill: INK, fillStyle: 'solid'}} at={at + 10} dur={8} seed={seed + 2} out={out} />
		{[-120, -30, 60, 140].map((cx, i) => <R key={i} s={{t: 'circle', a: [cx, 0, 46]}} o={{sw: 5, fill: '#fffaf0', fillStyle: 'solid'}} at={at + 12 + i * 2} dur={6} seed={seed + 3 + i} out={out} />)}
		{[-130, -60, 10].map((wx, i) => <R key={'w' + i} s={{t: 'rect', a: [wx, -100, 46, 40]}} o={{sw: 3, fill: '#dceaf7', fillStyle: 'solid'}} at={at + 14 + i * 2} dur={6} seed={seed + 9 + i} out={out} />)}
	</G>
);

export const Ruler: React.FC<PP & {broken?: number}> = ({x, y, at, s = 1, out, seed = 151, broken = 0}) => {
	// broken: 0..1, snaps in the middle and the halves tilt down
	const a = broken * 22;
	const half = (side: -1 | 1) => (
		<g transform={`translate(${side * broken * 30} ${broken * 40}) rotate(${side * a})`}>
			<R s={{t: 'rect', a: [side < 0 ? -300 : 0, -40, 300, 80]}} o={{sw: 4, fill: '#f2d27a', fillStyle: 'solid'}} at={at} dur={14} seed={seed + (side > 0 ? 1 : 0)} out={out} />
			{Array.from({length: 10}).map((_, i) => {
				const tx = side < 0 ? -300 + 15 + i * 30 : 15 + i * 30;
				return <line key={i} x1={tx} y1={-40} x2={tx} y2={i % 2 ? -22 : -10} stroke={INK} strokeWidth={3} opacity={useCurrentFrame() > at + 10 ? 1 : 0} />;
			})}
		</g>
	);
	return <G x={x} y={y} s={s}>{half(-1)}{half(1)}</G>;
};

export const Camera: React.FC<PP> = ({x, y, at, s = 1, out, seed = 161}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'rect', a: [-70, -45, 140, 90]}} o={{sw: 4, fill: '#555', fillStyle: 'hachure', gap: 7}} at={at} dur={10} seed={seed} out={out} />
		<R s={{t: 'circle', a: [0, 0, 60]}} o={{sw: 4, fill: '#dceaf7', fillStyle: 'solid'}} at={at + 6} dur={8} seed={seed + 1} out={out} />
		<R s={{t: 'rect', a: [-50, -62, 34, 17]}} o={{sw: 3}} at={at + 10} dur={6} seed={seed + 2} out={out} />
	</G>
);

export const Flag: React.FC<PP & {color?: string}> = ({x, y, at, s = 1, out, seed = 171, color = RED}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'line', a: [0, 0, 0, -220]}} o={{sw: 5}} at={at} dur={8} seed={seed} out={out} />
		<R s={{t: 'poly', pts: [[0, -220], [90, -190], [0, -160]]}} o={{sw: 4, fill: color, fillStyle: 'solid'}} at={at + 6} dur={8} seed={seed + 1} out={out} />
	</G>
);

export const Trophy: React.FC<PP> = ({x, y, at, s = 1, out, seed = 181}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'path', d: 'M-50 -120 L50 -120 Q50 -50 0 -40 Q-50 -50 -50 -120 Z'}} o={{sw: 4, stroke: '#b88a1e', fill: YELLOW, fillStyle: 'solid'}} at={at} dur={12} seed={seed} out={out} />
		<R s={{t: 'lin', pts: [[0, -40], [0, -10]]}} o={{sw: 5, stroke: '#b88a1e'}} at={at + 8} dur={4} seed={seed + 1} out={out} />
		<R s={{t: 'rect', a: [-34, -10, 68, 18]}} o={{sw: 4, stroke: '#b88a1e', fill: YELLOW, fillStyle: 'solid'}} at={at + 10} dur={5} seed={seed + 2} out={out} />
		<R s={{t: 'arc', a: [-50, -95, 50, 50, Math.PI / 2, (3 * Math.PI) / 2]}} o={{sw: 4, stroke: '#b88a1e'}} at={at + 12} dur={5} seed={seed + 3} out={out} />
		<R s={{t: 'arc', a: [50, -95, 50, 50, -Math.PI / 2, Math.PI / 2]}} o={{sw: 4, stroke: '#b88a1e'}} at={at + 12} dur={5} seed={seed + 4} out={out} />
	</G>
);

export const Bag: React.FC<PP & {label?: string; w?: number; h?: number}> = ({x, y, at, s = 1, out, seed = 191, label, w = 120, h = 140}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'path', d: `M${-w / 2} ${-h * 0.75} Q${-w / 2 - 10} 0 ${-w / 2 + 10} ${h * 0.25} L${w / 2 - 10} ${h * 0.25} Q${w / 2 + 10} 0 ${w / 2} ${-h * 0.75} Z`}} o={{sw: 4, fill: '#9b7b5a', fillStyle: 'hachure', gap: 8}} at={at} dur={12} seed={seed} out={out} />
		<R s={{t: 'arc', a: [0, -h * 0.75, w * 0.7, 60, Math.PI, Math.PI * 2]}} o={{sw: 4}} at={at + 8} dur={6} seed={seed + 1} out={out} />
		{label && <Txt x={0} y={-h * 0.15} at={at + 10} size={30} color={PAPER} out={out}>{label}</Txt>}
	</G>
);

export const Plant: React.FC<PP & {grow: number}> = ({x, y, at, s = 1, out, seed = 201, grow}) => {
	// grow 0..1: stem height then leaves, then a flower
	const h = 260 * Math.min(1, grow / 0.7);
	if (grow <= 0) return null;
	return (
		<G x={x} y={y} s={s}>
			<path d={`M0 0 C10 ${-h * 0.3} -12 ${-h * 0.6} 0 ${-h}`} stroke={GREEN} strokeWidth={7} fill="none" strokeLinecap="round" />
			{grow > 0.35 && <R s={{t: 'path', d: `M0 ${-h * 0.4} Q50 ${-h * 0.55} 70 ${-h * 0.4} Q40 ${-h * 0.3} 0 ${-h * 0.4} Z`}} o={{sw: 3, stroke: GREEN, fill: '#8cc78f', fillStyle: 'solid'}} at={at} dur={1} seed={seed} out={out} boil />}
			{grow > 0.5 && <R s={{t: 'path', d: `M0 ${-h * 0.6} Q-50 ${-h * 0.75} -70 ${-h * 0.6} Q-40 ${-h * 0.5} 0 ${-h * 0.6} Z`}} o={{sw: 3, stroke: GREEN, fill: '#8cc78f', fillStyle: 'solid'}} at={at} dur={1} seed={seed + 1} out={out} />}
			{grow > 0.85 && (
				<g transform={`translate(0 ${-h}) scale(${Math.min(1, (grow - 0.85) / 0.15)})`}>
					{[0, 1, 2, 3, 4].map((i) => (
						<ellipse key={i} cx={Math.cos((i * 2 * Math.PI) / 5) * 22} cy={Math.sin((i * 2 * Math.PI) / 5) * 22} rx={20} ry={14} transform={`rotate(${i * 72} ${Math.cos((i * 2 * Math.PI) / 5) * 22} ${Math.sin((i * 2 * Math.PI) / 5) * 22})`} fill={ACCENT} stroke={INK} strokeWidth={3} />
					))}
					<circle r={14} fill={YELLOW} stroke={INK} strokeWidth={3} />
				</g>
			)}
		</G>
	);
};

export const Notebook: React.FC<PP & {w?: number; h?: number}> = ({x, y, at, s = 1, out, seed = 211, w = 560, h = 640}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'rect', a: [-w / 2, -h / 2, w, h]}} o={{sw: 5, fill: '#fffaf0', fillStyle: 'solid'}} at={at} dur={14} seed={seed} out={out} />
		{Array.from({length: 7}).map((_, i) => (
			<R key={i} s={{t: 'line', a: [-w / 2 + 30, -h / 2 + 120 + i * 72, w / 2 - 30, -h / 2 + 120 + i * 72]}} o={{sw: 2, stroke: '#a9c4e4', rough: 0.5, single: true}} at={at + 8 + i} dur={6} seed={seed + i + 1} out={out} />
		))}
		<R s={{t: 'line', a: [-w / 2 + 70, -h / 2 + 10, -w / 2 + 70, h / 2 - 10]}} o={{sw: 2, stroke: '#e49a9a', rough: 0.5, single: true}} at={at + 10} dur={8} seed={seed + 20} out={out} />
	</G>
);

export const Check: React.FC<PP & {color?: string}> = ({x, y, at, s = 1, out, seed = 221, color = GREEN}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'lin', pts: [[-20, 0], [-4, 18], [26, -24]]}} o={{sw: 7, stroke: color, single: true}} at={at} dur={8} seed={seed} out={out} />
	</G>
);

export const Mountain: React.FC<PP & {w?: number; h?: number; color?: string}> = ({x, y, at, s = 1, out, seed = 231, w = 600, h = 360, color = '#a7b5c9'}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'poly', pts: [[-w / 2, 0], [-w * 0.05, -h], [w * 0.08, -h * 0.85], [w / 2, 0]]}} o={{sw: 4, fill: color, fillStyle: 'hachure', gap: 14, angle: 60}} at={at} dur={18} seed={seed} out={out} />
		<R s={{t: 'poly', pts: [[-w * 0.13, -h * 0.72], [-w * 0.05, -h], [w * 0.08, -h * 0.85], [w * 0.12, -h * 0.66], [0, -h * 0.74]]}} o={{sw: 3, fill: '#fffaf0', fillStyle: 'solid'}} at={at + 14} dur={8} seed={seed + 1} out={out} />
	</G>
);

export const Sun: React.FC<PP & {r?: number}> = ({x, y, at, s = 1, out, seed = 241, r = 90}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'circle', a: [0, 0, r * 2]}} o={{sw: 4, stroke: '#e9a23b', fill: '#f6d68a', fillStyle: 'solid'}} at={at} dur={14} seed={seed} out={out} />
		{Array.from({length: 10}).map((_, i) => {
			const a = (i * Math.PI) / 5;
			return <R key={i} s={{t: 'line', a: [Math.cos(a) * (r + 18), Math.sin(a) * (r + 18), Math.cos(a) * (r + 48), Math.sin(a) * (r + 48)]}} o={{sw: 4, stroke: '#e9a23b', single: true}} at={at + 10 + i} dur={4} seed={seed + i + 1} out={out} />;
		})}
	</G>
);

export const Tree: React.FC<PP> = ({x, y, at, s = 1, out, seed = 251}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'rect', a: [-14, -120, 28, 120]}} o={{sw: 4, fill: '#8a5a35', fillStyle: 'hachure', gap: 7}} at={at} dur={10} seed={seed} out={out} />
		<R s={{t: 'circle', a: [0, -170, 160]}} o={{sw: 4, stroke: '#3d7a46', fill: '#8cc78f', fillStyle: 'hachure', gap: 9}} at={at + 6} dur={14} seed={seed + 1} out={out} />
	</G>
);

// a social post card (photo + heart count)
export const Post: React.FC<PP & {children?: React.ReactNode; likes?: string; w?: number}> = ({x, y, at, s = 1, out, seed = 261, children, likes = '2.4k', w = 300}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'rect', a: [-w / 2, -w * 0.65, w, w * 1.3]}} o={{sw: 4, fill: '#fffaf0', fillStyle: 'solid'}} at={at} dur={12} seed={seed} out={out} />
		<R s={{t: 'rect', a: [-w / 2 + 16, -w * 0.65 + 16, w - 32, w * 0.85]}} o={{sw: 3, fill: '#dceaf7', fillStyle: 'solid', rough: 0.7}} at={at + 6} dur={8} seed={seed + 1} out={out} />
		{children}
		<Heart x={-w / 2 + 44} y={w * 0.42} s={0.38} at={at + 12} out={out} seed={seed + 2} />
		<Txt x={-w / 2 + 74} y={w * 0.42 + 14} at={at + 14} size={36} anchor="start" out={out} color={GREY}>{likes}</Txt>
	</G>
);

export const Gradcap: React.FC<PP> = ({x, y, at, s = 1, out, seed = 271}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'poly', pts: [[-70, 0], [0, -30], [70, 0], [0, 30]]}} o={{sw: 4, fill: INK, fillStyle: 'solid'}} at={at} dur={10} seed={seed} out={out} />
		<R s={{t: 'rect', a: [-36, 10, 72, 34]}} o={{sw: 4, fill: INK, fillStyle: 'solid'}} at={at + 6} dur={6} seed={seed + 1} out={out} />
		<R s={{t: 'lin', pts: [[0, 0], [50, 14], [54, 56]]}} o={{sw: 3, stroke: YELLOW, single: true}} at={at + 10} dur={6} seed={seed + 2} out={out} />
	</G>
);

export const Treadmill: React.FC<PP & {w?: number}> = ({x, y, at, s = 1, out, seed = 281, w = 520}) => {
	const f = useCurrentFrame();
	return (
		<G x={x} y={y} s={s}>
			<R s={{t: 'rect', a: [-w / 2, 0, w, 34]}} o={{sw: 5, fill: '#5b5b5b', fillStyle: 'hachure', gap: 10}} at={at} dur={14} seed={seed} out={out} />
			<R s={{t: 'lin', pts: [[w / 2 - 30, 0], [w / 2 + 20, -200], [w / 2 - 50, -210]]}} o={{sw: 6}} at={at + 8} dur={10} seed={seed + 1} out={out} />
			{f > at + 10 && Array.from({length: 8}).map((_, i) => {
				const px = ((i * w) / 8 - ((f * 9) % (w / 8)) + w) % w - w / 2;
				return <line key={i} x1={px} y1={8} x2={px + 12} y2={8} stroke={PAPER} strokeWidth={4} opacity={0.7} />;
			})}
			<R s={{t: 'circle', a: [-w / 2 + 10, 34, 30]}} o={{sw: 4}} at={at + 12} dur={6} seed={seed + 2} out={out} />
			<R s={{t: 'circle', a: [w / 2 - 10, 34, 30]}} o={{sw: 4}} at={at + 12} dur={6} seed={seed + 3} out={out} />
		</G>
	);
};

export const Label: React.FC<{x: number; y: number; at: number; children: string; size?: number; color?: string; out?: number; rot?: number}> = (p) => (
	<Txt x={p.x} y={p.y} at={p.at} size={p.size ?? 44} color={p.color ?? INK} out={p.out} rot={p.rot} font={HAND}>{p.children}</Txt>
);

export const Ground: React.FC<{y: number; at: number; x1?: number; x2?: number; out?: number; seed?: number}> = ({y, at, x1 = 60, x2 = 1860, out, seed = 300}) => (
	<R s={{t: 'line', a: [x1, y, x2, y + 2]}} o={{sw: 4, rough: 0.9}} at={at} dur={22} seed={seed} out={out} />
);

export {G};
