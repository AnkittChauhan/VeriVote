#!/usr/bin/env bash
set -e

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SERVER_DIR="$PROJECT_ROOT/Blockchain based E-voting system using Facial Recgonition/server"
PID_FILE="$PROJECT_ROOT/.server.pid"
LOG_FILE="$PROJECT_ROOT/server.log"

echo "=================================================================="
echo "🗳️  Starting VeriVote Ecosystem (Docker Infrastructure + Biometric Server)"
echo "=================================================================="

# 1. Check Docker daemon availability
if ! docker info >/dev/null 2>&1; then
  echo "❌ Error: Docker daemon is not running. Please start Docker Desktop first."
  exit 1
fi

# 2. Release port 1322 if previously bound
if lsof -ti:1322 >/dev/null 2>&1; then
  echo "⚠️  Port 1322 is in use. Releasing port..."
  lsof -ti:1322 | xargs kill -9 2>/dev/null || true
  sleep 1
fi

if [ -f "$PID_FILE" ]; then
  OLD_PID=$(cat "$PID_FILE")
  kill -9 "$OLD_PID" 2>/dev/null || true
  rm -f "$PID_FILE"
fi

# 3. Start Docker services (MongoDB, Ganache, Contracts Deployer, Vite Client)
echo "🐳 Starting Docker services (MongoDB, Ganache Blockchain, Client)..."
cd "$PROJECT_ROOT"
docker compose up -d --build

# 4. Wait for MongoDB to become ready
echo "⏳ Waiting for MongoDB on localhost:27017..."
for i in {1..30}; do
  if nc -z localhost 27017 2>/dev/null || (exec 3<>/dev/tcp/localhost/27017) 2>/dev/null; then
    echo "✅ MongoDB is online."
    break
  fi
  sleep 1
done

# 5. Start Express Biometric Server on host macOS
echo "🚀 Starting host Biometric Server (Node.js + AVFoundation Webcam)..."
cd "$SERVER_DIR"
nohup npm run dev > "$LOG_FILE" 2>&1 &
SERVER_PID=$!
echo "$SERVER_PID" > "$PID_FILE"

# 6. Wait for host server to respond on port 1322
echo "⏳ Waiting for Biometric API on localhost:1322..."
for i in {1..20}; do
  if curl -s http://localhost:1322/api/auth/elections >/dev/null 2>&1; then
    echo "✅ Biometric API is online."
    break
  fi
  sleep 1
done

# 7. Wait for Vite client to respond on port 3000
echo "⏳ Waiting for Frontend Web App on localhost:3000..."
CLIENT_READY=0
for i in {1..30}; do
  if curl -s http://localhost:3000 >/dev/null 2>&1; then
    echo "✅ Frontend Web App is online."
    CLIENT_READY=1
    break
  fi
  sleep 1
done

if [ "$CLIENT_READY" -ne 1 ]; then
  echo "❌ Error: Frontend Web App failed to respond on localhost:3000."
  echo "   Check container logs with: docker logs evoting-client --tail 50"
  exit 1
fi

echo ""
echo "=================================================================="
echo "🎉 VeriVote is fully operational!"
echo "=================================================================="
echo "  • Frontend Web App:     http://localhost:3000"
echo "  • Biometric REST API:   http://localhost:1322 (Host macOS w/ Webcam)"
echo "  • Ganache Blockchain:   http://localhost:7545"
echo "  • MongoDB Database:     mongodb://localhost:27017"
echo "------------------------------------------------------------------"
echo "  • Live API Logs:        tail -f server.log"
echo "  • Stop all services:    ./stop.sh  (or npm run stop)"
echo "=================================================================="
