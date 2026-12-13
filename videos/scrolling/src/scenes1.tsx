import React from 'react';
import type {SceneProps} from './Main';
import {Bubble, Fig, LEG, P, PhoneShape, poseAt, walk} from './figure';
import {Arrow, Bell, BigPhone, Bush, Clock, Coin, Cross, FeedCard, Ground, Label, Note, QMark, Spark, Stage, Tree} from './kit';
import {BLUE, GREY, HAND, INK, ORANGE, PAPER2, PINK, RCircle, RED, REllipse, RLine, RPath, RPoly, RRect, SKY, T, YEL, kf, lin, noise, pop, ramp, rr, win, GREEN} from './rough';

const G = 820;
const HIP = G - LEG;

/* ---------------- open ---------------- */

export const Bed: React.FC<SceneProps> = ({t, len, L}) => {
	const t1 = L[1].s;
	const t2 = L[2].s;
	// clock: 11:00, then races to 2:07 as he looks up
	const mins = 23 * 60 + kf(t, [[0, 0], [L[0].e, 4], [t1 - 0.2, 6], [t1 + 0.9, 187]]);
	const hour = Math.floor(mins / 60) % 24;
	const min = Math.floor(mins % 60);
	const late = t > t1 + 0.5;
	const mood = t < t1 ? 'happy' : t < t2 ? 'shock' : 'dazed';
	const look: [number, number] = t > t1 + 0.1 && t < t2 ? [0.6, -0.6] : [0, 0];
	const label = late ? '2:07 AM' : `${hour > 12 ? hour - 12 : hour}:${String(min).padStart(2, '0')} PM`;
	const jump = t > t1 && t < t1 + 0.6 ? Math.sin(((t - t1) / 0.6) * Math.PI) * 30 : 0;
	return (
		<Stage t={t} len={len}>
			{/* window */}
			<RRect x={230} y={120} wd={320} ht={250} f="#2b3a67" fs="solid" w={5} id="win" />
			<RLine x1={390} y1={120} x2={390} y2={370} w={4} id="win2" />
			<RLine x1={230} y1={245} x2={550} y2={245} w={4} id="win3" />
			<RCircle cx={470} cy={180} dia={56} f="#fff6c9" fs="solid" w={3} id="moon" />
			{[
				[280, 160],
				[330, 300],
				[480, 310],
				[300, 220],
			].map(([x, y], i) => (
				<circle key={i} cx={x} cy={y} r={3 + (i % 2)} fill="#fff6c9" opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />
			))}
			{/* clock */}
			<g transform={`translate(0 ${-jump * 0.3})`}>
				<Clock x={1460} y={250} dia={210} hour={hour} min={min} />
			</g>
			<g transform={`translate(1460 420) scale(${late ? 1 + pop(t, t1 + 0.5) * 0.15 : 1})`}>
				<T x={0} y={0} size={62} c={late ? RED : INK}>
					{label}
				</T>
			</g>
			{/* bed */}
			<RRect x={560} y={690} wd={760} ht={90} f="#b9855a" fs="solid" w={4} id="bedf" />
			<RRect x={540} y={560} wd={40} ht={300} f="#9b6b43" fs="solid" w={4} id="bedh" />
			<RRect x={1300} y={640} wd={36} ht={220} f="#9b6b43" fs="solid" w={4} id="bedt" />
			<RPath path={rr(600, 620, 170, 70, 30)} f={PAPER2} fs="solid" w={3.5} id="pillow" />
			<g transform={`translate(0 ${-jump})`}>
				<g transform={`translate(900 ${652}) rotate(-90)`}>
					<Fig x={0} y={0} s={1.15} pose={{t: 0, h: 6, la: [-10, -5], ra: [108, 140], ll: [-6, -3], rl: [6, 3]}} mood={mood} look={look} phone="r" />
				</g>
			</g>
			<RPath path="M840,612 C900,560 1060,565 1260,600 L1300,690 L830,690 Z" f={BLUE} fs="hachure" hg={10} w={4} id="blanket" />
			{/* darkness, with the phone's glow */}
			<defs>
				<radialGradient id="glow" cx={810} cy={560} r={700} gradientUnits="userSpaceOnUse">
					<stop offset="0" stopColor="#10142c" stopOpacity={0} />
					<stop offset="0.25" stopColor="#10142c" stopOpacity={0.1} />
					<stop offset="1" stopColor="#10142c" stopOpacity={0.42} />
				</radialGradient>
			</defs>
			<rect x={0} y={0} width={1920} height={1080} fill="url(#glow)" />
			{/* one more video... */}
			<Bubble x={760} y={300} w={380} h={120} tail={[800, 470]} think id="b1" d={win(t, 0.6, t1 - 0.1, 0.3)}>
				<T x={760} y={300} size={44}>
					just one more...
				</T>
			</Bubble>
			{/* forgotten videos */}
			{[0, 1, 2, 3, 4].map((i) => {
				const p = pop(t, t2 + 0.3 + i * 0.35);
				const x = 640 + i * 170;
				const y = 260 + (i % 2) * 70 + Math.sin(t * 2 + i) * 8;
				return p > 0 ? (
					<g key={i} transform={`translate(${x} ${y}) scale(${p * 0.55}) rotate(${(i % 2 ? 6 : -6)})`} opacity={1 - ramp(t, t2 + 2.2 + i * 0.3, t2 + 3.4 + i * 0.3) * 0.75}>
						<FeedCard x={-90} y={-110} w={180} h={220} kind={i} id={`fv${i}`} />
						<QMark x={0} y={-10} p={ramp(t, t2 + 2.2, t2 + 2.8)} s={0.9} />
					</g>
				) : null;
			})}
		</Stage>
	);
};

