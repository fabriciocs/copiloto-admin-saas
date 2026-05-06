$ErrorActionPreference = "Stop"

pnpm lint
pnpm typecheck
pnpm test

Push-Location apps/web
try {
  flutter analyze
  flutter test
}
finally {
  Pop-Location
}
