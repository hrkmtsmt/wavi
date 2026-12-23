#!/usr/bin/env bash
# Puts Wavi.app into a disk image whose window asks to drag it to Applications: make-dmg.sh path/to/Wavi.app Wavi.dmg
# Needs uv (brew install uv). dmgbuild writes the window's layout itself, without Finder, so this also works in CI. Its version and hashes are pinned because it runs next to the signing certificate.
set -euo pipefail

if [[ $# -ne 2 ]]; then
  echo "usage: $0 path/to/Wavi.app Wavi.dmg" >&2
  exit 64
fi

here="$(cd "$(dirname "$0")" && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

uv venv --quiet --python ">=3.11" "$work/venv"
VIRTUAL_ENV="$work/venv" uv pip install --quiet --require-hashes -r "$here/requirements.txt"

swift "$here/background.swift" "$work/background.tiff"
"$work/venv/bin/dmgbuild" -s "$here/settings.py" -D app="${1%/}" -D background="$work/background.tiff" Wavi "$2"
