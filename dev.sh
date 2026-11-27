#!/usr/bin/env bash

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SERVER_DIR="$PROJECT_ROOT/Blockchain based E-voting system using Facial Recgonition/server"
PID_FILE="$PROJECT_ROOT/.server.pid"
LOG_FILE="$PROJECT_ROOT/server.log"

cleanup() {
  echo ""
  echo "⚠️  Received shutdown signal. Stopping all services..."
  if [ -f "$PID_FILE" ]; then
    SERVER_PID=$(cat "$PID_FILE")
    kill -TERM "$SERVER_PID" 2>/dev/null || true
    rm -f "$PID_FILE"
  fi
  if lsof -ti:1322 >/dev/null 2>&1; then
    lsof -ti:1322 | xargs kill -9 2>/dev/null || true
  fi
  cd "$PROJECT_ROOT"
  docker compose down
  echo "✅ VeriVote dev environment stopped."
  exit 0
}

trap cleanup INT TERM

# Run start script in background
"$PROJECT_ROOT/start.sh"

echo ""
echo "📡 Streaming host Biometric Server logs (Press Ctrl+C to stop all services)..."
echo "------------------------------------------------------------------"
tail -n 20 -f "$LOG_FILE"