export const Why: React.FC<SceneProps> = ({t, len, L}) => {
	const pose = poseAt(t, [
		[0, {...P.stand, la: [-25, 165]}],
		[0.3, {...P.think, la: [-25, 165]}],
	]);
	return (
		<Stage t={t} len={len}>
			<Ground />
			<Fig x={960} y={HIP} pose={pose} mood="worried" look={[0.5, -0.4]} phone="l" />
			<QMark x={740} y={330} p={pop(t, 0.4)} rot={-14} />
			<QMark x={1180} y={270} p={pop(t, 0.7)} s={1.3} rot={10} />
			<QMark x={1300} y={460} p={pop(t, 1.0)} s={0.8} rot={18} c={INK} />
			<QMark x={620} y={520} p={pop(t, 1.2)} s={0.7} rot={-8} c={INK} />
		</Stage>
	);
};

export const Title: React.FC<SceneProps> = ({t, len}) => {
	// a phone dangles on a fishing line; Pip can't take his eyes off it
	const sw = Math.sin(t * 1.6) * 7;
	const px = 1250 + Math.sin((sw * Math.PI) / 180) * 560;
	const py = -20 + Math.cos((sw * Math.PI) / 180) * 560;
	const reach = ramp(t, 0.8, 1.6);
	const w = t < 0.8;
	return (
		<Stage t={t} len={len} zoom={0.03}>
			<Ground y={880} />
			<text x={960} y={190} fontFamily={HAND} fontWeight={700} fontSize={118} fill={INK} textAnchor="middle" opacity={ramp(t, 0.1, 0.6)}>
				Why You Can&apos;t Stop Scrolling
			</text>
			<RPath path="M430,250 C760,236 1160,258 1500,240" c={RED} w={8} d={ramp(t, 0.5, 1.2)} id="tl" />
			<RLine x1={1250} y1={-20} x2={px} y2={py} w={2.5} c={GREY} id="line" r={0.4} />
			<g transform={`translate(${px} ${py + 70}) rotate(${-sw}) scale(2.2)`}>
				<RPath path="M0,-34 C0,-44 10,-44 10,-38" w={2} id="hook" />
				<PhoneShape id="bait" scroll={t * 24} />
			</g>
			<Fig
				x={kf(t, [[0, 640], [1.4, 860]])}
				y={880 - LEG}
				pose={w ? walk(t, 1) : {...P.stand, ra: [lin(reach, 0, 1, 12, 120), lin(reach, 0, 1, 5, 115)], t: -6 * reach}}
				mood={t < 1.6 ? 'happy' : 'dazed'}
				look={[1, -0.6]}
			/>
			<Label x={560} y={420} p={pop(t, 2.4)} size={46} rot={-6}>
				your brain
			</Label>
			<Arrow x1={560} y1={450} x2={760} y2={530} d={ramp(t, 2.6, 3.1)} id="ttarr" bend={0.2} />
		</Stage>
	);
};

/* ---------------- part 1 ---------------- */

