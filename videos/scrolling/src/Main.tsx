import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import './fonts';
import {CAPTION, HAND, INK, PAPER, RED, RPath, RLine, YEL, ramp, pop, win, RCircle} from './rough';
import {SCENES} from './scenes';
import tlJson from './timeline.json';

export type Line = {t: string; v: string; big?: string; pause: number; file: string; dur: number; start: number};
export type Chapter = {id: string; label: string | null; lines: Line[]; start: number; cardEnd: number; end: number};
export type ShotLine = {s: number; d: number; e: number};
export type SceneProps = {t: number; len: number; L: ShotLine[]};

const tl = tlJson as unknown as {title: string; chapters: Chapter[]; outroStart: number; total: number};
const PAUSE = 1.15;
// scenes were timed against a slightly faster read; the narration at the usual 0.9 speed runs ~5.5% longer
const K = 1.055;
const FADE = 0.28;

type Shot = {key: string; v: string; from: number; to: number; lines: Line[]; card?: Chapter};

const shots: Shot[] = (() => {
	const out: Shot[] = [];
	tl.chapters.forEach((c) => {
		if (c.label) out.push({key: `${c.id}-card`, v: 'card', from: c.start, to: 0, lines: [], card: c});
		c.lines.forEach((l, i) => {
			const last = out[out.length - 1];
			if (last && last.v === l.v && !last.card) last.lines.push(l);
			else out.push({key: `${c.id}-${i}`, v: l.v, from: out.length === 0 ? 0 : l.start - 0.15, to: 0, lines: [l]});
		});
	});
	out.forEach((s, i) => (s.to = i < out.length - 1 ? out[i + 1].from : tl.total));
	return out;
})();

const Paper: React.FC = () => (
	<AbsoluteFill style={{background: PAPER}}>
		<AbsoluteFill style={{backgroundImage: `url(${staticFile('paper.png')})`, backgroundSize: '1920px 1080px', opacity: 1}} />
	</AbsoluteFill>
);

const Card: React.FC<{c: Chapter; t: number}> = ({c, t}) => {
	const [part, title] = c.label!.split('|');
	const len = c.cardEnd - c.start;
	return (
		<AbsoluteFill>
			<Paper />
			<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
				<g transform={`translate(960 470) rotate(${-2 + ramp(t, 0, len, 0, 1)}) scale(${0.92 + pop(t, 0.05, 0.5) * 0.08 + t * 0.01})`}>
					<RPath path="M-150,-170 L150,-176 L156,-60 L-146,-54 Z" f={YEL} fs="solid" c={INK} w={3} id="cardnote" d={ramp(t, 0, 0.35)} />
					<text x={0} y={-112} fontFamily={HAND} fontWeight={700} fontSize={84} fill={INK} textAnchor="middle" dominantBaseline="middle" opacity={ramp(t, 0.2, 0.45)}>
						{part}
					</text>
					<text x={0} y={60} fontFamily={HAND} fontWeight={700} fontSize={title.length > 26 ? 96 : 112} fill={INK} textAnchor="middle" dominantBaseline="middle" opacity={ramp(t, 0.45, 0.8)}>
						{title}
					</text>
					<RPath path="M-560,140 C-300,128 200,150 560,132" c={RED} w={7} r={1.4} id="cardline" d={ramp(t, 0.8, 1.5)} />
				</g>
			</svg>
		</AbsoluteFill>
	);
};

const Caption: React.FC<{l: Line; s: number}> = ({l, s}) => {
	const o = win(s, l.start - 0.05, l.start + l.dur + 0.3, 0.15);
	if (o <= 0) return null;
	return (
		<div
			style={{
				position: 'absolute',
				left: 0,
				right: 0,
				bottom: 34,
				display: 'flex',
				justifyContent: 'center',
				opacity: o,
			}}
		>
			<div
				style={{
					fontFamily: CAPTION,
					fontSize: 44,
					lineHeight: 1.18,
					color: INK,
					background: 'rgba(255,253,247,0.88)',
					border: `3px solid ${INK}`,
					borderRadius: '18px 14px 20px 12px',
					padding: '8px 26px 6px',
					maxWidth: 1480,
					textAlign: 'center',
					boxShadow: '4px 5px 0 rgba(34,32,28,0.85)',
				}}
			>
				{l.t.replace(/\.\.\./g, '…')}
			</div>
		</div>
	);
};

