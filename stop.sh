#!/usr/bin/env bash

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PID_FILE="$PROJECT_ROOT/.server.pid"

echo "=================================================================="
echo "🛑 Stopping VeriVote Ecosystem (Host Server + Docker Containers)"
echo "=================================================================="

# 1. Stop host Biometric Server
echo "⏹️  Stopping host Express Biometric Server..."
if [ -f "$PID_FILE" ]; then
  SERVER_PID=$(cat "$PID_FILE")
  if kill -0 "$SERVER_PID" 2>/dev/null; then
    kill -TERM "$SERVER_PID" 2>/dev/null || true
    sleep 1
    kill -9 "$SERVER_PID" 2>/dev/null || true
  fi
  rm -f "$PID_FILE"
fi

# Ensure all nodemon and node instances on port 1322 are killed
if lsof -ti:1322 >/dev/null 2>&1; then
  lsof -ti:1322 | xargs kill -9 2>/dev/null || true
fi
echo "✅ Host Biometric Server stopped."

# 2. Stop Docker services
echo "🐳 Stopping Docker containers..."
cd "$PROJECT_ROOT"
docker compose down

echo ""
echo "=================================================================="
echo "🏁 All VeriVote services have been cleanly shut down."
echo "=================================================================="
