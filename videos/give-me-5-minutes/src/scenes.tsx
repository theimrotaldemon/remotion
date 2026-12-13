import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, random} from 'remotion';
import {clamp, ramp, ridge, ridgePath, SceneProps} from './util';

const W = 1920;
const H = 1080;

const Dust: React.FC<{t: number; count: number; color: string; seed: string}> = ({t, count, color, seed}) => (
	<AbsoluteFill>
		{new Array(count).fill(0).map((_, i) => {
			const x0 = random(`${seed}x${i}`) * W;
			const y0 = random(`${seed}y${i}`) * H;
			const sp = 4 + random(`${seed}s${i}`) * 10;
			const size = 1.5 + random(`${seed}r${i}`) * 3.5;
			const x = (x0 + t * sp + Math.sin(t * 0.3 + i) * 20) % W;
			const y = (y0 - t * sp * 0.6 + Math.cos(t * 0.25 + i) * 15 + H * 10) % H;
			const tw = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * (0.5 + random(`${seed}t${i}`)) + i));
			return (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: x,
						top: y,
						width: size,
						height: size,
						borderRadius: '50%',
						background: color,
						opacity: tw * 0.6,
						boxShadow: `0 0 ${size * 3}px ${color}`,
					}}
				/>
			);
		})}
	</AbsoluteFill>
);

/* ---------------- Opening: a clock in a dark room ---------------- */
export const ClockScene: React.FC<SceneProps> = ({t, len}) => {
	// ticks of the soundtrack fall on 0.5s + n
	const step = Math.floor(t - 0.5);
	const frac = t - 0.5 - step;
	const snap = step + Math.min(1, frac / 0.09) ** 0.5;
	const sec = snap * 6;
	const zoom = interpolate(t, [0, len], [1.0, 1.22], clamp);
	const ticks = new Array(60).fill(0);
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 30% 25%, #2a2118 0%, #0d0b0a 45%, #050505 100%)'}}>
			<AbsoluteFill
				style={{
					background: 'linear-gradient(115deg, transparent 20%, rgba(255,214,160,0.07) 35%, transparent 52%)',
				}}
			/>
			<AbsoluteFill style={{perspective: 1800}}>
				<AbsoluteFill
					style={{
						transform: `scale(${zoom}) rotateY(${-22 + t * 0.25}deg) rotateX(6deg) translateX(120px)`,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
					}}
				>
					<svg width={900} height={900} viewBox="-450 -450 900 900" style={{overflow: 'visible'}}>
						<defs>
							<radialGradient id="face" cx="35%" cy="30%" r="80%">
								<stop offset="0%" stopColor="#2b2620" />
								<stop offset="70%" stopColor="#121110" />
								<stop offset="100%" stopColor="#070707" />
							</radialGradient>
						</defs>
						<circle r={410} fill="url(#face)" stroke="rgba(214,180,130,0.35)" strokeWidth={3} />
						<circle r={392} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={1} />
						{ticks.map((_, i) => {
							const big = i % 5 === 0;
							return (
								<line
									key={i}
									x1={0}
									y1={-370}
									x2={0}
									y2={big ? -330 : -352}
									stroke={big ? 'rgba(235,215,185,0.8)' : 'rgba(235,215,185,0.3)'}
									strokeWidth={big ? 5 : 2}
									transform={`rotate(${i * 6})`}
								/>
							);
						})}
						<line x1={0} y1={30} x2={0} y2={-200} stroke="#d9cbb5" strokeWidth={12} strokeLinecap="round" transform={`rotate(${305 + t * 0.05})`} />
						<line x1={0} y1={40} x2={0} y2={-300} stroke="#d9cbb5" strokeWidth={7} strokeLinecap="round" transform={`rotate(${48 + t * 0.1})`} />
						<g transform={`rotate(${sec})`}>
							<line x1={0} y1={70} x2={0} y2={-340} stroke="#c9a46a" strokeWidth={2.5} />
							<circle r={14} fill="#c9a46a" />
						</g>
						<circle r={5} fill="#1a1a1a" />
					</svg>
				</AbsoluteFill>
			</AbsoluteFill>
			<Dust t={t} count={70} color="rgba(255,225,180,0.9)" seed="clock" />
		</AbsoluteFill>
	);
};

