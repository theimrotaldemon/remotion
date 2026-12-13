// Part 6 (compared to who?), Part 7 (three small things), and the close
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {useCues} from '../cues';
import {R, Txt, Mark, Arrow, Pop, Fade, INK, ACCENT, BLUE, RED, GREY, GREEN, YELLOW, TITLE, PAPER} from '../draw';
import {Stick, P, HERO, poseAt, walk} from '../stick';
import {Heart, Bubble, Ground, G, Post, Star, Check, Phone, Notebook, Flag, Mountain, Sun, Tree, Plant, Moon, Clock} from '../props';
import {Sfx} from '../Main';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const DarkBubble: React.FC<{x: number; y: number; at: number; text: string; out?: number; w?: number}> = ({x, y, at, text, out, w = 340}) => (
	<g>
		<R s={{t: 'ellipse', a: [x, y, w, 130]}} o={{sw: 4, fill: '#5d5852', fillStyle: 'solid', stroke: '#3b3833'}} at={at} dur={12} seed={7} out={out} />
		<R s={{t: 'lin', pts: [[x - 40, y + 50], [x - 70, y + 110], [x, y + 60]]}} o={{sw: 4, fill: '#5d5852', fillStyle: 'solid', stroke: '#3b3833'}} at={at + 8} dur={6} seed={8} out={out} />
		<Txt x={x} y={y + 18} at={at + 6} size={54} color={PAPER} out={out}>{text}</Txt>
	</g>
);

export const Question: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const big = L(2) - 4;
	return (
		<g>
			<Ground y={880} at={0} x1={100} x2={1100} />
			<Stick x={460} y={880} s={1.1} look={HERO} pose={poseAt(f, [[0, P.sad], [L(1), P.stand], [W(1, 'ask'), P.point], [big + 30, P.pointUp]], 10)} face={f > L(1) ? 'calm' : 'sad'} at={0} />
			<DarkBubble x={720} y={420} at={W(0, 'behind') - 4} text="I'm behind." out={big} />
			<Txt x={1420} y={330} at={W(1, 'one')} size={60} color={BLUE} out={big}>one simple question:</Txt>
			<Txt x={1280} y={560} at={big + 2} size={150} font={TITLE} weight={700} color={INK} dur={20}>Behind...</Txt>
			<Txt x={1280} y={720} at={W(2, 'compared')} size={110} font={TITLE} weight={700} color={ACCENT} dur={20}>compared to who?</Txt>
			<Mark type="circle" x={1360} y={640} w={300} h={100} at={W(2, 'who') + 10} color={ACCENT} dur={14} out={L(3) - 4} />
			<Sfx at={W(2, 'who')} n="ding" v={0.3} />
			{/* them: different start, race, filtered */}
			{(['start', 'race', 'filtered'] as const).map((w, i) => (
				<G key={w} x={[1020, 1320, 1620][i]} y={250}>
					<R s={{t: 'rect', a: [-120, -110, 240, 190]}} o={{sw: 4, fill: '#fffaf0', fillStyle: 'solid'}} at={W(3, w) - 4} dur={10} seed={30 + i} />
					{i === 0 && <><R s={{t: 'line', a: [-60, -80, -60, 50]}} o={{sw: 5, stroke: RED}} at={W(3, w)} dur={6} seed={40} /><Stick x={-10} y={50} s={0.35} pose={P.crouch} at={W(3, w)} seed={41} /><Stick x={70} y={50} s={0.35} pose={P.stand} at={W(3, w)} seed={42} /></>}
					{i === 1 && [0, 1, 2].map((k) => <R key={k} s={{t: 'line', a: [-100, -60 + k * 45, 100, -60 + k * 45]}} o={{sw: 3}} at={W(3, w) + k * 2} dur={6} seed={50 + k} />)}
					{i === 1 && <Flag x={60} y={40} s={0.3} at={W(3, w) + 4} color={BLUE} />}
					{i === 2 && <><Phone x={0} y={-15} s={0.55} at={W(3, w)} seed={60} />{[0, 1, 2].map((k) => <Star key={k} x={-70 + k * 70} y={-80 + (k % 2) * 40} s={0.35} at={W(3, w) + 4 + k * 3} />)}</>}
					<Txt x={0} y={130} at={W(3, w)} size={40}>{['different start', 'different race', 'filtered life'][i]}</Txt>
				</G>
			))}
			<Txt x={1400} y={850} at={W(4, 'fair')} size={70} font={TITLE} weight={700} color={RED} out={out} rot={-4}>not a fair comparison</Txt>
			<Mark type="cross" x={880} y={130} w={880} h={260} at={W(4, 'real')} color={RED} dur={14} />
			<Sfx at={W(4, 'real')} n="scratch" v={0.3} />
		</g>
	);
};

