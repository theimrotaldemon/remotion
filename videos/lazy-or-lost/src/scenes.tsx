import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, OffthreadVideo, random, staticFile} from 'remotion';
import {clamp, noise1, ramp, ridgePath, SceneProps} from './util';

// All scenes are drawn with plain SVG shapes and CSS gradients (no blur filters) so the render stays fast.
const W = 1920;
const H = 1080;

const Dust: React.FC<{t: number; count: number; color: string; seed: string}> = ({t, count, color, seed}) => (
	<svg width={W} height={H} style={{position: 'absolute'}}>
		{new Array(count).fill(0).map((_, i) => {
			const x0 = random(`${seed}x${i}`) * W;
			const y0 = random(`${seed}y${i}`) * H;
			const sp = 4 + random(`${seed}s${i}`) * 10;
			const size = 1 + random(`${seed}r${i}`) * 2.2;
			const x = (x0 + t * sp + Math.sin(t * 0.3 + i) * 20) % W;
			const y = (y0 - t * sp * 0.6 + Math.cos(t * 0.25 + i) * 15 + H * 10) % H;
			const tw = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * (0.5 + random(`${seed}t${i}`)) + i));
			return <circle key={i} cx={x} cy={y} r={size} fill={color} opacity={tw * 0.55} />;
		})}
	</svg>
);

const Glow: React.FC<{x: number; y: number; rx: number; ry: number; color: string}> = ({x, y, rx, ry, color}) => (
	<AbsoluteFill style={{background: `radial-gradient(ellipse ${rx}px ${ry}px at ${x}px ${y}px, ${color} 0%, transparent 100%)`}} />
);


/* ---------------- Opening: one streetlamp in fog, a figure standing still ---------------- */
export const LamppostScene: React.FC<SceneProps> = ({t, len}) => {
	const zoom = interpolate(t, [0, len], [1.0, 1.14], clamp);
	const flick = 0.92 + (noise1('lamp', t * 4) - 0.5) * 0.12 + (t > 9.3 && t < 9.5 ? -0.4 : 0);
	const ground = 820;
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #040506 0%, #0b0d10 60%, #111316 78%, #050506 100%)', transform: `scale(${zoom})`, transformOrigin: '42% 62%'}}>
			{/* cone of light */}
			<svg width={W} height={H} style={{position: 'absolute'}}>
				<defs>
					<linearGradient id="cone" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stopColor="#ffd59a" stopOpacity={0.32 * flick} />
						<stop offset="100%" stopColor="#ffd59a" stopOpacity={0.02} />
					</linearGradient>
				</defs>
				<polygon points={`780,262 820,262 1060,${ground} 540,${ground}`} fill="url(#cone)" />
				<ellipse cx={800} cy={ground + 8} rx={300} ry={36} fill={`rgba(255,200,130,${0.16 * flick})`} />
				{/* lamppost */}
				<rect x={712} y={240} width={9} height={ground - 240} fill="#08090b" />
				<path d="M716,245 Q716,226 740,226 L800,226" stroke="#08090b" strokeWidth={7} fill="none" />
				<polygon points="782,232 818,232 826,262 774,262" fill="#0c0d10" />
				<rect x={786} y={258} width={28} height={6} fill={`rgba(255,236,200,${flick})`} />
				{/* a figure, back turned, at the edge of the light */}
				<g transform="translate(905,0)" fill="#060708">
					<ellipse cx={0} cy={ground - 178} rx={15} ry={18} />
					<path d={`M-24,${ground - 156} Q0,${ground - 168} 24,${ground - 156} L28,${ground - 70} L16,${ground - 70} L14,${ground} L3,${ground} L0,${ground - 64} L-3,${ground} L-14,${ground} L-16,${ground - 70} L-28,${ground - 70} Z`} />
				</g>
				{/* long empty ground */}
				<rect x={0} y={ground} width={W} height={H - ground} fill="#060607" />
			</svg>
			<Glow x={800} y={262} rx={190} ry={120} color={`rgba(255,215,160,${0.35 * flick})`} />
			{[0, 1, 2, 3, 4, 5].map((i) => (
				<AbsoluteFill
					key={i}
					style={{
						background: `radial-gradient(ellipse 1000px 90px at ${((t * (10 + i * 4) + i * 420) % (W + 1000)) - 500}px ${520 + i * 60}px, rgba(170,175,185,0.10) 0%, transparent 100%)`,
					}}
				/>
			))}
			<Dust t={t} count={40} color="rgba(255,225,180,0.9)" seed="lamp" />
		</AbsoluteFill>
	);
};

