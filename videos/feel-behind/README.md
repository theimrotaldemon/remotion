# Why You Feel Behind in Life (And Why You're Not)

A ~9:42 hand-drawn stick-figure explainer in seven parts, made with Remotion. Everything is drawn in code with Rough.js, and every shape draws itself on stroke by stroke (the same idea rough-notation uses for its circles and underlines, but driven by the video frame so it renders exactly).

## Cast and look

- The hero: a stick figure with a tuft of hair and an orange scarf. Everyone else is plain ink.
- Warm paper background, pencil "boil" (lines wobble a little every few frames like a hand-drawn animation), handwritten captions with the spoken word highlighted.

## How it is made

1. `scripts/make_script.py` writes `script.json`: chapters, scenes and narration lines.
2. `scripts/voice.py` reads it aloud with Kokoro (`am_michael`, speed 0.9, the same narrator as the other videos) into `public/voice/`.
3. `scripts/align.py` gets word-level timing for every line. WhisperX needs model downloads from huggingface.co, which this build environment can't reach, so it does forced alignment with PocketSphinx against the known script instead.
4. `scripts/schedule.py` lays out scenes, lines and part cards into `src/timeline.json`.
5. `scripts/music.py` composes the background score to fit the timeline; `scripts/sfx.py` makes the pencil, pop and whoosh sounds. (AudioCraft's MusicGen also needs huggingface.co.)
6. `src/draw.tsx` is the draw-on engine (Rough.js), `src/stick.tsx` the stick figures (poses, walk/run cycles, faces), `src/props.tsx` the props, and `src/scenes/*` the 20 scenes. Animations are keyed to the words in the narration (`W(line, 'word')`).

## Rebuild

```bash
pip install kokoro-onnx soundfile scipy numpy pillow pocketsphinx
# Kokoro model files kokoro-v1.0.onnx and voices-v1.0.bin (github.com/thewh1teagle/kokoro-onnx releases, model-files-v1.0) in /home/user/tts
python3 scripts/make_script.py
python3 scripts/voice.py $PWD && python3 scripts/align.py $PWD && python3 scripts/schedule.py $PWD
python3 scripts/music.py $PWD && python3 scripts/sfx.py $PWD
npm install
npx remotion render Main out/feel-behind.mp4 --x264-preset=veryfast
node scripts/stills.mjs Lanes:12 Seed:20   # preview frames into /tmp/stills
```