const Blob: React.FC<{x: number; y: number; s?: number; t: number; mood?: 'happy' | 'grin' | 'shock'; point?: number; run?: number}> = ({x, y, s = 1, t, mood = 'happy', point = 0, run = 0}) => {
	const bounce = Math.abs(Math.sin(t * (run ? 9 : 2.4))) * (run ? 16 : 6);
	const lg = run ? Math.sin(t * 9) * 30 : 0;
	const ra = 45 - point * 75 + Math.sin(t * 4) * 6 * (1 - point);
	return (
		<g transform={`translate(${x} ${y - bounce}) scale(${s})`}>
			<RLine x1={-40} y1={90} x2={-50 + lg} y2={170} w={6} id="bl1" />
			<RLine x1={40} y1={90} x2={50 - lg} y2={170} w={6} id="bl2" />
			<RLine x1={-110} y1={10} x2={-180} y2={70 + Math.sin(t * 5) * 20} w={6} id="ba1" />
			<RLine x1={110} y1={10} x2={110 + Math.cos((ra * Math.PI) / 180) * 95} y2={10 + Math.sin((ra * Math.PI) / 180) * 95} w={6} id="ba2" />
			<RPath path="M0,-130 C80,-130 125,-60 120,0 C115,70 70,110 0,110 C-70,110 -118,70 -120,0 C-125,-70 -80,-130 0,-130 Z" f={PINK} fs="solid" w={5} id="blob" r={1.5} />
			<RPath path="M-60,-60 C-40,-90 -10,-90 0,-60 M10,-30 C30,-60 60,-50 70,-20" c="#c55f7d" w={4} id="blobf" />
			<ellipse cx={-34} cy={-10} rx={9} ry={mood === 'shock' ? 15 : 12} fill={INK} />
			<ellipse cx={34} cy={-10} rx={9} ry={mood === 'shock' ? 15 : 12} fill={INK} />
			<circle cx={-31} cy={-14} r={3} fill="#fff" />
			<circle cx={37} cy={-14} r={3} fill="#fff" />
			{mood === 'grin' ? <path d="M-30,30 Q0,66 30,30 Z" fill={INK} /> : <path d="M-26,32 Q0,54 26,32" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />}
		</g>
	);
};

export const Dopa: React.FC<SceneProps> = ({t, len, L}) => {
	const t1 = L[1].s;
	const cross = pop(t, 3.4, 0.6);
	const gift = pop(t, t1 + 3.6);
	return (
		<Stage t={t} len={len}>
			<Ground />
			<Blob x={520} y={580} s={1.35} t={t} mood={t > t1 + 3.6 ? 'grin' : 'happy'} point={ramp(t, t1 + 3.6, t1 + 4.2)} run={t > t1 + 4.4 ? 1 : 0} />
			<Note x={520} y={330} w={300} h={80} p={pop(t, 0.3)} c={PAPER2} id="dn" rot={-4}>
				<T x={0} y={4} size={50}>
					DOPAMINE
				</T>
			</Note>
			<g opacity={1 - 0.45 * ramp(t, 3.6, 4.2)}>
				<Label x={1240} y={300} p={pop(t, 1.2)} size={74}>
					the PLEASURE chemical
				</Label>
			</g>
			<RPath path="M900,300 C1100,290 1400,310 1590,296" c={RED} w={10} d={cross} id="dx" />
			<RPath path="M960,470 C1150,460 1350,476 1520,462" c={YEL} w={60} d={ramp(t, t1 + 0.4, t1 + 1.0)} id="dhl" o={0.85} />
			<Label x={1240} y={460} p={pop(t, t1 + 0.6)} size={80}>
				the WANTING chemical
			</Label>
			{/* something that might feel good, far away */}
			<g transform={`translate(1500 ${720 + Math.sin(t * 4) * 6}) scale(${gift})`}>
				<RRect x={-70} y={-70} wd={140} ht={120} f={ORANGE} fs="solid" w={4} id="gift" />
				<RRect x={-80} y={-95} wd={160} ht={30} f={RED} fs="solid" w={4} id="giftl" />
				<T x={0} y={-10} size={80} c={PAPER2}>
					?
				</T>
			</g>
			<Label x={1180} y={640} p={pop(t, t1 + 4.6)} size={44} rot={-4}>
				ooh, what&apos;s that?!
			</Label>
		</Stage>
	);
};

