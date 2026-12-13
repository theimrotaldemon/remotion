import React from 'react';
import type {SceneProps} from './Main';
import * as A from './scenes1';
import * as B from './scenes2';
import * as C from './scenes3';

export const SCENES: Record<string, React.FC<SceneProps>> = {
	bed: A.Bed,
	why: A.Why,
	title: A.Title,
	dopa: A.Dopa,
	cave: A.Cave,
	pocket: A.Pocket,
	pigeon: A.Pigeon1,
	pigeon2: A.Pigeon2,
	slot: A.SlotScene,
	thumb: A.Thumb,
	lever: A.Lever,
	endings: B.Endings,
	cues: B.Cues,
	infinite: B.Infinite,
	autoplay: B.Autoplay,
	treadmill: B.Treadmill,
	free: B.Free,
	product: B.Product,
	engineers: B.Engineers,
	fight: B.Fight,
	shrug: B.Shrug,
	bar: C.Bar,
	focus: C.Focus,
	compare: C.Compare,
	battery: C.Battery,
	lake: C.Lake,
	tip1: C.Tip1,
	tip2: C.Tip2,
	tip3: C.Tip3,
	tip4: C.Tip4,
	tip5: C.Tip5,
	tip6: C.Tip6,
	notice: C.Notice,
	walk: C.Walk,
	end: C.End,
};
