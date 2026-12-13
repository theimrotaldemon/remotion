import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BLUE, INK, PAPER2, RCircle, REllipse, RPath, RPoly, SKY, ease, kf, rr} from './rough';

/**
 * "Pip": the channel's stick character. Round head, a single curl of hair, big expressive eyes.
 * Angles are in degrees: 0 points down, 90 right, -90 left, 180 up.
 */
export type Pose = {
	t: number; // torso lean
	h: number; // head tilt
	la: [number, number]; // left arm (screen left): upper, fore
	ra: [number, number];
	ll: [number, number];
	rl: [number, number];
};

export const P: Record<string, Pose> = {
	stand: {t: 0, h: 0, la: [-12, -5], ra: [12, 5], ll: [-9, -4], rl: [9, 4]},
	phone: {t: 0, h: 8, la: [-12, -5], ra: [18, 205], ll: [-9, -4], rl: [9, 4]},
	phone2: {t: 0, h: 10, la: [-18, 158], ra: [18, 202], ll: [-9, -4], rl: [9, 4]},
	shrug: {t: 0, h: -8, la: [-55, -140], ra: [55, 140], ll: [-9, -4], rl: [9, 4]},
	up: {t: 0, h: 0, la: [-150, -168], ra: [150, 168], ll: [-14, -8], rl: [14, 8]},
	think: {t: 0, h: -10, la: [-12, -5], ra: [25, 205], ll: [-9, -4], rl: [9, 4]},
	point: {t: 0, h: 6, la: [-12, -5], ra: [95, 92], ll: [-9, -4], rl: [9, 4]},
	pointL: {t: 0, h: -6, la: [-95, -92], ra: [12, 5], ll: [-9, -4], rl: [9, 4]},
	wave: {t: 0, h: 5, la: [-12, -5], ra: [125, 165], ll: [-9, -4], rl: [9, 4]},
	slump: {t: 8, h: 18, la: [-4, 2], ra: [6, 2], ll: [-7, -2], rl: [8, 3]},
	hips: {t: 0, h: 0, la: [-40, 40], ra: [40, -40], ll: [-12, -6], rl: [12, 6]},
	sit: {t: -4, h: 4, la: [-10, 30], ra: [18, 205], ll: [92, 2], rl: [88, -2]},
	throw: {t: -10, h: -8, la: [-40, -20], ra: [150, 200], ll: [-14, -8], rl: [16, 4]},
	pull: {t: -6, h: 0, la: [-14, -8], ra: [125, 128], ll: [-10, -6], rl: [12, 6]},
	pullDown: {t: 4, h: 4, la: [-14, -8], ra: [60, 30], ll: [-10, -6], rl: [12, 6]},
	stop: {t: 0, h: 0, la: [-12, -5], ra: [90, 175], ll: [-12, -4], rl: [12, 4]},
	box: {t: -6, h: -6, la: [-70, -40], ra: [70, 40], ll: [-14, -6], rl: [14, 6]},
	cheer: {t: 0, h: -6, la: [-140, -170], ra: [140, 170], ll: [-12, -6], rl: [12, 6]},
	read: {t: 0, h: 12, la: [-18, 155], ra: [18, 205], ll: [-9, -4], rl: [9, 4]},
};

export const mix = (a: Pose, b: Pose, k: number): Pose => {
	const m = (x: number, y: number) => x + (y - x) * k;
	const m2 = (x: [number, number], y: [number, number]): [number, number] => [m(x[0], y[0]), m(x[1], y[1])];
	return {t: m(a.t, b.t), h: m(a.h, b.h), la: m2(a.la, b.la), ra: m2(a.ra, b.ra), ll: m2(a.ll, b.ll), rl: m2(a.rl, b.rl)};
};

/** pose keyframes: [[time, pose], ...], each change takes `dur` seconds */
export const poseAt = (t: number, keys: [number, Pose | string][], dur = 0.45): Pose => {
	const get = (p: Pose | string) => (typeof p === 'string' ? P[p] : p);
	let cur = get(keys[0][1]);
	for (let i = 1; i < keys.length; i++) {
		const [at, p] = keys[i];
		if (t < at) break;
		const k = ease(Math.min(1, (t - at) / dur));
		cur = mix(cur, get(p), k);
	}
	return cur;
};

/** procedural walk cycle */
export const walk = (t: number, speed = 1, base: Pose = P.stand): Pose => {
	const ph = Math.sin(t * Math.PI * 2 * speed * 0.9);
	const ph2 = Math.cos(t * Math.PI * 2 * speed * 0.9);
	return {
		...base,
		t: base.t + 3,
		la: base.la === P.stand.la ? [-ph * 28, -ph * 28 - 20] : base.la,
		ra: base.ra === P.stand.ra ? [ph * 28, ph * 28 + 20] : base.ra,
		ll: [ph * 26, ph * 26 - Math.max(0, ph2) * 30],
		rl: [-ph * 26, -ph * 26 - Math.max(0, -ph2) * 30],
	};
};

