// Lesson 2 (know yourself) + Lesson 3 (choose your battles)
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {useCues} from '../cues';
import {R, Txt, Mark, Arrow, Pop, Fade, INK, ACCENT, BLUE, RED, GREY, GREEN, YELLOW, TITLE, PAPER} from '../draw';
import {Stick, P, HERO, poseAt} from '../stick';
import {Bubble, Ground, Clock, Notebook, Check, Heart, Flag, Phone, Sun, Moon, G} from '../props';
import {Banner, Scroll, Seal, Mirror as MirrorProp, Battery, SUNTZU, SOLDIER, WOOD, SILK} from '../props2';
import {Sfx} from '../Main';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const KnowQuote: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const rows: [number, string, string, string][] = [
		[W(1, 'know'), 'know the enemy + know yourself', 'win 100 battles', GREEN],
		[W(2, 'yourself'), 'know only yourself', 'win one, lose one', '#b88a1e'],
		[W(3, 'neither'), 'know neither', 'lose every battle', RED],
	];
	return (
		<g>
			<Stick x={230} y={820} s={0.9} pose={P.present} look={SUNTZU} face="calm" at={0} seed={41} />
			<Ground y={820} at={0} x1={60} x2={460} />
			<Txt x={1060} y={170} at={W(0, 'famous')} size={64} font={TITLE} weight={700} color={GREY}>the most famous line</Txt>
			{/* a hundred banners */}
			<Fade at={W(1, 'hundred') - 6} out={L(2) - 4}>
				{Array.from({length: 40}).map((_, i) => (
					<g key={i} opacity={f > W(1, 'hundred') + i * 0.6 ? 1 : 0}>
						<line x1={620 + (i % 20) * 58} y1={560 + Math.floor(i / 20) * 120} x2={620 + (i % 20) * 58} y2={480 + Math.floor(i / 20) * 120} stroke={WOOD} strokeWidth={4} />
						<path d={`M${622 + (i % 20) * 58} ${480 + Math.floor(i / 20) * 120} l34 6 l0 26 l-34 -4 Z`} fill={i % 3 ? ACCENT : BLUE} stroke={INK} strokeWidth={2} />
					</g>
				))}
				<Txt x={1180} y={820} at={W(1, 'fear')} size={54} color={GREEN}>no fear of the result</Txt>
			</Fade>
			{/* the three outcomes */}
			{rows.map(([at, a, b, c], i) => (
				<g key={i} opacity={f > L(2) - 4 || i === 0 ? 1 : 0}>
					<Txt x={540} y={320 + i * 170} at={Math.max(at, i === 0 ? L(2) - 4 : at)} size={50} anchor="start">{a}</Txt>
					<Arrow x1={1240} y1={305 + i * 170} x2={1340} y2={305 + i * 170} at={Math.max(at, i === 0 ? L(2) - 4 : at) + 8} color={c} seed={10 + i * 3} />
					<Txt x={1380} y={320 + i * 170} at={Math.max(at, i === 0 ? L(2) - 4 : at) + 14} size={56} anchor="start" color={c} font={TITLE} weight={700}>{b}</Txt>
				</g>
			))}
			<Sfx at={W(2, 'yourself')} n="pop" v={0.25} />
			<Sfx at={W(3, 'neither')} n="thud" v={0.3} />
			<Mark type="box" x={530} y={270} w={1300} h={70} at={W(3, 'every') + 6} color={GREEN} out={out} />
			<Seal x={1760} y={150} at={W(3, 'every') + 10} text="2" size={90} />
		</g>
	);
};

