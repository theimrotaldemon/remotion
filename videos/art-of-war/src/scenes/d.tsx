// Lesson 6 (win without fighting) + Lesson 7 (move quietly) + close
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {useCues} from '../cues';
import {R, Txt, Mark, Arrow, Pop, Fade, INK, ACCENT, BLUE, RED, GREY, GREEN, YELLOW, TITLE, PAPER} from '../draw';
import {Stick, P, HERO, poseAt, walk, run} from '../stick';
import {Bubble, Ground, Clock, Check, Heart, Flag, Moon, Sun, Phone, Bed, Star, Notebook, G} from '../props';
import {Banner, Scroll, Seal, Book, Cookies, Battery, Bolt, Alarm, Wall, SUNTZU, SOLDIER, WOOD} from '../props2';
import {Sfx} from '../Main';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const NoFight: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const leave = W(2, 'without');
	const away = interpolate(f, [leave, leave + 60], [0, 1], clamp);
	return (
		<g>
			<Ground y={860} at={0} x1={100} x2={420} out={L(2) - 6} />
			<Stick x={250} y={860} s={0.9} pose={f > L(1) ? P.think : {...P.shrug, head: -10}} look={HERO} face="open" at={0} out={L(2) - 6} />
			<Txt x={960} y={170} at={W(0, 'surprises')} size={60} font={TITLE} weight={700} color={GREY} out={L(2) - 6}>the surprising part</Txt>
			{/* tally of wins */}
			<Fade at={L(1) - 4} out={L(2) - 6}>
				{Array.from({length: 5}).map((_, k) => (
					<g key={k}>
						{[0, 1, 2, 3].map((j) => <R key={j} s={{t: 'line', a: [420 + k * 230 + j * 30, 600, 420 + k * 230 + j * 30, 720]}} o={{sw: 5}} at={W(1, 'winning') + k * 6 + j} dur={4} seed={k * 10 + j} />)}
						<R s={{t: 'line', a: [400 + k * 230, 700, 530 + k * 230, 620]}} o={{sw: 5, stroke: ACCENT}} at={W(1, 'winning') + k * 6 + 5} dur={4} seed={k * 10 + 9} />
					</g>
				))}
				<Txt x={960} y={820} at={W(1, 'every')} size={50}>winning every battle</Txt>
				<Txt x={960} y={890} at={W(1, 'highest')} size={50} color={RED}>is not the highest skill</Txt>
			</Fade>
			{/* two armies: the other one stands down */}
			<Fade at={L(2) - 6} out={out}>
				<Ground y={820} at={L(2) - 6} />
				{[0, 1, 2, 3].map((i) => <Stick key={i} x={240 + i * 120} y={820} s={0.55} pose={P.stand} look={SOLDIER} face="calm" at={L(2) - 4 + i * 2} seed={10 + i} />)}
				<Banner x={150} y={820} at={L(2) - 4} s={0.9} color={ACCENT} />
				{[0, 1, 2, 3].map((i) => (
					<Stick key={i} x={1680 - i * 120 + away * 600} y={820} s={0.55} pose={away > 0 ? walk(f + i * 7) : P.stand} look={{...SOLDIER, robe: '#5b6f8a'}} face={away > 0 ? 'flat' : 'worry'} dir={away > 0 ? 1 : -1} at={L(2) - 4 + i * 2} seed={20 + i} />
				))}
				<g opacity={1 - away}><Banner x={1800} y={820} at={L(2) - 4} s={0.9} color={BLUE} /></g>
				<Txt x={960} y={220} at={W(2, 'supreme')} size={70} font={TITLE} weight={700} color={ACCENT}>supreme excellence</Txt>
				<Txt x={960} y={310} at={W(2, 'breaking')} size={54}>break their resistance</Txt>
				<Txt x={960} y={390} at={leave} size={66} font={TITLE} weight={700} color={GREEN}>without fighting at all</Txt>
				<Sfx at={leave} n="whoosh" v={0.25} />
			</Fade>
		</g>
	);
};

