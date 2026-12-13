import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BLUE, GREEN, INK, PAPER2, RCircle, RED, REllipse, RLine, RPath, RPoly, RRect, SKY, YEL, rr, pop, T, ORANGE, GREY} from './rough';

/** full-frame svg with a slow push-in */
export const Stage: React.FC<{t: number; len: number; zoom?: number; cx?: number; cy?: number; children: React.ReactNode}> = ({t, len, zoom = 0.05, cx = 960, cy = 480, children}) => {
	const z = 1 + (zoom * t) / Math.max(1, len);
	return (
		<AbsoluteFill>
			<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
			</svg>
		</AbsoluteFill>
	);
};

export const Ground: React.FC<{y?: number; x1?: number; x2?: number; id?: string}> = ({y = 820, x1 = 80, x2 = 1840, id = 'gr'}) => (
	<RPath path={`M${x1},${y} C${(x1 + x2) / 3},${y - 4} ${((x1 + x2) * 2) / 3},${y + 5} ${x2},${y}`} w={3.5} r={1.4} id={id} />
);

/** big phone frame; children are drawn inside its screen (clipped) */
export const BigPhone: React.FC<{x: number; y: number; w: number; h: number; id?: string; screen?: string; children?: React.ReactNode; d?: number}> = ({x, y, w, h, id = 'bp', screen = '#eaf5ff', children, d = 1}) => {
	const sx = x + 22;
	const sy = y + 60;
	const sw = w - 44;
	const sh = h - 120;
	return (
		<g>
			<RPath path={rr(x, y, w, h, 46)} f={INK} fs="solid" w={4} id={id} d={d} />
			<rect x={sx} y={sy} width={sw} height={sh} rx={10} fill={screen} opacity={d} />
			<clipPath id={`${id}-clip`}>
				<rect x={sx} y={sy} width={sw} height={sh} rx={10} />
			</clipPath>
			<g clipPath={`url(#${id}-clip)`} opacity={d}>
				{children}
			</g>
			<rect x={x + w / 2 - 40} y={y + 24} width={80} height={12} rx={6} fill="#555" opacity={d} />
			<circle cx={x + w / 2} cy={y + h - 30} r={14} fill="none" stroke="#666" strokeWidth={3} opacity={d} />
		</g>
	);
};

/** one card of a social feed */
export const FeedCard: React.FC<{x: number; y: number; w: number; h: number; kind: number; id?: string; label?: string}> = ({x, y, w, h, kind, id = 'fc', label}) => {
	const cols = [SKY, '#ffd9a8', '#c9e9c0', '#f6c1d0', '#d9cff5', '#fff0a8'];
	const col = cols[kind % cols.length];
	return (
		<g>
			<RRect x={x} y={y} wd={w} ht={h} f={PAPER2} fs="solid" w={2.5} id={id} r={0.8} />
			<circle cx={x + 26} cy={y + 24} r={13} fill={cols[(kind + 2) % 6]} stroke={INK} strokeWidth={2} />
			<rect x={x + 48} y={y + 16} width={w * 0.35} height={8} rx={4} fill="#bbb" />
			<rect x={x + 14} y={y + 46} width={w - 28} height={h - 90} rx={8} fill={col} />
			{kind % 3 === 0 ? <path d={`M${x + w / 2 - 22},${y + 46 + (h - 90) / 2 - 26} l46,26 l-46,26 Z`} fill={PAPER2} opacity={0.9} /> : null}
			{kind % 3 === 1 ? <circle cx={x + w * 0.7} cy={y + 46 + (h - 90) * 0.35} r={18} fill={YEL} /> : null}
			{kind % 3 === 2 ? <path d={`M${x + 20},${y + h - 50} L${x + w * 0.4},${y + 80} L${x + w * 0.65},${y + h - 70} L${x + w - 20},${y + h - 50} Z`} fill={GREEN} opacity={0.6} /> : null}
			{label ? <T x={x + w / 2} y={y + 46 + (h - 90) / 2} size={44}>{label}</T> : null}
			<path d={`M${x + 18},${y + h - 26} c4,-8 14,-8 14,0 c0,-8 10,-8 14,0 c0,8 -14,14 -14,16 c0,-2 -14,-8 -14,-16 Z`} fill={kind % 2 ? RED : 'none'} stroke={INK} strokeWidth={2} />
			<rect x={x + 56} y={y + h - 28} width={w * 0.3} height={8} rx={4} fill="#ccc" />
		</g>
	);
};