export const MirrorScene: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const pB = L(2) - 6;
	const pC = L(4) - 6;
	// energy over a day: x from 300..1600
	const energy = (t: number) => 0.55 + 0.35 * Math.exp(-((t - 0.18) ** 2) / 0.012) - 0.25 * Math.exp(-((t - 0.55) ** 2) / 0.01) + 0.1 * Math.exp(-((t - 0.72) ** 2) / 0.01) - 0.35 * Math.exp(-((t - 0.95) ** 2) / 0.006);
	const pts: [number, number][] = Array.from({length: 27}).map((_, i) => [300 + (i / 26) * 1300, 760 - energy(i / 26) * 460]);
	return (
		<g>
			<Fade at={0} out={pB}>
				<Ground y={860} at={0} />
				<MirrorProp x={1150} y={860} at={0} s={1.15} />
				<Stick x={620} y={860} s={1} pose={P.stand} look={HERO} face="flat" at={0} />
				{/* reflection: the enemy */}
				<g opacity={0.75}><Stick x={1150} y={760} s={0.62} pose={P.stand} look={{...HERO, color: '#5a5650'}} face="flat" dir={-1} at={4} seed={20} /></g>
				<Txt x={620} y={250} at={W(0, 'enemy')} size={64} font={TITLE} weight={700} color={RED}>the enemy?</Txt>
				{([['scrolling', 'late night scrolling', 1520, 320], ['excuse', 'the "reasonable" excuse', 1560, 470], ['monday', '"I\'ll start Monday"', 1520, 620]] as const).map(([w, t, x, y], i) => (
					<g key={w}>
						<Txt x={x} y={y} at={W(1, w)} size={46} color={RED}>{t}</Txt>
						<Arrow x1={x - 150} y1={y + 10} x2={1270} y2={500 + i * 50} at={W(1, w) + 6} color={RED} seed={30 + i * 3} />
						<Sfx at={W(1, w)} n="pop" v={0.25} />
					</g>
				))}
				<Txt x={620} y={340} at={W(1, 'person') - 2} size={48} color={GREY}>not a person</Txt>
			</Fade>
			{/* when you are strong / weak */}
			<Fade at={pB} out={pC}>
				<R s={{t: 'lin', pts: [[300, 200], [300, 780], [1640, 780]]}} o={{sw: 5}} at={pB} dur={14} seed={40} />
				<Txt x={240} y={480} at={pB + 4} size={44} rot={-90}>energy</Txt>
				<Txt x={960} y={850} at={pB + 6} size={44}>your day</Txt>
				<R s={{t: 'curve', pts}} o={{sw: 6, stroke: BLUE}} at={W(2, 'strong') - 6} dur={40} seed={41} />
				<Txt x={530} y={240} at={W(2, 'strong')} size={50} color={GREEN}>strong</Txt>
				<Txt x={1530} y={540} at={W(2, 'weak')} size={50} color={RED}>weak</Txt>
				<Sun x={530} y={140} r={36} at={W(3, 'morning')} />
				<Txt x={700} y={150} at={W(3, 'morning')} size={44} color={GREEN}>sharpest</Txt>
				{(['tired', 'hungry', 'phone'] as const).map((w, i) => (
					<g key={w}>
						<Pop at={W(3, w)} x={[1010, 1220, 1540][i]} y={[690, 520, 860 - 140][i]}>
							<circle r={14} fill={RED} />
						</Pop>
						<Txt x={[1010, 1200, 1620][i]} y={[760, 470, 650][i]} at={W(3, w)} size={42} color={RED}>{w === 'phone' ? 'alone with phone' : w}</Txt>
						<Sfx at={W(3, w)} n="tick" v={0.3} />
					</g>
				))}
			</Fade>
			{/* study yourself like a map */}
			<Fade at={pC} out={out}>
				<Stick x={470} y={840} s={0.95} pose={P.write} look={HERO} face="calm" at={pC} />
				<Notebook x={980} y={520} s={0.85} at={W(4, 'write') - 6} w={620} h={600} />
				<Txt x={980} y={330} at={W(4, 'patterns')} size={52} font={TITLE} weight={700}>my patterns</Txt>
				{['strong: 7 - 10 am', 'weak: after 10 pm', 'trigger: phone in bed'].map((t, i) => (
					<Txt key={t} x={740} y={430 + i * 90} at={W(4, 'patterns') + 12 + i * 14} size={42} anchor="start">{t}</Txt>
				))}
				<Sfx at={W(4, 'patterns')} n="pencil" v={0.3} />
				<Txt x={1560} y={260} at={W(4, 'general')} size={54} color={ACCENT} font={TITLE} weight={700}>study yourself</Txt>
				<Txt x={1560} y={330} at={W(4, 'map')} size={46} color={GREY}>like a map</Txt>
				<G x={1560} y={540} s={0.9}>
					<R s={{t: 'rect', a: [-160, -110, 320, 220]}} o={{sw: 4, fill: SILK, fillStyle: 'solid'}} at={W(4, 'map')} dur={10} seed={60} />
					<R s={{t: 'curve', pts: [[-130, 60], [-40, -20], [40, 40], [130, -60]]}} o={{sw: 4, stroke: ACCENT}} at={W(4, 'map') + 8} dur={12} seed={61} />
					<Txt x={130} y={-50} at={W(4, 'map') + 18} size={40} color={ACCENT}>x</Txt>
				</G>
			</Fade>
		</g>
	);
};

