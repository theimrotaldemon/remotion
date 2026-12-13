// Part 4 (different races) + Part 5 (the progress you don't count)
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {useCues} from '../cues';
import {R, Txt, Mark, Arrow, Pop, Fade, INK, ACCENT, BLUE, RED, GREY, GREEN, YELLOW, TITLE, PAPER} from '../draw';
import {Stick, P, HERO, poseAt, walk, run, Look} from '../stick';
import {Coin, Heart, House, Bag, Flag, Clock, Bubble, Ground, Label, G, Plant, Post, Star, Check, Phone, Briefcase, Trophy} from '../props';
import {Sfx} from '../Main';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Lanes: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const laneY = (i: number) => 400 + i * 160;
	const looks: Look[] = [{hair: 'spiky', tie: true}, {hair: 'bun', dress: true}, {hair: 'cap'}, HERO];
	const starts = [L(1) + 4, W(1, 'time') - 4, W(1, 'different', 1) + 4, W(1, 'place')];
	const baseX = [520, 300, 140, 220];
	const speed = [1.6, 1.1, 0.8, 0.55];
	const knocked = W(3, 'knocked');
	const up = L(4) - 10;
	return (
		<g>
			{/* the track */}
			{[0, 1, 2, 3, 4].map((i) => <R key={i} s={{t: 'line', a: [60, 250 + i * 160, 1860, 252 + i * 160]}} o={{sw: 4, stroke: i === 0 || i === 4 ? INK : GREY}} at={i * 3} dur={22} seed={i} />)}
			<R s={{t: 'rect', a: [60, 250, 1800, 640]}} o={{sw: 0.1, fill: '#e9a07a', fillStyle: 'hachure', gap: 26, angle: 30}} at={4} dur={20} seed={9} opacity={0.35} />
			<Txt x={960} y={180} at={W(0, 'normal')} size={60} font={TITLE} weight={700} color={GREY} out={L(2) - 10}>not a normal race</Txt>
			{[0, 1, 2, 3].map((i) => {
				const lostTime = i === 2 ? interpolate(f, [knocked, up], [0, 1], clamp) : 0;
				const x = baseX[i] + Math.max(0, f - starts[i]) * speed[i] * 0.6 - (i === 2 ? Math.max(0, Math.min(f, up) - knocked) * 0.5 : 0);
				const down = i === 2 && f > knocked && f < up;
				const pose = f < starts[i] ? P.stand : down ? P.stand : i === 3 ? {...walk(f, 0.6), lean: 22, a1: [20, 40] as [number, number]} : run(f + i * 9, 0.8 + i * 0.1);
				return (
					<g key={i}>
						<Stick x={x} y={laneY(i)} s={0.5} pose={pose} look={looks[i]} face={i === 3 ? 'worry' : down ? 'sad' : 'calm'} at={starts[i] - 6} seed={i * 10}
							rot={down ? -88 : 0} dir={1} />
						{i === 3 && f > W(4, 'bags') - 4 && (
							<g opacity={interpolate(f, [W(4, 'see'), W(4, 'see') + 20], [1, 0.35], clamp)}>
								<Bag x={x - 60} y={laneY(i) - 70} s={0.55} at={W(4, 'heavy')} label="worry" seed={70} />
								<Bag x={x - 110} y={laneY(i) - 40} s={0.45} at={W(4, 'bags')} label="debt" seed={71} />
							</g>
						)}
						{lostTime > 0 && lostTime < 1 && <Txt x={x + 40} y={laneY(i) - 90} at={knocked} size={40} color={RED}>ouch</Txt>}
					</g>
				);
			})}
			{/* different start times */}
			{[0, 1, 2, 3].map((i) => <Clock key={i} x={120} y={laneY(i) - 75} s={0.38} at={starts[i] - 4} spin={0.3 + i} out={L(2) + 30} seed={20 + i} />)}
			{/* head start perks */}
			{(['money', 'connections', 'health', 'home'] as const).map((w, k) => (
				<Pop key={w} at={W(2, w)} x={1000 + k * 120} y={laneY(0) - 110} out={L(5) - 4}>
					{k === 0 && <Coin x={0} y={0} at={W(2, w)} s={0.6} />}
					{k === 1 && <Briefcase x={0} y={0} at={W(2, w)} s={0.45} />}
					{k === 2 && <Heart x={0} y={0} at={W(2, w)} s={0.5} />}
					{k === 3 && <House x={0} y={40} at={W(2, w)} s={0.4} />}
				</Pop>
			))}
			<Txt x={1180} y={laneY(0) - 190} at={W(2, 'head')} size={44} color={GREEN} out={L(5) - 4}>head start</Txt>
			<Txt x={760} y={laneY(3) - 150} at={W(4, 'nobody')} size={40} color={GREY} out={L(5) - 4}>(invisible to everyone else)</Txt>
			{/* different finish lines */}
			{(['family', 'art', 'money', 'peace'] as const).map((w, i) => (
				<G key={w} x={[1640, 1250, 1780, 1450][i]} y={0}>
					<Flag x={0} y={laneY(i)} at={W(5, 'different') + i * 5} s={0.6} color={[ACCENT, BLUE, GREEN, YELLOW][i]} />
					<Txt x={70} y={laneY(i) - 70} at={W(5, 'finish') + i * 4} size={40} color={[ACCENT, BLUE, GREEN, '#b88a1e'][i]}>{w}</Txt>
					<Sfx at={W(5, 'different') + i * 5} n="pop" v={0.25} />
				</G>
			))}
			{/* "they're ahead of me" */}
			<Bubble x={1300} y={laneY(3) + 30} w={360} h={110} thought tail={[-0.6, -1]} at={W(6, 'ahead') - 4} seed={50} out={L(7) + 10} />
			<Txt x={1300} y={laneY(3) + 46} at={W(6, 'ahead')} size={44} out={L(7) + 10}>they're ahead of me</Txt>
			{(['what', 'track', 'line'] as const).map((w, i) => (
				<Txt key={w} x={[620, 960, 1300][i]} y={140 + (i % 2) * 20} at={W(7, w)} size={70} font={TITLE} weight={700} color={ACCENT} rot={[-6, 3, -3][i]} out={out}>
					{['in what?', 'whose track?', 'which finish?'][i]}
				</Txt>
			))}
		</g>
	);
};

