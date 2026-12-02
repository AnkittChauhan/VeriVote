$ProjectRoot = $PSScriptRoot
$PidFile = Join-Path $ProjectRoot ".server.pid"

Write-Host "=================================================================="
Write-Host "Stopping VeriVote Ecosystem (Host Server + Docker Containers)"
Write-Host "=================================================================="

# 1. Stop host Biometric Server
Write-Host "Stopping host Express Biometric Server..."
if (Test-Path $PidFile) {
    $serverPid = (Get-Content $PidFile -ErrorAction SilentlyContinue | Select-Object -First 1).Trim()
    if ($serverPid -match '^\d+$') {
        $null = cmd.exe /c "taskkill /PID $serverPid /T /F >nul 2>&1"
    }
    Remove-Item $PidFile -Force -ErrorAction SilentlyContinue
}

# Ensure any remaining listener on port 1322 is terminated
$conns = Get-NetTCPConnection -LocalPort 1322 -State Listen -ErrorAction SilentlyContinue
if ($conns) {
    $pids = $conns | Select-Object -ExpandProperty OwningProcess -Unique
    foreach ($procId in $pids) {
        if ($procId -gt 4) {
            Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue
        }
    }
}
Write-Host "Host Biometric Server stopped." -ForegroundColor Green

# 2. Stop Docker services
Write-Host "Stopping Docker containers..."
Push-Location $ProjectRoot
try {
    docker compose down
} finally {
    Pop-Location
}

Write-Host ""
Write-Host "=================================================================="
Write-Host "All VeriVote services have been cleanly shut down."
Write-Host "=================================================================="