const CaveFig: React.FC<{x: number; t: number; pose: ReturnType<typeof walk>; mood: 'happy' | 'shock' | 'neutral' | 'grin' | 'worried'; flip?: boolean; look?: [number, number]}> = ({x, t, pose, mood, flip, look}) => (
	<g>
		<Fig x={x} y={HIP} pose={pose} mood={mood} flip={flip} look={look} hair={false} id="cave" />
		<g transform={`translate(${x} ${HIP}) scale(${flip ? -1.35 : 1.35} 1.35)`}>
			<RPath path="M-26,-80 L26,-84 L34,10 L-34,12 Z" f="#c98a4b" fs="solid" w={4} id="tunic" />
			<circle cx={-8} cy={-40} r={5} fill="#7a4e28" />
			<circle cx={14} cy={-10} r={5} fill="#7a4e28" />
			<RPath path={`M-36,-170 C-50,-200 -20,-225 0,-212 C20,-230 50,-205 38,-172 C30,-190 -24,-192 -36,-170 Z`} f="#5a3b22" fs="solid" w={3} id="cavehair" />
		</g>
	</g>
);

export const Cave: React.FC<SceneProps> = ({t, len, L}) => {
	const t1 = L[1].s;
	const walking = t < 3.0;
	const x = kf(t, [[0, 260], [3.0, 720]]);
	const turn = t > 6.4 && t < t1 + 4.6;
	const pose = walking ? walk(t, 1) : poseAt(t, [[3, 'stand'], [3.2, 'point'], [6.4, 'stand'], [t1 + 4.6, 'shrug']]);
	const rustle = t > 6.0 ? noise('ru', t * 12) * 10 * (t < t1 + 6.5 ? 1 : 0.3) : 0;
	return (
		<Stage t={t} len={len} zoom={0.04}>
			{/* far hills */}
			<RPoly open pts={[[60, 640], [300, 380], [420, 470], [560, 330], [780, 600]]} w={3} c={GREY} id="hill" />
			<RPoly open pts={[[1150, 620], [1300, 450], [1400, 530], [1520, 400], [1760, 640]]} w={3} c={GREY} id="hill2" />
			<Ground />
			<Bush x={1000} y={G} berries id="bush1" />
			<Bush x={1560} y={G} s={1.15} id="bush2" shake={rustle} />
			{t > 6.0 ? (
				<g opacity={ramp(t, 6.0, 6.4)}>
					<ellipse cx={1530 + rustle} cy={700} rx={8} ry={12} fill={t > t1 + 5.6 ? RED : INK} />
					<ellipse cx={1580 + rustle} cy={700} rx={8} ry={12} fill={t > t1 + 5.6 ? RED : INK} />
				</g>
			) : null}
			<Label x={1560} y={540} p={pop(t, 6.2) * (1 - ramp(t, t1 - 0.4, t1))} size={44} rot={-6}>
				*rustle rustle*
			</Label>
			<CaveFig x={x} t={t} pose={pose} mood={turn ? 'shock' : t > t1 + 4.6 ? 'worried' : 'happy'} look={turn ? [1, 0] : [0.6, 0]} />
			{/* the spark: new + uncertain */}
			<Spark x={1000} y={560} p={pop(t, 3.3) * (1 - ramp(t, 5.5, 6))} r={40} id="sp1" />
			<Spark x={x} y={HIP - 280} p={pop(t, t1 + 1.6) * (1 - ramp(t, t1 + 3.6, t1 + 4))} r={56} id="sp2" />
			<Label x={x} y={HIP - 380} p={pop(t, t1 + 1.8) * (1 - ramp(t, t1 + 3.6, t1 + 4))} size={46}>
				something new!
			</Label>
			<Note x={1000} y={460} w={220} h={80} p={pop(t, t1 + 4.1)} c={GREEN} id="food" rot={-5}>
				<T x={0} y={4} size={48} c={PAPER2}>
					FOOD?
				</T>
			</Note>
			<Note x={1560} y={460} w={260} h={80} p={pop(t, t1 + 5.4)} c={RED} id="danger" rot={4}>
				<T x={0} y={4} size={48} c={PAPER2}>
					DANGER?
				</T>
			</Note>
		</Stage>
	);
};

