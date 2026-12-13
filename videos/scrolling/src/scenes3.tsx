import React from 'react';
import type {SceneProps} from './Main';
import {Bubble, Fig, LEG, P, PhoneShape, poseAt, walk} from './figure';
import {Arrow, Bell, BigPhone, Book, Check, Clock, Cross, FeedCard, Ground, Label, Note, QMark, Spark, Stage, Sun, Tree} from './kit';
import {BLUE, GREEN, GREY, INK, ORANGE, PAPER2, PINK, PURPLE, RCircle, RED, REllipse, RLine, RPath, RPoly, RRect, SKY, T, YEL, kf, lin, noise, pop, ramp, rr, win} from './rough';

const G = 820;
const HIP = G - LEG;

/* ---------------- part 5 ---------------- */

export const Bar: React.FC<SceneProps> = ({t, len, L}) => {
	const t1 = L[1].s;
	const hits = [t1 + 0.4, t1 + 1.0, t1 + 1.6, t1 + 2.2];
	const barY = 640 - hits.reduce((a, h) => a + ramp(t, h, h + 0.35) * 85, 0);
	const items = [
		{at: t1 + 5.4, label: 'a book', x: 520},
		{at: t1 + 6.4, label: 'a walk', x: 900},
		{at: t1 + 7.4, label: 'a real talk', x: 1280},
	];
	return (
		<Stage t={t} len={len}>
			<Ground />
			{/* time is not the only thing: clock + ? */}
			<g opacity={1 - ramp(t, t1 - 0.3, t1)}>
				<Clock x={760} y={420} dia={240} hour={2} min={(t * 60) % 60} id="bclk" />
				<T x={960} y={420} size={110}>
					+
				</T>
				<QMark x={1160} y={420} p={pop(t, 0.8)} s={1.6} />
			</g>
			{t > t1 - 0.3 ? (
				<g opacity={ramp(t, t1 - 0.3, t1)}>
					{/* high bar */}
					<RRect x={260} y={200} wd={24} ht={620} f={INK} fs="solid" w={3} id="post1" />
					<RRect x={1640} y={200} wd={24} ht={620} f={INK} fs="solid" w={3} id="post2" />
					<RLine x1={270} y1={barY} x2={1650} y2={barY} c={RED} w={12} id="hbar" />
					<T x={300} y={barY - 34} size={40} a="start" c={RED}>
						&quot;fun enough&quot;
					</T>
					{hits.map((h, i) => {
						const k = t - h;
						return k > 0 && k < 0.9 ? (
							<g key={i} transform={`translate(${1500} ${barY - 60 - k * 80}) scale(${1.6})`} opacity={1 - k / 0.9}>
								<PhoneShape id={`hp${i}`} scroll={t * 30} />
								<T x={60} y={0} size={34} c={RED} a="start">
									+new!
								</T>
							</g>
						) : null;
					})}
					{items.map((it, i) => {
						const p = pop(t, it.at);
						return p > 0 ? (
							<g key={i} transform={`translate(${it.x} 690) scale(${p})`}>
								{i === 0 ? <Book x={0} y={0} id="bbk" c={GREEN} /> : null}
								{i === 1 ? <Tree x={0} y={110} s={0.75} id="btree" /> : null}
								{i === 2 ? (
									<>
										<RPath path="M-110,-60 H10 V20 H-40 L-70,50 L-66,20 H-110 Z" f={SKY} fs="solid" w={3.5} id="bt1" />
										<RPath path="M110,-10 H-10 V70 H40 L70,100 L66,70 H110 Z" f={PINK} fs="solid" w={3.5} id="bt2" />
									</>
								) : null}
								<T x={0} y={-150} size={44}>
									{it.label}
								</T>
							</g>
						) : null;
					})}
					<g opacity={ramp(t, t1 + 3.2, t1 + 3.7)}>
						<T x={960} y={160} size={60} c={GREY}>
							everything below the bar feels... boring
						</T>
					</g>
				</g>
			) : null}
		</Stage>
	);
};

