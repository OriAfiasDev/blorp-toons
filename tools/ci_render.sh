#!/bin/bash
# Renders every episodes/epNN.js that has no videos/epNN.mp4 yet, plus QA sheets and a thumbnail.
# Runs on GitHub Actions (see .github/workflows/render.yml). Usage: tools/ci_render.sh [epNN ...]
set -e
cd "$(dirname "$0")/.."
mkdir -p out qa thumbs
eps="$*"
# epNN = Shorts; lfNN = original 16:9 long-form episodes; hbNN = host bumpers (Pip intros/outros for the long-form show, see tools/compile.py)
if [ -z "$eps" ]; then for f in episodes/ep[0-9]*.js episodes/hb[0-9]*.js episodes/lf[0-9]*.js; do [ -f "$f" ] || continue; e=$(basename "$f" .js); [ -f "videos/$e.mp4" ] || eps="$eps $e"; done; fi
for ep in $eps; do
  echo "== $ep"
  python3 render.py "$ep" --stills 0
  rm -f out/${ep}_still_*.png
  dur=$(python3 -c "import json;print(json.load(open('out/$ep.json'))['duration'])")
  n=8; [[ $ep == lf* ]] && n=24   # long originals get a 24-frame sheet
  times=$(python3 -c "d=$dur;n=$n;print(','.join(str(round(d*(i+.5)/n,2)) for i in range(n)))")
  thumb=$(grep -oP 'thumbT:\s*\K[0-9.]+' "episodes/$ep.js" || python3 -c "print(round($dur*0.6,2))")
  python3 render.py "$ep" --stills "$times"
  python3 tools/sheet.py stills "$ep"
  ./make.sh "$ep"
  python3 tools/sheet.py video "$ep" "$times"
  python3 tools/audiocheck.py "$ep" > "qa/${ep}_audio.txt" 2>&1 || echo "audiocheck failed" >> "qa/${ep}_audio.txt"
  # Designed thumbnail (EPISODE.thumb) when the episode has one, else the frame at thumbT.
  if grep -q "thumb:\s*{" "episodes/$ep.js" && python3 render.py "$ep" --thumb; then
    ffmpeg -y -loglevel error -i "out/${ep}_thumb.png" -vf scale=1280:720 -q:v 2 "thumbs/$ep.jpg"
  else
    python3 render.py "$ep" --stills "$thumb"
    ffmpeg -y -loglevel error -i "out/${ep}_still_${thumb}.png" -q:v 3 "thumbs/$ep.jpg"
  fi
  cp "out/${ep}_sheet.png" "qa/${ep}_sheet.png"; cp "out/${ep}_vsheet.png" "qa/${ep}_vsheet.png"
  for p in out/${ep}_audio*.png out/${ep}_wave*.png; do if [ -f "$p" ]; then cp "$p" qa/; fi; done
done
