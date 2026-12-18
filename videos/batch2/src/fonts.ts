import {continueRender, delayRender, staticFile} from 'remotion';

const faces = [
	new FontFace('Hand6', `url(${staticFile('fonts/patrick.woff2')}) format('woff2')`),
	new FontFace('Title6', `url(${staticFile('fonts/caveat.woff2')}) format('woff2')`, {weight: '400 700'}),
];
const handle = delayRender('Loading fonts');
Promise.all(faces.map((f) => f.load().then(() => document.fonts.add(f)))).then(() => continueRender(handle));
