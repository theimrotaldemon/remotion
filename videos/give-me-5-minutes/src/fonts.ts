import {continueRender, delayRender, staticFile} from 'remotion';

const faces = [
	new FontFace('Serif5', `url(${staticFile('fonts/cormorant.woff2')}) format('woff2')`, {weight: '300 700', style: 'normal'}),
	new FontFace('SerifItalic5', `url(${staticFile('fonts/cormorant-italic.woff2')}) format('woff2')`, {weight: '300 700', style: 'italic'}),
	new FontFace('Sans5', `url(${staticFile('fonts/inter.woff2')}) format('woff2')`, {weight: '100 900', style: 'normal'}),
];
const handle = delayRender('Loading fonts');
Promise.all(faces.map((f) => f.load().then(() => document.fonts.add(f)))).then(() => continueRender(handle));

export const serif = 'Serif5';
export const serifItalic = 'SerifItalic5';
export const sans = 'Sans5';
