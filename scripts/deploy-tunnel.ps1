@echo off
echo Building production bundle...
powershell -ExecutionPolicy Bypass -File "%~dp0build-prod.ps1"

echo Starting production server on port 8080...
start "Webi API" cmd /k "cd /d %~dp0..\backend && set SERVE_STATIC=true && venv\Scripts\uvicorn app.main:app --host 0.0.0.0 --port 8080"

timeout /t 3 /nobreak >nul

echo Starting public tunnel...
echo Your site will be available at a trycloudflare.com URL below:
npx --yes cloudflared tunnel --url http://localhost:8080