export const Focus: React.FC<SceneProps> = ({t, len}) => {
	const n = 8;
	const cut = ramp(t, 1.4, 3.2);
	return (
		<Stage t={t} len={len}>
			<Label x={960} y={140} p={pop(t, 0.2)} size={80}>
				FOCUS
			</Label>
			{Array.from({length: n}).map((_, i) => {
				const a0 = (i / n) * Math.PI * 2;
				const a1 = ((i + 1) / n) * Math.PI * 2;
				const am = (a0 + a1) / 2;
				const dist = cut * (50 + (i % 3) * 45);
				const cx = 960 + Math.cos(am) * dist;
				const cy = 540 + Math.sin(am) * dist;
				const r = 220;
				const path = `M${cx},${cy} L${cx + Math.cos(a0) * r},${cy + Math.sin(a0) * r} A${r},${r} 0 0 1 ${cx + Math.cos(a1) * r},${cy + Math.sin(a1) * r} Z`;
				return (
					<g key={i} transform={`rotate(${cut * (i % 2 ? 18 : -14)} ${cx} ${cy})`}>
						<RPath path={path} f={[YEL, ORANGE][i % 2]} fs="solid" w={4} id={`sl${i}`} />
					</g>
				);
			})}
			{[0, 1, 2, 3, 4].map((i) => {
				const p = pop(t, 0.8 + i * 0.3);
				const a = (i / 5) * Math.PI * 2 + 0.4;
				return <g key={i} opacity={p}><Bell x={960 + Math.cos(a) * 520} y={520 + Math.sin(a) * 330} s={p} id={`fb${i}`} rot={Math.sin(t * 16 + i) * 14} /></g>;
			})}
			<Label x={1580} y={820} p={pop(t, 3.6)} size={56} rot={-5}>
				tiny pieces
			</Label>
		</Stage>
	);
};

export const Compare: React.FC<SceneProps> = ({t, len}) => (
	<Stage t={t} len={len}>
		<Ground x1={80} x2={860} />
		<RLine x1={960} y1={80} x2={960} y2={900} w={4} id="split" />
		<Label x={470} y={140} p={pop(t, 0.3)} size={56}>
			your Tuesday
		</Label>
		<RPath path="M300,300 C280,250 340,220 380,240 C400,200 470,200 490,240 C540,230 580,270 560,300 Z" f={GREY} fs="solid" w={3.5} id="rcl" />
		{[0, 1, 2].map((i) => (
			<RLine key={i} x1={360 + i * 70} y1={320} x2={350 + i * 70} y2={320 + ((t * 260 + i * 50) % 100)} c={BLUE} w={3} id={`r2${i}`} />
		))}
		<RRect x={480} y={620} wd={260} ht={30} f="#9b6b43" fs="solid" w={3.5} id="tbl" />
		<RLine x1={500} y1={650} x2={500} y2={820} w={4} id="tl1" />
		<RLine x1={720} y1={650} x2={720} y2={820} w={4} id="tl2" />
		<RPath path="M560,620 C560,580 660,580 660,620 Z" f={PAPER2} fs="solid" w={3} id="bowl" />
		<Fig x={330} y={HIP} pose={{...P.stand, ra: [70, 150 + Math.sin(t * 4) * 15]}} mood="neutral" look={[1, 0.3]} id="cmp" />
		<Label x={1440} y={140} p={pop(t, 1.6)} size={56}>
			their highlight reel
		</Label>
		<BigPhone x={1190} y={240} w={500} h={680} id="hlr" screen="#bfe3ff">
			<g opacity={ramp(t, 1.8, 2.2)}>
				<Sun x={1560} y={340} t={t} s={0.7} id="hsun" />
				<rect x={1212} y={600} width={460} height={260} fill="#f5d99a" />
				<path d={`M1212,600 Q1300,570 1400,600 T1680,600 V620 H1212 Z`} fill={BLUE} opacity={0.7} />
				<RLine x1={1300} y1={600} x2={1320} y2={420} c="#9b6b43" w={8} id="palm" />
				<RPath path="M1320,420 C1260,400 1240,440 1240,450 M1320,420 C1380,390 1410,430 1410,440 M1320,420 C1300,370 1340,360 1350,360" c={GREEN} w={10} id="palml" />
				<Fig x={1460} y={700} s={0.7} pose={P.cheer} mood="grin" id="hl" />
				<Spark x={1300} y={300} p={0.7 + 0.3 * Math.sin(t * 6)} r={26} id="hs1" />
			</g>
		</BigPhone>
		<Label x={1440} y={205} p={pop(t, 2.6)} size={36} c={RED}>
			(only the best 1%)
		</Label>
	</Stage>
);

