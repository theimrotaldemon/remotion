import {createContext, useContext} from 'react';

export type Word = {w: string; s: number; e: number};
export type Cue = {s: number; e: number; words: Word[]};
export const SceneCtx = createContext<{cues: Cue[]; dur: number}>({cues: [], dur: 0});

const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, '');

// L(i): frame line i starts, E(i): frame it ends, W(i, 'word', n): frame the n-th match of a word starts in line i
export const useCues = () => {
	const {cues, dur} = useContext(SceneCtx);
	const L = (i: number) => cues[i].s;
	const E = (i: number) => cues[i].e;
	const W = (i: number, word: string, n = 0) => {
		const hits = cues[i].words.filter((w) => norm(w.w).startsWith(norm(word)));
		if (!hits.length) throw new Error(`word "${word}" not in line ${i}: ${cues[i].words.map((w) => w.w).join(' ')}`);
		return hits[Math.min(n, hits.length - 1)].s;
	};
	return {L, E, W, dur, out: dur - 14};
};
