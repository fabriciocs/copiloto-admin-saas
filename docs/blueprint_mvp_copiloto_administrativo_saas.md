# Especificação revisada e blueprint técnico seguro — MVP Copiloto Administrativo SaaS

**Data:** 2026-05-06  
**Versão:** 1.0  
**Produto:** Copiloto Administrativo SaaS  
**Fase:** Especificação revisada + arquitetura técnica para MVP  
**Stack priorizada:** Flutter Web, Firebase, Node.js, Express, Firebase Admin SDK, Google Cloud Run, Firebase CLI, Google Cloud CLI e PowerShell.

---

## 1. Entendimento do objetivo real

O objetivo real não é construir um ERP completo para pequenos negócios. O objetivo é lançar um MVP de SaaS que reduza a carga mental administrativa de donos-operadores, respondendo diariamente à pergunta: **“O que preciso fazer hoje para vender, receber e manter meu caixa saudável?”**

O produto deve atuar como um copiloto financeiro-comercial para pequenos negócios brasileiros, principalmente prestadores de serviço recorrente, consultorias, agências, pequenos B2B, clínicas pequenas e assistências técnicas. O foco do MVP é gerar valor rápido por meio de dashboard operacional, clientes, CRM simples, propostas, contas a pagar/receber, cobrança integrada, alertas, previsão simples de caixa e multiusuário básico.

### Problema central

Pequenos negócios perdem dinheiro, tempo e previsibilidade porque suas rotinas comerciais e financeiras ficam espalhadas entre planilhas, WhatsApp, bancos, e-mails e anotações. Isso gera cobranças esquecidas, propostas sem acompanhamento, inadimplência, baixa previsibilidade de caixa e retrabalho.

### Métrica norteadora do MVP

A métrica de valor deve ser a proporção de ações críticas tratadas a partir do dashboard: cobranças vencidas cobradas, propostas retomadas, contas baixadas e tarefas concluídas.

### Escopo do MVP

Entram no MVP: cadastro de empresa, usuários, permissões básicas, clientes, contatos, oportunidades, propostas, contas a pagar, contas a receber, cobranças com parceiro externo, mensagem copiável de cobrança, dashboard de ações, alertas, tarefas, relatórios básicos, auditoria e configurações básicas.

Ficam fora do MVP: ERP completo, estoque, contabilidade própria, emissão fiscal nativa, app mobile nativo, IA generativa complexa, Open Finance obrigatório, marketplace, folha de pagamento e automações avançadas.

---

## 2. Dúvidas, ambiguidades e lacunas

| Categoria | Item/lacuna | Impacto | Por que importa | Pergunta | Decisão padrão sugerida | Bloqueia arquitetura? |
|---|---|---|---|---|---|---|
| Negócio | Nicho-piloto exato | Alto | Define linguagem, onboarding e exemplos | Começar com qual segmento? | Serviços recorrentes, consultorias, agências e pequenos B2B | Não, se aceitarmos premissa |
| Integração | Parceiro de pagamento | Alto | Define webhooks, meios, status e onboarding financeiro | Qual provedor será usado? | Abstrair gateway; usar Asaas como referência inicial | Não |
| Comunicação | E-mail transacional | Médio | Afeta convites e documentos | Terá envio nativo de e-mail no MVP? | Sim apenas para convite/recuperação via Firebase e eventos essenciais | Não |
| Comunicação | WhatsApp integrado | Médio | WhatsApp exige regras, custos e aprovação | Automatizar WhatsApp no MVP? | Não; mensagem copiável | Não |
| Dados | CPF/CNPJ obrigatório | Médio | Aumenta coleta de dados pessoais | Exigir CPF/CNPJ de clientes? | Opcional; obrigatório só se parceiro exigir | Não |
| Segurança | Perfis de acesso | Alto | Afeta RBAC, regras e UX | Quais perfis exatos? | Admin, financeiro, comercial, leitura/gestor | Não |
| Produto | Importação de planilhas | Médio | Reduz fricção de migração | Importar planilha no MVP? | Não obrigatório; usar cadastro manual no MVP | Não |
| Operação | Suporte e onboarding | Médio | Pode afetar adoção | Haverá onboarding assistido? | Checklist guiado no app + base de ajuda simples | Não |
| LGPD | Base legal e retenção | Alto | Dados pessoais e financeiros são sensíveis operacionalmente | Qual política jurídica final? | Minimização, consentimento quando aplicável, contrato/legítimo interesse e exclusão/anonimização | Não, mas exige revisão jurídica |
| Deploy | Ambientes | Alto | Evita testar em produção | Terá staging? | development, staging e production | Não |
| Observabilidade | Alertas operacionais | Médio | Facilita diagnóstico | Qual ferramenta de alerta? | Cloud Logging/Error Reporting inicialmente | Não |
| Escala | Volume esperado | Médio | Afeta Firestore e índices | Quantos clientes/contas por empresa no piloto? | Até 100 empresas, 5 usuários por empresa e 10 mil documentos por empresa no piloto | Não |

---

## 3. Decisões assumidas

| Decisão/premissa | Tipo | Justificativa | Risco se errada | Como validar |
|---|---|---|---|---|
| Posicionar como copiloto financeiro-comercial | Produto | Evita virar ERP genérico | Mensagem não ressoar no mercado | Entrevistas e landing page |
| Começar por serviços recorrentes, consultorias, agências e pequenos B2B | Negócio | Maior dor de cobrança, proposta e caixa | Nicho ainda amplo | Piloto com 10 a 15 empresas |
| Flutter Web responsivo no MVP | Técnica | Uma base para web responsivo e futura evolução mobile | SEO/landing não ideal | Separar app do site público |
| Firebase Authentication | Técnica/segurança | Reduz esforço de autenticação e recuperação de acesso | Lock-in Firebase | Abstrair auth no backend |
| Firestore como banco operacional | Técnica | Simplicidade, tempo real, escalabilidade gerenciada e integração Firebase | Consultas relacionais complexas | Modelagem por agregados e índices |
| Node.js + Express em Cloud Run | Técnica | APIs e webhooks com contêiner versionável | Mais infraestrutura que Cloud Functions | Templates e CI/CD automatizado |
| Firebase Admin SDK no backend | Técnica/segurança | Validação de tokens, custom claims, acesso administrativo seguro | Mau uso pode burlar regras | Centralizar acesso privilegiado no backend |
| Cloud Run para API e jobs HTTP | Infra | Revisões, rollback e deploy de contêiner | Custo/complexidade inicial | Orçamento e limites por ambiente |
| Mensagem copiável no MVP em vez de WhatsApp integrado | Produto/compliance | Reduz risco e dependência externa | Menor automação percebida | Medir uso do botão “copiar mensagem” |
| Cobrança via gateway abstraído | Técnica | Permite trocar provedor | Primeira integração incompleta | Contratos de interface e testes de webhook |
| Baixa manual permitida | Operação | Garante continuidade se integração falhar | Divergência com gateway | Auditoria e regras de precedência |
| Exclusão física evitada para registros críticos | Segurança/auditoria | Preserva histórico financeiro | Usuário quer “apagar” | Inativação/cancelamento e anonimização conforme LGPD |
| Logs sem dados sensíveis | Segurança/LGPD | Reduz risco de vazamento | Diagnóstico incompleto | Request ID + payload seguro mascarado |
| Sem IA generativa complexa no MVP | Produto/custo | Evita custo, risco e expectativa | Perda de apelo de “copiloto” | Começar com regras explicáveis |

