$ErrorActionPreference = "Stop"

Write-Host "Building frontend..."
Set-Location "$PSScriptRoot\..\frontend"
npm run build

Write-Host "Copying build to backend/static..."
$staticDir = "$PSScriptRoot\..\backend\static"
if (Test-Path $staticDir) { Remove-Item -Recurse -Force $staticDir }
Copy-Item -Recurse "dist" $staticDir

Write-Host "Production build complete."
Write-Host "Run backend with:"
Write-Host '  cd backend'
Write-Host '  $env:SERVE_STATIC="true"'
Write-Host '  .\venv\Scripts\uvicorn app.main:app --host 0.0.0.0 --port 8080'
