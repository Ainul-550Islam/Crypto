#!/usr/bin/env bash
# Starts the web dev server with a Node that can load apps/web/vite.config.mts.
# config/vite-presets exports .ts files, so Node needs native TypeScript support (Node 22.18+).
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

has_ts() { [ "$("$1" -p "Boolean(process.features.typescript)" 2>/dev/null)" = "true" ]; }

if ! has_ts node; then
  found=""
  while IFS= read -r n; do
    if has_ts "$n"; then found="$n"; break; fi
  done < <(which -a node 2>/dev/null | awk '!seen[$0]++')
  if [ -z "$found" ]; then
    echo "ERROR: no Node with native TypeScript support found on PATH."
    echo "Active: $(node -v). This project pins v$(tr -d 'v\r\n ' < "$root/.nvmrc") in .nvmrc."
    echo "Install that version with your Node version manager and run again."
    exit 1
  fi
  export PATH="$(dirname "$found"):$PATH"
  echo "Using Node $(node -v) from $(dirname "$found")"
fi

cd "$root/apps/web" && exec bunx nx start web --excludeTaskDependencies