export const Environment: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const pB = L(3) - 6;
	const will = interpolate(f, [L(1) + 10, W(1, 'out') + 6], [1, 0.08], clamp);
	return (
		<g>
			<Fade at={0} out={pB}>
				<Ground y={820} at={0} />
				<Stick x={600} y={820} s={0.95} pose={f > L(1) ? {...P.carry, lean: 26, a1: [95, -10], a2: [85, 0]} : P.think} look={HERO} face={f > L(1) ? 'worry' : 'calm'} at={0} rot={f > L(1) ? Math.sin(f / 3) * 1.5 : 0} />
				<Cookies x={960} y={820} s={1.1} at={W(1, 'cravings')} />
				<Battery x={760} y={280} s={0.9} at={W(1, 'willpower') - 4} level={will} />
				<Txt x={760} y={180} at={W(1, 'willpower')} size={50}>willpower</Txt>
				<Txt x={760} y={410} at={W(1, 'out')} size={50} color={RED}>runs out</Txt>
				<Stick x={1500} y={820} s={0.9} pose={P.present} look={SUNTZU} face="calm" at={L(2) - 4} seed={41} />
				<Bubble x={1480} y={420} w={420} h={130} at={W(2, 'smarter')} seed={30} />
				<Txt x={1480} y={436} at={W(2, 'smarter') + 4} size={44}>why fight this one?</Txt>
			</Fade>
			<Fade at={pB} out={out}>
				{/* three designed rooms */}
				{[0, 1, 2].map((i) => (
					<R key={i} s={{t: 'rect', a: [140 + i * 570, 240, 500, 520]}} o={{sw: 5, fill: '#fffaf0', fillStyle: 'solid'}} at={[L(3), L(4), L(5)][i] - 4} dur={12} seed={40 + i} />
				))}
				{/* 1 no junk food */}
				<Cookies x={390} y={600} s={1} at={L(3)} out={W(3, 'house') + 6} />
				<Mark type="cross" x={290} y={400} w={200} h={220} at={W(3, 'keep')} color={RED} />
				<Txt x={390} y={700} at={W(3, 'resist')} size={46} color={GREEN}>nothing to resist</Txt>
				<Txt x={390} y={210} at={L(3)} size={46}>the kitchen</Txt>
				{/* 2 phone in another room */}
				<R s={{t: 'line', a: [960, 240, 960, 760]}} o={{sw: 5}} at={W(4, 'another')} dur={8} seed={50} />
				<Phone x={1110} y={600} s={0.45} at={W(4, 'phone')} />
				<Stick x={830} y={740} s={0.55} pose={P.relaxed} look={HERO} face="smile" at={W(4, 'room')} />
				<Txt x={960} y={210} at={L(4)} size={46}>another room</Txt>
				{/* 3 book on the pillow */}
				<Bed x={1530} y={700} s={0.6} at={L(5)} />
				<Book x={1400} y={640} s={0.4} at={W(5, 'pillow')} color={ACCENT} rot={-80} />
				<Txt x={1530} y={210} at={L(5)} size={46}>the bedroom</Txt>
				<Txt x={1530} y={460} at={W(5, 'easy')} size={46} color={GREEN}>the easy choice</Txt>
				{[W(3, 'resist'), W(4, 'scroll'), W(5, 'easy')].map((t, i) => <Check key={i} x={390 + i * 570} y={320} s={1.4} at={t + 6} />)}
				{[W(3, 'resist'), W(4, 'scroll'), W(5, 'easy')].map((t, i) => <Sfx key={i} at={t + 6} n="ding" v={0.25} />)}
				<Txt x={960} y={880} at={W(6, 'design')} size={66} font={TITLE} weight={700} color={ACCENT}>design your surroundings</Txt>
				<Seal x={1800} y={860} at={W(6, 'begins')} text="6" size={90} />
				<Sfx at={W(6, 'begins')} n="thud" v={0.3} />
			</Fade>
		</g>
	);
};