export const PastSelf: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const walkOn = W(4, 'moving');
	const nowX = interpolate(f, [walkOn, walkOn + 60], [1300, 1500], clamp);
	return (
		<g>
			<Ground y={860} at={0} />
			<Txt x={960} y={170} at={W(0, 'fair') - 4} size={80} font={TITLE} weight={700} color={GREEN} out={L(3) - 6}>the only fair comparison</Txt>
			{/* a year ago vs today */}
			<Stick x={560} y={860} s={1.05} pose={P.sad} look={HERO} face="worry" at={W(0, 'only')} opacity={f > L(1) - 6 ? 0.45 : 1} seed={4} />
			<Txt x={560} y={430} at={W(1, 'year')} size={56} color={GREY}>you, a year ago</Txt>
			<Stick x={nowX} y={860} s={1.05} pose={f > walkOn ? walk(f) : poseAt(f, [[0, P.stand], [W(2, 'stronger'), {...P.cheer, a1: [120, -70], a2: [-120, 70]}], [W(2, 'understand'), P.stand]], 8)} look={HERO} face="smile" at={W(0, 'fair') - 10} />
			<Txt x={1300} y={430} at={L(1) + 6} size={56} color={ACCENT} out={walkOn}>you, today</Txt>
			<Arrow x1={720} y1={650} x2={1160} y2={650} at={W(1, 'ago') + 6} dur={16} color={GREEN} seed={9} bend={-0.15} />
			{(['wiser', 'stronger', 'understand'] as const).map((w, i) => (
				<g key={w}>
					<Txt x={1580} y={560 + i * 90} at={W(2, w)} size={48} anchor="start" color={INK}>{['wiser', 'stronger', 'know yourself'][i]}</Txt>
					<Check x={1550} y={545 + i * 90} at={W(2, w) + 8} />
					<Sfx at={W(2, w)} n="tick" v={0.3} />
				</g>
			))}
			{/* not their timeline, your own path */}
			<Fade at={L(3) - 2} out={L(4) + 20}>
				<R s={{t: 'line', a: [200, 290, 960, 290]}} o={{sw: 5, stroke: BLUE}} at={W(3, 'timeline') - 10} dur={12} seed={20} />
				{[300, 500, 700, 880].map((x, i) => <R key={i} s={{t: 'line', a: [x, 272, x, 308]}} o={{sw: 5, stroke: BLUE}} at={W(3, 'timeline') + i} dur={4} seed={21 + i} />)}
				<Mark type="cross" x={180} y={240} w={800} h={100} at={W(3, 'timeline') + 10} color={RED} />
				<R s={{t: 'curve', pts: [[1000, 330], [1200, 260], [1400, 330], [1600, 250], [1800, 300]]}} o={{sw: 7, stroke: ACCENT}} at={W(3, 'yours') - 4} dur={18} seed={25} />
				<Txt x={1400} y={380} at={W(3, 'yours')} size={46} color={ACCENT}>your own line</Txt>
			</Fade>
			<Txt x={960} y={300} at={walkOn - 2} size={110} font={TITLE} weight={700} color={ACCENT} out={out}>You're moving.</Txt>
			<Mark type="underline" x={680} y={310} w={560} h={0} at={walkOn + 12} out={out} />
			<Sfx at={walkOn} n="ding" v={0.3} />
		</g>
	);
};

const Title: React.FC<{n: string; text: string; at: number}> = ({n, text, at}) => (
	<g>
		<Pop at={at} x={250} y={170}>
			<circle r={70} fill={ACCENT} />
			<text y={30} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={96} fill={PAPER}>{n}</text>
		</Pop>
		<Txt x={360} y={200} at={at + 4} size={96} font={TITLE} weight={700} anchor="start" w={text.length * 44}>{text}</Txt>
		<Sfx at={at} n="pop" v={0.35} />
	</g>
);

