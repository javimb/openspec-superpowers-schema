#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
main_spec="$root/openspec/schemas/openspec-superpowers/templates/spec.md"
slim_spec="$root/openspec/schemas/openspec-slim/templates/spec.md"

if ! cmp -s "$main_spec" "$slim_spec"; then
  echo "error: openspec-slim/templates/spec.md must be byte-identical to openspec-superpowers/templates/spec.md" >&2
  diff -u "$main_spec" "$slim_spec" >&2 || true
  exit 1
fi

echo "shared spec.md template is byte-identical"
