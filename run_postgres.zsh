#!/usr/bin/env zsh
set -euo pipefail

# -----------------------------------------------------------------------------
# run_postgres.sh – launch PostgreSQL 16 in Docker with a named volume
# -----------------------------------------------------------------------------

echo "🔄  Ensuring named volume '$VOLUME_NAME' exists..."
docker volume inspect "$VOLUME_NAME" >/dev/null 2>&1 || \
    docker volume create "$VOLUME_NAME"

# Stop & remove any existing container with the same name
if docker ps -a --format '{{.Names}}' | grep -wq "$CONTAINER_NAME"; then
  echo "⛔  Removing existing container '$CONTAINER_NAME'..."
  docker stop "$CONTAINER_NAME" >/dev/null 2>&1 || true
  docker rm   "$CONTAINER_NAME" >/dev/null 2>&1 || true
fi

echo "🚀  Starting PostgreSQL..."
docker run -d \
  --name "$CONTAINER_NAME" \
  -e POSTGRES_USER="$POSTGRES_USER" \
  -e POSTGRES_PASSWORD="$POSTGRES_PASSWORD" \
  -e POSTGRES_DB="$POSTGRES_DB" \
  -p "$HOST_PORT":5432 \
  -v "$VOLUME_NAME":/var/lib/postgresql/data \
  postgres:"$POSTGRES_VERSION"

echo "✅  PostgreSQL is up on port $HOST_PORT."
echo "📦  Data volume  : $VOLUME_NAME"
echo "🐳  Container    : $CONTAINER_NAME"
