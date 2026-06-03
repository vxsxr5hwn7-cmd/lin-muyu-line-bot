Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$botDir = Join-Path $root "bot"
$node = "C:\Users\user\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"

[Environment]::SetEnvironmentVariable("PATH", $null, "Process")
[Environment]::SetEnvironmentVariable("Path", "C:\Windows\System32;C:\Windows;C:\Windows\System32\WindowsPowerShell\v1.0", "Process")

Set-Location $botDir
Write-Host "Starting Lin Muyu bot on http://127.0.0.1:3000"
& $node "src\index.js"