/* ---------------- I: a match struck in the dark ---------------- */
export const MatchScene: React.FC<SceneProps> = ({t, len}) => {
	const strike = 3.6;
	const a = t - strike;
	const flare = a < 0 ? 0 : a < 0.25 ? a / 0.25 : Math.max(0.75, 1.6 - a * 1.2);
	const flame = a < 0 ? 0 : Math.min(1, flare) * (0.9 + (noise1('mf', t * 9) - 0.5) * 0.25);
	const zoom = interpolate(t, [0, len], [1.08, 1.22], clamp);
	const sway = (noise1('ms', t * 2) - 0.5) * 10;
	const tipX = 960;
	const tipY = 520;
	// a sweep of the match before the strike
	const pre = a < 0 ? interpolate(t, [0, strike], [-260, 0], {...clamp}) : 0;
	return (
		<AbsoluteFill style={{background: '#020202', transform: `scale(${zoom})`, transformOrigin: '50% 50%'}}>
			<Glow x={tipX} y={tipY - 40} rx={900 * flame + 1} ry={650 * flame + 1} color={`rgba(255,150,60,${0.28 * flame})`} />
			<Glow x={tipX} y={tipY - 30} rx={260 * flame + 1} ry={260 * flame + 1} color={`rgba(255,210,140,${0.5 * flame})`} />
			<svg width={W} height={H} style={{position: 'absolute'}}>
				{/* fingers hint */}
				<g transform={`translate(${pre},0)`}>
					<path d={`M${tipX + 30},${tipY + 330} C${tipX + 60},${tipY + 260} ${tipX + 110},${tipY + 250} ${tipX + 150},${tipY + 290} L${tipX + 210},${tipY + 420} L${tipX + 40},${tipY + 440} Z`} fill={`rgba(70,38,20,${0.25 + flame * 0.5})`} />
					<line x1={tipX} y1={tipY} x2={tipX + 70} y2={tipY + 330} stroke={`rgba(${150 + flame * 60},${110 + flame * 40},70,1)`} strokeWidth={10} strokeLinecap="round" />
					<ellipse cx={tipX} cy={tipY} rx={11} ry={14} fill={a < 0 ? '#3a1812' : '#1a0c08'} />
					{flame > 0 ? (
						<>
							<path d={`M${tipX - 26},${tipY + 4} C${tipX - 36},${tipY - 50} ${tipX + sway - 8},${tipY - 120 * flame} ${tipX + sway},${tipY - 150 * flame} C${tipX + sway + 10},${tipY - 110 * flame} ${tipX + 38},${tipY - 50} ${tipX + 26},${tipY + 4} Z`} fill="#ff9a3c" opacity={0.85} />
							<path d={`M${tipX - 14},${tipY + 2} C${tipX - 18},${tipY - 30} ${tipX + sway * 0.6 - 4},${tipY - 70 * flame} ${tipX + sway * 0.6},${tipY - 88 * flame} C${tipX + sway * 0.6 + 6},${tipY - 64 * flame} ${tipX + 20},${tipY - 30} ${tipX + 14},${tipY + 2} Z`} fill="#ffe2a8" />
							<ellipse cx={tipX} cy={tipY + 2} rx={10} ry={7} fill="#6aa0ff" opacity={0.5} />
						</>
					) : null}
				</g>
				{/* sparks at the strike */}
				{a > 0 && a < 1
					? new Array(16).fill(0).map((_, i) => {
							const ang = -Math.PI / 2 + (random(`sp${i}`) - 0.5) * 2.4;
							const v = 200 + random(`sv${i}`) * 400;
							return <circle key={i} cx={tipX + Math.cos(ang) * v * a} cy={tipY + Math.sin(ang) * v * a + 300 * a * a} r={2} fill="#ffd08a" opacity={1 - a} />;
						})
					: null}
				{/* smoke curl */}
				{flame > 0
					? new Array(8).fill(0).map((_, i) => {
							const k = (t * 0.25 + i / 8) % 1;
							return <circle key={i} cx={tipX + Math.sin(k * 7 + i) * 30 * k} cy={tipY - 160 - k * 380} r={8 + k * 40} fill="rgba(200,190,180,1)" opacity={0.05 * (1 - k)} />;
						})
					: null}
			</svg>
			<Dust t={t} count={30} color="rgba(255,200,140,0.9)" seed="match" />
		</AbsoluteFill>
	);
};

