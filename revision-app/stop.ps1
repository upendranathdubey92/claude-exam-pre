$port = 3100
$pidFile = Join-Path $PSScriptRoot ".local-server.pid"
$killed = $false

# Port first, pid file second: the pid file goes stale when the process dies on its own.
$owners = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue |
          Select-Object -ExpandProperty OwningProcess -Unique
foreach ($p in $owners) {
  try { Stop-Process -Id $p -Force -ErrorAction Stop; Write-Host "Stopped pid $p on port $port"; $killed = $true }
  catch { }
}

if (Test-Path $pidFile) {
  $old = Get-Content $pidFile
  if (-not $killed -and $old) {
    try { Stop-Process -Id $old -Force -ErrorAction Stop; Write-Host "Stopped pid $old from the pid file"; $killed = $true } catch { }
  }
  Remove-Item $pidFile -Force -ErrorAction SilentlyContinue
}

if (-not $killed) { Write-Host "Nothing was listening on port $port." }