export const StepOne: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	return (
		<g>
			<Fade at={0} out={L(1) - 4}>
				<Txt x={960} y={420} at={W(0, 'three')} size={130} font={TITLE} weight={700}>3 small things</Txt>
				{[0, 1, 2].map((i) => <Star key={i} x={700 + i * 260} y={560} s={0.8} at={W(0, 'three') + 10 + i * 5} color={[ACCENT, BLUE, GREEN][i]} />)}
				<Stick x={300} y={880} s={0.9} pose={P.present} look={HERO} face="smile" at={4} />
			</Fade>
			<Fade at={L(1) - 4}>
				<Title n="1" text="Notice the timeline" at={L(1)} />
				<Stick x={400} y={900} s={1.05} pose={poseAt(f, [[0, P.stand], [W(2, 'catch'), {...P.cheer, a2: [-12, -8]}], [W(2, 'whose'), P.think]], 8)} look={HERO} face={f > W(2, 'catch') ? 'calm' : 'flat'} at={L(1)} />
				<DarkBubble x={760} y={440} at={W(2, 'behind') - 6} text="I'm behind." w={320} />
				<Mark type="box" x={590} y={370} w={340} h={140} at={W(2, 'catch')} color={ACCENT} dur={10} />
				<Txt x={760} y={600} at={W(2, 'catch') + 2} size={50} color={ACCENT}>caught you!</Txt>
				<G x={1420} y={560}>
					<R s={{t: 'rect', a: [-180, -170, 360, 320]}} o={{sw: 5, fill: '#fffaf0', fillStyle: 'solid'}} at={W(2, 'deadline') - 6} dur={12} seed={30} />
					<R s={{t: 'rect', a: [-180, -170, 360, 70]}} o={{sw: 5, fill: RED, fillStyle: 'solid'}} at={W(2, 'deadline')} dur={8} seed={31} />
					<Txt x={0} y={-118} at={W(2, 'deadline')} size={44} color={PAPER}>DEADLINE</Txt>
					<Txt x={0} y={40} at={W(2, 'whose')} size={110} font={TITLE} weight={700} color={GREY}>?</Txt>
				</G>
				<Txt x={1260} y={850} at={W(2, 'mine')} size={56} color={GREEN} out={out}>mine?</Txt>
				<Txt x={1560} y={850} at={W(2, 'handed')} size={56} color={BLUE} out={out}>or handed to me?</Txt>
			</Fade>
		</g>
	);
};

export const StepTwo: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const mute = W(1, 'mute');
	return (
		<g>
			<Title n="2" text="Clean up your feed" at={L(0)} />
			<Phone x={760} y={600} s={2.2} at={4} seed={20} />
			{[0, 1].map((k) => {
				const muted = f > mute + k * 6;
				return (
					<g key={k} opacity={muted ? 0.3 : 1}>
						<R s={{t: 'rect', a: [655, 420 + k * 200, 210, 170]}} o={{sw: 3, fill: '#fffaf0', fillStyle: 'solid'}} at={L(1) + k * 4} dur={8} seed={30 + k} />
						<Stick x={720} y={570 + k * 200} s={0.36} pose={P.cheer} look={{hair: 'spiky', tie: k === 0}} face="big" at={L(1) + k * 4} seed={33 + k} />
						<Star x={810} y={470 + k * 200} s={0.4} at={L(1) + 6 + k * 4} />
						{muted && <R s={{t: 'line', a: [660, 430 + k * 200, 860, 580 + k * 200]}} o={{sw: 5, stroke: RED}} at={mute + k * 6} dur={6} seed={40 + k} />}
					</g>
				);
			})}
			<R s={{t: 'ellipse', a: [1300, 845, 150, 70]}} o={{sw: 4, fill: '#a7b5c9', fillStyle: 'hachure'}} at={L(2) - 6} dur={10} seed={70} />
			<Stick x={1300} y={880} s={1} look={HERO} pose={poseAt(f, [[0, P.sad], [mute - 6, P.point], [L(2), P.sit]], 8)} face={f > L(2) ? 'smile' : f > mute ? 'calm' : 'sad'} at={L(1)} />
			<Txt x={1300} y={480} at={W(1, 'small')} size={50} color={GREY} out={mute}>feel small...</Txt>
			<G x={1060} y={360}>
				<R s={{t: 'path', d: 'M-40 -20 L-10 -20 L20 -50 L20 50 L-10 20 L-40 20 Z'}} o={{sw: 4, fill: INK, fillStyle: 'solid'}} at={mute - 4} dur={8} seed={50} out={L(2)} />
				<R s={{t: 'line', a: [40, -30, 80, 30]}} o={{sw: 6, stroke: RED}} at={mute + 2} dur={4} seed={51} out={L(2)} />
				<R s={{t: 'line', a: [80, -30, 40, 30]}} o={{sw: 6, stroke: RED}} at={mute + 5} dur={4} seed={52} out={L(2)} />
			</G>
			<Sfx at={mute} n="tick" v={0.4} />
			<Txt x={1300} y={480} at={W(2, 'jealousy')} size={50} color={GREY} out={W(2, 'protecting') - 4}>not jealousy</Txt>
			<Heart x={1300} y={420} s={0.9} at={W(2, 'peace') - 4} />
			<Txt x={1300} y={560} at={W(2, 'peace')} size={60} font={TITLE} weight={700} color={GREEN} out={out}>protecting your peace</Txt>
		</g>
	);
};

