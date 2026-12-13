import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, random} from 'remotion';
import {clamp, noise1, ramp, ridge, ridgePath, SceneProps} from './util';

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
	const fillStart = 0.8;
	const fillEnd = lineAt(0) + 3;
	const goneStart = lineAt(1) + 0.3;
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
	const upP = ramp(t, lineAt(0) - 1, lineAt(1) + 2);
	const downP = ramp(t, lineAt(0) + 2.5, lineAt(1) + 2);
	const yMax = 40;
	const Y = (v: number) => yb - (v / yMax) * (yb - yt);
	const X = (d: number) => x0 + (d / 365) * (x1 - x0);
	const path = (startDay: number, p: number) => {
		const pts: string[] = [];
		const last = startDay + Math.floor((365 - startDay) * p);
		for (let d = startDay; d <= last; d += 3) pts.push(`${X(d).toFixed(1)},${Math.max(-2000, Y(1.01 ** (d - startDay))).toFixed(1)}`);
		return pts.length > 1 ? `M${pts.join(' L')}` : '';
	};
	const drift = Math.sin(t * 0.15) * 10;
	const dim = 1;
	const grid: React.ReactNode[] = [];
	for (let i = 0; i <= 12; i++) grid.push(<line key={`v${i}`} x1={X(i * 30.4)} x2={X(i * 30.4)} y1={yt - 40} y2={yb} stroke="rgba(255,255,255,0.05)" />);
	for (let i = 0; i <= 8; i++) grid.push(<line key={`h${i}`} x1={x0} x2={x1} y1={yt + (i * (yb - yt)) / 8} y2={yt + (i * (yb - yt)) / 8} stroke="rgba(255,255,255,0.05)" />);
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
					<path d={path(0, upP)} stroke="#d8ad6a" strokeWidth={4} fill="none" filter="url(#glow)" />
					<path d={path(200, downP)} stroke="#9a5a50" strokeWidth={4} fill="none" filter="url(#glow)" />
				</g>
				<text x={x0} y={yb + 50} fill="rgba(255,255,255,0.4)" fontSize={22} fontFamily="Sans5" letterSpacing={4}>
					AGE 22
				</text>
				<text x={x1} y={yb + 50} fill="rgba(255,255,255,0.4)" fontSize={22} fontFamily="Sans5" letterSpacing={4} textAnchor="end">
					AGE 65
				</text>
				<text x={x1 - 20} y={yt - 70} fill="#d8ad6a" opacity={ramp(upP, 0.85, 1)} fontSize={30} fontFamily="Sans5" textAnchor="end" letterSpacing={6}>
					STARTED AT 22
				</text>
				<text x={x1 - 20} y={Y(1.01 ** 165) - 30} fill="#b0675d" opacity={ramp(downP, 0.85, 1)} fontSize={30} fontFamily="Sans5" textAnchor="end" letterSpacing={6}>
					STARTED AT 40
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

