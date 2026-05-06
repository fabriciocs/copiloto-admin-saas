# Copiloto Administrativo SaaS

Bootstrap inicial do monorepo do MVP, alinhado aos documentos em `docs/`.

## Estrutura

- `apps/web`: frontend Flutter Web
- `apps/api`: API Node.js + Express + TypeScript
- `packages/shared`: contratos e permissões compartilhadas
- `infra/firebase`: Firebase Hosting, emuladores, rules e indexes
- `infra/scripts`: scripts locais e de deploy

## Pré-requisitos

- Node.js 22+
- pnpm 10+
- Flutter 3.38+
- Firebase CLI

## Comandos

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm test
pnpm build:api
pnpm emulators
```

Para o frontend:

```bash
cd apps/web
flutter pub get
flutter analyze
flutter test
flutter run -d chrome
```
