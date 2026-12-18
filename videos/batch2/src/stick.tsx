// The cast: hand-drawn stick figures with simple forward kinematics, poses, walk/run cycles and faces.
import React, {useContext} from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {R, INK, ACCENT, PAPER, TimeShift, build, boilSeed} from './draw';

// angles in degrees: 0 = pointing straight down, positive = toward where the figure faces
export type Pose = {
	lean: number; // torso, 0 upright
	head: number; // head tilt
	a1: [number, number]; // near arm: shoulder, elbow bend
	a2: [number, number]; // far arm
	l1: [number, number]; // near leg: hip, knee bend (negative bends back)
	l2: [number, number];
	drop: number; // hip lowered (sitting / crouching)
};

export const P: Record<string, Pose> = {
	stand: {lean: 0, head: 0, a1: [12, 8], a2: [-12, -8], l1: [6, 0], l2: [-6, 0], drop: 0},
	relaxed: {lean: 0, head: 4, a1: [8, 4], a2: [-8, -4], l1: [5, 0], l2: [-5, 0], drop: 0},
	slump: {lean: 14, head: 22, a1: [6, 2], a2: [-2, 2], l1: [6, 0], l2: [-6, 0], drop: 4},
	sad: {lean: 8, head: 18, a1: [4, 4], a2: [-4, -4], l1: [4, 0], l2: [-4, 0], drop: 0},
	phone: {lean: 6, head: 20, a1: [40, 110], a2: [20, 120], l1: [6, 0], l2: [-6, 0], drop: 0},
	wave: {lean: 0, head: -4, a1: [150, 20], a2: [-12, -8], l1: [6, 0], l2: [-6, 0], drop: 0},
	cheer: {lean: -4, head: -10, a1: [160, 10], a2: [-160, -10], l1: [10, 0], l2: [-10, 0], drop: 0},
	point: {lean: 0, head: 0, a1: [95, 0], a2: [-10, -6], l1: [6, 0], l2: [-6, 0], drop: 0},
	pointUp: {lean: -2, head: -8, a1: [140, 0], a2: [-10, -6], l1: [6, 0], l2: [-6, 0], drop: 0},
	think: {lean: 0, head: -6, a1: [30, 140], a2: [20, 100], l1: [6, 0], l2: [-6, 0], drop: 0},
	shrug: {lean: 0, head: 6, a1: [60, -100], a2: [-60, 100], l1: [6, 0], l2: [-6, 0], drop: 0},
	sit: {lean: -2, head: 4, a1: [30, 40], a2: [20, 50], l1: [88, -88], l2: [80, -84], drop: 48},
	sitSad: {lean: 18, head: 26, a1: [40, 60], a2: [30, 70], l1: [88, -92], l2: [80, -88], drop: 48},
	crouch: {lean: 30, head: 10, a1: [40, 20], a2: [20, 30], l1: [70, -120], l2: [40, -110], drop: 60},
	carry: {lean: 22, head: 10, a1: [20, 30], a2: [-10, 40], l1: [14, -4], l2: [-12, -6], drop: 2},
	write: {lean: 10, head: 18, a1: [60, 50], a2: [40, 70], l1: [6, 0], l2: [-6, 0], drop: 0},
	hold: {lean: 0, head: 6, a1: [50, 50], a2: [40, 60], l1: [6, 0], l2: [-6, 0], drop: 0},
	bow: {lean: 40, head: 10, a1: [-20, 0], a2: [20, 0], l1: [4, 0], l2: [-4, 0], drop: 0},
	hug: {lean: 0, head: 0, a1: [80, 50], a2: [70, 60], l1: [6, 0], l2: [-6, 0], drop: 0},
	present: {lean: 0, head: -4, a1: [70, -20], a2: [-10, -6], l1: [6, 0], l2: [-6, 0], drop: 0},
	headInHands: {lean: 24, head: 30, a1: [120, 140], a2: [110, 150], l1: [88, -92], l2: [80, -88], drop: 48},
};