/* ---------------- 4000 weeks ---------------- */
export const WeeksScene: React.FC<SceneProps> = ({t, len, lineAt}) => {
	const cols = 80;
	const rows = 50;
	const gap = 15;
	const fillStart = lineAt(2) - 0.3;
	const fillEnd = lineAt(3) + 1.5;
	const goneStart = lineAt(4);
	const fillP = ramp(t, fillStart, fillEnd);
	const goneP = ramp(t, goneStart, goneStart + 3.5);
	const gone = Math.floor(1450 * goneP);
	const now = 1450;
	const appear = ramp(t, 0, 3);
	const tilt = interpolate(t, [0, len], [32, 14], clamp);
	const zoom = interpolate(t, [0, len], [0.95, 1.12], clamp);
	const dots: React.ReactNode[] = [];
	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < cols; c++) {
			const i = r * cols + c;
			const wave = (i / 4000) * 0.85 + random(`w${i}`) * 0.15;
			const lit = fillP > wave;
			let fill = 'rgba(230,220,200,0.10)';
			if (lit) fill = 'rgba(236,224,200,0.75)';
			if (i < gone) fill = 'rgba(120,60,50,0.55)';
			if (i === now && goneP > 0.99) fill = '#e9b872';
			dots.push(<circle key={i} cx={c * gap} cy={r * gap} r={i === now ? 6 + Math.sin(t * 4) * 1.5 : 4.2} fill={fill} />);
		}
	}
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #16181c 0%, #070809 70%)'}}>
			<AbsoluteFill style={{perspective: 1600, opacity: appear}}>
				<AbsoluteFill
					style={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						transform: `rotateX(${tilt}deg) scale(${zoom}) translateY(20px)`,
					}}
				>
					<svg width={cols * gap} height={rows * gap} viewBox={`-8 -8 ${cols * gap} ${rows * gap}`}>
						{dots}
					</svg>
				</AbsoluteFill>
			</AbsoluteFill>
			<Dust t={t} count={30} color="rgba(255,235,200,0.8)" seed="weeks" />
		</AbsoluteFill>
	);
};

/* ---------------- Night city in the rain ---------------- */
type Building = {x: number; w: number; h: number};
const makeSkyline = (seed: string, minH: number, maxH: number, total: number) => {
	const out: Building[] = [];
	let x = -200;
	let i = 0;
	while (x < total) {
		const w = 50 + random(`${seed}w${i}`) * 130;
		const h = minH + random(`${seed}h${i}`) ** 1.6 * (maxH - minH);
		out.push({x, w, h});
		x += w + random(`${seed}g${i}`) * 12;
		i++;
	}
	return out;
};

