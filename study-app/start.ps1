# Starts the CCDV-F Prep dev server on :3000 and opens it in the browser.
$ErrorActionPreference = "Stop"
$port = 3000
$app = $PSScriptRoot
$pidFile = Join-Path $app ".local-server.pid"
$url = "http://localhost:$port"

function Get-Listener { Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue | Where-Object { $_.RemotePort -eq 0 -and $_.OwningProcess -ne 0 } | Select-Object -First 1 }
function Test-Http { try { (Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 15).StatusCode -eq 200 } catch { $false } }

if ((Get-Listener) -and (Test-Http)) {
  Write-Host "Already running at $url" -ForegroundColor Yellow
  Start-Process $url
  exit 0
}

if (-not (Test-Path (Join-Path $app "node_modules"))) {
  Write-Host "node_modules missing - running npm install first..." -ForegroundColor Yellow
  & npm install --prefix $app
}

# Up to 2 attempts: next dev sometimes exits once just to print an upgrade notice
for ($attempt = 1; $attempt -le 2; $attempt++) {
  Write-Host "Starting dev server (attempt $attempt)..." -ForegroundColor Cyan
  $proc = Start-Process -FilePath "cmd.exe" -ArgumentList "/c", "npm run dev -- --port $port" -WorkingDirectory $app -WindowStyle Minimized -PassThru
  Set-Content -Path $pidFile -Value $proc.Id

  $deadline = (Get-Date).AddSeconds(90)
  while ((Get-Date) -lt $deadline -and -not $proc.HasExited) {
    if ((Get-Listener) -and (Test-Http) -and -not $proc.HasExited) {
      Write-Host "Running at $url  (pid $($proc.Id)). Use stop.cmd to stop it." -ForegroundColor Green
      Start-Process $url
      exit 0
    }
    Start-Sleep -Milliseconds 500
  }
  if (-not $proc.HasExited) { break }
  Write-Host "Server process exited before it was ready." -ForegroundColor Yellow
}

Write-Host "Server did not come up on :$port. Run 'npm run dev' in $app to see the error." -ForegroundColor Red
exit 1