export const Battles: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const pB = L(2) - 6;
	const drains: [number, string][] = [[W(4, 'argument'), 'online argument'], [W(4, 'driver'), 'rude driver'], [W(4, 'proving'), 'proving a point']];
	const lvl = 1 - drains.filter(([t]) => f > t).length * 0.27 - (f > W(4, 'proving') ? interpolate(f, [W(4, 'proving'), W(4, 'mind')], [0, 0.08], clamp) : 0);
	return (
		<g>
			<Fade at={0} out={pB}>
				<Scroll x={960} y={240} w={1500} h={220} at={0}>
					<text x={0} y={-10} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={58} fill={INK}>"He will win who knows when to fight,</text>
					<text x={0} y={60} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={58} fill={INK}>and when not to fight."</text>
				</Scroll>
				<Ground y={820} at={L(1) - 6} />
				{[0, 1, 2, 3, 4].map((i) => <Stick key={i} x={300 + i * 110} y={820} s={0.5} pose={P.stand} look={SOLDIER} face="flat" at={W(1, 'soldiers') + i * 2} seed={10 + i} />)}
				<Txt x={520} y={900} at={W(1, 'soldiers')} size={44}>limited soldiers</Txt>
				{[0, 1, 2].map((i) => <R key={i} s={{t: 'ellipse', a: [920 + i * 70, 780 - (i === 1 ? 30 : 0), 90, 100]}} o={{sw: 4, fill: '#d9c27a', fillStyle: 'hachure', gap: 8}} at={W(1, 'food') + i * 3} dur={8} seed={20 + i} />)}
				<Txt x={990} y={900} at={W(1, 'food')} size={44}>limited food</Txt>
				<Clock x={1400} y={740} s={0.6} at={W(1, 'time')} spin={4} />
				<Txt x={1400} y={900} at={W(1, 'time')} size={44}>limited time</Txt>
				<Txt x={1700} y={760} at={W(1, 'you')} size={76} font={TITLE} weight={700} color={ACCENT}>so do you</Txt>
			</Fade>
			<Fade at={pB} out={out}>
				<Ground y={860} at={pB} x1={100} x2={700} />
				<Stick x={380} y={860} s={1} pose={f > W(4, 'proving') ? P.slump : P.stand} look={HERO} face={f > W(4, 'argument') ? 'worry' : 'calm'} at={pB} />
				<Battery x={1100} y={260} s={1.1} at={W(2, 'energy') - 4} level={lvl} />
				{(['energy', 'attention', 'patience'] as const).map((w, i) => (
					<Txt key={w} x={1430 + (i - 1) * 0} y={200 + i * 60} at={W(2, w)} size={46} anchor="start" color={GREY}>{w}</Txt>
				))}
				<Txt x={1100} y={120} at={W(3, 'matter') - 4} size={52} color={RED} font={TITLE} weight={700}>battles that don't matter</Txt>
				{drains.map(([t, label], i) => (
					<g key={label}>
						<Pop at={t} x={760 + i * 400} y={620}>
							<R s={{t: 'rect', a: [-170, -70, 340, 140]}} o={{sw: 4, fill: '#fffaf0', fillStyle: 'solid'}} at={t} dur={8} seed={40 + i} />
						</Pop>
						<Txt x={760 + i * 400} y={636} at={t + 2} size={44} color={RED}>{label}</Txt>
						<Arrow x1={760 + i * 400} y1={540} x2={1000 + (i - 1) * 60} y2={340} at={t + 6} color={RED} seed={50 + i * 3} bend={0.1} />
						<Sfx at={t} n="thud" v={0.25} />
					</g>
				))}
				<Phone x={680} y={790} s={0.35} at={W(4, 'argument')} rot={10} />
			</Fade>
		</g>
	);
};

