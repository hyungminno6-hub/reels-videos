#!/bin/bash
# 사용법: bash news/engine/setup.sh <작업 폴더>
set -e
E=$(cd "$(dirname "$0")" && pwd); mkdir -p "$1"; cp "$E"/{engine.js,audio.py,page.html,render.js} "$E/../../drama/engine/three.js" "$E/../example"/{story.json,scenes.js} "$1"; cd "$1"
python3 -m venv v & npm pack pretendard@1.3.9 --silent >/dev/null & wait
v/bin/pip -q install edge-tts numpy
tar xzf pretendard-1.3.9.tgz
for w in Black Bold; do cp "$(find package -name Pretendard-$w.woff2 | head -1)" .; done
if [ -f /root/.ccr/ca-bundle.crt ]; then cp /root/.ccr/ca-bundle.crt "$(v/bin/python3 -c 'import certifi;print(certifi.where())')"; fi
