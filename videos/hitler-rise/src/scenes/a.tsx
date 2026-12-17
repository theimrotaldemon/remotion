// Opening, Lesson 1 (bitterness) and Lesson 2 (fear and simple answers)
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {useCues} from '../cues';
import {R, Txt, Mark, Arrow, Pop, Fade, INK, ACCENT, GREY, RED, TITLE} from '../draw';
import {Stick, P, HERO, poseAt, walk} from '../stick';
import {Bubble, Ground, House} from '../props';
import {Seal} from '../props2';
import {DICTATOR, YOUNG, SOLDIER, Easel, Notes, Bread, Stamp, Field, Warn, Bar, Parliament} from '../props3';
import {Sfx} from '../Main';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const LOOKS = [{hair: 'cap'}, {hair: 'bun'}, {hair: 'spiky'}, {hair: 'none', tie: true}, {hair: 'long'}, {hair: 'tuft'}, {hair: 'bald', glasses: true}, {hair: 'none'}] as const;

// a row of ordinary people
export const Crowd: React.FC<{x: number; y: number; n: number; gap?: number; s?: number; at: number; out?: number; face?: 'worry' | 'sad' | 'flat' | 'angry' | 'calm'; pose?: typeof P.stand; dir?: 1 | -1; turnAway?: number}> = ({x, y, n, gap = 120, s = 0.6, at, out, face = 'flat', pose = P.stand, dir = 1, turnAway = 1e9}) => {
	const f = useCurrentFrame();
	return (
		<g>
			{Array.from({length: n}).map((_, i) => (
				<Stick key={i} x={x + i * gap} y={y + (i % 2) * 10} s={s} pose={{...pose, head: pose.head + ((i * 7) % 5)}} look={LOOKS[i % LOOKS.length] as never} face={face}
					at={at + i * 2} out={out} seed={200 + i * 3} dir={f > turnAway + i * 2 && i % 4 !== 3 ? (-dir as 1 | -1) : dir} />
			))}
		</g>
	);
};

export const Vienna: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const b = L(1) - 6, c = L(2) - 6;
	return (
		<g>
			<Fade at={0} out={b}>
				<Txt x={260} y={190} at={W(0, '1907')} size={110} font={TITLE} weight={700} color={ACCENT}>1907</Txt>
				<Txt x={260} y={270} at={W(0, 'vienna')} size={56} color={GREY}>Vienna</Txt>
				<Ground y={820} at={0} />
				<Parliament x={1380} y={820} s={1.0} at={4} />
				<Txt x={1380} y={380} at={W(0, 'art')} size={50} font={TITLE} weight={700}>Academy of Fine Arts</Txt>
				<Easel x={420} y={820} at={W(0, 'art') - 6} s={0.9} />
				<Stick x={750} y={820} s={0.95} pose={poseAt(f, [[0, P.present], [W(0, 'rejected'), P.sad]])} look={YOUNG} face={f > W(0, 'rejected') ? 'sad' : 'calm'} at={W(0, 'young') - 6} seed={41} />
				<Stamp x={1380} y={620} at={W(0, 'rejected')} text="REJECTED" size={84} />
				<Sfx at={W(0, 'rejected')} n="thud" v={0.45} />
				<Stamp x={1420} y={730} at={W(0, 'again')} text="AGAIN" size={70} rot={8} />
				<Sfx at={W(0, 'again')} n="thud" v={0.4} />
			</Fade>
			<Fade at={b} out={c}>
				<Ground y={820} at={b} />
				<Stick x={900} y={820} s={1.0} pose={P.sitSad} look={YOUNG} face="flat" at={b} seed={41} />
				<R s={{t: 'rect', a: [810, 770, 200, 50]}} o={{sw: 4, fill: '#8a5a35', fillStyle: 'hachure'}} at={b} dur={8} seed={5} />
				{[0, 1, 2].map((i) => <Easel key={i} x={420 + i * 150} y={820} s={0.5} at={W(1, 'paintings') + i * 4} fill={['#bcd3e6', '#f1d9a8', '#cfe0c2'][i]} />)}
				<Txt x={570} y={890} at={W(1, 'sold')} size={46} color={GREY}>small paintings to get by</Txt>
				{[[1350, 300], [1480, 500], [1380, 700]].map(([tx, ty], i) => (
					<g key={i}>
						<Arrow x1={1010} y1={560} x2={tx} y2={ty} at={W(1, 'blamed') + i * 5} color={RED} seed={30 + i * 3} />
						<Txt x={tx + 30} y={ty + 16} at={W(1, 'blamed') + 10 + i * 5} size={54} color={RED} anchor="start">their fault</Txt>
					</g>
				))}
				<Sfx at={W(1, 'blamed')} n="scratch" v={0.25} />
			</Fade>
			<Fade at={c} out={out}>
				<Txt x={960} y={180} at={W(2, 'thirty')} size={90} font={TITLE} weight={700}>about 30 years later</Txt>
				<Field x={330} y={500} cols={27} rows={6} at={W(2, 'war')} dur={50} />
				<Txt x={960} y={880} at={W(2, 'tens')} size={64} color={RED}>tens of millions of lives</Txt>
			</Fade>
		</g>
	);
};