export const CityScene: React.FC<SceneProps> = ({t}) => {
	const layers = useMemo(
		() => [
			{b: makeSkyline('far', 120, 420, 2800), color: '#1b2430', speed: 3, win: 0.0},
			{b: makeSkyline('mid', 160, 560, 2900), color: '#10161e', speed: 7, win: 0.12},
			{b: makeSkyline('near', 220, 700, 3200), color: '#07090c', speed: 14, win: 0.22},
		],
		[],
	);
	const horizon = 900;
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #05070b 0%, #0b1320 45%, #23283a 72%, #4a3a33 88%, #1a1412 100%)'}}>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 92%, rgba(255,150,80,0.25) 0%, transparent 55%)'}} />
			{layers.map((L, li) => (
				<svg key={li} width={W} height={H} style={{position: 'absolute', transform: `translateX(${-t * L.speed}px)`}}>
					{L.b.map((b, i) => {
						const top = horizon - b.h;
						const wins: React.ReactNode[] = [];
						if (L.win > 0) {
							for (let wy = top + 18; wy < horizon - 20; wy += 22) {
								for (let wx = b.x + 10; wx < b.x + b.w - 14; wx += 18) {
									const key = `${li}-${i}-${wx}-${wy}`;
									const on = random(key) < L.win;
									if (!on) continue;
									const flick = random(`${key}-${Math.floor(t / 4 + random(key) * 4)}`) > 0.08;
									if (!flick) continue;
									const warm = random(`${key}c`) > 0.3;
									wins.push(
										<rect key={key} x={wx} y={wy} width={8} height={11} fill={warm ? 'rgba(255,196,120,0.75)' : 'rgba(170,210,255,0.55)'} />,
									);
								}
							}
						}
						return (
							<g key={i}>
								<rect x={b.x} y={top} width={b.w} height={b.h + 300} fill={L.color} />
								{wins}
							</g>
						);
					})}
				</svg>
			))}
			{/* fog over the streets */}
			<AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 55%, rgba(60,55,60,0.35) 82%, rgba(10,10,12,0.9) 100%)'}} />
			{/* rain */}
			<svg width={W} height={H} style={{position: 'absolute'}}>
				{new Array(220).fill(0).map((_, i) => {
					const sp = 900 + random(`rs${i}`) * 700;
					const x = random(`rx${i}`) * (W + 300) - 150;
					const y = ((random(`ry${i}`) * H + t * sp) % (H + 200)) - 100;
					const l = 30 + random(`rl${i}`) * 40;
					return <line key={i} x1={x} y1={y} x2={x - l * 0.18} y2={y + l} stroke="rgba(200,215,235,0.22)" strokeWidth={1.2} />;
				})}
			</svg>
		</AbsoluteFill>
	);
};