export const Battery: React.FC<SceneProps> = ({t, len}) => {
	const lvl = kf(t, [[0, 0.5], [2, 0.08]]);
	return (
		<Stage t={t} len={len}>
			<Ground />
			{/* couch */}
			<RRect x={620} y={620} wd={520} ht={140} f={PURPLE} fs="solid" w={4} id="couch" />
			<RRect x={600} y={520} wd={560} ht={110} f={PURPLE} fs="hachure" w={4} id="couchb" />
			<RRect x={580} y={580} wd={60} ht={180} f={PURPLE} fs="solid" w={4} id="arm1" />
			<RRect x={1120} y={580} wd={60} ht={180} f={PURPLE} fs="solid" w={4} id="arm2" />
			<Fig x={880} y={690} pose={{...P.sit, t: 18, h: 22}} mood="tired" phone="r" lit={false} look={[0, 0.5]} />
			{/* battery */}
			<g transform="translate(880 200)">
				<RRect x={-120} y={-55} wd={240} ht={110} f={PAPER2} fs="solid" w={5} id="bat" />
				<RRect x={120} y={-22} wd={22} ht={44} f={INK} fs="solid" w={3} id="batn" />
				<rect x={-108} y={-43} width={216 * lvl} height={86} rx={6} fill={lvl < 0.2 ? RED : YEL} opacity={lvl < 0.2 ? 0.6 + 0.4 * Math.sin(t * 10) : 1} />
			</g>
			<Note x={360} y={360} w={340} h={100} p={pop(t, 0.6)} c={PAPER2} id="tr" rot={-5}>
				<T x={0} y={4} size={44}>
					tired ≠ rested
				</T>
			</Note>
			<Note x={1440} y={380} w={360} h={100} p={pop(t, 2.4)} c={PAPER2} id="bf" rot={4}>
				<T x={0} y={4} size={44}>
					busy ≠ fulfilled
				</T>
			</Note>
		</Stage>
	);
};

/* ---------------- part 6 ---------------- */

export const Lake: React.FC<SceneProps> = ({t, len, L}) => {
	const t1 = L[1].s;
	const throwing = t > 1.6 && t < 3.0;
	return (
		<Stage t={t} len={len}>
			<Ground x2={1100} />
			<REllipse cx={1480} cy={850} wd={760} ht={170} f={BLUE} fs="hachure" hg={8} w={4} id="lake" o={1 - ramp(t, t1 - 0.3, t1)} />
			{t < t1 ? (
				<>
					<Fig x={760} y={HIP} pose={throwing ? P.throw : poseAt(t, [[0, 'phone'], [1.2, 'throw'], [3.0, 'phone']])} mood={t < 3 ? 'angry' : 'worried'} phone="r" look={[1, -0.3]} />
					<Cross x={1000} y={420} s={1.6} p={ramp(t, 3.0, 3.6)} id="lx" />
					<Label x={1000} y={200} p={pop(t, 3.2)} size={60} c={RED}>
						no need!
					</Label>
				</>
			) : (
				<>
					<Fig x={560} y={HIP} pose={P.point} mood="smirk" look={[1, 0]} />
					{/* a speed bump in front of the phone */}
					<RPath path="M820,820 C860,740 1000,740 1040,820 Z" f={YEL} fs="hachure" w={5} id="bump" d={ramp(t, t1 + 0.2, t1 + 0.7)} />
					<g transform={`translate(${kf(t, [[t1, 1300], [t1 + 0.9, 1110]])} 770) scale(2.4) rotate(${kf(t, [[t1 + 0.8, 0], [t1 + 1.0, -16], [t1 + 1.3, 0]])})`}>
						<PhoneShape id="lph" />
					</g>
					<Label x={930} y={600} p={pop(t, t1 + 0.4)} size={84}>
						FRICTION
					</Label>
				</>
			)}
		</Stage>
	);
};

