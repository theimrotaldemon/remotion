import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import './fonts';
import tl from './timeline.json';
import {SceneCtx, Cue} from './cues';
import {SCENES} from './scenes';
import {INK, PAPER, ACCENT, HAND, TITLE, R, Txt, Mark} from './draw';
import {Stick, HERO, walk, P} from './stick';
import {Seal} from './props2';

const FPS = 30;
const fr = (s: number) => Math.round(s * FPS);

export const Sfx: React.FC<{at: number; n: string; v?: number}> = ({at, n, v = 0.35}) => (
	<Sequence from={Math.max(0, Math.round(at))} durationInFrames={60} layout="none">
		<Audio src={staticFile(`sfx/${n}.wav`)} volume={v} />
	</Sequence>
);

const Paper: React.FC = () => (
	<AbsoluteFill style={{backgroundColor: PAPER}}>
		<Img src={staticFile('paper.png')} style={{width: '100%', height: '100%', mixBlendMode: 'overlay', opacity: 0.45}} />
	</AbsoluteFill>
);

// slow push-in so still moments keep breathing
const Cam: React.FC<{dur: number; children: React.ReactNode}> = ({dur, children}) => {
	const f = useCurrentFrame();
	const z = interpolate(f, [0, dur], [1, 1.035]);
	const op = interpolate(f, [dur - 14, dur - 2], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill style={{transform: `scale(${z})`, opacity: op}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>{children}</svg>
		</AbsoluteFill>
	);
};

const Card: React.FC<{label: [string, string]; dur: number}> = ({label, dur}) => {
	const f = useCurrentFrame();
	const op = interpolate(f, [dur - 10, dur], [1, 0], {extrapolateLeft: 'clamp'});
	const walkX = interpolate(f, [0, dur], [-120, 2040]);
	const tw = Math.min(1700, label[1].length * 46);
	const size = label[1].length > 30 ? 84 : 104;
	return (
		<AbsoluteFill style={{opacity: op}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				<Txt x={960} y={420} at={4} size={84} color={ACCENT} font={TITLE} weight={700}>{label[0]}</Txt>
				<Seal x={960 + label[0].length * 24 + 70} y={395} at={14} text={label[0].replace(/\D/g, '')} size={96} />
				<Txt x={960} y={590} at={16} size={size} dur={30} w={tw}>{label[1]}</Txt>
				<Mark type="underline" x={960 - tw / 2} y={600} w={tw} h={10} at={44} color={INK} dur={16} sw={4} />
				<R s={{t: 'line', a: [0, 900, 1920, 902]}} o={{sw: 3, rough: 0.8}} at={0} dur={20} seed={77} />
				<Stick x={walkX} y={900} s={0.6} pose={walk(f, 1.2)} look={HERO} face="calm" />
			</svg>
			<Sfx at={4} n="pencil" v={0.25} />
			<Sfx at={14} n="thud" v={0.35} />
			<Sfx at={44} n="tick" v={0.3} />
		</AbsoluteFill>
	);
};

// captions: short phrases, current word highlighted
type W = {w: string; s: number; e: number};
const phrases = (words: W[]) => {
	const out: W[][] = [];
	let cur: W[] = [];
	for (const w of words) {
		cur.push(w);
		const len = cur.map((x) => x.w).join(' ').length;
		if ((/[.,?!]$/.test(w.w) && len > 14) || len > 38) {
			out.push(cur);
			cur = [];
		}
	}
	if (cur.length) out.push(cur);
	return out;
};

const Caption: React.FC<{words: W[]; end: number}> = ({words, end}) => {
	const f = useCurrentFrame();
	const t = f / FPS;
	const ps = phrases(words);
	const idx = ps.findIndex((p, i) => t < (ps[i + 1] ? ps[i + 1][0].s : end));
	if (idx < 0) return null;
	const p = ps[idx];
	const k = interpolate(t - p[0].s, [0, 0.12], [0.6, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 46}}>
			<div style={{fontFamily: HAND, fontSize: 54, color: INK, opacity: k, background: 'rgba(244,239,228,0.86)', padding: '4px 26px', borderRadius: 14, maxWidth: 1500, textAlign: 'center'}}>
				{p.map((w, i) => (
					<span key={i} style={{color: t >= w.s - 0.05 && t < w.e + 0.1 ? ACCENT : INK}}>{w.w.replace(/,$/, '')}{i < p.length - 1 ? ' ' : ''}</span>
				))}
			</div>
		</AbsoluteFill>
	);
};

const Outro: React.FC<{dur: number}> = ({dur}) => {
	const f = useCurrentFrame();
	const x = interpolate(f, [0, dur], [700, 1500]);
	return (
		<AbsoluteFill style={{opacity: interpolate(f, [dur - 25, dur - 2], [1, 0], {extrapolateLeft: 'clamp'})}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				<R s={{t: 'curve', pts: [[100, 900], [500, 840], [900, 880], [1300, 800], [1900, 760]]}} o={{sw: 4}} at={0} dur={40} seed={3} />
				<R s={{t: 'circle', a: [1700, 180, 150]}} o={{stroke: '#e9a23b', sw: 4, fill: '#f6d68a', fillStyle: 'hachure', gap: 8}} at={10} dur={24} seed={9} />
				<Stick x={x} y={870 - (x - 700) * 0.09} s={0.75} pose={walk(f)} look={HERO} face="smile" />
				<Txt x={960} y={300} at={20} size={70} font={TITLE} weight={700} color={ACCENT}>If this made you think,</Txt>
				<Txt x={960} y={400} at={40} size={60} w={1180}>share it. History only helps if we remember it.</Txt>
				<Txt x={960} y={560} at={90} size={50} color={INK}>Subscribe for more lessons like this.</Txt>
				<Stick x={x - 160} y={870 - (x - 700) * 0.09} s={0.72} pose={walk(f + 9)} look={{hair: 'bun'}} face="smile" seed={43} />
			</svg>
			<Sfx at={20} n="pencil" v={0.2} />
		</AbsoluteFill>
	);
};

export const Main: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: PAPER}}>
			<Paper />
			<Audio src={staticFile('music.wav')} volume={0.085} />
			{tl.chapters.map((c) => (
				<React.Fragment key={c.id}>
					{c.label && (
						<Sequence from={fr(c.start)} durationInFrames={fr((c as {cardEnd: number}).cardEnd - c.start)} name={`card ${c.id}`}>
							<Card label={c.label as [string, string]} dur={fr((c as {cardEnd: number}).cardEnd - c.start)} />
						</Sequence>
					)}
					{c.scenes.map((s) => {
						const S = SCENES[s.scene];
						const dur = fr(s.end - s.start);
						const cues: Cue[] = s.lines.map((l) => ({
							s: fr(l.start - s.start), e: fr(l.start - s.start + l.dur),
							words: l.words.map((w) => ({w: w.w, s: fr(l.start - s.start + w.s), e: fr(l.start - s.start + w.e)})),
						}));
						return (
							<Sequence key={s.scene} from={fr(s.start)} durationInFrames={dur} name={s.scene}>
								<SceneCtx.Provider value={{cues, dur}}>
									<Cam dur={dur}>{S ? <S /> : <Txt x={960} y={540}>{s.scene}</Txt>}</Cam>
								</SceneCtx.Provider>
								<Sfx at={3} n="pencil" v={0.18} />
							</Sequence>
						);
					})}
					{c.scenes.flatMap((s) => s.lines).map((l) => (
						<Sequence key={l.file} from={fr(l.start)} durationInFrames={fr(l.dur + l.pause) + 1} name={l.t.slice(0, 30)}>
							<Audio src={staticFile(l.file)} />
							<Caption words={l.words} end={l.dur + l.pause * 0.5} />
						</Sequence>
					))}
				</React.Fragment>
			))}
			<Sequence from={fr(tl.outroStart)} durationInFrames={fr(tl.total - tl.outroStart)}>
				<Outro dur={fr(tl.total - tl.outroStart)} />
			</Sequence>
		</AbsoluteFill>
	);
};

export {Easing};
