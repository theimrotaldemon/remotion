// node scripts/stills.mjs <slug> sec sec ... -> /tmp/stills/<slug>_<sec>.jpg ; "thumb" renders the thumbnail
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs';
const [slug, ...secs] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: 'src/index.ts', publicDir: 'public'});
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
fs.mkdirSync('/tmp/stills', {recursive: true});
for (const sec of secs) {
  if (sec === 'thumb') {
    const c = await selectComposition({serveUrl, id: 'thumb-' + slug, browserExecutable});
    await renderStill({serveUrl, composition: c, output: `/tmp/stills/${slug}_thumb.png`, browserExecutable});
    continue;
  }
  const composition = await selectComposition({serveUrl, id: slug, browserExecutable});
  await renderStill({serveUrl, composition, frame: Math.round(Number(sec) * 30), output: `/tmp/stills/${slug}_${sec}.jpg`, imageFormat: 'jpeg', scale: 0.5, browserExecutable});
}
console.log('ok');
