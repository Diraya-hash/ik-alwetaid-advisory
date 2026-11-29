#!/usr/bin/env bash
# Chooses which app a Vercel deployment of this repository builds.
#  - main and every other branch: IK LNA Simulator, exactly as before.
#  - the Business Problem Solver development branch: Business Problem Solver (preview only).
# Vercel sets VERCEL_GIT_COMMIT_REF to the branch being built; if it is missing, the LNA Simulator is built.
# Usage (from vercel.json): bash vercel-build.sh install | build
set -euo pipefail
step="${1:?install or build}"

# Project Root Directory set to an app folder: build that app as-is (previous behaviour).
if [ -f package.json ]; then
  if [ "$step" = install ]; then npm ci; else npm run build; fi
  exit 0
fi

case "${VERCEL_GIT_COMMIT_REF:-}" in
  claude/laughing-dirac-cx72w0) app=business-problem-solver ;;
  *) app=ik-lna-simulator ;;
esac
echo "vercel-build: ${step} ${app} (branch: ${VERCEL_GIT_COMMIT_REF:-unknown})"
cd "$app"
if [ "$step" = install ]; then
  npm ci
else
  npm run build
  rm -rf ../out
  cp -R out ../out
fi