---

## 4. Premissas

### Produto e negócio

1. O mercado inicial é o Brasil.
2. O usuário principal é dono-operador com baixa tolerância a sistemas complexos.
3. O dashboard é a principal superfície de valor.
4. O piloto validará ativação, recorrência de uso e disposição de pagamento.
5. O MVP deve evitar funcionalidades fiscais, contábeis e de estoque.

### Técnicas

1. O app será Flutter Web responsivo.
2. O backend será Node.js com Express e TypeScript.
3. O banco operacional será Cloud Firestore.
4. A autenticação será Firebase Authentication.
5. A API será executada no Google Cloud Run.
6. Scripts locais e de deploy usarão PowerShell.
7. Configurações sensíveis usarão Secret Manager e variáveis por ambiente.
8. CI/CD terá build, lint, testes, análise de segurança, deploy em staging e promoção controlada para produção.

### Segurança e LGPD

1. Dados serão segregados por `tenantId/companyId`.
2. Acesso será controlado por papéis e permissões.
3. Dados financeiros e pessoais não serão gravados em logs sem mascaramento.
4. A exclusão de dados obedecerá retenção, auditoria e anonimização.
5. O usuário deverá aceitar termos e política de privacidade.
6. Webhooks externos terão verificação de assinatura/segredo quando o provedor permitir.

---

## 5. Especificação revisada pronta para arquitetura

### Nome provisório

**Copiloto Administrativo SaaS**

### Resumo executivo

SaaS para micro e pequenas empresas brasileiras que centraliza clientes, propostas, cobranças, financeiro e tarefas em uma experiência assistiva. O valor central é orientar a rotina diária do empresário com ações claras, priorizadas e rastreáveis.

### Público-alvo

Dono-operador, assistente administrativo e sócio/gestor em pequenos negócios de serviços recorrentes, consultorias, agências, pequenos B2B, clínicas pequenas e assistências técnicas.

### Personas

| Persona | Objetivo | Dor | Necessidade |
|---|---|---|---|
| Dono-operador | Saber o que resolver hoje | Carga mental e falta de previsibilidade | Dashboard acionável |
| Assistente administrativo | Executar cobranças, baixas e cadastros | Falta de histórico e prioridade | Lista de tarefas e permissões |
| Sócio/gestor | Acompanhar saúde financeira e comercial | Indicadores dispersos | Relatórios e visão consolidada |

### Funcionalidades do MVP

| Módulo | Funcionalidades |
|---|---|
| Conta e empresa | Cadastro, configurações básicas, logotipo, preferências |
| Usuários e permissões | Convite, perfis, remoção, usuário admin obrigatório |
| Clientes e contatos | CRUD, inativação, histórico consolidado |
| CRM simples | Pipeline padrão, oportunidades, próximo passo |
| Propostas | Criação, itens, valores, validade, PDF/link, status, conversão em conta a receber |
| Financeiro | Contas a pagar/receber, baixa total/parcial, status, caixa previsto |
| Cobranças | Criação via parceiro, link, status, webhook, mensagem copiável |
| Dashboard | Atenção hoje, cobranças vencidas, contas de hoje, propostas paradas, caixa previsto |
| Alertas e tarefas | Geração por regras, conclusão, adiamento, dispensa |
| Relatórios básicos | Contas, inadimplência, propostas, pipeline e caixa previsto |
| Auditoria | Logs de ações críticas |
| Configurações | Prazos de alerta, dados da empresa, preferências de cobrança |

### Fora do escopo

ERP completo, estoque, contabilidade, emissão fiscal nativa, Open Finance, WhatsApp automático, IA generativa complexa, app mobile nativo, multiempresa avançado, marketplace, folha de pagamento e compras avançadas.

### Regras de negócio essenciais

1. Todo registro operacional pertence a uma empresa.
2. Todo usuário acessa dados apenas de empresas às quais pertence.
3. Cliente pode ter múltiplos contatos.
4. Proposta deve ter validade.
5. Proposta vencida não pode ser aceita sem revisão/nova versão.
6. Proposta aceita pode gerar conta a receber e cobrança.
7. Conta vencida com saldo em aberto é inadimplente.
8. Pagamento parcial mantém saldo residual.
9. Status confirmado pelo parceiro prevalece sobre edição manual, exceto ajuste administrativo auditado.
10. Exclusão física de registros financeiros deve ser evitada.
11. Dashboard deve sugerir ação, não apenas exibir indicador.
12. Logs críticos devem registrar usuário, empresa, entidade, ação, data e request ID.

### Dados necessários

Empresas, usuários, memberships, clientes, contatos, oportunidades, propostas, itens de proposta, contas a receber, contas a pagar, cobranças, pagamentos/baixas, tarefas, alertas, interações, configurações, integrações externas e logs de auditoria.

### Permissões e papéis

| Papel | Descrição |
|---|---|
| Administrador | Gerencia empresa, usuários, integrações, permissões e tudo no financeiro/comercial |
| Operador financeiro | Clientes, contas, cobranças, pagamentos e relatórios financeiros |
| Operador comercial | Clientes, oportunidades, propostas e follow-ups; financeiro limitado |
| Leitura/Gestor | Dashboard, relatórios e visualização autorizada |

### Requisitos não funcionais

Responsividade, carregamento inicial do dashboard em até 3 segundos para volume piloto, segregação multi-tenant, autenticação segura, RBAC, logs de auditoria, backup, LGPD, criptografia em trânsito, logs sem dados sensíveis, rastreabilidade de integrações, disponibilidade inicial-alvo de 99,5%, acessibilidade básica e deploy com rollback.

### Critérios de aceite gerais

1. Usuário consegue criar empresa, cliente, cobrança e ver ação no dashboard sem suporte.
2. Permissões bloqueiam ações e dados indevidos.
3. Status financeiro permanece consistente após baixa parcial, total, vencimento e cancelamento.
4. Falhas de integração geram mensagem acionável e log seguro.
5. Dashboard prioriza itens vencidos/críticos.
6. Toda ação crítica gera log de auditoria.
7. MVP entrega valor sem depender de fiscal, Open Finance ou WhatsApp automático.

