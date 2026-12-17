// Lesson 6 (silence is a choice), Lesson 7 (power without limits), and the close
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {useCues} from '../cues';
import {R, Txt, Mark, Arrow, Pop, Fade, INK, ACCENT, GREY, RED, TITLE} from '../draw';
import {Stick, P, HERO, poseAt} from '../stick';
import {Bubble, Ground, Sun} from '../props';
import {Seal} from '../props2';
import {DICTATOR, SOLDIER, SUIT, STUDENT, Leaflet, Rose, Candle, Stamp, Field, Ruins, Snow, Warn, Bar} from '../props3';
import {Crowd} from './a';
import {Sfx} from '../Main';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Bystanders: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const b = L(1) - 6;
	return (
		<g>
			<Fade at={0} out={b}>
				<Ground y={820} at={0} />
				<Crowd x={240} y={820} n={12} gap={130} s={0.7} at={2} face="flat" turnAway={W(0, 'looked')} />
				<Txt x={960} y={220} at={W(0, 'fanatics')} size={66} font={TITLE} weight={700}>most weren't fanatics...</Txt>
				<Txt x={960} y={320} at={W(0, 'looked')} size={62} color={RED}>they just looked away</Txt>
			</Fade>
			<Fade at={b} out={out}>
				<Ground y={820} at={b} />
				<Stick x={300} y={820} s={1.0} pose={P.write} look={{hair: 'bald', glasses: true, robe: '#3b3a38'}} face="sad" at={b} seed={51} />
				<Txt x={300} y={890} at={W(1, 'pastor')} size={44}>Martin Niemöller, pastor</Txt>
				<R s={{t: 'rect', a: [560, 120, 1240, 420]}} o={{sw: 4, fill: '#fffaf0', fillStyle: 'solid'}} at={W(1, 'wrote')} dur={12} seed={5} />
				<Txt x={1180} y={230} at={W(1, 'first')} size={58} w={1100}>"First they came for the communists,</Txt>
				<Txt x={1180} y={320} at={W(1, 'did')} size={58} w={1000}>and I did not speak out..."</Txt>
				<Txt x={1180} y={440} at={W(2, 'me')} size={58} color={RED} w={1100}>"Then they came for me, and there was</Txt>
				<Txt x={1180} y={510} at={W(2, 'one')} size={58} color={RED} w={900}>no one left to speak for me."</Txt>
				{[0, 1, 2, 3, 4].map((i) => <Stick key={i} x={800 + i * 200} y={820} s={0.6} pose={P.stand} look={{hair: (['cap', 'bun', 'spiky', 'long', 'none'] as const)[i]}} face="flat" at={b + 4} out={W(1, 'communists') + 30 + i * 14} seed={70 + i * 3} />)}
				<Stick x={1200} y={820} s={0.7} pose={P.sad} look={HERO} face="worry" at={W(2, 'me')} />
			</Fade>
		</g>
	);
};

export const WhiteRose: React.FC = () => {
	const {L, W, out} = useCues();
	const b = L(1) - 6, c = L(2) - 6;
	return (
		<g>
			<Fade at={0} out={b}>
				<Rose x={280} y={820} at={2} s={1.4} />
				<Txt x={960} y={190} at={W(0, 'white')} size={90} font={TITLE} weight={700}>The White Rose</Txt>
				<Ground y={820} at={0} />
				{[0, 1, 2].map((i) => <Stick key={i} x={700 + i * 170} y={820} s={0.85} pose={i === 1 ? P.write : P.hold} look={i === 1 ? STUDENT : {hair: (['tuft', 'none'] as const)[i ? 1 : 0]}} face="calm" at={W(0, 'students') + i * 3} seed={80 + i * 3} />)}
				{[0, 1, 2, 3, 4, 5].map((i) => <Leaflet key={i} x={1250 + (i % 3) * 210} y={430 + Math.floor(i / 3) * 200} at={W(0, 'leaflets') + i * 5} rot={(i - 2) * 8} seed={i} />)}
				<Sfx at={W(0, 'leaflets')} n="whoosh" v={0.3} />
			</Fade>
			<Fade at={b} out={c}>
				<Txt x={960} y={260} at={W(1, 'sophie')} size={110} font={TITLE} weight={700}>Sophie Scholl</Txt>
				<Txt x={960} y={360} at={W(1, 'sophie') + 10} size={56} color={GREY}>1921 to 1943</Txt>
				<Txt x={960} y={460} at={W(1, 'twenty')} size={60} color={RED}>executed at 21</Txt>
				<Candle x={960} y={820} at={W(1, 'executed')} s={1.1} />
				<Rose x={1240} y={820} at={W(1, 'twenty')} s={0.8} />
			</Fade>
			<Fade at={c} out={out}>
				<R s={{t: 'line', a: [300, 800, 1620, 802]}} o={{sw: 5}} at={c} dur={14} seed={9} />
				<Bar x={600} y={800} w={220} h={70} at={W(2, 'courage')} color={'#8cb07f'} />
				<Txt x={600} y={680} at={W(2, 'small')} size={56}>courage early: small</Txt>
				<Bar x={1300} y={800} w={220} h={560} at={W(2, 'long')} color={RED} dur={30} />
				<Txt x={1300} y={200} at={W(2, 'everything')} size={56} color={RED}>too late: everything</Txt>
				<Sfx at={W(2, 'long')} n="whoosh" v={0.3} />
			</Fade>
		</g>
	);
};

