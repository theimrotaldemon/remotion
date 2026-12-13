# Give Me 5 Minutes, and I'll Change Your Life

A ~5 minute cinematic motivational video made with Remotion.

## How it is made

1. `script.json` holds the narration, split into chapters. Each chapter picks a background scene.
2. `scripts/voice.py` reads the script aloud with the free Kokoro voice model and writes `public/voice/*.wav`.
3. `scripts/schedule.py` works out when every line starts (`src/timeline.json`).
4. `scripts/music.py` composes the background score to fit the timeline (`public/music.wav`).
5. `src/` draws the scenes, captions, chapter cards, letterbox, grain and grade.

## Rebuild

```bash
pip install kokoro-onnx soundfile scipy numpy pillow
# model files: kokoro-v1.0.onnx and voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx releases (model-files-v1.0), in /home/user/tts
python3 scripts/voice.py $PWD && python3 scripts/schedule.py $PWD && python3 scripts/music.py $PWD
npm install
npx remotion studio            # preview
npx remotion render Main out/give-me-5-minutes.mp4
```

To change the words, edit `script.json` and run the three Python steps again.