### Métricas de sucesso

| Métrica | Meta inicial |
|---|---|
| Primeira cobrança criada | 60% dos novos usuários em até 7 dias |
| Primeira proposta enviada | 40% dos novos usuários em até 7 dias |
| Uso semanal do dashboard | 50% das empresas ativas |
| Redução de cobranças sem ação | 30% no piloto |
| Alertas tratados | 40% dos alertas gerados |
| Propostas com próximo passo | 70% das propostas abertas |
| Conversão piloto para pago | 20% dos pilotos qualificados |

---

## 6. Checklist de prontidão para arquitetura

| Item | Status | Observação |
|---|---|---|
| Objetivo claro | Pronto | Copiloto financeiro-comercial |
| Público-alvo | Parcialmente pronto | Nicho-piloto ainda deve ser validado |
| Escopo MVP | Pronto | Módulos Must definidos |
| Fora de escopo | Pronto | Fiscal, estoque, IA complexa e ERP fora |
| Regras de negócio | Pronto | Ciclos principais definidos |
| Dados | Pronto | Entidades mapeadas |
| Integrações | Parcialmente pronto | Pagamento precisa de provedor final |
| Segurança mínima | Pronto | Auth, RBAC, tenant isolation e auditoria |
| LGPD/privacidade | Parcialmente pronto | Requer revisão jurídica |
| Critérios de aceite | Pronto | Testáveis |
| Restrições técnicas | Pronto | Stack definida |
| Riscos críticos | Pronto | Mapeados com mitigação |
| Início da arquitetura | Pronto | Sem bloqueadores reais |

**Conclusão:** não há bloqueadores técnicos para o blueprint. O provedor de pagamento e nicho-piloto podem ser tratados como decisões configuráveis ou validações paralelas.

---

# 7. Blueprint técnico

## 7.1 Visão técnica

O MVP será uma aplicação SaaS multi-tenant, responsiva, baseada em Flutter Web, Firebase Authentication, Firestore, Node.js/Express e Cloud Run. A arquitetura privilegia segurança, velocidade de entrega, baixo atrito operacional e evolução modular.

### Objetivos técnicos

- Entregar MVP testável em ciclos curtos.
- Proteger dados por empresa.
- Permitir integração segura com parceiro de cobrança.
- Manter auditoria de ações críticas.
- Minimizar coleta e exposição de dados pessoais.
- Viabilizar rollback e ambientes separados.

### Princípios arquiteturais

1. Segurança por padrão.
2. Menor privilégio.
3. Multi-tenant explícito em todos os dados.
4. Regras de negócio no backend para operações críticas.
5. UI simples e orientada a ação.
6. Integrações externas isoladas por adaptadores.
7. Logs rastreáveis sem dados sensíveis.
8. MVP primeiro, evolução modular depois.

### Trade-offs

| Decisão | Benefício | Custo/risco |
|---|---|---|
| Firestore | Velocidade e integração Firebase | Modelagem exige cuidado com consultas |
| Flutter Web | Reuso futuro mobile | SEO fraco para marketing público |
| Cloud Run | Contêiner versionável e rollback | Mais setup que funções simples |
| Backend obrigatório | Segurança e webhooks robustos | Mais código que BaaS puro |
| Mensagem copiável | Baixa complexidade | Menos automação que WhatsApp integrado |

---

## 7.2 Stack

| Camada | Tecnologia | Justificativa |
|---|---|---|
| Frontend app | Flutter Web | Responsivo, produtivo e evolutivo para mobile |
| Linguagem frontend | Dart | Nativo do Flutter |
| Estado frontend | Riverpod ou Bloc | Previsibilidade e testes |
| Rotas | go_router | Proteção de rotas e deep links |
| Backend API | Node.js + Express + TypeScript | Simples, maduro e adequado a MVP |
| Auth | Firebase Authentication | Login, recuperação e tokens JWT |
| Autorização | Custom claims + memberships no Firestore | RBAC e tenant isolation |
| Banco | Cloud Firestore | NoSQL gerenciado, escalável e integrado |
| Storage | Cloud Storage/Firebase Storage | PDFs de propostas e logotipos |
| Infra API | Google Cloud Run | Contêiner, revisões, rollback e autoscaling |
| Secrets | Secret Manager | Segredos fora do código |
| Logs | Cloud Logging | Logs estruturados |
| Erros | Error Reporting | Diagnóstico inicial |
| CI/CD | GitHub Actions ou Cloud Build | Automação |
| CLI | Firebase CLI + Google Cloud CLI | Deploy e gestão |
| Scripts | PowerShell | Compatível com ambiente solicitado |

### Alternativas consideradas

- **Next.js/NestJS/PostgreSQL:** boa opção para SaaS relacional, mas aumenta setup e foge da prioridade Flutter/Firebase.
- **Cloud Functions:** simples para eventos, mas Cloud Run oferece controle de contêiner, revisões e serviços HTTP mais previsíveis.
- **Supabase/PostgreSQL:** forte em SQL, mas não priorizado por stack desejada.

---

## 7.3 Arquitetura lógica

Camadas:

1. **Flutter Web App:** telas, estado, validação básica, Firebase Auth client e chamadas à API.
2. **API BFF/Backend:** Express, validação, RBAC, regras críticas, integração com pagamento, geração de PDF e auditoria.
3. **Domínio:** serviços de clientes, CRM, propostas, financeiro, cobrança, dashboard e alertas.
4. **Persistência:** Firestore com agregados por empresa.
5. **Integrações:** gateway de pagamento, e-mail transacional futuro, storage.
6. **Observabilidade:** logs, métricas, request ID e auditoria.
7. **Administração:** scripts de ambiente, seed, deploy e rollback.

### Limite de responsabilidades

| Responsabilidade | Frontend | Backend |
|---|---:|---:|
| Validação de formulário | Sim | Sim |
| Cálculo financeiro autoritativo | Não | Sim |
| Criação de cobrança integrada | Não | Sim |
| Webhook de pagamento | Não | Sim |
| Atualização de custom claims | Não | Sim |
| Auditoria crítica | Não | Sim |
| Listagens simples | Sim/API | Sim |
| Regras de segurança | Sim como UX | Sim como fonte de verdade |

---

## 7.4 Diagrama textual

```text
[Usuário]
   |
   v
[Flutter Web App]
   | Firebase Auth SDK
   v
[Firebase Authentication]
   |
   | ID Token
   v
[Cloud Run API - Node.js/Express]
   |-- middleware: requestId, auth, tenant, RBAC, rate limit
   |-- módulos: clientes, CRM, propostas, financeiro, cobranças, dashboard
   |-- adaptador: parceiro de pagamento
   |-- serviço: PDF/proposta
   |-- serviço: auditoria
   |
   +--> [Cloud Firestore]
   +--> [Cloud Storage/Firebase Storage]
   +--> [Secret Manager]
   +--> [Cloud Logging / Error Reporting]
   +--> [Parceiro de pagamento]
             |
             v
        [Webhook Cloud Run]
```

