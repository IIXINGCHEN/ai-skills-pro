#!/usr/bin/env bash
# scaffold-run.sh - create the run directory for a ship pipeline run.
# Usage: scripts/scaffold-run.sh <feature-slug>
set -euo pipefail

id="$1"
if [[ ! "$id" =~ ^[[:alnum:]][[:alnum:]_.-]*$ || "$id" == *. ]]; then
  echo 'Expected a single run name' >&2
  exit 2
fi
base="specs/$id"
for item in specs "$base" "$base/RUN.md" "$base/tickets" "$base/reports" "$base/releases" "$base/spec.md"; do
  if [[ -L "$item" ]]; then
    echo "Refusing linked run path: $item" >&2
    exit 1
  fi
done
if [[ -e "$base/RUN.md" ]]; then
  [[ -f "$base/RUN.md" && -s "$base/RUN.md" ]] || { echo 'Invalid existing run log' >&2; exit 1; }
  echo "resume: $base/RUN.md"
  exit 0
fi
mkdir -p "$base" "$base/tickets" "$base/reports" "$base/releases"
for file in spec.md; do
  if [[ ! -e "$base/$file" ]]; then
    (set -C; : > "$base/$file")
  fi
done
# Publish only the complete log. Concurrent initializers cannot replace it.
tmp=$(mktemp "$base/.run.XXXXXXXX")
trap 'rm -f "$tmp"' EXIT
cat > "$tmp" <<EOF
# Run: $id

- Started: $(date -u +%Y-%m-%dT%H:%M:%SZ)
- Tracker: (fill in stage 0)
- Status: stage 0 - setup

## Stage log

| Stage | Status | Notes |
|---|---|---|
| 1 grill | pending | |
| 2 spec | pending | |
| 3 tickets | pending | |
| 4 implement | pending | |
| 5 review | pending | |
| 6 deepen | pending | |
| 7 deliver | pending | |
| 8 deploy | pending | |
EOF
ln "$tmp" "$base/RUN.md"
echo "run directory ready: $base"