const Portrait: React.FC<{x: number; at: number; name: string; age: string; ageAt: number; children: React.ReactNode; seed: number; out?: number}> = ({x, at, name, age, ageAt, children, seed, out}) => (
	<g>
		<R s={{t: 'rect', a: [x - 175, 250, 350, 420]}} o={{sw: 6, stroke: '#8a5a35', fill: '#fffaf0', fillStyle: 'solid'}} at={at} dur={14} seed={seed} out={out} />
		{children}
		<Txt x={x} y={730} at={at + 8} size={46} out={out}>{name}</Txt>
		<Pop at={ageAt} x={x + 120} y={300} out={out}>
			<circle r={64} fill={ACCENT} />
			<text y={24} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={74} fill={PAPER}>{age}</text>
		</Pop>
		<Sfx at={ageAt} n="pop" v={0.35} />
	</g>
);

export const LateBloomers: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const xs = [300, 740, 1180, 1620];
	return (
		<g>
			<Fade at={0} out={L(1) - 4}>
				<Txt x={960} y={480} at={W(0, 'thirty')} size={220} font={TITLE} weight={700} color={GREY}>30</Txt>
				<Txt x={960} y={620} at={W(0, 'behind') - 4} size={60} color={RED}>"behind"?</Txt>
				<Stick x={500} y={880} s={0.9} pose={P.think} look={HERO} face="worry" at={2} />
				<R s={{t: 'rect', a: [1300, 640, 260, 200]}} o={{sw: 5, fill: '#8a5a35', fillStyle: 'solid'}} at={W(0, 'history')} dur={12} seed={2} />
				<Txt x={1430} y={750} at={W(0, 'history') + 6} size={48} color={PAPER}>History</Txt>
			</Fade>
			<Portrait x={xs[0]} at={L(1) - 4} name="Vera Wang" age="40" ageAt={W(1, 'forty')} seed={10} out={out}>
				<Stick x={xs[0] - 50} y={640} s={0.85} pose={P.present} look={{hair: 'long'}} face="smile" at={L(1)} seed={11} />
				<path d={`M${xs[0] + 70} 400 l-40 200 l80 0 Z`} fill="#fffaf0" stroke={INK} strokeWidth={4} opacity={f > W(1, 'dresses') ? 1 : 0} />
				<circle cx={xs[0] + 70} cy={390} r={14} fill="none" stroke={INK} strokeWidth={4} opacity={f > W(1, 'dresses') ? 1 : 0} />
			</Portrait>
			<Portrait x={xs[1]} at={L(2) - 4} name="Julia Child" age="49" ageAt={W(2, 'forty')} seed={20} out={out}>
				<Stick x={xs[1] - 40} y={640} s={0.85} pose={P.hold} look={{hair: 'none'}} face="big" at={L(2)} seed={21} />
				<path d={`M${xs[1] - 78} 418 q-20 -50 20 -50 q10 -30 40 -10 q30 -20 40 10 q40 0 20 50 Z`} fill="#fffaf0" stroke={INK} strokeWidth={4} opacity={f > L(2) + 4 ? 1 : 0} />
				<R s={{t: 'rect', a: [xs[1] + 20, 480, 100, 80]}} o={{sw: 4, fill: RED, fillStyle: 'solid'}} at={W(2, 'cookbook')} dur={8} seed={22} />
			</Portrait>
			<Portrait x={xs[2]} at={L(3) - 4} name="Colonel Sanders" age="62" ageAt={W(3, 'sixty')} seed={30} out={out}>
				<Stick x={xs[2] - 40} y={640} s={0.85} pose={P.wave} look={{hair: 'bald', glasses: true, beard: true, tie: true}} face="smile" at={L(3)} seed={31} />
				<g opacity={f > W(3, 'chicken') ? 1 : 0}>
					<ellipse cx={xs[2] + 85} cy={480} rx={34} ry={44} fill="#c98a3a" stroke={INK} strokeWidth={4} />
					<path d={`M${xs[2] + 85} 520 l0 40 m-10 0 l20 0`} stroke={INK} strokeWidth={5} />
				</g>
			</Portrait>
			<Portrait x={xs[3]} at={L(4) - 4} name="Toni Morrison" age="39" ageAt={W(4, 'thirty')} seed={40} out={out}>
				<Stick x={xs[3] - 40} y={640} s={0.85} pose={P.hold} look={{hair: 'long', dress: true}} face="calm" at={L(4)} seed={41} />
				<R s={{t: 'rect', a: [xs[3] + 20, 470, 90, 110]}} o={{sw: 4, fill: BLUE, fillStyle: 'solid'}} at={W(4, 'novel')} dur={8} seed={42} />
				<G x={xs[3] + 64} y={420}>
					<R s={{t: 'circle', a: [0, 0, 70]}} o={{sw: 4, stroke: '#b88a1e', fill: YELLOW, fillStyle: 'solid'}} at={W(4, 'nobel')} dur={10} seed={43} />
					<Txt x={0} y={60} at={W(4, 'nobel')} size={30} color={'#8a6512'}>Nobel</Txt>
				</G>
			</Portrait>
			{/* their own clocks */}
			{xs.map((x, i) => <Clock key={i} x={x} y={870} s={0.55} at={W(5, 'clock') - 10 + i * 4} spin={[0.4, 1, 2, 0.7][i]} seed={50 + i} out={out} />)}
			<Txt x={960} y={180} at={W(5, 'late') - 4} size={70} font={TITLE} weight={700} color={GREEN} out={out}>none of them were late</Txt>
			<Mark type="underline" x={680} y={190} w={560} h={0} at={W(5, 'late') + 10} color={GREEN} out={out} />
		</g>
	);
};

