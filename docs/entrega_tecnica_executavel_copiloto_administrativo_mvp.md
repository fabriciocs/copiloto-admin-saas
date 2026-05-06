# Entrega Técnica Executável — MVP Copiloto Administrativo SaaS

**Data:** 2026-05-06  
**Produto:** Copiloto Administrativo SaaS  
**Versão da entrega:** 1.0  
**Tipo:** Consolidação técnica implementável a partir dos documentos de produto, UX/UI, blueprint e plano técnico  
**Stack-alvo:** Flutter Web, Firebase Authentication, Cloud Firestore, Firebase Storage, Firebase Hosting, Node.js, Express, TypeScript, Firebase Admin SDK, Google Cloud Run, Secret Manager, GitHub Actions e gateway de cobrança abstraído.

---

## 1. Resumo executivo

O MVP será uma aplicação SaaS web responsiva para pequenos negócios brasileiros, posicionada como um **copiloto financeiro-comercial**, e não como ERP completo.

A entrega técnica prioriza:

1. **Multi-tenant seguro** desde a fundação.
2. **Dashboard operacional acionável** como principal superfície de valor.
3. **Clientes, CRM simples, propostas, financeiro, cobranças, tarefas e alertas** como núcleo MVP.
4. **Operações críticas no backend**, com validação, RBAC, auditoria e idempotência.
5. **Firestore modelado por agregados operacionais**, sempre com `companyId`.
6. **Gateway de pagamento desacoplado**, usando `PaymentGatewayPort` e adapter inicial mock/sandbox.
7. **Ambientes separados**: development, staging e production.
8. **Testes e validação incremental** por fase, evitando expansão prematura para ERP.

O MVP deve responder diariamente à pergunta:

> **“O que preciso fazer hoje para vender, receber e manter meu caixa saudável?”**

---

## 2. Entendimento do objetivo

### 2.1 Objetivo real

Construir um SaaS que reduza carga mental administrativa de donos-operadores, assistentes administrativos e gestores de pequenos negócios, centralizando clientes, propostas, cobranças, contas, tarefas, alertas e previsibilidade simples de caixa.

### 2.2 Problema resolvido

Pequenos negócios perdem dinheiro, tempo e previsibilidade porque informações comerciais e financeiras ficam espalhadas em planilhas, WhatsApp, e-mail, banco e anotações. Isso gera:

- cobranças esquecidas;
- propostas paradas;
- contas sem baixa;
- baixa previsibilidade de caixa;
- retrabalho operacional;
- dificuldade para delegar com segurança.

### 2.3 Proposta de valor

> **Controle seu negócio sem virar especialista em ERP.**

### 2.4 Métrica norteadora

Proporção de ações críticas tratadas a partir do dashboard:

- cobranças vencidas cobradas;
- propostas retomadas;
- contas baixadas;
- tarefas concluídas;
- alertas adiados ou dispensados com motivo.

---

## 3. Premissas adotadas

### 3.1 Confirmadas pelos documentos-base

| ID | Premissa |
|---|---|
| PC-001 | O produto inicial é um copiloto financeiro-comercial, não um ERP completo. |
| PC-002 | O mercado inicial é o Brasil. |
| PC-003 | O usuário principal é o dono-operador de pequeno negócio. |
| PC-004 | O dashboard é a principal superfície de valor. |
| PC-005 | O MVP deve conter clientes, contatos, CRM simples, propostas, financeiro, cobranças, tarefas, alertas, relatórios básicos, multiusuário e auditoria. |
| PC-006 | O MVP não deve depender de WhatsApp integrado, emissão fiscal nativa, Open Finance, estoque, IA generativa complexa ou app mobile nativo. |
| PC-007 | A stack priorizada é Flutter Web, Firebase, Firestore, Node.js/Express TypeScript e Cloud Run. |
| PC-008 | Cobrança será feita por gateway externo abstraído, com Asaas como referência inicial. |
| PC-009 | Perfis básicos: admin, financeiro, comercial e leitura/gestor. |
| PC-010 | Exclusão física deve ser evitada para registros financeiros e entidades críticas. |

### 3.2 Assumidas para implementação

| ID | Premissa |
|---|---|
| PA-001 | O repositório será monorepo. |
| PA-002 | O backend será a fonte de verdade para operações críticas. |
| PA-003 | O frontend pode ler dados não críticos quando permitido por rules, mas mutações críticas passam pela API. |
| PA-004 | Firestore usará coleções top-level com campo `companyId`, para facilitar queries e índices no MVP. |
| PA-005 | O app terá uma empresa ativa por sessão no MVP. |
| PA-006 | Custom claims serão usados apenas para contexto mínimo, não como fonte única de autorização. |
| PA-007 | O gateway inicial terá adapter mock obrigatório e adapter Asaas opcional por ambiente. |
| PA-008 | O backend usará validação com Zod, logs com Pino e testes com Vitest/Supertest. |
| PA-009 | O Flutter usará Riverpod, go_router e estrutura por features. |
| PA-010 | Scripts de automação serão oferecidos em PowerShell e comandos equivalentes bash quando aplicável. |

### 3.3 Pendentes não bloqueadoras

| ID | Lacuna | Decisão padrão |
|---|---|---|
| PND-001 | Nicho-piloto exato | Serviços recorrentes, consultorias, agências e pequenos B2B. |
| PND-002 | Gateway definitivo | Manter interface `PaymentGatewayPort`; iniciar com mock e Asaas sandbox se confirmado. |
| PND-003 | Política jurídica/LGPD final | Minimização de dados, mascaramento em logs, consentimento/termos e revisão jurídica antes do piloto. |
| PND-004 | Importação de planilhas | Fora do MVP obrigatório; adicionar futuramente. |
| PND-005 | E-mail transacional fora do Firebase Auth | Implementar depois, se necessário para convites/notificações. |

---

## 4. Lacunas e perguntas bloqueadoras

Não há pergunta técnica bloqueadora para iniciar a implementação do MVP.

As decisões pendentes devem ser tratadas como configurações ou validações paralelas:

- provedor de pagamento final;
- política jurídica final;
- nicho-piloto;
- textos definitivos de termos, privacidade e comunicação.

---

## 5. Pesquisa e referências usadas

### 5.1 Referências internas

Foram consolidados os documentos enviados:

- `plano_tecnico_implementacao_copiloto_administrativo_mvp.md`;
- `especificacao_ux_ui_copiloto_administrativo_mvp.md`;
- `blueprint_mvp_copiloto_administrativo_saas.md`;
- `especificacao_funcional_copiloto_administrativo_saas.md`;
- `copiloto_administrativo_saas.md`.

### 5.2 Referências externas oficiais verificadas

- Firebase Security Rules e Firestore Rules para controle de acesso e validação de dados.
- Firebase Local Emulator Suite para testes locais e CI.
- Firestore Data Model para modelagem por documentos e coleções.
- Flutter Web deployment para build e publicação web.
- Firebase Hosting para hospedagem web e SPA.
- Cloud Run para execução de API Node.js conteinerizada e deploy revisionado.
- Asaas Webhooks e Payment Events para desenho de cobrança idempotente e atualização assíncrona de status.

---