export const Pocket: React.FC<SceneProps> = ({t, len}) => {
	const m = ramp(t, 3.3, 4.3); // bush becomes phone
	const icons = [
		{x: 480, y: 330, c: RED, k: 'heart'},
		{x: 800, y: 170, c: YEL, k: 'bell'},
		{x: 1150, y: 260, c: BLUE, k: 'new'},
		{x: 1220, y: 520, c: GREEN, k: 'msg'},
	];
	return (
		<Stage t={t} len={len}>
			<Ground />
			<Fig x={720} y={HIP} pose={poseAt(t, [[0, 'stand'], [3.6, 'phone']])} mood={m > 0.5 ? 'grin' : 'calm'} look={m > 0.5 ? [0.6, 0.4] : [0, 0]} phone={m > 0.9 ? 'r' : null} />
			<g opacity={1 - m} transform={`translate(${1200 - m * 420} ${G - m * 200}) scale(${1 - m * 0.9})`}>
				<Bush x={0} y={0} berries id="pb" />
			</g>
			<Label x={1300} y={300} p={pop(t, 0.3) * (1 - ramp(t, 3, 3.4))} size={50}>
				your brain, today
			</Label>
			{icons.map((ic, i) => {
				const p = pop(t, 4.4 + i * 0.25);
				return p > 0 ? (
					<g key={i} transform={`translate(${ic.x} ${ic.y + Math.sin(t * 3 + i) * 10}) scale(${p * 1.5})`}>
						{ic.k === 'bell' ? <Bell x={0} y={0} s={1.1} id="pbell" rot={Math.sin(t * 14) * 12} /> : null}
						{ic.k === 'heart' ? <RPath path="M0,30 C-60,-10 -40,-60 0,-30 C40,-60 60,-10 0,30 Z" f={RED} fs="solid" w={3.5} id="pheart" /> : null}
						{ic.k === 'new' ? (
							<>
								<RRect x={-70} y={-34} wd={140} ht={68} f={BLUE} fs="solid" w={3.5} id="pnew" />
								<T x={0} y={3} size={44} c={PAPER2}>
									NEW!
								</T>
							</>
						) : null}
						{ic.k === 'msg' ? (
							<>
								<RPath path="M-60,-36 H60 V24 H-10 L-34,46 L-30,24 H-60 Z" f={GREEN} fs="solid" w={3.5} id="pmsg" />
								<T x={0} y={-6} size={40} c={PAPER2}>
									...
								</T>
							</>
						) : null}
					</g>
				) : null;
			})}
			{[0, 1, 2].map((i) => (
				<Spark key={i} x={820 + i * 120} y={420 - (i % 2) * 90} p={pop(t, 4.3 + i * 0.4) * (0.6 + 0.4 * Math.sin(t * 6 + i))} r={22} id={`ps${i}`} />
			))}
		</Stage>
	);
};

/* ---------------- part 2 ---------------- */

const Pigeon: React.FC<{x: number; y: number; peck: number; s?: number; id?: string; frantic?: boolean}> = ({x, y, peck, s = 1, id = 'pig', frantic}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<RLine x1={-10} y1={40} x2={-16} y2={90} w={4} c={ORANGE} id={id + 'l1'} />
		<RLine x1={16} y1={40} x2={20} y2={90} w={4} c={ORANGE} id={id + 'l2'} />
		<RPath path="M-110,-10 L-160,-30 L-150,10 Z" f={GREY} fs="solid" w={3} id={id + 'tail'} />
		<REllipse cx={0} cy={0} wd={220} ht={120} f="#b8b6c9" fs="solid" w={4} id={id + 'b'} />
		<RPath path="M-60,-10 C-20,-40 40,-30 50,0 C20,20 -30,20 -60,-10 Z" f={GREY} fs="hachure" w={3} id={id + 'w'} />
		<g transform={`translate(${80 + peck * 40} ${-60 + peck * 40}) rotate(${peck * 30})`}>
			<RCircle cx={0} cy={0} dia={74} f="#a7a5c0" fs="solid" w={4} id={id + 'h'} />
			<RPoly pts={[[30, -8], [62, 4], [30, 12]]} f={ORANGE} fs="solid" w={3} id={id + 'bk'} />
			<circle cx={10} cy={-8} r={frantic ? 9 : 7} fill={INK} />
			<circle cx={12} cy={-11} r={2.5} fill="#fff" />
		</g>
	</g>
);