/* ---------------- Manim clip laid over a dark atmosphere ---------------- */
const ManimLayer: React.FC<{src: string; t: number; len: number; zoom: [number, number]; tint: string; glow: string; origin?: string}> = ({src, t, len, zoom, tint, glow, origin}) => {
	const z = interpolate(t, [0, len], zoom, clamp);
	return (
		<AbsoluteFill style={{background: tint}}>
			<AbsoluteFill style={{background: glow}} />
			<AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: origin ?? '50% 50%', mixBlendMode: 'screen'}}>
				<OffthreadVideo src={staticFile(src)} muted style={{width: W, height: H}} />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/* ---------------- II: a light wandering a maze with no exit (Manim) ---------------- */
export const MazeScene: React.FC<SceneProps> = ({t, len}) => (
	<AbsoluteFill>
		<ManimLayer src="manim/Maze.mp4" t={t} len={len} zoom={[1.18, 1.32]} tint="#030304" glow="radial-gradient(ellipse at 50% 50%, rgba(80,70,60,0.18) 0%, transparent 70%)" />
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.7) 85%)'}} />
		<Dust t={t} count={25} color="rgba(255,220,170,0.9)" seed="maze" />
	</AbsoluteFill>
);

/* ---------------- III: a small boat adrift on still, fogged water ---------------- */
export const DriftScene: React.FC<SceneProps> = ({t, len}) => {
	const horizon = 600;
	const bx = interpolate(t, [0, len], [700, 1180], clamp);
	const by = horizon + 34 + Math.sin(t * 0.9) * 4;
	const rot = Math.sin(t * 0.7) * 2.2;
	const zoom = interpolate(t, [0, len], [1.0, 1.1], clamp);
	return (
		<AbsoluteFill style={{background: `linear-gradient(180deg, #07090c 0%, #141a20 ${(horizon / H) * 100 - 8}%, #222a30 ${(horizon / H) * 100}%, #0d1115 ${(horizon / H) * 100 + 4}%, #040506 100%)`, transform: `scale(${zoom})`}}>
			<Glow x={1000} y={horizon - 10} rx={900} ry={190} color="rgba(220,195,160,0.26)" />
			<svg width={W} height={H} style={{position: 'absolute'}}>
				{/* water streaks */}
				{new Array(26).fill(0).map((_, i) => {
					const y = horizon + 10 + i * i * 0.75;
					const x = ((random(`wx${i}`) * W + t * (6 + i)) % (W + 400)) - 200;
					return <line key={i} x1={x} x2={x + 120 + i * 14} y1={y} y2={y} stroke="rgba(200,200,210,1)" strokeOpacity={0.05 + 0.03 * Math.sin(t + i)} strokeWidth={1 + i * 0.08} />;
				})}
				{/* the boat */}
				<g transform={`translate(${bx},${by}) rotate(${rot}) scale(1.25)`}>
					<path d="M-150,0 Q0,46 150,0 L128,-24 L-128,-24 Z" fill="#07080a" />
					<line x1={-60} y1={-24} x2={30} y2={-40} stroke="#07080a" strokeWidth={5} />
					<line x1={40} y1={-22} x2={140} y2={36} stroke="#07080a" strokeWidth={4} />
					<line x1={-40} y1={-22} x2={-160} y2={30} stroke="#07080a" strokeWidth={4} />
					{/* reflection */}
					<path d="M-150,6 Q0,60 150,6 L128,34 L-128,34 Z" fill="rgba(0,0,0,0.35)" transform="scale(1,-1) translate(0,-14)" />
				</g>
				{/* paper map floating away */}
				<g transform={`translate(${bx - 320 - t * 4},${horizon + 230 + Math.sin(t * 1.1) * 4}) rotate(${-12 + Math.sin(t * 0.5) * 3})`}>
					<polygon points="-60,-14 60,-20 64,16 -56,22" fill="rgba(190,170,130,0.35)" />
					<path d="M-40,0 Q-10,-12 20,4 T50,0" stroke="rgba(120,60,40,0.5)" strokeWidth={2} fill="none" strokeDasharray="5 5" />
				</g>
			</svg>
			{[0, 1, 2, 3, 4].map((i) => (
				<AbsoluteFill key={i} style={{background: `radial-gradient(ellipse 1200px 70px at ${((t * (9 + i * 3) + i * 520) % (W + 1200)) - 600}px ${horizon - 40 + i * 70}px, rgba(180,185,195,0.11) 0%, transparent 100%)`}} />
			))}
			<Dust t={t} count={25} color="rgba(220,220,230,0.8)" seed="drift" />
		</AbsoluteFill>
	);
};