## 6. Decisões técnicas justificadas

### 6.1 Monorepo

**Decisão:** usar monorepo com `apps/web`, `apps/api`, `packages/shared`, `infra/firebase`, `infra/scripts` e `docs`.

**Justificativa:** facilita rastreabilidade entre frontend, backend, regras Firebase, contratos compartilhados, testes e documentação.

**Risco:** crescimento do repositório exigir tooling mais forte.

**Mitigação:** manter fronteiras claras por app/package e CI separado por path quando necessário.

---

### 6.2 Backend como fonte de verdade para operações críticas

**Decisão:** criar/baixar contas, converter propostas, criar cobranças, processar webhooks, gerenciar membros e auditoria sempre via API.

**Justificativa:** reduz risco de inconsistência financeira, bypass de permissões e problemas multi-tenant.

**Risco:** mais chamadas HTTP e mais código backend.

**Mitigação:** permitir leitura direta controlada em Firestore para telas simples e manter API enxuta.

---

### 6.3 Firestore com coleções top-level e `companyId`

**Decisão:** coleções top-level com `companyId` obrigatório em documentos operacionais.

Exemplos:

- `clients`;
- `proposals`;
- `accounts_receivable`;
- `accounts_payable`;
- `charges`;
- `payments`;
- `tasks`;
- `alerts`;
- `audit_logs`.

**Justificativa:** facilita queries por empresa, dashboards agregados e evolução para relatórios.

**Risco:** rules e índices precisam ser rigorosos.

**Mitigação:** testes de rules e índice versionado.

---

### 6.4 RBAC no backend e rules como segunda barreira

**Decisão:** autorização principal no backend; Firestore Rules impedem leitura/escrita cross-tenant e acesso indevido direto.

**Justificativa:** Firebase Admin SDK ignora rules quando usado no backend; por isso o backend deve aplicar RBAC explicitamente.

**Risco:** duplicidade parcial de regras.

**Mitigação:** centralizar permissões em `packages/shared` e cobrir com testes.

---

### 6.5 Gateway de pagamento desacoplado

**Decisão:** criar `PaymentGatewayPort` e adapters `MockPaymentGatewayAdapter` e `AsaasPaymentGatewayAdapter`.

**Justificativa:** evita acoplamento prematuro ao provedor, permite testes e reduz risco de troca.

**Risco:** abstração incompleta.

**Mitigação:** modelar contrato mínimo realista: criar cobrança, consultar cobrança e validar/processar webhook.

---

### 6.6 Idempotência obrigatória em webhooks

**Decisão:** todo evento externo deve ser registrado em `payment_events` com chave única composta por `provider`, `externalEventId` e `companyId`.

**Justificativa:** eventos podem ser reenviados; pagamento duplicado é risco crítico.

**Risco:** provedor não enviar ID confiável.

**Mitigação:** fallback com hash seguro do payload normalizado + timestamp do evento + ID externo do pagamento.

---

### 6.7 Auditoria separada de logs técnicos

**Decisão:** `audit_logs` para ações de negócio; Cloud Logging/Pino para diagnóstico técnico.

**Justificativa:** auditoria precisa ser consultável e rastreável pelo negócio, sem depender de logs técnicos.

**Risco:** volume de auditoria.

**Mitigação:** registrar somente ações críticas no MVP e definir retenção.

---

## 7. Arquitetura

### 7.1 Visão geral

```text
[Usuário]
  -> [Flutter Web - Firebase Hosting]
  -> [Firebase Authentication]
  -> [Cloud Run API - Express/TypeScript]
       -> requestId
       -> auth token
       -> tenant resolver
       -> RBAC
       -> validation
       -> rate limit
       -> domain services
       -> audit
       -> error handler
       -> Firestore
       -> Storage
       -> Secret Manager
       -> Payment Gateway
       -> Cloud Logging/Error Reporting
```

### 7.2 Camadas backend

```text
apps/api/src
├── main.ts
├── app.ts
├── config
├── core
│   ├── errors
│   ├── http
│   ├── logging
│   ├── middlewares
│   ├── security
│   └── validation
├── modules
│   ├── account
│   ├── auth
│   ├── memberships
│   ├── clients
│   ├── crm
│   ├── proposals
│   ├── finance
│   ├── billing
│   ├── dashboard
│   ├── tasks
│   ├── reports
│   └── audit
└── tests
```

### 7.3 Camadas frontend

```text
apps/web/lib
├── main.dart
├── app.dart
├── core
│   ├── auth
│   ├── config
│   ├── errors
│   ├── http
│   ├── routing
│   └── theme
├── design_system
├── shared
└── features
    ├── auth
    ├── onboarding
    ├── dashboard
    ├── clients
    ├── pipeline
    ├── proposals
    ├── finance
    ├── billing
    ├── tasks
    ├── reports
    └── settings
```

---

## 8. Modelo de dados Firestore

### 8.1 Convenções gerais

Todo documento operacional deve conter:

```json
{
  "companyId": "cmp_123",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp",
  "createdBy": "uid",
  "updatedBy": "uid",
  "status": "active"
}
```

Campos sensíveis devem ser opcionais e minimizados:

- CPF/CNPJ somente quando necessário;
- telefone/e-mail apenas quando operacionalmente útil;
- logs sem payloads sensíveis.

### 8.2 Coleções

```text
companies
memberships
users_public_profiles
clients
client_contacts
opportunities
proposals
proposal_items
accounts_receivable
accounts_payable
charges
payments
payment_events
tasks
alerts
interactions
company_settings
gateway_integrations
audit_logs
outbox_events
```

### 8.3 Entidades essenciais

#### companies

```ts
type Company = {
  id: string;
  name: string;
  legalName?: string;
  document?: string;
  segment?: string;
  ownerUserId: string;
  status: 'active' | 'suspended' | 'deleted';
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
```

#### memberships

```ts
type Membership = {
  id: string;
  companyId: string;
  userId: string;
  role: 'admin' | 'finance' | 'commercial' | 'viewer';
  status: 'active' | 'invited' | 'disabled';
  invitedBy?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
```

#### clients

```ts
type Client = {
  id: string;
  companyId: string;
  type: 'person' | 'company' | 'unknown';
  name: string;
  document?: string;
  email?: string;
  phone?: string;
  notes?: string;
  tags?: string[];
  status: 'active' | 'inactive';
  createdAt: Timestamp;
  updatedAt: Timestamp;
  createdBy: string;
  updatedBy: string;
};
```

#### accounts_receivable

```ts
type AccountReceivable = {
  id: string;
  companyId: string;
  clientId?: string;
  proposalId?: string;
  description: string;
  amountCents: number;
  paidAmountCents: number;
  balanceCents: number;
  dueDate: string;
  status: 'open' | 'partial' | 'paid' | 'overdue' | 'cancelled';
  source: 'manual' | 'proposal' | 'charge';
  createdAt: Timestamp;
  updatedAt: Timestamp;
  createdBy: string;
  updatedBy: string;
};
```

#### charges

