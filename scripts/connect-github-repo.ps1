param(
  [Parameter(Mandatory = $true)]
  [string] $RepoUrl
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

if (-not (git rev-parse --is-inside-work-tree 2>$null)) {
  throw "Not inside a git repository: $root"
}

$ignoredEnv = git check-ignore bot/.env 2>$null
if (-not $ignoredEnv) {
  throw "bot/.env is not ignored. Refusing to continue."
}

$existingRemote = git remote get-url origin 2>$null
if ($LASTEXITCODE -eq 0 -and $existingRemote) {
  git remote set-url origin $RepoUrl
} else {
  git remote add origin $RepoUrl
}

git add .gitignore AGENTS.md README.md bot docs raw render.yaml scripts site wiki
git status --short

Write-Host ""
Write-Host "Remote origin set to: $RepoUrl"
Write-Host "Review the staged files above. Then commit and push:"
Write-Host "  git commit -m `"Initial 阿暮 LINE bot deployment setup`""
Write-Host "  git push -u origin master"