/* ---------------- Mountains at blue hour ---------------- */
export const MountainScene: React.FC<SceneProps> = ({t, len}) => {
	const layers = useMemo(
		() => [
			{d: ridgePath('m1', W, 560, 260, 520, H), c: '#5d6b7c'},
			{d: ridgePath('m2', W, 640, 280, 420, H), c: '#3e4b5b'},
			{d: ridgePath('m3', W, 730, 300, 360, H), c: '#27313d'},
			{d: ridgePath('m4', W, 830, 260, 300, H), c: '#151b23'},
			{d: ridgePath('m5', W, 960, 220, 260, H), c: '#07090c'},
		],
		[],
	);
	const p = t / len;
	const dawn = ramp(t, 0, len, 0, 1);
	return (
		<AbsoluteFill
			style={{
				background: `linear-gradient(180deg, #070b14 0%, #142033 40%, ${dawn > 0.5 ? '#6b5a55' : '#3f4a5c'} 68%, #a87d5c 100%)`,
			}}
		>
			<AbsoluteFill style={{background: `radial-gradient(ellipse at 62% 60%, rgba(255,190,130,${0.1 + dawn * 0.25}) 0%, transparent 50%)`}} />
			<svg width={W} height={H} style={{position: 'absolute', opacity: 1 - dawn * 0.8}}>
				{new Array(140).fill(0).map((_, i) => (
					<circle
						key={i}
						cx={random(`sx${i}`) * W}
						cy={random(`sy${i}`) * 420}
						r={random(`sr${i}`) * 1.4 + 0.3}
						fill="white"
						opacity={0.3 + 0.5 * random(`so${i}`) * (0.7 + 0.3 * Math.sin(t * 2 + i))}
					/>
				))}
			</svg>
			<AbsoluteFill style={{transform: `scale(${1 + p * 0.14})`, transformOrigin: '55% 70%'}}>
				{layers.map((L, i) => (
					<React.Fragment key={i}>
						<svg width={W} height={H} style={{position: 'absolute', transform: `translateY(${(4 - i) * -p * 8}px) translateX(${(i - 2) * p * 12}px)`}}>
							<path d={L.d} fill={L.c} />
						</svg>
						{i < 4 ? (
							<AbsoluteFill
								style={{
									background: `radial-gradient(ellipse 60% 9% at ${(30 + i * 23 + t * (1.2 + i * 0.5)) % 140 - 20}% ${62 + i * 7}%, rgba(190,200,215,${0.16 - i * 0.02}) 0%, transparent 100%)`,
								}}
							/>
						) : null}
					</React.Fragment>
				))}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/* ---------------- Compounding: 1% better vs 1% worse ---------------- */
export const GraphScene: React.FC<SceneProps> = ({t, len, lineAt}) => {
	const x0 = 300;
	const x1 = 1620;
	const yb = 820;
	const yt = 260;
	const upP = ramp(t, lineAt(1), lineAt(2) + 3);
	const flip = ramp(t, lineAt(3) - 0.2, lineAt(3) + 1.5);
	const downP = ramp(t, lineAt(3) + 0.5, lineAt(3) + 5);
	const yMax = interpolate(flip, [0, 1], [40, 1.25]);
	const Y = (v: number) => yb - (v / yMax) * (yb - yt);
	const X = (d: number) => x0 + (d / 365) * (x1 - x0);
	const path = (base: number, p: number) => {
		const pts: string[] = [];
		const last = Math.floor(365 * p);
		for (let d = 0; d <= last; d += 3) pts.push(`${X(d).toFixed(1)},${Math.max(-2000, Y(base ** d)).toFixed(1)}`);
		return pts.length > 1 ? `M${pts.join(' L')}` : '';
	};
	const drift = Math.sin(t * 0.15) * 10;
	const dim = ramp(t, lineAt(4), lineAt(4) + 2, 1, 0.55);
	const grid: React.ReactNode[] = [];
	for (let i = 0; i <= 12; i++) grid.push(<line key={`v${i}`} x1={X(i * 30.4)} x2={X(i * 30.4)} y1={yt - 40} y2={yb} stroke="rgba(255,255,255,0.05)" />);
	for (let i = 0; i <= 8; i++) grid.push(<line key={`h${i}`} x1={x0} x2={x1} y1={yt + (i * (yb - yt)) / 8} y2={yt + (i * (yb - yt)) / 8} stroke="rgba(255,255,255,0.05)" />);
	const upEnd = 1.01 ** (365 * upP);
	const downEnd = 0.99 ** (365 * downP);
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #15161a 0%, #060607 75%)'}}>
			<svg width={W} height={H} style={{position: 'absolute', transform: `translate(${drift}px, ${-drift * 0.5}px) scale(${1 + (t / len) * 0.06})`, opacity: dim * ramp(t, 0, 2)}}>
				<defs>
					<clipPath id="plot">
						<rect x={x0 - 10} y={yt - 60} width={x1 - x0 + 40} height={yb - yt + 70} />
					</clipPath>
					<filter id="glow">
						<feGaussianBlur stdDeviation="6" result="b" />
						<feMerge>
							<feMergeNode in="b" />
							<feMergeNode in="SourceGraphic" />
						</feMerge>
					</filter>
				</defs>
				{grid}
				<line x1={x0} x2={x1} y1={yb} y2={yb} stroke="rgba(255,255,255,0.25)" />
				<line x1={x0} x2={x0} y1={yt - 40} y2={yb} stroke="rgba(255,255,255,0.25)" />
				<g clipPath="url(#plot)">
					<line x1={x0} x2={x1} y1={Y(1)} y2={Y(1)} stroke="rgba(255,255,255,0.18)" strokeDasharray="6 10" />
					<path d={path(1.01, upP)} stroke="#d8ad6a" strokeWidth={4} fill="none" filter="url(#glow)" />
					<path d={path(0.99, downP)} stroke="#8a4c45" strokeWidth={4} fill="none" filter="url(#glow)" />
				</g>
				<text x={x0} y={yb + 50} fill="rgba(255,255,255,0.4)" fontSize={22} fontFamily="Sans5" letterSpacing={4}>
					DAY 1
				</text>
				<text x={x1} y={yb + 50} fill="rgba(255,255,255,0.4)" fontSize={22} fontFamily="Sans5" letterSpacing={4} textAnchor="end">
					DAY 365
				</text>
				<text x={x1 - 20} y={yt - 70} fill="#d8ad6a" opacity={upP * (1 - flip * 0.6)} fontSize={34} fontFamily="Sans5" textAnchor="end" letterSpacing={2}>
					1.01 ^ 365 = {upEnd.toFixed(2)}
				</text>
				<text x={x1 - 20} y={yb - 30} fill="#b0675d" opacity={downP > 0 ? 1 : 0} fontSize={34} fontFamily="Sans5" textAnchor="end" letterSpacing={2}>
					0.99 ^ 365 = {downEnd.toFixed(2)}
				</text>
			</svg>
			<Dust t={t} count={25} color="rgba(255,220,170,0.8)" seed="graph" />
		</AbsoluteFill>
	);
};

/* ---------------- Rain on a window, city bokeh behind ---------------- */
export const RainScene: React.FC<SceneProps> = ({t}) => {
	const colors = ['255,170,90', '255,120,80', '120,180,255', '255,210,150', '200,90,90'];
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #06080c 0%, #0c121a 60%, #120f10 100%)'}}>
			{new Array(46).fill(0).map((_, i) => {
				const r = 40 + random(`br${i}`) * 110;
				const x = random(`bx${i}`) * W + Math.sin(t * 0.08 + i) * 30 - t * 4;
				const y = 380 + random(`by${i}`) * 520;
				const c = colors[Math.floor(random(`bc${i}`) * colors.length)];
				const o = 0.12 + 0.18 * random(`bo${i}`) + 0.06 * Math.sin(t * 0.7 + i * 2);
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: ((x % (W + 300)) + W + 300) % (W + 300) - 150 - r,
							top: y - r,
							width: r * 2,
							height: r * 2,
							borderRadius: '50%',
							background: `radial-gradient(circle, rgba(${c},${o}) 0%, rgba(${c},${o * 0.8}) 55%, rgba(${c},0) 72%)`,
						}}
					/>
				);
			})}
			<AbsoluteFill style={{background: 'rgba(10,18,28,0.35)'}} />
			<svg width={W} height={H} style={{position: 'absolute'}}>
				{new Array(170).fill(0).map((_, i) => {
					const r = 2 + random(`dr${i}`) ** 3 * 9;
					const x = random(`dx${i}`) * W;
					const slides = random(`ds${i}`) < 0.18;
					const period = 8 + random(`dp${i}`) * 10;
					const phase = ((t + random(`dph${i}`) * period) % period) / period;
					const y0 = random(`dy${i}`) * H;
					const y = slides ? (y0 + (phase > 0.6 ? (phase - 0.6) * 2.5 * 900 : 0)) % (H + 40) : y0;
					return (
						<g key={i}>
							{slides && phase > 0.6 ? (
								<line x1={x} x2={x} y1={y - 120 * (phase - 0.6) * 2.5} y2={y} stroke="rgba(200,215,230,0.10)" strokeWidth={r * 0.7} strokeLinecap="round" />
							) : null}
							<circle cx={x} cy={y} r={r} fill="rgba(170,190,210,0.10)" stroke="rgba(220,230,240,0.22)" strokeWidth={0.8} />
							<circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.25} fill="rgba(255,255,255,0.35)" />
						</g>
					);
				})}
			</svg>
		</AbsoluteFill>
	);
};