// roots that grow from (x, y) downward; p = 0..1
const RootSystem: React.FC<{x: number; y: number; p: number; scale?: number; color?: string; seed?: number}> = ({x, y, p, scale = 1, color = '#8a5a35', seed = 1}) => {
	const branches: [number, number, number, number][] = [];
	const rnd = (k: number) => Math.abs(Math.sin(k * 91.7 + seed * 13.3));
	const grow = (bx: number, by: number, a: number, len: number, depth: number, k: number) => {
		if (depth > 4) return;
		const ex = bx + Math.sin(a) * len;
		const ey = by + Math.cos(a) * len;
		branches.push([bx, by, ex, ey]);
		const n = depth < 2 ? 3 : 2;
		for (let i = 0; i < n; i++) grow(ex, ey, a + (rnd(k * 7 + i) - 0.5) * 1.6, len * 0.68, depth + 1, k * 3 + i + 1);
	};
	grow(0, 0, 0, 90, 0, 1);
	return (
		<g transform={`translate(${x} ${y}) scale(${scale})`}>
			{branches.map(([a, b, c, d], i) => {
				const depth = Math.floor(Math.log2(i + 1));
				const lp = Math.max(0, Math.min(1, p * 5 - depth));
				if (lp <= 0) return null;
				return <line key={i} x1={a} y1={b} x2={a + (c - a) * lp} y2={b + (d - b) * lp} stroke={color} strokeWidth={Math.max(2, 7 - depth * 1.3)} strokeLinecap="round" />;
			})}
		</g>
	);
};