const TipHead: React.FC<{n: number; title: string; t: number}> = ({n, title, t}) => (
	<g>
		<g transform={`translate(170 150) scale(${pop(t, 0.05)}) rotate(-6)`}>
			<RCircle cx={0} cy={0} dia={150} f={YEL} fs="solid" w={5} id="tipn" />
			<T x={0} y={6} size={96}>
				{n}
			</T>
		</g>
		<text x={290} y={175} fontFamily="Kalam" fontWeight={700} fontSize={76} fill={INK} opacity={ramp(t, 0.3, 0.7)}>
			{title}
		</text>
		<RPath path={`M290,205 C700,198 1000,210 ${290 + title.length * 36},200`} c={RED} w={6} d={ramp(t, 0.6, 1.2)} id="tipu" />
	</g>
);

export const Tip1: React.FC<SceneProps> = ({t, len}) => {
	const popup = pop(t, 4.4);
	return (
		<Stage t={t} len={len}>
			<TipHead n={1} title="Bring back stopping cues" t={t} />
			<Ground />
			<BigPhone x={1080} y={280} w={400} h={680} id="t1p">
				<g transform={`translate(0 ${-((t * 140) % 330) * (t < 4.4 ? 1 : 0)})`}>
					{[0, 1, 2, 3].map((i) => (
						<FeedCard key={i} x={1115} y={360 + i * 330} w={330} h={300} kind={i} id={`t1c${i}`} />
					))}
				</g>
				<rect x={1102} y={340} width={356} height={560} fill={INK} opacity={popup * 0.4} />
				<g transform={`translate(1280 600) scale(${popup})`}>
					<RRect x={-150} y={-110} wd={300} ht={220} f={PAPER2} fs="solid" w={4} id="t1pop" />
					<T x={0} y={-50} size={44}>
						Time&apos;s up!
					</T>
					<T x={0} y={10} size={30} b={false}>
						30 min today
					</T>
					<RRect x={-70} y={50} wd={140} ht={44} f={BLUE} fs="solid" w={3} id="t1ok" />
					<T x={0} y={73} size={28} c={PAPER2}>
						OK
					</T>
				</g>
			</BigPhone>
			{/* timer icon */}
			<g transform={`translate(1660 420) scale(${pop(t, 2.2)})`}>
				<RCircle cx={0} cy={0} dia={170} f={PAPER2} fs="solid" w={5} id="t1t" />
				<RRect x={-18} y={-120} wd={36} ht={30} f={INK} fs="solid" w={3} id="t1tb" />
				<path d={`M0,0 L0,-70 A70,70 0 ${ramp(t, 2.4, 4.4) > 0.5 ? 1 : 0} 1 ${Math.sin(ramp(t, 2.4, 4.4) * 6.28) * 70},${-Math.cos(ramp(t, 2.4, 4.4) * 6.28) * 70} Z`} fill={RED} opacity={0.75} />
			</g>
			<Fig x={640} y={HIP} pose={t < 5.2 ? P.point : P.wave} mood={t < 5.2 ? 'happy' : 'grin'} look={[1, 0]} />
			<Label x={640} y={330} p={pop(t, 5.6)} size={52} rot={-5}>
				= your last page
			</Label>
		</Stage>
	);
};