export const LongWar: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const pB = L(3) - 6;
	const drain = interpolate(f, [L(2), L(2) + 150], [1, 0.12], clamp);
	return (
		<g>
			<Fade at={0} out={pB}>
				<Txt x={960} y={170} at={W(0, 'country')} size={60} font={TITLE} weight={700}>"No country has ever benefited</Txt>
				<Txt x={960} y={250} at={W(0, 'long')} size={60} font={TITLE} weight={700}>from a long war."</Txt>
				{/* three long wars: tug of war ropes */}
				{(['grudges', 'comparison', 'old'] as const).map((w, i) => {
					const y = 420 + i * 150;
					const sway = Math.sin(f / 10 + i) * 14;
					return (
						<g key={w} opacity={f > W(1, w) - 4 ? 1 : 0}>
							<Stick x={420 + sway} y={y + 60} s={0.45} pose={{...P.carry, lean: -20, a1: [80, 10], a2: [70, 20]}} look={HERO} face="worry" at={W(1, w) - 4} seed={10 + i} />
							<R s={{t: 'line', a: [450, y - 10, 1330, y - 10]}} o={{sw: 4, stroke: WOOD}} at={W(1, w)} dur={10} seed={20 + i} />
							<Stick x={1360 - sway} y={y + 60} s={0.45} pose={{...P.carry, lean: -20, a1: [80, 10], a2: [70, 20]}} look={{color: GREY}} face="flat" dir={-1} at={W(1, w) - 4} seed={30 + i} />
							<Txt x={890} y={y - 30} at={W(1, w)} size={46} color={RED}>{['grudges', 'endless comparison', 'an old argument'][i]}</Txt>
							<Sfx at={W(1, w)} n="pop" v={0.22} />
						</g>
					);
				})}
				<Battery x={1660} y={560} s={0.8} at={L(2) - 4} level={drain} />
				<Txt x={1660} y={460} at={W(2, 'supplies')} size={46}>your supplies</Txt>
			</Fade>
			<Fade at={pB} out={out}>
				{(['health', 'goals', 'people'] as const).map((w, i) => (
					<g key={w}>
						<Pop at={W(3, w)} x={480 + i * 480} y={380}>
							{i === 0 && <g><rect x={-26} y={-80} width={52} height={160} fill={GREEN} /><rect x={-80} y={-26} width={160} height={52} fill={GREEN} /></g>}
							{i === 1 && <Flag x={0} y={90} at={W(3, w)} s={0.9} color={ACCENT} />}
							{i === 2 && <Heart x={0} y={0} at={W(3, w)} s={1.2} />}
						</Pop>
						<Txt x={480 + i * 480} y={560} at={W(3, w)} size={54}>{['your health', 'your goals', 'the people you love'][i]}</Txt>
						<Sfx at={W(3, w)} n="ding" v={0.22} />
					</g>
				))}
				<Stick x={300} y={880} s={0.7} pose={{...P.point, a1: [150, -20]}} look={HERO} face="calm" at={L(4) - 4} />
				<Bubble x={470} y={680} w={160} h={90} at={W(4, 'no') - 2} seed={70} />
				<Txt x={470} y={696} at={W(4, 'no')} size={50} color={RED}>no.</Txt>
				<Txt x={960} y={780} at={W(4, 'weakness')} size={58} color={GREY}>not weakness</Txt>
				<Txt x={1420} y={800} at={W(4, 'strategy')} size={84} font={TITLE} weight={700} color={ACCENT}>strategy</Txt>
				<Seal x={1720} y={720} at={W(4, 'strategy') + 8} text="3" size={90} />
				<Sfx at={W(4, 'strategy') + 8} n="thud" v={0.3} />
			</Fade>
		</g>
	);
};


export {Banner, YELLOW, PAPER, Moon, poseAt, BLUE};
