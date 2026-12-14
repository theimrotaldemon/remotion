// Lesson 4 (make yourself unbeatable) + Lesson 5 (be like water)
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {useCues} from '../cues';
import {R, Txt, Mark, Arrow, Pop, Fade, INK, ACCENT, BLUE, RED, GREY, GREEN, YELLOW, TITLE, PAPER} from '../draw';
import {Stick, P, HERO, poseAt, walk} from '../stick';
import {Bubble, Ground, Clock, Check, Heart, Flag, Moon, Coin, Star, Briefcase, G} from '../props';
import {Wall, Rock, Scroll, Seal, Book, SUNTZU, SOLDIER} from '../props2';
import {Sfx} from '../Main';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Fortress: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const rows = interpolate(f, [W(0, 'first'), W(0, 'defeat') + 10], [0, 5], clamp);
	const pB = L(2) - 4;
	return (
		<g>
			<Fade at={0} out={pB}>
				<Ground y={840} at={0} />
				<Txt x={960} y={160} at={W(0, 'good')} size={60} font={TITLE} weight={700}>"First, put yourself beyond</Txt>
				<Txt x={960} y={235} at={W(0, 'possibility')} size={60} font={TITLE} weight={700}>the possibility of defeat."</Txt>
				<Wall x={960} y={840} w={620} rows={rows} at={W(0, 'first')} />
				<Stick x={960} y={840 - 5 * 46} s={0.7} pose={f > L(1) ? P.sit : P.stand} look={SOLDIER} face="calm" at={W(0, 'defeat') + 6} seed={20} />
				<Clock x={1500} y={600} s={0.6} at={W(1, 'waited')} spin={2} />
				<Txt x={1500} y={720} at={W(1, 'opportunity')} size={50} color={GREY}>...and wait</Txt>
				<Sfx at={W(0, 'defeat')} n="thud" v={0.3} />
			</Fade>
			<Fade at={pB} out={out}>
				<R s={{t: 'line', a: [960, 300, 962, 860]}} o={{sw: 4, stroke: GREY}} at={pB} dur={14} seed={30} />
				<Txt x={500} y={240} at={W(2, 'protecting')} size={56} font={TITLE} weight={700} color={GREEN}>in your hands</Txt>
				<Txt x={1420} y={240} at={W(2, 'opportunity')} size={56} font={TITLE} weight={700} color={BLUE}>not in your control</Txt>
				<Wall x={500} y={800} w={380} rows={interpolate(f, [W(2, 'hands'), W(2, 'hands') + 40], [0, 4], clamp)} at={W(2, 'hands')} seed={40} />
				<Stick x={230} y={800} s={0.75} pose={P.hold} look={HERO} face="calm" at={W(2, 'protecting')} />
				{/* job opening and luck on the right */}
				<Briefcase x={1250} y={520} s={0.8} at={W(3, 'job')} />
				<Txt x={1250} y={640} at={W(3, 'job')} size={44}>the right job</Txt>
				<Star x={1600} y={480} s={1.6} at={W(3, 'luck')} />
				<Txt x={1600} y={640} at={W(3, 'luck')} size={44}>luck</Txt>
				<Txt x={1420} y={340} at={W(3, 'control')} size={74} font={TITLE} weight={700} color={GREY}>?</Txt>
				<Sfx at={W(3, 'job')} n="pop" v={0.25} />
				<Sfx at={W(3, 'luck')} n="pop" v={0.25} />
				<Pop at={W(4, 'ready')} x={500} y={420}>
					<rect x={-130} y={-50} width={260} height={90} rx={14} fill={GREEN} />
					<text y={22} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={64} fill={PAPER}>ready</text>
				</Pop>
				<Sfx at={W(4, 'ready')} n="ding" v={0.3} />
			</Fade>
		</g>
	);
};