export const Tip2: React.FC<SceneProps> = ({t, len}) => {
	const moved = ramp(t, 3.8, 5.0);
	const cols = [RED, BLUE, PURPLE, GREEN, ORANGE, PINK, YEL, SKY, GREY];
	return (
		<Stage t={t} len={len}>
			<TipHead n={2} title="Add friction" t={t} />
			<Ground />
			<BigPhone x={1060} y={260} w={420} h={700} id="t2p" screen="#f2ead8">
				{cols.map((c, i) => {
					const gx = 1130 + (i % 3) * 100;
					const gy = 380 + Math.floor(i / 3) * 110;
					const social = i < 3;
					const x = social ? gx + moved * (1700 - gx) : gx;
					const y = social ? gy + moved * (740 - gy) : gy;
					return (
						<g key={i} transform={`translate(${x} ${y}) scale(${social ? 1 - moved * 0.6 : 1})`}>
							<RPath path={rr(0, 0, 76, 76, 20)} f={c} fs="solid" w={3} id={`ic${i}`} />
						</g>
					);
				})}
			</BigPhone>
			{/* folder, far away */}
			<g transform={`translate(1740 770) scale(${pop(t, 3.4)})`}>
				<RPath path="M-110,-60 L-40,-60 L-20,-80 L110,-80 L110,70 L-110,70 Z" f={YEL} fs="solid" w={4} id="fold" />
				<T x={0} y={-120} size={34}>
					&quot;later&quot; folder
				</T>
			</g>
			{/* log out lock */}
			<g transform={`translate(1660 380) scale(${pop(t, 1.6)})`}>
				<RPath path="M-40,-10 L-40,-50 C-40,-100 40,-100 40,-50 L40,-10" w={10} id="lk" />
				<RRect x={-70} y={-10} wd={140} ht={110} f={ORANGE} fs="solid" w={5} id="lkb" />
				<T x={0} y={150} size={36}>
					log out
				</T>
			</g>
			<Fig x={600} y={HIP} pose={t > 7.4 ? P.think : P.phone} mood={t > 7.4 ? 'calm' : 'neutral'} phone={t > 7.4 ? null : 'r'} look={t > 7.4 ? [0.4, -0.6] : [0.4, 0.4]} />
			<Bubble x={480} y={330} w={460} h={140} tail={[580, 460]} think id="t2b" d={ramp(t, 7.6, 8.2)}>
				<T x={480} y={322} size={40}>
					do I actually want this?
				</T>
			</Bubble>
		</Stage>
	);
};

export const Tip3: React.FC<SceneProps> = ({t, len}) => {
	const g = ramp(t, 1.8, 3.0);
	const cols = [RED, BLUE, PURPLE, GREEN, ORANGE, PINK, YEL, SKY, RED];
	return (
		<Stage t={t} len={len}>
			<TipHead n={3} title="Make your phone boring" t={t} />
			<Ground />
			<g style={{filter: `grayscale(${g})`}}>
				<BigPhone x={1000} y={260} w={420} h={700} id="t3p" screen="#e8f3ff">
					{cols.map((c, i) => (
						<g key={i} transform={`translate(${1070 + (i % 3) * 100} ${380 + Math.floor(i / 3) * 110})`}>
							<RPath path={rr(0, 0, 76, 76, 20)} f={c} fs="solid" w={3} id={`g${i}`} />
							{i % 2 === 0 ? (
								<g opacity={1 - g}>
									<circle cx={72} cy={4} r={16} fill={RED} stroke={INK} strokeWidth={2.5} />
									<T x={72} y={6} size={20} c={PAPER2}>
										{i + 1}
									</T>
								</g>
							) : null}
						</g>
					))}
				</BigPhone>
			</g>
			<Label x={1640} y={330} p={pop(t, 2.0)} size={54} rot={6}>
				grayscale
			</Label>
			{/* the bait */}
			<g transform={`translate(1640 ${600 + Math.sin(t * 2) * 10}) scale(${pop(t, 3.6)})`}>
				<RLine x1={0} y1={-200} x2={0} y2={-30} c={GREY} w={2.5} id="bline" />
				<RPath path="M0,-30 L0,20 C0,50 -40,50 -40,20" w={5} id="bhook" />
				<circle cx={0} cy={-26} r={18} fill={RED} stroke={INK} strokeWidth={3} />
				<T x={0} y={100} size={40} c={RED}>
					red dots = bait
				</T>
			</g>
			<Fig x={560} y={HIP} pose={P.phone} mood={g > 0.5 ? 'neutral' : 'happy'} phone="r" look={[0.4, 0.4]} />
			<Label x={560} y={330} p={pop(t, 3.2)} size={46} rot={-5}>
				...meh
			</Label>
		</Stage>
	);
};

