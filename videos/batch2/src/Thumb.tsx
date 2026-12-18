import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import './fonts';
import {PAPER, INK, ACCENT, GREY, TITLE, R, Mark} from './draw';
import {Stick, P, HERO, Face} from './stick';
import {Seal} from './props2';
import {LOOKS, REG} from './beats';

// YouTube thumbnail, same layout as the channel's earlier ones: grey kicker, two big lines, a two-line promise, the cast on the right
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const Thumb: React.FC<{th: any}> = ({th}) => (
	<AbsoluteFill style={{backgroundColor: PAPER}}>
		<Img src={staticFile('paper.png')} style={{width: '100%', height: '100%', mixBlendMode: 'overlay', opacity: 0.45}} />
		<AbsoluteFill><svg viewBox="0 0 1920 1080" width={1920} height={1080}>
			<text x={80} y={190} fontFamily={TITLE} fontWeight={700} fontSize={th.topSize ?? 100} fill={GREY}>{th.top}</text>
			<text x={70} y={420} fontFamily={TITLE} fontWeight={700} fontSize={th.s1 ?? 220} fill={INK}>{th.l1}</text>
			<text x={70} y={640} fontFamily={TITLE} fontWeight={700} fontSize={th.s2 ?? 200} fill={ACCENT}>{th.l2}</text>
			<Mark type="underline" x={80} y={650} w={th.ul ?? 820} h={0} at={0} dur={0} color={ACCENT} sw={10} />
			<text x={90} y={850} fontFamily={TITLE} fontWeight={700} fontSize={th.bs ?? 96} fill={INK}>{th.b1}</text>
			<text x={90} y={960} fontFamily={TITLE} fontWeight={700} fontSize={th.bs ?? 96} fill={INK}>{th.b2}</text>
			<R s={{t: 'line', a: [1080, 900, 1880, 902]}} o={{sw: 6}} at={0} dur={0} seed={2} boil={false} />
			{(th.props ?? []).map((p: any, k: number) => {
				const C = REG[p.n];
				const {n, ...rest} = p;
				return C ? <C key={k} {...rest} at={-40} seed={300 + k * 11} /> : null;
			})}
			{(th.figs ?? []).map((g: any, k: number) => (
				<Stick key={k} x={g.x} y={g.y ?? 900} s={g.s ?? 1.6} pose={P[g.pose ?? 'stand'] ?? P.stand} look={LOOKS[g.look ?? 'HERO'] ?? HERO} face={(g.face ?? 'calm') as Face} dir={g.dir ?? 1} seed={5 + k * 7} blink={false} at={-30} />
			))}
			{(th.paths ?? []).map((d: string, k: number) => <path key={k} d={d} stroke={ACCENT} strokeWidth={7} fill="none" strokeLinecap="round" />)}
			{(th.texts ?? []).map((t: any, k: number) => <text key={'x' + k} x={t.x} y={t.y} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={t.size ?? 48} fill={t.color ?? INK}>{t.t}</text>)}
			{th.seal && <Seal x={1760} y={190} at={-20} text={th.seal} size={170} />}
		</svg></AbsoluteFill>
	</AbsoluteFill>
);
