#!/usr/bin/env bash
# scaffold-run.sh - create the run directory for a harden pipeline run.
# Usage: scripts/scaffold-run.sh <run-id>
set -euo pipefail

id="$1"
if [[ ! "$id" =~ ^[[:alnum:]][[:alnum:]_.-]*$ || "$id" == *. ]]; then
  echo 'Expected a single run name' >&2
  exit 2
fi
base="hardening/$id"
for item in hardening "$base" "$base/RUN.md" "$base/audit-report.md" "$base/fix-plan.md" "$base/test-log.md"; do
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
mkdir -p "$base"
for file in audit-report.md fix-plan.md test-log.md; do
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
- Status: stage 0 - setup

## Stage log

| Stage | Status | Notes |
|---|---|---|
| 1 audit | pending | |
| 2 fix | pending | |
| 3 test | pending | |
| 4 re-fix | pending | |
| 5 ship | pending | |
EOF
ln "$tmp" "$base/RUN.md"
echo "run directory ready: $base"