export const Tip4: React.FC<SceneProps> = ({t, len}) => {
	const notes = ['Sale ends soon!', 'You have 5 new likes', 'Trending now', 'Mom: dinner at 7?', 'Don’t miss this'];
	return (
		<Stage t={t} len={len}>
			<TipHead n={4} title="Turn off notifications" t={t} />
			{notes.map((n, i) => {
				const real = i === 3;
				const p = pop(t, 0.6 + i * 0.25);
				const off = !real && t > 1.9 + i * 0.25;
				return p > 0 ? (
					<g key={i} transform={`translate(${960 + (i % 2 ? 40 : -40)} ${330 + i * 118}) scale(${p})`} opacity={off ? 1 - 0.75 * ramp(t, 1.9 + i * 0.25, 2.2 + i * 0.25) : 1}>
						<RPath path={rr(-330, -48, 660, 96, 26)} f={real ? '#d6f2d0' : PAPER2} fs="solid" w={4} id={`nt${i}`} />
						<Bell x={-270} y={0} s={0.55} badge={false} id={`ntb${i}`} />
						<T x={-220} y={4} size={40} a="start" b={real}>
							{n}
						</T>
						{off ? <RLine x1={-320} y1={0} x2={320} y2={0} c={RED} w={7} d={ramp(t, 1.9 + i * 0.25, 2.2 + i * 0.25)} id={`ntx${i}`} /> : null}
						{real ? <Check x={380} y={0} s={0.8} p={ramp(t, 3.0, 3.5)} id="ntc" /> : null}
					</g>
				) : null;
			})}
			<Label x={1620} y={640} p={pop(t, 3.2)} size={46} c={GREEN} rot={6}>
				real person!
			</Label>
		</Stage>
	);
};

export const Tip5: React.FC<SceneProps> = ({t, len}) => {
	const zz = (t * 0.8) % 1;
	return (
		<Stage t={t} len={len}>
			<TipHead n={5} title="Phone out of the bedroom" t={t} />
			{/* house cut in two rooms */}
			<RPoly pts={[[180, 300], [1740, 300], [1740, 860], [180, 860]]} w={5} id="house" />
			<RLine x1={960} y1={300} x2={960} y2={860} w={5} id="wall" />
			<T x={570} y={350} size={42} c={GREY}>
				bedroom
			</T>
			<T x={1350} y={350} size={42} c={GREY}>
				kitchen
			</T>
			{/* bedroom: sleeping, alarm clock */}
			<RRect x={300} y={700} wd={520} ht={70} f="#b9855a" fs="solid" w={4} id="b5" />
			<RRect x={285} y={620} wd={30} ht={240} f="#9b6b43" fs="solid" w={4} id="b5h" />
			<RPath path={rr(330, 650, 130, 50, 22)} f={PAPER2} fs="solid" w={3} id="b5p" />
			<g transform="translate(560 676) rotate(-90)">
				<Fig x={0} y={0} s={0.9} pose={{...P.stand, h: 8}} mood="calm" blink={false} id="sleeper" look={[0, 0]} />
			</g>
			<RPath path="M500,640 C560,610 700,620 800,650 L810,700 L500,700 Z" f={BLUE} fs="hachure" w={4} id="b5b" />
			<T x={480 + zz * 60} y={560 - zz * 120} size={40 + zz * 30} o={1 - zz}>
				z
			</T>
			<g transform={`translate(880 760) scale(${pop(t, 3.6)})`}>
				<RRect x={-40} y={0} wd={80} ht={100} f="#9b6b43" fs="solid" w={3} id="nst" />
				<Clock x={0} y={-40} dia={80} hour={7} min={0} id="alarm" />
				<RCircle cx={-34} cy={-80} dia={26} f={RED} fs="solid" w={3} id="bl1" />
				<RCircle cx={34} cy={-80} dia={26} f={RED} fs="solid" w={3} id="bl2" />
			</g>
			<Label x={760} y={480} p={pop(t, 4.0)} size={38} rot={-4}>
				cheap alarm clock
			</Label>
			{/* kitchen: counter, charging phone */}
			<RRect x={1080} y={640} wd={560} ht={220} f="#d8cfb9" fs="solid" w={4} id="cnt" />
			<RRect x={1540} y={420} wd={60} ht={60} f={PAPER2} fs="solid" w={3} id="outlet" />
			<g opacity={ramp(t, 5.4, 5.9)}>
				<RPath path="M1570,470 C1570,560 1420,560 1400,600" w={4} id="cable" />
				<g transform="translate(1380 600) rotate(-90) scale(1.6)">
					<PhoneShape lit={false} id="kph" />
				</g>
				<T x={1380} y={500} size={44} c={GREEN}>
					⚡ charging
				</T>
			</g>
		</Stage>
	);
};

