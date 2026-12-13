import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, random} from 'remotion';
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

/* ---------------- Opening: a drop of water on still black water ---------------- */
export const DripScene: React.FC<SceneProps> = ({t, len}) => {
	const surface = 640;
	const period = 4;
	const zoom = interpolate(t, [0, len], [1.0, 1.12], clamp);
	const drops = [0, 1, 2, 3, 4, 5, 6, 7];
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #050506 0%, #0b0b0d 55%, #08080a 60%, #030304 100%)', transform: `scale(${zoom})`, transformOrigin: '50% 60%'}}>
			<Glow x={960} y={120} rx={700} ry={420} color="rgba(255,200,140,0.10)" />
			<Glow x={960} y={surface + 60} rx={500} ry={90} color="rgba(255,190,120,0.10)" />
			<svg width={W} height={H} style={{position: 'absolute'}}>
				{/* falling drop */}
				{(() => {
					const ph = ((t - 1.2 + period) % period) / period;
					const fall = Math.min(1, ph / 0.12);
					if (ph > 0.12 || t < 0.5) return null;
					const y = 100 + fall * fall * (surface - 100);
					return <ellipse cx={960} cy={y} rx={4} ry={9} fill="rgba(255,230,200,0.85)" />;
				})()}
				{/* ripples */}
				{drops.map((k) => {
					const born = 1.2 + k * period + period * 0.12;
					const age = t - born + period * 0.12;
					if (age < 0 || age > 9) return null;
					return [0, 1, 2].map((r) => {
						const a = age - r * 0.45;
						if (a < 0) return null;
						const rx = 30 + a * 150;
						const o = Math.max(0, 1 - a / 8) * (r === 0 ? 0.7 : 0.4);
						return <ellipse key={`${k}-${r}`} cx={960} cy={surface} rx={rx} ry={rx * 0.16} fill="none" stroke="rgba(255,220,180,1)" strokeOpacity={o} strokeWidth={2.2 - r * 0.5} />;
					});
				})}
				{/* splash crown */}
				{drops.map((k) => {
					const a = t - (1.2 + k * period + period * 0.12) + period * 0.12;
					if (a < 0 || a > 0.6) return null;
					return [0, 1, 2, 3, 4, 5].map((j) => {
						const dir = (j - 2.5) * 22;
						return <circle key={`s${k}${j}`} cx={960 + dir * a * 4} cy={surface - 160 * a + 300 * a * a} r={2.4} fill="rgba(255,230,200,0.8)" opacity={1 - a / 0.6} />;
					});
				})}
				{/* faint reflection streak */}
				{new Array(16).fill(0).map((_, i) => {
					const y = surface + 30 + i * 22;
					const wv = Math.sin(t * 0.8 + i) * 30;
					return <line key={i} x1={960 - 160 + wv - i * 8} x2={960 + 160 + wv + i * 8} y1={y} y2={y} stroke="rgba(255,200,140,1)" strokeOpacity={0.05 * (1 - i / 16)} strokeWidth={3} />;
				})}
			</svg>
			<Dust t={t} count={30} color="rgba(255,225,180,0.9)" seed="drip" />
		</AbsoluteFill>
	);
};

