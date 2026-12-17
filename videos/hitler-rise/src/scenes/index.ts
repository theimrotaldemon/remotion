import {Vienna, Why, Trenches, Inflation, Votes} from './a';
import {Staircase, Radio_, Dominoes} from './b';
import {Bystanders, WhiteRose, War, Bunker, Signs, Ending} from './c';

export const SCENES: Record<string, React.FC> = {
	Vienna, Why, Trenches, Inflation, Votes,
	Staircase, Radio: Radio_, Dominoes,
	Bystanders, WhiteRose, War, Bunker, Signs, Ending,
};