```ts
type Charge = {
  id: string;
  companyId: string;
  accountReceivableId: string;
  clientId?: string;
  provider: 'mock' | 'asaas';
  externalId?: string;
  paymentUrl?: string;
  amountCents: number;
  dueDate: string;
  status: 'draft' | 'created' | 'pending' | 'paid' | 'overdue' | 'cancelled' | 'failed';
  lastProviderEventId?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  createdBy: string;
  updatedBy: string;
};
```

#### audit_logs

```ts
type AuditLog = {
  id: string;
  companyId: string;
  userId: string;
  requestId: string;
  action: string;
  entityType: string;
  entityId: string;
  before?: Record<string, unknown>;
  after?: Record<string, unknown>;
  reason?: string;
  createdAt: Timestamp;
};
```

---

## 9. Permissões

### 9.1 Papéis

| Permissão | Admin | Financeiro | Comercial | Leitura/Gestor |
|---|---:|---:|---:|---:|
| Ver dashboard | Sim | Sim | Sim | Sim |
| Gerenciar empresa | Sim | Não | Não | Não |
| Gerenciar usuários | Sim | Não | Não | Não |
| Ver clientes | Sim | Sim | Sim | Sim |
| Editar clientes | Sim | Sim | Sim | Não |
| Ver pipeline | Sim | Sim | Sim | Sim |
| Editar pipeline | Sim | Não | Sim | Não |
| Criar propostas | Sim | Não | Sim | Não |
| Aprovar/converter proposta | Sim | Parcial | Sim | Não |
| Ver financeiro | Sim | Sim | Limitado | Sim |
| Editar contas | Sim | Sim | Não | Não |
| Registrar baixa | Sim | Sim | Não | Não |
| Criar cobrança | Sim | Sim | Não | Não |
| Ver relatórios | Sim | Sim | Sim limitado | Sim |
| Ver auditoria | Sim | Não | Não | Sim limitado |

### 9.2 Permissões internas sugeridas

```ts
export const permissions = {
  companyManage: ['admin'],
  userManage: ['admin'],
  clientRead: ['admin', 'finance', 'commercial', 'viewer'],
  clientWrite: ['admin', 'finance', 'commercial'],
  opportunityWrite: ['admin', 'commercial'],
  proposalWrite: ['admin', 'commercial'],
  financeRead: ['admin', 'finance', 'viewer'],
  financeWrite: ['admin', 'finance'],
  paymentRegister: ['admin', 'finance'],
  chargeCreate: ['admin', 'finance'],
  dashboardRead: ['admin', 'finance', 'commercial', 'viewer'],
  auditRead: ['admin', 'viewer'],
} as const;
```

---

## 10. Plano de implementação incremental

### F0 — Fundação técnica

**Objetivo:** criar monorepo, tooling, API base, Flutter base, Firebase emulators e CI inicial.

**Arquivos afetados:**

- `package.json`;
- `pnpm-workspace.yaml`;
- `apps/api/*`;
- `apps/web/*`;
- `infra/firebase/*`;
- `.github/workflows/ci.yml`;
- `docs/*`.

**Validação:**

- API responde `/health`;
- Flutter compila web;
- emuladores sobem;
- CI executa lint/test/build.

---

### F1 — Auth, empresa e RBAC

**Objetivo:** permitir login, criação de empresa, membership admin e autorização backend.

**Arquivos afetados:**

- `apps/api/src/modules/account`;
- `apps/api/src/modules/memberships`;
- `apps/api/src/core/middlewares/auth.ts`;
- `apps/api/src/core/security/rbac.ts`;
- `apps/web/lib/features/auth`;
- `apps/web/lib/features/onboarding`;
- `infra/firebase/firestore.rules`.

**Validação:**

- usuário cria empresa;
- membership admin é criado;
- usuário sem permissão recebe 403;
- teste impede acesso cross-tenant.

---

### F2 — Clientes e contatos

**Objetivo:** CRUD de clientes/contatos e histórico inicial.

**Arquivos afetados:**

- `apps/api/src/modules/clients`;
- `apps/web/lib/features/clients`;
- `infra/firebase/firestore.indexes.json`;
- testes unitários e integração.

**Validação:**

- criar, editar, listar e inativar cliente;
- contato vinculado ao cliente;
- usuário viewer não edita.

---

### F3 — CRM e propostas

**Objetivo:** oportunidades, pipeline, propostas, status e conversão inicial.

**Arquivos afetados:**

- `apps/api/src/modules/crm`;
- `apps/api/src/modules/proposals`;
- `apps/web/lib/features/pipeline`;
- `apps/web/lib/features/proposals`.

**Validação:**

- oportunidade muda estágio;
- proposta calcula total;
- proposta vencida não pode ser aceita sem revisão;
- proposta aceita gera conta a receber.

---

### F4 — Financeiro

**Objetivo:** contas a receber, contas a pagar, baixa total/parcial e caixa previsto.

**Arquivos afetados:**

- `apps/api/src/modules/finance`;
- `apps/web/lib/features/finance`.

**Validação:**

- baixa parcial atualiza saldo residual;
- baixa total marca como pago;
- vencimento aberto vira overdue;
- caixa previsto bate com massa de teste.

---

### F5 — Cobranças

**Objetivo:** gateway port, mock adapter, adapter Asaas opcional, link e webhook idempotente.

**Arquivos afetados:**

- `apps/api/src/modules/billing`;
- `apps/api/src/modules/billing/gateways`;
- `apps/web/lib/features/billing`;
- `apps/api/src/modules/billing/webhooks`.

**Validação:**

- cobrança mock gera link;
- webhook duplicado não duplica pagamento;
- falha do gateway mantém tentativa rastreável;
- mensagem copiável registra interação.

---

### F6 — Dashboard, alertas e tarefas

**Objetivo:** consolidar “atenção hoje”.

**Arquivos afetados:**

- `apps/api/src/modules/dashboard`;
- `apps/api/src/modules/tasks`;
- `apps/web/lib/features/dashboard`;
- `apps/web/lib/features/tasks`.

**Validação:**

- dashboard mostra cobranças vencidas, contas do dia, propostas paradas e tarefas;
- ações podem ser concluídas, adiadas ou dispensadas;
- criticidade ordena a lista.

---

### F7 — Relatórios, auditoria e configurações

**Objetivo:** relatórios básicos, configurações e auditoria consultável.

**Arquivos afetados:**

- `apps/api/src/modules/reports`;
- `apps/api/src/modules/audit`;
- `apps/web/lib/features/reports`;
- `apps/web/lib/features/settings`.

**Validação:**

- relatório de inadimplência;
- relatório de propostas;
- configuração de prazos;
- auditoria registra ações críticas.

---

### F8 — Hardening e piloto

**Objetivo:** preparar produção.

**Arquivos afetados:**

- CI/CD;
- security rules;
- indexes;
- docs;
- scripts de deploy;
- smoke tests.

**Validação:**

- deploy staging;
- smoke tests;
- revisão de logs sem dados sensíveis;
- rollback documentado;
- checklist LGPD mínimo revisado.

---

## 11. Árvore de arquivos proposta

