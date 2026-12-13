import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import './fonts';
import {PAPER, INK, ACCENT, RED, TITLE, R, Mark} from './draw';
import {Stick, P, HERO, run} from './stick';
import {Flag} from './props';

export const Thumb: React.FC = () => (
	<AbsoluteFill style={{backgroundColor: PAPER}}>
		<Img src={staticFile('paper.png')} style={{width: '100%', height: '100%', mixBlendMode: 'overlay', opacity: 0.45}} />
		<AbsoluteFill><svg viewBox="0 0 1920 1080" width={1920} height={1080}>
			<text x={90} y={250} fontFamily={TITLE} fontWeight={700} fontSize={190} fill={INK}>Why you feel</text>
			<text x={90} y={490} fontFamily={TITLE} fontWeight={700} fontSize={240} fill={RED}>BEHIND</text>
			<Mark type="underline" x={100} y={500} w={760} h={0} at={0} dur={0} color={RED} sw={9} />
			<text x={110} y={650} fontFamily={TITLE} fontWeight={700} fontSize={110} fill={ACCENT}>(and why you're not)</text>
			<R s={{t: 'line', a: [1200, 930, 1880, 932]}} o={{sw: 6}} at={0} dur={0} seed={2} boil={false} />
			<Stick x={1390} y={930} s={1.25} pose={P.cheer} look={{hair: 'spiky', tie: true}} face="big" seed={3} blink={false} at={-30} />
			<Stick x={1620} y={930} s={1.25} pose={P.wave} look={{hair: 'long', dress: true}} face="smile" dir={-1} seed={4} blink={false} at={-30} />
			<Flag x={1800} y={930} at={-40} s={1.2} />
			<Stick x={1000} y={930} s={1.1} pose={{...P.sad, lean: 14}} look={HERO} face="worry" seed={5} blink={false} at={-30} />
			<R s={{t: 'line', a: [80, 930, 1150, 932]}} o={{sw: 6}} at={0} dur={0} seed={6} boil={false} />
			<text x={1080} y={560} fontFamily={TITLE} fontWeight={700} fontSize={90} fill={INK}>?</text>
		</svg></AbsoluteFill>
	</AbsoluteFill>
);

export {run};