export const Thunder: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const bolt = W(0, 'thunderbolt');
	const flash = interpolate(f, [bolt, bolt + 3, bolt + 14], [0, 0.8, 0], clamp);
	const pB = L(1) - 6;
	return (
		<g>
			<Fade at={0} out={pB}>
				<rect x={-100} y={-100} width={2120} height={1280} fill="#24304a" opacity={interpolate(f, [0, 20], [0, 0.85], clamp)} />
				<Moon x={1640} y={190} at={4} />
				{[[300, 160], [520, 260], [880, 140], [1200, 230], [1400, 120]].map(([x, y], i) => <Star key={i} x={x} y={y} s={0.4} at={8 + i * 3} />)}
				<Txt x={960} y={430} at={W(0, 'plans')} size={66} font={TITLE} weight={700} color={PAPER}>plans: dark as night</Txt>
				<Bolt x={960} y={680} s={1.4} at={bolt} />
				<Txt x={960} y={880} at={bolt + 4} size={66} font={TITLE} weight={700} color={YELLOW}>move like a thunderbolt</Txt>
				<rect x={-100} y={-100} width={2120} height={1280} fill="#fff" opacity={flash} />
				<Sfx at={bolt} n="thud" v={0.55} />
			</Fade>
			<Fade at={pB} out={out}>
				<Ground y={820} at={pB} />
				<Stick x={420} y={820} s={0.9} pose={P.wave} look={HERO} face="big" at={pB} />
				{['"I\'m starting a business!"', '"Marathon this year!"', '"New me!"'].map((t, i) => (
					<g key={i}>
						<Bubble x={760 + i * 380} y={260 + (i % 2) * 70} w={360} h={110} at={W(1, 'announce') + i * 8} seed={20 + i} out={L(3) - 6} />
						<Txt x={760 + i * 380} y={276 + (i % 2) * 70} at={W(1, 'announce') + i * 8 + 4} size={34} out={L(3) - 6}>{t}</Txt>
					</g>
				))}
				{[0, 1, 2, 3].map((i) => <Stick key={i} x={900 + i * 220} y={820} s={0.5} pose={f > W(2, 'satisfaction') ? P.cheer : P.stand} face="smile" look={{hair: (['spiky', 'bun', 'cap', 'long'] as const)[i]}} at={W(1, 'everyone') + i * 3} seed={30 + i} dir={-1} />)}
				{f > W(2, 'satisfaction') && f < L(3) && [0, 1, 2].map((i) => <Heart key={i} x={1000 + i * 260} y={560 - ((f - W(2, 'satisfaction')) * 2 + i * 30) % 120} at={W(2, 'satisfaction')} s={0.35} />)}
				<Txt x={960} y={520} at={W(2, 'satisfaction')} size={56} color={ACCENT} out={L(3) - 4}>a small hit of satisfaction</Txt>
				<Sfx at={W(2, 'satisfaction')} n="ding" v={0.25} />
				{/* progress bar stays empty */}
				<Fade at={L(3) - 4}>
					<R s={{t: 'rect', a: [660, 460, 900, 90]}} o={{sw: 5}} at={L(3) - 4} dur={12} seed={50} />
					<rect x={668} y={470} width={interpolate(f, [L(3), W(3, 'without')], [0, 30], clamp)} height={70} fill={GREEN} />
					<Txt x={1110} y={430} at={W(3, 'feel')} size={50}>feels like progress...</Txt>
					<Txt x={1110} y={620} at={W(3, 'without')} size={56} color={RED}>actual progress: 0%</Txt>
				</Fade>
			</Fade>
		</g>
	);
};

export const Quiet: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const pB = L(2) - 6;
	const rows = interpolate(f, [W(1, 'build'), W(1, 'announcing') + 20], [0, 4], clamp);
	return (
		<g>
			<Fade at={0} out={pB}>
				<Ground y={820} at={0} />
				<Moon x={220} y={170} s={0.6} at={2} />
				<Txt x={960} y={190} at={W(0, 'silence')} size={70} font={TITLE} weight={700} color={GREY}>in silence</Txt>
				<Stick x={480} y={820} s={0.8} pose={f > L(1) ? run(f, 0.8) : P.write} look={HERO} face="calm" at={0} />
				<Phone x={760} y={480} s={0.45} at={W(1, 'posting') - 4} />
				<Mark type="cross" x={720} y={410} w={80} h={140} at={W(1, 'posting')} color={RED} />
				<Wall x={1350} y={820} w={420} rows={rows} at={W(1, 'build')} />
				<Txt x={1350} y={420} at={W(1, 'announcing')} size={46} color={GREY}>no announcement</Txt>
			</Fade>
			<Fade at={pB} out={out}>
				{(['apply', 'launch', 'honest'] as const).map((w, i) => (
					<g key={w}>
						<Bolt x={400 + i * 560} y={420} s={0.8} at={W(2, w) - 4} />
						<Txt x={400 + i * 560} y={630} at={W(2, w)} size={58} font={TITLE} weight={700}>{['Apply for the job', 'Launch the project', 'Have the talk'][i]}</Txt>
						<Sfx at={W(2, w)} n="whoosh" v={0.3} />
					</g>
				))}
				<Txt x={960} y={200} at={W(2, 'hesitate')} size={66} font={TITLE} weight={700} color={ACCENT}>don't hesitate</Txt>
				<Txt x={560} y={820} at={W(3, 'patience')} size={56} color={BLUE}>patience in the preparation</Txt>
				<Txt x={1400} y={820} at={W(3, 'speed')} size={56} color={ACCENT}>speed in the action</Txt>
				<Seal x={1800} y={170} at={W(3, 'action')} text="7" size={90} />
				<Sfx at={W(3, 'action')} n="thud" v={0.35} />
			</Fade>
		</g>
	);
};