```text
copiloto-administrativo/
├── README.md
├── package.json
├── pnpm-workspace.yaml
├── .editorconfig
├── .gitignore
├── .env.example
├── apps/
│   ├── api/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── Dockerfile
│   │   ├── vitest.config.ts
│   │   └── src/
│   │       ├── main.ts
│   │       ├── app.ts
│   │       ├── config/
│   │       │   └── env.ts
│   │       ├── core/
│   │       │   ├── errors/AppError.ts
│   │       │   ├── firebase/admin.ts
│   │       │   ├── http/asyncHandler.ts
│   │       │   ├── logging/logger.ts
│   │       │   ├── middlewares/auth.ts
│   │       │   ├── middlewares/errorHandler.ts
│   │       │   ├── middlewares/requestId.ts
│   │       │   ├── middlewares/requirePermission.ts
│   │       │   └── security/rbac.ts
│   │       ├── modules/
│   │       │   ├── health/
│   │       │   ├── account/
│   │       │   ├── clients/
│   │       │   ├── finance/
│   │       │   ├── billing/
│   │       │   ├── dashboard/
│   │       │   └── audit/
│   │       └── tests/
│   └── web/
│       ├── pubspec.yaml
│       ├── analysis_options.yaml
│       ├── firebase.json
│       └── lib/
│           ├── main.dart
│           ├── app.dart
│           ├── core/
│           ├── design_system/
│           └── features/
├── packages/
│   └── shared/
│       ├── package.json
│       ├── tsconfig.json
│       └── src/
│           ├── permissions.ts
│           ├── status.ts
│           └── schemas/
├── infra/
│   ├── firebase/
│   │   ├── firebase.json
│   │   ├── firestore.rules
│   │   ├── firestore.indexes.json
│   │   └── storage.rules
│   └── scripts/
│       ├── dev.ps1
│       ├── test.ps1
│       ├── deploy-staging.ps1
│       └── deploy-production.ps1
├── docs/
│   ├── architecture.md
│   ├── api.md
│   ├── firestore-model.md
│   ├── security.md
│   ├── testing.md
│   ├── deploy.md
│   └── runbook.md
└── .github/
    └── workflows/
        ├── ci.yml
        └── deploy-staging.yml
```

---

## 12. Arquivos criados, alterados ou removidos

Como esta entrega é um blueprint implementável e não recebeu um repositório existente, o status abaixo representa a criação inicial recomendada.

| Caminho | Status | Finalidade |
|---|---|---|
| `README.md` | Criar | Setup, comandos e visão geral. |
| `.env.example` | Criar | Variáveis de ambiente sem segredos. |
| `package.json` | Criar | Scripts globais do monorepo. |
| `pnpm-workspace.yaml` | Criar | Workspace Node. |
| `apps/api/*` | Criar | Backend Express/TypeScript. |
| `apps/web/*` | Criar | Frontend Flutter Web. |
| `packages/shared/*` | Criar | Contratos e permissões compartilhadas. |
| `infra/firebase/*` | Criar | Rules, indexes e config Firebase. |
| `infra/scripts/*` | Criar | Automação local/deploy. |
| `.github/workflows/*` | Criar | CI/CD. |
| `docs/*` | Criar | Documentação técnica. |

Nenhum arquivo deve ser removido nesta fase.

---

## 13. Conteúdo completo dos arquivos novos e essenciais

### 13.1 `package.json`

```json
{
  "name": "copiloto-administrativo",
  "private": true,
  "packageManager": "pnpm@9.15.0",
  "scripts": {
    "dev:api": "pnpm --filter @copiloto/api dev",
    "test": "pnpm -r test",
    "lint": "pnpm -r lint",
    "typecheck": "pnpm -r typecheck",
    "build:api": "pnpm --filter @copiloto/api build",
    "emulators": "firebase emulators:start --config infra/firebase/firebase.json",
    "ci": "pnpm lint && pnpm typecheck && pnpm test && pnpm build:api"
  },
  "devDependencies": {
    "typescript": "^5.8.0"
  }
}
```

### 13.2 `pnpm-workspace.yaml`

```yaml
packages:
  - "apps/api"
  - "packages/*"
```

### 13.3 `.env.example`

```bash
NODE_ENV=development
PORT=8080
GCP_PROJECT_ID=your-project-id
FIREBASE_PROJECT_ID=your-firebase-project-id
FIRESTORE_DATABASE_ID=(default)
CORS_ORIGINS=http://localhost:5000,http://localhost:3000

PAYMENT_GATEWAY_PROVIDER=mock
ASAAS_BASE_URL=https://sandbox.asaas.com/api/v3
ASAAS_API_KEY=replace-with-secret-manager-in-non-local
ASAAS_WEBHOOK_SECRET=replace-with-secret-manager-in-non-local

LOG_LEVEL=info
```

### 13.4 `apps/api/package.json`

```json
{
  "name": "@copiloto/api",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "main": "dist/main.js",
  "scripts": {
    "dev": "tsx watch src/main.ts",
    "build": "tsc -p tsconfig.json",
    "start": "node dist/main.js",
    "lint": "eslint \"src/**/*.ts\"",
    "typecheck": "tsc -p tsconfig.json --noEmit",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "express": "^4.19.2",
    "firebase-admin": "^12.7.0",
    "helmet": "^7.1.0",
    "pino": "^9.5.0",
    "pino-http": "^10.3.0",
    "zod": "^3.24.0"
  },
  "devDependencies": {
    "@types/cors": "^2.8.17",
    "@types/express": "^4.17.21",
    "@types/node": "^22.10.0",
    "eslint": "^9.17.0",
    "supertest": "^7.0.0",
    "tsx": "^4.19.0",
    "typescript": "^5.8.0",
    "vitest": "^2.1.0"
  }
}
```

### 13.5 `apps/api/src/main.ts`

```ts
import { createApp } from './app.js';
import { env } from './config/env.js';
import { logger } from './core/logging/logger.js';

const app = createApp();

app.listen(env.PORT, () => {
  logger.info({ port: env.PORT }, 'API started');
});
```

### 13.6 `apps/api/src/app.ts`

```ts
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { requestIdMiddleware } from './core/middlewares/requestId.js';
import { errorHandler } from './core/middlewares/errorHandler.js';
import { healthRouter } from './modules/health/health.routes.js';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: true, credentials: true }));
  app.use(express.json({ limit: '1mb' }));
  app.use(requestIdMiddleware);

  app.use('/health', healthRouter);

  app.use(errorHandler);

  return app;
}
```

### 13.7 `apps/api/src/config/env.ts`

```ts
import { z } from 'zod';

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'staging', 'production']).default('development'),
  PORT: z.coerce.number().default(8080),
  FIREBASE_PROJECT_ID: z.string().min(1),
  GCP_PROJECT_ID: z.string().min(1).optional(),
  PAYMENT_GATEWAY_PROVIDER: z.enum(['mock', 'asaas']).default('mock'),
  ASAAS_BASE_URL: z.string().url().optional(),
  ASAAS_API_KEY: z.string().optional(),
  ASAAS_WEBHOOK_SECRET: z.string().optional(),
  LOG_LEVEL: z.string().default('info')
});

export const env = EnvSchema.parse(process.env);
```

### 13.8 `apps/api/src/core/logging/logger.ts`