const SkinnerBox: React.FC<{t: number; frantic: boolean; pecks: number[]; feeds: number[]}> = ({t, frantic, pecks, feeds}) => {
	// peck animation: each peck time gives a 0.25s head bob (0.12s when frantic)
	const d = frantic ? 0.14 : 0.3;
	const last = pecks.filter((p) => p <= t).pop();
	const peck = last !== undefined && t - last < d ? Math.sin(((t - last) / d) * Math.PI) : 0;
	return (
		<g>
			<RRect x={560} y={260} wd={800} ht={540} f="#e9e3d3" fs="solid" w={5} id="box" />
			<RRect x={560} y={260} wd={800} ht={540} f={SKY} fs="hachure" hg={30} w={5} id="boxg" o={0.35} />
			{/* button and hopper */}
			<RCircle cx={1260} cy={520} dia={56} f={RED} fs="solid" w={4} id="btn" />
			<RRect x={1220} y={640} wd={110} ht={60} f={GREY} fs="solid" w={4} id="hop" />
			<RRect x={1240} y={260} wd={50} ht={360} f="#d8d1bd" fs="solid" w={3} id="chute" />
			<Pigeon x={1020} y={630} peck={peck} frantic={frantic} />
			{feeds.map((f, i) => {
				const k = t - f;
				if (k < 0 || k > 1.4) return null;
				const y = 300 + Math.min(1, k / 0.45) ** 2 * 360;
				return <circle key={i} cx={1265 + (i % 3) * 8} cy={y} r={9} fill="#c98a4b" stroke={INK} strokeWidth={2} opacity={k > 1.1 ? (1.4 - k) / 0.3 : 1} />;
			})}
		</g>
	);
};

export const Pigeon1: React.FC<SceneProps> = ({t, len, L}) => {
	const t1 = L[1].s;
	const pecks = [t1 + 1.0, t1 + 2.6, t1 + 4.2];
	return (
		<Stage t={t} len={len} zoom={0.03}>
			<Ground />
			<SkinnerBox t={t} frantic={false} pecks={pecks} feeds={pecks.map((p) => p + 0.15)} />
			{/* Skinner, with his clipboard */}
			<Fig x={330} y={HIP} pose={P.read} mood="calm" look={[0.4, 0.3]} id="skin" hair={false} />
			<g transform={`translate(330 ${HIP}) scale(1.35)`}>
				<RPath path="M-34,-110 L34,-110 L44,30 L-44,30 Z" f={PAPER2} fs="solid" w={3.5} id="coat" />
				<RRect x={-30} y={-130} wd={56} ht={70} f="#c98a4b" fs="solid" w={3} id="clip" />
				<circle cx={-12} cy={-149} r={11} fill="none" stroke={INK} strokeWidth={3} />
				<circle cx={12} cy={-149} r={11} fill="none" stroke={INK} strokeWidth={3} />
			</g>
			<Note x={330} y={250} w={220} h={90} p={pop(t, 0.4)} id="y50" rot={-6}>
				<T x={0} y={4} size={52}>
					1950s
				</T>
			</Note>
			<Label x={960} y={200} p={pop(t, 1.6)} size={54}>
				B. F. Skinner&apos;s box
			</Label>
			{pecks.map((p, i) => (
				<Label key={i} x={1100 + i * 90} y={360} p={pop(t, p + 0.6)} size={40} c={GREEN}>
					+food
				</Label>
			))}
			<Note x={760} y={350} w={300} h={90} p={pop(t, t1 + 0.4)} c={PAPER2} id="every" rot={3}>
				<T x={0} y={4} size={40}>
					every peck = food
				</T>
			</Note>
		</Stage>
	);
};

export const Pigeon2: React.FC<SceneProps> = ({t, len}) => {
	const pecks: number[] = [];
	for (let x = 0.2; x < len; x += 0.17 + (Math.sin(x * 13) + 1) * 0.03) pecks.push(x);
	const feeds = pecks.filter((_, i) => i % 7 === 3 || i % 11 === 0).map((p) => p + 0.1);
	const count = pecks.filter((p) => p <= t).length;
	return (
		<Stage t={t} len={len} zoom={0.06}>
			<Ground />
			<g transform={`translate(${noise('sh', t * 20) * 3} 0)`}>
				<SkinnerBox t={t} frantic pecks={pecks} feeds={feeds} />
			</g>
			<Note x={760} y={350} w={320} h={90} p={pop(t, 0.2)} c={PAPER2} id="rand" rot={-3}>
				<T x={0} y={4} size={40}>
					food = random
				</T>
			</Note>
			<g transform="translate(330 470)">
				<T x={0} y={-80} size={46}>
					pecks
				</T>
				<T x={0} y={10} size={120} c={RED}>
					{count}
				</T>
			</g>
			{[0, 1, 2, 3].map((i) => (
				<QMark key={i} x={820 + i * 140} y={240 - (i % 2) * 40} p={pop(t, 2 + i * 0.6)} s={0.6} rot={i % 2 ? 12 : -12} c={i % 2 ? RED : INK} />
			))}
			<Label x={1580} y={330} p={pop(t, 5.8)} size={50} rot={8} c={RED}>
				again!
			</Label>
			<Label x={1600} y={420} p={pop(t, 6.3)} size={50} rot={-6} c={RED}>
				AGAIN!
			</Label>
		</Stage>
	);
};

