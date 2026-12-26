#!/usr/bin/env bash
# Vercel Ignored Build Step script for monorepo apps.
#
# Vercel exit code semantics:
#   exit 0 -> Skip / cancel the build (app is NOT affected)
#   exit 1 -> Proceed with the build (app IS affected, or unable to determine)
#
# Usage:
#   From an app's vercel.json (e.g. apps/landing_page/vercel.json):
#     bash "$(git rev-parse --show-toplevel)/scripts/vercel-ignore.sh" apps/landing_page
#   Multiple paths (e.g. app + shared packages):
#     bash "$(git rev-parse --show-toplevel)/scripts/vercel-ignore.sh" apps/landing_page packages/ui

set -u

REPO_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || true)"
if [ -z "$REPO_ROOT" ]; then
  echo "[vercel-ignore] Not inside a git repository. Proceeding with build."
  exit 1
fi

# Determine paths to check (relative to repo root when args are given, otherwise current dir)
if [ "$#" -gt 0 ]; then
  DIFF_ROOT="$REPO_ROOT"
  PATHS=("$@")
else
  DIFF_ROOT="$(pwd)"
  PATHS=(".")
fi

# Resolve the base commit to compare against HEAD
BASE_SHA="${VERCEL_GIT_PREVIOUS_SHA:-}"

if [ -z "$BASE_SHA" ]; then
  if [ -n "${VERCEL:-}" ]; then
    echo "[vercel-ignore] No previous deployment SHA (first deploy on this branch). Proceeding with build."
    exit 1
  fi

  # Local testing fallback when running outside Vercel
  if git -C "$REPO_ROOT" rev-parse --verify HEAD~1 >/dev/null 2>&1; then
    BASE_SHA="HEAD~1"
  else
    echo "[vercel-ignore] No previous commit found. Proceeding with build."
    exit 1
  fi
fi

# Handle Vercel shallow clones if VERCEL_GIT_PREVIOUS_SHA isn't in local history yet
if ! git -C "$REPO_ROOT" cat-file -e "${BASE_SHA}^{commit}" 2>/dev/null; then
  echo "[vercel-ignore] Base commit $BASE_SHA not found locally; attempting fetch..."
  git -C "$REPO_ROOT" fetch --quiet --depth=100 origin "$BASE_SHA" 2>/dev/null || true

  if ! git -C "$REPO_ROOT" cat-file -e "${BASE_SHA}^{commit}" 2>/dev/null; then
    echo "[vercel-ignore] Unable to resolve base commit $BASE_SHA. Proceeding with build to be safe."
    exit 1
  fi
fi

echo "[vercel-ignore] Checking changes between $BASE_SHA and HEAD for: ${PATHS[*]}"

git -C "$DIFF_ROOT" diff --quiet "$BASE_SHA" HEAD -- "${PATHS[@]}"
DIFF_STATUS=$?

if [ "$DIFF_STATUS" -eq 0 ]; then
  echo "[vercel-ignore] No changes detected. Skipping build."
  exit 0
elif [ "$DIFF_STATUS" -eq 1 ]; then
  echo "[vercel-ignore] Changes detected:"
  git -C "$DIFF_ROOT" diff --name-only "$BASE_SHA" HEAD -- "${PATHS[@]}"
  echo "[vercel-ignore] Proceeding with build."
  exit 1
else
  echo "[vercel-ignore] git diff failed (exit $DIFF_STATUS). Proceeding with build to be safe."
  exit 1
fi
