import React from 'react';
import type {SceneProps} from './Main';
import {Bubble, Fig, LEG, P, poseAt, walk} from './figure';
import {Arrow, BigPhone, Book, Coin, Cross, FeedCard, Ground, Label, Note, QMark, Spark, Stage} from './kit';
import {BLUE, GREEN, GREY, INK, ORANGE, PAPER2, PURPLE, RCircle, RED, REllipse, RLine, RPath, RPoly, RRect, SKY, T, YEL, kf, lin, noise, pop, ramp, rr, win} from './rough';

const G = 820;
const HIP = G - LEG;

/* ---------------- part 3 ---------------- */

const Newspaper: React.FC<{id?: string}> = ({id = 'np'}) => (
	<g>
		<RRect x={-150} y={-190} wd={300} ht={380} f={PAPER2} fs="solid" w={4} id={id} />
		<T x={0} y={-140} size={40}>
			THE DAILY
		</T>
		<RLine x1={-120} y1={-110} x2={120} y2={-110} w={3} id={id + 'a'} />
		{[0, 1, 2, 3, 4].map((i) => (
			<rect key={i} x={-120} y={-90 + i * 28} width={i % 2 ? 180 : 240} height={10} rx={5} fill="#bbb" />
		))}
		<T x={0} y={130} size={50} c={RED}>
			last page
		</T>
	</g>
);

const TV: React.FC<{t: number; id?: string}> = ({t, id = 'tv'}) => (
	<g>
		<RLine x1={-60} y1={-230} x2={0} y2={-170} w={4} id={id + 'a1'} />
		<RLine x1={60} y1={-230} x2={0} y2={-170} w={4} id={id + 'a2'} />
		<RRect x={-190} y={-170} wd={380} ht={290} f="#9b6b43" fs="solid" w={4} id={id} />
		<rect x={-160} y={-145} width={320} height={240} rx={14} fill="#1e2230" />
		<clipPath id="tvclip">
			<rect x={-160} y={-145} width={320} height={240} rx={14} />
		</clipPath>
		<g clipPath="url(#tvclip)">
			{['THE END', 'directed by', 'Someone', 'music by', 'Someone Else'].map((s, i) => (
				<text key={i} x={0} y={110 + i * 50 - ((t * 60) % 330)} fill="#eee" fontSize={i === 0 ? 40 : 28} fontFamily="Kalam" fontWeight={700} textAnchor="middle">
					{s}
				</text>
			))}
		</g>
		<RLine x1={-120} y1={120} x2={-150} y2={170} w={4} id={id + 'l1'} />
		<RLine x1={120} y1={120} x2={150} y2={170} w={4} id={id + 'l2'} />
	</g>
);

export const Endings: React.FC<SceneProps> = ({t, len, L}) => {
	const t1 = L[1].s;
	return (
		<Stage t={t} len={len} cy={400}>
			<g transform={`translate(420 380) scale(${pop(t, 3.0)}) rotate(-4)`}>
				<Newspaper />
			</g>
			<g transform={`translate(960 400) scale(${pop(t, 4.8)})`}>
				<TV t={t} />
			</g>
			<g transform={`translate(1500 380) scale(${pop(t, 6.6) * 1.7}) rotate(5)`}>
				<Book x={0} y={0} c={GREEN} id="eb" label="Ch. 2" />
			</g>
			{[420, 960, 1500].map((x, i) => (
				<g key={i} opacity={ramp(t, t1 + 0.3 + i * 0.3, t1 + 0.6 + i * 0.3)}>
					<RCircle cx={x} cy={680} dia={90} f={RED} fs="solid" w={4} id={`stp${i}`} />
					<RRect x={x - 26} y={668} wd={52} ht={24} f={PAPER2} fs="solid" w={2} id={`stpb${i}`} />
				</g>
			))}
			<Bubble x={960} y={840} w={440} h={130} think id="kg" d={ramp(t, t1 + 1.3, t1 + 1.9)}>
				<T x={960} y={840} size={50}>
					keep going?
				</T>
			</Bubble>
		</Stage>
	);
};

