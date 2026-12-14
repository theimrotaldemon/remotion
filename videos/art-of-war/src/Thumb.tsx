import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import './fonts';
import {PAPER, INK, ACCENT, GREY, TITLE, R, Mark} from './draw';
import {Stick, P, HERO} from './stick';
import {Banner, Seal, SUNTZU} from './props2';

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
			<Stick x={1330} y={930} s={1.7} pose={P.present} look={SUNTZU} face="calm" seed={41} blink={false} at={-30} />
			<Banner x={1010} y={930} at={-40} s={1.4} />
			<Stick x={1720} y={930} s={1.3} pose={P.think} look={HERO} face="calm" dir={-1} seed={5} blink={false} at={-30} />
			<Seal x={1730} y={200} at={-20} text="7" size={170} />
		</svg></AbsoluteFill>
	</AbsoluteFill>
);
