#!/usr/bin/env bash
# Has Apple notarize a zip or disk image, and fails unless it is accepted: notarize.sh Wavi.dmg
# Needs API_KEY_P8, API_KEY_ID and API_ISSUER_ID, an App Store Connect API key. Stapling the ticket is up to the caller.
set -euo pipefail

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
printf '%s\n' "$API_KEY_P8" > "$work/api-key.p8"
credentials=(--key "$work/api-key.p8" --key-id "$API_KEY_ID" --issuer "$API_ISSUER_ID")

# Judge by the reported status, not only by the exit code.
xcrun notarytool submit "$1" "${credentials[@]}" --wait --timeout 30m --output-format json > "$work/result.json" || true
cat "$work/result.json"
if [[ "$(jq -r .status "$work/result.json")" != Accepted ]]; then
  xcrun notarytool log "$(jq -r .id "$work/result.json")" "${credentials[@]}" || true
  echo "::error::Apple did not accept $1 for notarization"
  exit 1
fi