```ts
import pino from 'pino';
import { env } from '../../config/env.js';

export const logger = pino({
  level: env.LOG_LEVEL,
  redact: {
    paths: [
      'req.headers.authorization',
      'authorization',
      '*.document',
      '*.cpf',
      '*.cnpj',
      '*.email',
      '*.phone',
      '*.apiKey',
      '*.token'
    ],
    censor: '[REDACTED]'
  }
});
```

### 13.9 `apps/api/src/core/errors/AppError.ts`

```ts
export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly code: string = 'APP_ERROR',
    public readonly details?: unknown
  ) {
    super(message);
  }
}
```

### 13.10 `apps/api/src/core/middlewares/requestId.ts`

```ts
import type { NextFunction, Request, Response } from 'express';
import crypto from 'node:crypto';

declare global {
  namespace Express {
    interface Request {
      requestId: string;
    }
  }
}

export function requestIdMiddleware(req: Request, res: Response, next: NextFunction) {
  req.requestId = String(req.header('x-request-id') || crypto.randomUUID());
  res.setHeader('x-request-id', req.requestId);
  next();
}
```

### 13.11 `apps/api/src/core/middlewares/errorHandler.ts`

```ts
import type { ErrorRequestHandler } from 'express';
import { AppError } from '../errors/AppError.js';
import { logger } from '../logging/logger.js';

export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  if (err instanceof AppError) {
    logger.warn(
      { requestId: req.requestId, code: err.code, details: err.details },
      err.message
    );

    return res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        requestId: req.requestId
      }
    });
  }

  logger.error({ requestId: req.requestId, err }, 'Unhandled error');

  return res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Erro inesperado. Tente novamente ou informe o suporte.',
      requestId: req.requestId
    }
  });
};
```

### 13.12 `apps/api/src/core/firebase/admin.ts`

```ts
import admin from 'firebase-admin';
import { env } from '../../config/env.js';

export function getFirebaseAdminApp() {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  return admin.initializeApp({
    projectId: env.FIREBASE_PROJECT_ID
  });
}

export const firebaseAdmin = getFirebaseAdminApp();
export const firestore = firebaseAdmin.firestore();
export const auth = firebaseAdmin.auth();
```

### 13.13 `apps/api/src/core/security/rbac.ts`

```ts
export type Role = 'admin' | 'finance' | 'commercial' | 'viewer';

export type Permission =
  | 'company:manage'
  | 'users:manage'
  | 'clients:read'
  | 'clients:write'
  | 'opportunities:write'
  | 'proposals:write'
  | 'finance:read'
  | 'finance:write'
  | 'payments:register'
  | 'charges:create'
  | 'dashboard:read'
  | 'audit:read';

const rolePermissions: Record<Role, Permission[]> = {
  admin: [
    'company:manage',
    'users:manage',
    'clients:read',
    'clients:write',
    'opportunities:write',
    'proposals:write',
    'finance:read',
    'finance:write',
    'payments:register',
    'charges:create',
    'dashboard:read',
    'audit:read'
  ],
  finance: [
    'clients:read',
    'clients:write',
    'finance:read',
    'finance:write',
    'payments:register',
    'charges:create',
    'dashboard:read'
  ],
  commercial: [
    'clients:read',
    'clients:write',
    'opportunities:write',
    'proposals:write',
    'dashboard:read'
  ],
  viewer: [
    'clients:read',
    'finance:read',
    'dashboard:read',
    'audit:read'
  ]
};

export function hasPermission(role: Role, permission: Permission): boolean {
  return rolePermissions[role]?.includes(permission) ?? false;
}
```

### 13.14 `apps/api/src/modules/health/health.routes.ts`

```ts
import { Router } from 'express';

export const healthRouter = Router();

healthRouter.get('/', (req, res) => {
  res.json({
    ok: true,
    service: 'copiloto-api',
    requestId: req.requestId
  });
});
```

### 13.15 `apps/api/src/modules/billing/gateways/PaymentGatewayPort.ts`

```ts
export type CreateChargeInput = {
  companyId: string;
  accountReceivableId: string;
  clientName: string;
  clientEmail?: string;
  amountCents: number;
  dueDate: string;
  description: string;
};

export type CreateChargeOutput = {
  provider: 'mock' | 'asaas';
  externalId: string;
  paymentUrl: string;
  status: 'created' | 'pending' | 'failed';
  raw?: unknown;
};

export type NormalizedPaymentEvent = {
  provider: 'mock' | 'asaas';
  externalEventId: string;
  externalChargeId: string;
  status: 'pending' | 'paid' | 'overdue' | 'cancelled' | 'failed';
  paidAmountCents?: number;
  occurredAt: string;
  raw: unknown;
};

export interface PaymentGatewayPort {
  createCharge(input: CreateChargeInput): Promise<CreateChargeOutput>;
  normalizeWebhook(headers: Record<string, string | string[] | undefined>, body: unknown): Promise<NormalizedPaymentEvent>;
}
```

### 13.16 `apps/api/src/modules/billing/gateways/MockPaymentGatewayAdapter.ts`

