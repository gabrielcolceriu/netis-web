#!/bin/bash
# Pe procesoare fără AVX: înlocuiește compilatorul nativ Astro cu varianta WebAssembly (doar local, după npm ci).
set -euo pipefail
cd "$(dirname "$0")/.."
V=$(node -p "require('./node_modules/@astrojs/compiler-binding/package.json').version")
npm install --no-save --no-audit --no-fund --force "@astrojs/compiler-binding-wasm32-wasi@$V" >/dev/null
find node_modules -type d -path "*@astrojs/compiler-binding-linux-x64-*" -prune -exec rm -rf {} +
echo "compilator Astro: wasm ($V)"