/* ---------------- IV: stepping stones lighting up one at a time across dark water ---------------- */
export const StonesScene: React.FC<SceneProps> = ({t, len}) => {
	const zoom = interpolate(t, [0, len], [1.0, 1.12], clamp);
	const n = 11;
	const lit = interpolate(t, [4, len - 3], [0.6, n], clamp);
	const stones = new Array(n).fill(0).map((_, i) => {
		const k = i / (n - 1);
		const y = 800 - Math.pow(k, 0.7) * 330;
		const x = 960 + Math.sin(i * 1.3) * 220 * (1 - k * 0.7);
		const s = 1.2 - k * 0.85;
		return {x, y, s};
	});
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #040506 0%, #0a0c10 40%, #07090c 100%)', transform: `scale(${zoom})`, transformOrigin: '50% 70%'}}>
			<Glow x={960} y={500} rx={900} ry={120} color="rgba(150,160,180,0.08)" />
			<svg width={W} height={H} style={{position: 'absolute'}}>
				{new Array(30).fill(0).map((_, i) => {
					const y = 520 + i * 18;
					const x = ((random(`sx${i}`) * W + t * 10) % (W + 300)) - 150;
					return <line key={i} x1={x} x2={x + 80 + i * 8} y1={y} y2={y} stroke="rgba(180,190,210,1)" strokeOpacity={0.04} strokeWidth={1.5} />;
				})}
				{stones.map((st, i) => {
					const on = Math.max(0, Math.min(1, lit - i));
					const hidden = i > lit + 1 ? 0.12 : i > lit ? 0.25 : 1;
					return (
						<g key={i} opacity={hidden}>
							<ellipse cx={st.x} cy={st.y + 6 * st.s} rx={110 * st.s} ry={26 * st.s} fill={`rgba(255,190,110,${0.35 * on})`} />
							<ellipse cx={st.x} cy={st.y} rx={90 * st.s} ry={22 * st.s} fill={`rgb(${38 + on * 110},${38 + on * 80},${44 + on * 40})`} />
							<ellipse cx={st.x - 14 * st.s} cy={st.y - 5 * st.s} rx={50 * st.s} ry={8 * st.s} fill={`rgba(255,220,170,${0.25 * on})`} />
						</g>
					);
				})}
			</svg>
			{(() => {
				const i = Math.min(n - 1, Math.floor(lit));
				return <Glow x={stones[i].x} y={stones[i].y} rx={260 * stones[i].s + 40} ry={120 * stones[i].s + 20} color="rgba(255,200,130,0.18)" />;
			})()}
			<Dust t={t} count={30} color="rgba(255,220,170,0.9)" seed="stones" />
		</AbsoluteFill>
	);
};