const Slot: React.FC<{x: number; y: number; t: number; pulls: number[]; id?: string; s?: number}> = ({x, y, t, pulls, id = 'slot', s = 1}) => {
	const syms = ['7', '★', '$', '♥', '7', '?'];
	const last = pulls.filter((p) => p <= t).pop();
	const k = last !== undefined ? t - last : 99;
	const lever = k < 0.5 ? Math.sin((k / 0.5) * Math.PI) : 0;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<RRect x={-230} y={-260} wd={460} ht={460} f={RED} fs="solid" w={5} id={id} />
			<RPath path="M-230,-260 Q0,-360 230,-260 Z" f={YEL} fs="solid" w={5} id={id + 'top'} />
			<T x={0} y={-290} size={48}>
				JACKPOT
			</T>
			<RRect x={-190} y={-170} wd={380} ht={170} f={PAPER2} fs="solid" w={4} id={id + 'w'} />
			{[0, 1, 2].map((r) => {
				const stopAt = (last ?? -9) + 0.8 + r * 0.45;
				const spinning = t < stopAt && k < 3;
				const pi = pulls.indexOf(last ?? -1);
				const sym = spinning ? syms[Math.floor(t * 20 + r * 3) % syms.length] : syms[(pi * 2 + r * (pi === 1 ? 0 : 1) + 1) % syms.length];
				return (
					<g key={r}>
						<T x={-125 + r * 125} y={-82 + (spinning ? ((t * 900) % 60) - 30 : 0)} size={100} c={sym === '7' ? RED : INK}>
							{sym}
						</T>
						{r > 0 ? <line x1={-187 + r * 125} y1={-165} x2={-187 + r * 125} y2={-5} stroke={INK} strokeWidth={3} /> : null}
					</g>
				);
			})}
			<RRect x={-150} y={60} wd={300} ht={60} f={INK} fs="solid" w={3} id={id + 'tray'} />
			{/* lever */}
			<RLine x1={230} y1={-60} x2={300} y2={-60} w={10} id={id + 'lv0'} />
			<RLine x1={300} y1={-60} x2={300} y2={-60 - 180 * (1 - lever * 1.6)} w={10} id={id + 'lv'} />
			<RCircle cx={300} cy={-60 - 180 * (1 - lever * 1.6)} dia={56} f={RED} fs="solid" w={4} id={id + 'ball'} />
		</g>
	);
};

export const SlotScene: React.FC<SceneProps> = ({t, len}) => {
	const pulls = [0.6, 2.6, 4.6];
	const win2 = t > pulls[1] + 1.8 && t < pulls[2];
	const last = pulls.filter((p) => p <= t).pop() ?? -9;
	const k = t - last;
	return (
		<Stage t={t} len={len}>
			<Ground />
			<Slot x={920} y={600} t={t} pulls={pulls} />
			<Fig
				x={1340}
				y={HIP}
				pose={k < 0.5 ? P.pullDown : {...P.pull, ra: [125, 128]}}
				flip
				mood={win2 ? 'grin' : k < 1.8 ? 'worried' : 'sad'}
				look={[1, -0.2]}
			/>
			{win2
				? [0, 1, 2, 3, 4, 5].map((i) => {
						const kk = t - pulls[1] - 1.8;
						return <Coin key={i} x={820 + i * 40 + kk * (i - 2.5) * 80} y={660 - kk * 500 + kk * kk * 600} s={0.8} id={`sc${i}`} />;
				  })
				: null}
			<Label x={920} y={180} p={pop(t, 1.2) * (1 - ramp(t, 4.6, 5))} size={50}>
				maybe this time...
			</Label>
			<Label x={1500} y={260} p={pop(t, pulls[1] + 1.9) * (1 - ramp(t, pulls[2] - 0.3, pulls[2]))} size={60} c={GREEN} rot={8}>
				WIN!
			</Label>
			<Label x={920} y={180} p={pop(t, 5.2)} size={50} c={RED}>
				one more pull...
			</Label>
		</Stage>
	);
};

