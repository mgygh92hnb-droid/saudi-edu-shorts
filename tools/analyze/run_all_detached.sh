#!/usr/bin/env bash
# Long batch (hours): representative set first, wait for any running yt-dlp download, then everything.
# Detached + logged so it outlives a tool timeout: tail -f references/analysis/_batch.log
cd "$(dirname "$0")/../.."
LOG=references/analysis/_batch.log
{
  echo "== start $(date +%T)"
  R=$(mktemp -d); while read -r id; do [ -f "references/videos/$id.mp4" ] && ln -s "$PWD/references/videos/$id.mp4" "$R/"; done < references/selection/visual_pass.txt
  echo "== reps available now: $(ls "$R" | wc -l)"
  .venv/bin/python -u -I tools/analyze/analyze_refs.py "$R" references/analysis 2>&1 | grep --line-buffered -E "^== |Traceback|Error|Killed"
  rm -rf "$R"; echo "== reps (early) done $(date +%T)"
  while pgrep -f "yt-dlp.*bniha" >/dev/null; do sleep 30; done
  echo "== download finished $(date +%T)"
  bash tools/analyze/run_batch.sh 2>&1
  echo "== ALL DONE $(date +%T)"
} >> "$LOG" 2>&1