---

## 7.5 Arquitetura física/deploy

### Ambientes

| Ambiente | Uso | Projeto recomendado |
|---|---|---|
| development | Desenvolvimento local/emuladores | `copiloto-dev` |
| staging | Homologação e testes integrados | `copiloto-stg` |
| production | Produção | `copiloto-prod` |

### Serviços

| Serviço | Ambiente | Descrição |
|---|---|---|
| `copiloto-api` | Todos | API Express em Cloud Run |
| `copiloto-web` | Todos | Flutter Web em Firebase Hosting |
| Firestore | Todos | Banco operacional |
| Firebase Auth | Todos | Usuários e tokens |
| Cloud Storage | Todos | PDFs/logotipos |
| Secret Manager | Stg/Prod | Segredos de gateway e JWT webhook |
| Cloud Scheduler | Futuro/MVP opcional | Jobs de alertas e vencimentos |
| Cloud Tasks/Pub/Sub | Futuro | Processos assíncronos |

### Variáveis por ambiente

| Variável | Descrição | Sensível |
|---|---|---|
| `APP_ENV` | dev/staging/production | Não |
| `GCP_PROJECT_ID` | Projeto GCP | Não |
| `FIREBASE_PROJECT_ID` | Projeto Firebase | Não |
| `PAYMENT_PROVIDER` | Ex.: asaas | Não |
| `PAYMENT_API_BASE_URL` | URL da API do parceiro | Não |
| `PAYMENT_API_KEY` | Chave do parceiro | Sim |
| `PAYMENT_WEBHOOK_SECRET` | Segredo para webhook | Sim |
| `CORS_ALLOWED_ORIGINS` | Origens autorizadas | Não |
| `LOG_LEVEL` | Nível de log | Não |
| `RATE_LIMIT_WINDOW_MS` | Janela rate limit | Não |
| `RATE_LIMIT_MAX` | Limite por janela | Não |

### Domínios

| Tipo | Exemplo |
|---|---|
| App produção | `app.seudominio.com.br` |
| API produção | `api.seudominio.com.br` |
| Staging app | `stg-app.seudominio.com.br` |
| Staging API | `stg-api.seudominio.com.br` |

### Deploy e rollback

- Build de imagem Docker.
- Deploy em Cloud Run com nova revisão.
- Teste de healthcheck.
- Promoção gradual ou 100% conforme ambiente.
- Rollback por tráfego para revisão anterior.
- Firebase Hosting com canal preview para staging.
- Firestore rules/indexes versionados no repositório.

---

## 7.6 Módulos

| Módulo | Objetivo | Dados principais | Regras críticas |
|---|---|---|---|
| Conta/Empresa | Cadastro e configuração do tenant | companies, settings | Admin obrigatório |
| Usuários/Permissões | Convites e RBAC | users, memberships | Menor privilégio |
| Clientes | Cadastro e histórico | clients, contacts | Isolamento por empresa |
| CRM | Pipeline e oportunidades | opportunities, tasks | Próximo passo |
| Propostas | Documento comercial | proposals, proposalItems | Validade e status |
| Financeiro | Contas e caixa | receivables, payables, payments | Consistência de saldo |
| Cobrança | Links e status | charges, integrationEvents | Webhook confiável |
| Dashboard | Priorização diária | alerts, computed summaries | Ação sugerida |
| Alertas/Tarefas | Execução de rotina | alerts, tasks | Conclusão/adiamento |
| Relatórios | Consultas sintéticas | views/queries | Filtros por período/status |
| Auditoria | Rastreabilidade | auditLogs | Sem dados sensíveis |
| Configurações | Preferências | companySettings | Apenas admin |

---

## 7.7 Estrutura de pastas

```text
/copiloto-saas
  /apps
    /mobile_web_flutter
      /lib
        /app
          app.dart
          router.dart
          theme.dart
        /core
          auth/
          config/
          errors/
          http/
          permissions/
          widgets/
        /features
          dashboard/
          clients/
          crm/
          proposals/
          finance/
          charges/
          tasks/
          reports/
          settings/
        /shared
          models/
          validators/
          formatters/
      /test
      /integration_test
      pubspec.yaml

    /api
      /src
        /config
        /middlewares
          auth.middleware.ts
          tenant.middleware.ts
          rbac.middleware.ts
          rate-limit.middleware.ts
          error.middleware.ts
          request-id.middleware.ts
        /modules
          auth/
          companies/
          users/
          clients/
          crm/
          proposals/
          finance/
          charges/
          dashboard/
          tasks/
          reports/
          audit/
          integrations/
        /shared
          errors/
          logger/
          validators/
          firestore/
          security/
          utils/
        app.ts
        server.ts
      /test
        unit/
        integration/
        contract/
      Dockerfile
      package.json
      tsconfig.json

  /infra
    /firebase
      firestore.rules
      firestore.indexes.json
      storage.rules
      firebase.json
    /cloud-run
      service.staging.yaml
      service.production.yaml
    /scripts
      setup-dev.ps1
      deploy-staging.ps1
      deploy-prod.ps1
      rollback-cloudrun.ps1
      seed-dev.ps1
      export-firestore-indexes.ps1

  /docs
    architecture.md
    api-contracts.md
    data-model.md
    security-lgpd.md
    runbook.md
    testing-strategy.md

  /tests
    e2e/
    security/
    load/
```

---

## 7.8 Dados

### Estratégia de modelagem Firestore

Usar `companyId` em todos os documentos e preferir coleções top-level com filtros por empresa para facilitar consultas e índices. Para histórico consolidado, usar consultas por entidade vinculada e coleções de eventos/auditoria.

### Coleções principais

```text
companies/{companyId}
users/{userId}
memberships/{membershipId}
clients/{clientId}
contacts/{contactId}
opportunities/{opportunityId}
proposals/{proposalId}
proposalItems/{itemId}
receivables/{receivableId}
payables/{payableId}
payments/{paymentId}
charges/{chargeId}
tasks/{taskId}
alerts/{alertId}
interactions/{interactionId}
auditLogs/{auditLogId}
integrationConfigs/{integrationConfigId}
integrationEvents/{integrationEventId}
```

### Modelo de dados resumido