/* ---------------- A single candle in a dark room ---------------- */
export const CandleScene: React.FC<SceneProps> = ({t, len}) => {
	const sway = (noise1('fl', t * 2.2) - 0.5) * 14 + Math.sin(t * 7.3) * 1.5;
	const stretch = 1 + (noise1('fh', t * 3.1) - 0.5) * 0.18;
	const glow = 0.82 + (noise1('fg', t * 4) - 0.5) * 0.25;
	const cx = 760;
	const top = 640;
	const zoom = interpolate(t, [0, len], [1.0, 1.1], clamp);
	return (
		<AbsoluteFill style={{background: '#050404', transform: `scale(${zoom})`, transformOrigin: `${cx}px ${top}px`}}>
			<AbsoluteFill style={{background: `radial-gradient(circle at ${cx}px ${top - 40}px, rgba(255,170,80,${0.32 * glow}) 0%, rgba(170,90,40,${0.14 * glow}) 22%, rgba(40,20,10,0.1) 45%, transparent 70%)`}} />
			{/* table surface */}
			<AbsoluteFill style={{top: 860, background: `linear-gradient(180deg, rgba(60,36,22,${0.6 * glow}) 0%, #0a0706 70%)`}} />
			<AbsoluteFill style={{background: `radial-gradient(ellipse 22% 5% at ${cx}px 862px, rgba(255,170,90,${0.25 * glow}) 0%, transparent 100%)`}} />
			<svg width={W} height={H} style={{position: 'absolute'}}>
				<defs>
					<linearGradient id="wax" x1="0" x2="1">
						<stop offset="0%" stopColor="#3a2b20" />
						<stop offset="45%" stopColor={`rgb(${200 * glow},${160 * glow},${120 * glow})`} />
						<stop offset="100%" stopColor="#2a1d15" />
					</linearGradient>
					<radialGradient id="flame" cx="50%" cy="70%" r="60%">
						<stop offset="0%" stopColor="#fffbe8" />
						<stop offset="35%" stopColor="#ffd98a" />
						<stop offset="75%" stopColor="#ff9a3c" stopOpacity={0.85} />
						<stop offset="100%" stopColor="#ff6a20" stopOpacity={0} />
					</radialGradient>
					<filter id="soft" x="-100%" y="-100%" width="300%" height="300%">
						<feGaussianBlur stdDeviation="2" />
					</filter>
					<filter id="halo" x="-200%" y="-200%" width="500%" height="500%">
						<feGaussianBlur stdDeviation="24" />
					</filter>
				</defs>
				{/* smoke */}
				{new Array(5).fill(0).map((_, i) => {
					const ph = (t * 0.18 + i / 5) % 1;
					const y = top - 120 - ph * 380;
					const x = cx + sway * 2 + Math.sin(ph * 6 + i) * 40 * ph;
					return <ellipse key={i} cx={x} cy={y} rx={10 + ph * 50} ry={30 + ph * 40} fill="rgba(200,190,180,0.05)" opacity={Math.sin(ph * Math.PI)} filter="url(#halo)" />;
				})}
				<rect x={cx - 55} y={top + 20} width={110} height={260} rx={6} fill="url(#wax)" />
				<ellipse cx={cx} cy={top + 22} rx={55} ry={10} fill={`rgba(255,200,140,${0.45 * glow})`} />
				<line x1={cx} y1={top + 18} x2={cx + sway * 0.2} y2={top - 4} stroke="#1a1410" strokeWidth={4} />
				<ellipse cx={cx + sway * 0.6} cy={top - 70} rx={70} ry={120} fill={`rgba(255,170,80,${0.35 * glow})`} filter="url(#halo)" />
				<g transform={`translate(${cx}, ${top}) scale(1, ${stretch})`} filter="url(#soft)">
					<path d={`M0,-2 C-20,-14 -18,-50 ${sway * 0.5},-110 C18,-50 20,-14 0,-2 Z`} fill="url(#flame)" />
					<ellipse cx={0} cy={-14} rx={6} ry={10} fill="rgba(90,120,255,0.5)" />
				</g>
			</svg>
			<Dust t={t} count={45} color="rgba(255,200,140,0.9)" seed="candle" />
		</AbsoluteFill>
	);
};