export const Cues: React.FC<SceneProps> = ({t, len}) => {
	const items = [
		{x: 480, label: 'last page'},
		{x: 960, label: 'credits'},
		{x: 1440, label: 'chapter end'},
	];
	return (
		<Stage t={t} len={len}>
			<Label x={960} y={190} p={pop(t, 0.2)} size={90}>
				STOPPING CUES
			</Label>
			<RPath path="M600,250 C800,240 1100,256 1320,244" c={YEL} w={14} d={ramp(t, 0.6, 1.2)} id="cul" />
			{items.map((it, i) => (
				<g key={i} transform={`translate(${it.x} 520) scale(${pop(t, 0.8 + i * 0.25)})`}>
					<RCircle cx={0} cy={0} dia={240} f={RED} fs="solid" w={5} id={`cue${i}`} />
					<T x={0} y={4} size={46} c={PAPER2}>
						{it.label}
					</T>
				</g>
			))}
			{items.map((it, i) => (
				<Cross key={i} x={it.x} y={520} s={1.4} p={ramp(t, 3.4 + i * 0.35, 3.9 + i * 0.35)} id={`cx${i}`} />
			))}
			<Label x={960} y={790} p={pop(t, 4.6)} size={64} c={RED}>
				removed.
			</Label>
		</Stage>
	);
};

export const Infinite: React.FC<SceneProps> = ({t, len}) => {
	const scroll = t * 260;
	const sad = t > 6.0;
	return (
		<Stage t={t} len={len} zoom={0.02}>
			<BigPhone x={1060} y={-40} w={520} h={1240} id="inf">
				<g transform={`translate(0 ${-(scroll % 440)})`}>
					{[0, 1, 2, 3, 4].map((i) => (
						<FeedCard key={i} x={1105} y={60 + i * 440} w={430} h={400} kind={(i + Math.floor(scroll / 440)) % 6} id={`if${i}`} />
					))}
				</g>
			</BigPhone>
			<Label x={1720} y={300} p={pop(t, 3.6)} size={160} c={RED}>
				∞
			</Label>
			<Note x={420} y={200} w={300} h={110} p={pop(t, 0.3)} id="n2006" rot={-5}>
				<T x={0} y={6} size={64}>
					2006
				</T>
			</Note>
			<Label x={560} y={340} p={pop(t, 2.6)} size={60}>
				&quot;infinite scroll&quot;
			</Label>
			<Arrow x1={760} y1={350} x2={1020} y2={440} d={ramp(t, 3.2, 3.8)} id="iarr" bend={-0.2} />
			{/* the designer */}
			<Fig x={480} y={HIP} pose={sad ? {...P.think, h: 18, t: 6} : poseAt(t, [[0, 'stand'], [1.2, 'point']])} mood={sad ? 'sad' : 'happy'} look={sad ? [0, 0.6] : [1, -0.2]} id="aza" />
			<g transform={`translate(480 ${HIP}) scale(1.35)`}>
				<circle cx={-12} cy={-149} r={11} fill="none" stroke={INK} strokeWidth={3} />
				<circle cx={12} cy={-149} r={11} fill="none" stroke={INK} strokeWidth={3} />
			</g>
			<Label x={480} y={880} p={pop(t, 1.4)} size={40}>
				Aza Raskin, designer
			</Label>
			<Bubble x={260} y={480} w={200} h={110} tail={[400, 560]} think id="regret" d={ramp(t, 6.4, 7.0)}>
				<T x={260} y={476} size={60}>
					...
				</T>
			</Bubble>
			<Label x={480} y={950} p={pop(t, 6.6)} size={36} c={RED}>
				(later: regrets how it&apos;s used)
			</Label>
		</Stage>
	);
};