export type Mood = 'happy' | 'neutral' | 'sad' | 'shock' | 'tired' | 'grin' | 'worried' | 'dazed' | 'smirk' | 'angry' | 'calm';

const v = (a: number, len: number): [number, number] => [Math.sin((a * Math.PI) / 180) * len, Math.cos((a * Math.PI) / 180) * len];

export const PhoneShape: React.FC<{lit?: boolean; id?: string; scroll?: number}> = ({lit = true, id = 'ph', scroll = 0}) => (
	<g>
		{lit ? <circle cx={0} cy={0} r={70} fill={SKY} opacity={0.25} /> : null}
		<RPath path={rr(-18, -32, 36, 64, 7)} f={INK} fs="solid" w={2.5} id={id} />
		<rect x={-13} y={-25} width={26} height={48} rx={3} fill={lit ? '#bfe3ff' : '#555'} />
		{lit
			? [0, 1, 2].map((i) => {
					const y = -22 + ((i * 17 + scroll) % 51);
					return <rect key={i} x={-10} y={y} width={20} height={11} rx={2} fill={BLUE} opacity={0.7} />;
			  })
			: null}
	</g>
);

export const Fig: React.FC<{
	x: number;
	y: number; // hip
	s?: number;
	pose: Pose;
	mood?: Mood;
	look?: [number, number];
	phone?: 'r' | 'l' | null;
	lit?: boolean;
	id?: string;
	color?: string;
	flip?: boolean;
	blink?: boolean;
	hair?: boolean;
	extra?: React.ReactNode; // drawn in the right hand
	sweat?: boolean;
}> = ({x, y, s = 1.35, pose, mood = 'neutral', look = [0, 0], phone = null, lit = true, id = 'pip', color = INK, flip = false, blink = true, hair = true, extra, sweat}) => {
	const frame = useCurrentFrame();
	const W = 6.5;
	const o = {c: color, w: W, r: 0.9, bow: 0.6};
	const neck = v(180 + pose.t, 105);
	const sh: [number, number] = [neck[0] * 0.88, neck[1] * 0.88];
	const head = v(180 + pose.t + pose.h * 0.4, 105 + 42);
	const limb = (base: [number, number], a: [number, number], l1: number, l2: number) => {
		const j = v(a[0], l1);
		const e: [number, number] = [base[0] + j[0], base[1] + j[1]];
		const k = v(a[1], l2);
		const hnd: [number, number] = [e[0] + k[0], e[1] + k[1]];
		return [base, e, hnd] as [number, number][];
	};
	const la = limb(sh, pose.la, 52, 50);
	const ra = limb(sh, pose.ra, 52, 50);
	const ll = limb([0, 0], pose.ll, 62, 64);
	const rl = limb([0, 0], pose.rl, 62, 64);
	// blink every few seconds
	const bt = (frame + (id.length * 17) % 50) % 110;
	const closed = blink && bt < 4;
	const hr = 34;
	const tilt = pose.t + pose.h;
	const eyeY = mood === 'tired' || mood === 'dazed' ? 2 : -2;
	const eyeH = closed ? 1.5 : mood === 'shock' ? 13 : mood === 'tired' ? 4 : 10;
	const eyeW = mood === 'shock' ? 10 : 7.5;
	const mouth: Record<Mood, React.ReactNode> = {
		happy: <path d="M-12,12 Q0,24 12,12" />,
		grin: <path d="M-15,10 Q0,30 15,10 Z" fill={color} />,
		neutral: <path d="M-9,16 L9,16" />,
		calm: <path d="M-9,15 Q0,20 9,15" />,
		sad: <path d="M-11,20 Q0,10 11,20" />,
		shock: <ellipse cx={0} cy={17} rx={7} ry={10} fill={color} />,
		tired: <path d="M-10,18 Q-3,14 3,18 T12,17" />,
		worried: <path d="M-11,19 Q-5,14 0,18 T11,16" />,
		dazed: <path d="M-8,17 Q0,21 8,17" />,
		smirk: <path d="M-10,17 Q4,20 12,10" />,
		angry: <path d="M-11,20 Q0,13 11,20" />,
	};
	const brows: Partial<Record<Mood, React.ReactNode>> = {
		worried: <path d="M-22,-20 L-8,-24 M22,-20 L8,-24" />,
		sad: <path d="M-22,-19 L-8,-23 M22,-19 L8,-23" />,
		angry: <path d="M-22,-24 L-8,-18 M22,-24 L8,-18" />,
		shock: <path d="M-22,-27 Q-15,-31 -8,-28 M22,-27 Q15,-31 8,-28" />,
		tired: <path d="M-21,-6 L-7,-6 M21,-6 L7,-6" />,
	};
	const hand = ra[2];
	const lhand = la[2];
	return (
		<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
			<RPoly pts={ll} open {...o} id={id + 'll'} />
			<RPoly pts={rl} open {...o} id={id + 'rl'} />
			<RPoly pts={[[0, 0], sh, [neck[0], neck[1]]]} open {...o} id={id + 'b'} />
			<RPoly pts={la} open {...o} id={id + 'la'} />
			{/* head */}
			<g transform={`translate(${head[0]} ${head[1]}) rotate(${-tilt})`}>
				<RCircle cx={0} cy={0} dia={hr * 2} f={PAPER2} fs="solid" c={color} w={W} r={0.7} id={id + 'h'} />
				{hair ? <RPath path="M-4,-33 C-10,-52 12,-56 8,-44 C5,-37 -2,-41 2,-47" c={color} w={4.5} r={0.6} id={id + 'hr'} /> : null}
				<g transform={`translate(${look[0] * 7} ${look[1] * 6})`} stroke={color} strokeWidth={4.5} strokeLinecap="round" fill="none">
					<ellipse cx={-12} cy={eyeY} rx={closed ? 7 : eyeW / 2} ry={eyeH / 2} fill={color} stroke="none" />
					<ellipse cx={12} cy={eyeY} rx={closed ? 7 : eyeW / 2} ry={eyeH / 2} fill={color} stroke="none" />
					{mood === 'dazed' && !closed ? (
						<>
							<circle cx={-12} cy={eyeY} r={6} fill="none" strokeWidth={2.5} />
							<circle cx={12} cy={eyeY} r={6} fill="none" strokeWidth={2.5} />
						</>
					) : null}
					{brows[mood]}
					{mouth[mood]}
				</g>
				{sweat ? <path d="M30,-22 Q36,-10 30,-6 Q24,-10 30,-22 Z" fill={SKY} stroke={color} strokeWidth={2} /> : null}
			</g>
			<RPoly pts={ra} open {...o} id={id + 'ra'} />
			{phone === 'r' ? (
				<g transform={`translate(${hand[0]} ${hand[1] - 18}) scale(${flip ? -1 : 1} 1)`}>
					<PhoneShape lit={lit} id={id + 'p'} scroll={frame * 0.8} />
				</g>
			) : null}
			{phone === 'l' ? (
				<g transform={`translate(${lhand[0]} ${lhand[1] - 18}) scale(${flip ? -1 : 1} 1)`}>
					<PhoneShape lit={lit} id={id + 'p'} scroll={frame * 0.8} />
				</g>
			) : null}
			{extra ? <g transform={`translate(${hand[0]} ${hand[1]})`}>{extra}</g> : null}
		</g>
	);
};