export const Thumb: React.FC<SceneProps> = ({t, len}) => {
	// refresh, then swipe swipe swipe
	const swipes = [2.6, 3.9, 5.2, 6.4];
	let off = 0;
	swipes.forEach((s) => (off += ramp(t, s, s + 0.4) * 420));
	const refresh = win(t, 0.4, 2.0, 0.3);
	const pull = kf(t, [[0.3, 0], [0.9, 90], [1.8, 90], [2.1, 0]]);
	const near = swipes.some((s) => t > s - 0.2 && t < s + 0.5);
	const ty = near ? 0 : 120;
	const cards = ['meh', 'WOW!', 'boring', 'LOL', '...', 'AMAZING'];
	return (
		<Stage t={t} len={len} zoom={0.03}>
			<BigPhone x={710} y={60} w={500} h={940} id="tp">
				<g transform={`translate(0 ${pull - off})`}>
					{cards.map((c, i) => (
						<FeedCard key={i} x={750} y={140 + i * 420} w={420} h={390} kind={i} label={c} id={`tc${i}`} />
					))}
				</g>
				{refresh > 0 ? (
					<g transform={`translate(960 ${150 + pull * 0.2}) rotate(${t * 400})`} opacity={refresh}>
						<path d="M-22,0 A22,22 0 1 1 0,22" stroke={BLUE} strokeWidth={6} fill="none" strokeLinecap="round" />
					</g>
				) : null}
			</BigPhone>
			{/* the thumb */}
			<g transform={`translate(${1130} ${780 + ty - (near ? Math.max(0, ...swipes.map((s) => (t > s - 0.2 && t < s + 0.5 ? ramp(t, s - 0.1, s + 0.4) * 280 : 0))) : 0) + (t < 2.2 ? pull * 1.2 - 100 : 0)}) rotate(-18)`}>
				<RPath path="M-55,400 L-55,40 C-55,-30 55,-30 55,40 L55,400 Z" f="#f1c9a5" fs="solid" w={4} id="thumb" />
				<RPath path="M-30,30 C-30,-5 30,-5 30,30 L30,60 L-30,60 Z" f={PAPER2} fs="solid" w={3} id="nail" />
			</g>
			<Label x={400} y={360} p={pop(t, 4.4)} size={64} rot={-6}>
				maybe boring...
			</Label>
			<Label x={1530} y={360} p={pop(t, 5.6)} size={64} rot={6} c={RED}>
				maybe AMAZING!
			</Label>
			<QMark x={400} y={640} p={pop(t, 6.9)} s={1.6} />
			<QMark x={1530} y={640} p={pop(t, 7.1)} s={1.6} c={INK} />
		</Stage>
	);
};

export const Lever: React.FC<SceneProps> = ({t, len}) => {
	const pulls: number[] = [];
	for (let x = 0.4; x < len; x += 0.85) pulls.push(x);
	const count = Math.round(kf(t, [[0, 0], [3.2, 0], [len - 0.4, 100]]));
	const last = pulls.filter((p) => p <= t).pop() ?? -9;
	const k = t - last;
	const lever = k < 0.4 ? Math.sin((k / 0.4) * Math.PI) : 0;
	return (
		<Stage t={t} len={len}>
			<Ground />
			{/* phone + lever = slot machine */}
			<BigPhone x={740} y={220} w={340} h={600} id="lp">
				<T x={910} y={420 + (k < 0.6 ? ((t * 900) % 80) - 40 : 0)} size={120} c={RED}>
					{k < 0.6 ? '?' : ['♥', '★', '?', '$'][pulls.indexOf(last) % 4] ?? '?'}
				</T>
			</BigPhone>
			<RLine x1={1080} y1={560} x2={1140} y2={560} w={10} id="lpl0" />
			<RLine x1={1140} y1={560} x2={1140} y2={560 - 170 * (1 - lever * 1.6)} w={10} id="lpl" />
			<RCircle cx={1140} cy={560 - 170 * (1 - lever * 1.6)} dia={56} f={RED} fs="solid" w={4} id="lpb" />
			<Fig x={1400} y={HIP} flip pose={k < 0.4 ? P.pullDown : P.pull} mood="dazed" look={[1, 0]} />
			<g opacity={ramp(t, 2.8, 3.3)}>
				<T x={420} y={420} size={160} c={RED}>
					{count}
				</T>
				<T x={420} y={540} size={50}>
					checks a day
				</T>
			</g>
			<Label x={420} y={260} p={pop(t, 0.3)} size={56}>
				swipe = pull
			</Label>
		</Stage>
	);
};