export const Foundations: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const storm = W(4, 'middle') - 6;
	const items: [number, string, React.ReactNode][] = [
		[W(1, 'sleep'), 'sleep', <Moon x={0} y={-10} at={W(1, 'sleep')} s={0.55} />],
		[W(2, 'savings'), 'savings', <Coin x={0} y={-10} at={W(2, 'savings')} s={0.7} />],
		[W(3, 'health'), 'health', <Heart x={0} y={-10} at={W(3, 'health')} s={0.6} />],
		[W(3, 'skills'), 'skills', <Book x={0} y={-10} at={W(3, 'skills')} s={0.4} color={BLUE} />],
		[W(3, 'people'), 'people', <Stick x={0} y={40} s={0.28} pose={P.wave} face="smile" at={W(3, 'people')} seed={9} />],
	];
	return (
		<g>
			<Txt x={960} y={170} at={W(0, 'boring')} size={64} font={TITLE} weight={700} color={GREY} out={storm - 4}>boring... on purpose</Txt>
			<Ground y={880} at={0} />
			{items.map(([at, lab, icon], i) => {
				const x = 380 + i * 290;
				const h = 250;
				return (
					<g key={lab}>
						<R s={{t: 'rect', a: [x - 130, 880 - h, 260, h]}} o={{sw: 5, fill: '#c9a27a', fillStyle: 'hachure', gap: 11}} at={at} dur={12} seed={10 + i} />
						<G x={x} y={880 - h / 2 - 20}>{icon}</G>
						<Txt x={x} y={860} at={at + 4} size={44}>{lab}</Txt>
						<Sfx at={at} n="thud" v={0.25} />
					</g>
				);
			})}
			<Txt x={960} y={330} at={W(4, 'walls')} size={74} font={TITLE} weight={700} color={ACCENT}>these are your walls</Txt>
			<Txt x={960} y={420} at={W(4, 'peaceful')} size={50} color={GREEN}>build them in peaceful times</Txt>
			{/* storm */}
			<Fade at={storm} out={out}>
				{[0, 1, 2].map((i) => (
					<R key={i} s={{t: 'path', d: 'M-90 10 Q-110 -30 -60 -40 Q-50 -80 0 -70 Q50 -90 70 -44 Q120 -30 96 10 Z'}} o={{sw: 4, fill: '#6f6a63', fillStyle: 'hachure', gap: 7, stroke: '#4a4640'}} at={storm + i * 4} dur={10} seed={40 + i} />
				)).map((el, i) => <g key={i} transform={`translate(${600 + i * 360} ${120 + (i % 2) * 30})`}>{el}</g>)}
				{f > storm + 8 && Array.from({length: 30}).map((_, i) => {
					const x = 520 + ((i * 97) % 900);
					const y = 180 + ((f * 18 + i * 53) % 420);
					return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 30} stroke={BLUE} strokeWidth={3} opacity={0.6} />;
				})}
				<Txt x={1620} y={520} at={storm + 10} size={46} color={GREY}>the storm</Txt>
			</Fade>
			<Seal x={1760} y={190} at={W(4, 'storm')} text="4" size={90} />
		</g>
	);
};

// flowing river lines from x0..x1 around a rock at (rx, ry)
const River: React.FC<{at: number; rockX: number; carve: number; out?: number}> = ({at, rockX, carve, out}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const op = interpolate(f, [at, at + 20], [0, 1], clamp) * (out === undefined ? 1 : interpolate(f, [out, out + 10], [1, 0], clamp));
	const lines = [0, 1, 2, 3, 4, 5, 6];
	return (
		<g opacity={op}>
			<path d="M0 520 C400 500 600 470 960 480 C1300 490 1500 470 1920 500 L1920 760 C1500 780 1300 790 960 800 C600 800 400 770 0 760 Z" fill="#cfe3f2" />
			{lines.map((i) => {
				const y = 520 + i * 38;
				const dy = (yy: number) => {
					const d = yy - 640;
					return Math.abs(d) < 90 ? (d >= 0 ? 90 - d : -(90 + d)) * 0.9 : 0;
				};
				let d = '';
				for (let x = -40; x <= 1960; x += 40) {
					const bump = Math.exp(-((x - rockX) ** 2) / 26000) * dy(y);
					const yy = y + bump + Math.sin(x / 70 + f / 8 + i) * 4;
					d += (x === -40 ? 'M' : 'L') + x + ' ' + yy.toFixed(1);
				}
				const dash = 60 + i * 7;
				return <path key={i} d={d} stroke={BLUE} strokeWidth={4} fill="none" strokeDasharray={`${dash} ${dash * 0.6}`} strokeDashoffset={-f * 6} strokeLinecap="round" opacity={0.8} />;
			})}
			{carve > 0 && <path d={`M${rockX - 30} 640 Q${rockX} ${640 - 20 * carve} ${rockX + 30} 640`} stroke={BLUE} strokeWidth={5} fill="none" />}
		</g>
	);
};

export const Water: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const carve = interpolate(f, [W(2, 'carves'), W(2, 'stone') + 20], [0, 1], clamp);
	return (
		<g>
			<River at={0} rockX={960} carve={carve} />
			<g transform={`translate(0 ${carve * 6})`}>
				<Rock x={960} y={710} w={220 - carve * 50} h={150 - carve * 60} at={W(1, 'ground') - 10} />
			</g>
			{carve > 0.2 && <Txt x={960} y={860} at={W(2, 'carves')} size={46} color={GREY}>{`years later: ${carve > 0.9 ? 'a groove' : '...'}`}</Txt>}
			<Txt x={960} y={180} at={W(0, 'water')} size={72} font={TITLE} weight={700} color={BLUE} out={L(3) - 8}>be like water</Txt>
			<Txt x={960} y={410} at={W(2, 'fight')} size={52} color={GREY} out={L(3) - 4}>doesn't fight the rock</Txt>
			<Arrow x1={760} y1={540} x2={1170} y2={540} at={W(2, 'around')} color={BLUE} bend={-0.18} seed={9} out={L(3) - 4} />
			<Sfx at={0} n="whoosh" v={0.2} />
			<Fade at={L(3) - 4} out={out}>
				<Scroll x={960} y={300} w={1560} h={220} at={L(3) - 4}>
					<text x={0} y={-10} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={56} fill={INK}>"Just as water retains no constant shape,</text>
					<text x={0} y={60} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={56} fill={INK}>so in war there are no constant conditions."</text>
				</Scroll>
			</Fade>
		</g>
	);
};

