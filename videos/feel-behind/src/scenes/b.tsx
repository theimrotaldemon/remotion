// Part 2 (the highlight reel) + Part 3 (the finish line that moves)
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {useCues} from '../cues';
import {R, Txt, Mark, Arrow, Pop, Fade, INK, ACCENT, BLUE, RED, GREY, GREEN, YELLOW, TITLE, PAPER} from '../draw';
import {Stick, P, HERO, poseAt, walk, run, Pose} from '../stick';
import {Phone, Post, Ring, House, Briefcase, Coin, Heart, Bubble, Ground, Clock, Label, G, Trophy, Sun, Mountain, Flag, Treadmill, Star, Camera, Bed, Moon} from '../props';
import {Sfx} from '../Main';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const PhoneScene: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const checks = L(2);
	const ticks = Math.max(0, Math.min(17, Math.floor((f - W(2, 'dozens')) / 7)));
	const checking = f > W(2, 'dozens') && f < L(3) && Math.floor((f - W(2, 'dozens')) / 14) % 2 === 0;
	const scrollY = f > L(3) ? -((f - L(3)) * 4) % 520 : 0;
	return (
		<g>
			<Ground y={900} at={0} x1={80} x2={900} />
			<Stick x={420} y={900} s={1.15} look={HERO}
				pose={poseAt(f, [[0, P.stand], [L(0) + 30, P.think], [W(1, 'phone'), P.point], [checks, P.stand], ...(checking ? [[checks + 1, P.phone] as [number, Pose]] : []), [L(3), P.point]], 6)}
				face={f > W(2, 'losing') && f < L(3) ? 'sad' : f > checks && f < L(3) ? 'flat' : 'calm'} at={0} />
			<Txt x={420} y={300} at={L(0) + 20} size={120} font={TITLE} weight={700} color={GREY} out={W(1, 'phone') - 4}>?</Txt>
			{/* the giant phone */}
			<Phone x={1180} y={520} s={3} at={W(1, 'phone') - 4} seed={30} />
			<Sfx at={W(1, 'phone')} n="pop" v={0.4} />
			<clipPath id="screen"><rect x={1180 - 150} y={520 - 290} width={300} height={500} /></clipPath>
			<g clipPath="url(#screen)">
				{f > W(1, 'phone') + 10 && f < L(3) && (
					<g>
						<Txt x={1180} y={420} at={W(2, 'dozens')} size={44} color={INK}>checks today:</Txt>
						<Txt x={1180} y={560} at={W(2, 'dozens')} size={130} font={TITLE} weight={700} color={RED} dur={1}>{String(ticks * 4 + 3)}</Txt>
					</g>
				)}
				{f >= L(3) && (
					<g transform={`translate(0 ${scrollY})`}>
						{[0, 1, 2, 3].map((k) => (
							<g key={k}>
								<Post x={1180} y={420 + k * 520} s={0.75} at={L(3)} seed={40 + k} likes={['9.1k', '12k', '4.4k', '30k'][k]}>
									{k % 4 === 0 && <Trophy x={0} y={20} at={L(3)} s={0.9} />}
									{k % 4 === 1 && <Ring x={0} y={-70} at={L(3)} s={1.2} />}
									{k % 4 === 2 && <Sun x={0} y={-60} at={L(3)} s={0.5} />}
									{k % 4 === 3 && <House x={0} y={20} at={L(3)} s={0.8} />}
								</Post>
								<Post x={1180} y={420 + (k + 4) * 520} s={0.75} at={L(3)} seed={50 + k} />
							</g>
						))}
					</g>
				)}
			</g>
			{/* tiny chances to lose */}
			{Array.from({length: 6}).map((_, i) => (
				<Arrow key={i} x1={1520 + (i % 3) * 90} y1={300 + Math.floor(i / 3) * 170} x2={1520 + (i % 3) * 90} y2={380 + Math.floor(i / 3) * 170} at={W(2, 'every') + i * 6} dur={6} color={RED} seed={60 + i} out={L(3) - 4} />
			))}
			<Txt x={1610} y={680} at={W(2, 'losing')} size={50} color={RED} out={L(3) - 4}>"I'm losing"</Txt>
			{/* cut, filtered, chosen */}
			{(['cut', 'filtered', 'chosen'] as const).map((w, i) => (
				<g key={w}>
					<Txt x={1600} y={330 + i * 180} at={W(3, w)} size={70} font={TITLE} weight={700} color={ACCENT} rot={-5} out={out}>{w === 'chosen' ? 'chosen' : w}</Txt>
					<Mark type="box" x={1510} y={270 + i * 180} w={180} h={80} at={W(3, w) + 6} color={ACCENT} dur={10} seed={70 + i} out={out} />
					<Sfx at={W(3, w)} n="tick" v={0.35} />
				</g>
			))}
			<Txt x={420} y={250} at={W(3, 'best')} size={56} color={INK} out={out}>best moments only</Txt>
		</g>
	);
};