/* ---------------- Road to the horizon at dusk ---------------- */
export const RoadScene: React.FC<SceneProps> = ({t, len}) => {
	const hz = 560;
	const vx = W / 2;
	const hills = useMemo(() => ridgePath('road', W, hz + 4, 70, 300, hz + 6), []);
	const dashes: React.ReactNode[] = [];
	const speed = 0.9;
	for (let k = 0; k < 40; k++) {
		const z = ((k - t * speed) % 40 + 40) % 40 + 0.6; // depth
		const zEnd = z + 0.45;
		const ya = hz + 520 / z;
		const yb = hz + 520 / zEnd;
		if (ya > H + 50) continue;
		const wa = 26 / z;
		const wb = 26 / zEnd;
		dashes.push(
			<polygon key={k} points={`${vx - wa},${ya} ${vx + wa},${ya} ${vx + wb},${yb} ${vx - wb},${yb}`} fill={`rgba(225,210,170,${Math.min(0.75, 1.2 / z)})`} />,
		);
	}
	const push = 1 + (t / len) * 0.08;
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #0b0d18 0%, #241d33 32%, #6d4a4a 45%, #d48b5a 51.8%, #1a1515 52%, #0a0909 100%)', transform: `scale(${push})`}}>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 40% 18% at 50% 52%, rgba(255,170,100,0.45) 0%, transparent 100%)'}} />
			<svg width={W} height={H} style={{position: 'absolute'}}>
				<path d={hills} fill="#151214" />
				<polygon points={`${vx - 8},${hz} ${vx + 8},${hz} ${vx + 1100},${H} ${vx - 1100},${H}`} fill="#1c1a1b" />
				<polygon points={`${vx - 7},${hz} ${vx - 5},${hz} ${vx - 940},${H} ${vx - 980},${H}`} fill="rgba(220,210,190,0.35)" />
				<polygon points={`${vx + 5},${hz} ${vx + 7},${hz} ${vx + 980},${H} ${vx + 940},${H}`} fill="rgba(220,210,190,0.35)" />
				{dashes}
			</svg>
			<AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 48%, rgba(180,120,90,0.18) 53%, transparent 62%)'}} />
		</AbsoluteFill>
	);
};

