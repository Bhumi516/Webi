#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"

echo "Building frontend..."
cd "$ROOT/frontend"
npm run build

echo "Copying build to backend/static..."
rm -rf "$ROOT/backend/static"
cp -r dist "$ROOT/backend/static"

echo "Production build complete."
echo "Run: cd backend && SERVE_STATIC=true uvicorn app.main:app --host 0.0.0.0 --port 8080"
