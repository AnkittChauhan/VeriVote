$ErrorActionPreference = "Continue"

$ProjectRoot = $PSScriptRoot
$AppRoot = Join-Path $ProjectRoot "Blockchain based E-voting system using Facial Recgonition"
$ServerDir = Join-Path $AppRoot "server"
$EnvFile = Join-Path $ServerDir ".env"
$EnvExample = Join-Path $ServerDir ".env.example"
$VenvDir = Join-Path $ServerDir "venv"
$VenvPython = Join-Path $VenvDir "Scripts\python.exe"
$LocalDlibWheel = Join-Path $AppRoot "dlib-19.24.99-cp312-cp312-win_amd64.whl"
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

function Initialize-BiometricVenv {
    $prevPref = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    try {
        if (Test-Path $VenvPython) {
            & $VenvPython -c "import cv2, face_recognition, numpy" *> $null
            if ($LASTEXITCODE -eq 0) {
                Write-Host "Biometric Python venv is ready." -ForegroundColor Green
                return
            }
        }

        $pyExe = $null
        $pyPrefixArgs = @()
        if (Get-Command py -ErrorAction SilentlyContinue) {
            & py -3.12 -c "import sys" *> $null
            if ($LASTEXITCODE -eq 0) {
                $pyExe = "py"
                $pyPrefixArgs = @("-3.12")
            } else {
                & py -3 -c "import sys" *> $null
                if ($LASTEXITCODE -eq 0) {
                    $pyExe = "py"
                    $pyPrefixArgs = @("-3")
                }
            }
        }
        if (-not $pyExe) {
            foreach ($candidate in @("python", "python3")) {
                if (Get-Command $candidate -ErrorAction SilentlyContinue) {
                    & $candidate -c "import sys; assert sys.version_info >= (3, 8)" *> $null
                    if ($LASTEXITCODE -eq 0) {
                        $pyExe = $candidate
                        break
                    }
                }
            }
        }

        if (-not $pyExe) {
            Write-Host "Warning: Python 3.8+ not found. Facial recognition will be unavailable (Direct Password Verification still works)." -ForegroundColor Yellow
            return
        }

        if (-not (Test-Path $VenvPython)) {
            if (Test-Path $VenvDir) {
                Write-Host "Replacing invalid server/venv directory..." -ForegroundColor Yellow
                Remove-Item $VenvDir -Recurse -Force -ErrorAction SilentlyContinue
            }
            Write-Host "Creating Python virtual environment at server/venv..."
            & $pyExe @pyPrefixArgs -m venv $VenvDir
            if ($LASTEXITCODE -ne 0 -or -not (Test-Path $VenvPython)) {
                Write-Host "Warning: Failed to create server/venv. Direct Password Verification remains available." -ForegroundColor Yellow
                return
            }
        }

        Write-Host "Installing Windows biometric Python dependencies (this only runs once)..."
        & $VenvPython -m pip install --upgrade pip "setuptools<81" wheel
        if ($LASTEXITCODE -ne 0) {
            Write-Host "Warning: pip/setuptools setup failed. Direct Password Verification remains available." -ForegroundColor Yellow
            return
        }

        $pyVer = (& $VenvPython -c "import sys; print(f'{sys.version_info.major}.{sys.version_info.minor}')").Trim()
        $dlibInstalled = $false
        if ((Test-Path $LocalDlibWheel) -and ($pyVer -eq "3.12")) {
            Write-Host "Installing prebuilt local dlib wheel for Python 3.12..."
            & $VenvPython -m pip install $LocalDlibWheel
            if ($LASTEXITCODE -eq 0) { $dlibInstalled = $true }
        }
        if (-not $dlibInstalled) {
            Write-Host "Installing prebuilt dlib-bin wheel..."
            & $VenvPython -m pip install dlib-bin
            if ($LASTEXITCODE -eq 0) {
                $dlibInstalled = $true
            } else {
                Write-Host "dlib-bin unavailable for Python $pyVer; trying dlib..." -ForegroundColor Yellow
                & $VenvPython -m pip install dlib
                if ($LASTEXITCODE -eq 0) { $dlibInstalled = $true }
            }
        }

        if (-not $dlibInstalled) {
            Write-Host "Warning: Could not install dlib for Python $pyVer. Install Python 3.12 or use Direct Password Verification." -ForegroundColor Yellow
            return
        }

        & $VenvPython -m pip install opencv-python numpy "Click>=6.0" Pillow face_recognition_models
        & $VenvPython -m pip install face_recognition --no-deps

        & $VenvPython -c "import cv2, face_recognition, numpy" *> $null
        if ($LASTEXITCODE -eq 0) {
            Write-Host "Biometric Python dependencies installed successfully." -ForegroundColor Green
        } else {
            Write-Host "Warning: Biometric Python import check failed. Direct Password Verification remains available." -ForegroundColor Yellow
        }
    } finally {
        $ErrorActionPreference = $prevPref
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

# 6. Prepare Windows Python biometric venv (non-fatal if Python is absent)
Initialize-BiometricVenv

# 7. Start Express Biometric Server on Windows host
Write-Host "Starting host Biometric Server (Node.js)..."
$cmdArgs = "/d /s /c `"npm run dev > `"$LogFile`" 2>&1`""
$proc = Start-Process -FilePath "cmd.exe" -ArgumentList $cmdArgs -WorkingDirectory $ServerDir -WindowStyle Hidden -PassThru
Set-Content -Path $PidFile -Value $proc.Id -Encoding ASCII

# 8. Wait for host server to respond on port 1322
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

# 9. Wait for Vite client to respond on port 3000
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