export const Autoplay: React.FC<SceneProps> = ({t, len}) => {
	// countdowns that never wait for an answer
	const cyc = 2.2;
	const k = (t - 1.4) % cyc;
	const n = Math.max(0, 3 - Math.floor(Math.max(0, k) / 0.6));
	const playing = t < 1.4 || k > 1.8;
	return (
		<Stage t={t} len={len}>
			<Ground />
			<RRect x={760} y={160} wd={900} ht={540} f="#1e2230" fs="solid" w={5} id="ap" />
			{playing ? (
				<path d="M1170,370 l110,60 l-110,60 Z" fill={PAPER2} opacity={0.9} />
			) : (
				<g>
					<text x={1210} y={330} fill="#eee" fontFamily="Kalam" fontWeight={700} fontSize={48} textAnchor="middle">
						Next video in
					</text>
					<circle cx={1210} cy={470} r={80} fill="none" stroke="#444" strokeWidth={14} />
					<circle cx={1210} cy={470} r={80} fill="none" stroke={RED} strokeWidth={14} strokeDasharray={`${(((k % 0.6) / 0.6) * 503).toFixed(0)} 503`} transform="rotate(-90 1210 470)" />
					<text x={1210} y={500} fill="#fff" fontFamily="Kalam" fontWeight={700} fontSize={90} textAnchor="middle">
						{n}
					</text>
				</g>
			)}
			<rect x={800} y={660} width={820 * ((t * 0.2) % 1)} height={10} fill={RED} />
			<Fig x={440} y={HIP} pose={t > 2.3 ? P.stop : P.stand} mood={t > 2.3 ? 'worried' : 'neutral'} look={[1, -0.3]} sweat={t > 4} />
			<Bubble x={300} y={300} w={260} h={110} tail={[400, 420]} id="wait" d={ramp(t, 3.4, 3.8)}>
				<T x={300} y={298} size={54}>
					wait—
				</T>
			</Bubble>
			<Note x={980} y={850} w={280} h={90} p={pop(t, 0.2)} c={PAPER2} id="nb" rot={-4}>
				<T x={0} y={4} size={46}>
					no bottom
				</T>
			</Note>
			<Note x={1400} y={850} w={280} h={90} p={pop(t, 0.9)} c={PAPER2} id="ne" rot={3}>
				<T x={0} y={4} size={46}>
					no ending
				</T>
			</Note>
		</Stage>
	);
};

export const Treadmill: React.FC<SceneProps> = ({t, len}) => {
	const belt = (t * 420) % 160;
	return (
		<Stage t={t} len={len}>
			{/* signs fly past behind him */}
			{[0, 1, 2, 3].map((i) => {
				const x = 2100 - ((t * 700 + i * 620) % 2600);
				return (
					<g key={i} transform={`translate(${x} 0)`}>
						<RLine x1={0} y1={380} x2={0} y2={720} w={5} id={`sg${i}`} />
						<RRect x={-110} y={300} wd={220} ht={100} f={RED} fs="solid" w={4} id={`sgb${i}`} />
						<T x={0} y={352} size={44} c={PAPER2}>
							STOP?
						</T>
					</g>
				);
			})}
			<RPath path={rr(320, 720, 1280, 90, 45)} f={INK} fs="solid" w={4} id="belt" />
			<g>
				<clipPath id="beltclip">
					<rect x={340} y={728} width={1240} height={74} rx={37} />
				</clipPath>
				<g clipPath="url(#beltclip)">
					{Array.from({length: 11}).map((_, i) => (
						<rect key={i} x={300 + i * 160 - belt} y={734} width={140} height={62} rx={8} fill={['#bfe3ff', '#ffd9a8', '#c9e9c0', '#f6c1d0'][i % 4]} />
					))}
				</g>
			</g>
			<Fig x={960} y={720 - LEG} pose={walk(t, 1.4, P.phone)} mood="dazed" phone="r" look={[0.4, 0.5]} />
			<Label x={960} y={160} p={pop(t, 3.0)} size={66}>
				you never got the moment to choose
			</Label>
		</Stage>
	);
};

/* ---------------- part 4 ---------------- */

const AppIcon: React.FC<{x: number; y: number; s?: number; c?: string; id?: string}> = ({x, y, s = 1, c = PURPLE, id = 'app'}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<RPath path={rr(-110, -110, 220, 220, 50)} f={c} fs="solid" w={5} id={id} />
		<path d="M-40,-30 l90,30 l-90,30 Z" fill={PAPER2} />
	</g>
);

