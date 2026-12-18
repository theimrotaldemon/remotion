#!/bin/sh
# Renders every video, normalises loudness to YouTube level, writes thumbnail (1280x720) + preview, copies to the project videos folder
set -e
OUT=/mnt/project-files/videos
mkdir -p out
for f in src/videos/*.json; do
  s=$(basename $f .json)
  [ -f "$OUT/$s.mp4" ] && continue
  npx remotion render $s out/$s-raw.mp4 --x264-preset=veryfast --log=error
  ffmpeg -loglevel error -y -i out/$s-raw.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k out/$s.mp4
  npx remotion still thumb-$s out/$s-thumb-full.png --log=error
  ffmpeg -loglevel error -y -i out/$s-thumb-full.png -vf scale=1280:720 out/$s-thumbnail.png
  ffmpeg -loglevel error -y -ss 60 -i out/$s.mp4 -frames:v 1 -vf scale=960:-1 -q:v 4 out/$s-preview.jpg
  cp out/$s-thumbnail.png out/$s-preview.jpg $OUT/ && cp out/$s.mp4 $OUT/
  rm -f out/$s-raw.mp4
  echo "done $s $(date +%T)"
done