export const Seed: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const G0 = 560;
	const seedIn = W(1, 'seed');
	const rootP = interpolate(f, [L(3), L(4)], [0, 1], clamp);
	const grow = interpolate(f, [W(4, 'breaks'), W(4, 'breaks') + 40], [0, 1], clamp);
	const days = Math.floor(interpolate(f, [W(1, 'long'), L(3)], [1, 300], clamp));
	return (
		<g>
			<R s={{t: 'rect', a: [60, G0, 1800, 400]}} o={{sw: 4, stroke: '#6b4a2b', fill: '#c9a27a', fillStyle: 'hachure', gap: 18, angle: 20}} at={0} dur={22} seed={1} />
			<Txt x={1700} y={G0 - 40} at={W(0, 'see')} size={46} color={GREEN}>what you see</Txt>
			<Txt x={1700} y={G0 + 80} at={W(0, 'see') + 10} size={46} color={'#6b4a2b'}>what you don't</Txt>
			<Stick x={420} y={G0} s={0.95} pose={poseAt(f, [[0, P.stand], [L(2), P.shrug], [L(3) + 10, {...P.crouch}], [W(4, 'breaks'), P.cheer]], 10)} look={HERO}
				face={f > W(4, 'wow') ? 'big' : f > L(2) && f < L(3) ? 'worry' : 'calm'} at={4} />
			{/* the seed drops in */}
			{f > seedIn - 10 && (
				<g transform={`translate(960 ${interpolate(f, [seedIn - 10, seedIn + 6], [300, G0 + 70], clamp)})`}>
					<ellipse rx={16} ry={11} fill="#8a5a35" stroke={INK} strokeWidth={3} />
				</g>
			)}
			<Sfx at={seedIn + 6} n="thud" v={0.3} />
			{/* nothing above... */}
			{f > W(1, 'long') && f < W(4, 'breaks') && (
				<g>
					<R s={{t: 'rect', a: [1180, 160, 220, 180]}} o={{sw: 4, fill: '#fffaf0', fillStyle: 'solid'}} at={W(1, 'long')} dur={10} seed={5} />
					<R s={{t: 'rect', a: [1180, 160, 220, 46]}} o={{sw: 4, fill: RED, fillStyle: 'solid'}} at={W(1, 'long') + 4} dur={6} seed={6} />
					<text x={1290} y={300} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={72} fill={INK}>day {days}</text>
				</g>
			)}
			<Txt x={960} y={300} at={W(2, 'failing')} size={80} font={TITLE} weight={700} color={RED} out={L(3) + 10}>failing?</Txt>
			<Sfx at={W(2, 'failing')} n="tick" v={0.3} />
			{/* the roots */}
			<RootSystem x={960} y={G0 + 70} p={rootP} scale={2.1} color={'#5a3a1e'} seed={5} />
			{(['deep', 'quiet', 'invisible'] as const).map((w, i) => (
				<Txt key={w} x={[1340, 600, 1450][i]} y={[700, 820, 880][i]} at={W(3, w)} size={54} color={INK} weight={700} out={out}>{w}</Txt>
			))}
			<Plant x={960} y={G0} s={1.4} at={W(4, 'breaks')} grow={grow} />
			{f > W(4, 'breaks') - 2 && <Sfx at={W(4, 'breaks')} n="pop" v={0.4} />}
			{[1350, 1550, 1700].map((x, i) => (
				<Stick key={i} x={x} y={G0} s={0.6} pose={P.cheer} look={{hair: (['bun', 'cap', 'spiky'] as const)[i], dress: i === 0}} face="open" dir={-1} at={W(4, 'everyone') + i * 4} seed={40 + i} />
			))}
			<Bubble x={1550} y={260} w={380} h={120} tail={[0, 1]} at={W(4, 'wow')} seed={60} />
			<Txt x={1550} y={278} at={W(4, 'wow') + 4} size={46}>wow, that was fast!</Txt>
		</g>
	);
};