const Sweat: React.FC<{x: number; y: number; at: number}> = ({x, y, at}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const d = ((f - at) % 30) * 1.5;
	return <path d={`M${x} ${y + d} q-8 14 0 18 q8 -4 0 -18`} fill="#7fb8e6" stroke={BLUE} strokeWidth={2} opacity={1 - d / 45} />;
};

export const Stage: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const pairEnd = L(3) - 8;
	const p0 = [0, L(1) - 6];
	const p1 = [L(1) - 4, L(2) - 6];
	const p2 = [L(2) - 4, pairEnd];
	return (
		<g>
			<Fade at={0} out={pairEnd}>
				<Txt x={480} y={150} at={2} size={64} font={TITLE} weight={700} color={ACCENT}>what you see</Txt>
				<Txt x={1440} y={150} at={10} size={64} font={TITLE} weight={700} color={GREY}>what you don't</Txt>
				<R s={{t: 'line', a: [960, 120, 960, 940]}} o={{sw: 3, stroke: GREY}} at={6} dur={18} seed={2} />
				{/* spotlight */}
				<path d="M420 120 L180 880 L780 880 Z" fill="#fff3b0" opacity={interpolate(f, [8, 20], [0, 0.55], clamp)} />
				<R s={{t: 'ellipse', a: [480, 880, 600, 60]}} o={{sw: 3, stroke: '#e9c36b', fill: '#fff3b0', fillStyle: 'solid'}} at={10} dur={10} seed={3} />
				<Ground y={880} at={6} x1={1000} x2={1880} seed={4} />
			</Fade>
			{/* promotion vs panic */}
			<Fade at={p0[0]} out={p0[1]}>
				<Stick x={480} y={880} s={1.05} pose={P.cheer} look={{tie: true, hair: 'spiky'}} face="big" at={4} seed={20} />
				<Trophy x={300} y={880} s={0.9} at={W(0, 'promotion')} />
				<Txt x={700} y={420} at={W(0, 'promotion')} size={56} rot={-6} color={ACCENT}>Promoted!</Txt>
				<Stick x={1440} y={880} s={1.05} pose={P.headInHands} look={{tie: true, hair: 'spiky'}} face="worry" at={W(0, 'panic') - 6} seed={20} />
				<Sweat x={1500} y={520} at={W(0, 'panic')} />
				<Sweat x={1380} y={540} at={W(0, 'panic') + 12} />
				<Txt x={1440} y={420} at={W(0, 'panic')} size={56} color={RED}>3 sleepless weeks</Txt>
			</Fade>
			{/* wedding vs arguments */}
			<Fade at={p1[0]} out={p1[1]}>
				<Stick x={400} y={880} s={1} pose={P.hug} look={{hair: 'spiky', tie: true}} face="smile" seed={30} />
				<Stick x={560} y={880} s={1} pose={P.hug} look={{hair: 'long', dress: true}} face="smile" dir={-1} seed={31} />
				<Heart x={480} y={380} s={0.8} at={W(1, 'wedding')} />
				<Camera x={720} y={300} s={0.7} at={W(1, 'photos')} />
				<Stick x={1330} y={880} s={1} pose={P.point} look={{hair: 'spiky'}} face="open" seed={30} at={W(1, 'arguments') - 8} />
				<Stick x={1560} y={880} s={1} pose={P.point} look={{hair: 'long', dress: true}} face="open" dir={-1} seed={31} at={W(1, 'arguments') - 8} />
				<Bubble x={1330} y={380} w={180} h={110} at={W(1, 'arguments')} seed={32} tail={[0.2, 1]} />
				<Txt x={1330} y={400} at={W(1, 'arguments') + 4} size={60} font={TITLE} weight={700} color={RED}>#@!</Txt>
				<Bubble x={1570} y={330} w={180} h={110} at={W(1, 'arguments') + 8} seed={33} tail={[-0.2, 1]} />
				<Txt x={1570} y={350} at={W(1, 'arguments') + 12} size={60} font={TITLE} weight={700} color={RED}>!!!</Txt>
			</Fade>
			{/* beach vs bill */}
			<Fade at={p2[0]} out={p2[1]}>
				<Sun x={700} y={300} at={W(2, 'beach')} s={0.7} />
				<R s={{t: 'curve', pts: [[200, 880], [480, 860], [760, 880]]}} o={{sw: 3, stroke: '#d9b56a', fill: '#f3dfa8', fillStyle: 'hachure'}} at={W(2, 'beach')} dur={10} seed={40} />
				<Stick x={460} y={880} s={1} pose={P.cheer} look={{hair: 'cap'}} face="big" seed={41} at={W(2, 'beach') - 4} />
				<Stick x={1300} y={880} s={1} pose={P.hold} look={{hair: 'cap'}} face="worry" seed={41} at={W(2, 'credit') - 6} />
				<G x={1500} y={460}>
					<R s={{t: 'rect', a: [-70, -150, 140, interpolate(f, [W(2, 'bill'), W(2, 'bill') + 30], [60, 480], clamp)]}} o={{sw: 3, fill: '#fffaf0', fillStyle: 'solid', rough: 0.6}} at={W(2, 'credit')} dur={6} seed={42} boil={false} />
					{Array.from({length: 9}).map((_, i) => <R key={i} s={{t: 'line', a: [-50, -110 + i * 45, 40, -110 + i * 45]}} o={{sw: 2, stroke: GREY, single: true}} at={W(2, 'bill') + i * 3} dur={3} seed={43 + i} />)}
					<Txt x={0} y={360} at={W(2, 'bill') + 30} size={50} color={RED}>$$$</Txt>
				</G>
				<Sfx at={W(2, 'bill')} n="scratch" v={0.25} />
			</Fade>
			{/* your own film: every boring frame */}
			<Fade at={pairEnd + 4} out={L(4) - 6}>
				<R s={{t: 'rect', a: [120, 320, 1680, 380]}} o={{sw: 5, fill: '#3a3733', fillStyle: 'solid'}} at={pairEnd + 4} dur={14} seed={50} />
				{Array.from({length: 22}).map((_, i) => <rect key={i} x={140 + i * 76} y={334} width={36} height={22} fill={PAPER} opacity={f > pairEnd + 14 ? 1 : 0} />)}
				{Array.from({length: 22}).map((_, i) => <rect key={'b' + i} x={140 + i * 76} y={664} width={36} height={22} fill={PAPER} opacity={f > pairEnd + 14 ? 1 : 0} />)}
				{[0, 1, 2, 3].map((i) => <R key={i} s={{t: 'rect', a: [160 + i * 410, 370, 370, 280]}} o={{sw: 3, fill: '#fffaf0', fillStyle: 'solid'}} at={pairEnd + 10 + i * 3} dur={8} seed={51 + i} />)}
				{/* boring */}
				<Stick x={345} y={620} s={0.6} pose={P.sit} look={HERO} face="flat" at={W(3, 'boring')} />
				<R s={{t: 'rect', a: [250, 560, 190, 60]}} o={{sw: 3, fill: '#9b7b5a', fillStyle: 'hachure'}} at={W(3, 'boring')} dur={8} seed={56} />
				<Txt x={345} y={420} at={W(3, 'boring')} size={40} color={GREY}>zzz...</Txt>
				{/* doubts */}
				<Stick x={755} y={630} s={0.6} pose={P.think} look={HERO} face="worry" at={W(3, 'doubts')} />
				<Txt x={850} y={470} at={W(3, 'doubts')} size={70} font={TITLE} weight={700} color={GREY}>?</Txt>
				<Txt x={680} y={440} at={W(3, 'doubts') + 6} size={50} font={TITLE} weight={700} color={GREY}>?</Txt>
				{/* 3am */}
				<Clock x={1080} y={510} s={0.8} at={W(3, 'worries')} spin={0} />
				<Txt x={1080} y={630} at={W(3, 'three')} size={40} color={BLUE}>3:00 am</Txt>
				{/* more */}
				<Txt x={1580} y={530} at={W(3, 'morning') + 4} size={60} color={GREY}>...</Txt>
				<Label x={960} y={790} at={W(3, 'every')}>your whole unedited film</Label>
			</Fade>
			{/* behind the scenes vs highlight reel */}
			<Fade at={L(4) - 4}>
				<R s={{t: 'rect', a: [140, 260, 700, 460]}} o={{sw: 4, fill: '#ece5d6', fillStyle: 'solid'}} at={L(4)} dur={12} seed={60} out={out} />
				<Stick x={490} y={650} s={0.9} pose={P.sad} look={HERO} face="flat" at={L(4)} out={out} />
				<R s={{t: 'curve', pts: [[200, 300], [260, 380], [210, 460], [300, 520]]}} o={{sw: 3, stroke: GREY}} at={L(4) + 6} dur={10} seed={61} out={out} />
				<Txt x={490} y={800} at={W(4, 'behind')} size={56} out={out}>your behind the scenes</Txt>
				<Txt x={960} y={520} at={W(4, 'everyone') - 6} size={80} font={TITLE} weight={700} color={RED} out={out}>vs</Txt>
				<R s={{t: 'rect', a: [1080, 260, 700, 460]}} o={{sw: 4, fill: '#fff3b0', fillStyle: 'solid'}} at={W(4, 'everyone')} dur={12} seed={62} out={out} />
				<Stick x={1430} y={650} s={0.9} pose={P.cheer} look={{hair: 'spiky', tie: true}} face="big" at={W(4, 'everyone')} seed={9} out={out} />
				{[0, 1, 2, 3, 4].map((i) => <Star key={i} x={1140 + i * 150} y={i % 2 ? 300 : 340} s={0.5} at={W(4, 'highlight') + i * 3} out={out} />)}
				<Txt x={1430} y={800} at={W(4, 'highlight')} size={56} out={out}>their highlight reel</Txt>
				<Mark type="circle" x={1100} y={260} w={660} h={460} at={W(4, 'reel') + 6} color={RED} dur={16} out={out} />
			</Fade>
		</g>
	);
};