/* ---------------- Sunrise over the sea ---------------- */
export const SunriseScene: React.FC<SceneProps> = ({t, len}) => {
	const hz = 610;
	const sunY = interpolate(t, [0, len], [hz + 40, hz - 170], clamp);
	const warm = ramp(t, 0, len);
	return (
		<AbsoluteFill
			style={{
				background: `linear-gradient(180deg, #0c1222 0%, ${warm > 0.5 ? '#3d3550' : '#232a42'} 30%, #b3705a 50%, #f0b275 56.5%, #ffd7a0 56.6%, #23262f 56.7%, #07080b 100%)`,
			}}
		>
			<AbsoluteFill style={{background: `radial-gradient(circle at 50% ${(sunY / H) * 100}%, rgba(255,220,160,${0.45 + warm * 0.25}) 0%, rgba(255,160,90,0.18) 18%, transparent 45%)`}} />
			{/* sun disc, cut by the horizon */}
			<svg width={W} height={H} style={{position: 'absolute'}}>
				<defs>
					<clipPath id="sky">
						<rect x={0} y={0} width={W} height={hz} />
					</clipPath>
					<radialGradient id="sun">
						<stop offset="0%" stopColor="#fff6e0" />
						<stop offset="70%" stopColor="#ffd28a" />
						<stop offset="100%" stopColor="#ffb060" stopOpacity={0} />
					</radialGradient>
				</defs>
				<circle cx={W / 2} cy={sunY} r={95} fill="url(#sun)" clipPath="url(#sky)" />
				{/* clouds */}
				{new Array(9).fill(0).map((_, i) => (
					<ellipse
						key={i}
						cx={((random(`cx${i}`) * (W + 800) + t * (6 + i)) % (W + 800)) - 400}
						cy={300 + random(`cy${i}`) * 260}
						rx={260 + random(`cw${i}`) * 300}
						ry={10 + random(`ch${i}`) * 16}
						fill={`rgba(${70 + warm * 60},${50 + warm * 30},${60},0.55)`}
					/>
				))}
				{/* sea shimmer */}
				{new Array(260).fill(0).map((_, i) => {
					const depth = random(`sd${i}`);
					const y = hz + 6 + depth ** 2 * (H - hz);
					const spread = 40 + depth * 700;
					const x = W / 2 + (random(`sx${i}`) - 0.5) * 2 * spread;
					const on = 0.5 + 0.5 * Math.sin(t * (2 + random(`sf${i}`) * 3) + i);
					const len2 = 10 + depth * 70;
					return <line key={i} x1={x - len2} x2={x + len2} y1={y} y2={y} stroke={`rgba(255,${200 + depth * 30},150,${on * (0.55 - depth * 0.35)})`} strokeWidth={1 + depth * 3} />;
				})}
			</svg>
		</AbsoluteFill>
	);
};

