#!/usr/bin/env bash

echo "=================================================================="
echo "🔍 VeriVote System Status"
echo "=================================================================="

# Check Docker containers
echo "🐳 Docker Container Status:"
docker ps --filter "name=evoting" --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
echo ""

# Check Host Server
echo "🚀 Host Biometric Server (Port 1322):"
if lsof -ti:1322 >/dev/null 2>&1; then
  PID=$(lsof -ti:1322 | head -n 1)
  echo "  ✅ Active on port 1322 (PID: $PID)"
  if curl -s http://localhost:1322/api/auth/elections >/dev/null 2>&1; then
    echo "  ✅ REST API responding successfully"
  else
    echo "  ⚠️  Port open but API not responding yet"
  fi
else
  echo "  ❌ Inactive (Port 1322 is closed)"
fi
echo ""

# Check Blockchain
echo "⛓️  Ganache Blockchain (Port 7545):"
if nc -z localhost 7545 2>/dev/null || (exec 3<>/dev/tcp/localhost/7545) 2>/dev/null; then
  echo "  ✅ Active on port 7545"
else
  echo "  ❌ Inactive"
fi
echo ""

# Check Database
echo "🍃 MongoDB (Port 27017):"
if nc -z localhost 27017 2>/dev/null || (exec 3<>/dev/tcp/localhost/27017) 2>/dev/null; then
  echo "  ✅ Active on port 27017"
else
  echo "  ❌ Inactive"
fi
echo "=================================================================="
