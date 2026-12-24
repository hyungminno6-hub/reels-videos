#!/bin/bash
# 사용법: bash drama/engine/setup.sh ep01 <작업 폴더>
set -e
E=$(cd "$(dirname "$0")" && pwd); mkdir -p "$2"; cp "$E"/{three.js,lib.js,characters.js,audio.py,page.html,render.js} "$E/../$1"/{story.json,drama.js} "$2"; cd "$2"
python3 -m venv v & npm pack pretendard@1.3.9 --silent >/dev/null & wait
v/bin/pip -q install edge-tts numpy
tar xzf pretendard-1.3.9.tgz
for w in Black Bold; do cp "$(find package -name Pretendard-$w.woff2 | head -1)" .; done
if [ -f /root/.ccr/ca-bundle.crt ]; then cp /root/.ccr/ca-bundle.crt "$(v/bin/python3 -c 'import certifi;print(certifi.where())')"; fi
