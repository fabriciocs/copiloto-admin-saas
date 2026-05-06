# Pacote de Execução para Codex — Copiloto Administrativo SaaS

**Data:** 2026-05-06  
**Status:** GO para implementação com ressalvas controladas.  
**Produção pública:** NO-GO até validações críticas.

## 1. Decisão de execução

A implementação deve começar pela fundação segura do SaaS: monorepo, ambientes, autenticação, tenant, memberships, RBAC, Firestore/Storage Rules, auditoria e CI/CD. Somente depois devem entrar os módulos operacionais, financeiros, cobrança e dashboard.

## 2. Ordem recomendada

1. Repositório, padrões e CI.
2. Ambientes e secrets.
3. Autenticação, tenant e memberships.
4. RBAC e regras Firebase.
5. Auditoria e logs seguros.
6. Clientes e contatos.
7. CRM e propostas.
8. Financeiro.
9. Cobranças e webhooks.
10. Dashboard e relatórios.
11. QA, backup/restore, runbook e checklist de release.

## 3. Backlog P0

| ID | Épico | Objetivo |
|---|---|---|
| EP01 | Fundação | Criar monorepo, scripts, padrões e pipeline base. |
| EP02 | Ambientes | Separar development, staging e production com secrets seguros. |
| EP03 | Autenticação | Implementar Firebase Auth integrado à API. |
| EP04 | Tenant | Garantir companyId e memberships como base multi-tenant. |
| EP05 | RBAC | Implementar papéis admin, financeiro, comercial e leitura/gestor. |
| EP06 | Auditoria | Registrar eventos críticos funcionais. |
| EP10 | Financeiro | Implementar contas e baixas com consistência. |
| EP11 | Cobranças | Implementar PaymentGatewayPort e mock/sandbox. |
| EP12 | Webhooks | Garantir idempotência e rastreabilidade de eventos. |
| EP15 | QA/Release | Testes críticos, backup/restore e runbook. |

## 4. Prompts iniciais para Codex

### Prompt 1 — Bootstrap do monorepo

Implemente a estrutura inicial do monorepo para o Copiloto Administrativo SaaS com `apps/web` em Flutter Web, `apps/api` em Node.js/Express/TypeScript, `packages/shared`, `infra/firebase` e `docs`. Não implemente regras de negócio ainda. Configure scripts de lint, typecheck, test e build. Preserve separação por ambiente e não versione segredos.

### Prompt 2 — Auth, tenant e RBAC

Implemente autenticação Firebase no backend com validação de ID token, resolução de `companyId` ativo, membership e RBAC por papéis `admin`, `financeiro`, `comercial` e `leitura_gestor`. Toda rota crítica deve validar tenant e papel no backend. Adicione testes de acesso permitido, negado, usuário sem membership e tentativa cross-tenant.

### Prompt 3 — Rules Firebase

Crie Firestore Rules e Storage Rules para isolamento multi-tenant por `companyId`. Use rules como segunda barreira, não como única autorização. Inclua testes no Firebase Emulator Suite cobrindo leitura/escrita permitida, negada e acesso cruzado.

### Prompt 4 — Auditoria

Implemente domínio de auditoria funcional separado de logs técnicos. Registre `actorId`, `companyId`, `action`, `entityType`, `entityId`, `before/after` seguro quando aplicável, `requestId` e `timestamp`. Não grave CPF/CNPJ, token, e-mail completo, telefone completo ou payload sensível nos logs.

### Prompt 5 — Financeiro

Implemente contas a receber e a pagar com status controlados, baixa total/parcial, cancelamento seguro e auditoria. Backend deve ser fonte de verdade. Não permita baixa acima do saldo, alteração cross-tenant nem exclusão física de registros financeiros críticos.

### Prompt 6 — Cobrança

Implemente `PaymentGatewayPort` com `MockPaymentGatewayAdapter`. Crie cobrança a partir de conta a receber, retornando link e status inicial. Implemente webhook idempotente por `externalEventId` e `payment_events`. Não acople a UI a um provedor específico.

## 5. Checklist obrigatório antes de produção pública

- Pipeline CI/CD verde.
- Testes cross-tenant em API, Firestore Rules e Storage Rules.
- Matriz RBAC congelada.
- Gateway real escolhido e sandbox validado.
- Webhook idempotente testado.
- Revisão LGPD concluída.
- Logs sem dados sensíveis.
- Backup/restore executado.
- Runbook e rollback documentados.
- Smoke test staging aprovado.