export const Free: React.FC<SceneProps> = ({t, len, L}) => {
	const t1 = L[1].s;
	const ads = ['BUY!', 'SALE', 'NEW!', '50% OFF'];
	const swing = Math.sin(t * 2.4) * 8;
	return (
		<Stage t={t} len={len}>
			<Ground />
			<g opacity={1 - ramp(t, t1 - 0.4, t1)}>
				<AppIcon x={760} y={460} s={1.3} />
				<RLine x1={890} y1={330} x2={1020} y2={300} w={3} id="tagstr" />
				<g transform={`translate(1020 300) rotate(${20 + swing})`}>
					<RPath path="M0,0 L60,-40 L240,-40 L240,40 L60,40 Z" f={YEL} fs="solid" w={4} id="tag" />
					<T x={150} y={2} size={58}>
						FREE
					</T>
				</g>
				{[0, 1, 2].map((i) => (
					<g key={i} transform={`translate(${1300 + i * 150} ${620 - (i % 2) * 60}) scale(${pop(t, 3.2 + i * 0.3)})`}>
						<RPath path="M-60,60 C-80,0 -40,-30 -20,-40 L-30,-60 L30,-60 L20,-40 C40,-30 80,0 60,60 Z" f="#c9a060" fs="solid" w={4} id={`bag${i}`} />
						<T x={0} y={14} size={56}>
							$
						</T>
					</g>
				))}
				<QMark x={1450} y={380} p={pop(t, 4.4)} s={1.2} />
			</g>
			{t > t1 - 0.4 ? (
				<g opacity={ramp(t, t1 - 0.4, t1)}>
					<BigPhone x={1060} y={120} w={380} h={680} id="adp">
						{ads.map((a, i) => {
							const p = pop(t, t1 + 0.3 + i * 0.35);
							return (
								<g key={i} transform={`translate(${1250 + (i % 2 ? 60 : -60)} ${280 + i * 120}) rotate(${i % 2 ? 6 : -6}) scale(${p})`}>
									<RRect x={-110} y={-45} wd={220} ht={90} f={[RED, YEL, BLUE, GREEN][i]} fs="solid" w={3} id={`ad${i}`} />
									<T x={0} y={4} size={44} c={i === 1 ? INK : PAPER2}>
										{a}
									</T>
								</g>
							);
						})}
					</BigPhone>
					<Fig x={560} y={HIP} pose={P.phone2} mood="dazed" look={[1, -0.2]} />
					{/* eyes -> money */}
					<g opacity={ramp(t, t1 + 1.6, t1 + 2.0)}>
						<RPath path="M700,360 C820,320 940,330 1050,360" c={BLUE} w={4} id="gaze" />
						{[0, 1, 2].map((i) => {
							const k = ((t - t1 - 1.6) * 0.7 + i / 3) % 1;
							return <Coin key={i} x={1460 + k * 260} y={760 - Math.sin(k * Math.PI) * 220} s={0.7} id={`fc${i}`} />;
						})}
						<Label x={1700} y={870} p={1} size={44}>
							$ per look
						</Label>
					</g>
				</g>
			) : null}
		</Stage>
	);
};

export const Product: React.FC<SceneProps> = ({t, len}) => {
	const coins = Math.floor(Math.max(0, t - 1.2) / 0.5);
	return (
		<Stage t={t} len={len}>
			<Ground />
			<Fig x={700} y={HIP} pose={P.phone} mood="dazed" phone="r" look={[0.5, 0.5]} />
			<RLine x1={640} y1={540} x2={560} y2={420} w={3} id="tagstr2" />
			<g transform={`translate(560 420) rotate(${-15 + Math.sin(t * 2) * 5}) scale(${pop(t, 0.3)})`}>
				<RPath path="M0,0 L-50,-40 L-260,-40 L-260,40 L-50,40 Z" f={YEL} fs="solid" w={4} id="ptag" />
				<T x={-150} y={2} size={44}>
					PRODUCT
				</T>
			</g>
			<Label x={700} y={160} p={pop(t, 0.8)} size={70}>
				your attention
			</Label>
			{/* clock: every minute, money */}
			<g transform="translate(1300 360)">
				<RCircle cx={0} cy={0} dia={190} f={PAPER2} fs="solid" w={5} id="pclk" />
				<line x1={0} y1={0} x2={Math.sin(t * 3) * 70} y2={-Math.cos(t * 3) * 70} stroke={RED} strokeWidth={6} strokeLinecap="round" />
				<T x={0} y={150} size={40}>
					+1 minute
				</T>
			</g>
			<RPath path="M1200,780 C1180,680 1240,640 1260,630 L1250,600 L1350,600 L1340,630 C1360,640 1420,680 1400,780 Z" f="#c9a060" fs="solid" w={4} id="pbag" />
			<T x={1300} y={710} size={70}>
				$
			</T>
			{Array.from({length: Math.min(coins, 12)}).map((_, i) => {
				const at = 1.2 + i * 0.5;
				const k = ramp(t, at, at + 0.45);
				return k < 1 ? <Coin key={i} x={1300} y={480 + k * 160} s={0.7} id={`pc${i}`} /> : null;
			})}
			<T x={1560} y={700} size={80} c={GREEN} o={ramp(t, 1.4, 1.8)}>
				{`$${(coins * 0.01).toFixed(2)}`}
			</T>
		</Stage>
	);
};

