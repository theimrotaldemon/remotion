import {Morning, BookScene, TempleScene, NightBefore} from './a';
import {KnowQuote, MirrorScene, Battles, LongWar} from './b';
import {Fortress, Foundations, Water, Adapt} from './c';
import {NoFight, Environment, Thunder, Quiet, General, Ending} from './d';

export const SCENES: Record<string, React.FC> = {
	Morning, Book: BookScene, Temple: TempleScene, NightBefore,
	KnowQuote, Mirror: MirrorScene, Battles, LongWar,
	Fortress, Foundations, Water, Adapt,
	NoFight, Environment, Thunder, Quiet, General, Ending,
};
