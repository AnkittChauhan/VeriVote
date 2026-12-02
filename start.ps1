$ErrorActionPreference = "Stop"

$ProjectRoot = $PSScriptRoot
$ServerDir = Join-Path $ProjectRoot "Blockchain based E-voting system using Facial Recgonition\server"
$EnvFile = Join-Path $ServerDir ".env"
$EnvExample = Join-Path $ServerDir ".env.example"
$PidFile = Join-Path $ProjectRoot ".server.pid"
$LogFile = Join-Path $ProjectRoot "server.log"

function Test-TcpPort {
    param(
        [string]$HostName = "127.0.0.1",
        [int]$Port
    )
    $client = New-Object System.Net.Sockets.TcpClient
    try {
        $async = $client.BeginConnect($HostName, $Port, $null, $null)
        $connected = $async.AsyncWaitHandle.WaitOne(500, $false)
        if ($connected -and $client.Connected) {
            $client.EndConnect($async) | Out-Null
            return $true
        }
        return $false
    } catch {
        return $false
    } finally {
        $client.Close()
    }
}

function Stop-PortListener {
    param([int]$Port)
    $conns = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
    if ($conns) {
        $pids = $conns | Select-Object -ExpandProperty OwningProcess -Unique
        foreach ($procId in $pids) {
            if ($procId -gt 4) {
                Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue
            }
        }
    }
}

Write-Host "=================================================================="
Write-Host "Starting VeriVote Ecosystem (Docker Infrastructure + Host Server)"
Write-Host "=================================================================="

# 1. Check Docker daemon availability
$null = docker info 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Docker Desktop is not running. Please start Docker Desktop first." -ForegroundColor Red
    exit 1
}

# 2. Release port 1322 and clean up any previous host server PID
if (Test-Path $PidFile) {
    $oldPid = (Get-Content $PidFile -ErrorAction SilentlyContinue | Select-Object -First 1).Trim()
    if ($oldPid -match '^\d+$') {
        $null = cmd.exe /c "taskkill /PID $oldPid /T /F >nul 2>&1"
    }
    Remove-Item $PidFile -Force -ErrorAction SilentlyContinue
}

if (Get-NetTCPConnection -LocalPort 1322 -State Listen -ErrorAction SilentlyContinue) {
    Write-Host "Port 1322 is in use. Releasing port..." -ForegroundColor Yellow
    Stop-PortListener -Port 1322
    Start-Sleep -Seconds 1
}

# 3. Start Docker services (MongoDB, Ganache, Contracts Deployer, Vite Client)
Write-Host "Starting Docker services (MongoDB, Ganache Blockchain, Client)..."
Push-Location $ProjectRoot
try {
    docker compose up -d --build
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Error: docker compose up failed." -ForegroundColor Red
        exit 1
    }
} finally {
    Pop-Location
}

# 4. Wait for MongoDB to become ready
Write-Host "Waiting for MongoDB on localhost:27017..."
$mongoReady = $false
for ($i = 1; $i -le 30; $i++) {
    if (Test-TcpPort -HostName "127.0.0.1" -Port 27017) {
        Write-Host "MongoDB is online." -ForegroundColor Green
        $mongoReady = $true
        break
    }
    Start-Sleep -Seconds 1
}
if (-not $mongoReady) {
    Write-Host "Warning: MongoDB did not respond on port 27017 within 30s." -ForegroundColor Yellow
}

# 5. Prepare server/.env and dependencies if missing
if (-not (Test-Path $EnvFile) -and (Test-Path $EnvExample)) {
    Write-Host "Creating server/.env from .env.example..."
    Copy-Item $EnvExample $EnvFile
}

$ServerModules = Join-Path $ServerDir "node_modules"
if (-not (Test-Path $ServerModules)) {
    Write-Host "Installing backend server dependencies (npm install)..."
    Push-Location $ServerDir
    try {
        npm install
        if ($LASTEXITCODE -ne 0) {
            Write-Host "Error: npm install failed in server directory." -ForegroundColor Red
            exit 1
        }
    } finally {
        Pop-Location
    }
}

# 6. Start Express Biometric Server on Windows host
Write-Host "Starting host Biometric Server (Node.js)..."
$cmdArgs = "/d /s /c `"npm run dev > `"$LogFile`" 2>&1`""
$proc = Start-Process -FilePath "cmd.exe" -ArgumentList $cmdArgs -WorkingDirectory $ServerDir -WindowStyle Hidden -PassThru
Set-Content -Path $PidFile -Value $proc.Id -Encoding ASCII

# 7. Wait for host server to respond on port 1322
Write-Host "Waiting for Biometric API on localhost:1322..."
$serverReady = $false
for ($i = 1; $i -le 25; $i++) {
    try {
        $resp = Invoke-WebRequest -Uri "http://localhost:1322/api/auth/elections" -UseBasicParsing -TimeoutSec 2 -ErrorAction Stop
        if ($resp.StatusCode -ge 200 -and $resp.StatusCode -lt 500) {
            Write-Host "Biometric API is online." -ForegroundColor Green
            $serverReady = $true
            break
        }
    } catch {
        # Retry until timeout
    }
    Start-Sleep -Seconds 1
}

if (-not $serverReady) {
    Write-Host "Error: Biometric API failed to respond on localhost:1322." -ForegroundColor Red
    if (Test-Path $LogFile) {
        Write-Host "--- Recent server.log ---" -ForegroundColor Yellow
        Get-Content $LogFile -Tail 25
    }
    exit 1
}

# 8. Wait for Vite client to respond on port 3000
Write-Host "Waiting for Frontend Web App on localhost:3000..."
$clientReady = $false
for ($i = 1; $i -le 30; $i++) {
    try {
        $resp = Invoke-WebRequest -Uri "http://localhost:3000" -UseBasicParsing -TimeoutSec 2 -ErrorAction Stop
        if ($resp.StatusCode -eq 200) {
            Write-Host "Frontend Web App is online." -ForegroundColor Green
            $clientReady = $true
            break
        }
    } catch {
        # Retry until timeout
    }
    Start-Sleep -Seconds 1
}

if (-not $clientReady) {
    Write-Host "Error: Frontend Web App failed to respond on localhost:3000." -ForegroundColor Red
    Write-Host "Check container logs with: docker logs evoting-client --tail 50"
    exit 1
}

Write-Host ""
Write-Host "=================================================================="
Write-Host "VeriVote is fully operational!"
Write-Host "=================================================================="
Write-Host "  - Frontend Web App:     http://localhost:3000"
Write-Host "  - Biometric REST API:   http://localhost:1322 (Host Windows)"
Write-Host "  - Ganache Blockchain:   http://localhost:7545"
Write-Host "  - MongoDB Database:     mongodb://localhost:27017"
Write-Host "------------------------------------------------------------------"
Write-Host "  - Live API Logs:        Get-Content server.log -Wait"
Write-Host "  - Check status:         .\status.ps1"
Write-Host "  - Stop all services:    .\stop.ps1"
Write-Host "=================================================================="
