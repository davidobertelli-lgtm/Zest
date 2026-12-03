#!/bin/sh
set -e
bun run generate:client >/dev/null
if ! git diff --quiet -- client/; then
  git --no-pager diff --stat -- client/
  echo "client/ is out of date: run 'bun run generate:client' and commit the result." >&2
  exit 1
fi