/* ---------------- Milky way over the hills ---------------- */
export const StarsScene: React.FC<SceneProps> = ({t, len}) => {
	const hills = useMemo(() => ridgePath('st', W, 900, 120, 500, H), []);
	const rot = t * 0.35;
	const shoot = (t % 9) / 9;
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #03040a 0%, #0a1024 55%, #1c2036 82%, #3a2c33 100%)'}}>
			<AbsoluteFill style={{transform: `rotate(${rot}deg) scale(1.5)`, transformOrigin: '50% 140%'}}>
				<AbsoluteFill style={{background: 'linear-gradient(115deg, transparent 32%, rgba(140,150,200,0.07) 42%, rgba(230,210,200,0.14) 50%, rgba(140,150,200,0.07) 58%, transparent 68%)'}} />
				<svg width={W} height={H} style={{position: 'absolute'}}>
					{new Array(420).fill(0).map((_, i) => {
						const band = random(`mb${i}`) < 0.5;
						let x = random(`mx${i}`) * W;
						let y = random(`my${i}`) * H;
						if (band) {
							const u = random(`mu${i}`);
							x = u * W;
							y = H * 0.95 - u * H * 0.95 * 0.95 + (random(`mv${i}`) - 0.5) * 260;
						}
						const r = random(`mr${i}`) ** 3 * 1.8 + 0.4;
						return <circle key={i} cx={x} cy={y} r={r} fill="white" opacity={0.25 + 0.6 * random(`mo${i}`) * (0.75 + 0.25 * Math.sin(t * 2.5 + i))} />;
					})}
				</svg>
			</AbsoluteFill>
			<svg width={W} height={H} style={{position: 'absolute'}}>
				{shoot < 0.12 ? (
					<line
						x1={1300 - shoot * 6000}
						y1={180 + shoot * 2500}
						x2={1300 - shoot * 6000 + 160}
						y2={180 + shoot * 2500 - 70}
						stroke="rgba(255,255,255,0.7)"
						strokeWidth={1.6}
						opacity={Math.sin((shoot / 0.12) * Math.PI)}
					/>
				) : null}
				<path d={hills} fill="#06060a" />
				{/* lone tree */}
				<g transform="translate(560, 815)" stroke="#06060a" strokeLinecap="round" fill="none">
					<path d="M0,40 L0,-90" strokeWidth={9} />
					<path d="M0,-40 L-50,-95 M0,-60 L40,-120 M0,-80 L-20,-140 M-30,-75 L-70,-105 M25,-95 L70,-115" strokeWidth={4} />
				</g>
				<g transform="translate(560, 815)" fill="#06060a">
					{new Array(26).fill(0).map((_, i) => (
						<circle key={i} cx={(random(`tl${i}`) - 0.5) * 150} cy={-100 - random(`tm${i}`) * 60} r={14 + random(`tn${i}`) * 16} />
					))}
				</g>
			</svg>
			<AbsoluteFill style={{background: `radial-gradient(ellipse 60% 25% at 50% 100%, rgba(255,150,90,${0.1 + (t / len) * 0.08}) 0%, transparent 100%)`}} />
		</AbsoluteFill>
	);
};

/* ---------------- Misty forest with light rays ---------------- */
export const ForestScene: React.FC<SceneProps> = ({t, len}) => {
	const layers = useMemo(
		() =>
			[0, 1, 2, 3].map((li) => {
				const trees: {x: number; h: number; w: number}[] = [];
				let x = -100;
				let i = 0;
				while (x < W + 200) {
					trees.push({x, h: 300 + li * 110 + random(`fh${li}${i}`) * 200, w: 40 + li * 18 + random(`fw${li}${i}`) * 30});
					x += 70 + li * 60 + random(`fg${li}${i}`) * 120;
					i++;
				}
				return trees;
			}),
		[],
	);
	const colors = ['#5a6a68', '#3b4a4a', '#222d2e', '#0c1112'];
	const p = t / len;
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #8a8f86 0%, #5f6a66 40%, #2a3332 100%)'}}>
			<AbsoluteFill style={{background: 'radial-gradient(circle at 78% 8%, rgba(255,226,170,0.55) 0%, rgba(255,200,140,0.12) 25%, transparent 50%)'}} />
			<AbsoluteFill style={{transform: `scale(${1.03 + p * 0.08})`, transformOrigin: '50% 60%'}}>
				{layers.map((trees, li) => (
					<React.Fragment key={li}>
						<svg width={W} height={H} style={{position: 'absolute', transform: `translateX(${-t * (1 + li * 2.5)}px)`}}>
							{trees.map((tr, i) => {
								const base = 900 + li * 60;
								const top = base - tr.h;
								const tiers = 7;
								let d = '';
								for (let k = 0; k < tiers; k++) {
									const y0 = top + (k / tiers) * tr.h * 0.85;
									const y1 = y0 + tr.h * 0.24;
									const hw = tr.w * (0.3 + (k / tiers) * 0.9);
									d += `M${tr.x},${y0} L${tr.x + hw},${y1} L${tr.x - hw},${y1} Z `;
								}
								return (
									<g key={i} fill={colors[li]}>
										<rect x={tr.x - 4 - li * 2} y={top + 20} width={8 + li * 4} height={tr.h + 200} />
										<path d={d} />
									</g>
								);
							})}
						</svg>
						<AbsoluteFill
							style={{
								background: `linear-gradient(180deg, transparent ${40 + li * 8}%, rgba(170,180,170,${0.28 - li * 0.05}) ${70 + li * 6}%, transparent 100%)`,
								transform: `translateX(${Math.sin(t * 0.1 + li) * 60}px)`,
							}}
						/>
					</React.Fragment>
				))}
			</AbsoluteFill>
			{/* god rays */}
			{new Array(6).fill(0).map((_, i) => (
				<AbsoluteFill
					key={i}
					style={{
						background: `linear-gradient(90deg, transparent, rgba(255,232,190,${0.07 + 0.04 * Math.sin(t * 0.4 + i * 1.7)}), transparent)`,
						width: 90 + i * 30,
						left: 980 + i * 140,
						top: -300,
						height: 1800,
						transform: 'rotate(28deg)',
						transformOrigin: 'top center',
					}}
				/>
			))}
			<Dust t={t} count={40} color="rgba(255,240,210,0.9)" seed="forest" />
		</AbsoluteFill>
	);
};

