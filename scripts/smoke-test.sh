#!/usr/bin/env bash
# Usage: smoke-test.sh BASE_URL API_KEY
set -euo pipefail
BASE=$1
KEY=$2

echo "Waiting for $BASE/health ..."
for i in $(seq 1 20); do
  if curl -fs "$BASE/health" > /dev/null; then break; fi
  sleep 1
done

echo "1. Health check"
curl -fs "$BASE/health"; echo

echo "2. Create a note"
curl -fs -X POST "$BASE/notes" \
  -H "Content-Type: application/json" -H "Authorization: Bearer $KEY" \
  -d '{"text":"Smoke test note"}'; echo

echo "3. Without the key we expect 401"
code=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$BASE/notes" \
  -H "Content-Type: application/json" -d '{"text":"no key"}')
[ "$code" = "401" ] || { echo "Expected 401, got $code"; exit 1; }
echo "Got 401 as expected"

echo "Smoke test passed"
