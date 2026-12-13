# Why You Can't Stop Scrolling

A ~5:45 hand-drawn stick-figure explainer made with Remotion. Every line, circle and fill is drawn with Rough.js
(built from the `theimrotaldemon/rough` fork and vendored in `src/vendor/rough`), redrawn with a new seed every
4 frames so the ink "boils" like hand-drawn animation. The main character, Pip, is an original stick figure
(round head, one curl of hair) with posable joints and a dozen facial expressions (`src/figure.tsx`).

## How it is made

1. `script.json` holds the narration in seven chapters. Each line names the scene (`v`) shown while it is spoken.
2. `scripts/voice.py` reads it with the free Kokoro voice (am_michael) into `public/voice/*.wav`.
3. `scripts/schedule.py` times every line and part card (`src/timeline.json`).
4. `scripts/music.py` composes an original lo-fi score that fits the timeline and ducks under the voice; `scripts/sfx.py` adds swishes and pops.
5. `src/scenes1-3.tsx` draw the 35 scenes; `src/Main.tsx` adds part cards, captions and big-text moments.

## Rebuild

```bash
pip install kokoro-onnx soundfile scipy numpy pillow
# kokoro-v1.0.onnx and voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx releases (model-files-v1.0), in /home/user/tts
python3 scripts/voice.py $PWD && python3 scripts/schedule.py $PWD
python3 scripts/music.py $PWD && python3 scripts/sfx.py $PWD
npm install
npx remotion render Main out/why-you-cant-stop-scrolling.mp4 --x264-preset=veryfast --crf=20
```
