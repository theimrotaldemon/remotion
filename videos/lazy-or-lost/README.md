# You Are Not Lazy, You Are Lost

A ~5:20 cinematic video in seven parts, made with Remotion, with three visuals drawn in Manim. Same dark documentary look as the other videos in `videos/`, with new scenes and a new score.

## How it is made

1. `script.json` holds the narration, split into chapters. Each chapter picks a background scene. A line can set its own `speed` for slower, weightier delivery.
2. `scripts/voice.py` reads the script aloud with the free Kokoro voice model and writes `public/voice/*.wav`.
3. `scripts/schedule.py` works out when every line starts (`src/timeline.json`).
4. `manim/scenes.py` draws the maze (part II), the compass (part VII) and the constellation (close) with Manim, timed from `src/timeline.json`.
5. `scripts/music.py` composes the background score to fit the timeline (`public/music.wav`).
6. `src/` draws the scenes, captions, part cards, letterbox, grain and grade, and lays the Manim clips over them.

## Rebuild

```bash
pip install kokoro-onnx soundfile scipy numpy pillow
# model files: kokoro-v1.0.onnx and voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx releases (model-files-v1.0), in /home/user/tts
python3 scripts/voice.py $PWD && python3 scripts/schedule.py $PWD
pip install -e ../../../manim   # needs libcairo2-dev and libpango1.0-dev
for S in Maze Compass Constellation; do manim -qh --fps 30 -o $S.mp4 --media_dir /tmp/manim manim/scenes.py $S; done
cp /tmp/manim/videos/scenes/1080p30/*.mp4 public/manim/
python3 scripts/music.py $PWD
npm install
npx remotion render Main out/lazy-or-lost.mp4 --x264-preset=veryfast
```

## About the voice

Coqui TTS (theimrotaldemon/coqui-ai-tts) was tried. Its most expressive model, XTTS v2, downloads from huggingface.co, which this build environment can't reach. The Coqui voices that do download (VCTK and Jenny VITS) are less natural than Kokoro, so Kokoro stays as the narrator.