export const Why: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const b = L(1) - 6, c = L(2) - 6;
	return (
		<g>
			<Fade at={0} out={b}>
				<Txt x={700} y={250} at={W(0, 'adolf')} size={120} font={TITLE} weight={700}>Adolf Hitler</Txt>
				<Stick x={700} y={820} s={1.15} pose={P.point} look={DICTATOR} face="angry" at={W(0, 'adolf') - 6} seed={41} />
				<Ground y={820} at={0} x1={300} x2={1100} />
				<Txt x={1450} y={330} at={W(0, 'admire')} size={80} color={GREY}>admire</Txt>
				<Mark type="cross" x={1320} y={260} w={260} h={90} at={W(0, 'admire') + 10} color={RED} dur={12} />
				<Sfx at={W(0, 'admire') + 10} n="scratch" v={0.3} />
				<Warn x={1450} y={610} at={W(0, 'warning')} s={1.2} label="a warning" size={60} />
				<Sfx at={W(0, 'warning')} n="thud" v={0.4} />
			</Fade>
			<Fade at={b} out={c}>
				<Ground y={760} at={b} />
				<Crowd x={260} y={760} n={12} gap={125} at={W(1, 'country') - 6} />
				<Txt x={960} y={250} at={W(1, 'country')} size={70} font={TITLE} weight={700}>how a whole country let it happen</Txt>
				{[0, 1, 2, 3].map((i) => <Warn key={i} x={380 + i * 390} y={420} s={0.5} at={W(1, 'signs') + i * 4} />)}
				<Sfx at={W(1, 'signs')} n="pop" v={0.3} />
			</Fade>
			<Fade at={c} out={out}>
				<Pop at={W(2, 'seven')} x={960} y={420}>
					<text textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={150} fill={ACCENT}>7 lessons</text>
				</Pop>
				<Sfx at={W(2, 'seven')} n="pop" v={0.35} />
				<Txt x={960} y={560} at={W(2, 'life')} size={64}>from his life, and the war he started</Txt>
				<Seal x={1500} y={330} at={W(2, 'war')} text="7" size={110} />
				<Stick x={f > 0 ? interpolate(f, [c, c + 200], [-100, 700], clamp) : 0} y={860} s={0.7} pose={walk(f)} look={HERO} face="calm" at={c} />
				<Ground y={860} at={c} />
			</Fade>
		</g>
	);
};

