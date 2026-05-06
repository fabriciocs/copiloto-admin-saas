$ErrorActionPreference = "Stop"

Write-Host "Starting Firebase emulators..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "pnpm emulators" -WindowStyle Hidden

Write-Host "Starting API..."
pnpm dev:api
