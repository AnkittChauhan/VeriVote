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

Write-Host "=================================================================="
Write-Host "VeriVote System Status"
Write-Host "=================================================================="

# Check Docker containers
Write-Host "Docker Container Status:"
docker ps --filter "name=evoting" --format "table {{.Names}}`t{{.Status}}`t{{.Ports}}"
Write-Host ""

# Check Host Server
Write-Host "Host Biometric Server (Port 1322):"
$conns = Get-NetTCPConnection -LocalPort 1322 -State Listen -ErrorAction SilentlyContinue
if ($conns) {
    $procId = ($conns | Select-Object -ExpandProperty OwningProcess -First 1)
    Write-Host "  Active on port 1322 (PID: $procId)" -ForegroundColor Green
    try {
        $resp = Invoke-WebRequest -Uri "http://localhost:1322/api/auth/elections" -UseBasicParsing -TimeoutSec 2 -ErrorAction Stop
        Write-Host "  REST API responding successfully (HTTP $($resp.StatusCode))" -ForegroundColor Green
    } catch {
        Write-Host "  Port open but API not responding yet" -ForegroundColor Yellow
    }
} else {
    Write-Host "  Inactive (Port 1322 is closed)" -ForegroundColor Red
}
Write-Host ""

# Check Frontend Client
Write-Host "Frontend Web App (Port 3000):"
if (Test-TcpPort -HostName "127.0.0.1" -Port 3000) {
    Write-Host "  Active on port 3000" -ForegroundColor Green
} else {
    Write-Host "  Inactive" -ForegroundColor Red
}
Write-Host ""

# Check Blockchain
Write-Host "Ganache Blockchain (Port 7545):"
if (Test-TcpPort -HostName "127.0.0.1" -Port 7545) {
    Write-Host "  Active on port 7545" -ForegroundColor Green
} else {
    Write-Host "  Inactive" -ForegroundColor Red
}
Write-Host ""

# Check Database
Write-Host "MongoDB (Port 27017):"
if (Test-TcpPort -HostName "127.0.0.1" -Port 27017) {
    Write-Host "  Active on port 27017" -ForegroundColor Green
} else {
    Write-Host "  Inactive" -ForegroundColor Red
}
Write-Host ""

# Check Biometric Python Environment
Write-Host "Biometric Python Venv (server/venv):"
$VenvPython = Join-Path $PSScriptRoot "Blockchain based E-voting system using Facial Recgonition\server\venv\Scripts\python.exe"
if (Test-Path $VenvPython) {
    $prevPref = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    & $VenvPython -c "import cv2, face_recognition, numpy" *> $null
    $ok = ($LASTEXITCODE -eq 0)
    $ErrorActionPreference = $prevPref
    if ($ok) {
        Write-Host "  Ready (cv2, face_recognition, numpy)" -ForegroundColor Green
    } else {
        Write-Host "  Incomplete (run .\start.ps1 or use Direct Password Verification)" -ForegroundColor Yellow
    }
} else {
    Write-Host "  Not configured (Direct Password Verification still works)" -ForegroundColor Yellow
}
Write-Host "=================================================================="