| Entidade | Campos essenciais | Sensível | Índices/restrições |
|---|---|---|---|
| Company | id, name, legalName, document, email, segment, status, createdAt | Sim | status, createdAt |
| User | id, name, email, phone, status, createdAt, lastLoginAt | Sim | email único via Auth |
| Membership | id, companyId, userId, role, status, permissions, createdAt | Sim | companyId+userId |
| Client | id, companyId, name, type, document, email, phone, status, notes, createdAt | Sim | companyId+status+name |
| Contact | id, companyId, clientId, name, email, phone, isPrimary | Sim | companyId+clientId |
| Opportunity | id, companyId, clientId, title, value, stage, status, ownerId, nextStepAt | Não/baixo | companyId+stage+status |
| Proposal | id, companyId, number, clientId, opportunityId, validUntil, total, status, pdfUrl, sentAt | Sim | companyId+status+validUntil |
| ProposalItem | id, companyId, proposalId, description, quantity, unitValue, total | Não | companyId+proposalId |
| Receivable | id, companyId, clientId, description, originalAmount, paidAmount, balance, dueDate, status | Sim | companyId+status+dueDate |
| Payable | id, companyId, description, supplierName, originalAmount, paidAmount, balance, dueDate, status | Sim | companyId+status+dueDate |
| Charge | id, companyId, receivableId, clientId, provider, method, amount, dueDate, status, paymentUrl, externalId | Sim | companyId+status+dueDate; externalId |
| Payment | id, companyId, targetType, targetId, amount, paidAt, method, source, createdBy | Sim | companyId+targetId |
| Task | id, companyId, title, responsibleId, dueAt, status, linkedType, linkedId, priority | Não | companyId+responsibleId+status+dueAt |
| Alert | id, companyId, type, severity, message, suggestedAction, linkedType, linkedId, status | Não | companyId+status+severity+createdAt |
| AuditLog | id, companyId, actorUserId, action, entityType, entityId, requestId, ipHash, createdAt | Sim | companyId+entityId+createdAt |
| IntegrationEvent | id, companyId, provider, eventType, externalId, status, receivedAt, processedAt | Sim | provider+externalId |

### Retenção, auditoria e exclusão

| Dado | Retenção sugerida | Exclusão/anonimização |
|---|---|---|
| Usuário | Enquanto conta ativa + prazo legal/contratual | Anonimizar nome/telefone se possível |
| Cliente | Enquanto necessário para operação | Inativar; anonimizar sob solicitação quando legalmente possível |
| Financeiro | Retenção por obrigação contratual/legal | Cancelar/inativar; evitar exclusão física |
| Logs de auditoria | 12 a 24 meses no MVP | Mascarar IP e payload |
| Eventos de integração | 6 a 12 meses | Payload seguro e truncado |
| PDFs de proposta | Enquanto conta ativa | Excluir ao encerrar conta, respeitando retenção |

---

## 7.9 APIs

### Convenções

- Base path: `/api/v1`
- Auth: `Authorization: Bearer <Firebase ID Token>`
- Content-Type: `application/json`
- Paginação: `?limit=25&pageToken=...`
- Filtros: `?status=open&from=2026-05-01&to=2026-05-31`
- Ordenação: `?sort=dueDate:asc`
- Request ID: `X-Request-Id`
- Idempotência em operações críticas: `Idempotency-Key`

### Contratos principais

| Método | Rota | Descrição | Auth | Entrada | Saída | Erros | Observações |
|---|---|---|---|---|---|---|---|
| POST | `/companies` | Criar empresa inicial | Sim | name, segment | company | 400,409 | Cria membership admin |
| GET | `/me` | Perfil e empresas | Sim | - | user, memberships | 401 | Usado no bootstrap |
| POST | `/companies/{companyId}/invites` | Convidar usuário | Admin | email, role | invite | 403,409 | E-mail futuro |
| GET | `/companies/{companyId}/clients` | Listar clientes | Role | filtros | lista | 403 | Paginação obrigatória |
| POST | `/companies/{companyId}/clients` | Criar cliente | Comercial/Fin/Admin | client data | client | 400,403 | Valida duplicidade leve |
| PATCH | `/companies/{companyId}/clients/{id}` | Editar cliente | Comercial/Fin/Admin | patch | client | 403,404 | Auditável |
| POST | `/companies/{companyId}/opportunities` | Criar oportunidade | Comercial/Admin | data | opportunity | 400 | Stage padrão |
| PATCH | `/companies/{companyId}/opportunities/{id}/stage` | Mover estágio | Comercial/Admin | stage | opportunity | 400 | Cria interação |
| POST | `/companies/{companyId}/proposals` | Criar proposta | Comercial/Admin | clientId, items, validUntil | proposal | 400 | Rascunho |
| POST | `/companies/{companyId}/proposals/{id}/send` | Gerar link/PDF e marcar enviada | Comercial/Admin | channel | proposal | 409 | Idempotente |
| POST | `/companies/{companyId}/proposals/{id}/accept` | Marcar aceita | Comercial/Admin | acceptedAt | proposal | 409 | Bloqueia vencida |
| POST | `/companies/{companyId}/proposals/{id}/convert-to-receivable` | Gerar conta a receber | Fin/Admin | dueDate | receivable | 409 | Idempotente |
| GET | `/companies/{companyId}/receivables` | Listar contas a receber | Fin/Admin/Gestor | filtros | lista | 403 | Valores protegidos |
| POST | `/companies/{companyId}/receivables` | Criar conta a receber | Fin/Admin | data | receivable | 400 | Calcula saldo |
| POST | `/companies/{companyId}/receivables/{id}/payments` | Registrar baixa | Fin/Admin | amount, paidAt | payment | 400,409 | Atualiza status |
| GET | `/companies/{companyId}/payables` | Listar contas a pagar | Fin/Admin/Gestor | filtros | lista | 403 | Paginação |
| POST | `/companies/{companyId}/payables` | Criar conta a pagar | Fin/Admin | data | payable | 400 | Caixa previsto |
| POST | `/companies/{companyId}/charges` | Criar cobrança | Fin/Admin | receivableId, method | charge | 400,502 | Idempotente |
| POST | `/webhooks/payments/{provider}` | Receber webhook | Assinatura/segredo | payload externo | ack | 400,401 | Sem Firebase Auth |
| GET | `/companies/{companyId}/dashboard/today` | Dashboard operacional | Role | date | cards/alerts | 403 | Agregado |
| POST | `/companies/{companyId}/alerts/{id}/resolve` | Resolver alerta | Role | action | alert | 403,404 | Auditável |
| GET | `/companies/{companyId}/reports/cashflow` | Caixa previsto | Fin/Admin/Gestor | período | relatório | 403 | Export futuro |

### Validação

- Usar Zod/Joi no backend.
- Nunca confiar em valores calculados enviados pelo cliente.
- Valores monetários em centavos inteiros (`amountCents`) para evitar erro decimal.
- Datas em ISO 8601.
- Status via enum fechado.

### Erros padronizados