export const Adapt: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const pB = L(2) - 6;
	const fall = (t: number) => interpolate(f, [t, t + 12], [-300, 0], clamp);
	const rigidX = interpolate(f, [L(1), L(1) + 30], [380, 700], clamp);
	const crack = f > W(1, 'breaks');
	const flexT = interpolate(f, [W(3, 'another'), W(3, 'another') + 70], [0, 1], clamp);
	// a path around the rock for the flexible walker
	const path = (t: number): [number, number] => {
		const x = 300 + t * 1200;
		const y = 820 - Math.exp(-((x - 900) ** 2) / 30000) * 240;
		return [x, y];
	};
	const [wx, wy] = path(flexT);
	return (
		<g>
			<Fade at={0} out={pB}>
				<Ground y={820} at={0} />
				<Flag x={1650} y={820} at={2} s={0.9} />
				<R s={{t: 'line', a: [380, 760, 1600, 760]}} o={{sw: 4, stroke: GREY}} at={6} dur={24} seed={2} />
				<Txt x={480} y={730} at={10} size={44} color={GREY}>the plan</Txt>
				{(['job', 'plan', 'counted'] as const).map((w, i) => (
					<g key={w} transform={`translate(0 ${fall(W(0, w, w === 'plan' ? 1 : 0))})`}>
						<Rock x={820 + i * 220} y={820} w={170} h={120 + i * 20} at={W(0, w, w === 'plan' ? 1 : 0)} seed={10 + i} />
						<Txt x={820 + i * 220} y={660 - i * 20} at={W(0, w, w === 'plan' ? 1 : 0)} size={38} color={RED}>{['lost job', 'plan fell apart', 'gone'][i]}</Txt>
						<Sfx at={W(0, w, w === 'plan' ? 1 : 0) + 10} n="thud" v={0.3} />
					</g>
				))}
				{f > L(1) - 4 && <Stick x={rigidX} y={820} s={0.7} pose={crack ? {...P.slump, lean: 40} : {...P.carry, lean: 30, a1: [90, 0], a2: [80, 10]}} look={HERO} face={crack ? 'sad' : 'worry'} at={L(1) - 4} rot={crack ? -12 : 0} />}
				{crack && <Txt x={rigidX + 40} y={560} at={W(1, 'breaks')} size={60} color={RED} font={TITLE} weight={700}>crack</Txt>}
				<Txt x={600} y={200} at={W(1, 'rigid')} size={56} color={RED}>rigid: same push, every time</Txt>
			</Fade>
			<Fade at={pB} out={L(3) - 6}>
				<Scroll x={960} y={420} w={1500} h={220} at={pB}>
					<text x={0} y={-10} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={58} fill={INK}>"Do not repeat the tactics</text>
					<text x={0} y={60} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={58} fill={INK}>which have gained you one victory."</text>
				</Scroll>
			</Fade>
			<Fade at={L(3) - 6} out={out}>
				<Ground y={820} at={L(3) - 6} />
				<Rock x={900} y={820} w={260} h={190} at={L(3) - 4} seed={30} />
				<Flag x={1650} y={820} at={L(3) - 2} s={0.9} />
				<R s={{t: 'curve', pts: Array.from({length: 11}).map((_, i) => path(i / 10))}} o={{sw: 4, stroke: GREEN}} at={W(3, 'another') - 6} dur={30} seed={31} opacity={0.6} />
				<R s={{t: 'curve', pts: [[300, 800], [600, 880], [900, 900], [1200, 880], [1600, 800]]}} o={{sw: 4, stroke: BLUE}} at={W(3, 'adjust')} dur={24} seed={32} opacity={0.5} />
				<Stick x={wx} y={wy} s={0.55} pose={flexT > 0 && flexT < 1 ? walk(f, 1.3) : P.cheer} look={HERO} face="smile" at={L(3) - 4} />
				{(['curious', 'adjust', 'another'] as const).map((w, i) => (
					<Txt key={w} x={420 + i * 300} y={200 + i * 60} at={W(3, w)} size={56} font={TITLE} weight={700} color={[BLUE, GREEN, ACCENT][i]} rot={-4 + i * 3} out={L(4) - 6}>{['stay curious', 'adjust', 'try another path'][i]}</Txt>
				))}
				<Txt x={1480} y={600} at={W(4, 'firm')} size={52} color={INK}>firm about where</Txt>
				<Txt x={900} y={960 - 80} at={W(4, 'flexible')} size={52} color={GREEN} out={out}>flexible about how</Txt>
				<Seal x={1760} y={200} at={W(4, 'there')} text="5" size={90} />
				<Sfx at={W(4, 'there')} n="thud" v={0.3} />
			</Fade>
		</g>
	);
};

export {Bubble, Check, Mark, YELLOW, SUNTZU, poseAt, INK};
