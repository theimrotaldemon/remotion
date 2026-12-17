// Lesson 3 (it starts with words), Lesson 4 (propaganda), Lesson 5 (freedom lost legally)
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {useCues} from '../cues';
import {R, Txt, Mark, Arrow, Pop, Fade, INK, ACCENT, GREY, RED, BLUE, TITLE} from '../draw';
import {Stick, P, HERO, poseAt} from '../stick';
import {Bubble, Ground, House} from '../props';
import {DICTATOR, SUIT, Radio, Newspaper, Stamp, Domino, Flame, Parliament, Candle, Magnifier, Mic} from '../props3';
import {Crowd} from './a';
import {Sfx} from '../Main';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Staircase: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const b = L(1) - 6;
	const steps: [string, string, string][] = [['words', 'Words', '#cfc6b4'], ['boycotts', 'Boycotts', '#b9ae98'], ['laws', 'Laws', '#9e937e'], ['night', 'Night of terror', '#7d7464'], ['holocaust', 'The Holocaust', '#3b3a38']];
	return (
		<g>
			<Fade at={0} out={b}>
				{Array.from({length: 200}).map((_, i) => {
					const x = 170 + (i % 20) * 40, y = 300 + Math.floor(i / 20) * 40;
					const mine = i === 87;
					return f > 4 + (i % 20) + Math.floor(i / 20) ? <circle key={i} cx={x} cy={y} r={mine ? 14 : 11} fill={mine && f > W(0, 'jewish') ? BLUE : '#c9c1b0'} stroke={mine && f > W(0, 'jewish') ? INK : 'none'} strokeWidth={3} /> : null;
				})}
				<Mark type="circle" x={170 + 7 * 40 - 14} y={300 + 4 * 40 - 14} w={28} h={28} at={W(0, 'less')} color={BLUE} />
				<Txt x={550} y={220} at={W(0, 'less')} size={60} font={TITLE} weight={700} color={BLUE}>less than 1% of Germany</Txt>
				<Ground y={820} at={0} x1={1100} x2={1860} />
				<Stick x={1500} y={820} s={1.05} pose={P.point} look={DICTATOR} face="angry" at={2} seed={41} dir={-1} />
				<Bubble x={1500} y={260} w={420} h={140} at={W(0, 'everything')} seed={13} tail={[0, 1]} />
				<Txt x={1500} y={278} at={W(0, 'everything') + 4} size={52} color={RED}>"It's all their fault"</Txt>
				{[0, 1, 2].map((i) => <Arrow key={i} x1={1260} y1={440 + i * 50} x2={500 + i * 10} y2={470} at={W(0, 'blamed') + i * 4} color={RED} seed={20 + i * 3} bend={0} />)}
			</Fade>
			<Fade at={b} out={out}>
				{steps.map(([w, lab, col], i) => {
					const x0 = 140 + i * 340, top = 860 - (i + 1) * 110;
					const line = i === 0 ? 1 : i < 3 ? 1 : i === 3 ? 2 : 3;
					const at = W(line, w);
					return (
						<g key={w}>
							<R s={{t: 'rect', a: [x0, top, 340, 860 - top]}} o={{sw: 4, fill: col, fillStyle: i === 4 ? 'solid' : 'hachure', gap: 10}} at={at} dur={12} seed={30 + i} />
							<Txt x={x0 + 170} y={top - 24} at={at + 4} size={i === 4 ? 58 : 50} color={i === 4 ? RED : INK} font={i === 4 ? TITLE : undefined} weight={i === 4 ? 700 : 400}>{lab}</Txt>
							<Sfx at={at} n="thud" v={0.25 + i * 0.05} />
						</g>
					);
				})}
				<Txt x={560} y={190} at={W(3, 'six')} size={86} font={TITLE} weight={700} color={RED}>6,000,000 Jews murdered</Txt>
				<Txt x={560} y={270} at={W(3, 'millions')} size={54}>and millions of others</Txt>
				{[0, 1, 2].map((i) => <Candle key={i} x={1000 + i * 80} y={300} s={0.6} at={W(3, 'murdered') + i * 6} />)}
				<Txt x={560} y={420} at={W(4, 'step')} size={54}>each step made the next feel normal</Txt>
				<Mark type="circle" x={250} y={690} w={120} h={60} at={W(4, 'words')} color={RED} />
			</Fade>
		</g>
	);
};

