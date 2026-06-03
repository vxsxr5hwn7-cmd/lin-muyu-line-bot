Set-StrictMode -Version Latest
$ErrorActionPreference = "Continue"

Write-Host "Local bot:"
Invoke-WebRequest -Uri "http://127.0.0.1:3000/" -UseBasicParsing |
  Select-Object StatusCode, Content

Write-Host "`nProcesses:"
Get-Process node, cloudflared -ErrorAction SilentlyContinue |
  Select-Object ProcessName, Id, Path

