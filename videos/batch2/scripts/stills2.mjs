// node scripts/stills2.mjs slug:sec slug:sec slug:thumb ... -> /tmp/stills/<slug>_<sec>.jpg
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs';
const serveUrl = await bundle({entryPoint: 'src/index.ts', publicDir: 'public'});
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
fs.mkdirSync('/tmp/stills', {recursive: true});
const comps = {};
for (const a of process.argv.slice(2)) {
  const [slug, sec] = a.split(':');
  const id = sec === 'thumb' ? 'thumb-' + slug : slug;
  comps[id] ??= await selectComposition({serveUrl, id, browserExecutable});
  if (sec === 'thumb') await renderStill({serveUrl, composition: comps[id], output: `/tmp/stills/${slug}_thumb.png`, browserExecutable});
  else await renderStill({serveUrl, composition: comps[id], frame: Math.round(Number(sec) * 30), output: `/tmp/stills/${slug}_${sec}.jpg`, imageFormat: 'jpeg', scale: 0.4, browserExecutable});
}
console.log('ok');
