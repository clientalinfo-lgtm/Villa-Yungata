#!/usr/bin/env bash
# Прекомпилира JSX източниците в js/bundle.min.js (production).
# Изисква само Node/npx (esbuild се сваля автоматично).
set -e
cd "$(dirname "$0")"
TMP=".build_tmp"
rm -rf "$TMP"; mkdir -p "$TMP"
npx -y esbuild@0.24.0 js/ui.jsx js/blocks.jsx js/views.jsx js/app.jsx \
  --loader:.jsx=jsx --outdir="$TMP" --log-level=warning
cat js/data.js js/i18n.js "$TMP"/ui.js "$TMP"/blocks.js "$TMP"/views.js "$TMP"/app.js > "$TMP/combined.js"
npx -y esbuild@0.24.0 "$TMP/combined.js" --minify --outfile=js/bundle.min.js --log-level=warning
rm -rf "$TMP"
echo "✅ js/bundle.min.js обновен ($(du -h js/bundle.min.js | cut -f1))"
