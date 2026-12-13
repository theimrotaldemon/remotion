import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {sans, serif, serifItalic} from './fonts';
import {SCENES} from './scenes';
import tlJson from './timeline.json';
import {Chapter, clamp, fadeWindow, Line, ramp} from './util';

const tl = tlJson as unknown as {title: string; chapters: Chapter[]; outroStart: number; total: number};
const PAUSE = 1.4;
const XFADE = 1.6;
const BAR = 138; // 2.39:1 letterbox

const lineEnd = (l: Line) => l.start + l.dur + l.pause * PAUSE;

const BigText: React.FC<{line: Line; s: number}> = ({line, s}) => {
	const words = line.big!.split(' ');
	const end = lineEnd(line) - 0.2;
	const out = ramp(s, end - 0.7, end, 1, 0);
	return (
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', padding: '0 220px'}}>
			<div
				style={{
					fontFamily: serif,
					fontWeight: 400,
					fontSize: words.length <= 2 ? 150 : 96,
					lineHeight: 1.12,
					color: '#f3ece0',
					textAlign: 'center',
					letterSpacing: words.length <= 2 ? 2 : 0.5,
					textShadow: '0 4px 40px rgba(0,0,0,0.85)',
					opacity: out,
				}}
			>
				{words.map((w, i) => {
					const at = line.start + (i / words.length) * line.dur * 0.85;
					const p = ramp(s, at - 0.05, at + 0.55);
					return (
						<span key={i} style={{display: 'inline-block', marginRight: '0.26em', opacity: p, filter: `blur(${(1 - p) * 10}px)`, transform: `translateY(${(1 - p) * 14}px)`}}>
							{w}
						</span>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

const Subtitle: React.FC<{line: Line; s: number}> = ({line, s}) => {
	const o = fadeWindow(s, line.start - 0.1, line.start + line.dur + 0.35, 0.3);
	if (o <= 0) return null;
	return (
		<AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: BAR + 46}}>
			<div
				style={{
					fontFamily: sans,
					fontWeight: 300,
					fontSize: 36,
					lineHeight: 1.4,
					color: 'rgba(245,240,230,0.92)',
					maxWidth: 1350,
					textAlign: 'center',
					letterSpacing: 0.4,
					textShadow: '0 2px 18px rgba(0,0,0,0.9)',
					opacity: o,
				}}
			>
				{line.t.replace(/\.\.\./g, '…')}
			</div>
		</AbsoluteFill>
	);
};

const ChapterCard: React.FC<{c: Chapter; s: number}> = ({c, s}) => {
	const [num, title] = c.label!.split('. ');
	const o = fadeWindow(s, c.start + 0.15, c.cardEnd + 0.4, 0.6);
	const lineW = ramp(s, c.start + 0.2, c.start + 1.4, 0, 220);
	const spacing = interpolate(s, [c.start, c.cardEnd], [6, 10], clamp);
	const numP = ramp(s, c.start + 0.1, c.start + 1.0);
	const titleP = ramp(s, c.start + 0.5, c.start + 1.5);
	return (
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: o, background: `rgba(0,0,0,${0.5 * o})`}}>
			<div style={{fontFamily: sans, fontSize: 20, color: 'rgba(201,164,106,0.8)', letterSpacing: 12, paddingLeft: 12, marginBottom: 6, opacity: numP}}>LESSON</div>
			<div
				style={{
					fontFamily: serif,
					fontWeight: 300,
					fontSize: 150,
					lineHeight: 1,
					color: '#c9a46a',
					opacity: numP,
					filter: `blur(${(1 - numP) * 8}px)`,
					transform: `scale(${1.08 - numP * 0.08})`,
				}}
			>
				{num}
			</div>
			<div style={{width: lineW, height: 1, background: 'rgba(201,164,106,0.7)', margin: '26px 0 30px'}} />
			<div
				style={{
					fontFamily: serif,
					fontWeight: 400,
					fontSize: 66,
					maxWidth: 1500,
					textAlign: 'center',
					color: '#f3ece0',
					letterSpacing: spacing,
					textTransform: 'uppercase',
					paddingLeft: spacing,
					opacity: titleP,
					transform: `translateY(${(1 - titleP) * 16}px)`,
					textShadow: '0 4px 30px rgba(0,0,0,0.8)',
				}}
			>
				{title}
			</div>
		</AbsoluteFill>
	);
};

export const Main: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const s = frame / fps;
	const chapters = tl.chapters;

	return (
		<AbsoluteFill style={{background: '#000'}}>
			{/* picture */}
			{chapters.map((c, i) => {
				const from = i === 0 ? 0 : c.start;
				const to = i === chapters.length - 1 ? tl.total : chapters[i + 1].start + XFADE;
				const Scene = SCENES[c.scene];
				const local = s - from;
				const opacity = Math.min(ramp(s, from, from + (i === 0 ? 3 : XFADE)), i === chapters.length - 1 ? 1 : ramp(s, to - XFADE, to, 1, 0));
				return (
					<Sequence key={c.id} from={Math.round(from * fps)} durationInFrames={Math.round((to - from) * fps)} layout="none">
						<AbsoluteFill style={{opacity}}>
							<Scene t={local} len={to - from} chapter={c} lineAt={(li) => c.lines[li].start - from} />
						</AbsoluteFill>
					</Sequence>
				);
			})}

			{/* outro darkening */}
			<AbsoluteFill style={{background: '#000', opacity: ramp(s, tl.outroStart - 1, tl.outroStart + 2, 0, 0.6) + ramp(s, tl.total - 2, tl.total - 0.3, 0, 0.4)}} />

			{/* grade, vignette, grain */}
			<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,30,45,0.18), rgba(60,35,10,0.12))', mixBlendMode: 'soft-light'}} />
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.78) 100%)'}} />
			<AbsoluteFill
				style={{
					backgroundImage: `url(${staticFile('grain.png')})`,
					backgroundSize: '512px 512px',
					backgroundPosition: `${Math.floor(random(`gx${frame}`) * 512)}px ${Math.floor(random(`gy${frame}`) * 512)}px`,
					mixBlendMode: 'overlay',
					opacity: 0.22,
				}}
			/>

			{/* words */}
			<AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 62%, rgba(0,0,0,0.55) 88%)'}} />
			{chapters.map((c) => (c.label && s >= c.start && s <= c.cardEnd + 0.5 ? <ChapterCard key={c.id} c={c} s={s} /> : null))}
			{chapters.flatMap((c) =>
				c.lines.map((l, i) => {
					if (s < l.start - 0.2 || s > lineEnd(l) + 0.1) return null;
					return l.big ? <BigText key={`${c.id}${i}`} line={l} s={s} /> : <Subtitle key={`${c.id}${i}`} line={l} s={s} />;
				}),
			)}

			{/* outro */}
			{s > tl.outroStart ? (
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: ramp(s, tl.total - 1.5, tl.total - 0.2, 1, 0)}}>
					<div style={{fontFamily: serifItalic, fontWeight: 300, fontSize: 72, color: '#f3ece0', opacity: ramp(s, tl.outroStart + 0.4, tl.outroStart + 2.2)}}>
						Your twenties are just the beginning.
					</div>
					<div
						style={{
							fontFamily: sans,
							fontWeight: 400,
							fontSize: 22,
							letterSpacing: 9,
							color: '#c9a46a',
							marginTop: 40,
							opacity: ramp(s, tl.outroStart + 3.2, tl.outroStart + 4.6),
						}}
					>
						20 THINGS I WISH I KNEW IN MY 20S
					</div>
				</AbsoluteFill>
			) : null}

			{/* letterbox */}
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: BAR, background: '#000'}} />
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: BAR, background: '#000'}} />

			{(() => {
				const cur = chapters.filter((c) => c.label && s >= c.start).pop();
				const closeAt = chapters[chapters.length - 1].start;
				if (!cur || s > closeAt + 1) return null;
				const n = cur.label!.split('.')[0];
				return (
					<div
						style={{
							position: 'absolute',
							right: 90,
							bottom: BAR / 2 - 14,
							fontFamily: sans,
							fontSize: 20,
							letterSpacing: 6,
							color: 'rgba(201,164,106,0.75)',
							opacity: Math.min(ramp(s, chapters.find((c) => c.label)!.cardEnd, chapters.find((c) => c.label)!.cardEnd + 1.5), ramp(s, closeAt, closeAt + 1, 1, 0)),
						}}
					>
						{n} <span style={{color: 'rgba(255,255,255,0.3)'}}>/ 20</span>
					</div>
				);
			})()}

			{/* sound */}
			<Audio src={staticFile('music.wav')} volume={0.32} />
			{chapters.flatMap((c, ci) =>
				c.lines.map((l, li) => (
					<Sequence key={`a${ci}-${li}`} from={Math.round(l.start * fps)} durationInFrames={Math.ceil((l.dur + 0.3) * fps)} layout="none">
						<Audio src={staticFile(l.file)} volume={1} />
					</Sequence>
				)),
			)}
		</AbsoluteFill>
	);
};
