Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$cloudflared = Join-Path $root "tools\cloudflared.exe"
$log = Join-Path $root "tools\cloudflared.current.err.log"

if (-not (Test-Path $cloudflared)) {
  throw "Missing cloudflared.exe at $cloudflared"
}

[Environment]::SetEnvironmentVariable("PATH", $null, "Process")
[Environment]::SetEnvironmentVariable("Path", "C:\Windows\System32;C:\Windows;C:\Windows\System32\WindowsPowerShell\v1.0", "Process")

if (Test-Path $log) {
  Remove-Item $log -Force
}

Write-Host "Starting Cloudflare quick tunnel for http://127.0.0.1:3000"
Write-Host "Keep this window open while testing LINE."
& $cloudflared tunnel --url http://127.0.0.1:3000 2>&1 | Tee-Object -FilePath $log

