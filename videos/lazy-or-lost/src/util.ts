import {Easing, interpolate, random} from 'remotion';

export type Line = {
	t: string;
	big?: string;
	pause: number;
	file: string;
	dur: number;
	start: number;
};

export type Chapter = {
	id: string;
	scene: string;
	label: string | null;
	lines: Line[];
	start: number;
	cardEnd: number;
	end: number;
};

export type SceneProps = {
	/** seconds since this scene became visible */
	t: number;
	/** how long the scene stays visible, in seconds */
	len: number;
	chapter: Chapter;
	/** start of line i, in scene-local seconds */
	lineAt: (i: number) => number;
};

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = Easing.bezier(0.45, 0, 0.2, 1);

export const ramp = (t: number, a: number, b: number, from = 0, to = 1) =>
	interpolate(t, [a, b], [from, to], {...clamp, easing: ease});

export const fadeWindow = (t: number, a: number, b: number, fade = 0.5) =>
	Math.min(ramp(t, a, a + fade), ramp(t, b - fade, b, 1, 0));

/** smooth 1D value noise */
export const noise1 = (seed: string, x: number) => {
	const i = Math.floor(x);
	const f = x - i;
	const a = random(`${seed}-${i}`);
	const b = random(`${seed}-${i + 1}`);
	const u = f * f * (3 - 2 * f);
	return a + (b - a) * u;
};

export const ridge = (seed: string, x: number, octaves = 5) => {
	let v = 0;
	let amp = 0.5;
	let freq = 1;
	for (let o = 0; o < octaves; o++) {
		v += noise1(`${seed}-${o}`, x * freq) * amp;
		amp *= 0.5;
		freq *= 2.1;
	}
	return v;
};

export const ridgePath = (
	seed: string,
	width: number,
	baseY: number,
	height: number,
	scale: number,
	bottom: number,
) => {
	const pts: string[] = [];
	for (let x = -40; x <= width + 40; x += 8) {
		const y = baseY - ridge(seed, x / scale) * height;
		pts.push(`${x},${y.toFixed(1)}`);
	}
	return `M-40,${bottom} L${pts.join(' L')} L${width + 40},${bottom} Z`;
};
