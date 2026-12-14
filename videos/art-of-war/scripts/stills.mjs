// node scripts/stills.mjs Scene:sec Scene:sec ...  -> /tmp/stills/<Scene>_<sec>.png (preview frames)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs';
const tl = JSON.parse(fs.readFileSync('src/timeline.json'));
const starts = {};
for (const c of tl.chapters) { if (c.label) starts['card_' + c.id] = c.start; for (const s of c.scenes) starts[s.scene] = s.start; }
starts.outro = tl.outroStart;
const serveUrl = await bundle({entryPoint: 'src/index.ts', publicDir: 'public'});
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const composition = await selectComposition({serveUrl, id: 'Main', browserExecutable});
fs.mkdirSync('/tmp/stills', {recursive: true});
for (const arg of process.argv.slice(2)) {
  const [sc, sec] = arg.split(':');
  const frame = Math.round((starts[sc] + Number(sec)) * 30);
  await renderStill({serveUrl, composition, frame, output: `/tmp/stills/${sc}_${sec}.png`, scale: 0.5, browserExecutable});
  console.log('ok', arg);
}
