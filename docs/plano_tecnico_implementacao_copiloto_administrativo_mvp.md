# PLANO TÉCNICO DE IMPLEMENTAÇÃO

## 1. Resumo executivo

Será construído o MVP do **Copiloto Administrativo SaaS**, uma aplicação web responsiva para pequenos negócios brasileiros que centraliza clientes, contatos, pipeline comercial, propostas, contas a pagar, contas a receber, cobranças, tarefas, alertas, relatórios básicos, permissões e auditoria.

O objetivo do MVP é responder diariamente à pergunta: **“O que preciso fazer hoje para vender, receber e manter meu caixa saudável?”**. A estratégia de implementação é incremental, priorizando segurança multi-tenant, rastreabilidade financeira, cobrança operacional, dashboard acionável e redução de risco técnico antes de expansão funcional.

Principais riscos: escopo virar ERP, inconsistência financeira, falha de gateway de cobrança, regras de permissão frágeis, baixa adoção por complexidade, lacunas jurídicas/LGPD e ausência de validação real do nicho-piloto.

---

## 2. Entendimento consolidado

### Objetivo do produto

Criar um SaaS de copiloto financeiro-comercial para donos-operadores, assistentes administrativos e gestores de pequenos negócios, com foco em ações diárias, cobrança, propostas, CRM simples e previsibilidade operacional de caixa.

### Usuários-alvo

| Perfil | Objetivo | Necessidade principal |
|---|---|---|
| Dono-operador | Saber o que resolver hoje | Dashboard acionável e fluxo simples |
| Assistente administrativo | Executar cobranças, baixas e cadastros | Permissões, tarefas e segurança operacional |
| Sócio/gestor | Acompanhar saúde comercial e financeira | Indicadores sintéticos e relatórios básicos |

### Problema resolvido

Pequenos negócios perdem dinheiro, tempo e previsibilidade porque cobranças, propostas, clientes, tarefas e informações financeiras ficam espalhadas entre planilhas, WhatsApp, banco, e-mail e anotações.

### Escopo MVP

Inclui:

- Cadastro de empresa e onboarding mínimo.
- Autenticação e multiusuário.
- Papéis básicos: admin, financeiro, comercial e leitura/gestor.
- Clientes e contatos.
- Histórico consolidado por cliente.
- Pipeline simples e oportunidades.
- Propostas com itens, validade, status, PDF/link e conversão.
- Contas a receber e contas a pagar.
- Baixa total/parcial.
- Cobrança via gateway externo abstraído.
- Link e mensagem copiável de cobrança.
- Webhook de cobrança.
- Dashboard operacional.
- Alertas e tarefas.
- Relatórios básicos.
- Configurações básicas.
- Auditoria de ações críticas.
- Ambientes development, staging e production.

### Fora de escopo

- ERP completo.
- Estoque.
- Contabilidade própria.
- Emissão fiscal nativa.
- App mobile nativo.
- IA generativa complexa.
- Open Finance obrigatório.
- WhatsApp integrado.
- Marketplace.
- Folha de pagamento.
- Automações avançadas.
- Multiempresa avançado.

### Premissas

| ID | Premissa | Impacto |
|---|---|---|
| PR-001 | Stack base será Flutter Web, Firebase Auth, Firestore, Node.js/Express TypeScript e Cloud Run. | Define estrutura de repositório, CI/CD e testes. |
| PR-002 | Firestore será modelado por agregados com `companyId/tenantId` explícito. | Reduz risco multi-tenant. |
| PR-003 | Gateway será abstraído, usando Asaas apenas como referência inicial. | Evita acoplamento prematuro. |
| PR-004 | WhatsApp não será integrado no MVP; haverá mensagem copiável. | Reduz dependência e compliance. |
| PR-005 | CPF/CNPJ de cliente será opcional, salvo exigência do gateway. | Minimiza dados pessoais. |
| PR-006 | Exclusão física será evitada em registros financeiros. | Preserva auditoria. |
| PR-007 | Dashboard será a principal superfície de valor. | Prioriza roadmap. |
| PR-008 | Volume piloto estimado: até 100 empresas, 5 usuários por empresa e até 10 mil documentos por empresa. | Orienta índices e performance. |

### Lacunas

| Tipo | Lacuna | Decisão padrão | Bloqueia? |
|---|---|---|---|
| Produto | Nicho-piloto exato | Serviços recorrentes, consultorias, agências e pequenos B2B | Não |
| Integração | Gateway definitivo | Interface abstrata + adapter inicial | Não |
| Jurídico | Política LGPD/retenção | Minimização, logs seguros, revisão antes do piloto | Parcial |
| Operação | Suporte e onboarding | Checklist guiado e base simples | Não |
| UX | Importação de planilha | Fora do MVP obrigatório | Não |

---

## 3. Visão técnica consolidada

### Arquitetura

Aplicação SaaS multi-tenant com frontend Flutter Web, backend BFF/API em Node.js + Express + TypeScript no Cloud Run, autenticação via Firebase Authentication, persistência no Cloud Firestore, storage para PDFs/logotipos, integração de cobrança por adapter e observabilidade com Cloud Logging/Error Reporting.

```text
[Usuário]
  -> [Flutter Web App]
  -> [Firebase Auth]
  -> [Cloud Run API - Express/TypeScript]
       -> Middlewares: requestId, auth, tenant, RBAC, rate limit, validation
       -> Domínios: account, users, clients, crm, proposals, finance, billing, dashboard, tasks, reports, audit
       -> [Firestore]
       -> [Cloud Storage]
       -> [Secret Manager]
       -> [Gateway de Pagamento]
       -> [Cloud Logging / Error Reporting]
```

### Frontend

- Flutter Web responsivo.
- Riverpod como premissa de gerenciamento de estado.
- go_router para rotas protegidas.
- Camadas sugeridas: `core`, `features`, `shared`, `design_system`.
- Validação local apenas como UX; backend permanece fonte de verdade.
- Telas prioritárias: auth, onboarding, dashboard, clientes, pipeline, propostas, financeiro, cobranças, tarefas, relatórios, configurações e auditoria.

### Backend

- Node.js + Express + TypeScript.
- Firebase Admin SDK.
- Zod para validação de payloads.
- Pino para logs estruturados.
- Middlewares: request ID, auth token, tenant resolver, RBAC, rate limit, error handler, audit hook.
- Operações críticas sempre no backend: baixa financeira, criação de cobrança, webhook, conversão de proposta, permissões, auditoria.

### Banco de dados

Firestore com coleções por empresa ou agregados contendo `companyId` obrigatório.

Coleções sugeridas:

```text
companies
memberships
users_public_profile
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

### Autenticação e autorização

- Firebase Auth para login, recuperação e sessão.
- Memberships no Firestore para vínculo usuário-empresa.
- Custom claims apenas para contexto mínimo/autorização performática.
- RBAC no backend como fonte de verdade.
- Regras Firestore/Storage com isolamento por `companyId`.

### Integrações

- `PaymentGatewayPort` como contrato.
- `AsaasPaymentGatewayAdapter` ou `MockPaymentGatewayAdapter` no MVP inicial.
- Webhook com segredo/assinatura quando suportado.
- Idempotência por `externalEventId`.
- Fallback de baixa manual com auditoria.

### Infraestrutura

- Cloud Run para API.
- Firebase Hosting para Flutter Web.
- Firestore e Storage por ambiente.
- Secret Manager para chaves e segredos.
- Artifact Registry para imagens Docker, se build conteinerizado.
- Região sugerida: `southamerica-east1`.

### Ambientes

| Ambiente | Uso | Regras |
|---|---|---|
| development | Desenvolvimento local/emuladores | Dados fake, mocks, permissões de dev |
| staging | QA e validação pré-produção | Gateway sandbox, dados controlados |
| production | Piloto real | Segredos reais, logs seguros, rollback ativo |

### CI/CD

Pipeline mínimo:

1. Checkout.
2. Install frontend/backend.
3. Lint.
4. Typecheck.
5. Testes unitários.
6. Testes de integração com emuladores.
7. Build Flutter Web.
8. Build backend.
9. Análise de dependências.
10. Deploy staging.
11. Smoke tests.
12. Aprovação manual.
13. Deploy produção.
14. Tag/release.
15. Monitoramento pós-deploy.

### Observabilidade

- Logs estruturados com `requestId`, `companyId`, `userId`, `action`, `entityType`, `entityId`.
- Sem CPF/CNPJ, e-mail completo, telefone completo ou payload financeiro sensível em logs.
- Error Reporting para exceções.
- Auditoria separada de logs técnicos.

### Segurança

- Tenant isolation obrigatório.
- Least privilege em papéis.
- Firestore Rules e Storage Rules versionadas.
- Rate limit na API.
- Validação de input no backend.
- Idempotência para webhooks e eventos financeiros.
- Segredos fora do código.
- Ações críticas auditadas.

### Testes

- Unitários: domínio, validação, status financeiro, permissões.
- Integração: Firestore emulator, API, webhooks, regras de segurança.
- E2E: fluxos Must de ativação, cobrança, proposta, baixa e dashboard.
- Manuais: acessibilidade, responsividade e UX crítica.
- Segurança: RBAC, tenant isolation, logs, webhook e rate limit.

### Deploy

- Firebase Hosting para app web.
- Cloud Run para API.
- Firestore rules, indexes e Storage rules em pipeline.
- Rollback documentado por revisão Cloud Run e versão de hosting.

---

## 4. Roadmap MVP

| Fase | Nome | Objetivo | Valor entregue | Dependências | Critério de sucesso |
|---|---|---|---|---|---|
| F0 | Fundação técnica | Criar monorepo, ambientes, padrões, CI base e emuladores | Base executável e testável | Nenhuma | App e API sobem localmente; CI executa lint/test/build |
| F1 | Auth, empresa e RBAC | Permitir conta, empresa, membership e permissões | SaaS multiusuário seguro | F0 | Usuário cria empresa, login funciona e permissão bloqueia ação indevida |
| F2 | Clientes e contatos | Implementar cadastro e histórico base | Primeira entidade operacional | F1 | Cliente criado/editado/inativado e visível no dashboard vazio/histórico |
| F3 | CRM e propostas | Implementar pipeline, proposta, status e conversão | Valor comercial inicial | F2 | Proposta com validade pode ser enviada/aceita e converter em conta |
| F4 | Financeiro | Implementar contas, status, baixa e caixa previsto | Controle financeiro operacional | F2/F3 | Baixa total/parcial e caixa previsto consistentes |
| F5 | Cobranças | Implementar gateway adapter, link, mensagem e webhook | Recebimento operacional | F4 | Cobrança criada, link copiado e webhook atualiza status idempotente |
| F6 | Dashboard, alertas e tarefas | Priorizar ações do dia | Principal valor do produto | F2-F5 | Dashboard lista ações críticas ordenadas e permite tratar ações |
| F7 | Relatórios, auditoria e configurações | Dar controle gerencial e rastreabilidade | MVP administrável | F1-F6 | Relatórios básicos, configurações e auditoria funcionam |
| F8 | Hardening e piloto | Preparar produção | MVP pronto para piloto real | F0-F7 | Smoke, segurança, acessibilidade, rollback e checklist piloto aprovados |

---

## 5. Backlog priorizado

| ID | Prioridade | Tipo | Item | Descrição | Fase | Dependências | Critério de aceite |
|---|---|---|---|---|---|---|---|
| BL-001 | P0 | Infra | Monorepo e estrutura base | Criar apps, API, infra, docs e testes | F0 | - | Estrutura versionada e comandos locais documentados |
| BL-002 | P0 | Infra | Emuladores Firebase | Configurar Auth, Firestore, Storage e Hosting local | F0 | BL-001 | Emuladores sobem com script único |
| BL-003 | P0 | Backend | API base | Express TS com middlewares globais | F0 | BL-001 | `/health` retorna OK com requestId |
| BL-004 | P0 | CI/CD | Pipeline base | Lint, testes, builds e deploy staging | F0 | BL-001 | Pipeline roda a cada PR |
| BL-005 | P0 | Auth | Login e sessão | Firebase Auth no Flutter | F1 | BL-002 | Login/recuperação protegendo rotas |
| BL-006 | P0 | Conta | Criar empresa | Onboarding cria company e admin membership | F1 | BL-005 | Admin entra no app com empresa ativa |
| BL-007 | P0 | Segurança | RBAC backend | Middleware de autorização por papel/permissão | F1 | BL-006 | Ações indevidas retornam 403 |
| BL-008 | P0 | Segurança | Firestore/Storage Rules | Isolamento por tenant | F1 | BL-006 | Testes impedem leitura cross-tenant |
| BL-009 | P0 | Clientes | CRUD clientes | Criar, editar, consultar e inativar cliente | F2 | BL-007 | Cliente ativo/inativo respeita permissões |
| BL-010 | P0 | Clientes | Contatos | CRUD de contatos por cliente | F2 | BL-009 | Cliente suporta múltiplos contatos |
| BL-011 | P1 | Clientes | Histórico consolidado | Timeline de propostas, cobranças, contas, tarefas e interações | F2 | BL-009 | Detalhe mostra histórico por cliente |
| BL-012 | P0 | CRM | Pipeline padrão | Criar oportunidades e mover estágios | F3 | BL-009 | Oportunidade muda estágio com auditoria |
| BL-013 | P0 | CRM | Próximo passo | Criar tarefa vinculada à oportunidade | F3 | BL-012 | Próximo passo aparece em tarefas |
| BL-014 | P0 | Propostas | CRUD proposta | Cliente, itens, valores, validade e observações | F3 | BL-009 | Proposta válida salva e calcula total |
| BL-015 | P0 | Propostas | Status de proposta | Rascunho, enviada, aceita, recusada, vencida, cancelada | F3 | BL-014 | Transições inválidas são bloqueadas |
| BL-016 | P1 | Propostas | PDF/link | Gerar PDF ou link compartilhável | F3 | BL-014 | Proposta pode ser visualizada/compartilhada |
| BL-017 | P0 | Propostas | Conversão | Proposta aceita gera conta a receber | F3/F4 | BL-015 | Conta gerada mantém vínculo e auditoria |
| BL-018 | P0 | Financeiro | Contas a receber | CRUD, vencimento, status e saldo | F4 | BL-009 | Conta vencida aparece como inadimplente |
| BL-019 | P0 | Financeiro | Contas a pagar | CRUD, vencimento, status e saldo | F4 | BL-007 | Conta impacta caixa previsto |
| BL-020 | P0 | Financeiro | Baixa total/parcial | Registrar pagamento com saldo residual | F4 | BL-018/019 | Status pago/parcial consistente |
| BL-021 | P0 | Financeiro | Caixa previsto | Entradas, saídas, vencidos e pagos por período | F4 | BL-018/019/020 | Visão bate com massa de teste |
| BL-022 | P0 | Cobrança | Gateway port | Interface de gateway e mock adapter | F5 | BL-018 | Cobrança mock gera link/status |
| BL-023 | P0 | Cobrança | Adapter real/sandbox | Implementar provider inicial configurável | F5 | BL-022 | Integração sandbox cria cobrança |
| BL-024 | P0 | Cobrança | Webhook idempotente | Receber eventos e atualizar cobrança/conta | F5 | BL-023 | Evento duplicado não duplica pagamento |
| BL-025 | P1 | Cobrança | Mensagem copiável | Gerar texto padrão com link | F5 | BL-022 | Copiar mensagem registra interação |
| BL-026 | P0 | Dashboard | Atenção hoje | Agregar cobranças vencidas, contas, propostas e tarefas | F6 | F2-F5 | Itens críticos ordenados por prazo/severidade |
| BL-027 | P1 | Alertas | Regras explicáveis | Gerar alertas por vencimento, atraso e proposta parada | F6 | BL-026 | Alerta tem motivo e ação sugerida |
| BL-028 | P1 | Tarefas | Concluir/adiar/dispensar | Gerenciar ações recomendadas | F6 | BL-027 | Status altera dashboard |
| BL-029 | P1 | Relatórios | Relatórios básicos | Contas, inadimplência, propostas, pipeline e caixa | F7 | F4-F6 | Relatórios filtráveis por período |
| BL-030 | P0 | Auditoria | Logs críticos | Registrar ações financeiras, permissões e status | F7 | F1-F6 | Toda ação crítica cria audit log |
| BL-031 | P1 | Configurações | Empresa e cobrança | Dados empresa, prazos de alerta, preferências | F7 | F1 | Configuração impacta alertas |
| BL-032 | P0 | QA | Testes E2E Must | Fluxos ponta a ponta do MVP | F8 | F1-F7 | E2E passa em staging |
| BL-033 | P0 | Segurança | Hardening | Logs seguros, rate limit, regras, secrets | F8 | F1-F7 | Checklist segurança aprovado |
| BL-034 | P0 | Deploy | Produção e rollback | Deploy prod, smoke e rollback | F8 | BL-032/033 | Rollback testado |
| BL-035 | P1 | UX | Acessibilidade e responsividade | WCAG AA nos fluxos principais | F8 | F1-F7 | Fluxos principais operáveis por teclado |

---

## 6. Plano por fases

### F0 — Fundação técnica

**Objetivo:** criar base de desenvolvimento, testes, emuladores, padrões e pipeline.

**Valor entregue:** equipe/agentes conseguem desenvolver e validar com segurança.

**Entregáveis:**

- Monorepo.
- App Flutter Web criado.
- API Express TypeScript criada.
- Firebase emulators.
- Scripts PowerShell.
- CI básico.
- Healthcheck.
- Documentação inicial.

**Arquivos/módulos envolvidos:**

```text
apps/mobile_web_flutter/
apps/api/
infra/firebase/firebase.json
infra/firebase/firestore.rules
infra/firebase/firestore.indexes.json
infra/firebase/storage.rules
infra/scripts/setup-dev.ps1
infra/scripts/deploy-staging.ps1
docs/architecture.md
docs/commands.md
```

**Dependências:** nenhuma.

**Riscos:** inconsistência de setup local, segredos em código, pipeline incompleto.

**Critérios de aceite:**

- `flutter run -d chrome` abre app base.
- API responde `/health`.
- Emuladores sobem localmente.
- CI executa lint/test/build mínimo.

**Testes esperados:** healthcheck, teste unitário placeholder, teste de build.

**Comandos de validação:**

```powershell
pwsh infra/scripts/setup-dev.ps1
cd apps/mobile_web_flutter; flutter pub get; flutter test; flutter build web --release
cd ../api; npm ci; npm run lint; npm test; npm run build
firebase emulators:start
```

**Definição de pronto:** base local e CI reproduzíveis sem configuração manual oculta.

---

### F1 — Auth, empresa e RBAC

**Objetivo:** implementar autenticação, onboarding de empresa, memberships, papéis e isolamento inicial.

**Valor entregue:** SaaS seguro e multiusuário desde o início.

**Entregáveis:**

- Login, cadastro e recuperação.
- Onboarding de empresa.
- Criação de admin obrigatório.
- Memberships.
- RBAC no backend.
- Firestore Rules por tenant.
- Convite de usuário básico.

**Arquivos/módulos envolvidos:**

```text
apps/api/src/modules/account/
apps/api/src/modules/users/
apps/api/src/middlewares/auth.ts
apps/api/src/middlewares/rbac.ts
apps/mobile_web_flutter/lib/features/auth/
apps/mobile_web_flutter/lib/features/onboarding/
apps/mobile_web_flutter/lib/core/auth/
infra/firebase/firestore.rules
```

**Dependências:** F0.

**Riscos:** falha de isolamento tenant, custom claims defasadas, regras duplicadas no frontend.

**Critérios de aceite:**

- Usuário cria conta e empresa.
- Usuário admin acessa dashboard vazio.
- Financeiro/comercial/leitura têm ações bloqueadas conforme papel.
- Teste cross-tenant falha com 403/permission denied.

**Testes esperados:** unitário RBAC, integração Auth+API, rules tests.

**Comandos de validação:**

```powershell
cd apps/api; npm test -- --runInBand
firebase emulators:exec "npm run test:rules"
cd apps/mobile_web_flutter; flutter test
```

**Definição de pronto:** nenhuma rota operacional permite acesso sem token, membership e permissão adequada.

---

### F2 — Clientes e contatos

**Objetivo:** implementar base de clientes, contatos e histórico inicial.

**Valor entregue:** usuário consegue centralizar dados comerciais e financeiros mínimos.

**Entregáveis:**

- Lista, busca, criação, edição e inativação de clientes.
- Contatos vinculados.
- Detalhe do cliente.
- Histórico consolidado inicial.
- Estados vazios.

**Arquivos/módulos envolvidos:**

```text
apps/api/src/modules/clients/
apps/api/src/modules/interactions/
apps/mobile_web_flutter/lib/features/clients/
apps/mobile_web_flutter/lib/shared/components/empty_state.dart
```

**Dependências:** F1.

**Riscos:** duplicidade, excesso de campos, vazamento cross-tenant.

**Critérios de aceite:**

- Cliente é criado com dados mínimos.
- CPF/CNPJ opcional.
- Cliente inativo não aparece como sugestão padrão.
- Histórico preservado após inativação.

**Testes esperados:** CRUD API, rules, widget tests, E2E cliente.

**Comandos de validação:**

```powershell
cd apps/api; npm test -- clients
cd apps/mobile_web_flutter; flutter test test/features/clients
```

**Definição de pronto:** cliente e contato operáveis por admin, financeiro e comercial; leitura apenas visualiza.

---

### F3 — CRM e propostas

**Objetivo:** implementar pipeline simples, oportunidades, propostas e conversão.

**Valor entregue:** usuário formaliza venda e não perde follow-up.

**Entregáveis:**

- Pipeline padrão.
- Oportunidades por estágio.
- Próximo passo como tarefa.
- Proposta com itens, validade, total e status.
- PDF ou link compartilhável.
- Conversão de proposta aceita em conta a receber.

**Arquivos/módulos envolvidos:**

```text
apps/api/src/modules/crm/
apps/api/src/modules/proposals/
apps/api/src/modules/pdf/
apps/mobile_web_flutter/lib/features/pipeline/
apps/mobile_web_flutter/lib/features/proposals/
```

**Dependências:** F2.

**Riscos:** transições de status inconsistentes, proposta vencida aceita sem revisão, cálculo divergente frontend/backend.

**Critérios de aceite:**

- Oportunidade muda estágio com auditoria.
- Proposta exige validade.
- Proposta vencida não pode ser aceita sem revisão.
- Proposta aceita gera conta a receber vinculada.

**Testes esperados:** unitário status machine, integração conversão, E2E proposta.

**Comandos de validação:**

```powershell
cd apps/api; npm test -- proposals crm
cd apps/mobile_web_flutter; flutter test test/features/proposals
```

**Definição de pronto:** ciclo comercial mínimo completo: cliente → oportunidade/proposta → aceite → conta a receber.

---

### F4 — Financeiro

**Objetivo:** implementar contas a receber, contas a pagar, baixa total/parcial e caixa previsto.

**Valor entregue:** usuário entende entradas, saídas, inadimplência e saldo previsto.

**Entregáveis:**

- CRUD contas a receber.
- CRUD contas a pagar.
- Status financeiro.
- Pagamento/baixa total e parcial.
- Caixa previsto por período.
- Validações de saldo residual.

**Arquivos/módulos envolvidos:**

```text
apps/api/src/modules/finance/
apps/api/src/domain/finance/
apps/mobile_web_flutter/lib/features/finance/
```

**Dependências:** F2 e F3.

**Riscos:** status inconsistente, pagamento duplicado, alteração indevida sem auditoria.

**Critérios de aceite:**

- Conta vencida com saldo aberto vira inadimplente.
- Baixa parcial mantém saldo residual.
- Baixa total marca como pago.
- Cancelamento preserva histórico.
- Caixa previsto considera entradas e saídas corretamente.

**Testes esperados:** unitários de cálculo financeiro, integração Firestore, E2E baixa.

**Comandos de validação:**

```powershell
cd apps/api; npm test -- finance
cd apps/mobile_web_flutter; flutter test test/features/finance
```

**Definição de pronto:** todos os estados financeiros críticos têm teste automatizado.

---

### F5 — Cobranças

**Objetivo:** criar cobranças via parceiro externo abstraído, link, mensagem copiável e webhook.

**Valor entregue:** usuário consegue cobrar cliente com menor esforço e rastreabilidade.

**Entregáveis:**

- PaymentGatewayPort.
- Adapter mock.
- Adapter sandbox/real inicial.
- Criação de cobrança vinculada à conta a receber.
- Link de cobrança.
- Mensagem copiável.
- Registro de envio/canal.
- Webhook idempotente.

**Arquivos/módulos envolvidos:**

```text
apps/api/src/modules/billing/
apps/api/src/modules/billing/gateways/
apps/api/src/modules/webhooks/
apps/mobile_web_flutter/lib/features/billing/
```

**Dependências:** F4.

**Riscos:** gateway instável, webhooks duplicados, divergência entre baixa manual e status externo.

**Critérios de aceite:**

- Cobrança criada retorna link.
- Falha de gateway mantém rascunho/tentativa e erro acionável.
- Webhook duplicado não duplica pagamento.
- Status confirmado pelo gateway prevalece, salvo ajuste auditado.

**Testes esperados:** contract tests do adapter, webhook idempotente, integração conta/cobrança.

**Comandos de validação:**

```powershell
cd apps/api; npm test -- billing webhooks
```

**Definição de pronto:** cobrança funciona em sandbox/mock e possui fallback manual auditado.

---

### F6 — Dashboard, alertas e tarefas

**Objetivo:** entregar a superfície central de valor: atenção hoje.

**Valor entregue:** usuário entra, prioriza e age sem navegar por todo o sistema.

**Entregáveis:**

- Dashboard operacional.
- Cards de resumo.
- Atenção hoje ordenada por criticidade.
- Alertas explicáveis.
- Tarefas vinculadas.
- Ações rápidas: cobrar, baixar, retomar, concluir, adiar e dispensar.

**Arquivos/módulos envolvidos:**

```text
apps/api/src/modules/dashboard/
apps/api/src/modules/alerts/
apps/api/src/modules/tasks/
apps/mobile_web_flutter/lib/features/dashboard/
apps/mobile_web_flutter/lib/features/tasks/
```

**Dependências:** F2-F5.

**Riscos:** dashboard lento, excesso de informações, alertas não confiáveis.

**Critérios de aceite:**

- Dashboard carrega em até 3 segundos no volume piloto.
- Itens vencidos aparecem acima dos demais.
- Cada card tem motivo e ação clara.
- Concluir/adiar/dispensar atualiza a lista.

**Testes esperados:** agregação de dashboard, performance com massa piloto, E2E rotina diária.

**Comandos de validação:**

```powershell
cd apps/api; npm test -- dashboard alerts tasks
cd apps/mobile_web_flutter; flutter test test/features/dashboard
```

**Definição de pronto:** usuário consegue tratar ações críticas a partir do dashboard.

---

### F7 — Relatórios, auditoria e configurações

**Objetivo:** entregar visão gerencial, rastreabilidade e configurações mínimas.

**Valor entregue:** MVP operável por empresa real com controle administrativo.

**Entregáveis:**

- Relatórios de contas, inadimplência, propostas, pipeline e caixa previsto.
- Auditoria filtrável.
- Configurações de empresa, alertas e cobrança.
- Preferências de prazos.

**Arquivos/módulos envolvidos:**

```text
apps/api/src/modules/reports/
apps/api/src/modules/audit/
apps/api/src/modules/settings/
apps/mobile_web_flutter/lib/features/reports/
apps/mobile_web_flutter/lib/features/audit/
apps/mobile_web_flutter/lib/features/settings/
```

**Dependências:** F1-F6.

**Riscos:** relatórios divergentes do dashboard, auditoria incompleta, exposição de dados sensíveis.

**Critérios de aceite:**

- Relatórios usam a mesma fonte de domínio do financeiro/dashboard.
- Auditoria mostra usuário, empresa, entidade, ação, data e requestId.
- Configurações impactam prazos de alerta.

**Testes esperados:** integração relatórios, auditoria, permissões.

**Comandos de validação:**

```powershell
cd apps/api; npm test -- reports audit settings
```

**Definição de pronto:** admin consegue auditar ações críticas e ajustar preferências essenciais.

---

### F8 — Hardening e piloto

**Objetivo:** preparar MVP para staging/produção e piloto real.

**Valor entregue:** produto pronto para uso controlado por empresas piloto.

**Entregáveis:**

- Testes E2E Must.
- Smoke tests staging/prod.
- Checklist LGPD/jurídico.
- Revisão de logs.
- Testes de tenant isolation.
- Acessibilidade nos fluxos principais.
- Rollback testado.
- Documentação de operação.

**Arquivos/módulos envolvidos:**

```text
tests/e2e/
docs/runbook.md
docs/security-checklist.md
docs/privacy-notes.md
.github/workflows/
infra/scripts/rollback-cloudrun.ps1
```

**Dependências:** F0-F7.

**Riscos:** produção sem rollback, falhas de permissão, baixa usabilidade, termos não revisados.

**Critérios de aceite:**

- MVP atende critérios de piloto.
- E2E Must passa em staging.
- Logs não expõem dados sensíveis.
- Rollback executado em ensaio.
- Políticas mínimas revisadas antes de dados reais.

**Testes esperados:** E2E, segurança, acessibilidade, performance, smoke.

**Comandos de validação:**

```powershell
pwsh infra/scripts/deploy-staging.ps1
npm run test:e2e:staging
pwsh infra/scripts/rollback-cloudrun.ps1
```

**Definição de pronto:** produto liberável para piloto com 10 a 15 empresas.

---

## 7. Lista de tarefas técnicas

| ID | Fase | Requisito | Tarefa | Arquivos esperados | Dependências | Critério de conclusão | Validação |
|---|---|---|---|---|---|---|---|
| T-001 | F0 | RNF-Infra | Criar monorepo e pastas base | `/apps`, `/infra`, `/docs`, `/tests` | - | Estrutura versionada | `git status` |
| T-002 | F0 | RNF-Infra | Criar Flutter Web app | `apps/mobile_web_flutter` | T-001 | App roda no Chrome | `flutter run -d chrome` |
| T-003 | F0 | RNF-Infra | Criar API Express TS | `apps/api/src` | T-001 | `/health` OK | `npm run dev` |
| T-004 | F0 | RNF-Testes | Configurar Jest/ESLint/Prettier | `apps/api/*config*` | T-003 | Lint/test passa | `npm run lint && npm test` |
| T-005 | F0 | RNF-Testes | Configurar Flutter tests/lints | `analysis_options.yaml` | T-002 | Flutter analyze/test passa | `flutter analyze && flutter test` |
| T-006 | F0 | RNF-Infra | Configurar Firebase emulators | `infra/firebase/firebase.json` | T-001 | Emuladores sobem | `firebase emulators:start` |
| T-007 | F0 | RNF-CI | Criar workflow CI base | `.github/workflows/ci.yml` | T-004/T-005 | CI executa em PR | GitHub Actions |
| T-008 | F1 | RF-001 | Implementar Firebase Auth client | `lib/features/auth` | T-002 | Login/logout funcionam | Flutter widget/e2e |
| T-009 | F1 | RF-001 | Criar endpoint onboarding company | `modules/account` | T-003 | Company + admin membership criados | API test |
| T-010 | F1 | RF-030/RF-031 | Implementar memberships e convites | `modules/users` | T-009 | Usuário convidado tem papel | API test |
| T-011 | F1 | RF-032 | Implementar middleware RBAC | `middlewares/rbac.ts` | T-010 | Ação proibida retorna 403 | Unit/API test |
| T-012 | F1 | RNF-Segurança | Criar rules Firestore/Storage | `firestore.rules`, `storage.rules` | T-010 | Cross-tenant negado | Rules test |
| T-013 | F1 | RF-036 | Criar audit service base | `modules/audit` | T-011 | Ações críticas logadas | API test |
| T-014 | F2 | RF-002 | Criar modelo e endpoints clientes | `modules/clients` | T-011 | CRUD completo | API test |
| T-015 | F2 | RF-003 | Criar contatos de cliente | `modules/clients/contacts` | T-014 | Múltiplos contatos | API test |
| T-016 | F2 | RF-002 | Criar telas lista/form/detalhe cliente | `lib/features/clients` | T-014 | Fluxo via UI | Flutter test |
| T-017 | F2 | RF-004 | Implementar histórico consolidado | `modules/interactions` | T-014 | Timeline por cliente | API/UI test |
| T-018 | F3 | RF-005/RF-007 | Implementar pipeline e estágios | `modules/crm` | T-014 | Oportunidade muda estágio | API test |
| T-019 | F3 | RF-008/RF-029 | Criar próximo passo como tarefa | `modules/tasks` | T-018 | Tarefa vinculada | API test |
| T-020 | F3 | RF-010 | Criar proposta com itens | `modules/proposals` | T-014 | Total calculado backend | Unit/API test |
| T-021 | F3 | RF-012 | Implementar máquina de status proposta | `domain/proposals` | T-020 | Transições validadas | Unit test |
| T-022 | F3 | RF-011 | Gerar PDF/link proposta | `modules/pdf`, `storage` | T-020 | Link/PDF gerado | Integration test |
| T-023 | F3 | RF-013 | Converter proposta em conta a receber | `modules/proposals`, `modules/finance` | T-021 | Conta vinculada | API test |
| T-024 | F4 | RF-014 | Implementar contas a receber | `modules/finance/receivable` | T-014 | CRUD/status | API test |
| T-025 | F4 | RF-015 | Implementar contas a pagar | `modules/finance/payable` | T-011 | CRUD/status | API test |
| T-026 | F4 | RF-016/RF-017 | Implementar baixa total/parcial | `domain/finance/payments` | T-024/T-025 | Saldo/status consistentes | Unit/API test |
| T-027 | F4 | RF-018 | Implementar cálculo status financeiro | `domain/finance/status.ts` | T-026 | Casos cobertos | Unit test |
| T-028 | F4 | RF-019/RF-020 | Implementar caixa previsto | `modules/finance/cashflow` | T-024/T-025/T-026 | Período correto | Unit/API test |
| T-029 | F5 | RF-021/RF-022 | Criar PaymentGatewayPort | `modules/billing/gateways` | T-024 | Contrato testado | Unit test |
| T-030 | F5 | RF-021/RF-024 | Criar cobrança e link | `modules/billing` | T-029 | Link retornado | API test |
| T-031 | F5 | RF-023 | Implementar webhook idempotente | `modules/webhooks` | T-030 | Evento duplicado ignorado | Integration test |
| T-032 | F5 | RF-025/RF-039 | Criar mensagem copiável | `features/billing` | T-030 | Cópia registrada | UI/API test |
| T-033 | F6 | RF-026/RF-027 | Implementar agregação dashboard | `modules/dashboard` | T-024-T-031 | Atenção hoje ordenada | API test |
| T-034 | F6 | RF-028 | Implementar ações de alerta | `modules/alerts` | T-033 | Concluir/adiar/dispensar | API/UI test |
| T-035 | F6 | RF-029 | Implementar telas tarefas/alertas | `features/tasks` | T-034 | Lista operável | Flutter test |
| T-036 | F6 | RF-026 | Criar UI dashboard | `features/dashboard` | T-033 | Cards com ação | Flutter/e2e |
| T-037 | F7 | RF-033 | Criar relatórios básicos | `modules/reports` | T-028/T-033 | Relatórios por período | API test |
| T-038 | F7 | RF-035/RF-040 | Criar configurações empresa/alerta | `modules/settings` | T-009 | Prazos alteram alertas | API test |
| T-039 | F7 | RF-036 | Tela auditoria | `features/audit` | T-013 | Logs filtráveis | UI/API test |
| T-040 | F8 | RNF-Segurança | Testar tenant isolation | `tests/security` | F1-F7 | Cross-tenant bloqueado | `npm run test:security` |
| T-041 | F8 | RNF-Acessibilidade | Testar teclado/contraste/semântica | `docs/accessibility.md` | F1-F7 | Fluxos principais aprovados | Checklist manual |
| T-042 | F8 | RNF-Deploy | Smoke staging/prod | `tests/e2e`, `infra/scripts` | F1-F7 | Smoke passa | `npm run test:e2e` |
| T-043 | F8 | RNF-Operação | Criar runbook e rollback | `docs/runbook.md` | T-042 | Rollback ensaiado | Script rollback |

---

## 8. Matriz requisito → tarefa → teste

| Requisito | Fase | Tarefa(s) | Teste(s) | Critério de aceite | Status inicial |
|---|---|---|---|---|---|
| RF-001 Cadastro de empresa | F1 | T-008, T-009 | API + E2E onboarding | Empresa criada com admin | Não iniciado |
| RF-002 CRUD cliente | F2 | T-014, T-016 | API + Flutter | Cliente criado/editado/inativado | Não iniciado |
| RF-003 Contatos | F2 | T-015 | API | Cliente tem múltiplos contatos | Não iniciado |
| RF-004 Histórico cliente | F2 | T-017 | Integração | Histórico mostra entidades vinculadas | Não iniciado |
| RF-005 Criar oportunidades | F3 | T-018 | API | Oportunidade criada em estágio | Não iniciado |
| RF-006 Estágios padrão/configuráveis | F3 | T-018 | Unit/API | Pipeline padrão disponível | Não iniciado |
| RF-007 Mover oportunidades | F3 | T-018 | API | Mudança de estágio auditada | Não iniciado |
| RF-008 Próximo passo | F3 | T-019 | API | Próximo passo cria tarefa | Não iniciado |
| RF-009 Alertar oportunidade parada | F6 | T-033, T-034 | Unit/API | Alerta gerado por regra | Não iniciado |
| RF-010 Criar proposta | F3 | T-020 | Unit/API/UI | Proposta salva com total | Não iniciado |
| RF-011 PDF/link proposta | F3 | T-022 | Integração | Link/PDF gerado | Não iniciado |
| RF-012 Status proposta | F3 | T-021 | Unit | Transições válidas apenas | Não iniciado |
| RF-013 Converter proposta | F3/F4 | T-023 | Integração | Conta a receber criada | Não iniciado |
| RF-014 Contas a receber | F4 | T-024 | API/UI | Conta criada e listada | Não iniciado |
| RF-015 Contas a pagar | F4 | T-025 | API/UI | Conta impacta caixa | Não iniciado |
| RF-016 Baixa receber | F4 | T-026, T-027 | Unit/API | Total/parcial consistente | Não iniciado |
| RF-017 Baixa pagar | F4 | T-026, T-027 | Unit/API | Total/parcial consistente | Não iniciado |
| RF-018 Status financeiro | F4 | T-027 | Unit | Aberto/pago/parcial/vencido/cancelado | Não iniciado |
| RF-019 Caixa previsto | F4 | T-028 | Unit/API | Entradas/saídas por período | Não iniciado |
| RF-020 Risco caixa negativo | F6 | T-033, T-034 | Unit/API | Alerta explicável gerado | Não iniciado |
| RF-021 Criar cobranças | F5 | T-029, T-030 | API | Cobrança vinculada à conta | Não iniciado |
| RF-022 Meios via parceiro | F5 | T-029, T-030 | Contract | Meios disponíveis por adapter | Não iniciado |
| RF-023 Status cobrança integração | F5 | T-031 | Integração | Webhook atualiza status | Não iniciado |
| RF-024 Copiar link cobrança | F5 | T-030, T-032 | UI/API | Link copiável disponível | Não iniciado |
| RF-025 Registrar envio cobrança | F5 | T-032 | API | Canal/data no histórico | Não iniciado |
| RF-026 Dashboard operacional | F6 | T-033, T-036 | API/UI/E2E | Atenção hoje exibida | Não iniciado |
| RF-027 Ordenar criticidade | F6 | T-033 | Unit/API | Itens críticos primeiro | Não iniciado |
| RF-028 Tratar ação recomendada | F6 | T-034 | API/UI | Concluir/adiar/dispensar funciona | Não iniciado |
| RF-029 Criar tarefas | F3/F6 | T-019, T-035 | API/UI | Tarefa vinculada criada | Não iniciado |
| RF-030 Convidar usuários | F1 | T-010 | API/UI | Convite cria membership pendente/ativo | Não iniciado |
| RF-031 Atribuir perfil | F1 | T-010, T-011 | API | Perfil persistido | Não iniciado |
| RF-032 Bloquear ações não autorizadas | F1/F8 | T-011, T-040 | Unit/API/Security | 403 e sem vazamento | Não iniciado |
| RF-033 Relatórios básicos | F7 | T-037 | API/UI | Relatórios filtráveis | Não iniciado |
| RF-034 Exportação estruturada | Pós-MVP/P2 | Não planejado no MVP executável | - | Manter como Could | Backlog futuro |
| RF-035 Configurações empresa | F7 | T-038 | API/UI | Dados e preferências salvos | Não iniciado |
| RF-036 Auditoria | F1/F7 | T-013, T-039 | API/UI | Ações críticas registradas | Não iniciado |
| RF-037 Erros acionáveis integração | F5 | T-030, T-031 | API/UI | Falha mostra mensagem clara e log seguro | Não iniciado |
| RF-038 Busca | F2/F3/F5 | T-016, T-020, T-030 | UI/API | Busca por clientes/propostas/cobranças | Não iniciado |
| RF-039 Mensagem copiável | F5 | T-032 | UI | Texto padronizado copiado | Não iniciado |
| RF-040 Prazos de alerta | F7 | T-038 | API/UI | Configuração altera regra | Não iniciado |

---

## 9. Estratégia de testes

### Testes unitários

Cobrir:

- RBAC e permissões.
- Cálculo de total de proposta.
- Máquina de status de proposta.
- Status financeiro.
- Baixa parcial/total.
- Caixa previsto.
- Ordenação de alertas.
- Idempotência de webhook.

Comandos:

```powershell
cd apps/api
npm test

cd ../mobile_web_flutter
flutter test
```

### Testes de integração

Cobrir:

- API + Firestore emulator.
- Auth token + membership.
- Conversão proposta → conta a receber.
- Conta → cobrança → webhook → pagamento.
- Firestore Rules e Storage Rules.
- Auditoria em ações críticas.

Comandos:

```powershell
firebase emulators:exec "cd apps/api && npm run test:integration"
firebase emulators:exec "npm run test:rules"
```

### Testes end-to-end

Fluxos Must:

1. Criar conta → empresa → cliente → cobrança → dashboard.
2. Criar cliente → proposta → aceitar → converter em conta.
3. Criar conta a receber → baixa parcial → baixa total.
4. Criar cobrança → copiar mensagem → simular webhook.
5. Usuário comercial tenta acessar financeiro sensível e é bloqueado.
6. Gestor visualiza relatório sem alterar dados.

Comando placeholder:

```powershell
npm run test:e2e:staging
```

### Testes manuais

- Onboarding sem suporte.
- Estados vazios.
- Mensagens de erro.
- Confirmações perigosas.
- Responsividade desktop/tablet/mobile.
- Navegação por teclado.
- Leitor de tela em dashboard, formulário e modal.

### Testes de segurança

- Cross-tenant read/write.
- Acesso sem token.
- Token válido sem membership.
- Papel sem permissão.
- Logs sem dados sensíveis.
- Webhook sem assinatura/segredo.
- Payload inválido.
- Rate limit.

Comando placeholder:

```powershell
npm run test:security
```

### Testes de performance

- Dashboard com massa piloto.
- Listagem de clientes com paginação.
- Relatórios por período.
- Webhook sob repetição de eventos.

Meta inicial:

- Dashboard em até 3 segundos no volume piloto.

### Testes de deploy

- Deploy staging.
- Smoke staging.
- Promoção produção.
- Smoke produção.
- Rollback Cloud Run.
- Rollback Hosting.

---

## 10. Comandos de validação

### Instalação

```powershell
mkdir copiloto-saas
cd copiloto-saas
mkdir apps, infra, docs, tests

cd apps
flutter create mobile_web_flutter --platforms web

mkdir api
cd api
npm init -y
npm install express cors helmet zod firebase-admin pino pino-http express-rate-limit
npm install -D typescript ts-node-dev @types/node @types/express jest ts-jest eslint prettier
```

### Desenvolvimento local

```powershell
firebase login
firebase init hosting firestore storage emulators
firebase emulators:start

cd apps/api
npm run dev

cd ../mobile_web_flutter
flutter run -d chrome
```

### Lint

```powershell
cd apps/api
npm run lint

cd ../mobile_web_flutter
flutter analyze
```

### Tipagem

```powershell
cd apps/api
npm run typecheck
```

### Testes

```powershell
cd apps/api
npm test
npm run test:integration

cd ../mobile_web_flutter
flutter test
```

### Build

```powershell
cd apps/api
npm run build

cd ../mobile_web_flutter
flutter build web --release
```

### Deploy staging

```powershell
firebase use staging
firebase deploy --only hosting,firestore:rules,firestore:indexes,storage

gcloud config set project copiloto-stg
gcloud run deploy copiloto-api --source apps/api --region southamerica-east1
```

### Deploy produção

```powershell
firebase use production
firebase deploy --only hosting

gcloud config set project copiloto-prod
gcloud run deploy copiloto-api --source apps/api --region southamerica-east1
```

### Rollback

```powershell
gcloud run services update-traffic copiloto-api `
  --region southamerica-east1 `
  --to-revisions REVISION_ANTERIOR=100
```

### Logs e observabilidade

```powershell
gcloud logging read "resource.type=cloud_run_revision AND resource.labels.service_name=copiloto-api" --limit 50

gcloud run services logs read copiloto-api --region southamerica-east1 --limit 100
```

---

## 11. Checklist de PR/commit

### Código

- [ ] Código compila.
- [ ] Lint passa.
- [ ] Tipagem passa.
- [ ] Testes unitários passam.
- [ ] Testes de integração relevantes passam.
- [ ] Nenhum segredo foi commitado.
- [ ] Variáveis de ambiente documentadas.
- [ ] Tratamento de erro implementado.
- [ ] Logs não contêm dados sensíveis.
- [ ] Request ID propagado.
- [ ] Auditoria adicionada quando ação é crítica.

### Produto/UX

- [ ] Critério de aceite atendido.
- [ ] Estados vazios cobertos.
- [ ] Mensagens de erro claras.
- [ ] Confirmações perigosas aplicadas.
- [ ] Fluxo funciona em mobile e desktop.
- [ ] Ação principal é clara.

### Segurança

- [ ] RBAC validado no backend.
- [ ] Tenant isolation validado.
- [ ] Firestore/Storage Rules atualizadas quando necessário.
- [ ] Webhook protegido/idempotente quando aplicável.
- [ ] Input validado com schema.
- [ ] Dados financeiros críticos não sofrem exclusão física indevida.

### Dados/deploy

- [ ] Índices Firestore atualizados.
- [ ] Backfill/migração idempotente quando aplicável.
- [ ] Deploy staging validado.
- [ ] Smoke test executado.
- [ ] Rollback possível.
- [ ] Evidências anexadas ao PR.

---

## 12. Riscos e mitigação

| Risco | Tipo | Impacto | Probabilidade | Mitigação | Fase relacionada |
|---|---|---:|---:|---|---|
| Produto virar ERP genérico | Produto | Alto | Alta | Guardrail de escopo; cortar Should/Could | Todas |
| MVP amplo demais | Prazo | Alto | Alta | Entregar P0 primeiro; relatórios/exportação avançada depois | F3-F8 |
| Tenant isolation falho | Segurança | Crítico | Média | Rules tests, API tests e revisão RBAC | F1/F8 |
| Status financeiro inconsistente | Técnico | Alto | Média | Domínio financeiro centralizado e unit tests | F4/F5 |
| Webhook duplicado gerar baixa duplicada | Técnico | Alto | Média | Idempotência por externalEventId | F5 |
| Gateway indisponível | Operação | Alto | Média | Fallback manual, retry, log e mensagem acionável | F5 |
| Baixa adoção por complexidade | UX | Alto | Média | Dashboard acionável, estados vazios e onboarding simples | F2-F6 |
| Logs com dados sensíveis | LGPD | Alto | Média | Sanitização, testes e checklist PR | F0-F8 |
| Proposta vencida aceita indevidamente | Negócio | Médio | Média | Máquina de status e bloqueio backend | F3 |
| Relatórios divergentes do financeiro | Técnico | Médio | Média | Reuso de serviços de domínio | F7 |
| Falta de revisão jurídica | Jurídico | Alto | Média | Gate antes do piloto real | F8 |
| Performance dashboard ruim | Técnico | Médio | Média | Agregações/indexes/cache controlado | F6 |
| Regras duplicadas frontend/backend divergirem | Técnico | Médio | Média | Backend como fonte de verdade | Todas |
| Rollback não testado | Operação | Alto | Baixa/Média | Ensaio de rollback em staging | F8 |

---

## 13. Decisões técnicas

| Decisão | Justificativa | Alternativas consideradas | Impacto | Status |
|---|---|---|---|---|
| Flutter Web no app autenticado | Alinha stack definida e permite responsividade | Next.js/React | Mantém foco no app, não em SEO | Assumida |
| Firebase Auth | Reduz esforço de auth e recuperação | Auth0, Cognito, custom auth | Acelera MVP, cria lock-in moderado | Assumida |
| Firestore | Integração Firebase e velocidade MVP | PostgreSQL/Supabase | Exige modelagem cuidadosa | Assumida |
| Node.js + Express + TypeScript | Simples, maduro e adequado a BFF/API | NestJS, Fastify | Menos estrutura, mais disciplina exigida | Assumida |
| Cloud Run | Revisões, rollback, contêiner HTTP | Cloud Functions | Mais controle operacional | Assumida |
| Backend como fonte de verdade | Segurança para financeiro, RBAC e webhooks | BaaS direto do frontend | Mais código, mais segurança | Assumida |
| Gateway abstraído | Permite trocar provedor | Acoplamento direto Asaas | Reduz retrabalho futuro | Assumida |
| Mensagem copiável sem WhatsApp integrado | Menor risco/custo/compliance | WhatsApp Business API | Menos automação no MVP | Assumida |
| Exclusão física evitada | Preserva histórico e auditoria | Delete direto | Requer estados inativo/cancelado | Assumida |
| Auditoria separada de logs técnicos | Rastreabilidade de negócio | Apenas Cloud Logging | Facilita investigação e compliance | Assumida |
| Riverpod no Flutter | Previsibilidade e testabilidade | Bloc, Provider | Premissa a validar pela equipe Flutter | Recomendada |
| Zod no backend | Validação explícita | Joi, Yup, class-validator | Schemas consistentes | Recomendada |
| Pino para logs | Logs estruturados performáticos | Winston | Observabilidade simples | Recomendada |

---

## 14. Lacunas e perguntas pendentes

### Bloqueadoras antes de piloto real

| Lacuna | Por que bloqueia piloto real | Responsável sugerido | Decisão temporária |
|---|---|---|---|
| Política de privacidade, termos e retenção | Haverá dados pessoais/financeiros reais | Jurídico/DPO | Minimização + revisão antes de produção real |
| Gateway final e contrato comercial | Afeta cobrança real, taxas, webhooks e onboarding | Produto/Financeiro/Tech | Adapter mock/sandbox até contrato |
| Conta de produção Google/Firebase e billing | Necessário para deploy produtivo | Tech/Ops | Usar projetos separados dev/stg/prod |
| Processo de suporte ao piloto | Usuários reais precisarão de atendimento | Produto/CS | Canal manual e runbook mínimo |

### Não bloqueadoras

| Lacuna | Decisão padrão | Validar quando |
|---|---|---|
| Nicho-piloto exato | Serviços recorrentes/agências/consultorias/B2B | Antes da aquisição piloto |
| Importação de planilhas | Fora do MVP | Após 5-10 pilotos reclamarem da migração |
| Exportação de relatórios | Could; priorizar relatórios em tela | F7 ou pós-piloto |
| WhatsApp integrado | Fora do MVP | V1.1 se mensagem copiável validar uso |
| Fiscal | Fora do MVP | V1.1/futuro via API especializada |
| IA generativa | Fora do MVP | Após dados e rotinas estabilizadas |

---

## 15. Próximos passos recomendados

1. Criar repositório e estrutura F0.
2. Definir padrão de nomes de coleções, entidades e permissões.
3. Configurar Firebase/GCP para development e staging.
4. Implementar API base com healthcheck, requestId, error handler e logs sanitizados.
5. Implementar Auth/onboarding/RBAC antes de qualquer módulo operacional.
6. Criar testes de tenant isolation desde F1.
7. Implementar clientes e contatos.
8. Implementar propostas e conversão.
9. Implementar financeiro e baixa.
10. Implementar cobrança mock/sandbox e webhook idempotente.
11. Implementar dashboard acionável.
12. Fechar relatórios, auditoria e configurações.
13. Executar hardening, acessibilidade, smoke e rollback.
14. Revisar jurídico/LGPD antes de dados reais.
15. Iniciar piloto controlado com 10 a 15 empresas.

---

## 16. Resumo final para execução por agente

### Primeira fase

Começar pela **F0 — Fundação técnica**.

### Primeiras tarefas

| Ordem | Tarefa | Resultado esperado |
|---|---|---|
| 1 | T-001 Criar monorepo | Estrutura `/apps`, `/infra`, `/docs`, `/tests` |
| 2 | T-002 Criar Flutter Web app | App base rodando no Chrome |
| 3 | T-003 Criar API Express TS | `/health` responde OK |
| 4 | T-006 Configurar emuladores Firebase | Auth/Firestore/Storage locais |
| 5 | T-007 Criar CI base | PR executa lint/test/build |

### Arquivos iniciais

```text
apps/mobile_web_flutter/
apps/api/src/index.ts
apps/api/src/app.ts
apps/api/src/middlewares/request-id.ts
apps/api/src/middlewares/error-handler.ts
apps/api/src/routes/health.routes.ts
infra/firebase/firebase.json
infra/firebase/firestore.rules
infra/firebase/firestore.indexes.json
infra/firebase/storage.rules
infra/scripts/setup-dev.ps1
infra/scripts/deploy-staging.ps1
docs/architecture.md
docs/commands.md
```

### Comandos iniciais

```powershell
pwsh infra/scripts/setup-dev.ps1
firebase emulators:start

cd apps/api
npm ci
npm run lint
npm test
npm run build

cd ../mobile_web_flutter
flutter pub get
flutter analyze
flutter test
flutter build web --release
```

### Critérios de sucesso do primeiro checkpoint

- App Flutter abre localmente.
- API responde `/health`.
- Emuladores rodam.
- CI passa.
- Logs têm requestId.
- Nenhum segredo está no repositório.
- Documentação de comandos existe.

### Próximo checkpoint de validação

Após F0, avançar para **F1 — Auth, empresa e RBAC**. O checkpoint de F1 só deve ser considerado aprovado quando houver criação de empresa, admin membership, bloqueio por papel e teste cross-tenant automatizado.