```ts
import crypto from 'node:crypto';
import type {
  CreateChargeInput,
  CreateChargeOutput,
  NormalizedPaymentEvent,
  PaymentGatewayPort
} from './PaymentGatewayPort.js';

export class MockPaymentGatewayAdapter implements PaymentGatewayPort {
  async createCharge(input: CreateChargeInput): Promise<CreateChargeOutput> {
    const externalId = `mock_${crypto.randomUUID()}`;

    return {
      provider: 'mock',
      externalId,
      paymentUrl: `https://pay.example.test/${externalId}`,
      status: 'created',
      raw: {
        accountReceivableId: input.accountReceivableId
      }
    };
  }

  async normalizeWebhook(
    _headers: Record<string, string | string[] | undefined>,
    body: unknown
  ): Promise<NormalizedPaymentEvent> {
    const event = body as Record<string, any>;

    return {
      provider: 'mock',
      externalEventId: String(event.id),
      externalChargeId: String(event.chargeId),
      status: event.status,
      paidAmountCents: event.paidAmountCents,
      occurredAt: event.occurredAt ?? new Date().toISOString(),
      raw: event
    };
  }
}
```

### 13.17 `infra/firebase/firebase.json`

```json
{
  "firestore": {
    "rules": "firestore.rules",
    "indexes": "firestore.indexes.json"
  },
  "storage": {
    "rules": "storage.rules"
  },
  "hosting": {
    "public": "../../apps/web/build/web",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  },
  "emulators": {
    "auth": {
      "port": 9099
    },
    "firestore": {
      "port": 8081
    },
    "storage": {
      "port": 9199
    },
    "hosting": {
      "port": 5000
    },
    "ui": {
      "enabled": true,
      "port": 4000
    }
  }
}
```

### 13.18 `infra/firebase/firestore.rules`

```js
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    function signedIn() {
      return request.auth != null;
    }

    function isMembership(companyId) {
      return signedIn()
        && exists(/databases/$(database)/documents/memberships/$(companyId + "_" + request.auth.uid))
        && get(/databases/$(database)/documents/memberships/$(companyId + "_" + request.auth.uid)).data.status == "active";
    }

    function role(companyId) {
      return get(/databases/$(database)/documents/memberships/$(companyId + "_" + request.auth.uid)).data.role;
    }

    function hasAnyRole(companyId, allowedRoles) {
      return isMembership(companyId) && role(companyId) in allowedRoles;
    }

    function sameCompany(companyId) {
      return resource.data.companyId == companyId;
    }

    function newSameCompany(companyId) {
      return request.resource.data.companyId == companyId;
    }

    match /companies/{companyId} {
      allow read: if isMembership(companyId);
      allow create: if signedIn();
      allow update: if hasAnyRole(companyId, ["admin"]);
      allow delete: if false;
    }

    match /memberships/{membershipId} {
      allow read: if signedIn() && resource.data.userId == request.auth.uid
        || (signedIn() && isMembership(resource.data.companyId));
      allow create, update: if signedIn()
        && hasAnyRole(request.resource.data.companyId, ["admin"]);
      allow delete: if false;
    }

    match /clients/{clientId} {
      allow read: if isMembership(resource.data.companyId);
      allow create: if hasAnyRole(request.resource.data.companyId, ["admin", "finance", "commercial"])
        && newSameCompany(request.resource.data.companyId);
      allow update: if hasAnyRole(resource.data.companyId, ["admin", "finance", "commercial"])
        && request.resource.data.companyId == resource.data.companyId;
      allow delete: if false;
    }

    match /client_contacts/{contactId} {
      allow read: if isMembership(resource.data.companyId);
      allow create: if hasAnyRole(request.resource.data.companyId, ["admin", "finance", "commercial"]);
      allow update: if hasAnyRole(resource.data.companyId, ["admin", "finance", "commercial"])
        && request.resource.data.companyId == resource.data.companyId;
      allow delete: if false;
    }

    match /opportunities/{id} {
      allow read: if isMembership(resource.data.companyId);
      allow create: if hasAnyRole(request.resource.data.companyId, ["admin", "commercial"]);
      allow update: if hasAnyRole(resource.data.companyId, ["admin", "commercial"])
        && request.resource.data.companyId == resource.data.companyId;
      allow delete: if false;
    }

    match /proposals/{id} {
      allow read: if isMembership(resource.data.companyId);
      allow create: if hasAnyRole(request.resource.data.companyId, ["admin", "commercial"]);
      allow update: if hasAnyRole(resource.data.companyId, ["admin", "commercial"])
        && request.resource.data.companyId == resource.data.companyId;
      allow delete: if false;
    }

    match /accounts_receivable/{id} {
      allow read: if hasAnyRole(resource.data.companyId, ["admin", "finance", "viewer"]);
      allow create, update: if false;
      allow delete: if false;
    }

    match /accounts_payable/{id} {
      allow read: if hasAnyRole(resource.data.companyId, ["admin", "finance", "viewer"]);
      allow create, update: if false;
      allow delete: if false;
    }

    match /charges/{id} {
      allow read: if hasAnyRole(resource.data.companyId, ["admin", "finance", "viewer"]);
      allow create, update, delete: if false;
    }

    match /payments/{id} {
      allow read: if hasAnyRole(resource.data.companyId, ["admin", "finance", "viewer"]);
      allow create, update, delete: if false;
    }

    match /tasks/{id} {
      allow read: if isMembership(resource.data.companyId);
      allow create: if hasAnyRole(request.resource.data.companyId, ["admin", "finance", "commercial"]);
      allow update: if hasAnyRole(resource.data.companyId, ["admin", "finance", "commercial"])
        && request.resource.data.companyId == resource.data.companyId;
      allow delete: if false;
    }

    match /alerts/{id} {
      allow read: if isMembership(resource.data.companyId);
      allow create, update, delete: if false;
    }

    match /audit_logs/{id} {
      allow read: if hasAnyRole(resource.data.companyId, ["admin", "viewer"]);
      allow create, update, delete: if false;
    }

    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

### 13.19 `infra/firebase/firestore.indexes.json`

```json
{
  "indexes": [
    {
      "collectionGroup": "clients",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "companyId", "order": "ASCENDING" },
        { "fieldPath": "status", "order": "ASCENDING" },
        { "fieldPath": "name", "order": "ASCENDING" }
      ]
    },
    {
      "collectionGroup": "accounts_receivable",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "companyId", "order": "ASCENDING" },
        { "fieldPath": "status", "order": "ASCENDING" },
        { "fieldPath": "dueDate", "order": "ASCENDING" }
      ]
    },
    {
      "collectionGroup": "charges",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "companyId", "order": "ASCENDING" },
        { "fieldPath": "status", "order": "ASCENDING" },
        { "fieldPath": "dueDate", "order": "ASCENDING" }
      ]
    },
    {
      "collectionGroup": "tasks",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "companyId", "order": "ASCENDING" },
        { "fieldPath": "status", "order": "ASCENDING" },
        { "fieldPath": "dueDate", "order": "ASCENDING" }
      ]
    }
  ],
  "fieldOverrides": []
}
```

### 13.20 `infra/firebase/storage.rules`

```js
rules_version = '2';

service firebase.storage {
  match /b/{bucket}/o {
    function signedIn() {
      return request.auth != null;
    }

    function isCompanyPath(companyId) {
      return signedIn() && request.auth.token.companyIds != null && companyId in request.auth.token.companyIds;
    }

    match /companies/{companyId}/{allPaths=**} {
      allow read: if isCompanyPath(companyId);
      allow write: if isCompanyPath(companyId)
        && request.resource.size < 10 * 1024 * 1024;
    }

    match /{allPaths=**} {
      allow read, write: if false;
    }
  }
}
```

### 13.21 `apps/api/Dockerfile`

```dockerfile
FROM node:22-slim AS base
WORKDIR /app
RUN corepack enable

FROM base AS deps
COPY package.json pnpm-workspace.yaml ./
COPY apps/api/package.json apps/api/package.json
COPY packages/shared/package.json packages/shared/package.json
RUN pnpm install --frozen-lockfile

FROM deps AS build
COPY . .
RUN pnpm --filter @copiloto/api build

FROM node:22-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN corepack enable
COPY --from=build /app/package.json /app/pnpm-workspace.yaml ./
COPY --from=build /app/apps/api/package.json apps/api/package.json
COPY --from=build /app/apps/api/dist apps/api/dist
COPY --from=deps /app/node_modules node_modules
EXPOSE 8080
CMD ["node", "apps/api/dist/main.js"]
```

### 13.22 `.github/workflows/ci.yml`

```yaml
name: CI

on:
  pull_request:
  push:
    branches:
      - main

jobs:
  api:
    name: API checks
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: "22"

      - name: Enable corepack
        run: corepack enable

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Lint
        run: pnpm -r lint

      - name: Typecheck
        run: pnpm -r typecheck

      - name: Test
        run: pnpm -r test

      - name: Build API
        run: pnpm build:api

  flutter:
    name: Flutter web build
    runs-on: ubuntu-latest

    defaults:
      run:
        working-directory: apps/web

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Flutter
        uses: subosito/flutter-action@v2
        with:
          channel: stable

      - name: Pub get
        run: flutter pub get

      - name: Analyze
        run: flutter analyze

      - name: Test
        run: flutter test

      - name: Build web
        run: flutter build web --release
```

### 13.23 `infra/scripts/dev.ps1`