export const Trenches: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const c = L(3) - 6;
	return (
		<g>
			<Fade at={0} out={c}>
				{/* the trench */}
				<R s={{t: 'lin', pts: [[60, 760], [300, 760], [340, 840], [760, 840], [800, 760], [900, 760]]}} o={{sw: 5}} at={0} dur={16} seed={3} />
				{[0, 1, 2, 3, 4, 5].map((i) => <R key={i} s={{t: 'arc', a: [120 + i * 120, 720, 90, 70, 0, Math.PI * 2]}} o={{sw: 2.5, stroke: GREY}} at={6 + i * 2} dur={8} seed={10 + i} />)}
				<Stick x={550} y={840} s={0.95} pose={poseAt(f, [[0, P.stand], [W(0, 'refused'), {...P.shrug, head: -4}]])} look={{...SOLDIER, mustache: true}} face={f > W(0, 'lost') ? 'angry' : 'flat'} at={2} seed={41} />
				<Txt x={480} y={200} at={W(0, 'first')} size={70} font={TITLE} weight={700}>World War One</Txt>
				<Txt x={480} y={280} at={W(0, '1918')} size={56} color={RED}>1918: Germany loses</Txt>
				<Bubble x={760} y={470} w={260} h={120} at={W(0, 'refused')} seed={14} />
				<Txt x={760} y={488} at={W(0, 'refused') + 4} size={52}>Never!</Txt>
				{/* the myth */}
				<Txt x={1380} y={200} at={W(1, 'lie')} size={66} font={TITLE} weight={700} color={ACCENT}>the "stab in the back" myth</Txt>
				<g opacity={f > W(1, 'stabbed') ? 1 : 0} transform="translate(1380 520) rotate(-35)">
					<R s={{t: 'poly', pts: [[-12, -40], [12, -40], [4, -260], [0, -290], [-4, -260]]}} o={{sw: 4, fill: '#dfe3e6', fillStyle: 'solid'}} at={W(1, 'stabbed')} dur={10} seed={21} />
					<R s={{t: 'rect', a: [-50, -46, 100, 16]}} o={{sw: 4, fill: '#d4a531', fillStyle: 'solid'}} at={W(1, 'stabbed') + 6} dur={6} seed={22} />
					<R s={{t: 'rect', a: [-12, -30, 24, 80]}} o={{sw: 4, fill: '#5b3a22', fillStyle: 'solid'}} at={W(1, 'stabbed') + 8} dur={6} seed={23} />
				</g>
				<Txt x={1380} y={700} at={W(1, 'traitors')} size={52}>"betrayed by traitors at home"</Txt>
				<Stamp x={1380} y={480} at={W(2, 'false')} text="FALSE" size={120} />
				<Sfx at={W(2, 'false')} n="thud" v={0.45} />
				<Txt x={1380} y={820} at={W(2, 'blame')} size={52} color={RED}>but it gave anger a target</Txt>
			</Fade>
			<Fade at={c} out={out}>
				<Ground y={800} at={c} />
				<Stick x={960} y={800} s={1.1} pose={P.point} look={HERO} face="angry" at={c} />
				{[0, 1, 2, 3, 4].map((i) => {
					const a = -Math.PI * 0.95 + i * Math.PI * 0.22;
					return (
						<g key={i}>
							<Arrow x1={960 + Math.cos(a) * 200} y1={560 + Math.sin(a) * 160} x2={960 + Math.cos(a) * 520} y2={560 + Math.sin(a) * 330} at={W(3, 'blaming') + i * 3} color={RED} seed={40 + i * 3} />
							<R s={{t: 'circle', a: [960 + Math.cos(a) * 600, 560 + Math.sin(a) * 380, 80]}} o={{sw: 4, stroke: RED}} at={W(3, 'targets') + i * 3} dur={8} seed={60 + i} />
						</g>
					);
				})}
				<Txt x={960} y={920} at={W(3, 'heals')} size={64} font={TITLE} weight={700}>blame never heals anything</Txt>
			</Fade>
		</g>
	);
};

const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