/* ---------------- Summit above the clouds ---------------- */
export const SummitScene: React.FC<SceneProps> = ({t, len}) => {
	const peak = useMemo(() => {
		const pts: string[] = [];
		for (let x = 1100; x <= 1980; x += 10) {
			const d = (x - 1560) / 420;
			const y = 640 + d * d * 300 - ridge('pk', x / 90, 3) * 40;
			pts.push(`${x},${Math.min(H + 10, y).toFixed(1)}`);
		}
		return `M1100,${H + 10} L${pts.join(' L')} L1980,${H + 10} Z`;
	}, []);
	const p = t / len;
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #121827 0%, #3a3550 32%, #b4766a 55%, #f1b27a 64%, #c88a6a 72%, #2b2629 100%)'}}>
			<AbsoluteFill style={{background: 'radial-gradient(circle at 30% 66%, rgba(255,226,170,0.7) 0%, rgba(255,170,100,0.2) 15%, transparent 40%)'}} />
			<AbsoluteFill style={{transform: `scale(${1.04 + p * 0.1})`, transformOrigin: '70% 60%'}}>
				{/* sea of clouds */}
				<svg width={W} height={H} style={{position: 'absolute'}}>
					{new Array(26).fill(0).map((_, i) => {
						const y = 690 + random(`ly${i}`) * 320;
						const rx = 300 + random(`lw${i}`) * 400;
						const x = ((random(`lx${i}`) * (W + 1000) + t * (5 + (y - 690) / 30)) % (W + 1000)) - 500;
						const light = 1 - (y - 690) / 320;
						return <ellipse key={i} cx={x} cy={y} rx={rx} ry={40 + random(`lh${i}`) * 50} fill={`rgba(${150 + light * 80},${110 + light * 60},${110 + light * 30},0.35)`} />;
					})}
					<path d={peak} fill="#0b0a0d" />
					{/* lone figure on the summit */}
					<g transform="translate(1560, 600) scale(1.25)" fill="#0b0a0d">
						<circle cx={0} cy={-44} r={6.5} />
						<path d="M-7,-36 L7,-36 L9,-10 L6,-10 L5,10 L1.5,10 L0,-8 L-1.5,10 L-5,10 L-6,-10 L-9,-10 Z" />
						<path d="M-7,-34 L-14,-14 L-11,-13 L-5,-28 Z" />
						<path d="M7,-34 L14,-14 L11,-13 L5,-28 Z" />
						<rect x={-6} y={8} width={12} height={36} />
					</g>
				</svg>
			</AbsoluteFill>
			<Dust t={t} count={30} color="rgba(255,230,190,0.9)" seed="summit" />
		</AbsoluteFill>
	);
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
	clock: ClockScene,
	weeks: WeeksScene,
	city: CityScene,
	mountains: MountainScene,
	graph: GraphScene,
	rain: RainScene,
	road: RoadScene,
	sunrise: SunriseScene,
	summit: SummitScene,
};