/* ---------------- A street lamp in the fog ---------------- */
export const LampScene: React.FC<SceneProps> = ({t, len}) => {
	const lx = 1180;
	const ly = 300;
	const ground = 880;
	const flick = random(`lf${Math.floor(t * 12)}`) < 0.03 ? 0.75 : 1;
	const push = 1 + (t / len) * 0.07;
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #05070a 0%, #0d1117 60%, #14161a 81%, #08090b 100%)', transform: `scale(${push})`, transformOrigin: `${lx}px 600px`}}>
			<AbsoluteFill style={{background: `radial-gradient(circle at ${lx}px ${ly + 20}px, rgba(255,196,120,${0.38 * flick}) 0%, rgba(255,170,90,${0.1 * flick}) 20%, transparent 45%)`}} />
			{/* far lamps in fog */}
			{[320, 560, 720].map((x, i) => (
				<AbsoluteFill key={i} style={{background: `radial-gradient(circle at ${x}px ${520 + i * 30}px, rgba(255,190,120,${0.12 - i * 0.03}) 0%, transparent ${8 - i}%)`}} />
			))}
			<svg width={W} height={H} style={{position: 'absolute'}}>
				<defs>
					<linearGradient id="cone" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stopColor="rgba(255,200,130,0.28)" />
						<stop offset="100%" stopColor="rgba(255,200,130,0.02)" />
					</linearGradient>
					<clipPath id="conec">
						<polygon points={`${lx - 30},${ly + 30} ${lx + 30},${ly + 30} ${lx + 330},${ground} ${lx - 330},${ground}`} />
					</clipPath>
				</defs>
				<polygon points={`${lx - 30},${ly + 30} ${lx + 30},${ly + 30} ${lx + 330},${ground} ${lx - 330},${ground}`} fill="url(#cone)" opacity={flick} />
				{/* rain visible only inside the light */}
				<g clipPath="url(#conec)">
					{new Array(160).fill(0).map((_, i) => {
						const sp = 700 + random(`lr${i}`) * 500;
						const x = lx - 340 + random(`lx${i}`) * 680;
						const y = ((random(`ly${i}`) * 700 + t * sp) % 700) + ly;
						return <line key={i} x1={x} y1={y} x2={x - 4} y2={y + 26} stroke="rgba(255,225,180,0.35)" strokeWidth={1.2} />;
					})}
				</g>
				{/* wet ground reflection */}
				<ellipse cx={lx} cy={ground + 40} rx={360} ry={50} fill={`rgba(255,190,120,${0.12 * flick})`} />
				<rect x={lx - 3} y={ground + 10} width={6} height={180} fill={`rgba(255,200,130,${0.18 * flick})`} />
				{/* pole and head */}
				<rect x={lx - 9} y={ly + 20} width={18} height={ground - ly - 20} fill="#07080a" />
				<path d={`M${lx - 9},${ly + 30} Q${lx - 9},${ly - 60} ${lx - 90},${ly - 60}`} stroke="#07080a" strokeWidth={10} fill="none" />
				<path d={`M${lx - 50},${ly + 12} L${lx + 50},${ly + 12} L${lx + 26},${ly - 26} L${lx - 26},${ly - 26} Z`} fill="#07080a" transform={`translate(0, 0)`} />
				<ellipse cx={lx} cy={ly + 16} rx={34} ry={7} fill={`rgba(255,230,180,${0.95 * flick})`} />
				{/* bench */}
				<g fill="#07080a">
					<rect x={lx - 260} y={ground - 70} width={200} height={10} />
					<rect x={lx - 260} y={ground - 100} width={200} height={8} />
					<rect x={lx - 250} y={ground - 70} width={8} height={70} />
					<rect x={lx - 78} y={ground - 70} width={8} height={70} />
				</g>
				<rect x={0} y={ground} width={W} height={H - ground} fill="rgba(5,6,8,0.6)" />
			</svg>
			<AbsoluteFill style={{background: `linear-gradient(180deg, transparent 30%, rgba(90,95,105,0.22) 70%, transparent 95%)`, transform: `translateX(${Math.sin(t * 0.12) * 80}px)`}} />
		</AbsoluteFill>
	);
};