export const StepThree: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const items = ['went for a walk, twice', 'learned a new recipe', 'got through a hard Monday'];
	const proof = W(4, 'proof', 1);
	return (
		<g>
			<Title n="3" text="Keep a progress list" at={L(0)} />
			<Notebook x={1240} y={620} at={W(0, 'list')} w={760} h={560} />
			<Txt x={1240} y={420} at={W(1, 'week')} size={50} color={BLUE}>this week</Txt>
			{items.map((t, i) => (
				<g key={t}>
					<Check x={950} y={510 + i * 90} at={W(1, ['did', 'learned', 'survived'][i]) + 8} />
					<Txt x={1000} y={530 + i * 90} at={W(1, ['did', 'learned', 'survived'][i])} size={46} anchor="start" w={t.length * 22}>{t}</Txt>
					<Sfx at={W(1, ['did', 'learned', 'survived'][i])} n="pencil" v={0.2} />
				</g>
			))}
			<Mark type="highlight" x={990} y={490} w={420} h={50} at={W(2, 'small') + 4} color={YELLOW} dur={12} />
			<Txt x={1240} y={850} at={W(2, 'especially')} size={50} color={ACCENT}>small things count!</Txt>
			<Stick x={380} y={900} s={1.05} look={HERO} pose={poseAt(f, [[0, P.stand], [L(1), P.write], [L(3), P.hold], [proof, P.cheer]], 8)} face={f > L(3) ? 'smile' : 'calm'} at={4} />
			<Moon x={420} y={330} s={0.6} at={W(3, 'days')} out={L(4)} />
			<Txt x={420} y={500} at={W(3, 'read')} size={46} color={GREY} out={L(4)}>read it back</Txt>
			{/* the PROOF stamp */}
			<g opacity={f > proof ? 1 : 0} transform={`translate(1500 780) rotate(-12) scale(${interpolate(f, [proof, proof + 6], [1.6, 1], clamp)})`}>
				<rect x={-150} y={-60} width={300} height={110} rx={14} fill="none" stroke={RED} strokeWidth={8} />
				<text y={30} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={90} fill={RED}>PROOF</text>
			</g>
			<Sfx at={proof} n="thud" v={0.5} />
			<Txt x={1240} y={960 - 30} at={W(4, 'standing')} size={46} color={GREEN} out={out}>you're not standing still</Txt>
		</g>
	);
};

