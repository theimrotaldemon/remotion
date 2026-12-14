// Opening + Lesson 1 (win before the battle)
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {useCues} from '../cues';
import {R, Txt, Mark, Arrow, Pop, Fade, INK, ACCENT, BLUE, RED, GREY, GREEN, TITLE, PAPER} from '../draw';
import {Stick, P, HERO, poseAt, walk, handPos} from '../stick';
import {Bed, Blanket, Bubble, Ground, Clock, Mountain, Sun, Phone, Notebook, Check, Coin, G, Star, Moon} from '../props';
import {Alarm, Bamboo, Banner, Temple, MapTable, Scroll, Seal, Book, SUNTZU, SOLDIER, WOOD} from '../props2';
import {Sfx} from '../Main';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Morning: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const up = W(0, 'feet');
	const pose = poseAt(f, [[0, {...P.sit, head: 14, lean: 10}], [W(0, 'battle'), P.sit], [L(2) + 10, P.sitSad]], 10);
	const choices: [string, string, string][] = [['Snooze', 'Get up', 'snooze'], ['Phone', 'Focus', 'phone'], ['The easy thing', 'The right thing', 'easy']];
	return (
		<g>
			{/* window with sunrise */}
			<R s={{t: 'rect', a: [180, 130, 360, 260]}} o={{sw: 5, fill: '#fbe3b4', fillStyle: 'solid'}} at={0} dur={14} seed={2} />
			<Sun x={360} y={330} r={60} at={6} />
			<R s={{t: 'line', a: [360, 130, 360, 390]}} o={{sw: 5}} at={10} dur={8} seed={3} />
			<Txt x={360} y={450} at={8} size={50} color={GREY}>6:00 am</Txt>
			<g transform="translate(620 0)">
				<Bed x={0} y={820} at={2} s={0.9} />
				<Stick x={20} y={790} s={0.95} pose={pose} look={HERO} face={f < up ? 'flat' : f > L(2) ? 'sad' : 'worry'} at={up - 8} />
			</g>
			{f < up - 8 && <Blanket x={620} y={770} at={4} s={0.9} />}
			{f < up - 8 && <Txt x={420} y={650} at={8} size={60} color={GREY}>z z z</Txt>}
			<R s={{t: 'rect', a: [970, 700, 160, 140]}} o={{sw: 5, fill: WOOD, fillStyle: 'hachure', gap: 12}} at={4} dur={10} seed={5} />
			<Alarm x={1050} y={630} s={0.5} at={6} ringFrom={8} ringTo={up + 20} />
			<Sfx at={10} n="tick" v={0.3} />
			{/* the battle has started */}
			<Pop at={W(0, 'battle')} x={1500} y={250}>
				<text textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={86} fill={ACCENT}>the battle begins</text>
			</Pop>
			<Sfx at={W(0, 'battle')} n="thud" v={0.4} />
			{/* the choices */}
			{choices.map(([a, b, w], i) => (
				<g key={w}>
					<Txt x={1460} y={420 + i * 130} at={W(1, w)} size={54} color={GREY} anchor="end">{a}</Txt>
					<Txt x={1530} y={420 + i * 130} at={W(1, w) + 4} size={40}>or</Txt>
					<Txt x={1600} y={420 + i * 130} at={W(1, w) + 10} size={54} color={INK} anchor="start">{b}</Txt>
					<Sfx at={W(1, w)} n="pop" v={0.22} />
					<Mark type="circle" x={1460 - a.length * 26} y={380 + i * 130} w={a.length * 26} h={44} at={W(2, 'lose') + i * 5} color={RED} dur={10} seed={20 + i} />
				</g>
			))}
			<Txt x={1500} y={850} at={W(2, 'before')} size={50} color={RED} out={out}>lost before we knew we were fighting</Txt>
		</g>
	);
};

