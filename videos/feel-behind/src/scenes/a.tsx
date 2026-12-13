// Opening + Part 1
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {useCues} from '../cues';
import {R, Txt, Mark, Arrow, Pop, Fade, INK, ACCENT, BLUE, RED, GREY, GREEN, TITLE} from '../draw';
import {Stick, P, HERO, poseAt, walk, mix, handPos} from '../stick';
import {Phone, Bed, Blanket, Moon, Star, Post, Ring, House, Briefcase, Coin, Heart, Bubble, Ground, Gradcap, Train, Ruler, Clock, Label, G} from '../props';
import {Sfx} from '../Main';

export const BedScroll: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const down = W(3, 'down');
	const ceiling = W(3, 'ceiling');
	const pose = poseAt(f, [[0, {...P.stand, a1: [70, 70], a2: [60, 80], head: -6}], [down, {...P.stand, a1: [10, 10], a2: [6, 6], head: -2}]], 12);
	const [hx, hy] = handPos(0, 0, 1, pose);
	const phoneUp = f < down + 6;
	const glow = interpolate(f, [8, 20, down, down + 8], [0, 0.35, 0.35, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const scroll = (f * 3) % 60;
	return (
		<g>
			{/* night window */}
			<R s={{t: 'rect', a: [1300, 150, 420, 300]}} o={{sw: 5, fill: '#2d3a5a', fillStyle: 'solid'}} at={0} dur={16} seed={2} />
			<R s={{t: 'line', a: [1510, 150, 1510, 450]}} o={{sw: 5}} at={10} dur={8} seed={3} />
			<R s={{t: 'line', a: [1300, 300, 1720, 300]}} o={{sw: 5}} at={12} dur={8} seed={4} />
			<Moon x={1600} y={230} at={14} s={0.8} />
			<Star x={1380} y={210} at={18} s={0.5} />
			<Star x={1440} y={380} at={20} s={0.4} />
			<Star x={1650} y={390} at={22} s={0.45} />
			<g transform="translate(960 760) scale(1.45) translate(-960 -780)">
			<Bed x={960} y={780} at={4} />
			<g transform="translate(990 712) rotate(-90)">
				<path d={`M${hx} ${hy} L${-20} ${-250} L${40} ${-262} Z`} fill="#fff3b0" opacity={glow} />
				<Stick x={0} y={0} pose={pose} look={HERO} face={f > ceiling ? 'flat' : 'none'} eyes={2} at={8} />
				{phoneUp && <Phone x={hx + 6} y={hy} s={0.42} rot={90} at={12} />}
				{phoneUp && f > 12 && [0, 1, 2].map((i) => <rect key={i} x={hx - 4} y={hy - 18 + ((i * 20 + scroll) % 60) * 0.5} width={14} height={4} fill={GREY} opacity={0.7} />)}
			</g>
			<Blanket x={950} y={736} at={14} />
			</g>
			<Txt x={1500} y={540} at={8} size={60} color={GREY} rot={-6}>11:47 pm</Txt>
			{/* the feed floating above */}
			<Fade at={W(1, 'someone')} out={down - 4}>
				<Post x={520} y={330} s={0.7} at={W(1, 'someone')} likes="1.2k" seed={5}>
					<Ring x={0} y={-70} s={1.1} at={W(1, 'engaged') - 6} />
				</Post>
				<Sfx at={W(1, 'engaged')} n="pop" />
			</Fade>
			<Fade at={W(1, 'house')} out={down - 4}>
				<Post x={860} y={290} s={0.7} at={W(1, 'house') - 8} likes="3.8k" seed={7}>
					<House x={0} y={10} s={0.85} at={W(1, 'house')} />
				</Post>
				<Sfx at={W(1, 'house')} n="pop" />
			</Fade>
			<Fade at={L(2)} out={down - 4}>
				<Post x={1180} y={320} s={0.7} at={L(2)} likes="5.1k" seed={9}>
					<Briefcase x={50} y={-30} s={0.8} at={W(2, 'business') - 4} />
					<Stick x={-50} y={30} s={0.42} pose={P.cheer} look={{tie: true, hair: 'spiky'}} face="big" at={W(2, 'running')} />
				</Post>
				<Sfx at={W(2, 'business')} n="pop" />
			</Fade>
			{/* staring at the ceiling */}
			<Bubble x={560} y={330} w={300} h={170} at={ceiling + 10} thought tail={[0.4, 1]} out={out} seed={13} />
			<Txt x={560} y={350} at={W(3, 'same') - 2} size={70} out={out}>...</Txt>
		</g>
	);
};

const Cloud: React.FC<{x: number; y: number; at: number; s?: number; seed?: number; out?: number}> = ({x, y, at, s = 1, seed = 1, out}) => (
	<G x={x} y={y} s={s}>
		<R s={{t: 'path', d: 'M-70 10 Q-90 -30 -50 -36 Q-40 -70 0 -60 Q40 -80 56 -40 Q96 -30 76 10 Z'}} o={{sw: 4, fill: '#6f6a63', fillStyle: 'hachure', gap: 7, stroke: '#4a4640'}} at={at} dur={12} seed={seed} out={out} />
	</G>
);

export const ImBehind: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, E, out} = useCues();
	const listOut = L(4) - 8;
	const pose = poseAt(f, [[0, P.stand], [W(1, 'everything'), P.slump], [L(2), P.sad], [L(4), P.stand]], 10);
	const heroX = interpolate(f, [L(4) - 10, L(4) + 10], [960, 380], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const heroS = interpolate(f, [L(2) - 4, L(2) + 14, L(4) - 10, L(4) + 10], [1, 0.62, 0.62, 0.9], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const items: [string, number, number, number][] = [
		['money', 560, 330, 0], ['love', 760, 230, 1], ['career', 1160, 230, 2], ['everything', 1360, 330, 3],
	];
	const crowd: [number, number, number][] = [];
	for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) crowd.push([180 + c * 195 + (r % 2) * 90, 250 + r * 200, r]);
	return (
		<g>
			<Ground y={880} at={0} out={L(2) - 6} />
			{f < L(4) && <Stick x={heroX} y={interpolate(f, [L(2) - 4, L(2) + 14], [880, 630], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} s={heroS} pose={pose} look={HERO} face={f > W(1, 'everything') ? 'sad' : 'worry'} at={0} />}
			{/* I'm behind. */}
			<Txt x={960} y={250} at={L(0) - 2} size={150} font={TITLE} weight={700} out={L(1) - 6} dur={14}>I'm behind.</Txt>
			<Mark type="underline" x={720} y={260} w={480} h={0} at={L(0) + 14} out={L(1) - 6} />
			<Sfx at={L(0)} n="thud" v={0.5} />
			{items.map(([word, x, y, i]) => {
				const at = W(1, word === 'everything' ? 'everything' : word);
				return (
					<g key={word}>
						<Pop at={at} x={x} y={y} out={L(2) - 6}>
							{i === 0 && <Coin x={0} y={0} at={at} />}
							{i === 1 && <Heart x={0} y={0} at={at} />}
							{i === 2 && <Briefcase x={0} y={0} at={at} s={0.8} />}
							{i === 3 && <Txt x={0} y={22} at={at} size={90} font={TITLE} weight={700} color={RED}>???</Txt>}
						</Pop>
						<Arrow x1={x + 70} y1={y - 30} x2={x + 70} y2={y + 60} at={at + 6} dur={8} color={RED} seed={i * 3 + 40} out={L(2) - 6} />
						<Txt x={x} y={y + 110} at={at + 2} size={40} color={RED} out={L(2) - 6}>{word === 'everything' ? 'everything' : word}</Txt>
						<Sfx at={at} n="pop" v={0.3} />
					</g>
				);
			})}
			{/* not alone: others with the same cloud */}
			{crowd.map(([x, y, r], i) => {
				const at = (r === 0 ? W(2, 'alone') : W(3, 'millions')) + (i % 9) * 2 + r * 4;
				if (Math.abs(x - 960) < 110 && r === 1) return null;
				return (
					<g key={i}>
						<Stick x={x} y={y + 180} s={0.5} pose={i % 3 === 0 ? P.sad : P.slump} face="sad" at={at} seed={i + 20} out={listOut} opacity={f > listOut ? Math.max(0, 1 - (f - listOut) / 8) : 1}
							look={{hair: (['bun', 'none', 'cap', 'long', 'spiky'] as const)[i % 5], dress: i % 4 === 1}} />
					</g>
				);
			})}
			{crowd.filter((_, i) => i % 2 === 0).map(([x, y], i) => (
				<Cloud key={'c' + i} x={x + 12} y={y - 10} s={0.5} at={W(3, 'weight') + i} seed={i + 60} out={listOut} />
			))}
			{f >= L(2) && f < L(4) && <Cloud x={975} y={400} s={0.6} at={W(2, 'alone') - 4} seed={99} out={listOut} />}
			{/* what this video will show */}
			<R s={{t: 'rect', a: [740, 190, 1000, 560]}} o={{sw: 5, fill: '#fffaf0', fillStyle: 'solid'}} at={L(4)} dur={16} seed={70} out={out} />
			<Txt x={790} y={330} at={W(4, 'where')} size={60} anchor="start" w={760}>1. Where the feeling comes from</Txt>
			<Txt x={790} y={480} at={W(5, 'lies')} size={60} anchor="start" w={500}>2. Why it lies</Txt>
			<Txt x={790} y={630} at={W(6, 'not')} size={60} anchor="start" w={780} color={ACCENT}>3. Why you're not behind</Txt>
			<Mark type="highlight" x={790} y={598} w={760} h={44} at={W(6, 'behind') + 8} color={'#f2c94c'} dur={16} />
			<Sfx at={W(4, 'where')} n="pencil" v={0.2} />
			<Sfx at={W(5, 'lies')} n="pencil" v={0.2} />
			<Sfx at={W(6, 'not')} n="pencil" v={0.2} />
			{f > L(4) && <Stick x={500} y={880} s={0.9} pose={poseAt(f, [[0, P.stand], [W(4, 'show'), P.present]], 8)} look={HERO} face="smile" dir={1} at={L(4)} />}
		</g>
	);
};

export const Timeline: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const Y = 560;
	const ms: [string, string, number, number, React.ReactNode][] = [
		['22', 'school', 2, 380, <Gradcap x={0} y={0} at={0} s={0.9} />],
		['25', 'job', 3, 700, <Briefcase x={0} y={0} at={0} s={0.75} />],
		['28', 'married', 4, 1000, <Ring x={0} y={0} at={0} s={0.8} />],
		['30', 'house', 4, 1260, <House x={0} y={40} at={0} s={0.55} />],
		['40', 'kids', 5, 1640, <g><Stick x={-30} y={70} s={0.28} pose={P.wave} face="smile" /><Coin x={40} y={-10} at={0} s={0.6} /></g>],
	];
	const handed = W(0, 'handed');
	const trainX = interpolate(f, [L(6) + 20, L(6) + 160], [2200, 1300], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const heroRun = W(6, 'late');
	return (
		<g>
			{/* a scroll being handed over */}
			<Fade at={0} out={L(2) - 6}>
				<Stick x={500} y={900} s={0.95} pose={poseAt(f, [[0, P.stand], [handed - 16, P.present]], 10)} look={{hair: 'bald', beard: true, glasses: true}} face="flat" at={0} seed={5} />
				<Stick x={1420} y={900} s={0.95} pose={poseAt(f, [[0, P.stand], [handed + 4, P.hold], [L(1) + 20, P.think]], 10)} look={HERO} face={f > L(1) ? 'worry' : 'calm'} dir={-1} at={2} />
				<G x={interpolate(f, [handed - 10, handed + 12], [640, 1270], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} y={700}>
					<R s={{t: 'rect', a: [-50, -26, 100, 52]}} o={{sw: 4, fill: '#f1e2c4', fillStyle: 'solid'}} at={handed - 22} dur={10} seed={3} />
					<R s={{t: 'line', a: [-30, 0, 30, 0]}} o={{sw: 3, stroke: RED}} at={handed - 14} dur={6} seed={4} />
				</G>
				<Txt x={960} y={300} at={L(1) + 10} size={64} color={GREY}>"the timeline"</Txt>
				<Bubble x={1430} y={440} w={200} h={120} thought tail={[-0.2, 1]} at={W(1, 'heart') - 6} seed={8} />
				<Heart x={1430} y={444} s={0.6} at={W(1, 'heart')} />
			</Fade>
			{/* the timeline */}
			<R s={{t: 'line', a: [160, Y, 1800, Y]}} o={{sw: 6, stroke: BLUE}} at={L(2) - 8} dur={22} seed={10} out={out} />
			<R s={{t: 'lin', pts: [[1770, Y - 22], [1806, Y], [1770, Y + 22]]}} o={{sw: 6, stroke: BLUE}} at={L(2) + 14} dur={6} seed={11} out={out} />
			{ms.map(([age, word, li, x, icon], i) => {
				const at = i === 3 ? W(4, 'house') : W(li, word);
				return (
					<g key={age}>
						<R s={{t: 'line', a: [x, Y - 22, x, Y + 22]}} o={{sw: 6, stroke: BLUE}} at={at - 4} dur={5} seed={20 + i} out={out} />
						<Txt x={x} y={Y + 90} at={at - 2} size={64} font={TITLE} weight={700} color={BLUE} out={out}>{age}</Txt>
						<Pop at={at} x={x} y={Y - 140} out={out} s={1.35}>{icon}</Pop>
						<Sfx at={at} n="pop" v={0.3} />
					</g>
				);
			})}
			<Txt x={1640} y={Y + 150} at={W(5, 'before')} size={44} color={BLUE} out={out}>(before!)</Txt>
			{/* checking yourself against it: hero below, chasing */}
			<Stick x={interpolate(f, [L(6), heroRun + 30], [200, 520], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} y={900} s={0.7}
				pose={f < L(6) ? P.stand : f < heroRun ? walk(f) : walk(f, 2, 1.3)} look={HERO} face={f > heroRun ? 'worry' : 'flat'} at={L(6)} />
			<Clock x={340} y={720} s={0.55} at={W(6, 'check')} spin={4} out={out} />
			<G x={trainX} y={900}><Train x={0} y={0} at={W(6, 'train') - 20} s={0.8} /></G>
			<Txt x={1080} y={760} at={W(6, 'late') + 4} size={60} font={TITLE} weight={700} color={RED} rot={-4} out={out}>LATE!</Txt>
			{f > L(6) && <Sfx at={W(6, 'train')} n="whoosh" v={0.3} />}
		</g>
	);
};

export const WhoWrote: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const snap = interpolate(f, [W(4, 'broken') - 2, W(4, 'broken') + 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const scene2 = L(2) - 8;
	const scene3 = L(4) - 8;
	return (
		<g>
			{/* the scroll with the timeline, and a big question */}
			<Fade at={0} out={scene2}>
				<R s={{t: 'rect', a: [560, 200, 800, 220]}} o={{sw: 5, fill: '#f1e2c4', fillStyle: 'solid'}} at={0} dur={14} seed={1} />
				<R s={{t: 'line', a: [620, 310, 1300, 310]}} o={{sw: 5, stroke: BLUE}} at={10} dur={14} seed={2} />
				{[680, 830, 980, 1130, 1260].map((x, i) => <R key={i} s={{t: 'line', a: [x, 292, x, 328]}} o={{sw: 5, stroke: BLUE}} at={16 + i * 2} dur={4} seed={3 + i} />)}
				<Txt x={960} y={540} at={W(0, 'who')} size={90} font={TITLE} weight={700}>Who wrote this?</Txt>
				<Mark type="circle" x={600} y={210} w={720} h={200} at={W(0, 'wrote') + 4} color={ACCENT} dur={18} />
				<Stick x={300} y={880} s={0.9} pose={P.think} look={HERO} face="worry" at={4} />
				{/* the authors */}
				<Fade at={W(1, 'parents')}>
					<Stick x={760} y={900} s={0.65} pose={P.point} look={{hair: 'bald', glasses: true}} face="flat" seed={31} />
					<Stick x={870} y={900} s={0.62} pose={P.stand} look={{hair: 'bun', dress: true}} face="flat" seed={32} />
					<Label x={815} y={570} at={W(1, 'parents')}>parents</Label>
				</Fade>
				<Fade at={W(1, 'movies')}>
					<R s={{t: 'rect', a: [1030, 640, 200, 130]}} o={{sw: 5, fill: '#444', fillStyle: 'hachure', gap: 8}} at={W(1, 'movies')} dur={10} seed={40} />
					<Heart x={1130} y={705} s={0.5} at={W(1, 'movies') + 6} />
					<Label x={1130} y={830} at={W(1, 'movies')}>movies</Label>
				</Fade>
				<Fade at={W(1, 'relatives')}>
					<Stick x={1470} y={900} s={0.65} pose={P.point} look={{hair: 'long', dress: true, glasses: true}} face="open" dir={-1} seed={33} />
					<Stick x={1600} y={900} s={0.6} pose={P.point} look={{hair: 'bald', beard: true}} face="open" dir={-1} seed={34} />
					<Bubble x={1530} y={570} w={420} h={140} at={W(1, 'when')} tail={[0, 1]} seed={41} />
					<Txt x={1530} y={585} at={W(1, 'when')} size={40} w={360}>"So... when's the wedding?"</Txt>
				</Fade>
			</Fade>
			{/* the old world vs now */}
			<Fade at={scene2} out={scene3}>
				<Txt x={520} y={200} at={scene2 + 4} size={70} font={TITLE} weight={700} color={GREY}>back then</Txt>
				<House x={420} y={560} at={W(2, 'house')} s={1} color={GREY} />
				<Txt x={420} y={630} at={W(2, 'earned')} size={44}>= a few years of pay</Txt>
				<Briefcase x={640} y={760} at={W(2, 'job')} s={0.8} color={GREY} />
				<Txt x={560} y={870} at={W(2, 'lifetime')} size={44}>one job, for life</Txt>
				<R s={{t: 'line', a: [960, 160, 960, 900]}} o={{sw: 3, stroke: GREY}} at={W(3, 'world')} dur={14} seed={60} />
				<Txt x={1420} y={200} at={W(3, 'changed')} size={70} font={TITLE} weight={700} color={ACCENT}>now</Txt>
				<House x={1320} y={560} at={W(3, 'changed') + 4} s={1} color={RED} />
				<Txt x={1320} y={630} at={W(3, 'changed') + 10} size={44}>= a lot more years</Txt>
				<Briefcase x={1500} y={760} at={W(3, 'changed') + 14} s={0.5} />
				<Briefcase x={1580} y={790} at={W(3, 'changed') + 18} s={0.5} color={BLUE} />
				<Briefcase x={1660} y={760} at={W(3, 'changed') + 22} s={0.5} color={GREEN} />
				<Txt x={1580} y={880} at={W(3, 'changed') + 22} size={44}>many jobs, many paths</Txt>
				<Txt x={960} y={1000} at={W(3, 'timeline')} size={54} color={BLUE}>...but the timeline stayed the same</Txt>
			</Fade>
			{/* the broken ruler */}
			<Fade at={scene3}>
				<Ruler x={960} y={480} at={scene3 + 2} s={1.3} broken={snap} />
				<Txt x={960} y={720} at={W(4, 'old') - 6} size={60} font={TITLE} weight={700} color={RED} out={out}>an old, broken ruler</Txt>
				<Stick x={380} y={900} s={0.85} pose={poseAt(f, [[0, P.hold], [W(4, 'broken') + 6, P.shrug]], 8)} look={HERO} face={f > W(4, 'broken') + 6 ? 'worry' : 'calm'} at={scene3} />
				<Sfx at={W(4, 'broken')} n="thud" v={0.5} />
			</Fade>
		</g>
	);
};

export {mix, Clock, Label};