/* ---------------- 01: phone glow in a dark bedroom ---------------- */
export const ScreenScene: React.FC<SceneProps> = ({t, len}) => {
	const flick = 0.85 + (noise1('scr', t * 3) - 0.5) * 0.3;
	const zoom = interpolate(t, [0, len], [1.0, 1.15], clamp);
	const scroll = t * 260 + Math.floor(t / 2.3) * 120;
	return (
		<AbsoluteFill style={{background: '#030406', transform: `scale(${zoom})`, transformOrigin: '50% 70%'}}>
			{/* cold light on the ceiling and wall */}
			<Glow x={960} y={250} rx={900} ry={420} color={`rgba(90,140,220,${0.16 * flick})`} />
			<Glow x={960} y={640} rx={520} ry={260} color={`rgba(110,160,240,${0.22 * flick})`} />
			{/* window with faint moonlight */}
			<svg width={W} height={H} style={{position: 'absolute'}}>
				<rect x={1430} y={210} width={300} height={380} fill="rgba(60,80,120,0.07)" />
				<line x1={1580} y1={210} x2={1580} y2={590} stroke="#030406" strokeWidth={10} />
				<line x1={1430} y1={400} x2={1730} y2={400} stroke="#030406" strokeWidth={10} />
				{/* bed sheet folds */}
				<path d="M0,860 C400,800 700,830 960,840 C1300,850 1600,800 1920,840 L1920,1080 L0,1080 Z" fill="rgba(70,95,140,0.10)" />
				<path d="M0,940 C500,900 800,960 1200,930 C1500,910 1700,950 1920,930 L1920,1080 L0,1080 Z" fill="rgba(40,55,85,0.12)" />
			</svg>
			{/* the phone, lying in perspective */}
			<AbsoluteFill style={{perspective: 1400}}>
				<div
					style={{
						position: 'absolute',
						left: 960 - 150,
						top: 400,
						width: 300,
						height: 560,
						borderRadius: 36,
						background: '#05070a',
						border: '6px solid #15181d',
						overflow: 'hidden',
						transform: `rotateX(64deg) rotateZ(${-14 + t * 0.15}deg)`,
						boxShadow: `0 0 120px rgba(120,170,255,${0.35 * flick})`,
					}}
				>
					<div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, rgba(150,190,255,${0.55 * flick}), rgba(80,120,200,${0.45 * flick}))`}} />
					{new Array(12).fill(0).map((_, i) => {
						const y = ((i * 130 - scroll) % 1560 + 1560) % 1560 - 300;
						return (
							<div key={i} style={{position: 'absolute', left: 22, right: 22, top: y, height: 110, borderRadius: 10, background: 'rgba(255,255,255,0.35)'}}>
								<div style={{position: 'absolute', left: 12, top: 14, width: 40, height: 40, borderRadius: 20, background: 'rgba(20,30,60,0.35)'}} />
								<div style={{position: 'absolute', left: 64, top: 18, width: 180 - (i % 3) * 30, height: 10, background: 'rgba(20,30,60,0.3)'}} />
								<div style={{position: 'absolute', left: 64, top: 40, width: 120 + (i % 4) * 20, height: 8, background: 'rgba(20,30,60,0.2)'}} />
							</div>
						);
					})}
				</div>
			</AbsoluteFill>
			<Dust t={t} count={35} color="rgba(170,200,255,0.9)" seed="screen" />
		</AbsoluteFill>
	);
};

/* ---------------- 02: lanterns rising over dark water ---------------- */
export const LanternScene: React.FC<SceneProps> = ({t, len}) => {
	const horizon = 720;
	const pan = interpolate(t, [0, len], [0, -60], clamp);
	const items = new Array(70).fill(0).map((_, i) => {
		const depth = 0.25 + random(`ld${i}`) * 0.75;
		const speed = 12 + depth * 22;
		const x = random(`lx${i}`) * (W + 200) - 100 + Math.sin(t * 0.3 + i) * 12 * depth + pan * depth;
		const y = horizon - 40 - ((random(`ly${i}`) * 900 + t * speed) % 900) * (0.4 + depth * 0.6);
		const size = 8 + depth * 26;
		const fl = 0.75 + (noise1(`lf${i}`, t * 2) - 0.5) * 0.5;
		return {x, y, size, fl, depth, i};
	});
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #040406 0%, #0c0a10 50%, #1a1212 66%, #060506 67%, #020203 100%)'}}>
			<Glow x={960} y={horizon} rx={1100} ry={200} color="rgba(255,150,80,0.12)" />
			<svg width={W} height={H} style={{position: 'absolute'}}>
				<defs>
					<radialGradient id="lan">
						<stop offset="0%" stopColor="#fff2d0" />
						<stop offset="30%" stopColor="#ffb860" stopOpacity={0.9} />
						<stop offset="100%" stopColor="#ff8030" stopOpacity={0} />
					</radialGradient>
				</defs>
				{items.map((l) => (
					<g key={l.i} opacity={l.fl * (0.4 + l.depth * 0.6)}>
						<circle cx={l.x} cy={l.y} r={l.size * 2.4} fill="url(#lan)" opacity={0.35} />
						<rect x={l.x - l.size * 0.45} y={l.y - l.size * 0.6} width={l.size * 0.9} height={l.size * 1.1} rx={l.size * 0.2} fill="#ffc77a" />
						{/* reflection */}
						<rect x={l.x - l.size * 0.4} y={horizon + (horizon - l.y) * 0.35} width={l.size * 0.8} height={l.size * 0.25 + 3} fill="#ffb060" opacity={0.25 * l.depth} />
					</g>
				))}
				{/* one lantern that stays low and dim */}
				<g opacity={0.5 + 0.2 * Math.sin(t * 1.5)}>
					<circle cx={1240} cy={horizon - 30} r={40} fill="url(#lan)" opacity={0.25} />
					<rect x={1230} y={horizon - 44} width={20} height={26} rx={4} fill="#c9905a" />
				</g>
			</svg>
			<Dust t={t} count={20} color="rgba(255,200,150,0.9)" seed="lan" />
		</AbsoluteFill>
	);
};

/* ---------------- 03: golden threads pulled tight ---------------- */
export const ThreadsScene: React.FC<SceneProps> = ({t, len}) => {
	const cx = 960 + Math.sin(t * 0.4) * 10;
	const cy = 540;
	const count = Math.floor(interpolate(t, [0, len * 0.8], [8, 48], clamp));
	const tension = ramp(t, 0, len, 0, 1);
	const zoom = interpolate(t, [0, len], [1.0, 1.1], clamp);
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #17120c 0%, #070605 60%, #030303 100%)', transform: `scale(${zoom})`}}>
			<Glow x={960} y={540} rx={420} ry={300} color="rgba(255,190,110,0.14)" />
			<svg width={W} height={H} style={{position: 'absolute'}}>
				{new Array(48).fill(0).map((_, i) => {
					if (i >= count) return null;
					const ang = random(`ta${i}`) * Math.PI * 2;
					const ex = cx + Math.cos(ang) * 1300;
					const ey = cy + Math.sin(ang) * 900;
					const born = (i / 48) * len * 0.8;
					const grow = ramp(t, born, born + 1.2);
					const sag = (1 - tension) * 120 + 8;
					const vib = Math.sin(t * (14 + i) + i) * 4 * tension;
					const mx = (cx + ex) / 2 + vib;
					const my = (cy + ey) / 2 + sag;
					const tx = cx + (ex - cx) * grow;
					const ty = cy + (ey - cy) * grow;
					return <path key={i} d={`M${cx},${cy} Q${cx + (mx - cx) * grow},${cy + (my - cy) * grow} ${tx},${ty}`} stroke="#d7ae6c" strokeOpacity={0.25 + random(`to${i}`) * 0.4} strokeWidth={1 + random(`tw${i}`) * 1.4} fill="none" />;
				})}
				<circle cx={cx} cy={cy} r={34} fill="rgba(255,200,130,0.12)" />
				<circle cx={cx} cy={cy} r={11 - tension * 3} fill="#f2d39a" />
			</svg>
			<Dust t={t} count={30} color="rgba(255,215,160,0.9)" seed="thr" />
		</AbsoluteFill>
	);
};

/* ---------------- 04: storm clouds and distant lightning ---------------- */
export const StormScene: React.FC<SceneProps> = ({t, len}) => {
	const strikes = [2.2, 7.6, 12.1, 17.8, 23.4, 28.9, 33.5];
	let flash = 0;
	let bolt: number | null = null;
	for (const s of strikes) {
		const a = t - s;
		if (a >= 0 && a < 0.6) {
			flash = Math.max(flash, (a < 0.08 ? 1 : a < 0.16 ? 0.3 : a < 0.24 ? 0.8 : 0) * (1 - a));
			bolt = s;
		}
	}
	const boltPath = useMemo(
		() =>
			strikes.map((s) => {
				let x = 500 + random(`bx${s}`) * 900;
				let y = 160;
				const pts = [`${x},${y}`];
				while (y < 760) {
					x += (random(`b${s}${y}`) - 0.5) * 90;
					y += 30 + random(`by${s}${y}`) * 40;
					pts.push(`${x.toFixed(0)},${y.toFixed(0)}`);
				}
				return pts.join(' ');
			}),
		[],
	);
	const hills = useMemo(() => ridgePath('storm', W, 900, 90, 600, H), []);
	const drift = t * 8;
	const zoom = interpolate(t, [0, len], [1.05, 1.15], clamp);
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #07080b 0%, #12141a 50%, #1a1b20 80%, #08080a 100%)', transform: `scale(${zoom})`}}>
			{/* cloud masses */}
			<svg width={W} height={H} style={{position: 'absolute'}}>
				<defs>
					<radialGradient id="cl">
						<stop offset="0%" stopColor="#2a2d36" stopOpacity={0.9} />
						<stop offset="100%" stopColor="#2a2d36" stopOpacity={0} />
					</radialGradient>
				</defs>
				{new Array(26).fill(0).map((_, i) => {
					const x = ((random(`cx${i}`) * (W + 800) + drift * (0.5 + random(`cs${i}`))) % (W + 800)) - 400;
					const y = 120 + random(`cy${i}`) * 420;
					return <ellipse key={i} cx={x} cy={y} rx={260 + random(`cr${i}`) * 260} ry={90 + random(`cq${i}`) * 80} fill="url(#cl)" />;
				})}
				{bolt !== null ? <polyline points={boltPath[strikes.indexOf(bolt)]} fill="none" stroke="#e8ecff" strokeWidth={3} opacity={flash} /> : null}
				<path d={hills} fill="#050506" />
			</svg>
			<AbsoluteFill style={{background: 'rgba(200,210,255,1)', opacity: flash * 0.22, mixBlendMode: 'screen'}} />
			{/* rain */}
			<svg width={W} height={H} style={{position: 'absolute'}}>
				{new Array(110).fill(0).map((_, i) => {
					const x = (random(`rx${i}`) * (W + 300) - t * 120) % (W + 300);
					const y = ((random(`ry${i}`) * H + t * (900 + random(`rs${i}`) * 400)) % (H + 100)) - 100;
					return <line key={i} x1={x < 0 ? x + W + 300 : x} y1={y} x2={(x < 0 ? x + W + 300 : x) - 10} y2={y + 46} stroke="rgba(190,200,220,0.18)" strokeWidth={1.2} />;
				})}
			</svg>
		</AbsoluteFill>
	);
};

/* ---------------- 05: moon over a still lake ---------------- */
export const MoonScene: React.FC<SceneProps> = ({t, len}) => {
	const horizon = 700;
	const mx = 1240;
	const my = interpolate(t, [0, len], [330, 280], clamp);
	const hills = useMemo(() => ridgePath('moonh', W, horizon, 110, 480, horizon + 2), []);
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #02030a 0%, #070b1a 45%, #10162a 64%, #04050a 65%, #020205 100%)'}}>
			<Glow x={mx} y={my} rx={620} ry={520} color="rgba(190,205,240,0.16)" />
			<svg width={W} height={H} style={{position: 'absolute'}}>
				{new Array(160).fill(0).map((_, i) => (
					<circle key={i} cx={random(`sx${i}`) * W} cy={random(`sy${i}`) * 620} r={random(`sr${i}`) ** 3 * 1.6 + 0.4} fill="white" opacity={0.2 + 0.5 * random(`so${i}`) * (0.7 + 0.3 * Math.sin(t * 2 + i))} />
				))}
				<circle cx={mx} cy={my} r={96} fill="#e9e4d6" />
				<circle cx={mx - 28} cy={my - 18} r={18} fill="#d7d1c1" />
				<circle cx={mx + 30} cy={my + 22} r={26} fill="#d9d3c4" />
				<circle cx={mx + 10} cy={my - 40} r={10} fill="#d5cfbf" />
				{/* thin clouds */}
				{[0, 1, 2].map((i) => (
					<ellipse key={i} cx={((t * (10 + i * 6) + i * 700) % (W + 800)) - 400} cy={260 + i * 70} rx={380} ry={18} fill="rgba(20,24,40,0.55)" />
				))}
				<path d={hills} fill="#03040a" />
				{/* reflection shimmer */}
				{new Array(40).fill(0).map((_, i) => {
					const y = horizon + 14 + i * 9;
					const w = 50 + i * 4 + Math.sin(t * 1.3 + i * 0.7) * 30;
					const x = mx + Math.sin(t * 0.9 + i * 1.7) * (10 + i);
					return <line key={i} x1={x - w} x2={x + w} y1={y} y2={y} stroke="#e9e4d6" strokeOpacity={0.35 * (1 - i / 40) * (0.6 + 0.4 * Math.sin(t * 3 + i))} strokeWidth={2} />;
				})}
			</svg>
		</AbsoluteFill>
	);
};

/* ---------------- 06: coins falling into the dark ---------------- */
export const CoinsScene: React.FC<SceneProps> = ({t, len}) => {
	const zoom = interpolate(t, [0, len], [1.0, 1.1], clamp);
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #0b0906 0%, #060504 60%, #020202 100%)', transform: `scale(${zoom})`}}>
			<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(255,200,120,0.12), transparent 70%)', clipPath: 'polygon(42% 0, 58% 0, 75% 100%, 25% 100%)'}} />
			<svg width={W} height={H} style={{position: 'absolute'}}>
				<defs>
					<linearGradient id="coin" x1="0" x2="1">
						<stop offset="0%" stopColor="#5a3f1c" />
						<stop offset="45%" stopColor="#f0cf8a" />
						<stop offset="100%" stopColor="#6d4c20" />
					</linearGradient>
				</defs>
				{new Array(28).fill(0).map((_, i) => {
					const depth = 0.4 + random(`cd${i}`) * 0.6;
					const cyc = 5 + random(`cp${i}`) * 4;
					const ph = ((t + random(`co${i}`) * cyc) % cyc) / cyc;
					const x = 960 + (random(`cxx${i}`) - 0.5) * 900 * depth + Math.sin(ph * 6 + i) * 30;
					const y = -60 + ph * 1200;
					const spin = Math.cos(t * (2 + random(`cs${i}`) * 3) + i);
					const r = 34 * depth;
					return (
						<g key={i} transform={`translate(${x}, ${y}) rotate(${i * 23})`} opacity={(0.4 + depth * 0.6) * Math.min(1, (1 - ph) * 3)}>
							<ellipse rx={Math.max(2, Math.abs(spin) * r)} ry={r} fill="url(#coin)" />
							<ellipse rx={Math.max(1, Math.abs(spin) * r * 0.7)} ry={r * 0.7} fill="none" stroke="rgba(90,60,25,0.6)" strokeWidth={1.5} />
						</g>
					);
				})}
			</svg>
			<AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 70%, #020202 96%)'}} />
			<Dust t={t} count={30} color="rgba(255,215,150,0.9)" seed="coin" />
		</AbsoluteFill>
	);
};

/* ---------------- 07: a dying fire, embers rising ---------------- */
export const EmbersScene: React.FC<SceneProps> = ({t, len}) => {
	const glow = 0.8 + (noise1('emb', t * 2.5) - 0.5) * 0.35;
	const dim = interpolate(t, [0, len], [1, 0.7], clamp);
	return (
		<AbsoluteFill style={{background: '#040302'}}>
			<Glow x={960} y={820} rx={900} ry={520} color={`rgba(255,110,40,${0.4 * glow * dim})`} />
			<Glow x={960} y={800} rx={380} ry={160} color={`rgba(255,170,80,${0.6 * glow * dim})`} />
			<svg width={W} height={H} style={{position: 'absolute'}}>
				<g transform="translate(0,-170)">
				{/* logs */}
				<g fill="#0c0806">
					<rect x={700} y={930} width={520} height={56} rx={28} transform="rotate(-8 960 958)" />
					<rect x={720} y={940} width={500} height={52} rx={26} transform="rotate(10 960 966)" />
				</g>
				<g stroke={`rgba(255,120,40,${0.7 * glow * dim})`} strokeWidth={3} fill="none">
					<path d="M790,958 l40,-6 l30,8 l50,-10" />
					<path d="M1010,962 l40,6 l30,-8 l40,10" />
				</g>
				{/* embers */}
				{new Array(90).fill(0).map((_, i) => {
					const cyc = 4 + random(`ec${i}`) * 5;
					const ph = ((t + random(`eo${i}`) * cyc) % cyc) / cyc;
					const x = 960 + (random(`ex${i}`) - 0.5) * 400 + Math.sin(ph * 8 + i) * 60 * ph + ph * (random(`ed${i}`) - 0.3) * 300;
					const y = 940 - ph * (600 + random(`eh${i}`) * 400);
					const r = 1.2 + random(`er${i}`) * 2.6;
					const o = (1 - ph) * (0.5 + 0.5 * Math.sin(t * 9 + i));
					return <circle key={i} cx={x} cy={y} r={r} fill={random(`ek${i}`) > 0.4 ? '#ffc060' : '#ff8a3a'} opacity={Math.min(1, o * 1.4)} />;
				})}
				{/* smoke */}
				{new Array(6).fill(0).map((_, i) => {
					const ph = (t * 0.07 + i / 6) % 1;
					return <ellipse key={i} cx={960 + Math.sin(ph * 5 + i) * 80} cy={880 - ph * 700} rx={80 + ph * 220} ry={50 + ph * 120} fill="rgba(140,120,110,0.035)" opacity={Math.sin(ph * Math.PI)} />;
				})}
				</g>
			</svg>
		</AbsoluteFill>
	);
};

/* ---------------- 08: a lone lighthouse in the fog ---------------- */
export const LighthouseScene: React.FC<SceneProps> = ({t, len}) => {
	const lx = 1420;
	const ly = 470;
	const ang = t * 0.9;
	const facing = Math.cos(ang);
	const side = Math.sin(ang);
	const beamLen = 1700;
	const spread = 70 + (1 - Math.abs(side)) * 120;
	const bx = lx - side * beamLen;
	const sea = useMemo(() => ridgePath('sea', W, 760, 20, 160, H), []);
	const pan = interpolate(t, [0, len], [0, -40], clamp);
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #05070a 0%, #0c1218 55%, #121a20 70%, #05070a 100%)'}}>
			<AbsoluteFill style={{transform: `translateX(${pan}px)`}}>
				<svg width={W + 100} height={H} style={{position: 'absolute'}}>
					<defs>
						<linearGradient id="beam" x1={lx} y1={ly} x2={bx} y2={ly} gradientUnits="userSpaceOnUse">
							<stop offset="0%" stopColor="#fff3d6" stopOpacity={0.5} />
							<stop offset="100%" stopColor="#fff3d6" stopOpacity={0} />
						</linearGradient>
					</defs>
					<polygon points={`${lx},${ly} ${bx},${ly - spread} ${bx},${ly + spread}`} fill="url(#beam)" opacity={0.35 + 0.65 * Math.max(0, facing) ** 0.5} />
					{/* rock and tower */}
					<path d="M1250,800 C1300,690 1360,650 1430,640 C1520,650 1580,700 1640,800 Z" fill="#05070a" />
					<polygon points="1385,660 1455,660 1440,500 1400,500" fill="#0b0e12" />
					<rect x={1396} y={455} width={48} height={45} fill="#0b0e12" />
					<polygon points="1390,456 1450,456 1420,420" fill="#0b0e12" />
					<rect x={1404} y={462} width={32} height={30} fill={`rgba(255,235,190,${0.6 + 0.4 * Math.max(0, facing)})`} />
					<path d={sea} fill="#04060a" transform={`translate(${-t * 4 % 160}, 0)`} />
				</svg>
			</AbsoluteFill>
			<Glow x={lx + pan} y={ly + 10} rx={160 + Math.max(0, facing) * 220} ry={120 + Math.max(0, facing) * 160} color={`rgba(255,230,180,${0.18 + 0.3 * Math.max(0, facing)})`} />
			{/* fog bands */}
			{[0, 1, 2, 3].map((i) => (
				<AbsoluteFill
					key={i}
					style={{
						background: `radial-gradient(ellipse 900px 70px at ${((t * (12 + i * 5) + i * 600) % (W + 900)) - 450}px ${600 + i * 70}px, rgba(150,165,180,0.12) 0%, transparent 100%)`,
					}}
				/>
			))}
		</AbsoluteFill>
	);
};

/* ---------------- 09: calendar pages blowing away ---------------- */
const DAYS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
export const PagesScene: React.FC<SceneProps> = ({t, len}) => {
	const every = 1.3;
	const n = Math.floor(t / every);
	const zoom = interpolate(t, [0, len], [1.0, 1.08], clamp);
	const page = (k: number) => (
		<>
			<div style={{fontFamily: 'Sans5', fontSize: 20, letterSpacing: 8, color: '#8a3b2c', marginTop: 50}}>{DAYS[k % 7]}</div>
			<div style={{fontFamily: 'Serif5', fontSize: 240, lineHeight: 1, color: '#2a2420', marginTop: 20}}>{(k % 30) + 1}</div>
			<div style={{fontFamily: 'SerifItalic5', fontSize: 30, color: '#5a5048', marginTop: 10}}>start tomorrow</div>
		</>
	);
	const card: React.CSSProperties = {position: 'absolute', left: 960 - 210, top: 250, width: 420, height: 520, background: 'linear-gradient(180deg, #e6dccb, #cbbfa9)', borderRadius: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'};
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #241a12 0%, #0a0806 55%, #030303 100%)', transform: `scale(${zoom})`}}>
			<Glow x={960} y={380} rx={700} ry={500} color="rgba(255,190,120,0.10)" />
			<AbsoluteFill style={{perspective: 1600}}>
				<div style={{...card, filter: 'brightness(0.55)'}}>{page(n + 1)}</div>
				{[0, 1, 2, 3, 4, 5].map((j) => {
					const k = n - j;
					if (k < 0) return null;
					const a = t - k * every;
					const fly = a / 5;
					const x = -fly * 1800 * (0.7 + random(`px${k}`) * 0.6);
					const y = -Math.sin(Math.min(1, fly) * Math.PI) * 200 + fly * fly * 500;
					const rx = a * (40 + random(`pr${k}`) * 60);
					const rz = -a * (20 + random(`pz${k}`) * 30);
					const peel = ramp(a, 0, 0.6, 0, 1);
					return (
						<div
							key={k}
							style={{
								...card,
								filter: `brightness(${0.55 - fly * 0.25})`,
								transformOrigin: '50% 0%',
								transform: `translate(${x * peel}px, ${y * peel}px) rotateX(${rx * peel + peel * 40}deg) rotateZ(${rz * peel}deg)`,
								opacity: Math.max(0, 1 - fly * 1.1),
							}}
						>
							{page(k)}
						</div>
					);
				})}
			</AbsoluteFill>
			<Dust t={t} count={30} color="rgba(255,215,160,0.9)" seed="pages" />
		</AbsoluteFill>
	);
};

/* ---------------- 10: a door slowly opening onto light ---------------- */
export const DoorScene: React.FC<SceneProps> = ({t, len}) => {
	const open = ramp(t, 1.5, len - 2, 0, 1);
	const angle = open * 72;
	const dx = 820;
	const dw = 280;
	const top = 300;
	const bottom = 880;
	const gap = dw * (1 - Math.cos((angle * Math.PI) / 180));
	const zoom = interpolate(t, [0, len], [1.0, 1.18], clamp);
	const spill = 0.25 + open * 0.75;
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #050403 0%, #0a0806 70%, #070504 100%)', transform: `scale(${zoom})`, transformOrigin: '50% 55%'}}>
			{/* light behind the door */}
			<svg width={W} height={H} style={{position: 'absolute'}}>
				<defs>
					<linearGradient id="doorlight" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stopColor="#ffe9c0" />
						<stop offset="100%" stopColor="#ffbf70" />
					</linearGradient>
					<linearGradient id="floorlight" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stopColor="#ffcf8a" stopOpacity={0.55} />
						<stop offset="100%" stopColor="#ffcf8a" stopOpacity={0} />
					</linearGradient>
				</defs>
				<rect x={dx - 14} y={top - 14} width={dw + 28} height={bottom - top + 14} fill="#120d09" />
				<rect x={dx} y={top} width={dw} height={bottom - top} fill="url(#doorlight)" opacity={spill} />
				{/* light on the floor */}
				<polygon points={`${dx},${bottom} ${dx + gap},${bottom} ${dx + gap * 2.6 + 200},${H} ${dx - 200},${H}`} fill="url(#floorlight)" opacity={spill} />
			</svg>
			{/* light cone into the room */}
			<AbsoluteFill style={{background: `radial-gradient(ellipse 700px 500px at ${dx + gap / 2}px 600px, rgba(255,200,130,${0.18 * spill}) 0%, transparent 100%)`}} />
			{/* the door panel, hinged on the left */}
			<AbsoluteFill style={{perspective: 1800, perspectiveOrigin: `${dx}px 590px`}}>
				<div
					style={{
						position: 'absolute',
						left: dx,
						top,
						width: dw,
						height: bottom - top,
						background: 'linear-gradient(90deg, #1a120c, #24180f)',
						transformOrigin: '0% 50%',
						transform: `rotateY(${-angle}deg)`,
						boxShadow: 'inset 0 0 0 2px rgba(0,0,0,0.5)',
					}}
				>
					<div style={{position: 'absolute', left: 30, top: 40, right: 30, height: 220, border: '2px solid rgba(0,0,0,0.35)'}} />
					<div style={{position: 'absolute', left: 30, top: 300, right: 30, bottom: 40, border: '2px solid rgba(0,0,0,0.35)'}} />
					<div style={{position: 'absolute', right: 24, top: 300, width: 14, height: 14, borderRadius: 7, background: '#8a6a3a'}} />
				</div>
			</AbsoluteFill>
			<Dust t={t} count={60} color="rgba(255,220,170,0.95)" seed="door" />
		</AbsoluteFill>
	);
};

/* ---------------- Close: mist lifting off hills at dawn ---------------- */
export const MistScene: React.FC<SceneProps> = ({t, len}) => {
	const p = ramp(t, 0, len, 0, 1);
	const hills = useMemo(() => [0, 1, 2, 3].map((i) => ridgePath(`mh${i}`, W + 200, 600 + i * 110, 160 - i * 20, 420 + i * 120, H)), []);
	const colors = ['#2a2a33', '#1d1d24', '#131217', '#08080a'];
	const sunY = interpolate(p, [0, 1], [700, 540]);
	return (
		<AbsoluteFill style={{background: `linear-gradient(180deg, #0b0d14 0%, rgb(${40 + p * 50},${34 + p * 30},${40 + p * 10}) 55%, rgb(${90 + p * 90},${60 + p * 50},${45 + p * 15}) 75%, #0a0909 100%)`}}>
			<Glow x={1100} y={sunY} rx={900} ry={420} color={`rgba(255,180,100,${0.2 + p * 0.25})`} />
			<svg width={W} height={H} style={{position: 'absolute'}}>
				<circle cx={1100} cy={sunY} r={70} fill="#ffd9a0" opacity={0.25 + p * 0.55} />
				{hills.map((d, i) => (
					<g key={i} transform={`translate(${-100 - t * (1 + i * 1.5)}, 0)`}>
						<path d={d} fill={colors[i]} />
					</g>
				))}
			</svg>
			{[0, 1, 2, 3, 4].map((i) => (
				<AbsoluteFill
					key={i}
					style={{
						background: `radial-gradient(ellipse 1100px 80px at ${((t * (8 + i * 4) + i * 500) % (W + 1100)) - 550}px ${640 + i * 80 - p * 60}px, rgba(220,200,190,${0.14 * (1 - p * 0.5)}) 0%, transparent 100%)`,
					}}
				/>
			))}
			<Dust t={t} count={40} color="rgba(255,225,180,0.9)" seed="mist" />
		</AbsoluteFill>
	);
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
	drip: DripScene,
	screen: ScreenScene,
	lanterns: LanternScene,
	threads: ThreadsScene,
	storm: StormScene,
	moon: MoonScene,
	coins: CoinsScene,
	embers: EmbersScene,
	lighthouse: LighthouseScene,
	pages: PagesScene,
	door: DoorScene,
	mist: MistScene,
};
