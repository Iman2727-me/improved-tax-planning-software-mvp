#!/bin/sh
cd "$(dirname "$0")" || exit 1
command -v npm >/dev/null 2>&1 || { echo "Node.js is required. Install it from https://nodejs.org"; exit 1; }
[ -d node_modules ] || npm ci || exit 1
npm run demo