/** hip height above the feet for a standing pose, at scale s */
export const FS = 1.35;
export const LEG = 124 * FS;

/** thought / speech bubble */
export const Bubble: React.FC<{x: number; y: number; w: number; h: number; tail?: [number, number]; think?: boolean; id?: string; children?: React.ReactNode; d?: number}> = ({
	x,
	y,
	w,
	h,
	tail,
	think,
	id = 'bub',
	children,
	d = 1,
}) => (
	<g>
		{tail && think ? (
			<>
				<RCircle cx={x + (tail[0] - x) * 0.55} cy={y + h / 2 + (tail[1] - y - h / 2) * 0.55} dia={22} f={PAPER2} fs="solid" w={3} id={id + 't1'} d={d} />
				<RCircle cx={x + (tail[0] - x) * 0.8} cy={y + h / 2 + (tail[1] - y - h / 2) * 0.8} dia={13} f={PAPER2} fs="solid" w={3} id={id + 't2'} d={d} />
			</>
		) : null}
		{tail && !think ? <RPoly pts={[[x - 22, y + h / 2 - 8], tail, [x + 22, y + h / 2 - 8]]} f={PAPER2} fs="solid" w={3} id={id + 'tl'} d={d} /> : null}
		{think ? (
			<REllipse cx={x} cy={y} wd={w} ht={h} f={PAPER2} fs="solid" w={3} id={id} d={d} />
		) : (
			<RPath path={rr(x - w / 2, y - h / 2, w, h, 26)} f={PAPER2} fs="solid" w={3} id={id} d={d} />
		)}
		{d > 0.6 ? <g opacity={(d - 0.6) / 0.4}>{children}</g> : null}
	</g>
);

export const breathe = (t: number) => Math.sin(t * 2.2) * 2;
export {kf};
