$ErrorActionPreference = "Stop"

pnpm ci

Push-Location apps/web
try {
  flutter pub get
  flutter build web --release
}
finally {
  Pop-Location
}

Write-Host "Deploy commands should be wired with project-specific credentials before use."
