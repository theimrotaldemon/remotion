# 7 Lessons From Hitler's Life and War (History's Darkest Warning)

A ~5:56 hand-drawn stick-figure history video in seven lessons, made with Remotion on the same engine as `videos/art-of-war`.
It is a cautionary video: how grievance, economic fear, scapegoating, propaganda, the legal dismantling of democracy, public silence
and unchecked power let the Nazi dictatorship happen, and how to recognize and resist the same signs today. It never admires him,
and no Nazi symbols are drawn anywhere (plain grey coats, no flags or armbands).

## Facts used

- Rejected by the Vienna Academy of Fine Arts in 1907 and 1908; sold small paintings in Vienna afterwards.
- WWI veteran; the "stab in the back" myth after the 1918 defeat.
- 1923 hyperinflation (a loaf of bread cost around 200 billion marks by November 1923); about 6 million unemployed in 1932.
- Nazi vote share: 2.6% (1928) to 37.3% (July 1932), the largest party in the Reichstag.
- Jews were under 1% of Germany's population; the 1933 boycott, the 1935 Nuremberg Laws, Kristallnacht in November 1938, the Holocaust (6 million Jews murdered, plus millions of others).
- Goebbels' Ministry of Public Enlightenment and Propaganda (1933); press and radio brought under Nazi control; the cheap "people's receiver" radio.
- Appointed Chancellor 30 January 1933; Reichstag fire decree (February 1933); Enabling Act (March 1933); other parties banned by July 1933; sole power after Hindenburg's death in August 1934.
- Martin Niemöller's "First they came..." ; the White Rose, Sophie Scholl executed in February 1943 aged 21.
- Invasion of Poland (1 September 1939), the Soviet Union (June 1941), Stalingrad (1942 to 1943, no retreat ordered); suicide in the Berlin bunker on 30 April 1945; WWII deaths estimated at 70 to 85 million.

## How it is made

1. `scripts/make_script.py` writes `script.json`.
2. `scripts/voice.py` reads it with Kokoro (`am_michael`, speed 0.9, the channel's narrator) into `public/voice/`.
3. `scripts/align.py` gets word timing with PocketSphinx forced alignment (WhisperX needs huggingface.co, unreachable here). Years are expanded to spoken words for alignment.
4. `scripts/schedule.py` lays out the timeline; `scripts/music.py` writes the sombre D minor piano score; `scripts/sfx.py` the sound effects.
5. `src/props3.tsx` has this video's props and cast, `src/scenes/*` the 14 scenes.

## Rebuild

```bash
pip install kokoro-onnx soundfile scipy numpy pillow pocketsphinx
# Kokoro model files kokoro-v1.0.onnx and voices-v1.0.bin (github.com/thewh1teagle/kokoro-onnx releases, model-files-v1.0) in /home/user/tts
python3 scripts/make_script.py
python3 scripts/voice.py $PWD && python3 scripts/align.py $PWD && python3 scripts/schedule.py $PWD
python3 scripts/music.py $PWD
npm install
npx remotion render Main out/hitler-rise.mp4 --x264-preset=veryfast
ffmpeg -i out/hitler-rise.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k out/final.mp4
npx remotion still Thumb out/thumb.png   # 1920x1080 thumbnail (resized to 1280x720 for YouTube)
```
