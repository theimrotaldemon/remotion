import {BedScroll, ImBehind, Timeline, WhoWrote} from './a';
import {PhoneScene, Stage, Frankenstein, FinishLine, TreadmillScene} from './b';
import {Lanes, LateBloomers, Seed, Roots} from './c';
import {Question, PastSelf, StepOne, StepTwo, StepThree, Paths, Ending} from './d';

export const SCENES: Record<string, React.FC> = {
	BedScroll, ImBehind, Timeline, WhoWrote,
	Phone: PhoneScene, Stage, Frankenstein, FinishLine, Treadmill: TreadmillScene,
	Lanes, LateBloomers, Seed, Roots,
	Question, PastSelf, StepOne, StepTwo, StepThree, Paths, Ending,
};
