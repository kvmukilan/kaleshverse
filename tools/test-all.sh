#!/bin/sh
# Runs the matching test on every topic at once. Usage: sh tools/test-all.sh [topic ...]; full output lands in the folder named by OUT.
cd "$(dirname "$0")/.." || exit 1
OUT=${OUT:-$(mktemp -d)}; [ $# -gt 0 ] || set -- $(ls data/trivia/gujarat data/trivia/bengaluru | sed -n 's/\.json$//p' | sort -u)
printf '%s\n' "$@" | xargs -P "$(nproc)" -I{} sh -c "node tools/test-match.js -v {} > $OUT/{}.txt 2>&1"
for t in "$@"; do echo "== $t"; sed -n 4,8p "$OUT/$t.txt"; grep 'other topics' "$OUT/$t.txt"; done