const Blob: React.FC<{x: number; y: number; w: number; h: number; at: number; label: string; color: string; seed: number}> = ({x, y, w, h, at, label, color, seed}) => (
	<g>
		<R s={{t: 'path', d: `M${x - w / 2} ${y} Q${x - w / 2} ${y - h / 2} ${x - w / 6} ${y - h / 2} Q${x + w / 3} ${y - h / 2 - 20} ${x + w / 2} ${y - h / 4} Q${x + w / 2 + 20} ${y + h / 3} ${x + w / 6} ${y + h / 2} Q${x - w / 2 - 10} ${y + h / 2} ${x - w / 2} ${y} Z`}}
			o={{sw: 4, fill: color, fillStyle: 'hachure', gap: 10}} at={at} dur={14} seed={seed} />
		<Txt x={x} y={y + 14} at={at + 6} size={44}>{label}</Txt>
	</g>
);

export const War: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const b = L(2) - 6;
	return (
		<g>
			<Fade at={0} out={b}>
				<Txt x={260} y={160} at={W(0, '1939')} size={100} font={TITLE} weight={700} color={ACCENT}>1939</Txt>
				<Blob x={520} y={380} w={300} h={220} at={4} label="Germany" color={GREY} seed={3} />
				<Blob x={860} y={380} w={260} h={200} at={W(0, 'poland') - 4} label="Poland" color={'#c9c1b0'} seed={5} />
				<Blob x={1440} y={360} w={560} h={330} at={W(1, 'soviet') - 6} label="Soviet Union" color={'#c9c1b0'} seed={7} />
				<Arrow x1={600} y1={330} x2={800} y2={330} at={W(0, 'invaded')} color={RED} seed={11} bend={-0.2} sw={7} />
				<Txt x={960} y={150} at={W(0, 'second')} size={64} font={TITLE} weight={700}>World War Two begins</Txt>
				<Arrow x1={900} y1={420} x2={1250} y2={420} at={W(1, 'soviet')} color={RED} seed={13} bend={0.15} sw={7} />
				<Sfx at={W(0, 'invaded')} n="whoosh" v={0.35} />
				<Sfx at={W(1, 'soviet')} n="whoosh" v={0.35} />
				<Ground y={880} at={0} x1={200} x2={1100} />
				<Stick x={330} y={880} s={0.65} pose={poseAt(f, [[0, P.stand], [W(1, 'overruled'), P.point]])} look={DICTATOR} face={f > W(1, 'wrong') ? 'angry' : 'smile'} at={W(1, 'early') - 4} seed={41} />
				{[0, 1].map((i) => <Stick key={i} x={640 + i * 160} y={880} s={0.65} pose={P.shrug} look={SOLDIER} face="worry" dir={-1} at={W(1, 'generals') - 6 + i * 3} seed={90 + i * 3} />)}
				<Stamp x={720} y={620} at={W(1, 'overruled')} text="OVERRULED" size={58} />
				<Bubble x={330} y={570} w={300} h={110} at={W(1, 'wrong')} seed={17} tail={[0, 1]} />
				<Txt x={330} y={588} at={W(1, 'wrong') + 4} size={42}>"I'm never wrong"</Txt>
			</Fade>
			<Fade at={b} out={out}>
				<Snow at={b} n={70} />
				<Txt x={960} y={180} at={W(2, 'stalingrad')} size={90} font={TITLE} weight={700}>Stalingrad, winter 1942</Txt>
				<Ground y={800} at={b} />
				{[0, 1, 2, 3, 4, 5].map((i) => <Stick key={i} x={330 + i * 250} y={800} s={0.7} pose={i % 2 ? P.sitSad : P.sad} look={SOLDIER} face="sad" at={b + 4 + i * 3} seed={100 + i * 3} />)}
				<Stamp x={960} y={360} at={W(2, 'retreat')} text="NO RETREAT" size={90} />
				<Sfx at={W(2, 'retreat')} n="thud" v={0.45} />
				<Txt x={960} y={890} at={W(2, 'hundreds')} size={58} color={RED}>hundreds of thousands killed or captured</Txt>
			</Fade>
		</g>
	);
};