```powershell
$ErrorActionPreference = "Stop"

Write-Host "Starting Firebase emulators..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "firebase emulators:start --config infra/firebase/firebase.json"

Write-Host "Starting API..."
pnpm dev:api
```

### 13.24 `infra/scripts/deploy-staging.ps1`

```powershell
$ErrorActionPreference = "Stop"

param(
  [Parameter(Mandatory=$true)]
  [string]$ProjectId,

  [string]$Region = "southamerica-east1"
)

pnpm ci

gcloud config set project $ProjectId

gcloud run deploy copiloto-api-staging `
  --source apps/api `
  --region $Region `
  --allow-unauthenticated `
  --set-env-vars NODE_ENV=staging,FIREBASE_PROJECT_ID=$ProjectId,PAYMENT_GATEWAY_PROVIDER=mock

firebase deploy `
  --project $ProjectId `
  --config infra/firebase/firebase.json `
  --only firestore:rules,firestore:indexes,storage,hosting
```

---

## 14. Contratos de API mínimos

### 14.1 Padrões

Base URL:

```text
/api/v1
```

Headers:

```http
Authorization: Bearer <firebase-id-token>
x-company-id: <companyId>
x-request-id: <uuid-opcional>
```

Erros:

```json
{
  "error": {
    "code": "FORBIDDEN",
    "message": "Você não tem permissão para executar esta ação.",
    "requestId": "req_123"
  }
}
```

### 14.2 Endpoints essenciais

#### Health

```http
GET /health
```

#### Conta e empresa

```http
POST /api/v1/companies
GET /api/v1/companies/current
PATCH /api/v1/companies/:companyId
```

#### Clientes

```http
GET /api/v1/clients
POST /api/v1/clients
GET /api/v1/clients/:clientId
PATCH /api/v1/clients/:clientId
POST /api/v1/clients/:clientId/inactivate
```

#### Contatos

```http
POST /api/v1/clients/:clientId/contacts
PATCH /api/v1/clients/:clientId/contacts/:contactId
```

#### Propostas

```http
GET /api/v1/proposals
POST /api/v1/proposals
GET /api/v1/proposals/:proposalId
PATCH /api/v1/proposals/:proposalId
POST /api/v1/proposals/:proposalId/send
POST /api/v1/proposals/:proposalId/accept
POST /api/v1/proposals/:proposalId/reject
POST /api/v1/proposals/:proposalId/convert-to-receivable
```

#### Financeiro

```http
GET /api/v1/finance/receivables
POST /api/v1/finance/receivables
PATCH /api/v1/finance/receivables/:id
POST /api/v1/finance/receivables/:id/payments

GET /api/v1/finance/payables
POST /api/v1/finance/payables
PATCH /api/v1/finance/payables/:id
POST /api/v1/finance/payables/:id/payments

GET /api/v1/finance/cash-forecast
```

#### Cobranças

```http
POST /api/v1/billing/charges
GET /api/v1/billing/charges
GET /api/v1/billing/charges/:chargeId
POST /api/v1/billing/charges/:chargeId/copy-message
POST /api/v1/webhooks/billing/:provider
```

#### Dashboard

```http
GET /api/v1/dashboard/today
```

---

## 15. Regras de negócio críticas

### 15.1 Multi-tenant

1. Todo documento operacional deve possuir `companyId`.
2. Todo request autenticado deve resolver `userId`, `companyId` e `membership`.
3. Usuário só acessa empresas onde possui membership ativa.
4. Cross-tenant deve retornar 403 ou 404 seguro, sem vazar existência de entidade.

### 15.2 Propostas

1. Proposta deve ter cliente, itens, valor total e validade.
2. Proposta vencida não pode ser aceita sem revisão/nova versão.
3. Status permitidos: `draft`, `sent`, `accepted`, `rejected`, `expired`, `cancelled`.
4. Transições inválidas devem retornar 409.
5. Proposta aceita pode gerar conta a receber uma única vez.

### 15.3 Financeiro

1. Conta vencida com saldo em aberto é `overdue`.
2. Pagamento parcial mantém saldo residual.
3. Pagamento total marca conta como `paid`.
4. Valor de pagamento não pode exceder saldo, salvo ajuste administrativo explícito e auditado.
5. Exclusão física é proibida para contas e pagamentos.
6. Cancelamento deve preservar histórico e auditoria.

### 15.4 Cobranças

1. Cobrança deve estar vinculada a conta a receber.
2. Gateway não pode ser chamado sem validação de permissão.
3. Webhook precisa ser idempotente.
4. Status confirmado pelo gateway prevalece sobre edição manual, exceto ajuste administrativo auditado.
5. Falha de gateway não deve apagar conta a receber.
6. Mensagem copiável deve registrar interação quando usuário confirmar cópia/envio.

### 15.5 Dashboard

Dashboard deve priorizar:

1. Cobranças vencidas sem ação recente.
2. Contas a receber vencidas.
3. Contas a pagar vencendo hoje ou atrasadas.
4. Propostas paradas ou perto do vencimento.
5. Tarefas vencidas ou do dia.
6. Risco de caixa negativo no período.

---

## 16. Testes criados ou atualizados

### 16.1 Testes unitários backend

| Arquivo | Objetivo |
|---|---|
| `apps/api/src/core/security/rbac.test.ts` | Validar matriz de permissões. |
| `apps/api/src/modules/finance/finance-status.test.ts` | Validar status `open`, `partial`, `paid`, `overdue`, `cancelled`. |
| `apps/api/src/modules/proposals/proposal-status.test.ts` | Validar transições de proposta. |
| `apps/api/src/modules/billing/webhook-idempotency.test.ts` | Garantir que evento duplicado não duplica pagamento. |
| `apps/api/src/modules/dashboard/dashboard-priority.test.ts` | Validar ordenação de atenção hoje. |

### 16.2 Testes de integração backend

| Arquivo | Objetivo |
|---|---|
| `apps/api/src/tests/clients.integration.test.ts` | Criar/listar/editar/inativar cliente com RBAC. |
| `apps/api/src/tests/finance.integration.test.ts` | Criar conta, baixar parcial e total. |
| `apps/api/src/tests/billing.integration.test.ts` | Criar cobrança mock e processar webhook. |
| `apps/api/src/tests/tenant-isolation.integration.test.ts` | Impedir acesso cross-tenant. |

### 16.3 Testes Firebase Rules

| Arquivo | Objetivo |
|---|---|
| `infra/firebase/tests/firestore.rules.test.ts` | Validar leitura por membership e bloqueio cross-tenant. |
| `infra/firebase/tests/storage.rules.test.ts` | Validar acesso a arquivos por empresa. |

### 16.4 Testes Flutter

| Arquivo | Objetivo |
|---|---|
| `apps/web/test/features/dashboard/dashboard_page_test.dart` | Renderizar cards de atenção hoje. |
| `apps/web/test/features/clients/client_form_test.dart` | Validar formulário de cliente. |
| `apps/web/test/features/finance/payment_dialog_test.dart` | Validar registro de baixa. |

### 16.5 E2E/smoke

| Fluxo | Resultado esperado |
|---|---|
| Criar conta → empresa → cliente → cobrança mock | Dashboard mostra ação/cobrança. |
| Criar proposta → aceitar → converter | Conta a receber criada. |
| Registrar baixa parcial | Conta fica parcial e saldo residual correto. |
| Usuário viewer tenta baixa | API retorna 403. |
| Webhook duplicado | Apenas um pagamento registrado. |

---

## 17. Comandos

### 17.1 Pré-requisitos

```bash
node --version
pnpm --version
firebase --version
gcloud --version
flutter --version
java --version
```

Versões recomendadas:

- Node.js 22 LTS;
- pnpm 9+;
- Firebase CLI atual;
- Google Cloud CLI atual;
- Flutter stable;
- Java JDK 11+ para Firebase Emulator Suite.

### 17.2 Instalação

```bash
corepack enable
pnpm install
cd apps/web
flutter pub get
cd ../..
```

### 17.3 Configuração local

```bash
cp .env.example .env
firebase login
gcloud auth login
gcloud config set project <PROJECT_ID>
```

### 17.4 Emuladores

```bash
firebase emulators:start --config infra/firebase/firebase.json
```

### 17.5 API local

```bash
pnpm dev:api
```

### 17.6 Flutter Web local

```bash
cd apps/web
flutter run -d chrome
```

### 17.7 Testes

```bash
pnpm test
cd apps/web
flutter test
```

### 17.8 Lint e typecheck

```bash
pnpm lint
pnpm typecheck
cd apps/web
flutter analyze
```

### 17.9 Build

```bash
pnpm build:api
cd apps/web
flutter build web --release
```

### 17.10 Deploy staging

```powershell
.\infra\scripts\deploy-staging.ps1 -ProjectId "<PROJECT_ID>" -Region "southamerica-east1"
```

### 17.11 Deploy manual Cloud Run

```bash
gcloud run deploy copiloto-api-staging \
  --source apps/api \
  --region southamerica-east1 \
  --allow-unauthenticated \
  --set-env-vars NODE_ENV=staging,FIREBASE_PROJECT_ID=<PROJECT_ID>,PAYMENT_GATEWAY_PROVIDER=mock
