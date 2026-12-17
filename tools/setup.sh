#!/usr/bin/env bash
# Idempotent setup for a fresh machine/session. Run from the project root:  bash tools/setup.sh
# Flags: --no-whisper (skip whisper.cpp build + model)
set -euo pipefail
cd "$(dirname "$0")/.."
echo "== node packages"; npm ci --no-fund --no-audit
echo "== python venv"; [ -d .venv ] || python3 -m venv .venv
.venv/bin/pip install -q -r requirements.txt
echo "== ffmpeg"; command -v ffmpeg >/dev/null || { sudo apt-get update && sudo apt-get install -y ffmpeg; }
echo "== browser"; [ -e /opt/pw-browsers/chromium_headless_shell ] && echo "using /opt/pw-browsers (remotion.config.ts)" || npx remotion browser ensure
if [[ " $* " != *" --no-whisper "* ]]; then
  echo "== whisper.cpp"
  [ -d tools/whisper/src ] || git clone --depth 1 https://github.com/ggml-org/whisper.cpp tools/whisper/src
  [ -x tools/whisper/src/build/bin/whisper-cli ] || { cmake -S tools/whisper/src -B tools/whisper/src/build -DCMAKE_BUILD_TYPE=Release -DWHISPER_BUILD_TESTS=OFF -DBUILD_SHARED_LIBS=OFF >/dev/null && cmake --build tools/whisper/src/build -j"$(nproc)" --config Release --target whisper-cli >/dev/null; }
  M=$(.venv/bin/python -c "import json;print(json.load(open('config/production.json'))['whisper']['model'])")
  mkdir -p tools/whisper/models
  [ -s "tools/whisper/models/$M" ] || curl -fL --retry 3 -o "tools/whisper/models/$M" "https://huggingface.co/ggerganov/whisper.cpp/resolve/main/$M" \
    || { rm -f "tools/whisper/models/$M"; echo "!! whisper model download failed (is huggingface.co allowed?) — transcripts/voice checks will be skipped"; }
fi
echo "== cartoon-3d-short reference frames (third-party, study only, not in this repo)"
F=.claude/skills/cartoon-3d-short/references
if [ ! -d "$F/frames" ]; then
  T=$(mktemp -d) && git clone -q --depth 1 https://github.com/mromidev/claude-animated-shorts "$T/cas" \
    && cp -r "$T/cas/references/frames" "$T/cas/references/sheets" "$F/" || echo "!! could not fetch reference frames (optional)"
  rm -rf "$T"
fi
echo "== sfx library"; [ -f public/sfx/whoosh.wav ] || .venv/bin/python tools/audio/sfx.py synth
echo "== typecheck"; npx tsc --noEmit && echo "setup OK"