```json
{
  "error": {
    "code": "FORBIDDEN",
    "message": "Você não tem permissão para executar esta ação.",
    "requestId": "req_123",
    "details": []
  }
}
```

### Rate limiting inicial

| Rota | Limite sugerido |
|---|---|
| Auth/bootstrap | 60/min por IP |
| APIs CRUD | 300/min por usuário |
| Criação de cobrança | 30/min por empresa |
| Webhook | 600/min por provedor/IP permitido |
| Exportações | 10/min por empresa |

---

## 7.10 Frontend/UX

### Telas Flutter

| Tela | Objetivo | Estados | Permissões |
|---|---|---|---|
| Login | Entrar/recuperar acesso | loading, error | Público |
| Onboarding empresa | Criar empresa e segmento | empty, saving | Usuário autenticado |
| Dashboard | Atenção hoje | loading, empty, error, loaded | Todos |
| Clientes | Listar, buscar e criar | loading, empty, filtered | Comercial/Fin/Admin |
| Detalhe cliente | Histórico consolidado | tabs | Comercial/Fin/Admin/Gestor |
| Pipeline | Kanban de oportunidades | loading, dragging | Comercial/Admin |
| Propostas | Lista e status | filtros | Comercial/Admin |
| Editor de proposta | Itens, validade, valores | draft, validation | Comercial/Admin |
| Financeiro | Contas a pagar/receber | filtros por status | Fin/Admin/Gestor |
| Cobranças | Links e status | created, failed, paid | Fin/Admin |
| Caixa previsto | Entradas/saídas/saldo | período | Fin/Admin/Gestor |
| Tarefas/alertas | Prioridades | today, overdue | Todos conforme vínculo |
| Relatórios | Sintéticos | filtros | Fin/Admin/Gestor |
| Usuários | Convites e perfis | pending, active | Admin |
| Configurações | Empresa e alertas | saving | Admin |

### Componentes

Cards de atenção, badge de status, botão “Cobrar agora”, botão “Copiar mensagem”, tabela responsiva, Kanban, timeline de histórico, formulário monetário, date picker, empty state orientado a ação, banners de erro de integração.

### Validações frontend

- Campos obrigatórios.
- E-mail válido.
- Datas futuras quando necessário.
- Valor maior que zero.
- Validade de proposta obrigatória.
- Bloqueio visual conforme permissões.

### Acessibilidade e responsividade

- Layout funcional a partir de 360px.
- Navegação por teclado em formulários.
- Labels claros.
- Contraste adequado.
- Mensagens de erro próximas ao campo.
- Botões com texto explícito, não só ícone.

### Sessão

- Firebase Auth mantém sessão.
- Interceptor injeta ID Token nas chamadas.
- Refresh automático de token.
- Logout limpa estado local.
- Rotas protegidas por autenticação e membership ativo.

---

## 7.11 Backend/serviços

### Middlewares

| Middleware | Função |
|---|---|
| `requestId` | Gera/propaga request ID |
| `logger` | Log estruturado |
| `auth` | Valida Firebase ID Token |
| `tenant` | Valida membership e companyId |
| `rbac` | Checa papel/permissão |
| `validate` | Valida schema da entrada |
| `rateLimit` | Limita abuso |
| `errorHandler` | Normaliza erros |
| `audit` | Registra ações críticas |

### Serviços de domínio

| Serviço | Casos de uso |
|---|---|
| CompanyService | Criar empresa, atualizar configurações |
| UserService | Convites, memberships, roles |
| ClientService | CRUD cliente/contato, histórico |
| CrmService | Oportunidades, estágios, próximos passos |
| ProposalService | Propostas, itens, PDF/link, status |
| FinanceService | Contas, saldos, baixas, caixa previsto |
| ChargeService | Criar cobrança, sincronizar status, mensagem |
| DashboardService | Gerar cards, alertas e prioridades |
| AlertService | Gerar/resolver/adiar alertas |
| AuditService | Registrar ações críticas |
| IntegrationService | Adaptadores e webhooks |

### Jobs

| Job | Frequência | Objetivo |
|---|---|---|
| `update-overdue-statuses` | Diário | Marcar vencidos |
| `generate-daily-alerts` | Diário e sob demanda | Criar alertas do dashboard |
| `sync-open-charges` | A cada 30/60 min, se necessário | Reconciliar cobranças abertas |
| `cleanup-old-events` | Semanal/mensal | Retenção de eventos/logs |

No MVP, jobs podem ser endpoints protegidos acionados por Cloud Scheduler.

---

## 7.12 Integrações

### Gateway de pagamento

| Item | Definição |
|---|---|
| Finalidade | Gerar cobrança Pix/boleto/cartão/link e receber status |
| Dados enviados | Cliente, valor, vencimento, descrição, referência interna |
| Dados recebidos | ID externo, link, status, data de pagamento, erro |
| Auth | API key/secret no Secret Manager |
| Riscos | Falha de API, webhook duplicado, status divergente |
| Mitigação | Idempotência, retries, verificação de assinatura, auditoria |
| Timeout | 5 a 10 segundos |
| Retry | Exponencial em falhas transitórias |
| Fallback | Baixa manual e mensagem copiável |
| Logs | Sem payload sensível completo |

### E-mail transacional

MVP mínimo: usar Firebase Authentication para recuperação/convite quando aplicável. Serviço transacional dedicado pode entrar para convites, notificações e documentos depois.

### WhatsApp

Fora do MVP integrado. O MVP gera mensagem copiável com nome, valor, vencimento e link de cobrança.

### Fiscal

Fora do MVP. V1.1 pode integrar NFE.io, PlugNotas ou equivalente via adaptador fiscal.

---

## 7.13 Autenticação/autorização

### Autenticação

- Login por e-mail/senha no Firebase Authentication.
- Recuperação de senha via Firebase.
- Bloqueio de usuários inativos via membership e, quando necessário, custom claims.
- Tokens validados no backend com Firebase Admin SDK.

### Autorização

Combinar:

1. **Custom claims** para informações globais simples e/ou roles de alto nível.
2. **Memberships no Firestore** para autorização por empresa.
3. **RBAC no backend** como fonte de verdade para operações críticas.
4. **Security Rules** para acesso direto mínimo, se algum dado for lido diretamente pelo app.

### Papéis

| Papel | Permissões principais |
|---|---|
| Admin | Todas, incluindo usuários, integrações e configurações |
| Financeiro | Clientes, contas, cobranças, baixas, relatórios financeiros |
| Comercial | Clientes, oportunidades, propostas e tarefas comerciais |
| Gestor/leitura | Dashboard e relatórios permitidos |

### Proteção de rotas

Frontend oculta menus sem permissão, mas backend sempre valida. Rotas críticas exigem `companyId`, membership ativo e permissão específica.

---

## 7.14 Segurança/privacidade

### Controles mínimos

