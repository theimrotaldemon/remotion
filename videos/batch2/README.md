# Batch 2: ten hand-drawn stick-figure videos

Ten 5 to 5:30 minute videos for the channel, on the same look and narrator (Kokoro `am_michael`, speed 0.9) as `videos/hitler-rise`
and `videos/art-of-war`, but on one shared, data-driven engine: every voice line carries a small "beat" spec
(`scripts/kit.py` helpers) that `src/beats.tsx` turns into a synced drawing (headline + figure, versus, checklist, big stat,
quote scroll, thought bubbles, staircase, road, crowd, growth chart, or a free composition).

| Composition | Video |
| --- | --- |
| discipline-beats-motivation | Why Discipline Beats Motivation |
| marcus-aurelius-7-stoic-lessons | 7 Stoic Lessons From Marcus Aurelius |
| the-1-percent-rule | The 1% Rule |
| how-to-stop-overthinking | How to Stop Overthinking |
| 7-lessons-from-napoleon | 7 Lessons From Napoleon's Rise and Fall |
| stop-comparing-your-life | Stop Comparing Your Life to Others |
| why-you-are-always-tired | Why You're Always Tired |
| 7-lessons-from-genghis-khan | 7 Lessons From Genghis Khan |
| nobody-is-thinking-about-you | Nobody Is Thinking About You |
| musashi-7-rules | Miyamoto Musashi: 7 Rules |

Scripts live in `scripts/v/vNN_*.py` (plus top-up lines in `scripts/v/extra.py`). Quotes from Marcus Aurelius are from the
George Long translation or marked "paraphrased"; Musashi's from The Book of Five Rings' nine principles and the Dokkodo.

## Rebuild

```bash
pip install kokoro-onnx soundfile scipy numpy pillow pocketsphinx
# kokoro-v1.0.onnx + voices-v1.0.bin (github.com/thewh1teagle/kokoro-onnx releases, model-files-v1.0) in /home/user/tts
python3 scripts/build.py v01_discipline v02_marcus ...      # voice, word timing (PocketSphinx), schedule -> src/videos/<slug>.json
for f in src/videos/*.json; do python3 scripts/music.py $f public/$(basename $f .json)/music.wav; done
npm install
scripts/render_all.sh                                       # render, loudness to -14 LUFS, 1280x720 thumbnails, previews
```
