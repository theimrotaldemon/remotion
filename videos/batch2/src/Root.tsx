import {Composition, Still} from 'remotion';
import {Main} from './Main';
import {Thumb} from './Thumb';
import VIDEOS from './videos';

export const FPS = 30;

export const RemotionRoot: React.FC = () => (
	<>
		{VIDEOS.map((tl) => (
			<Composition key={tl.slug} id={tl.slug} component={Main} defaultProps={{tl}} durationInFrames={Math.ceil(tl.total * FPS)} fps={FPS} width={1920} height={1080} />
		))}
		{VIDEOS.map((tl) => (
			<Still key={'t' + tl.slug} id={'thumb-' + tl.slug} component={Thumb} defaultProps={{th: tl.thumb}} width={1920} height={1080} />
		))}
	</>
);
