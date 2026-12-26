#!/bin/bash
# usage: ./make.sh ep04   -> videos/ep04.mp4  (intermediates in out/)
set -e
cd "$(dirname "$0")"
EP=$1
[ -d node_modules/@fontsource ] || npm ci --silent
python3 render.py $EP
python3 audio.py out/$EP.json out/$EP.wav
if [[ $EP == lf* ]]; then
  # Landscape originals: deliver 1280x720. Media now goes into Zernio storage (RUNBOOK 7.3a), so the old 17 MB jsDelivr cap is gone;
  # aim at ~1.6 Mbit/s and keep the file under ~45 MB so git stays happy (GitHub warns at 50 MB).
  DUR=$(python3 -c "import json;print(json.load(open('out/$EP.json'))['duration'])")
  VK=$(python3 -c "print(max(500, min(1600, int(45*8192/$DUR) - 140)))")
  ffmpeg -y -loglevel error -i out/${EP}_video.mp4 -i out/$EP.wav -map 0:v -map 1:a -vf scale=1280:720 -c:v libx264 -preset slow \
    -b:v ${VK}k -maxrate $((VK*3/2))k -bufsize $((VK*2))k -pix_fmt yuv420p -c:a aac -b:a 128k \
    -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -shortest out/${EP}.tmp.mp4
else
ffmpeg -y -loglevel error -i out/${EP}_video.mp4 -i out/$EP.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k \
  -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -shortest out/${EP}.tmp.mp4
fi
mv out/${EP}.tmp.mp4 videos/${EP}.mp4
echo "done videos/${EP}.mp4"