export const mix = (a: Pose, b: Pose, t: number): Pose => {
	const l = (x: number, y: number) => x + (y - x) * t;
	const l2 = (x: [number, number], y: [number, number]): [number, number] => [l(x[0], y[0]), l(x[1], y[1])];
	return {lean: l(a.lean, b.lean), head: l(a.head, b.head), a1: l2(a.a1, b.a1), a2: l2(a.a2, b.a2), l1: l2(a.l1, b.l1), l2: l2(a.l2, b.l2), drop: l(a.drop, b.drop)};
};

// steps through [frame, pose] keys with smooth blends of `blend` frames
export const poseAt = (f: number, keys: [number, Pose][], blend = 8): Pose => {
	let cur = keys[0][1];
	for (let i = 1; i < keys.length; i++) {
		const [k, p] = keys[i];
		if (f < k) break;
		const t = Math.min(1, (f - k) / blend);
		cur = mix(cur, p, t * t * (3 - 2 * t));
	}
	return cur;
};

export const walk = (f: number, speed = 1, amp = 1): Pose => {
	const ph = (f / 30) * Math.PI * 2 * 0.9 * speed;
	const s = Math.sin(ph);
	return {
		lean: 3 * amp, head: 0,
		a1: [-28 * s * amp, 18], a2: [28 * s * amp, 18],
		l1: [26 * s * amp, -Math.max(0, -Math.cos(ph)) * 35 * amp], l2: [-26 * s * amp, -Math.max(0, Math.cos(ph)) * 35 * amp],
		drop: Math.abs(Math.cos(ph)) * 3,
	};
};

export const run = (f: number, speed = 1): Pose => {
	const ph = (f / 30) * Math.PI * 2 * 1.5 * speed;
	const s = Math.sin(ph);
	return {
		lean: 16, head: -4,
		a1: [-50 * s, 85], a2: [50 * s, 85],
		l1: [45 * s, -Math.max(0, -Math.cos(ph)) * 90 - 10], l2: [-45 * s, -Math.max(0, Math.cos(ph)) * 90 - 10],
		drop: 6 + Math.abs(Math.cos(ph)) * 6,
	};
};

export type Face = 'smile' | 'sad' | 'flat' | 'worry' | 'open' | 'big' | 'none' | 'calm' | 'angry';

const rad = (d: number) => (d * Math.PI) / 180;

