# Stops the CCDV-F Prep dev server on :3000.
$port = 3000
$pidFile = Join-Path $PSScriptRoot ".local-server.pid"
$killed = 0

function Kill-Tree($id) {
  if ($id -and (Get-Process -Id $id -ErrorAction SilentlyContinue)) {
    & taskkill /PID $id /T /F *> $null
    return 1
  }
  return 0
}

# Whatever holds the port, plus the launcher window recorded by start.ps1
Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue | Where-Object { $_.RemotePort -eq 0 -and $_.OwningProcess -ne 0 } |
  Select-Object -ExpandProperty OwningProcess -Unique |
  ForEach-Object { $killed += Kill-Tree $_ }

if (Test-Path $pidFile) {
  $killed += Kill-Tree ([int](Get-Content $pidFile))
  Remove-Item $pidFile -ErrorAction SilentlyContinue
}

Start-Sleep -Milliseconds 500
if (Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue | Where-Object { $_.RemotePort -eq 0 -and $_.OwningProcess -ne 0 }) {
  Write-Host "Port $port is still in use." -ForegroundColor Red
  exit 1
}
if ($killed -gt 0) { Write-Host "Stopped. Port $port is free." -ForegroundColor Green }
else { Write-Host "Nothing was running on :$port." -ForegroundColor Yellow }
exit 0
