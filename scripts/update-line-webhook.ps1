param(
  [Parameter(Mandatory = $true)]
  [string] $BaseUrl
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$envPath = Join-Path $root "bot\.env"

if (-not (Test-Path $envPath)) {
  throw "Missing .env at $envPath"
}

$tokenLine = Get-Content $envPath | Where-Object { $_ -match "^LINE_CHANNEL_ACCESS_TOKEN=" } | Select-Object -First 1
if (-not $tokenLine) {
  throw "Missing LINE_CHANNEL_ACCESS_TOKEN in bot\.env"
}

$token = ($tokenLine -split "=", 2)[1]
$endpoint = ($BaseUrl.TrimEnd("/")) + "/webhook"

Write-Host "Updating LINE webhook endpoint to $endpoint"
Invoke-WebRequest `
  -Uri "https://api.line.me/v2/bot/channel/webhook/endpoint" `
  -Method PUT `
  -Headers @{ Authorization = "Bearer $token" } `
  -ContentType "application/json" `
  -Body (ConvertTo-Json @{ endpoint = $endpoint }) `
  -UseBasicParsing | Out-Null

Write-Host "Testing LINE webhook endpoint..."
$test = Invoke-WebRequest `
  -Uri "https://api.line.me/v2/bot/channel/webhook/test" `
  -Method POST `
  -Headers @{ Authorization = "Bearer $token" } `
  -ContentType "application/json" `
  -Body (ConvertTo-Json @{ endpoint = $endpoint }) `
  -UseBasicParsing

$test.Content

