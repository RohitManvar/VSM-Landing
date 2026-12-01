#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# Deploy / redeploy vsm.faberinfinite.com (VSM 4.0 landing page) on the VPS.
#
# Invoked by GitHub Actions over SSH:   bash /root/apps/vsm-landing/deploy/deploy.sh
# Idempotent: pulls the latest `production` branch, rebuilds, restarts.
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

APP_DIR="/root/apps/vsm-landing"
BRANCH="production"
PROJECT="vsm-landing"

cd "$APP_DIR"

ENV_ARGS=""
[ -f .env.prod ] && ENV_ARGS="--env-file .env.prod"
COMPOSE="docker compose -p ${PROJECT} -f docker-compose.yml ${ENV_ARGS}"

echo "▶ Fetching latest ${BRANCH}…"
git fetch --all --prune
git checkout "$BRANCH"
git reset --hard "origin/${BRANCH}"

echo "▶ Building & (re)starting the ${PROJECT} stack…"
$COMPOSE up -d --build --remove-orphans

echo "▶ Pruning dangling images…"
docker image prune -f >/dev/null 2>&1 || true

echo "▶ Waiting for the site to respond…"
ok=0
for _ in $(seq 1 20); do
  if curl -fsS -o /dev/null http://127.0.0.1:3120/; then ok=1; break; fi
  sleep 3
done
if [ "$ok" != "1" ]; then
  echo "::error:: landing did not respond on 127.0.0.1:3120" >&2
  $COMPOSE ps
  $COMPOSE logs --tail=50 web >&2 || true
  exit 1
fi

echo "✅ Deploy complete."
$COMPOSE ps