export const Tip6: React.FC<SceneProps> = ({t, len}) => (
	<Stage t={t} len={len}>
		<TipHead n={6} title="Replace, don't just remove" t={t} />
		<Ground />
		{/* boredom shows up */}
		<Fig x={300} y={HIP} pose={t < 3.6 ? P.slump : P.point} mood={t < 3.6 ? 'tired' : 'happy'} look={[1, 0]} />
		<Label x={300} y={330} p={pop(t, 1.4) * (1 - ramp(t, 3.4, 3.8))} size={46} c={GREY}>
			*bored*
		</Label>
		{/* book on pillow */}
		<g transform={`translate(720 ${700}) scale(${pop(t, 4.0)})`}>
			<RPath path={rr(-140, 0, 280, 100, 44)} f={PAPER2} fs="solid" w={4} id="pil" />
			<Book x={0} y={-30} rot={-80} s={0.8} c={RED} id="pb6" />
			<T x={0} y={-180} size={44}>
				a book
			</T>
		</g>
		{/* walk */}
		<g transform="translate(1150 0)" opacity={ramp(t, 5.5, 5.9)}>
			<Tree x={140} y={G} s={0.8} id="t6" />
			<Fig x={-20 + ((t - 5.5) * 40)} y={G - LEG * 0.8} s={1.08} pose={walk(t, 1.1)} mood="happy" id="w6" />
			<T x={60} y={440} size={44}>
				a walk
			</T>
		</g>
		{/* friend call */}
		<g opacity={ramp(t, 6.4, 6.8)}>
			<Fig x={1640} y={G - LEG * 0.8} s={1.08} pose={P.wave} mood="grin" id="fr6" flip />
			<T x={1640} y={440} size={44}>
				a friend
			</T>
			<Spark x={1730} y={430} p={0.6 + 0.2 * Math.sin(t * 8)} r={20} id="s6" />
		</g>
	</Stage>
);

export const Notice: React.FC<SceneProps> = ({t, len}) => {
	const stop = t > 2.4;
	const k = ramp(t, 2.4, 3.0);
	return (
		<Stage t={t} len={len}>
			<Ground />
			{/* is it choosing you? puppet strings from the phone */}
			<g transform={`translate(1300 ${170 + Math.sin(t * 1.5) * 8}) scale(2.4)`}>
				<PhoneShape id="pup" scroll={t * 30} />
			</g>
			{[
				[-60, -10],
				[60, -10],
			].map(([dx], i) => (
				<RLine key={i} x1={1300 + dx * 0.5} y1={250} x2={i === 0 ? 860 : 1050} y2={i === 0 ? 580 : 470} c={GREY} w={2} r={0.3} id={`str${i}`} o={0.4 + 0.6 * ramp(t, 4.2, 5.2)} />
			))}
			<Fig x={960} y={HIP} pose={stop ? {...P.phone, h: -6 * k} : P.phone} mood={stop ? 'calm' : 'dazed'} phone="r" look={stop ? [0, -0.6 * k] : [0.4, 0.4]} />
			{stop ? (
				<g transform={`translate(760 330) scale(${pop(t, 2.4)})`}>
					<RRect x={-36} y={-50} wd={24} ht={100} f={INK} fs="solid" w={3} id="ps1" />
					<RRect x={12} y={-50} wd={24} ht={100} f={INK} fs="solid" w={3} id="ps2" />
				</g>
			) : null}
			<Label x={560} y={520} p={pop(t, 3.4)} size={56} rot={-5}>
				just notice.
			</Label>
		</Stage>
	);
};