export const Paths: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const paths: [number, number][][] = [
		[[180, 1000], [300, 820], [220, 650], [420, 520], [560, 430]],
		[[760, 1000], [700, 820], [880, 680], [800, 560], [940, 450]],
		[[1300, 1000], [1400, 840], [1250, 700], [1420, 580], [1360, 470]],
		[[1800, 1000], [1650, 860], [1780, 720], [1640, 600], [1720, 480]],
	];
	const at = (pts: [number, number][], t: number): [number, number] => {
		const n = pts.length - 1;
		const k = Math.min(n - 1, Math.floor(t * n));
		const u = t * n - k;
		return [pts[k][0] + (pts[k + 1][0] - pts[k][0]) * u, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * u];
	};
	const sit = L(4);
	const breath = Math.sin(((f - W(4, 'breath')) / 30) * Math.PI * 0.5);
	return (
		<g>
			<Fade at={0} out={sit - 4}>
				<Fade at={0} out={L(1) - 4}>
					<R s={{t: 'line', a: [200, 600, 1700, 600]}} o={{sw: 5}} at={0} dur={14} seed={1} />
					<Flag x={1700} y={600} at={8} s={0.8} />
					<Stick x={interpolate(f, [0, L(1)], [300, 900], clamp)} y={600} s={0.6} pose={walk(f, 1.5)} look={HERO} face="worry" at={2} />
					<Mark type="cross" x={200} y={420} w={1520} h={240} at={W(0, 'finish') + 6} color={RED} />
				</Fade>
				<Fade at={L(1) - 4}>
					<Mountain x={600} y={430} w={760} h={260} at={L(1) - 4} color={'#b8c3d4'} />
					<Mountain x={1380} y={430} w={860} h={320} at={L(1)} color={'#a7b5c9'} />
					<Sun x={1000} y={200} at={L(1) + 4} s={0.7} />
					{paths.map((pts, i) => <R key={i} s={{t: 'curve', pts}} o={{sw: 4, stroke: [ACCENT, BLUE, GREEN, '#b88a1e'][i]}} at={W(1, 'path') + i * 4} dur={20} seed={10 + i} />)}
					{paths.map((pts, i) => {
						const t = interpolate(f, [W(1, 'pace'), L(4)], [0.05, [0.7, 0.45, 0.6, 0.3][i]], clamp);
						const [x, y] = at(pts, t);
						return <Stick key={i} x={x} y={y} s={0.42 * (1.2 - t * 0.5)} pose={walk(f + i * 11, [1, 0.6, 0.8, 0.4][i])} look={i === 0 ? HERO : {hair: (['bun', 'cap', 'long'] as const)[i - 1], dress: i === 3}} face="smile" at={W(1, 'path') + 10 + i * 4} seed={20 + i} />;
					})}
					{(['twenty', 'forty', 'sixty'] as const).map((w, i) => {
						const g = interpolate(f, [W(2, w), W(2, w) + 24], [0, 1], clamp);
						const [x, y] = [[480, 860], [1000, 880], [1540, 850]][i];
						return (
							<g key={w}>
								<Plant x={x} y={y} s={0.55} at={W(2, w)} grow={g} />
								<Txt x={x + 70} y={y - 20} at={W(2, w)} size={46} font={TITLE} weight={700} color={ACCENT}>{['20', '40', '60'][i]}</Txt>
							</g>
						);
					})}
					<Txt x={960} y={120} at={W(3, 'view')} size={60} color={'#b88a1e'}>a view only you get to see</Txt>
				</Fade>
			</Fade>
			{/* take a breath */}
			<Fade at={sit - 2}>
				<Ground y={800} at={sit} />
				<Sun x={1400} y={420} at={sit + 4} s={0.9} />
				<R s={{t: 'ellipse', a: [760, 760, 170, 80]}} o={{sw: 4, fill: '#a7b5c9', fillStyle: 'hachure'}} at={sit} dur={10} seed={70} />
				<Stick x={760} y={800} s={1.1} pose={P.sit} look={HERO} face="calm" at={sit} />
				{f > W(4, 'breath') && <circle cx={760} cy={480} r={110 + breath * 40} fill="none" stroke={BLUE} strokeWidth={4} opacity={0.5} strokeDasharray="10 12" />}
				<Txt x={760} y={300} at={W(4, 'breath')} size={60} color={BLUE} out={out}>breathe in... and out</Txt>
			</Fade>
		</g>
	);
};

export const Ending: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const x = interpolate(f, [L(2), out + 20], [500, 900], clamp);
	return (
		<g>
			<R s={{t: 'curve', pts: [[100, 900], [600, 860], [1100, 890], [1500, 820], [1880, 800]]}} o={{sw: 4}} at={0} dur={30} seed={2} />
			<Txt x={960} y={250} at={W(0, 'late')} size={100} font={TITLE} weight={700}>You're not late.</Txt>
			<Txt x={960} y={390} at={W(1, 'behind')} size={100} font={TITLE} weight={700}>You're not behind.</Txt>
			<Txt x={960} y={560} at={W(2, 'early') - 6} size={120} font={TITLE} weight={700} color={ACCENT} dur={26}>You're just early in your own story.</Txt>
			<Mark type="underline" x={1080} y={575} w={520} h={0} at={W(2, 'story') + 10} color={ACCENT} dur={16} />
			<Stick x={x} y={870} s={0.9} pose={f > L(2) ? walk(f) : P.stand} look={HERO} face="smile" at={2} />
			{f > W(2, 'story') && <Plant x={1500} y={828} s={0.6} at={W(2, 'story')} grow={interpolate(f, [W(2, 'story'), W(2, 'story') + 40], [0, 1], clamp)} />}
			<Sfx at={W(2, 'story') + 10} n="ding" v={0.3} />
		</g>
	);
};

export {Tree, Clock, Bubble, Post, Arrow, GREY};