/* ---------------- Moonlit sea ---------------- */
export const OceanScene: React.FC<SceneProps> = ({t, len}) => {
	const hz = 600;
	const mx = 1260;
	const my = interpolate(t, [0, len], [250, 210], clamp);
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #03060c 0%, #0b1526 45%, #1e2c42 55.5%, #0a121e 55.6%, #04070c 100%)'}}>
			<AbsoluteFill style={{background: `radial-gradient(circle at ${mx}px ${my}px, rgba(220,230,255,0.35) 0%, rgba(150,170,210,0.1) 14%, transparent 38%)`}} />
			<svg width={W} height={H} style={{position: 'absolute'}}>
				<defs>
					<radialGradient id="moon" cx="40%" cy="40%">
						<stop offset="0%" stopColor="#fbf8f0" />
						<stop offset="100%" stopColor="#d6d4cf" />
					</radialGradient>
				</defs>
				{new Array(90).fill(0).map((_, i) => (
					<circle key={i} cx={random(`ox${i}`) * W} cy={random(`oy${i}`) * 520} r={random(`or${i}`) * 1.3 + 0.3} fill="white" opacity={0.2 + 0.4 * random(`oo${i}`)} />
				))}
				<circle cx={mx} cy={my} r={62} fill="url(#moon)" />
				<circle cx={mx - 18} cy={my - 10} r={12} fill="rgba(160,160,165,0.25)" />
				<circle cx={mx + 20} cy={my + 18} r={8} fill="rgba(160,160,165,0.2)" />
				{new Array(7).fill(0).map((_, i) => (
					<ellipse
						key={i}
						cx={((random(`occ${i}`) * (W + 900) + t * (8 + i * 2)) % (W + 900)) - 450}
						cy={180 + random(`ocy${i}`) * 300}
						rx={220 + random(`ocw${i}`) * 260}
						ry={14 + random(`och${i}`) * 14}
						fill="rgba(25,35,55,0.75)"
					/>
				))}
				{/* waves */}
				{new Array(40).fill(0).map((_, i) => {
					const d = i / 40;
					const y = hz + 4 + d ** 1.8 * (H - hz);
					const pts: string[] = [];
					for (let x = -20; x <= W + 20; x += 30) {
						pts.push(`${x},${(y + Math.sin(x / (60 + d * 240) + t * (0.8 + d) + i) * (1 + d * 10)).toFixed(1)}`);
					}
					return <polyline key={i} points={pts.join(' ')} fill="none" stroke={`rgba(120,150,190,${0.05 + d * 0.06})`} strokeWidth={1 + d * 2} />;
				})}
				{/* moon path */}
				{new Array(220).fill(0).map((_, i) => {
					const depth = random(`mp${i}`);
					const y = hz + 6 + depth ** 2 * (H - hz);
					const spread = 25 + depth * 260;
					const x = mx + (random(`mq${i}`) - 0.5) * 2 * spread;
					const on = 0.5 + 0.5 * Math.sin(t * (1.5 + random(`ms${i}`) * 3) + i);
					const l2 = 8 + depth * 50;
					return <line key={i} x1={x - l2} x2={x + l2} y1={y} y2={y} stroke={`rgba(230,235,255,${on * (0.6 - depth * 0.35)})`} strokeWidth={1 + depth * 2.5} />;
				})}
			</svg>
		</AbsoluteFill>
	);
};