export const Engineers: React.FC<SceneProps> = ({t, len}) => {
	const eye = kf(t, [[0, 0], [4.2, 0], [4.8, 1]]);
	return (
		<Stage t={t} len={len}>
			<Ground />
			{/* rows of tiny engineers */}
			{Array.from({length: 15}).map((_, i) => {
				const c = i % 5;
				const r = Math.floor(i / 5);
				const x = 900 + c * 180 + (r % 2) * 40;
				const y = 380 + r * 160;
				const p = pop(t, 0.6 + i * 0.12);
				if (p <= 0) return null;
				return (
					<g key={i} transform={`translate(${x} ${y}) scale(${p * 0.45})`}>
						<Fig x={0} y={0} s={1} pose={{...P.stand, ra: [60, 120 + Math.sin(t * 8 + i) * 10], la: [-60, -120 - Math.sin(t * 7 + i) * 10]}} mood="neutral" look={[0, 0.5]} id={`en${i}`} hair={i % 2 === 0} />
						<RRect x={-90} y={-30} wd={180} ht={50} f="#9b6b43" fs="solid" w={4} id={`desk${i}`} />
						<RRect x={-50} y={-110} wd={100} ht={70} f="#1e2230" fs="solid" w={4} id={`mon${i}`} />
						<path d={`M-40,-55 L-20,-70 L0,-60 L20,-90 L40,-95`} stroke={GREEN} strokeWidth={5} fill="none" />
					</g>
				);
			})}
			{/* the algorithm's eye */}
			<g transform={`translate(1380 170) scale(${pop(t, 4.2)})`}>
				<RPath path="M-180,0 C-100,-110 100,-110 180,0 C100,110 -100,110 -180,0 Z" f={PAPER2} fs="solid" w={5} id="eye" />
				<RCircle cx={-40 * eye} cy={10} dia={110} f={PURPLE} fs="solid" w={4} id="iris" />
				<circle cx={-40 * eye} cy={10} r={24} fill={INK} />
				<circle cx={-40 * eye + 14} cy={-6} r={8} fill="#fff" />
				<T x={260} y={0} size={40} a="start">
					the algorithm
				</T>
			</g>
			<Fig x={380} y={HIP} pose={P.phone} mood="dazed" phone="r" look={[0.3, 0.5]} />
			<Label x={440} y={260} p={pop(t, 6.0)} size={50} rot={-5}>
				one more minute...
			</Label>
		</Stage>
	);
};

const Robot: React.FC<{t: number; s?: number}> = ({t, s = 1}) => (
	<g transform={`scale(${s})`}>
		<RLine x1={-80} y1={180} x2={-90} y2={360} w={14} id="rl1" />
		<RLine x1={80} y1={180} x2={90} y2={360} w={14} id="rl2" />
		<RRect x={-180} y={-60} wd={360} ht={260} f={GREY} fs="solid" w={6} id="rb" />
		{[0, 1, 2, 3, 4, 5].map((i) => (
			<circle key={i} cx={-130 + i * 52} cy={150} r={10} fill={[RED, GREEN, YEL][i % 3]} opacity={0.5 + 0.5 * Math.sin(t * 8 + i * 2)} />
		))}
		<RRect x={-100} y={-40} wd={200} ht={90} f={INK} fs="solid" w={3} id="rscreen" />
		<path d={`M-90,10 ${Array.from({length: 10}).map((_, i) => `L${-90 + i * 20},${10 - ((i * 7 + Math.floor(t * 10)) % 5) * 8}`).join(' ')}`} stroke={GREEN} strokeWidth={4} fill="none" />
		<RRect x={-130} y={-240} wd={260} ht={170} f="#b7b2a8" fs="solid" w={6} id="rh" />
		<RLine x1={0} y1={-240} x2={0} y2={-300} w={6} id="rant" />
		<circle cx={0} cy={-305} r={12} fill={RED} />
		<RCircle cx={-55} cy={-160} dia={60} f={RED} fs="solid" w={4} id="re1" />
		<RCircle cx={55} cy={-160} dia={60} f={RED} fs="solid" w={4} id="re2" />
		<RLine x1={-70} y1={-105} x2={70} y2={-105} w={6} id="rm" />
		<RPoly open pts={[[-180, 0], [-290, 80], [-300, -40]]} w={14} id="ra1" />
		<RPoly open pts={[[180, 0], [290, 80], [300, -40]]} w={14} id="ra2" />
		<RCircle cx={-300} cy={-60} dia={80} f={RED} fs="solid" w={5} id="rg1" />
		<RCircle cx={300} cy={-60} dia={80} f={RED} fs="solid" w={5} id="rg2" />
	</g>
);