export const Frankenstein: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const corners: [number, number, string][] = [[300, 380, 'career'], [1620, 380, 'body'], [300, 820, 'travel'], [1620, 820, 'relationship']];
	const stitch = L(3); void stitch;
	const g = interpolate(f, [W(3, 'perfect'), W(3, 'perfect') + 20], [0, 1], clamp);
	const vanish = interpolate(f, [W(5, 'exist') - 4, W(5, 'exist') + 26], [1, 0.12], clamp);
	return (
		<g>
			{/* 1 + 1 + 1 ... */}
			<Fade at={0} out={W(1, 'hundreds') - 4}>
				<Txt x={960} y={330} at={W(0, 'math')} size={110} font={TITLE} weight={700}>you  vs  1 person</Txt>
				<Stick x={960} y={880} s={1} pose={P.think} look={HERO} face="worry" at={4} />
				<Mark type="strike" x={1180} y={250} w={300} h={90} at={W(1, 'one') + 6} color={RED} dur={10} />
			</Fade>
			{/* hundreds of them */}
			<Fade at={W(1, 'hundreds') - 4} out={L(2) - 4}>
				{Array.from({length: 84}).map((_, i) => {
					const c = i % 14, r = Math.floor(i / 14);
					return <Stick key={i} x={160 + c * 123 + (r % 2) * 40} y={360 + r * 105} s={0.3} pose={i % 3 ? P.stand : P.wave} face="smile" at={W(1, 'hundreds') + (c + r) * 1.5} seed={i} blink={false}
						look={{hair: (['bun', 'none', 'cap', 'long', 'spiky', 'tuft'] as const)[i % 6], dress: i % 5 === 1, tie: i % 7 === 3}} />;
				})}
				<Txt x={960} y={200} at={W(1, 'hundreds')} size={70} font={TITLE} weight={700} color={RED}>you vs hundreds</Txt>
			</Fade>
			{/* their best parts */}
			<Fade at={L(2) - 2} out={out}>
				<G x={0} y={0}>
					{/* career */}
					<Stick x={300} y={380} s={0.6} pose={P.cheer} look={{tie: true, hair: 'spiky'}} face="big" at={W(2, 'career')} seed={1} out={W(3, 'together') + 6} />
					<Briefcase x={420} y={300} s={0.5} at={W(2, 'career')} out={W(3, 'together') + 6} />
					<Label x={300} y={440} at={W(2, 'career')} out={W(3, 'together') + 6}>career</Label>
					{/* body */}
					<Stick x={1620} y={380} s={0.6} pose={{...P.cheer, a1: [120, -70], a2: [-120, 70]}} look={{hair: 'cap'}} face="smile" at={W(2, 'body')} seed={2} out={W(3, 'together') + 6} />
					<Label x={1620} y={440} at={W(2, 'body')} out={W(3, 'together') + 6}>body</Label>
					{/* travel */}
					<Mountain x={300} y={800} s={0.4} at={W(2, 'travel')} out={W(3, 'together') + 6} />
					<Sun x={400} y={640} s={0.3} at={W(2, 'travel')} out={W(3, 'together') + 6} />
					<Label x={300} y={870} at={W(2, 'travel')} out={W(3, 'together') + 6}>travel</Label>
					{/* relationship */}
					<Stick x={1570} y={800} s={0.5} pose={P.hug} look={{hair: 'spiky'}} face="smile" at={W(2, 'relationship')} seed={3} out={W(3, 'together') + 6} />
					<Stick x={1670} y={800} s={0.5} pose={P.hug} look={{hair: 'long', dress: true}} face="smile" dir={-1} at={W(2, 'relationship')} seed={4} out={W(3, 'together') + 6} />
					<Heart x={1620} y={590} s={0.5} at={W(2, 'relationship')} out={W(3, 'together') + 6} />
					<Label x={1620} y={870} at={W(2, 'relationship')} out={W(3, 'together') + 6}>relationship</Label>
				</G>
				{corners.map(([x, y], i) => (
					<Arrow key={i} x1={x < 960 ? x + 180 : x - 180} y1={y - 120} x2={x < 960 ? 820 : 1100} y2={y < 600 ? 450 : 650} at={W(3, 'stitches') + i * 4} dur={14} color={GREY} seed={20 + i} bend={0.1} out={W(3, 'together') + 20} />
				))}
				{/* the perfect imaginary person */}
				<g opacity={vanish}>
					{g > 0 && <ellipse cx={960} cy={560} rx={260 * g} ry={330 * g} fill="#fff3b0" opacity={0.6 * g} />}
					<Stick x={960} y={860} s={1.35} pose={{...P.cheer, a1: [120, -70], a2: [-120, 70]}} look={{tie: true, hair: 'spiky', color: '#b88a1e'}} face="big" at={W(3, 'together')} seed={50} />
					{[0, 1, 2, 3, 4, 5].map((i) => <Star key={i} x={960 + Math.cos(i) * 300} y={520 + Math.sin(i * 1.7) * 280} s={0.5} at={W(3, 'perfect') + i * 3} />)}
					<Txt x={960} y={190} at={W(3, 'imaginary')} size={70} font={TITLE} weight={700} color={'#b88a1e'}>Mr. Perfect</Txt>
					<Briefcase x={1130} y={720} s={0.4} at={W(3, 'together') + 4} />
					<Heart x={800} y={400} s={0.4} at={W(3, 'together') + 8} />
				</g>
				<Mark type="cross" x={720} y={230} w={480} h={640} at={W(5, 'exist')} color={RED} dur={14} />
				<Txt x={1460} y={260} at={W(5, 'exist') + 6} size={70} font={TITLE} weight={700} color={RED} rot={-6}>doesn't exist</Txt>
				<Sfx at={W(5, 'exist')} n="scratch" v={0.35} />
				{/* you, looking up */}
				<Stick x={1500} y={880} s={0.7} pose={poseAt(f, [[0, P.sad], [W(5, 'nobody'), P.shrug]], 10)} look={HERO} face={f > W(5, 'exist') + 10 ? 'calm' : 'sad'} dir={-1} eyes={-4} at={L(4) - 4} />
				<Bubble x={1640} y={480} w={230} h={120} thought at={W(4, 'why')} tail={[-0.3, 1]} seed={60} />
				<Txt x={1640} y={500} at={W(4, 'why') + 4} size={44}>why not me?</Txt>
			</Fade>
		</g>
	);
};