/* ---------------- Hourglass ---------------- */
export const HourglassScene: React.FC<SceneProps> = ({t, len}) => {
	const cx = 960;
	const cy = 540;
	const p = interpolate(t, [0, len], [0.15, 0.85], clamp);
	const hh = 300; // half height of glass
	const wTop = 190;
	const neck = 12;
	// glass outline: two bulbs
	const half = (sign: number) => `M${cx - neck},${cy} C${cx - neck - 10},${cy - sign * 60} ${cx - wTop},${cy - sign * 120} ${cx - wTop},${cy - sign * (hh - 30)} L${cx - wTop},${cy - sign * hh} L${cx + wTop},${cy - sign * hh} L${cx + wTop},${cy - sign * (hh - 30)} C${cx + wTop},${cy - sign * 120} ${cx + neck + 10},${cy - sign * 60} ${cx + neck},${cy} Z`;
	const topLevel = cy - 40 - (1 - p) * 200; // sand surface in top bulb
	const pileH = 30 + p * 190;
	const rot = Math.sin(t * 0.12) * 6;
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #1d1712 0%, #0a0807 50%, #040404 100%)'}}>
			<AbsoluteFill style={{background: 'linear-gradient(100deg, transparent 30%, rgba(255,200,140,0.06) 45%, transparent 60%)'}} />
			<AbsoluteFill style={{perspective: 1600}}>
				<AbsoluteFill style={{transform: `rotateY(${rot}deg) scale(${1 + (t / len) * 0.12})`}}>
					<svg width={W} height={H} style={{position: 'absolute'}}>
						<defs>
							<clipPath id="topb">
								<path d={half(1)} />
							</clipPath>
							<clipPath id="botb">
								<path d={half(-1)} />
							</clipPath>
							<linearGradient id="sand" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stopColor="#e8bf7a" />
								<stop offset="100%" stopColor="#a8783f" />
							</linearGradient>
						</defs>
						<ellipse cx={cx} cy={cy + hh + 70} rx={320} ry={26} fill="rgba(0,0,0,0.6)" />
						<rect x={cx - wTop} y={topLevel} width={wTop * 2} height={cy - topLevel} fill="url(#sand)" clipPath="url(#topb)" />
						<path
							d={`M${cx - wTop},${cy + hh} L${cx - wTop},${cy + hh - pileH * 0.35} Q${cx},${cy + hh - pileH * 1.25} ${cx + wTop},${cy + hh - pileH * 0.35} L${cx + wTop},${cy + hh} Z`}
							fill="url(#sand)"
							clipPath="url(#botb)"
						/>
						{/* falling stream */}
						<rect x={cx - 2.5} y={cy - 4} width={5} height={hh - pileH * 0.9} fill="#d9ad6a" opacity={0.9} />
						{new Array(30).fill(0).map((_, i) => {
							const ph = (t * 1.6 + random(`hg${i}`)) % 1;
							return <circle key={i} cx={cx + (random(`hx${i}`) - 0.5) * 6} cy={cy + ph * (hh - pileH * 0.9)} r={1.6} fill="#f2d39a" />;
						})}
						<path d={half(1)} fill="rgba(200,220,240,0.05)" stroke="rgba(230,215,190,0.4)" strokeWidth={3} />
						<path d={half(-1)} fill="rgba(200,220,240,0.05)" stroke="rgba(230,215,190,0.4)" strokeWidth={3} />
						<path d={`M${cx - wTop + 25},${cy - hh + 30} C${cx - wTop + 25},${cy - 120} ${cx - 40},${cy - 60} ${cx - 25},${cy - 20}`} stroke="rgba(255,255,255,0.18)" strokeWidth={6} fill="none" strokeLinecap="round" />
						{/* wooden caps and posts */}
						<rect x={cx - wTop - 50} y={cy - hh - 34} width={(wTop + 50) * 2} height={34} rx={6} fill="#2b1b10" stroke="rgba(230,170,100,0.35)" />
						<rect x={cx - wTop - 50} y={cy + hh} width={(wTop + 50) * 2} height={34} rx={6} fill="#2b1b10" stroke="rgba(230,170,100,0.35)" />
						<rect x={cx - wTop - 38} y={cy - hh} width={12} height={hh * 2} fill="#24170e" />
						<rect x={cx + wTop + 26} y={cy - hh} width={12} height={hh * 2} fill="#24170e" />
					</svg>
				</AbsoluteFill>
			</AbsoluteFill>
			<Dust t={t} count={40} color="rgba(255,215,160,0.9)" seed="hourglass" />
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
	candle: CandleScene,
	stars: StarsScene,
	forest: ForestScene,
	lamp: LampScene,
	ocean: OceanScene,
	hourglass: HourglassScene,
};