export const Bunker: React.FC = () => {
	const {L, W, out} = useCues();
	const b = L(1) - 6, c = L(2) - 6;
	return (
		<g>
			<Fade at={0} out={b}>
				<Ruins x={960} y={520} at={2} />
				<Ground y={520} at={0} />
				<Txt x={960} y={130} at={W(0, 'april')} size={84} font={TITLE} weight={700}>Berlin, April 1945</Txt>
				<R s={{t: 'rect', a: [680, 560, 560, 330]}} o={{sw: 5, fill: '#5e5a52', fillStyle: 'cross-hatch', gap: 14}} at={6} dur={14} seed={7} />
				<R s={{t: 'rect', a: [720, 590, 480, 270]}} o={{sw: 4, fill: '#e9e2d2', fillStyle: 'solid'}} at={10} dur={10} seed={8} />
				<Stick x={960} y={850} s={0.75} pose={P.headInHands} look={DICTATOR} face="sad" at={10} seed={41} />
				<Bubble x={1520} y={700} w={440} h={130} at={W(0, 'blamed')} seed={19} tail={[-1, 0.2]} />
				<Txt x={1520} y={718} at={W(0, 'blamed') + 4} size={46}>"Everyone failed me"</Txt>
			</Fade>
			<Fade at={b} out={c}>
				<Field x={250} y={430} cols={32} rows={9} gap={44} at={W(1, 'killed')} dur={60} s={0.7} />
				<Txt x={960} y={220} at={W(1, 'seventy')} size={110} font={TITLE} weight={700} color={RED}>70 to 85 million</Txt>
				<Txt x={960} y={310} at={W(1, 'people')} size={56}>people killed in the war</Txt>
			</Fade>
			<Fade at={c} out={out}>
				<R s={{t: 'lin', pts: [[80, 760], [1300, 760], [1340, 900], [1300, 1000]]}} o={{sw: 5}} at={c} dur={14} seed={21} />
				<Txt x={1600} y={950} at={c + 6} size={44} color={GREY}>the cliff</Txt>
				<Stick x={1180} y={760} s={0.85} pose={P.point} look={DICTATOR} face="angry" at={c} seed={41} />
				{[0, 1, 2, 3].map((i) => (
					<g key={i}>
						<Stick x={300 + i * 190} y={760} s={0.75} pose={P.stand} look={SUIT} face="smile" at={W(2, 'leader') + i * 3} seed={110 + i * 3} />
						<Bubble x={300 + i * 190} y={420 - (i % 2) * 40} w={150} h={90} at={W(2, 'correct') + i * 4} seed={120 + i} tail={[0, 1]} />
						<Txt x={300 + i * 190} y={436 - (i % 2) * 40} at={W(2, 'correct') + i * 4 + 3} size={44}>Yes!</Txt>
					</g>
				))}
				<Txt x={760} y={200} at={W(2, 'dares')} size={64} font={TITLE} weight={700}>no one dared to correct him</Txt>
				<Arrow x1={1300} y1={680} x2={1520} y2={860} at={W(2, 'down')} color={RED} seed={33} bend={-0.2} />
			</Fade>
		</g>
	);
};

export const Signs: React.FC = () => {
	const {W} = useCues();
	const items: [string, string][] = [['blame', 'Blame'], ['fear', 'Fear'], ['hateful', 'Hateful words'], ['propaganda', 'Propaganda'], ['rights', 'Rights lost to emergencies'], ['silence', 'Silence']];
	return (
		<g>
			<Txt x={960} y={140} at={W(0, 'history')} size={74} font={TITLE} weight={700}>History doesn't repeat exactly...</Txt>
			<Txt x={960} y={220} at={W(0, 'warning')} size={64} color={ACCENT}>but the warning signs do</Txt>
			{items.map(([w, lab], i) => (
				<g key={w}>
					<Warn x={380 + (i % 3) * 580} y={430 + Math.floor(i / 3) * 330} s={0.75} at={W(1, w)} label={lab} size={46} />
					<Sfx at={W(1, w)} n="pop" v={0.3} />
				</g>
			))}
		</g>
	);
};

export const Ending: React.FC = () => {
	const f = useCurrentFrame();
	const {W} = useCues();
	const icons: [string, string][] = [['notice', 'Notice'], ['question', 'Question'], ['speak', 'Speak up']];
	return (
		<g>
			<Sun x={1650} y={300} r={90} at={4} />
			<Ground y={860} at={0} />
			<Pop at={W(0, 'never')} x={760} y={230}>
				<text textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={130} fill={INK}>Never again</text>
			</Pop>
			<Txt x={760} y={340} at={W(1, 'habit')} size={70} color={ACCENT}>is a habit</Txt>
			<Mark type="underline" x={620} y={350} w={280} h={0} at={W(1, 'habit') + 14} color={ACCENT} />
			{icons.map(([w, lab], i) => (
				<g key={w}>
					<Seal x={380 + i * 380} y={530} at={W(2, w)} text={String(i + 1)} size={100} rot={-6 + i * 5} />
					<Txt x={380 + i * 380} y={650} at={W(2, w)} size={64} font={TITLE} weight={700}>{lab}</Txt>
					<Sfx at={W(2, w)} n="thud" v={0.35} />
				</g>
			))}
			<Stick x={1500} y={860} s={1.0} pose={poseAt(f, [[0, P.stand], [W(2, 'speak'), P.wave]])} look={HERO} face="smile" at={2} />
			<Crowd x={1640} y={860} n={2} gap={130} s={0.75} at={W(2, 'speak') + 6} face="calm" />
		</g>
	);
};
