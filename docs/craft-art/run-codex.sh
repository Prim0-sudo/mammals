#!/bin/bash
# Runs the six craft batches one at a time.
cd "$(dirname "$0")/2026-11-30-crafts"
CODEX=/c/Users/Administrator/AppData/Local/OpenAI/Codex/bin/05cc0fd428644ef6/codex.exe
for n in ${@:-1 2 3 4 5 6}; do
  echo "batch $n start $(date +%H:%M)"
  "$CODEX" exec --skip-git-repo-check --sandbox workspace-write "Read BRIEF-batch-$n.md in this folder and do exactly what it says." < /dev/null > codex-log-batch-$n.txt 2>&1
  echo "batch $n done $(date +%H:%M): $(ls batch-$n/*-v1.png 2>/dev/null | wc -l) pictures"
done