export const FinishLine: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const gotJob = W(2, 'get');
	const runStart = W(2, 'think');
	const move = W(4, 'moves');
	// hero runs to the first line, celebrates, then the lines move away
	const heroX = interpolate(f, [runStart, gotJob], [260, 1150], clamp) + interpolate(f, [L(5), L(5) + 100], [0, 300], clamp);
	const ribbonBroken = f > gotJob;
	const pan = interpolate(f, [L(5), L(5) + 80], [0, -700], clamp);
	const heroPose = f < runStart ? P.stand : f < gotJob ? run(f) : f < L(4) ? (Math.floor(f / 20) % 2 ? P.cheer : {...P.cheer, a1: [140, 20] as [number, number]}) : f < L(5) ? P.stand : run(f, 0.8);
	return (
		<g>
			{/* someone who made it */}
			<Fade at={0} out={L(2) - 6}>
				<Mountain x={1300} y={880} w={700} h={420} at={0} />
				<Flag x={1290} y={470} at={8} color={ACCENT} />
				<Stick x={1230} y={480} s={0.55} pose={{...P.stand, a1: [140, 30]}} look={{tie: true, glasses: true}} face="flat" at={10} seed={7} />
				<Bubble x={1560} y={260} w={320} h={130} at={W(0, 'admit')} tail={[-0.5, 1]} seed={8} />
				<Txt x={1560} y={275} at={W(0, 'admit') + 4} size={44}>psst... it's still there</Txt>
				<Stick x={480} y={880} s={1.05} pose={P.think} look={HERO} face="calm" at={2} />
				<Txt x={480} y={380} at={W(1, 'arrive')} size={60} color={RED}>"behind" doesn't leave</Txt>
				<Ground y={880} at={0} />
			</Fade>
			<g transform={`translate(${pan} 0)`}>
				<Fade at={L(2) - 4}>
					<R s={{t: 'line', a: [0, 880, 3000, 882]}} o={{sw: 4}} at={L(2) - 4} dur={20} seed={10} />
					{/* first finish line */}
					<R s={{t: 'line', a: [1200, 880, 1200, 600]}} o={{sw: 5}} at={L(2)} dur={8} seed={11} out={move} />
					<R s={{t: 'line', a: [1220, 880, 1220, 600]}} o={{sw: 5, stroke: GREY}} at={L(2)} dur={8} seed={12} out={move} />
					{!ribbonBroken && <R s={{t: 'line', a: [1200, 720, 1220, 720]}} o={{sw: 5, stroke: RED}} at={L(2) + 4} dur={4} seed={13} />}
					{ribbonBroken && f < move && <>
						<path d={`M1200 720 q-30 ${20 + Math.sin(f / 5) * 6} -60 60`} stroke={RED} strokeWidth={5} fill="none" />
						<path d={`M1220 720 q30 ${20 + Math.cos(f / 5) * 6} 60 60`} stroke={RED} strokeWidth={5} fill="none" />
					</>}
					<Txt x={1210} y={560} at={W(2, 'job')} size={60} font={TITLE} weight={700} color={ACCENT} out={move}>THE JOB</Txt>
					<Sfx at={gotJob} n="ding" v={0.35} />
					{/* confetti */}
					{f > gotJob && f < L(4) + 20 && Array.from({length: 40}).map((_, i) => {
						const t = f - gotJob;
						const x = 1150 + Math.sin(i * 12.9) * 400 + Math.sin(t / 10 + i) * 20;
						const y = 200 + ((i * 37) % 200) + t * (2 + (i % 4)) * 0.6;
						return <rect key={i} x={x} y={y % 900} width={12} height={20} transform={`rotate(${t * 4 + i * 30} ${x} ${y % 900})`} fill={[ACCENT, BLUE, YELLOW, GREEN, RED][i % 5]} opacity={interpolate(f, [L(4), L(4) + 20], [1, 0], clamp)} />;
					})}
					{/* friends */}
					{[[980, 1], [1420, -1], [1560, -1]].map(([x, d], i) => (
						<Stick key={i} x={x} y={880} s={0.85} pose={Math.floor((f + i * 7) / 15) % 2 ? P.cheer : P.wave} look={{hair: (['bun', 'cap', 'long'] as const)[i], dress: i === 2}} face="big" dir={d as 1 | -1} seed={30 + i} at={W(3, 'friends') + i * 5} out={L(4) + 10} />
					))}
					<Txt x={1190} y={300} at={W(3, 'exhale')} size={80} font={TITLE} weight={700} color={GREEN} out={L(4) + 10}>phew!</Txt>
					{/* the line moves */}
					<G x={interpolate(f, [move, move + 30], [1210, 1800], clamp)} y={0}>
						<R s={{t: 'line', a: [-10, 880, -10, 600]}} o={{sw: 5}} at={move} dur={8} seed={14} />
						<R s={{t: 'line', a: [10, 880, 10, 600]}} o={{sw: 5, stroke: GREY}} at={move} dur={8} seed={15} />
						<R s={{t: 'line', a: [-10, 720, 10, 720]}} o={{sw: 5, stroke: RED}} at={move + 4} dur={4} seed={16} />
					</G>
					<Sfx at={move} n="whoosh" v={0.35} />
					<Txt x={1800} y={560} at={W(5, 'title')} size={50} font={TITLE} weight={700} color={ACCENT}>next title</Txt>
					<G x={2300} y={0}>
						<Flag x={0} y={880} at={W(5, 'salary') - 4} color={GREEN} />
						<Txt x={30} y={600} at={W(5, 'salary')} size={50} font={TITLE} weight={700} color={GREEN}>bigger salary</Txt>
					</G>
					<G x={2620} y={0}>
						<House x={0} y={880} at={W(5, 'apartment') - 4} s={0.9} color={BLUE} />
						<Txt x={0} y={620} at={W(5, 'apartment')} size={50} font={TITLE} weight={700} color={BLUE}>nicer place</Txt>
					</G>
					<Stick x={heroX} y={880} s={1} pose={heroPose} look={HERO} face={f < L(4) && f > gotJob ? 'big' : f > move ? 'worry' : 'calm'} at={L(2) - 4} />
				</Fade>
			</g>
		</g>
	);
};

