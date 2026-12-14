import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import './fonts';
import {PAPER, INK, ACCENT, GREY, TITLE, R, Mark} from './draw';
import {Stick, P, HERO, handPos} from './stick';
import {Banner, Seal, WARRIOR} from './props2';

const SWORD = {lean: -2, head: -4, a1: [128, -40] as [number, number], a2: [-30, 60] as [number, number], l1: [16, 0] as [number, number], l2: [-14, 0] as [number, number], drop: 4};

export const Thumb: React.FC = () => (
	<AbsoluteFill style={{backgroundColor: PAPER}}>
		<Img src={staticFile('paper.png')} style={{width: '100%', height: '100%', mixBlendMode: 'overlay', opacity: 0.45}} />
		<AbsoluteFill><svg viewBox="0 0 1920 1080" width={1920} height={1080}>
			<text x={90} y={230} fontFamily={TITLE} fontWeight={700} fontSize={130} fill={GREY}>Sun Tzu's</text>
			<text x={80} y={470} fontFamily={TITLE} fontWeight={700} fontSize={250} fill={INK}>The Art</text>
			<text x={80} y={710} fontFamily={TITLE} fontWeight={700} fontSize={250} fill={ACCENT}>of War</text>
			<Mark type="underline" x={90} y={720} w={640} h={0} at={0} dur={0} color={ACCENT} sw={10} />
			<text x={100} y={900} fontFamily={TITLE} fontWeight={700} fontSize={100} fill={INK}>7 lessons for real life</text>
			<R s={{t: 'line', a: [1060, 930, 1880, 932]}} o={{sw: 6}} at={0} dur={0} seed={2} boil={false} />
			<Stick x={1330} y={930} s={1.7} pose={SWORD} look={WARRIOR} face="angry" seed={41} blink={false} at={-30} />
			{(() => {
				const [hx, hy] = handPos(1330, 930, 1.7, SWORD);
				return (
					<g transform={`translate(${hx} ${hy}) rotate(28)`}>
						<path d="M-7 -20 L-7 -300 L0 -330 L7 -300 L7 -20 Z" fill="#dfe3e6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
						<line x1={0} y1={-40} x2={0} y2={-290} stroke="#a9b0b5" strokeWidth={2} />
						<rect x={-34} y={-24} width={68} height={14} rx={5} fill="#d4a531" stroke={INK} strokeWidth={3} />
						<rect x={-8} y={-10} width={16} height={46} rx={4} fill="#5b3a22" stroke={INK} strokeWidth={3} />
						<circle cx={0} cy={42} r={9} fill="#d4a531" stroke={INK} strokeWidth={3} />
					</g>
				);
			})()}
			<Banner x={1010} y={930} at={-40} s={1.4} />
			<Stick x={1720} y={930} s={1.3} pose={P.think} look={HERO} face="calm" dir={-1} seed={5} blink={false} at={-30} />
			<Seal x={1730} y={200} at={-20} text="7" size={170} />
		</svg></AbsoluteFill>
	</AbsoluteFill>
);