export const Radio_: React.FC = () => {
	const f = useCurrentFrame();
	const {L, E, W, out} = useCues();
	const b = L(2) - 6, c = L(3) - 6;
	const n = Math.floor(interpolate(f, [W(2, 'same'), E(2)], [1, 18], clamp));
	return (
		<g>
			<Fade at={0} out={b}>
				<R s={{t: 'rect', a: [1150, 330, 620, 490]}} o={{sw: 5, fill: '#cfc6b4', fillStyle: 'hachure', gap: 12}} at={W(0, 'created')} dur={14} seed={3} />
				<R s={{t: 'rect', a: [1200, 360, 520, 90]}} o={{sw: 4, fill: '#fffaf0', fillStyle: 'solid'}} at={W(0, 'ministry')} dur={10} seed={4} />
				<Txt x={1460} y={420} at={W(0, 'ministry')} size={48} font={TITLE} weight={700}>Ministry of Propaganda</Txt>
				<Stick x={1340} y={820} s={0.9} pose={P.present} look={SUIT} face="flat" at={W(0, 'joseph') - 6} seed={47} />
				<Mic x={1520} y={820} at={W(0, 'joseph')} s={0.9} />
				<Txt x={1340} y={890} at={W(0, 'joseph')} size={46}>Joseph Goebbels</Txt>
				<Ground y={820} at={0} />
				{[0, 1, 2].map((i) => <Newspaper key={i} x={220 + i * 230} y={380} s={0.8} rot={(i - 1) * 6} at={W(1, 'newspapers') + i * 4} head={['DAILY', 'NEWS', 'PRESS'][i]} />)}
				<Stamp x={450} y={380} at={W(1, 'taken')} text="CONTROLLED" size={66} />
				<Sfx at={W(1, 'taken')} n="thud" v={0.4} />
				{[0, 1, 2, 3].map((i) => (
					<g key={i}>
						<House x={170 + i * 230} y={820} s={0.7} at={W(1, 'cheap') + i * 4} color={GREY} />
						<Radio x={170 + i * 230 + 70} y={720} s={0.35} at={W(1, 'radios') + i * 5} />
					</g>
				))}
				<Txt x={520} y={600} at={W(1, 'every')} size={50}>nearly every home</Txt>
			</Fade>
			<Fade at={b} out={c}>
				{Array.from({length: n}).map((_, i) => (
					<text key={i} x={220 + (i % 3) * 600 + ((i * 53) % 90)} y={150 + Math.floor(i / 3) * 110} fontFamily="Title6" fontWeight={700} fontSize={60} fill={i % 2 ? RED : INK} transform={`rotate(${((i * 37) % 9) - 4} ${220 + (i % 3) * 600} ${150 + Math.floor(i / 3) * 110})`}>"Blame them!"</text>
				))}
				<Ground y={860} at={b} />
				<Crowd x={260} y={860} n={12} gap={125} s={0.45} at={b} face="flat" />
			</Fade>
			<Fade at={c} out={out}>
				<Ground y={820} at={c} />
				<Stick x={760} y={820} s={1.1} pose={P.hold} look={HERO} face="calm" at={c} />
				<Newspaper x={1150} y={560} s={1.1} at={c + 4} head="ANGRY?" />
				<Magnifier x={1100} y={500} at={W(3, 'check')} s={1.0} />
				<Txt x={760} y={240} at={W(3, 'slow')} size={74} font={TITLE} weight={700}>slow down</Txt>
				<Txt x={1460} y={240} at={W(3, 'check')} size={74} font={TITLE} weight={700} color={ACCENT}>check the source</Txt>
			</Fade>
		</g>
	);
};

export const Dominoes: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const b = L(1) - 6;
	const D: [string, number, number][] = [
		['Chancellor (Jan 1933)', b + 6, W(1, 'burned')],
		['freedoms suspended', W(1, 'fire'), W(2, 'parliament')],
		['laws without parliament', W(2, 'laws'), W(2, 'banned')],
		['other parties banned', W(2, 'banned'), W(3, 'two')],
		['total power (1934)', W(3, 'two'), W(3, 'gone')],
	];
	return (
		<g>
			<Fade at={0} out={b}>
				<Ground y={820} at={0} />
				<Parliament x={1460} y={820} at={2} s={1.0} />
				<Stick x={760} y={820} s={1.0} pose={P.stand} look={DICTATOR} face="calm" at={W(0, 'hitler') - 6} seed={41} />
				{[0, 1, 2].map((i) => <Stick key={i} x={260 + i * 140} y={820} s={0.85} pose={i === 1 ? P.point : P.relaxed} look={{hair: i === 1 ? 'bald' : 'none', tie: true}} face="smile" at={W(0, 'men') + i * 3} seed={60 + i * 3} />)}
				<Bubble x={400} y={330} w={420} h={130} at={W(0, 'control')} seed={23} tail={[0, 1]} />
				<Txt x={400} y={348} at={W(0, 'control') + 4} size={48}>"We can control him."</Txt>
				<Txt x={760} y={190} at={W(0, 'legally')} size={66} font={TITLE} weight={700}>legally appointed Chancellor</Txt>
			</Fade>
			<Fade at={b} out={out}>
				<Ground y={760} at={b} />
				{D.map(([lab, at, fall], i) => (
					<g key={i}>
						<Domino x={240 + i * 360} y={760} at={b + i * 3} fall={fall} h={260} seed={70 + i} />
						<Txt x={240 + i * 360} y={830} at={at} size={40} w={320}>{lab}</Txt>
						<Sfx at={fall + 10} n="thud" v={0.3} />
					</g>
				))}
				<Flame x={600} y={460} at={W(1, 'burned')} s={0.8} out={W(2, 'parliament')} />
				<Txt x={960} y={200} at={W(3, 'democracy')} size={80} font={TITLE} weight={700}>democracy, gone in under 2 years</Txt>
				<Txt x={960} y={310} at={W(4, 'emergency')} size={60} color={RED}>one emergency at a time</Txt>
			</Fade>
		</g>
	);
};
