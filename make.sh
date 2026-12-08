#!/bin/bash
# usage: ./make.sh ep04   -> videos/ep04.mp4  (intermediates in out/)
set -e
cd "$(dirname "$0")"
EP=$1
[ -d node_modules/@fontsource ] || npm ci --silent
python3 render.py $EP
python3 audio.py out/$EP.json out/$EP.wav
ffmpeg -y -loglevel error -i out/${EP}_video.mp4 -i out/$EP.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k \
  -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -shortest out/${EP}.tmp.mp4
mv out/${EP}.tmp.mp4 videos/${EP}.mp4
echo "done videos/${EP}.mp4"
