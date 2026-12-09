#!/bin/bash
# usage: bash docs/design/round7/rounds/d41/dry.sh <checkout> <outdir> <topic,topic,...>
# The offline walk (no model, no database) of the given topics by the four rule-based children, staged scripts included,
# then the gate's checks. <outdir>/status ends "check done"; both rc lines must be 0.
W=$1; OUT=$2; TOPICS=$3; mkdir -p "$OUT"
cd "$W" || exit 2
DATABASE_URL= DATABASE_URL_DIRECT= TAXILA_DB= TAXILA_R7_SCRIPT=on node evals/hybrid-side-by-side.mjs --matrix --director-only --reactive --topics "$TOPICS" --dry --staged --out "$OUT/m" > "$OUT/m.log" 2>&1
echo "matrix rc=$?" > "$OUT/status"
node evals/hybrid-side-by-side/check-run.mjs "$OUT/m" > "$OUT/check.txt" 2>&1
echo "check rc=$?" >> "$OUT/status"
git checkout -- server/safety/known-words.js docs/design/round7/brain/COMPILE-HOLES.md 2>/dev/null
echo "check done" >> "$OUT/status"