- HTTPS obrigatório.
- CORS restrito por ambiente.
- Validação e sanitização no backend.
- Rate limiting.
- Proteção contra payload grande.
- Helmet ou headers equivalentes no Express.
- Secrets fora do repositório.
- Logs sem CPF/CNPJ, telefone, e-mail completo ou payload financeiro detalhado.
- Auditoria em ações críticas.
- Backups e restauração testável.
- Firestore rules com negação por padrão.
- Storage rules por `companyId`.
- Webhooks com assinatura/segredo e idempotência.
- Menor privilégio nas service accounts.

### LGPD

| Princípio | Aplicação |
|---|---|
| Finalidade | Coletar dados apenas para operação financeira/comercial |
| Adequação | Campos opcionais quando não necessários |
| Necessidade | CPF/CNPJ opcional salvo exigência do pagamento |
| Transparência | Política de privacidade e termos claros |
| Segurança | RBAC, logs seguros, segregação e criptografia em trânsito |
| Prevenção | Revisão de logs, backup e controle de acesso |
| Livre acesso | Exportação/relatório de dados em evolução |
| Eliminação | Fluxo de encerramento com anonimização quando possível |

### Ameaças principais e mitigação

| Ameaça | Mitigação |
|---|---|
| Acesso cruzado entre empresas | Tenant middleware + regras por companyId + testes |
| Escalada de privilégio | RBAC backend + custom claims controladas |
| Webhook falso | Segredo/assinatura + allowlist quando possível |
| Vazamento em logs | Mascaramento e payload seguro |
| Abuso de cobrança | Rate limit + auditoria + limites por empresa |
| Inconsistência financeira | Transações/batches Firestore + idempotência |
| Exclusão indevida | Soft delete/cancelamento + auditoria |

---

## 7.15 Observabilidade

### Logs estruturados

Campos: `timestamp`, `level`, `requestId`, `companyId`, `userId`, `route`, `method`, `statusCode`, `durationMs`, `errorCode`, `entityType`, `entityId`.

### Métricas

| Métrica | Uso |
|---|---|
| Latência por rota | Performance |
| Taxa de erro 4xx/5xx | Qualidade |
| Falhas de integração | Operação |
| Cobranças criadas/pagas/falhas | Produto/operação |
| Alertas gerados/tratados | Valor entregue |
| Logins e uso do dashboard | Adoção |
| Tempo de geração de dashboard | UX |

### Healthcheck

- `GET /healthz`: processo vivo.
- `GET /readyz`: dependências mínimas prontas.
- Cloud Run com startup/liveness probes quando configurado.

### Alertas

- Erro 5xx acima de limite.
- Falhas de webhook.
- Aumento de latência.
- Exceções não tratadas.
- Falhas de deploy.
- Erros de permissão incomuns.

### Auditoria

Separar logs técnicos de logs de auditoria de negócio. Auditoria deve ser consultável por empresa e entidade, sem expor payload sensível.

---

## 7.16 Testes

### Estratégia

| Tipo | Escopo |
|---|---|
| Unitários backend | Serviços de domínio, cálculos de saldo, status |
| Unitários frontend | View models/controllers, validadores |
| Integração backend | API + Firestore emulator |
| Contrato | Gateway de pagamento e webhooks |
| E2E | Login, cliente, proposta, cobrança, baixa, dashboard |
| Segurança | RBAC, tenant isolation, payload inválido |
| Regras Firestore | Security Rules com Firebase Emulator |
| Carga mínima | Dashboard e listagens com volume piloto |
| Testes manuais | Fluxos críticos em staging |

### Casos críticos automatizáveis

1. Usuário de empresa A não acessa dados da empresa B.
2. Comercial não registra pagamento.
3. Financeiro cria cobrança e recebe link.
4. Webhook duplicado não duplica pagamento.
5. Baixa parcial recalcula saldo.
6. Proposta vencida não é aceita.
7. Dashboard prioriza vencidos.
8. Cancelado não entra no caixa previsto.
9. Logs não contêm dados sensíveis em campos proibidos.
10. Rollback mantém compatibilidade de dados.

### Dados de teste

Criar seeds para empresa demo, admin, financeiro, comercial, gestor, clientes, propostas, contas vencidas, contas a vencer e cobranças com status variados.

---

## 7.17 CI/CD

### Branches

| Branch | Finalidade |
|---|---|
| `main` | Produção |
| `develop` | Integração |
| `feature/*` | Desenvolvimento |
| `hotfix/*` | Correção urgente |

### Pipeline

1. Checkout.
2. Instalar dependências.
3. Lint frontend/backend.
4. Testes unitários.
5. Testes de integração com emuladores.
6. Build Flutter Web.
7. Build Docker API.
8. Análise de dependências.
9. Deploy staging.
10. Smoke tests.
11. Aprovação manual.
12. Deploy produção.
13. Tag/release.
14. Monitoramento pós-deploy.

### Comandos base

```powershell
# Frontend
cd apps/mobile_web_flutter
flutter pub get
flutter test
flutter build web --release

# Backend
cd ../api
npm ci
npm run lint
npm test
npm run build

# Firebase
firebase login
firebase use staging
firebase deploy --only hosting,firestore:rules,firestore:indexes,storage

# Cloud Run
gcloud auth login
gcloud config set project copiloto-stg
gcloud run deploy copiloto-api --source . --region southamerica-east1
```

### Rollback

```powershell
gcloud run services update-traffic copiloto-api `
  --region southamerica-east1 `
  --to-revisions REVISION_ANTERIOR=100
```

### Migrações/versionamento

Firestore não terá migrações SQL, mas deve ter:

- scripts idempotentes de backfill;
- versionamento de schema lógico em docs;
- campos novos com default seguro;
- índices versionados;
- deploy compatível com versões anteriores.

---

## 7.18 Roadmap

### Fase 0 — Validação

- Landing page.
- Protótipo navegável.
- Entrevistas com 10 a 15 empresários.
- Escolha de parceiro de pagamento.
- Definição jurídica mínima.

### Fase 1 — MVP técnico

- Auth, empresa, usuários e RBAC.
- Clientes/contatos.
- Propostas.
- Financeiro.
- Cobrança integrada.
- Dashboard e alertas.
- Auditoria.
- Deploy staging/produção.

### Fase 2 — Piloto

- Onboarding guiado.
- Relatórios básicos.
- Melhorias de UX.
- Ajustes em cobrança.
- Métricas de ativação e retenção.

### Fase 3 — V1.1

- WhatsApp integrado.
- E-mail transacional completo.
- Cobrança recorrente.
- Importação de planilha.
- Conciliação bancária.
- Fiscal via API.
- Permissões avançadas.

### Fase 4 — Futuro

