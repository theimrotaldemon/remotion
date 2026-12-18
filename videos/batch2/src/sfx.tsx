import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';

export const Sfx: React.FC<{at: number; n: string; v?: number}> = ({at, n, v = 0.35}) => (
	<Sequence from={Math.max(0, Math.round(at))} durationInFrames={60} layout="none">
		<Audio src={staticFile(`sfx/${n}.wav`)} volume={v} />
	</Sequence>
);
