import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import './fonts';
import {SceneCtx, Cue} from './cues';
import {AutoScene, Beat} from './beats';
import {Sfx} from './sfx';
import {INK, PAPER, ACCENT, HAND, TITLE, R, Txt, Mark, GREY} from './draw';
import {Stick, HERO, walk, P} from './stick';
import {LOOKS} from './beats';
import {Seal} from './props2';
export {Sfx};

const FPS = 30;
const fr = (s: number) => Math.round(s * FPS);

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

const Card: React.FC<{label: [string, string]; dur: number; lk: string}> = ({label, dur, lk}) => {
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
				<Stick x={walkX} y={900} s={0.6} pose={walk(f, 1.2)} look={LOOKS[lk] ?? HERO} face="calm" />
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

const Outro: React.FC<{dur: number; o: [string, string, string]; lk: string}> = ({dur, o, lk}) => {
	const f = useCurrentFrame();
	const x = interpolate(f, [0, dur], [700, 1500]);
	return (
		<AbsoluteFill style={{opacity: interpolate(f, [dur - 25, dur - 2], [1, 0], {extrapolateLeft: 'clamp'})}}>
			<svg viewBox="0 0 1920 1080" width={1920} height={1080}>
				<R s={{t: 'curve', pts: [[100, 900], [500, 840], [900, 880], [1300, 800], [1900, 760]]}} o={{sw: 4}} at={0} dur={40} seed={3} />
				<R s={{t: 'circle', a: [1700, 180, 150]}} o={{stroke: '#e9a23b', sw: 4, fill: '#f6d68a', fillStyle: 'hachure', gap: 8}} at={10} dur={24} seed={9} />
				<Stick x={x} y={870 - (x - 700) * 0.09} s={0.75} pose={walk(f)} look={HERO} face="smile" />
				<Txt x={960} y={300} at={20} size={70} font={TITLE} weight={700} color={ACCENT}>{o[0]}</Txt>
				<Txt x={960} y={400} at={40} size={58} w={Math.min(1500, o[1].length * 29)}>{o[1]}</Txt>
				<Txt x={960} y={560} at={90} size={50} color={INK}>{o[2]}</Txt>
				<Stick x={x - 160} y={870 - (x - 700) * 0.09} s={0.72} pose={walk(f + 9)} look={LOOKS[lk] ?? {hair: 'bun'}} face="smile" seed={43} />
			</svg>
			<Sfx at={20} n="pencil" v={0.2} />
		</AbsoluteFill>
	);
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const Main: React.FC<{tl: any}> = ({tl}) => {
	return (
		<AbsoluteFill style={{backgroundColor: PAPER}}>
			<Paper />
			<Audio src={staticFile(`${tl.slug}/music.wav`)} volume={0.085} />
			{tl.chapters.map((c: any) => (
				<React.Fragment key={c.id}>
					{c.label && (
						<Sequence from={fr(c.start)} durationInFrames={fr(c.cardEnd - c.start)} name={`card ${c.id}`}>
							<Card label={c.label as [string, string]} dur={fr(c.cardEnd - c.start)} lk={tl.cardLook ?? 'HERO'} />
						</Sequence>
					)}
					{c.scenes.map((s: any, si: number) => {
						const dur = fr(s.end - s.start);
						const cues: Cue[] = s.lines.map((l: any) => ({
							s: fr(l.start - s.start), e: fr(l.start - s.start + l.dur),
							words: l.words.map((w: any) => ({w: w.w, s: fr(l.start - s.start + w.s), e: fr(l.start - s.start + w.e)})),
						}));
						return (
							<Sequence key={c.id + si} from={fr(s.start)} durationInFrames={dur} name={s.scene}>
								<SceneCtx.Provider value={{cues, dur}}>
									<Cam dur={dur}><AutoScene beats={s.lines.map((l: any) => l.v as Beat | null)} seed={(c.id.length * 97 + si * 53) % 1000} /></Cam>
								</SceneCtx.Provider>
								<Sfx at={3} n="pencil" v={0.18} />
							</Sequence>
						);
					})}
					{c.scenes.flatMap((s: any) => s.lines).map((l: any) => (
						<Sequence key={l.file} from={fr(l.start)} durationInFrames={fr(l.dur + l.pause) + 1} name={l.t.slice(0, 30)}>
							<Audio src={staticFile(`${tl.slug}/${l.file}`)} />
							<Caption words={l.words} end={l.dur + l.pause * 0.5} />
						</Sequence>
					))}
				</React.Fragment>
			))}
			<Sequence from={fr(tl.outroStart)} durationInFrames={fr(tl.total - tl.outroStart)}>
				<Outro dur={fr(tl.total - tl.outroStart)} o={tl.outro} lk={tl.cardLook ?? 'FRIEND'} />
			</Sequence>
		</AbsoluteFill>
	);
};

export {Easing};
