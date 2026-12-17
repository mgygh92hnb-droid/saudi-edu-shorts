#!/usr/bin/env bash
# Batch reference analysis: representative set first (results early), then everything.
# Promo/ad videos listed in references/selection/excluded_promos.txt are moved to references/videos/_excluded/.
set -uo pipefail
cd "$(dirname "$0")/../.."
V=references/videos
mkdir -p "$V/_excluded"
[ -f references/selection/excluded_promos.txt ] && while read -r id; do [ -f "$V/$id.mp4" ] && mv "$V/$id.mp4" "$V/_excluded/"; done < references/selection/excluded_promos.txt
if [ -f references/selection/visual_pass.txt ]; then
  R=$(mktemp -d); while read -r id; do [ -f "$V/$id.mp4" ] && ln -s "$PWD/$V/$id.mp4" "$R/"; done < references/selection/visual_pass.txt
  echo "== representative set: $(ls "$R" | wc -l) videos"; .venv/bin/python -u -I tools/analyze/analyze_refs.py "$R" references/analysis 2>&1 | grep --line-buffered -E "^== |Traceback|Error|Killed"; rm -rf "$R"
fi
echo "== all videos: $(ls "$V"/*.mp4 | wc -l)"; .venv/bin/python -u -I tools/analyze/analyze_refs.py "$V" references/analysis 2>&1 | grep --line-buffered -E "^== |Traceback|Error|Killed"
echo "== done"