export const TreadmillScene: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const s2 = L(2) - 6;
	const s3 = L(3) - 6;
	const cloudX = interpolate(f, [L(3), L(4)], [200, 1500], clamp);
	return (
		<g>
			<Fade at={0} out={s2}>
				<Treadmill x={860} y={820} at={0} w={620} />
				<Stick x={800} y={820} s={1.15} pose={run(f, 0.9)} look={HERO} face={f > L(1) ? 'worry' : 'calm'} at={6} />
				{/* the thing dangling ahead */}
				<R s={{t: 'curve', pts: [[1160, 620], [1300, 330], [1460, 300]]}} o={{sw: 5, stroke: '#8a5a35'}} at={W(1, 'next') - 20} dur={12} seed={5} />
				<path d={`M1460 300 L${1460 + Math.sin(f / 9) * 10} 420`} stroke={INK} strokeWidth={2} opacity={f > W(1, 'next') - 8 ? 1 : 0} />
				<Star x={1460 + Math.sin(f / 9) * 10} y={440} s={0.9} at={W(1, 'next') - 6} />
				<Txt x={1600} y={560} at={W(1, 'next')} size={50} color={ACCENT}>the next thing</Txt>
				<Txt x={960} y={220} at={W(0, 'hedonic')} size={110} font={TITLE} weight={700}>the hedonic treadmill</Txt>
				<Mark type="underline" x={560} y={230} w={800} h={0} at={W(0, 'treadmill') + 10} />
				{/* what we gained, piling up behind */}
				<Coin x={380} y={800} s={0.6} at={W(1, 'gain')} />
				<House x={260} y={860} s={0.5} at={W(1, 'gain') + 4} />
				<Trophy x={460} y={860} s={0.5} at={W(1, 'gain') + 8} />
				<Txt x={350} y={600} at={W(1, 'used')} size={44} color={GREY}>"normal" now</Txt>
				<Sfx at={W(1, 'gain')} n="pop" v={0.3} />
			</Fade>
			{/* millionaire vs billionaire; awake at the top */}
			<Fade at={s2} out={s3}>
				<R s={{t: 'rect', a: [260, 700, 260, 180]}} o={{sw: 4, fill: '#f1e2c4', fillStyle: 'hachure'}} at={s2 + 2} dur={10} seed={20} />
				<R s={{t: 'rect', a: [600, 440, 260, 440]}} o={{sw: 4, fill: '#f6d68a', fillStyle: 'hachure'}} at={W(2, 'billionaire') - 4} dur={12} seed={21} />
				<Stick x={390} y={700} s={0.8} pose={P.sad} look={{tie: true}} face="worry" eyes={4} at={W(2, 'millionaire')} seed={22} />
				<Txt x={390} y={800} at={W(2, 'millionaire')} size={60} font={TITLE} weight={700} color={GREEN}>$1M</Txt>
				<Stick x={730} y={440} s={0.8} pose={P.cheer} look={{tie: true, glasses: true}} face="big" at={W(2, 'billionaire')} seed={23} />
				<Txt x={730} y={560} at={W(2, 'billionaire')} size={60} font={TITLE} weight={700} color={GREEN}>$1B</Txt>
				<Mountain x={1420} y={880} w={700} h={520} at={W(2, 'top') - 6} />
				<Moon x={1720} y={220} s={0.6} at={W(2, 'night')} />
				<Stick x={1400} y={380} s={0.55} pose={P.sitSad} look={{tie: true, glasses: true}} face="worry" at={W(2, 'top')} seed={23} />
				<Bubble x={1220} y={220} w={220} h={110} thought tail={[0.5, 1]} at={W(2, 'comparing')} seed={24} />
				<Txt x={1220} y={240} at={W(2, 'comparing') + 4} size={44}>but they...</Txt>
			</Fade>
			{/* the cloud that follows */}
			<Fade at={s3}>
				<Ground y={880} at={s3} />
				<Stick x={cloudX} y={880} s={1} pose={f < L(4) ? run(f) : poseAt(f, [[L(4), P.stand], [L(5), P.point]], 8)} look={HERO} face={f < L(4) ? 'worry' : 'calm'} at={s3 + 2} />
				<G x={cloudX + 10} y={interpolate(f, [L(4), L(4) + 30], [440, 300], clamp)}>
					<R s={{t: 'path', d: 'M-90 14 Q-110 -36 -60 -44 Q-50 -90 0 -76 Q50 -100 70 -50 Q120 -38 96 14 Z'}} o={{sw: 4, fill: '#6f6a63', fillStyle: 'hachure', gap: 7, stroke: '#4a4640'}} at={L(3)} dur={12} seed={30} out={L(4) + 20} />
					<Txt x={0} y={-10} at={L(3) + 8} size={36} color={PAPER} out={L(4) + 20}>behind</Txt>
				</G>
				<G x={1500} y={880}>
					<R s={{t: 'path', d: 'M0 0 C-40 -60 -50 -90 -50 -110 A50 50 0 1 1 50 -110 C50 -90 40 -60 0 0 Z'}} o={{sw: 4, stroke: RED, fill: '#f0a39b', fillStyle: 'solid'}} at={W(4, 'where')} dur={12} seed={31} out={L(5) + 10} />
					<Txt x={0} y={-190} at={W(4, 'where') + 6} size={44} out={L(5) + 10}>you are here</Txt>
				</G>
				<G x={1120} y={480}>
					<R s={{t: 'rect', a: [-320, -50, 640, 100]}} o={{sw: 4, fill: '#f2d27a', fillStyle: 'solid'}} at={W(5, 'measuring') - 8} dur={14} seed={32} />
					{Array.from({length: 20}).map((_, i) => <line key={i} x1={-300 + i * 31} y1={-50} x2={-300 + i * 31} y2={i % 2 ? -28 : -14} stroke={INK} strokeWidth={3} opacity={f > W(5, 'measuring') ? 1 : 0} />)}
					<Txt x={0} y={30} at={W(5, 'measuring')} size={40}>how you measure</Txt>
					<Mark type="circle" x={-320} y={-50} w={640} h={100} at={W(5, 'measuring') + 12} color={ACCENT} out={out} />
				</G>
			</Fade>
		</g>
	);
};

export {Bed, Ring, Coin, Label, Pop, Clock};
