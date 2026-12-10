$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$port = 3100
$pidFile = Join-Path $root ".local-server.pid"

function Test-Up {
  try { (Invoke-WebRequest "http://localhost:$port/" -UseBasicParsing -TimeoutSec 2).StatusCode -eq 200 }
  catch { $false }
}

if (Test-Up) {
  Write-Host "Already running on http://localhost:$port"
  Start-Process "http://localhost:$port/"
  exit 0
}

Push-Location $root
if (-not (Test-Path (Join-Path $root "node_modules"))) {
  Write-Host "Installing dependencies..."
  npm install --no-audit --no-fund | Out-Null
}
if (-not (Test-Path (Join-Path $root ".next"))) {
  Write-Host "Building..."
  npx next build
  if ($LASTEXITCODE -ne 0) { Write-Host "Build stopped on the advisory notice - retrying once."; npx next build }
}

# npx is a .cmd shim, so Start-Process has to go through cmd.exe rather than launch it directly.
$proc = Start-Process -FilePath "$env:ComSpec" -ArgumentList "/c","npx next start -p $port" -PassThru -WindowStyle Hidden
$proc.Id | Set-Content $pidFile
Pop-Location

# Probe HTTP, not the pid: a live pid is not proof the server is serving.
for ($i = 0; $i -lt 30; $i++) {
  if (Test-Up) {
    Write-Host "Up on http://localhost:$port (pid $($proc.Id))"
    Start-Process "http://localhost:$port/"
    exit 0
  }
  Start-Sleep -Seconds 1
}
Write-Host "Did not come up within 30s. Check the window or run 'npx next start -p $port' by hand."
exit 1
