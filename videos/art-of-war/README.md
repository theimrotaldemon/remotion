# The Art of War: 7 Lessons for the Battles You Actually Fight

A ~9:16 hand-drawn stick-figure video in seven lessons, made with Remotion, built on the same engine as `videos/feel-behind`.
Quotes from The Art of War follow Lionel Giles' 1910 English translation (public domain).

## Cast and look

- The hero: the stick figure with a tuft of hair and a red scarf. Sun Tzu: topknot, long white beard, tan robe. Soldiers wear helmets.
- Vermilion accent and seal stamps for each lesson, unrolling scrolls for quotes, war banners, pencil "boil", handwritten captions with the spoken word highlighted.

## How it is made

1. `scripts/make_script.py` writes `script.json`.
2. `scripts/voice.py` reads it with Kokoro (`am_michael`, speed 0.9, the channel's narrator) into `public/voice/`.
3. `scripts/align.py` gets word timing with PocketSphinx forced alignment (WhisperX needs huggingface.co, unreachable here). "Tzu" is aligned as "zoo".
4. `scripts/schedule.py` lays out the timeline; `scripts/music.py` writes the score (felt piano, pentatonic melody, soft low drums on each lesson card); `scripts/sfx.py` the sound effects.
5. `src/props2.tsx` has this video's props (Scroll, Bamboo, Banner, Temple, Wall, Seal, Alarm, Battery...), `src/scenes/*` the 18 scenes.

## Rebuild

```bash
pip install kokoro-onnx soundfile scipy numpy pillow pocketsphinx
# Kokoro model files kokoro-v1.0.onnx and voices-v1.0.bin (github.com/thewh1teagle/kokoro-onnx releases, model-files-v1.0) in /home/user/tts
python3 scripts/make_script.py
python3 scripts/voice.py $PWD && python3 scripts/align.py $PWD && python3 scripts/schedule.py $PWD
python3 scripts/music.py $PWD && python3 scripts/sfx.py $PWD
npm install
npx remotion render Main out/art-of-war.mp4 --x264-preset=veryfast
ffmpeg -i out/art-of-war.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k out/final.mp4
npx remotion still Thumb out/thumb.png   # 1920x1080 thumbnail (resized to 1280x720 for YouTube)
```
