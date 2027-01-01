#!/usr/bin/env bash
set -euo pipefail
if [[ $# != 3 || ! -s "$3" ]]; then
  echo 'Expected family, table and nonempty approved nft -s list table snapshot' >&2
  exit 2
fi
nft -s list table "$1" "$2" | cmp -s "$3" -
echo 'Active table matches the approved snapshot'