const Big: React.FC<{l: Line; s: number}> = ({l, s}) => {
	const end = l.start + l.dur + l.pause * PAUSE - 0.1;
	const o = win(s, l.start - 0.1, end, 0.25);
	const words = l.big!.split(' ');
	return (
		<AbsoluteFill style={{opacity: o}}>
			<AbsoluteFill style={{background: 'rgba(247,242,231,0.86)'}} />
			<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
				<RPath path="M300,600 C700,585 1200,612 1620,592" c={YEL} w={60} r={1.5} id="bighl" d={ramp(s, l.start + 0.1, l.start + 0.6)} o={0.85} />
			</svg>
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 60}}>
				<div style={{fontFamily: HAND, fontWeight: 700, fontSize: words.length > 4 ? 104 : 128, color: INK, textAlign: 'center', maxWidth: 1600, lineHeight: 1.1}}>
					{words.map((w, i) => {
						const at = l.start + (i / words.length) * l.dur * 0.55;
						const p = pop(s, at, 0.35);
						return (
							<span key={i} style={{display: 'inline-block', marginRight: '0.25em', transform: `scale(${p}) rotate(${(i % 2 ? 2 : -2) * (1 - p)}deg)`, opacity: Math.min(1, p * 2)}}>
								{w}
							</span>
						);
					})}
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

const Outro: React.FC<{t: number}> = ({t}) => (
	<AbsoluteFill>
		<Paper />
		<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
			<text x={960} y={430} fontFamily={HAND} fontWeight={700} fontSize={120} fill={INK} textAnchor="middle" opacity={ramp(t, 0.2, 0.8)}>
				Why You Can&apos;t Stop Scrolling
			</text>
			<RPath path="M500,470 C800,458 1150,478 1420,462" c={RED} w={7} id="outl" d={ramp(t, 0.6, 1.4)} />
			<text x={960} y={600} fontFamily={HAND} fontWeight={400} fontSize={56} fill={INK} textAnchor="middle" opacity={ramp(t, 1.4, 2.2)}>
				Now go do something real.
			</text>
			<RCircle cx={960} cy={760} dia={70} c={INK} w={4} d={ramp(t, 2.2, 2.8)} id="outc" />
			<RLine x1={945} y1={760} x2={975} y2={760} w={4} d={ramp(t, 2.6, 3)} id="outl2" />
		</svg>
	</AbsoluteFill>
);

export const Main: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const s = frame / fps;
	const lines = tl.chapters.flatMap((c) => c.lines);
	return (
		<AbsoluteFill style={{background: PAPER}}>
			{shots.map((sh, i) => {
				const to = Math.min(sh.to + FADE, tl.outroStart + FADE);
				if (sh.from >= tl.outroStart) return null;
				const Scene = sh.card ? null : SCENES[sh.v];
				return (
					<Sequence key={sh.key} from={Math.round(sh.from * fps)} durationInFrames={Math.max(1, Math.round((to - sh.from) * fps))} layout="none">
						<AbsoluteFill style={{opacity: i === 0 ? ramp(s, 0, 0.5) : ramp(s, sh.from, sh.from + FADE)}}>
							{sh.card ? (
								<Card c={sh.card} t={s - sh.from} />
							) : (
								<>
									<Paper />
									{Scene ? (
										<Scene t={(s - sh.from) / K} len={(sh.to - sh.from) / K} L={sh.lines.map((l) => ({s: (l.start - sh.from) / K, d: l.dur / K, e: (l.start - sh.from + l.dur) / K}))} />
									) : (
										<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontSize: 80, fontFamily: HAND}}>{sh.v}</AbsoluteFill>
									)}
								</>
							)}
						</AbsoluteFill>
					</Sequence>
				);
			})}
			{s >= tl.outroStart ? (
				<AbsoluteFill style={{opacity: ramp(s, tl.outroStart, tl.outroStart + 0.4) * ramp(s, tl.total - 1, tl.total - 0.1, 1, 0)}}>
					<Outro t={s - tl.outroStart} />
				</AbsoluteFill>
			) : null}
			{lines.map((l, i) => (l.big && s > l.start - 0.2 && s < l.start + l.dur + l.pause * PAUSE ? <Big key={`b${i}`} l={l} s={s} /> : null))}
			{lines.map((l, i) => (!l.big && s > l.start - 0.1 && s < l.start + l.dur + 0.4 ? <Caption key={`c${i}`} l={l} s={s} /> : null))}
			<Audio src={staticFile('music.wav')} volume={0.2} />
			<Audio src={staticFile('sfx.wav')} volume={0.55} />
			{lines.map((l, i) => (
				<Sequence key={`a${i}`} from={Math.round(l.start * fps)} durationInFrames={Math.ceil((l.dur + 0.3) * fps)} layout="none">
					<Audio src={staticFile(l.file)} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};

export const SHOTS = shots;