export const Inflation: React.FC = () => {
	const f = useCurrentFrame();
	const {L, E, W, out} = useCues();
	const b = L(1) - 6;
	const m0 = W(0, 'money'), m1 = E(0);
	const price = Math.pow(10, interpolate(f, [W(0, 'bread'), m1], [0.5, 11.3], clamp));
	const jobless = interpolate(f, [W(1, '1932'), W(1, 'six') + 10], [1.3, 6], clamp) * 1e6;
	return (
		<g>
			<Fade at={0} out={b}>
				<Txt x={960} y={170} at={W(0, '1923')} size={110} font={TITLE} weight={700} color={ACCENT}>1923</Txt>
				<Notes x={560} y={800} at={m0} n={interpolate(f, [m0, m1], [1, 30], clamp)} s={1.1} />
				<Txt x={560} y={880} at={m0} size={50} color={GREY}>German marks</Txt>
				<Stamp x={560} y={420} at={W(0, 'worthless')} text="WORTHLESS" size={80} />
				<Sfx at={W(0, 'worthless')} n="thud" v={0.4} />
				<Bread x={1350} y={640} at={W(0, 'loaf')} s={1.2} />
				{f > W(0, 'bread') && (
					<g>
						<text x={1350} y={800} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={74} fill={RED}>{fmt(price)}</text>
						<text x={1350} y={870} textAnchor="middle" fontFamily="Hand6" fontSize={48} fill={INK}>marks for one loaf</text>
					</g>
				)}
			</Fade>
			<Fade at={b} out={out}>
				<Txt x={960} y={170} at={W(1, '1929')} size={86} font={TITLE} weight={700}>1929: the Great Depression</Txt>
				<Ground y={780} at={b} />
				<House x={1650} y={780} at={b + 4} s={1.3} color={GREY} />
				<Txt x={1650} y={480} at={b + 10} size={44}>no work</Txt>
				<Crowd x={260} y={780} n={10} gap={115} s={0.62} at={W(1, 'great')} face="sad" pose={P.sad} />
				{f > W(1, '1932') && (
					<text x={960} y={330} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={100} fill={RED}>{fmt(jobless)}</text>
				)}
				<Txt x={960} y={410} at={W(1, '1932')} size={54}>Germans out of work by 1932</Txt>
			</Fade>
		</g>
	);
};

export const Votes: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const b = L(1) - 6;
	const base = 800, k = 13;
	return (
		<g>
			<Txt x={560} y={150} at={2} size={58} color={GREY}>Hitler's party, share of the vote</Txt>
			<R s={{t: 'line', a: [200, base, 920, base]}} o={{sw: 5}} at={0} dur={14} seed={2} />
			<Bar x={380} y={base} w={170} h={2.6 * k} at={W(0, '1928')} color={GREY} />
			<Txt x={380} y={base - 60} at={W(0, 'three')} size={60} font={TITLE} weight={700}>2.6%</Txt>
			<Txt x={380} y={base + 70} at={W(0, '1928')} size={52}>1928</Txt>
			<Bar x={740} y={base} w={170} h={37.3 * k} at={W(0, 'thirty')} color={RED} dur={26} />
			<Txt x={740} y={base - 37.3 * k - 30} at={W(0, 'thirty') + 20} size={60} font={TITLE} weight={700} color={RED}>37.3%</Txt>
			<Txt x={740} y={base + 70} at={W(0, '1932')} size={52}>1932</Txt>
			<Sfx at={W(0, 'thirty')} n="whoosh" v={0.3} />
			<Fade at={b} out={out}>
				<Ground y={780} at={b} x1={1060} x2={1860} />
				<Crowd x={1140} y={780} n={6} gap={130} s={0.62} at={b} face="worry" />
				<Bubble x={1270} y={330} w={300} h={130} at={W(1, 'enemy')} seed={31} />
				<Txt x={1270} y={350} at={W(1, 'enemy') + 4} size={56} color={RED}>an enemy</Txt>
				<Bubble x={1640} y={300} w={300} h={130} at={W(1, 'promise')} seed={33} tail={[-0.1, 1]} />
				<Txt x={1640} y={320} at={W(1, 'promise') + 4} size={56}>a promise</Txt>
				<Sfx at={W(1, 'enemy')} n="pop" v={0.3} />
				<Sfx at={W(1, 'promise')} n="pop" v={0.3} />
				<Txt x={1460} y={890} at={W(2, 'careful')} size={52} color={RED}>beware anyone selling both</Txt>
				<Mark type="underline" x={1170} y={895} w={580} h={0} at={W(2, 'both')} color={RED} />
			</Fade>
		</g>
	);
};