export const BookScene: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const phaseB = L(4) - 6;
	const tilt = Math.sin(f / 20) * 2;
	return (
		<g>
			{/* ancient China, 2,500 years ago */}
			<Fade at={0} out={phaseB}>
				<Mountain x={350} y={700} w={620} h={360} at={2} />
				<Mountain x={760} y={700} w={420} h={240} at={8} seed={9} color={'#b8c4b0'} />
				<Ground y={700} at={0} />
				<Txt x={560} y={200} at={W(0, 'thousand')} size={80} font={TITLE} weight={700} color={ACCENT}>~2,500 years ago</Txt>
				<Txt x={560} y={280} at={W(0, 'china')} size={54} color={GREY}>ancient China</Txt>
				<Bamboo x={1450} y={420} s={1.0} at={W(0, 'book')} />
				<Sfx at={W(0, 'book')} n="scratch" v={0.25} />
				<Txt x={1450} y={160} at={W(1, 'art')} size={86} font={TITLE} weight={700}>The Art of War</Txt>
				<Mark type="underline" x={1230} y={170} w={440} h={0} at={W(1, 'art') + 12} color={ACCENT} />
				{/* Sun Tzu */}
				<Stick x={1000} y={700} s={0.95} pose={P.present} look={SUNTZU} face="calm" at={W(1, 'sun') - 4} seed={41} />
				<Txt x={1000} y={790} at={W(1, 'sun')} size={56}>Sun Tzu</Txt>
				<Txt x={1000} y={850} at={W(1, 'master')} size={46} color={ACCENT}>= "Master Sun"</Txt>
				{(['?', '?', '?'] as const).map((q, i) => (
					<Txt key={i} x={[880, 1110, 1000][i]} y={[340, 330, 270][i]} at={W(2, 'argue') + i * 5} size={80} font={TITLE} weight={700} color={GREY} rot={[-10, 12, 0][i]} out={L(3) + 4}>{q}</Txt>
				))}
				<Bubble x={640} y={420} w={300} h={110} at={W(2, 'one')} seed={14} out={L(3) + 4} />
				<Txt x={640} y={436} at={W(2, 'one') + 4} size={42} out={L(3) + 4}>one author?</Txt>
				<Pop at={W(3, 'thirteen')} x={1450} y={680}>
					<text textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={64} fill={INK}>13 chapters</text>
				</Pop>
				<Txt x={1450} y={760} at={W(3, 'six')} size={46} color={GREY}>about 6,000 characters</Txt>
				<Sfx at={W(3, 'thirteen')} n="pop" v={0.3} />
			</Fade>
			{/* who read it */}
			<Fade at={phaseB} out={L(6) - 6}>
				<Ground y={760} at={phaseB} />
				{([['generals', SOLDIER, 'Generals'], ['business', {hair: 'spiky', tie: true}, 'Business leaders'], ['coaches', {hair: 'cap'}, 'Coaches'], ['athletes', {hair: 'bun'}, 'Athletes']] as const).map(([w, look, lab], i) => (
					<g key={w}>
						<Stick x={330 + i * 420} y={760} s={0.8} pose={P.hold} look={look} face="smile" at={W(4, w) - 4} seed={50 + i} />
						<Book x={330 + i * 420 + 60} y={560} s={0.45} at={W(4, w)} color={ACCENT} />
						<Txt x={330 + i * 420} y={840} at={W(4, w)} size={46}>{lab}</Txt>
						<Sfx at={W(4, w)} n="pop" v={0.25} />
					</g>
				))}
				{/* not about fighting */}
				<g opacity={f > L(5) - 4 ? 1 : 0}>
					<R s={{t: 'line', a: [860, 200, 1060, 380]}} o={{sw: 9, stroke: GREY}} at={L(5) - 4} dur={8} seed={60} />
					<R s={{t: 'line', a: [1060, 200, 860, 380]}} o={{sw: 9, stroke: GREY}} at={L(5)} dur={8} seed={61} />
				</g>
				<Mark type="cross" x={840} y={190} w={240} h={200} at={W(5, 'fighting')} color={RED} dur={12} />
				<Sfx at={W(5, 'fighting')} n="scratch" v={0.3} />
			</Fade>
			{/* thinking clearly under pressure */}
			<Fade at={L(6) - 6} out={out}>
				<Stick x={960} y={800} s={1.1} pose={P.think} look={HERO} face="calm" at={L(6) - 4} rot={tilt * 0.3} />
				{[0, 1, 2, 3, 4, 5].map((i) => {
					const a = (i / 6) * Math.PI * 2;
					const r = 330 - Math.sin(f / 6 + i) * 14;
					return <Arrow key={i} x1={960 + Math.cos(a) * (r + 120)} y1={520 + Math.sin(a) * (r * 0.7 + 80)} x2={960 + Math.cos(a) * r} y2={520 + Math.sin(a) * r * 0.7} at={W(6, 'pressure') + i * 2} color={RED} seed={70 + i * 3} out={L(7) - 4} />;
				})}
				<Txt x={960} y={170} at={W(6, 'thinking')} size={76} font={TITLE} weight={700} out={L(7) - 4}>think clearly, under pressure</Txt>
				<Pop at={W(7, 'seven')} x={960} y={250}>
					<text textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={110} fill={ACCENT}>7 lessons</text>
				</Pop>
				<Txt x={960} y={350} at={W(7, 'battles')} size={56} color={GREY}>for the battles you actually fight</Txt>
				<Seal x={1500} y={200} at={W(7, 'battles') + 10} text="7" size={110} />
				<Sfx at={W(7, 'seven')} n="pop" v={0.35} />
				<Sfx at={W(7, 'battles') + 10} n="thud" v={0.35} />
			</Fade>
		</g>
	);
};