export const Bush: React.FC<{x: number; y: number; s?: number; berries?: boolean; id?: string; shake?: number}> = ({x, y, s = 1, berries, id = 'bush', shake = 0}) => (
	<g transform={`translate(${x + shake} ${y}) scale(${s})`}>
		{[
			[-70, -40, 120],
			[0, -80, 150],
			[70, -40, 120],
			[-30, -20, 110],
			[40, -15, 110],
		].map(([cx, cy, d], i) => (
			<RCircle key={i} cx={cx} cy={cy} dia={d} f={GREEN} fs="solid" w={3} id={`${id}${i}`} r={1.3} />
		))}
		{berries
			? [
					[-60, -60],
					[-20, -100],
					[30, -70],
					[70, -40],
					[0, -30],
					[-90, -20],
					[50, -110],
			  ].map(([bx, by], i) => <circle key={i} cx={bx} cy={by} r={10} fill={RED} stroke={INK} strokeWidth={2.5} />)
			: null}
	</g>
);

export const Spark: React.FC<{x: number; y: number; p: number; c?: string; r?: number; id?: string}> = ({x, y, p, c = YEL, r = 50, id = 'spk'}) =>
	p <= 0 ? null : (
		<g transform={`translate(${x} ${y}) scale(${p})`}>
			<RPath path={`M0,${-r} L${r * 0.25},${-r * 0.25} L${r},0 L${r * 0.25},${r * 0.25} L0,${r} L${-r * 0.25},${r * 0.25} L${-r},0 L${-r * 0.25},${-r * 0.25} Z`} f={c} fs="solid" w={3} id={id} />
		</g>
	);

export const Note: React.FC<{x: number; y: number; w: number; h: number; rot?: number; p?: number; c?: string; id?: string; children?: React.ReactNode}> = ({x, y, w, h, rot = -3, p = 1, c = YEL, id = 'note', children}) =>
	p <= 0 ? null : (
		<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${p})`}>
			<RRect x={-w / 2} y={-h / 2} wd={w} ht={h} f={c} fs="solid" w={3} id={id} />
			{children}
		</g>
	);

export const Clock: React.FC<{x: number; y: number; dia: number; hour: number; min: number; id?: string}> = ({x, y, dia, hour, min, id = 'clk'}) => {
	const ha = ((hour % 12) + min / 60) * 30;
	const ma = min * 6;
	const hand = (a: number, l: number) => [x + Math.sin((a * Math.PI) / 180) * l, y - Math.cos((a * Math.PI) / 180) * l] as const;
	const [hx, hy] = hand(ha, dia * 0.24);
	const [mx, my] = hand(ma, dia * 0.38);
	return (
		<g>
			<RCircle cx={x} cy={y} dia={dia} f={PAPER2} fs="solid" w={5} id={id} />
			{Array.from({length: 12}).map((_, i) => {
				const [a, b] = hand(i * 30, dia * 0.42);
				const [c, d] = hand(i * 30, dia * 0.36);
				return <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={INK} strokeWidth={i % 3 === 0 ? 5 : 2.5} strokeLinecap="round" />;
			})}
			<line x1={x} y1={y} x2={hx} y2={hy} stroke={INK} strokeWidth={8} strokeLinecap="round" />
			<line x1={x} y1={y} x2={mx} y2={my} stroke={RED} strokeWidth={5} strokeLinecap="round" />
			<circle cx={x} cy={y} r={7} fill={INK} />
		</g>
	);
};

/** red scribbled cross */
export const Cross: React.FC<{x: number; y: number; s?: number; p: number; id?: string}> = ({x, y, s = 1, p, id = 'x'}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<RLine x1={-80} y1={-80} x2={80} y2={80} c={RED} w={12} d={Math.min(1, p * 2)} id={id + 'a'} />
		<RLine x1={80} y1={-80} x2={-80} y2={80} c={RED} w={12} d={Math.max(0, p * 2 - 1)} id={id + 'b'} />
	</g>
);

export const Check: React.FC<{x: number; y: number; s?: number; p: number; id?: string}> = ({x, y, s = 1, p, id = 'ck'}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<RPoly pts={[[-40, 0], [-10, 32], [48, -40]]} open c={GREEN} w={12} d={p} id={id} />
	</g>
);

export const Bell: React.FC<{x: number; y: number; s?: number; id?: string; badge?: boolean; rot?: number}> = ({x, y, s = 1, id = 'bell', badge = true, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<RPath path="M-34,22 C-30,10 -30,-20 -18,-32 C-8,-42 8,-42 18,-32 C30,-20 30,10 34,22 Z" f={YEL} fs="solid" w={3.5} id={id} />
		<circle cx={0} cy={30} r={8} fill={INK} />
		{badge ? (
			<>
				<circle cx={26} cy={-30} r={16} fill={RED} stroke={INK} strokeWidth={2.5} />
				<T x={26} y={-28} size={22} c={PAPER2}>
					3
				</T>
			</>
		) : null}
	</g>
);

export const Coin: React.FC<{x: number; y: number; s?: number; id?: string}> = ({x, y, s = 1, id = 'coin'}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<RCircle cx={0} cy={0} dia={56} f={YEL} fs="solid" w={3} id={id} />
		<T x={0} y={3} size={34}>
			$
		</T>
	</g>
);

export const Book: React.FC<{x: number; y: number; s?: number; c?: string; id?: string; rot?: number; label?: string}> = ({x, y, s = 1, c = BLUE, id = 'book', rot = 0, label}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<RRect x={-60} y={-80} wd={120} ht={160} f={c} fs="solid" w={3.5} id={id} />
		<RLine x1={-44} y1={-80} x2={-44} y2={80} w={3} id={id + 's'} />
		<RRect x={-26} y={-50} wd={70} ht={34} f={PAPER2} fs="solid" w={2.5} id={id + 'l'} />
		{label ? (
			<T x={9} y={-32} size={20}>
				{label}
			</T>
		) : null}
	</g>
);

export const Tree: React.FC<{x: number; y: number; s?: number; id?: string}> = ({x, y, s = 1, id = 'tree'}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<RRect x={-16} y={-150} wd={32} ht={150} f="#9b6b43" fs="solid" w={3} id={id + 't'} />
		<RCircle cx={0} cy={-210} dia={190} f={GREEN} fs="hachure" hg={7} w={3.5} id={id} />
	</g>
);

export const Sun: React.FC<{x: number; y: number; t: number; id?: string; s?: number}> = ({x, y, t, id = 'sun', s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s}) rotate(${t * 10})`}>
		<RCircle cx={0} cy={0} dia={110} f={YEL} fs="solid" w={3.5} id={id} />
		{Array.from({length: 10}).map((_, i) => {
			const a = (i / 10) * Math.PI * 2;
			return <RLine key={i} x1={Math.cos(a) * 72} y1={Math.sin(a) * 72} x2={Math.cos(a) * 100} y2={Math.sin(a) * 100} c={ORANGE} w={5} id={id + i} />;
		})}
	</g>
);

