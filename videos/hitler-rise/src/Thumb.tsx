import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import './fonts';
import {PAPER, INK, ACCENT, GREY, TITLE, R, Mark} from './draw';
import {Stick, P, HERO} from './stick';
import {Seal} from './props2';
import {DICTATOR, Mic, Field} from './props3';

// YouTube thumbnail: the dictator shouting into a microphone, a silent crowd, and the hero turning to face us. No political symbols.
const SHOUT = {lean: -4, head: -10, a1: [120, -20] as [number, number], a2: [30, 60] as [number, number], l1: [8, 0] as [number, number], l2: [-8, 0] as [number, number], drop: 0};

export const Thumb: React.FC = () => (
	<AbsoluteFill style={{backgroundColor: PAPER}}>
		<Img src={staticFile('paper.png')} style={{width: '100%', height: '100%', mixBlendMode: 'overlay', opacity: 0.45}} />
		<AbsoluteFill><svg viewBox="0 0 1920 1080" width={1920} height={1080}>
			<text x={80} y={190} fontFamily={TITLE} fontWeight={700} fontSize={110} fill={GREY}>History's darkest warning</text>
			<text x={70} y={420} fontFamily={TITLE} fontWeight={700} fontSize={230} fill={INK}>7 Lessons</text>
			<text x={70} y={640} fontFamily={TITLE} fontWeight={700} fontSize={200} fill={ACCENT}>from Hitler</text>
			<Mark type="underline" x={80} y={650} w={820} h={0} at={0} dur={0} color={ACCENT} sw={10} />
			<text x={90} y={850} fontFamily={TITLE} fontWeight={700} fontSize={96} fill={INK}>how it happened, and how</text>
			<text x={90} y={960} fontFamily={TITLE} fontWeight={700} fontSize={96} fill={INK}>to stop it happening again</text>
			<R s={{t: 'line', a: [1080, 900, 1880, 902]}} o={{sw: 6}} at={0} dur={0} seed={2} boil={false} />
			<Stick x={1420} y={900} s={1.75} pose={SHOUT} look={DICTATOR} face="open" seed={41} blink={false} at={-30} />
			<Mic x={1640} y={900} at={-30} s={1.4} />
			{[0, 1, 2, 3].map((i) => <path key={i} d={`M${1700 + i * 34} ${470 - i * 16} q${26} ${50} 0 ${110 + i * 30}`} stroke={ACCENT} strokeWidth={7} fill="none" strokeLinecap="round" />)}
			<Stick x={1180} y={900} s={1.1} pose={P.sad} look={HERO} face="worry" dir={-1} seed={5} blink={false} at={-30} />
			<Seal x={1760} y={190} at={-20} text="7" size={170} />
		</svg></AbsoluteFill>
	</AbsoluteFill>
);
