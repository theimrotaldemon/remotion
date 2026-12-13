import {Composition} from 'remotion';
import {Main} from './Main';
import tl from './timeline.json';

export const FPS = 30;

export const RemotionRoot: React.FC = () => (
	<Composition
		id="Main"
		component={Main}
		durationInFrames={Math.ceil(tl.total * FPS)}
		fps={FPS}
		width={1920}
		height={1080}
	/>
);