/* ---------------- V: fireflies in a dark meadow, one drifting ahead ---------------- */
export const FirefliesScene: React.FC<SceneProps> = ({t, len}) => {
	const zoom = interpolate(t, [0, len], [1.0, 1.1], clamp);
	const grass = useMemo(
		() =>
			new Array(220).fill(0).map((_, i) => ({
				x: random(`gx${i}`) * (W + 100) - 50,
				h: 60 + random(`gh${i}`) * 200,
				lean: (random(`gl${i}`) - 0.5) * 60,
				w: 2 + random(`gw${i}`) * 4,
				d: random(`gd${i}`),
			})),
		[],
	);
	const leaderX = interpolate(t, [0, len], [520, 1500], clamp) + Math.sin(t * 0.7) * 40;
	const leaderY = 600 + Math.sin(t * 0.5) * 60;
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #03050a 0%, #081018 55%, #0b130f 75%, #030403 100%)', transform: `scale(${zoom})`}}>
			<svg width={W} height={H} style={{position: 'absolute'}}>
				{/* distant tree line */}
				<path d={ridgePath('treeline', W, 760, 70, 60, H)} fill="#040607" />
				{grass.map((g, i) => (
					<path key={i} d={`M${g.x},${H} Q${g.x + g.lean * 0.4 + Math.sin(t * 0.8 + i) * 6},${H - g.h * 0.6} ${g.x + g.lean + Math.sin(t * 0.8 + i) * 10},${H - g.h}`} stroke={g.d > 0.5 ? '#060807' : '#0a0f0b'} strokeWidth={g.w} fill="none" />
				))}
			</svg>
			{new Array(40).fill(0).map((_, i) => {
				const x = random(`fx${i}`) * W + noise1(`fxn${i}`, t * 0.3) * 160 - 80;
				const y = 380 + random(`fy${i}`) * 560 + noise1(`fyn${i}`, t * 0.3) * 120 - 60;
				const blink = Math.max(0, Math.sin(t * (0.6 + random(`fb${i}`)) + i * 2)) ** 2;
				const r = 3 + random(`fr${i}`) * 4;
				return (
					<div key={i} style={{position: 'absolute', left: x - r * 6, top: y - r * 6, width: r * 12, height: r * 12, borderRadius: '50%', background: `radial-gradient(circle, rgba(230,240,150,${0.9 * blink}) 0%, rgba(200,220,100,${0.25 * blink}) 20%, transparent 60%)`}} />
				);
			})}
			<Glow x={leaderX} y={leaderY} rx={220} ry={220} color="rgba(255,220,140,0.22)" />
			<div style={{position: 'absolute', left: leaderX - 60, top: leaderY - 60, width: 120, height: 120, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,240,190,1) 0%, rgba(255,210,120,0.4) 14%, transparent 55%)'}} />
		</AbsoluteFill>
	);
};