export const TempleScene: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const calc = W(0, 'calculations');
	return (
		<g>
			<Temple x={560} y={640} at={0} s={0.95} />
			<Ground y={640} at={0} />
			<Stick x={460} y={640} s={0.62} pose={P.write} look={SUNTZU} face="calm" at={8} seed={41} />
			<MapTable x={640} y={560} s={0.55} at={6} arrows={f > calc ? 2 : 0} />
			{/* calculations float up */}
			{['+ grain', '+ men', '- river', 'x days', '= ?'].map((t, i) => (
				<Txt key={i} x={300 + (i % 3) * 210} y={150 + Math.floor(i / 3) * 70 + (i % 2) * 20} at={calc + i * 6} size={44} color={GREY} rot={(i % 2 ? 1 : -1) * 4} out={L(2) - 4}>{t}</Txt>
			))}
			<Txt x={1400} y={210} at={W(1, 'victory')} size={64} font={TITLE} weight={700} color={GREEN}>decided before</Txt>
			<Txt x={1400} y={290} at={W(1, 'field')} size={64} font={TITLE} weight={700} color={GREEN}>the battle starts</Txt>
			{/* the checklist of the winner */}
			<Notebook x={1400} y={580} s={0.55} at={L(2) - 6} />
			{(['ground', 'supplies', 'wrong'] as const).map((w, i) => (
				<g key={w}>
					<Check x={1290} y={480 + i * 80} s={0.9} at={W(2, w)} />
					<Txt x={1330} y={494 + i * 80} at={W(2, w)} size={44} anchor="start">{['the ground', 'the supplies', 'what could go wrong'][i]}</Txt>
					<Sfx at={W(2, w)} n="tick" v={0.3} />
				</g>
			))}
			{/* the loser just shows up */}
			<Fade at={L(3) - 4} out={out}>
				<rect x={1060} y={380} width={760} height={560} fill={PAPER} />
				<Ground y={820} at={L(3)} x1={1080} x2={1800} />
				<Stick x={1420} y={820} s={0.9} pose={P.shrug} look={SOLDIER} face="worry" at={L(3) - 2} seed={60} />
				<Bubble x={1650} y={500} w={220} h={100} at={W(3, 'hopes') - 4} seed={61} />
				<Txt x={1650} y={516} at={W(3, 'hopes')} size={44}>hope?</Txt>
				<Txt x={1200} y={470} at={W(3, 'shows')} size={46} color={GREY}>no plan</Txt>
			</Fade>
		</g>
	);
};