export const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; c?: string; w?: number; d?: number; id?: string; bend?: number}> = ({x1, y1, x2, y2, c = INK, w = 5, d = 1, id = 'arr', bend = 0}) => {
	const mx = (x1 + x2) / 2 - (y2 - y1) * bend;
	const my = (y1 + y2) / 2 + (x2 - x1) * bend;
	const a = Math.atan2(y2 - my, x2 - mx);
	const h = 26;
	return (
		<g>
			<RPath path={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} c={c} w={w} d={d} id={id} />
			{d > 0.9 ? (
				<RPoly
					open
					pts={[
						[x2 - Math.cos(a - 0.5) * h, y2 - Math.sin(a - 0.5) * h],
						[x2, y2],
						[x2 - Math.cos(a + 0.5) * h, y2 - Math.sin(a + 0.5) * h],
					]}
					c={c}
					w={w}
					id={id + 'h'}
				/>
			) : null}
		</g>
	);
};

export const QMark: React.FC<{x: number; y: number; p: number; s?: number; c?: string; rot?: number}> = ({x, y, p, s = 1, c = RED, rot = 0}) =>
	p <= 0 ? null : (
		<T x={x} y={y} size={110 * s * p} c={c} rot={rot}>
			?
		</T>
	);

export const Label: React.FC<{x: number; y: number; p: number; size?: number; c?: string; rot?: number; children: React.ReactNode}> = ({x, y, p, size = 56, c = INK, rot = 0, children}) =>
	p <= 0 ? null : (
		<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${p})`}>
			<T x={0} y={0} size={size} c={c}>
				{children}
			</T>
		</g>
	);

/** small pop helper re-export */
export {pop};
export const GREYC = GREY;
export const Wobble = (t: number, speed = 3, amt = 4) => Math.sin(t * speed) * amt;
export {RLine, RCircle, RRect, RPath, RPoly, REllipse, SKY};