/* ---------------- VI: a bench under a lamp, leaves falling ---------------- */
export const BenchScene: React.FC<SceneProps> = ({t, len}) => {
	const zoom = interpolate(t, [0, len], [1.06, 1.16], clamp);
	const ground = 820;
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #050405 0%, #0d0b0c 60%, #120f0d 76%, #050404 100%)', transform: `scale(${zoom})`, transformOrigin: '55% 65%'}}>
			<Glow x={1180} y={330} rx={700} ry={520} color="rgba(255,180,100,0.15)" />
			<svg width={W} height={H} style={{position: 'absolute'}}>
				<ellipse cx={1120} cy={ground + 10} rx={460} ry={60} fill="rgba(255,190,120,0.13)" />
				{/* tree */}
				<path d={`M560,${ground} C580,600 540,420 600,260 L620,260 C600,420 640,600 650,${ground} Z`} fill="#060505" />
				<path d="M600,330 C500,250 420,240 330,260 M612,300 C700,220 820,200 900,230 M590,400 C520,380 460,400 400,430" stroke="#060505" strokeWidth={14} fill="none" />
				{/* lamp */}
				<rect x={1300} y={230} width={9} height={ground - 230} fill="#08080a" />
				<rect x={1283} y={208} width={42} height={30} rx={4} fill={`rgba(255,226,170,${0.85 + (noise1('bl', t * 3) - 0.5) * 0.1})`} />
				{/* bench */}
				<g fill="#0a0909">
					<rect x={980} y={ground - 120} width={300} height={12} />
					<rect x={980} y={ground - 98} width={300} height={10} />
					<rect x={970} y={ground - 70} width={320} height={14} />
					<rect x={990} y={ground - 60} width={10} height={60} />
					<rect x={1260} y={ground - 60} width={10} height={60} />
				</g>
				{/* a coat left on the bench */}
				<path d={`M1060,${ground - 70} C1070,${ground - 110} 1120,${ground - 112} 1140,${ground - 72} Z`} fill="#140f0c" />
				<rect x={0} y={ground} width={W} height={H - ground} fill="#070606" />
				{/* falling leaves */}
				{new Array(26).fill(0).map((_, i) => {
					const sp = 30 + random(`lv${i}`) * 40;
					const y = ((random(`ly${i}`) * 900 + t * sp) % 900) + 100;
					const x = random(`lx${i}`) * 1300 + 300 + Math.sin(t * 1.2 + i) * 50 + y * 0.15;
					const lit = Math.max(0, 1 - Math.hypot(x - 1300, y - 300) / 700);
					return <ellipse key={i} cx={x} cy={y} rx={7} ry={3.5} transform={`rotate(${t * 90 + i * 40},${x},${y})`} fill={`rgba(${120 + lit * 120},${70 + lit * 70},${30 + lit * 20},${0.35 + lit * 0.5})`} />;
				})}
			</svg>
			<Glow x={1304} y={222} rx={120} ry={90} color="rgba(255,220,160,0.4)" />
			<Dust t={t} count={25} color="rgba(255,215,160,0.9)" seed="bench" />
		</AbsoluteFill>
	);
};

/* ---------------- VII: a compass needle settling on one direction (Manim) ---------------- */
export const CompassScene: React.FC<SceneProps> = ({t, len}) => (
	<AbsoluteFill>
		<ManimLayer src="manim/Compass.mp4" t={t} len={len} zoom={[1.05, 1.25]} tint="#030303" glow="radial-gradient(ellipse at 50% 50%, rgba(140,100,60,0.2) 0%, transparent 55%)" />
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 35%, rgba(0,0,0,0.6) 85%)'}} />
		<Dust t={t} count={35} color="rgba(255,215,160,0.9)" seed="compass" />
	</AbsoluteFill>
);

/* ---------------- Close: the dots connect across the night sky (Manim) ---------------- */
export const ConstellationScene: React.FC<SceneProps> = ({t, len}) => (
	<AbsoluteFill>
		<ManimLayer
			src="manim/Constellation.mp4"
			t={t}
			len={len}
			zoom={[1.0, 1.1]}
			origin="70% 30%"
			tint="linear-gradient(180deg, #04050a 0%, #0a0d18 60%, #151017 85%, #1e140e 100%)"
			glow="radial-gradient(ellipse 1200px 500px at 60% 110%, rgba(255,160,90,0.16) 0%, transparent 100%)"
		/>
		<svg width={W} height={H} style={{position: 'absolute'}}>
			<path d={ridgePath('closehills', W, 980, 60, 500, H)} fill="#030304" />
		</svg>
	</AbsoluteFill>
);

export const SCENES: Record<string, React.FC<SceneProps>> = {
	lamppost: LamppostScene,
	match: MatchScene,
	maze: MazeScene,
	drift: DriftScene,
	stones: StonesScene,
	fireflies: FirefliesScene,
	bench: BenchScene,
	compass: CompassScene,
	constellation: ConstellationScene,
};