```

### 17.12 Deploy Firebase

```bash
firebase deploy \
  --project <PROJECT_ID> \
  --config infra/firebase/firebase.json \
  --only firestore:rules,firestore:indexes,storage,hosting
```

### 17.13 Rollback Cloud Run

```bash
gcloud run revisions list \
  --service copiloto-api-production \
  --region southamerica-east1

gcloud run services update-traffic copiloto-api-production \
  --to-revisions <REVISION_NAME>=100 \
  --region southamerica-east1
```

---

## 18. Checklist de validação

### Fundação

- [ ] Monorepo criado.
- [ ] API `/health` responde com `requestId`.
- [ ] Flutter Web executa localmente.
- [ ] Firebase emulators sobem.
- [ ] CI executa lint, typecheck, testes e build.
- [ ] `.env.example` não contém segredos reais.

### Segurança

- [ ] Toda entidade operacional possui `companyId`.
- [ ] Backend valida Firebase ID token.
- [ ] Membership ativa é obrigatória.
- [ ] RBAC bloqueia ação indevida.
- [ ] Firestore Rules bloqueiam cross-tenant.
- [ ] Storage Rules isolam arquivos por empresa.
- [ ] Logs redigem token, documento, telefone e e-mail.
- [ ] Webhook tem idempotência.
- [ ] Auditoria registra ações críticas.

### Produto

- [ ] Usuário cria empresa.
- [ ] Admin convida/gerencia usuário.
- [ ] Cliente é criado/editado/inativado.
- [ ] Oportunidade muda de estágio.
- [ ] Proposta é criada/enviada/aceita/convertida.
- [ ] Conta a receber aceita baixa parcial/total.
- [ ] Cobrança mock gera link.
- [ ] Dashboard mostra atenção hoje.
- [ ] Tarefa pode ser concluída, adiada ou dispensada.
- [ ] Relatórios básicos carregam.

### Produção

- [ ] Staging separado de production.
- [ ] Secret Manager usado para chaves reais.
- [ ] Cloud Run com revisão e rollback.
- [ ] Firebase Hosting publicado.
- [ ] Índices aplicados.
- [ ] Smoke tests pós-deploy.
- [ ] Política LGPD revisada antes do piloto real.

---

## 19. Riscos e mitigação

| Risco | Impacto | Mitigação |
|---|---|---|
| Escopo virar ERP | Alto | Roadmap travado no JTBD “o que fazer hoje”. |
| Inconsistência financeira | Alto | Operações críticas no backend, transações e testes. |
| Acesso cross-tenant | Crítico | `companyId`, memberships, RBAC, rules e testes. |
| Webhook duplicado | Alto | Idempotência em `payment_events`. |
| Gateway indisponível | Médio | Baixa manual auditada e retry controlado. |
| Dados pessoais em logs | Alto | Redaction no logger e revisão de payloads. |
| Baixa adoção por complexidade | Alto | UX orientada a ações, poucos campos obrigatórios e estados vazios educativos. |
| Lock-in Firebase | Médio | Separar domínio, serviços e adapters. |
| Relatórios complexos no Firestore | Médio | MVP com relatórios sintéticos; BigQuery/export futuro se necessário. |
| LGPD insuficiente | Alto | Minimização, termos, retenção, anonimização e revisão jurídica. |

---

## 20. Limitações conhecidas

1. O MVP não cobre emissão fiscal.
2. O MVP não tem WhatsApp integrado; usa mensagem copiável.
3. O MVP não cobre Open Finance.
4. O MVP não tem app mobile nativo.
5. Relatórios são operacionais e básicos.
6. Importação de planilhas fica fora do escopo inicial.
7. O adapter Asaas precisa ser finalizado conforme credenciais, eventos e contrato vigente do provedor.
8. Firestore pode exigir revisão de índices conforme volume real do piloto.
9. Storage Rules com custom claims `companyIds` exigem atualização correta dos claims ou alternativa via backend.

---

## 21. Próximas melhorias priorizadas

1. Importação CSV de clientes e contas.
2. Templates de proposta.
3. Integração WhatsApp Business ou deep link controlado.
4. E-mail transacional para convites, propostas e cobranças.
5. Conciliação bancária.
6. Emissão fiscal via API especializada.
7. Relatórios exportáveis.
8. Analytics de ativação e retenção.
9. Permissões avançadas.
10. Jobs agendados para geração automática de alertas.
11. Outbox/event-driven para integrações resilientes.
12. Observabilidade com alertas de erro e métricas de negócio.

---

## 22. Conclusão

A especificação está pronta para iniciar a implementação em incrementos pequenos, começando por fundação técnica, autenticação, empresa, RBAC e isolamento multi-tenant.

A prioridade absoluta deve ser preservar:

1. segurança por empresa;
2. consistência financeira;
3. rastreabilidade;
4. dashboard acionável;
5. simplicidade operacional.

A primeira entrega verificável deve ser:

> usuário autenticado cria empresa, cadastra cliente, cria uma conta/cobrança mock e vê a ação correspondente no dashboard, com RBAC, auditoria e isolamento multi-tenant funcionando.