export const Fight: React.FC<SceneProps> = ({t, len}) => (
	<Stage t={t} len={len} zoom={0.04} cy={600}>
		{/* ring */}
		<RRect x={140} y={820} wd={1640} ht={60} f="#d7c7a5" fs="solid" w={4} id="ring" />
		{[560, 640, 720].map((y, i) => (
			<RLine key={i} x1={160} y1={y} x2={1760} y2={y + 6} c={RED} w={6} id={`rope${i}`} />
		))}
		<RRect x={140} y={500} wd={30} ht={330} f={INK} fs="solid" w={3} id="post1" />
		<RRect x={1750} y={500} wd={30} ht={330} f={INK} fs="solid" w={3} id="post2" />
		<g transform={`translate(1330 ${440 + Math.sin(t * 2) * 6}) scale(${pop(t, 0.6)})`}>
			<Robot t={t} s={1.05} />
		</g>
		<Fig x={520} y={820 - LEG} pose={{...P.box, t: 4, h: 14}} mood="tired" phone="r" sweat id="tiny" />
		<Note x={520} y={180} w={330} h={100} p={pop(t, 0.3)} c={PAPER2} id="youn" rot={-4}>
			<T x={0} y={-10} size={44}>
				YOU
			</T>
			<T x={0} y={26} size={28} b={false}>
				tired, 2 a.m.
			</T>
		</Note>
		<Note x={1330} y={60} w={420} h={100} p={pop(t, 2.8)} c={PAPER2} id="mn" rot={3}>
			<T x={0} y={-10} size={44}>
				THE MACHINE
			</T>
			<T x={0} y={26} size={28} b={false}>
				studied billions of people
			</T>
		</Note>
		<Label x={920} y={330} p={pop(t, 1.6)} size={110} c={RED} rot={-6}>
			VS
		</Label>
	</Stage>
);

export const Shrug: React.FC<SceneProps> = ({t, len}) => {
	const clear = ramp(t, 2.4, 3.6);
	const words = ['weak', 'no willpower', 'lazy'];
	return (
		<Stage t={t} len={len}>
			<Ground />
			{/* guilt cloud blows away */}
			<g transform={`translate(${960 + clear * 900} ${260 - clear * 80})`} opacity={1 - clear}>
				<RPath path="M-260,40 C-300,-40 -200,-100 -130,-70 C-100,-140 20,-150 60,-80 C120,-130 240,-90 230,0 C300,30 260,110 180,100 L-200,100 C-280,100 -300,60 -260,40 Z" f="#7d7a85" fs="solid" w={4} id="cloud" />
				{words.map((w, i) => (
					<T key={i} x={-150 + i * 150} y={10 + (i % 2) * 40} size={40} c={PAPER2}>
						{w}
					</T>
				))}
			</g>
			{t < 2.6
				? [0, 1, 2, 3, 4].map((i) => <RLine key={i} x1={800 + i * 80} y1={360} x2={790 + i * 80} y2={360 + ((t * 300 + i * 40) % 120)} c={BLUE} w={3} id={`rain${i}`} />)
				: null}
			<Fig x={960} y={HIP} pose={poseAt(t, [[0, 'slump'], [2.8, 'stand'], [3.6, 'hips']])} mood={t < 2.8 ? 'sad' : t < 3.6 ? 'calm' : 'smirk'} look={t < 2.8 ? [0, 0.6] : [0, 0]} />
			<Note x={1480} y={420} w={460} h={110} p={pop(t, 1.4)} c={GREEN} id="easy" rot={4}>
				<T x={0} y={4} size={44} c={PAPER2}>
					go easy on yourself
				</T>
			</Note>
			<Note x={440} y={420} w={420} h={110} p={pop(t, 3.8)} c={ORANGE} id="dontgive" rot={-4}>
				<T x={0} y={4} size={44}>
					but don&apos;t give up
				</T>
			</Note>
			<Spark x={960} y={260} p={pop(t, 3.4) * (1 - ramp(t, 4.6, 5))} id="sh" />
		</Stage>
	);
};

export {lin, noise, REllipse, SKY, QMark, win};