export const General: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const pB = L(3) - 6;
	const summary: [string, string][] = [['win', 'win first'], ['know', 'know yourself'], ['choose', 'choose fights'], ['build', 'build walls'], ['flow', 'flow like water'], ['without', 'no-fight wins'], ['move', 'move quietly']];
	return (
		<g>
			<Fade at={0} out={pB}>
				<Ground y={820} at={0} />
				<Stick x={330} y={820} s={0.8} pose={P.bow} look={SUNTZU} face="calm" at={0} seed={41} out={L(1) - 6} />
				<Txt x={330} y={330} at={W(0, 'kings')} size={50} color={GREY} out={L(1) - 6}>for kings and generals</Txt>
				{/* hero on a hill, the general of their own life */}
				<R s={{t: 'curve', pts: [[700, 820], [960, 640], [1220, 820]]}} o={{sw: 5, fill: '#cfe0c4', fillStyle: 'hachure', gap: 12}} at={L(1) - 6} dur={16} seed={10} />
				<Stick x={960} y={660} s={0.9} pose={P.pointUp} look={HERO} face="smile" at={L(1) - 2} />
				<Banner x={1060} y={660} at={W(1, 'army') - 4} s={0.9} />
				<Txt x={960} y={230} at={W(1, 'life')} size={70} font={TITLE} weight={700} color={ACCENT}>the general of your own life</Txt>
				<Sfx at={W(1, 'general')} n="pop" v={0.3} />
				{(['habits', 'time', 'mind'] as const).map((w, i) => (
					<g key={w}>
						<Txt x={[260, 1600, 960][i]} y={[480, 480, 900][i]} at={W(2, w)} size={48} color={[BLUE, GREEN, ACCENT][i]}>{['habits = soldiers', 'time = supply line', 'mind = the battlefield'][i]}</Txt>
						<Sfx at={W(2, w)} n="tick" v={0.3} />
					</g>
				))}
				{f > W(2, 'habits') && [0, 1, 2, 3].map((i) => <Stick key={i} x={160 + i * 70} y={820} s={0.32} pose={walk(f + i * 8, 0.8)} look={SOLDIER} face="none" at={W(2, 'habits') + i * 2} seed={30 + i} />)}
				<Clock x={1600} y={640} s={0.6} at={W(2, 'time')} spin={2} />
			</Fade>
			<Fade at={pB} out={out}>
				{summary.map(([w, t], i) => {
					const at = W(3, w);
					const x = 260 + (i % 4) * 466;
					const y = 380 + Math.floor(i / 4) * 300;
					return (
						<g key={w}>
							<Seal x={x} y={y} at={at} text={String(i + 1)} size={100} rot={-6 + (i % 3) * 4} />
							<Txt x={x} y={y + 120} at={at + 2} size={46}>{t}</Txt>
							<Sfx at={at} n="thud" v={0.22} />
						</g>
					);
				})}
			</Fade>
		</g>
	);
};

export const Ending: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const up = L(1);
	const sunY = interpolate(f, [0, up + 40], [760, 420], clamp);
	return (
		<g>
			<g opacity={interpolate(f, [0, 20], [0, 1], clamp)}>
				<circle cx={1680} cy={sunY} r={110} fill="#f6d68a" stroke="#e9a23b" strokeWidth={5} />
			</g>
			<rect x={0} y={800} width={1920} height={400} fill="#f4efe4" />
			<Ground y={800} at={0} />
			<Bed x={700} y={800} s={0.8} at={0} />
			<Alarm x={220} y={748} s={0.45} at={0} ringFrom={6} ringTo={W(0, 'battle') + 20} />
			<Sfx at={8} n="tick" v={0.3} />
			<Stick x={interpolate(f, [up, up + 20], [720, 1150], clamp)} y={interpolate(f, [up, up + 20], [770, 800], clamp)} s={1.05} pose={poseAt(f, [[0, P.sit], [up, P.stand], [W(2, 'win'), P.cheer]], 12)} look={HERO} face={f > W(2, 'win') ? 'big' : 'calm'} at={0} />
			<Txt x={960} y={200} at={W(1, 'time')} size={76} font={TITLE} weight={700}>but this time,</Txt>
			<Txt x={960} y={300} at={W(2, 'know') - 4} size={76} font={TITLE} weight={700} color={ACCENT}>you'll know how to win it.</Txt>
			<Check x={1390} y={290} at={W(2, 'win') + 10} s={2.2} out={out} />
			<Sfx at={W(2, 'win') + 10} n="thud" v={0.3} />
		</g>
	);
};

export {Flag, Notebook, Scroll, Arrow, Pop, G, Sun, WOOD, GREY, INK, Mark};