export const Roots: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const G0 = 470;
	const p = interpolate(f, [4, L(1)], [0, 1], clamp);
	const labels: [string, number, string, number, number][] = [
		['the hard year', 1, 'hard', 560, 700],
		['a habit you broke', 1, 'habit', 1380, 690],
		['a new skill', 1, 'skill', 640, 860],
		['kept going', 2, 'going', 1300, 860],
		['fears you outgrew', 3, 'scared', 960, 925],
	];
	const glow = interpolate(f, [W(4, 'counts'), W(4, 'counts') + 12], [0, 1], clamp);
	return (
		<g>
			<R s={{t: 'rect', a: [60, G0, 1800, 520]}} o={{sw: 4, stroke: '#6b4a2b', fill: '#c9a27a', fillStyle: 'hachure', gap: 18, angle: 20}} at={0} dur={20} seed={1} />
			<Stick x={960} y={G0} s={1} pose={poseAt(f, [[0, P.stand], [L(4), P.sad], [W(4, 'counts'), P.cheer]], 10)} look={HERO} face={f > W(4, 'counts') ? 'big' : 'calm'} at={2} />
			<RootSystem x={940} y={G0} p={p} scale={2} color={glow > 0 ? ACCENT : '#8a5a35'} seed={3} />
			<RootSystem x={985} y={G0} p={p} scale={1.6} color={glow > 0 ? ACCENT : '#8a5a35'} seed={8} />
			{labels.map(([t, li, w, x, y], i) => (
				<g key={t}>
					<R s={{t: 'rect', a: [x - t.length * 13 - 10, y - 44, t.length * 26 + 20, 62]}} o={{sw: 3, fill: '#fffaf0', fillStyle: 'solid', rough: 0.8}} at={W(li, w) - 4} dur={8} seed={20 + i} />
					<Txt x={x} y={y} at={W(li, w)} size={44}>{t}</Txt>
					{glow > 0 && <Check x={x + t.length * 13 + 40} y={y - 14} at={W(4, 'counts') + i * 4} s={1.1} />}
					<Sfx at={W(li, w)} n="tick" v={0.3} />
				</g>
			))}
			{/* nobody posts this */}
			<Fade at={L(4) - 4} out={W(4, 'counts') + 4}>
				<Post x={1520} y={240} s={0.55} at={L(4)} likes="0" seed={60} />
				<Txt x={1520} y={110} at={L(4) + 6} size={40} color={GREY}>(not posted)</Txt>
				<Txt x={400} y={200} at={W(4, 'likes')} size={60} color={GREY}>0 likes</Txt>
			</Fade>
			<Txt x={960} y={130} at={W(4, 'counts')} size={96} font={TITLE} weight={700} color={ACCENT} out={out}>all of it counts</Txt>
			<Sfx at={W(4, 'counts')} n="ding" v={0.35} />
		</g>
	);
};

export {Trophy, Star, Phone, Label, Ground, Arrow};