- IA assistiva explicável.
- Open Finance.
- App mobile nativo.
- Analytics avançado.
- Marketplace contábil.
- Estoque simples, se validado.

---

## 7.19 Riscos

| Risco | Tipo | Impacto | Probabilidade | Mitigação | Dono sugerido |
|---|---|---:|---:|---|---|
| Produto virar ERP | Produto | Alto | Alta | Guardrail de escopo e métricas de ação | Produto |
| MVP amplo demais | Prazo | Alto | Alta | Cortar Should/Could se atrasar | Produto/Tech |
| Baixa adoção por complexidade | UX | Alto | Média | Onboarding simples e dashboard acionável | Design |
| Falha no gateway | Operação | Alto | Média | Fallback manual, retries e logs | Tech |
| Status financeiro inconsistente | Técnico | Alto | Média | Testes, transações e idempotência | Tech |
| Vazamento multi-tenant | Segurança | Crítico | Baixa/Média | Testes de isolamento e RBAC | Segurança/Tech |
| Logs com dados sensíveis | LGPD | Alto | Média | Mascaramento e revisão | Tech/DPO |
| Custos acima do esperado | Custo | Médio | Média | Budgets, limites, monitoramento | Operação |
| Nicho amplo demais | Produto | Médio | Alta | Foco em serviços recorrentes | Produto |
| Usuário não alimenta dados | Produto | Alto | Média | Campos mínimos e valor rápido | Design/Produto |
| Dependência de customização | Operação | Médio | Média | Configuração padrão forte | Produto |
| Falta de revisão jurídica | LGPD | Alto | Média | Revisão de termos/política antes do piloto | Jurídico/DPO |

---

## 7.20 Checklist técnico final

| Item | Status |
|---|---|
| Stack definida | Pronto |
| Multi-tenant definido | Pronto |
| Autenticação definida | Pronto |
| RBAC definido | Pronto |
| Modelo de dados inicial | Pronto |
| APIs principais | Pronto |
| Integração de pagamento abstraída | Pronto |
| Webhooks considerados | Pronto |
| Segurança mínima | Pronto |
| LGPD mínima | Parcialmente pronto |
| Observabilidade | Pronto |
| Testes | Pronto |
| CI/CD | Pronto |
| Rollback | Pronto |
| Backups/restauração | Parcialmente pronto |
| Scripts PowerShell | Pronto como diretriz |
| Ambientes | Pronto |
| Custos | Pendente de estimativa com volume real |
| Provedor de pagamento final | Pendente |
| Revisão jurídica | Pendente |

---

## 8. Próximos passos recomendados

1. Validar nicho-piloto com foco em serviços recorrentes, consultorias, agências e pequenos B2B.
2. Escolher parceiro de pagamento e mapear status/webhooks reais.
3. Criar protótipo navegável do dashboard e fluxos: cliente → proposta → cobrança → pagamento → alerta resolvido.
4. Criar repositório monorepo com estrutura proposta.
5. Configurar Firebase/Google Cloud em três ambientes.
6. Implementar autenticação, empresa e RBAC antes de qualquer módulo financeiro.
7. Implementar clientes, propostas e financeiro com testes de consistência.
8. Integrar cobrança por adaptador com fallback manual.
9. Criar dashboard acionável e medir uso.
10. Preparar termos, política de privacidade, retenção e procedimento de exclusão/anonimização.
11. Rodar piloto com 10 a 15 empresas e medir ativação, alertas tratados, cobranças criadas e conversão para pago.

---

## 9. Arquivos inicialmente previstos para implementação

### Backend

- `apps/api/src/server.ts`
- `apps/api/src/app.ts`
- `apps/api/src/middlewares/auth.middleware.ts`
- `apps/api/src/middlewares/tenant.middleware.ts`
- `apps/api/src/middlewares/rbac.middleware.ts`
- `apps/api/src/modules/clients/client.routes.ts`
- `apps/api/src/modules/proposals/proposal.routes.ts`
- `apps/api/src/modules/finance/finance.routes.ts`
- `apps/api/src/modules/charges/charge.routes.ts`
- `apps/api/src/modules/dashboard/dashboard.routes.ts`
- `apps/api/src/shared/firestore/firestore.client.ts`
- `apps/api/src/shared/logger/logger.ts`

### Flutter

- `apps/mobile_web_flutter/lib/app/app.dart`
- `apps/mobile_web_flutter/lib/app/router.dart`
- `apps/mobile_web_flutter/lib/core/auth/auth_controller.dart`
- `apps/mobile_web_flutter/lib/core/http/api_client.dart`
- `apps/mobile_web_flutter/lib/features/dashboard/dashboard_page.dart`
- `apps/mobile_web_flutter/lib/features/clients/clients_page.dart`
- `apps/mobile_web_flutter/lib/features/proposals/proposal_editor_page.dart`
- `apps/mobile_web_flutter/lib/features/finance/finance_page.dart`
- `apps/mobile_web_flutter/lib/features/charges/charges_page.dart`

### Infra/scripts

- `infra/firebase/firebase.json`
- `infra/firebase/firestore.rules`
- `infra/firebase/firestore.indexes.json`
- `infra/firebase/storage.rules`
- `infra/scripts/setup-dev.ps1`
- `infra/scripts/deploy-staging.ps1`
- `infra/scripts/deploy-prod.ps1`
- `infra/scripts/rollback-cloudrun.ps1`

---

## 10. Comandos iniciais sugeridos

```powershell
# Criar estrutura
mkdir copiloto-saas
cd copiloto-saas
mkdir apps, infra, docs, tests

# Flutter
cd apps
flutter create mobile_web_flutter --platforms web

# Backend
mkdir api
cd api
npm init -y
npm install express cors helmet zod firebase-admin pino pino-http express-rate-limit
npm install -D typescript ts-node-dev @types/node @types/express jest ts-jest eslint prettier

# Firebase
firebase login
firebase init hosting firestore storage emulators

# Google Cloud
gcloud auth login
gcloud config set project copiloto-dev
gcloud services enable run.googleapis.com secretmanager.googleapis.com artifactregistry.googleapis.com
```

---

## 11. Critério de “MVP pronto para piloto”

O MVP estará pronto para piloto quando:

1. Uma empresa consegue criar conta e convidar ao menos um usuário.
2. Um admin consegue cadastrar cliente.
3. Um comercial consegue criar proposta e marcar envio.
4. Uma proposta aceita gera conta a receber.
5. Um financeiro consegue gerar cobrança/link.
6. Um webhook ou baixa manual atualiza pagamento.
7. O dashboard mostra ações prioritárias.
8. Usuário sem permissão é bloqueado.
9. Logs de auditoria registram ações críticas.
10. Deploy em staging e produção tem rollback documentado.
11. Política de privacidade e termos mínimos estão revisados.
12. Testes de isolamento multi-tenant passam.
