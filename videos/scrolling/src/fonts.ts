import {continueRender, delayRender, staticFile} from 'remotion';

const faces = [
	new FontFace('Kalam', `url(${staticFile('fonts/kalam.woff2')}) format('woff2')`, {weight: '400'}),
	new FontFace('Kalam', `url(${staticFile('fonts/kalam-bold.woff2')}) format('woff2')`, {weight: '700'}),
	new FontFace('Patrick', `url(${staticFile('fonts/patrick.woff2')}) format('woff2')`, {weight: '400'}),
];
const handle = delayRender('Loading fonts');
Promise.all(faces.map((f) => f.load().then(() => document.fonts.add(f)))).then(() => continueRender(handle));