// Line drawn with rough look but without the draw-on, used for the moving limbs
const Limb: React.FC<{pts: [number, number][]; seed: number; color: string; sw: number}> = ({pts, seed, color, sw}) => {
	const f = useCurrentFrame();
	const b = build({t: 'lin', pts: pts.map(([x, y]) => [Math.round(x), Math.round(y)])}, {sw, rough: 0.7, single: true}, boilSeed(f, seed));
	return <>{b.strokes.map((s, i) => <path key={i} d={s.d} stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}</>;
};

export type Look = {hair?: 'tuft' | 'bun' | 'long' | 'cap' | 'none' | 'spiky' | 'bald' | 'topknot' | 'helmet' | 'warhelm' | 'sidepart' | 'bicorne' | 'laurel' | 'furhat' | 'curly'; robe?: string; armor?: boolean; scarf?: boolean; color?: string; tie?: boolean; dress?: boolean; glasses?: boolean; beard?: boolean; mustache?: boolean};

export const HERO: Look = {hair: 'tuft', scarf: true};

// A stick figure standing with feet at (x, y). Height ~ 330 * s.
export const Stick: React.FC<{
	x: number; y: number; s?: number; pose: Pose; face?: Face; dir?: 1 | -1; look?: Look; at?: number; seed?: number; rot?: number; eyes?: number; opacity?: number; blink?: boolean; out?: number;
}> = ({x, y, s = 1, pose, face = 'calm', dir = 1, look = {}, at = 0, seed = 11, rot = 0, eyes = 0, opacity = 1, blink = true, out}) => {
	const f = useCurrentFrame() - useContext(TimeShift);
	if (f < at) return null;
	const appear = interpolate(f - at, [0, 12], [0, 1], {extrapolateRight: 'clamp'}) * (out === undefined ? 1 : interpolate(f, [out, out + 10], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
	if (appear <= 0) return null;
	const color = look.color ?? INK;
	const sw = 5.5;
	// skeleton in local coords: hip at (0, -110 + drop)
	const hip: [number, number] = [0, -112 + pose.drop];
	const T = 108;
	const neck: [number, number] = [hip[0] + Math.sin(rad(pose.lean)) * T, hip[1] - Math.cos(rad(pose.lean)) * T];
	const hr = 34;
	const ha = pose.lean + pose.head;
	const head: [number, number] = [neck[0] + Math.sin(rad(ha)) * (hr + 6), neck[1] - Math.cos(rad(ha)) * (hr + 6)];
	const sh: [number, number] = [hip[0] + Math.sin(rad(pose.lean)) * (T - 14), hip[1] - Math.cos(rad(pose.lean)) * (T - 14)];
	const limb = (o: [number, number], a: [number, number], L1: number, L2: number, legs = false): [number, number][] => {
		const base = legs ? 0 : pose.lean;
		const a0 = base + a[0];
		const p1: [number, number] = [o[0] + Math.sin(rad(a0)) * L1, o[1] + Math.cos(rad(a0)) * L1];
		const a1 = a0 + a[1];
		const p2: [number, number] = [p1[0] + Math.sin(rad(a1)) * L2, p1[1] + Math.cos(rad(a1)) * L2];
		return [o, p1, p2];
	};
	const arm1 = limb(sh, pose.a1, 50, 48);
	const arm2 = limb(sh, pose.a2, 50, 48);
	const leg1 = limb(hip, pose.l1, 58, 58, true);
	const leg2 = limb(hip, pose.l2, 58, 58, true);
	// eyes: blink now and then
	const bl = blink && (f + seed * 13) % 110 < 4;
	const ex = head[0] + 10 + eyes;
	const ey = head[1] - 4;
	const mouthY = head[1] + 14;
	const mx = head[0] + 12 + eyes * 0.6;
	const mouth: Record<Face, string> = {
		smile: `M${mx - 11} ${mouthY - 2} Q${mx} ${mouthY + 9} ${mx + 11} ${mouthY - 3}`,
		big: `M${mx - 13} ${mouthY - 4} Q${mx} ${mouthY + 14} ${mx + 13} ${mouthY - 4} Z`,
		sad: `M${mx - 10} ${mouthY + 5} Q${mx} ${mouthY - 4} ${mx + 10} ${mouthY + 5}`,
		flat: `M${mx - 9} ${mouthY + 2} L${mx + 9} ${mouthY + 1}`,
		worry: `M${mx - 11} ${mouthY + 3} Q${mx - 5} ${mouthY - 2} ${mx} ${mouthY + 3} Q${mx + 5} ${mouthY + 7} ${mx + 11} ${mouthY + 2}`,
		open: `M${mx - 6} ${mouthY} a6 7 0 1 0 12 0 a6 7 0 1 0 -12 0`,
		calm: `M${mx - 8} ${mouthY} Q${mx} ${mouthY + 5} ${mx + 8} ${mouthY}`,
		angry: `M${mx - 12} ${mouthY + 6} Q${mx} ${mouthY - 5} ${mx + 12} ${mouthY + 6} M${mx - 7} ${mouthY + 2} L${mx + 7} ${mouthY + 2}`,
		none: '',
	};
	const brows = face === 'sad' || face === 'worry' || !!look.armor;
	const hb = build({t: 'circle', a: [Math.round(head[0]), Math.round(head[1]), hr * 2]}, {sw, rough: 0.8, single: true}, boilSeed(f, seed + 4));
	const hair = look.hair ?? 'none';
	const hx = head[0], hy = head[1];
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${dir * s} ${s})`} opacity={appear * opacity}>
			{look.scarf && (
				<Limb pts={[[neck[0] - 6, neck[1] + 6], [neck[0] - 30 - Math.sin(f / 7) * 5, neck[1] + 22], [neck[0] - 46 - Math.sin(f / 7) * 9, neck[1] + 32 + Math.cos(f / 9) * 4]]} seed={seed + 9} color={ACCENT} sw={9} />
			)}
			{look.armor && (
				<path d={`M${neck[0] - 10} ${neck[1] + 4} Q${neck[0] - 70} ${hip[1] + 10} ${hip[0] - 90 - Math.sin(f / 8) * 8} ${hip[1] + 96} L${hip[0] - 10} ${hip[1] + 84} Q${hip[0] - 20} ${hip[1] - 20} ${neck[0] + 10} ${neck[1] + 6} Z`} fill={'#b5332a'} stroke={color} strokeWidth={4} strokeLinejoin="round" />
			)}
			<Limb pts={arm2} seed={seed + 1} color={color} sw={sw} />
			<Limb pts={leg2} seed={seed + 2} color={color} sw={sw} />
			<Limb pts={[hip, neck]} seed={seed} color={color} sw={sw} />
			{look.dress && (
				<path d={`M${neck[0] + (hip[0] - neck[0]) * 0.35} ${neck[1] + (hip[1] - neck[1]) * 0.35} L${hip[0] - 34} ${hip[1] + 24} L${hip[0] + 34} ${hip[1] + 24} Z`} fill={color} opacity={0.85} stroke={color} strokeWidth={4} strokeLinejoin="round" />
			)}
			{look.tie && <path d={`M${neck[0]} ${neck[1] + 4} l-6 18 l6 26 l6 -26 Z`} fill={'#cc4b42'} stroke={INK} strokeWidth={2} />}
			<Limb pts={leg1} seed={seed + 3} color={color} sw={sw} />
			{look.robe && (
				<path d={`M${neck[0] - 14} ${neck[1] + 8} L${neck[0] + 14} ${neck[1] + 8} L${hip[0] + 40} ${hip[1] + 70} L${hip[0] - 40} ${hip[1] + 70} Z`} fill={look.robe} stroke={color} strokeWidth={4} strokeLinejoin="round" />
			)}
			{look.armor && (() => {
				const top = neck[1] + 10, bot = hip[1] + 34, cx = (neck[0] + hip[0]) / 2;
				const rows = 6;
				return (
					<g>
						<path d={`M${neck[0] - 30} ${top} L${neck[0] + 30} ${top} L${hip[0] + 36} ${bot} L${hip[0] - 36} ${bot} Z`} fill={'#9c8a6a'} stroke={color} strokeWidth={4} strokeLinejoin="round" />
						{Array.from({length: rows}).map((_, i) => {
							const y = top + ((bot - top) * (i + 1)) / (rows + 1);
							const t = (y - top) / (bot - top);
							const hw = 30 + 6 * t;
							const x0 = neck[0] + (hip[0] - neck[0]) * t;
							return <path key={i} d={`M${x0 - hw} ${y} Q${x0} ${y + 6} ${x0 + hw} ${y}`} stroke={color} strokeWidth={2.5} fill="none" opacity={0.8} />;
						})}
						<rect x={hip[0] - 40} y={hip[1] - 6} width={80} height={14} rx={4} fill={'#b5332a'} stroke={color} strokeWidth={3} />
						<path d={`M${sh[0] - 44} ${sh[1] + 16} Q${sh[0] - 40} ${sh[1] - 16} ${sh[0] - 8} ${sh[1] - 8} L${sh[0] - 14} ${sh[1] + 22} Z`} fill={'#7d6a4f'} stroke={color} strokeWidth={3.5} />
						<path d={`M${sh[0] + 44} ${sh[1] + 16} Q${sh[0] + 40} ${sh[1] - 16} ${sh[0] + 8} ${sh[1] - 8} L${sh[0] + 14} ${sh[1] + 22} Z`} fill={'#7d6a4f'} stroke={color} strokeWidth={3.5} />
						<circle cx={cx} cy={top + (bot - top) * 0.3} r={9} fill={'#d4a531'} stroke={color} strokeWidth={2.5} />
					</g>
				);
			})()}
			{look.armor && <>
				<Limb pts={arm2} seed={seed + 1} color={color} sw={sw + 1.5} />
				<Limb pts={arm1} seed={seed + 5} color={color} sw={sw + 1.5} />
				<circle cx={arm2[2][0]} cy={arm2[2][1]} r={10} fill={'#e9dcc4'} stroke={color} strokeWidth={3.5} />
				<circle cx={arm1[2][0]} cy={arm1[2][1]} r={10} fill={'#e9dcc4'} stroke={color} strokeWidth={3.5} />
			</>}
			{look.scarf && <Limb pts={[[neck[0] - 16, neck[1] + 4], [neck[0] + 16, neck[1] + 6]]} seed={seed + 8} color={ACCENT} sw={11} />}
			<circle cx={head[0]} cy={head[1]} r={hr} fill={PAPER} />
			{hair === 'long' && <path d={`M${hx - 28} ${hy - 22} Q${hx - 50} ${hy + 30} ${hx - 34} ${hy + 50} L${hx - 10} ${hy + 40}`} fill={color} stroke={color} strokeWidth={4} />}
			{hb.strokes.map((p, i) => <path key={i} d={p.d} stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" />)}
			{hair === 'topknot' && <><circle cx={hx - 4} cy={hy - hr - 12} r={12} fill={color} /><path d={`M${hx - 16} ${hy - hr - 12} l24 0`} stroke={'#b5332a'} strokeWidth={5} strokeLinecap="round" /><path d={`M${hx - 32} ${hy - 6} Q${hx - 4} ${hy - hr - 10} ${hx + 28} ${hy - 20}`} stroke={color} strokeWidth={7} fill="none" strokeLinecap="round" /></>}
			{hair === 'warhelm' && <g transform="translate(0 -20)">
				<path d={`M${hx - 40} ${hy - 4} L${hx - 34} ${hy + 30} L${hx - 50} ${hy + 40} Z`} fill={'#7d6a4f'} stroke={color} strokeWidth={3} />
				<path d={`M${hx - 40} ${hy - 2} Q${hx - 40} ${hy - hr - 24} ${hx} ${hy - hr - 22} Q${hx + 40} ${hy - hr - 24} ${hx + 40} ${hy - 2} L${hx + 30} ${hy - 12} L${hx - 30} ${hy - 12} Z`} fill={'#9c8a6a'} stroke={color} strokeWidth={4} strokeLinejoin="round" />
				<path d={`M${hx - 44} ${hy - 4} L${hx + 46} ${hy - 6}`} stroke={color} strokeWidth={6} strokeLinecap="round" />
				<path d={`M${hx} ${hy - hr - 20} l0 -16`} stroke={'#d4a531'} strokeWidth={6} strokeLinecap="round" />
				<path d={`M${hx} ${hy - hr - 34} q-20 -26 -54 -6 q30 -4 44 18 q-30 -2 -48 18 q36 -10 58 -30 Z`} fill={'#b5332a'} stroke={color} strokeWidth={3} strokeLinejoin="round" />
			</g>}
			{hair === 'helmet' && <><path d={`M${hx - 38} ${hy - 4} Q${hx - 36} ${hy - hr - 20} ${hx} ${hy - hr - 18} Q${hx + 36} ${hy - hr - 20} ${hx + 38} ${hy - 4} Z`} fill={'#7d6a4f'} stroke={color} strokeWidth={4} strokeLinejoin="round" /><path d={`M${hx} ${hy - hr - 18} l0 -18`} stroke={'#b5332a'} strokeWidth={7} strokeLinecap="round" /></>}
			{hair === 'bicorne' && <path d={`M${hx - 62} ${hy - 14} Q${hx - 30} ${hy - hr - 46} ${hx} ${hy - hr - 30} Q${hx + 30} ${hy - hr - 46} ${hx + 62} ${hy - 14} Q${hx} ${hy - 30} ${hx - 62} ${hy - 14} Z`} fill={'#2f2c2a'} stroke={color} strokeWidth={4} strokeLinejoin="round" />}
			{hair === 'bicorne' && <circle cx={hx + 6} cy={hy - hr - 14} r={7} fill={'#c8442f'} />}
			{hair === 'laurel' && <g>{[-1, 1].map((sd) => [0, 1, 2, 3].map((i) => <ellipse key={`${sd}${i}`} cx={hx + sd * (30 - i * 7)} cy={hy - 14 - i * 9} rx={11} ry={5} transform={`rotate(${sd * (-50 + i * 12)} ${hx + sd * (30 - i * 7)} ${hy - 14 - i * 9})`} fill={'#6f9a4a'} stroke={color} strokeWidth={2} />))}<path d={`M${hx - 30} ${hy - 18} Q${hx} ${hy - hr - 10} ${hx + 30} ${hy - 18}`} stroke={color} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="6 5" /></g>}
			{hair === 'furhat' && <><path d={`M${hx - 40} ${hy - 6} Q${hx - 44} ${hy - hr - 30} ${hx} ${hy - hr - 34} Q${hx + 44} ${hy - hr - 30} ${hx + 40} ${hy - 6} Z`} fill={'#8a5a35'} stroke={color} strokeWidth={4} strokeLinejoin="round" /><path d={`M${hx - 44} ${hy - 4} Q${hx} ${hy - 22} ${hx + 44} ${hy - 6}`} stroke={'#e9dcc4'} strokeWidth={14} fill="none" strokeLinecap="round" /><path d={`M${hx} ${hy - hr - 32} l0 -16`} stroke={'#c8442f'} strokeWidth={6} strokeLinecap="round" /></>}
			{hair === 'curly' && <path d={`M${hx - 30} ${hy - 14} q-4 -14 8 -16 q2 -14 16 -10 q8 -12 20 -2 q14 -2 14 12 q8 4 4 16`} stroke={color} strokeWidth={6} fill="none" strokeLinecap="round" />}
			{hair === 'tuft' && <path d={`M${hx - 4} ${hy - hr + 2} q-2 -16 10 -22 M${hx + 2} ${hy - hr + 2} q4 -12 16 -12`} stroke={color} strokeWidth={5} fill="none" strokeLinecap="round" />}
			{hair === 'spiky' && <path d={`M${hx - 24} ${hy - 22} l-4 -18 l14 10 l4 -18 l10 14 l8 -16 l4 18 l14 -8 l-6 18`} stroke={color} strokeWidth={4} fill="none" strokeLinejoin="round" />}
			{hair === 'bun' && <><circle cx={hx - 18} cy={hy - hr - 8} r={13} fill={color} /><path d={`M${hx - 30} ${hy - 20} Q${hx} ${hy - hr - 12} ${hx + 26} ${hy - 22}`} stroke={color} strokeWidth={6} fill="none" /></>}
			{hair === 'long' && <path d={`M${hx - 32} ${hy - 10} Q${hx - 10} ${hy - hr - 18} ${hx + 30} ${hy - 18}`} stroke={color} strokeWidth={9} fill="none" strokeLinecap="round" />}
			{hair === 'cap' && <path d={`M${hx - 30} ${hy - 12} Q${hx} ${hy - hr - 22} ${hx + 30} ${hy - 12} Z M${hx + 20} ${hy - 14} l30 4`} fill={color} stroke={color} strokeWidth={5} strokeLinecap="round" />}
			{hair === 'sidepart' && <path d={`M${hx + 30} ${hy - 16} Q${hx + 6} ${hy - hr - 14} ${hx - 30} ${hy - 20} Q${hx - 36} ${hy - 6} ${hx - 30} ${hy + 4} Q${hx - 10} ${hy - 22} ${hx + 18} ${hy - 6} Z`} fill={color} stroke={color} strokeWidth={3} strokeLinejoin="round" />}
			{look.mustache && face !== 'none' && <rect x={mx - 6} y={mouthY - 11} width={13} height={8} rx={2} fill={color} />}
			{look.glasses && <path d={`M${ex - 12} ${ey} a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M${ex + 2} ${ey} l6 0 M${ex + 8} ${ey} a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0`} stroke={color} strokeWidth={2.5} fill="none" />}
			{look.beard && (hair === 'topknot' || hair === 'warhelm' || hair === 'laurel' || hair === 'furhat') && <path d={`M${hx - 2} ${hy + 26} Q${hx + 16} ${hy + 74} ${hx + 10} ${hy + 88} Q${hx + 30} ${hy + 60} ${hx + 30} ${hy + 24}`} fill={'#efe9dc'} stroke={color} strokeWidth={3.5} />}
			{look.beard && hair !== 'topknot' && hair !== 'warhelm' && hair !== 'laurel' && hair !== 'furhat' && <path d={`M${hx - 6} ${hy + 18} Q${hx + 14} ${hy + 44} ${hx + 30} ${hy + 12}`} stroke={color} strokeWidth={7} fill="none" strokeLinecap="round" />}
			{face !== 'none' && (
				<g>
					{bl ? (
						<path d={`M${ex - 9} ${ey} l6 0 M${ex + 9} ${ey} l6 0`} stroke={color} strokeWidth={3} strokeLinecap="round" />
					) : (
						<>
							<ellipse cx={ex - 6} cy={ey} rx={3.6} ry={4.6} fill={color} />
							<ellipse cx={ex + 12} cy={ey} rx={3.6} ry={4.6} fill={color} />
						</>
					)}
					{face === 'angry' && <path d={`M${ex - 16} ${ey - 17} l14 8 M${ex + 22} ${ey - 17} l-14 8`} stroke={color} strokeWidth={5.5} strokeLinecap="round" />}
					{brows && face !== 'angry' && <path d={`M${ex - 13} ${ey - 13} l10 4 M${ex + 19} ${ey - 13} l-10 4`} stroke={color} strokeWidth={3} strokeLinecap="round" />}
					<path d={mouth[face]} stroke={color} strokeWidth={3.5} fill={face === 'big' ? color : 'none'} strokeLinecap="round" />
				</g>
			)}
			<Limb pts={arm1} seed={seed + 5} color={color} sw={sw} />
		</g>
	);
};

// where a figure's near hand is (for attaching props), in scene coords
export const handPos = (x: number, y: number, s: number, pose: Pose, dir: 1 | -1 = 1, far = false): [number, number] => {
	const hip = [0, -112 + pose.drop];
	const sh = [hip[0] + Math.sin(rad(pose.lean)) * 94, hip[1] - Math.cos(rad(pose.lean)) * 94];
	const a = far ? pose.a2 : pose.a1;
	const a0 = pose.lean + a[0];
	const p1 = [sh[0] + Math.sin(rad(a0)) * 50, sh[1] + Math.cos(rad(a0)) * 50];
	const a1 = a0 + a[1];
	const p2 = [p1[0] + Math.sin(rad(a1)) * 48, p1[1] + Math.cos(rad(a1)) * 48];
	return [x + p2[0] * s * dir, y + p2[1] * s];
};

// Draw-on entrance for a whole figure: strokes in quickly as a sketch
export const DrawIn: React.FC<{at: number; children: React.ReactNode; dur?: number}> = ({at, children, dur = 14}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const p = Math.min(1, (f - at) / dur);
	return <g style={{clipPath: `inset(${(1 - p) * 100}% 0 0 0)`}}>{children}</g>;
};

export {R};