/* ---------------- close ---------------- */

export const Walk: React.FC<SceneProps> = ({t, len, L}) => {
	const t1 = L[1].s;
	const t2 = L[2].s;
	const down = ramp(t, t1 + 0.6, t1 + 1.4);
	const go = Math.max(0, t - (t2 - 0.4));
	const cam = kf(t, [[t2 - 0.4, 0], [len, 900]]);
	const fx = 760 + go * 170;
	return (
		<Stage t={t} len={len} zoom={0.02}>
			<g transform={`translate(${-cam} 0)`}>
				<Ground x1={0} x2={3000} />
				{/* the table and phone */}
				<RRect x={380} y={600} wd={300} ht={26} f="#9b6b43" fs="solid" w={4} id="wt" />
				<RLine x1={410} y1={626} x2={410} y2={820} w={5} id="wt1" />
				<RLine x1={650} y1={626} x2={650} y2={820} w={5} id="wt2" />
				{down > 0.95 ? (
					<g transform="translate(530 590) rotate(90) scale(1.6)">
						<RPath path={rr(-12, -32, 24, 64, 7)} f={INK} fs="solid" w={2.5} id="facedown" />
					</g>
				) : null}
				<T x={530} y={420} size={90} c={RED} o={win(t, 0.6, t1 + 0.4, 0.3)}>
					∞
				</T>
				<Label x={530} y={330} p={pop(t, 1.4) * (1 - ramp(t, t1, t1 + 0.4))} size={44}>
					built never to end
				</Label>
				{/* outside: sun, trees, friends */}
				<Sun x={1800} y={200} t={t} id="wsun" />
				<Tree x={1500} y={G} id="wt3" />
				<Tree x={2300} y={G} s={1.2} id="wt4" />
				<Fig x={2000} y={HIP} pose={P.wave} mood="grin" flip id="friend1" />
				<Fig x={2150} y={HIP} pose={{...P.stand, la: [-40, -10]}} mood="happy" flip id="friend2" hair={false} />
				<RPath path="M2500,200 L2580,280 L2500,360 L2420,280 Z" f={RED} fs="solid" w={4} id="kite" />
				<RPath path={`M2500,360 C2480,500 2380,520 ${2350},${820 - LEG - 200}`} c={GREY} w={2} id="kites" />
				<Fig
					x={fx}
					y={HIP}
					pose={go > 0 ? walk(t, 1.1) : down > 0 && down < 1 ? {...P.phone, ra: [40, 120]} : t < t1 + 0.6 ? P.phone : P.stand}
					phone={t < t1 + 1.4 ? 'r' : null}
					lit={false}
					mood={go > 0 ? 'happy' : 'calm'}
					look={go > 0 ? [1, 0] : [0, 0.3]}
				/>
			</g>
			<Label x={960} y={180} p={pop(t, t1 + 0.4) * (1 - ramp(t, t2, t2 + 0.4))} size={64}>
				the ending comes from you
			</Label>
		</Stage>
	);
};

export const End: React.FC<SceneProps> = ({t, len}) => {
	const stamp = pop(t, 0.5, 0.35);
	return (
		<Stage t={t} len={len}>
			<Ground />
			<Fig x={1300} y={HIP} pose={{...P.wave, ra: [125, 165 + Math.sin(t * 8) * 18]}} mood="grin" />
			<g transform={`translate(700 460) rotate(-8) scale(${2 - stamp})`} opacity={Math.min(1, stamp * 2)}>
				<RRect x={-330} y={-130} wd={660} ht={260} c={RED} w={10} id="stamp" />
				<T x={0} y={-30} size={120} c={RED}>
					THE END
				</T>
				<T x={0} y={70} size={48} c={RED}>
					your stopping cue
				</T>
			</g>
		</Stage>
	);
};

export {Arrow, Cross, QMark, lin, noise};