export const NightBefore: React.FC = () => {
	const f = useCurrentFrame();
	const {L, W, out} = useCues();
	const pA = L(2) - 6;
	const pB = L(4) - 6;
	const hit = (i: number) => interpolate(f, [L(1) + i * 12, L(1) + i * 12 + 18], [0, 1], clamp);
	return (
		<g>
			{/* the day decides for you */}
			<Fade at={0} out={pA}>
				<Ground y={820} at={0} />
				<Stick x={960} y={820} s={1} pose={f > L(1) ? {...P.shrug, lean: -8} : P.shrug} look={HERO} face={f > L(1) ? 'worry' : 'flat'} at={0} />
				<Txt x={960} y={200} at={W(0, 'second')} size={62} font={TITLE} weight={700} color={GREY}>the second general</Txt>
				{['emails', 'texts', 'chores', 'news'].map((t, i) => {
					const p = hit(i);
					const sx = i % 2 ? 1800 : 120;
					const [tx, ty] = [[740, 380], [1180, 380], [720, 560], [1200, 560]][i];
					const x = sx + (tx - sx) * p;
					const y = 300 + i * 90 + (ty - (300 + i * 90)) * p;
					return f > L(1) + i * 12 ? <text key={t} x={x} y={y} textAnchor="middle" fontFamily="Hand6" fontSize={48} fill={RED}>{t}</text> : null;
				})}
			</Fade>
			{/* gym clothes laid out, notes reviewed */}
			<Fade at={pA} out={pB}>
				<Moon x={260} y={200} at={pA} s={0.7} />
				<Txt x={260} y={320} at={pA + 6} size={44} color={GREY}>the night before</Txt>
				<R s={{t: 'rect', a: [300, 560, 300, 30]}} o={{sw: 5, fill: WOOD, fillStyle: 'solid'}} at={W(2, 'gym') - 6} dur={10} seed={10} />
				<R s={{t: 'line', a: [320, 590, 320, 760]}} o={{sw: 6}} at={W(2, 'gym')} dur={6} seed={11} />
				<R s={{t: 'line', a: [580, 590, 580, 760]}} o={{sw: 6}} at={W(2, 'gym')} dur={6} seed={12} />
				<R s={{t: 'path', d: 'M360 560 L380 470 L420 450 Q450 470 480 450 L520 470 L540 560 Z'}} o={{sw: 4, fill: ACCENT, fillStyle: 'solid'}} at={W(2, 'clothes')} dur={10} seed={13} />
				<R s={{t: 'path', d: 'M340 760 l60 0 l10 -24 l-50 -6 Z M480 760 l60 0 l10 -24 l-50 -6 Z'}} o={{sw: 4, fill: BLUE, fillStyle: 'solid'}} at={W(2, 'clothes') + 6} dur={8} seed={14} />
				<Txt x={450} y={850} at={W(2, 'won')} size={50} color={GREEN}>morning: already won</Txt>
				<Check x={680} y={840} at={W(2, 'won') + 8} s={1.4} />
				<Sfx at={W(2, 'won') + 8} n="ding" v={0.3} />
				{/* student */}
				<Stick x={1120} y={800} s={0.85} pose={P.write} look={{hair: 'bun'}} face="calm" at={L(3) - 4} seed={20} />
				<Notebook x={1260} y={640} s={0.3} at={L(3)} />
				{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
					<g key={i}>
						<Txt x={1150 + i * 90} y={300} at={W(3, 'every') - 6 + i * 2} size={40} color={GREY}>{d}</Txt>
						<Check x={1150 + i * 90} y={360} at={W(3, 'every') + i * 4} s={0.8} />
					</g>
				))}
				<Txt x={1420} y={210} at={W(3, 'reviews')} size={50}>a little every day</Txt>
				<Txt x={1520} y={560} at={W(3, 'panic')} size={52} color={GREEN}>no panic</Txt>
			</Fade>
			{/* the quote */}
			<Fade at={pB} out={out}>
				<Scroll x={960} y={330} w={1400} h={300} at={pB + 2}>
					<text x={0} y={-30} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={62} fill={INK}>"The victorious strategist only seeks battle</text>
					<text x={0} y={50} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={62} fill={INK}>after the victory has been won."</text>
					<text x={480} y={115} textAnchor="middle" fontFamily={TITLE} fontSize={40} fill={GREY}>Sun Tzu</text>
				</Scroll>
				<Sfx at={pB + 2} n="whoosh" v={0.25} />
				<Clock x={760} y={690} s={0.8} at={W(5, 'ten') - 4} spin={3} />
				<Txt x={760} y={830} at={W(5, 'ten')} size={50}>10 minutes tonight</Txt>
				<Arrow x1={900} y1={690} x2={1140} y2={690} at={W(5, 'win')} color={GREEN} />
				<Txt x={1340} y={710} at={W(5, 'tomorrow')} size={70} font={TITLE} weight={700} color={GREEN}>tomorrow: won</Txt>
				<Seal x={1620} y={620} at={W(5, 'begins')} text="1" size={90} />
				<Sfx at={W(5, 'begins')} n="thud" v={0.3} />
			</Fade>
		</g>
	);
};

export {handPos, walk, Coin, Phone, G, Star, Banner, Pop};
