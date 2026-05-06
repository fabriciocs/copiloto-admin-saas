# Estratégia de QA e Testes Automatizados — MVP Copiloto Administrativo SaaS

**Data:** 2026-05-06  
**Produto:** Copiloto Administrativo SaaS  
**Versão:** 1.0  
**Base analisada:** documentos funcionais, UX/UI, blueprint técnico, plano técnico e entrega técnica executável enviados pelo usuário.  
**Stack considerada:** Flutter Web, Firebase Authentication, Cloud Firestore, Firebase Storage, Firebase Hosting, Node.js, Express, TypeScript, Firebase Admin SDK, Cloud Run, Secret Manager, GitHub Actions e gateway de cobrança abstraído.  
**Decisão preliminar:** **Go com ressalvas para início de implementação**, condicionado à validação das lacunas críticas listadas neste documento antes de homologação/release público.

---

## Análise inicial

O produto é um SaaS web responsivo para pequenos negócios brasileiros, posicionado como **copiloto financeiro-comercial**, não como ERP completo. O valor central é orientar ações diárias para vender, receber e manter o caixa saudável.

A análise consolidada indica um MVP com alto risco funcional e de segurança por envolver:

- multi-tenant;
- dados financeiros;
- papéis e permissões;
- cobranças e links de pagamento;
- baixas financeiras totais/parciais;
- auditoria;
- dados pessoais de clientes;
- integrações externas;
- operações destrutivas e irreversíveis.

A estratégia de QA deve priorizar validação incremental, automação de regressão crítica e testes defensivos de autorização antes de ampliar funcionalidades.

---

## Objetivo identificado

Validar que o MVP permite ao usuário:

1. cadastrar empresa, usuários e permissões;
2. gerenciar clientes, contatos e histórico;
3. acompanhar oportunidades comerciais;
4. criar e acompanhar propostas;
5. registrar contas a pagar e receber;
6. gerar cobranças com gateway externo abstraído;
7. realizar baixas financeiras com consistência;
8. visualizar dashboard de ações prioritárias;
9. operar tarefas e alertas;
10. consultar relatórios básicos;
11. preservar isolamento multi-tenant, autorização, auditoria e integridade de dados.

---

## Escopo incluído e fora do escopo

### Incluído

| Área | Incluído no QA |
|---|---|
| Autenticação | Login, logout, sessão, troca de empresa quando aplicável |
| Multi-tenant | Isolamento por `companyId`, regras Firestore e validação backend |
| RBAC | Perfis admin, financeiro, comercial e leitura/gestor |
| Clientes | CRUD, contatos, busca, histórico e vínculos |
| CRM | Oportunidades, etapas, próximos passos e conversão |
| Propostas | Criação, validade, status, aceite/rejeição e conversão financeira |
| Financeiro | Contas a pagar, contas a receber, baixa total/parcial, vencimentos |
| Cobrança | Criação de cobrança, link, status, webhook/sandbox/mock |
| Dashboard | Ações de hoje, atrasos, propostas pendentes, alertas |
| Tarefas e alertas | Criação, conclusão, priorização e vínculos |
| Relatórios | Indicadores básicos, filtros e consistência |
| Auditoria | Eventos críticos com usuário, empresa, data e antes/depois quando aplicável |
| UX/UI | Responsividade, acessibilidade básica, estados vazios, erros e carregamento |
| Segurança defensiva | Autorização horizontal/vertical, validação, logs sem segredos |

### Fora do escopo

| Item | Motivo |
|---|---|
| ERP completo | Explicitamente fora do MVP |
| Estoque avançado | Fora do MVP |
| Contabilidade própria | Fora do MVP |
| Emissão fiscal nativa própria | Fora do MVP |
| Open Finance obrigatório | Fora do MVP |
| App mobile nativo | Fora do MVP |
| IA generativa complexa | Fora do MVP |
| Testes ofensivos reais | Fora do escopo seguro; somente testes defensivos |

---

## Premissas

1. Todo dado operacional sensível possui `companyId`.
2. Operações críticas são executadas ou validadas no backend, não apenas no frontend.
3. Firestore Rules impedem acesso direto indevido.
4. Firebase Admin SDK é usado no backend com validação explícita de tenant e papel.
5. Gateway de cobrança inicial pode operar como mock/sandbox.
6. Ambientes separados existem ou serão criados: development, staging e production.
7. Dados reais de clientes não serão usados em testes automatizados.
8. Auditoria é obrigatória para ações financeiras, permissões, cobranças e exclusões.
9. LGPD não foi juridicamente validada neste QA; será tratada como risco e lacuna.
10. Cobertura total não está declarada; toda cobertura aqui é planejada, não validada.

---

## Lacunas

| ID | Lacuna | Impacto | Ação recomendada |
|---|---|---:|---|
| L01 | Matriz final de permissões por papel ainda precisa ser congelada | Alto | Aprovar tabela RBAC antes de implementar regras |
| L02 | Regras detalhadas de baixa parcial, estorno e cancelamento não estão completamente fechadas | Alto | Formalizar transições e invariantes financeiros |
| L03 | Contrato real do gateway de pagamento não está definido | Alto | Criar adapter mock e contrato de webhook antes do gateway real |
| L04 | Política de retenção, exclusão e exportação de dados não foi validada juridicamente | Alto | Revisão LGPD antes de produção |
| L05 | Requisitos de SLA/performance ainda estão genéricos | Médio | Definir metas objetivas por rota/tela |
| L06 | Critérios exatos de dashboard precisam de regras de priorização | Médio | Especificar algoritmo de “ações de hoje” |
| L07 | Estratégia de backup/restore Firestore não detalhada | Alto | Definir rotina e teste de restauração |
| L08 | Observabilidade ainda precisa de eventos e alertas mínimos | Médio | Definir logs estruturados, métricas e tracing |
| L09 | Acessibilidade precisa de baseline testável | Médio | Adotar WCAG 2.2 AA como referência de validação |
| L10 | Migrações/versionamento de schema Firestore não detalhados | Médio | Criar plano de migração e scripts idempotentes |

---

## Requisitos funcionais, não funcionais, regras de negócio e critérios de aceite

### Requisitos funcionais

| ID | Requisito | Critério de aceite |
|---|---|---|
| RF01 | Usuário autentica com Firebase Auth | Dado usuário válido, quando faz login, então acessa apenas empresas autorizadas |
| RF02 | Empresa é criada no onboarding | Empresa criada contém identificador único e usuário criador como admin |
| RF03 | Sistema suporta múltiplos usuários por empresa | Admin convida/gerencia usuários respeitando papéis |
| RF04 | RBAC limita funcionalidades por papel | Papel sem permissão não visualiza nem executa ação restrita |
| RF05 | Cliente pode ser cadastrado e editado | Dados persistem com `companyId`, validação e auditoria quando aplicável |
| RF06 | Contatos são vinculados a clientes | Contato não existe sem cliente/empresa válidos |
| RF07 | Oportunidade pode transitar no pipeline | Transições preservam histórico e próximo passo |
| RF08 | Proposta pode ser criada e ter status atualizado | Status válido segue máquina de estados definida |
| RF09 | Proposta aceita pode gerar conta a receber/cobrança | Geração é idempotente e auditada |
| RF10 | Conta a receber pode ser registrada | Valor, vencimento, cliente e status são obrigatórios |
| RF11 | Conta a pagar pode ser registrada | Valor, vencimento, fornecedor/descrição e status são obrigatórios |
| RF12 | Baixa total/parcial atualiza saldo/status | Valor pago nunca excede saldo aberto |
| RF13 | Cobrança gera link via adapter de gateway | Link e status ficam vinculados à conta correta |
| RF14 | Webhook de cobrança atualiza status financeiro | Evento duplicado não gera baixa duplicada |
| RF15 | Dashboard lista ações prioritárias | Ações refletem cobranças vencidas, propostas pendentes, tarefas e contas próximas |
| RF16 | Tarefas podem ser criadas/concluídas | Tarefa concluída sai da fila ativa e mantém histórico |
| RF17 | Relatórios exibem indicadores básicos | Totais batem com registros financeiros filtrados |
| RF18 | Auditoria registra eventos críticos | Evento contém usuário, empresa, ação, timestamp e referência |

### Requisitos não funcionais

| ID | Requisito | Critério de aceite |
|---|---|---|
| RNF01 | Isolamento multi-tenant | Nenhum teste consegue ler/escrever dados de outra empresa |
| RNF02 | Segurança de sessão | Token expirado/revogado não executa operação protegida |
| RNF03 | Performance inicial | Dashboard carrega em tempo aceitável em massa de dados realista |
| RNF04 | Confiabilidade | Operações financeiras são idempotentes |
| RNF05 | Observabilidade | Erros críticos geram logs sem dados sensíveis |
| RNF06 | Acessibilidade | Fluxos principais são navegáveis por teclado e com labels corretos |
| RNF07 | Responsividade | Fluxos críticos funcionam em desktop, tablet e mobile web |
| RNF08 | Manutenibilidade | Testes rodam em CI com falha bloqueando merge |
| RNF09 | Privacidade | Dados pessoais não aparecem indevidamente em logs, URLs ou mensagens de erro |
| RNF10 | Backup/restore | Restauração de staging validada por procedimento documentado |

### Regras de negócio críticas

| ID | Regra | Teste obrigatório |
|---|---|---|
| RN01 | Todo documento operacional pertence a uma empresa | Teste multi-tenant em API, Firestore Rules e UI |
| RN02 | Usuário não pode elevar seu próprio papel sem permissão admin | Teste de autorização vertical |
| RN03 | Comercial não executa baixa financeira se não autorizado | Teste RBAC negativo |
| RN04 | Leitura/gestor não altera dados | Teste de escrita negada |
| RN05 | Baixa parcial não pode ultrapassar valor em aberto | Teste de invariantes financeiros |
| RN06 | Webhook duplicado é idempotente | Teste de evento duplicado |
| RN07 | Proposta expirada não pode ser aceita sem regra explícita | Teste de status e validade |
| RN08 | Exclusões críticas devem ser soft delete ou auditadas | Teste de auditoria e visibilidade |
| RN09 | Dados de outra empresa nunca aparecem em busca, relatório ou dashboard | Teste horizontal |
| RN10 | Link de cobrança pertence à conta e empresa corretas | Teste de vínculo e autorização |

---

## Matriz requisito → teste

| Requisito | Unidade | Integração/API | E2E | Segurança | Observação |
|---|---:|---:|---:|---:|---|
| RF01 Auth | Sim | Sim | Sim | Sim | Tokens válidos, inválidos e expirados |
| RF02 Onboarding | Sim | Sim | Sim | Sim | Criador vira admin |
| RF03 Usuários | Sim | Sim | Sim | Sim | Convite e remoção |
| RF04 RBAC | Sim | Sim | Sim | Sim | Matriz de papéis obrigatória |
| RF05 Clientes | Sim | Sim | Sim | Sim | CRUD e isolamento |
| RF06 Contatos | Sim | Sim | Sim | Sim | Vínculo obrigatório |
| RF07 CRM | Sim | Sim | Sim | Parcial | Transições válidas |
| RF08 Propostas | Sim | Sim | Sim | Sim | Status e validade |
| RF09 Conversão proposta | Sim | Sim | Sim | Sim | Idempotência |
| RF10 Contas a receber | Sim | Sim | Sim | Sim | Valor e vencimento |
| RF11 Contas a pagar | Sim | Sim | Sim | Sim | Permissões financeiras |
| RF12 Baixa | Sim | Sim | Sim | Sim | Total/parcial |
| RF13 Cobrança | Sim | Sim | Sim | Sim | Adapter mock/sandbox |
| RF14 Webhook | Sim | Sim | Não | Sim | Integração backend |
| RF15 Dashboard | Sim | Sim | Sim | Sim | Agregações corretas |
| RF16 Tarefas | Sim | Sim | Sim | Parcial | Conclusão e histórico |
| RF17 Relatórios | Sim | Sim | Sim | Sim | Consistência financeira |
| RF18 Auditoria | Sim | Sim | Parcial | Sim | Eventos críticos |

---

## Análise de riscos

| ID | Risco | Prob. | Impacto | Classificação | Mitigação |
|---|---|---:|---:|---|---|
| R01 | Vazamento entre tenants | Média | Crítico | Crítico | Testes automatizados de isolamento em API, Rules e UI |
| R02 | Permissões frágeis | Média | Crítico | Crítico | Matriz RBAC + testes negativos por papel |
| R03 | Baixa financeira inconsistente | Média | Alto | Alto | Invariantes, idempotência e testes de concorrência |
| R04 | Webhook duplicado gerar cobrança/baixa duplicada | Alta | Alto | Crítico | Idempotency key e testes de replay |
| R05 | Dashboard mostrar números incorretos | Média | Alto | Alto | Testes de agregação com fixtures conhecidas |
| R06 | Logs exporem dados pessoais ou segredos | Média | Alto | Alto | Testes de log e revisão de observabilidade |
| R07 | Falta de backup/restore validado | Média | Crítico | Crítico | Teste programado de restauração |
| R08 | Escopo virar ERP | Alta | Médio | Alto | Gate de escopo e critérios de MVP |
| R09 | Gateway real divergir do mock | Média | Alto | Alto | Contract tests por adapter |
| R10 | UX complexa reduzir adoção | Média | Médio | Médio | Testes exploratórios e usabilidade leve |
| R11 | LGPD insuficiente | Média | Alto | Alto | Revisão jurídica e testes de privacidade |
| R12 | Firestore Rules permissivas | Média | Crítico | Crítico | Testes com emulator e casos negativos |
| R13 | Concorrência em baixa financeira | Média | Alto | Alto | Transações e testes simultâneos |
| R14 | Operações destrutivas sem auditoria | Média | Alto | Alto | Testes de auditoria obrigatória |
| R15 | Relatórios com filtros inconsistentes | Média | Médio | Médio | Testes por massa controlada |

---

## Plano de testes

### Estratégia por camada

| Camada | Ferramenta recomendada | Objetivo | Bloqueia release? |
|---|---|---|---|
| Unit backend | Jest + ts-jest | Regras de negócio, serviços, adapters | Sim |
| Unit frontend | flutter_test | ViewModels, validações e estados | Sim |
| Firestore Rules | Firebase Emulator Suite | Isolamento, RBAC e acesso negado | Sim |
| API integração | Jest + Supertest + Emulators | Contratos REST, auth, companyId, auditoria | Sim |
| Contract gateway | Pact ou testes de contrato simplificados | Adapter e webhooks | Sim para cobrança |
| E2E web | Playwright | Fluxos críticos end-to-end | Sim |
| Acessibilidade | Playwright + axe-core | Violações básicas em telas críticas | Sim para críticas |
| Performance básica | k6 ou Artillery | Dashboard, listagens e APIs críticas | Não no início; sim antes de beta |
| Segurança defensiva | Testes automatizados + checklist | Auth, autorização, validação e logs | Sim |
| Smoke produção | Playwright em ambiente release | Fluxo mínimo pós-deploy | Sim |

### Ordem recomendada

1. Testes de Firestore Rules e RBAC.
2. Testes unitários de regras financeiras.
3. Testes de API com emuladores.
4. E2E dos fluxos críticos.
5. Acessibilidade e responsividade.
6. Contract tests do gateway.
7. Performance básica.
8. Smoke pós-deploy.

---

## Casos de teste

### Autenticação, empresa e usuários

| ID | Cenário | Passos resumidos | Resultado esperado | Prioridade |
|---|---|---|---|---|
| CT001 | Login válido | Autenticar usuário ativo | Acesso permitido | P0 |
| CT002 | Login inválido | Usar credenciais inválidas | Acesso negado sem detalhe excessivo | P0 |
| CT003 | Token expirado | Chamar API com token expirado | 401/403 | P0 |
| CT004 | Onboarding cria empresa | Criar empresa no primeiro acesso | Empresa criada e usuário admin | P0 |
| CT005 | Usuário sem empresa | Login sem vínculo | Exibir estado/erro controlado | P1 |
| CT006 | Admin convida usuário | Criar usuário com papel | Usuário vinculado à empresa | P0 |
| CT007 | Não-admin tenta convidar | Papel financeiro/comercial convida | Acesso negado | P0 |
| CT008 | Usuário removido acessa | Remover vínculo e tentar operar | Acesso negado | P0 |

### Multi-tenant e RBAC

| ID | Cenário | Passos resumidos | Resultado esperado | Prioridade |
|---|---|---|---|---|
| CT009 | Leitura cruzada entre empresas | Usuário A tenta buscar dados B | Nenhum dado retornado | P0 |
| CT010 | Escrita cruzada por companyId alterado | Enviar payload com `companyId` de outra empresa | Operação negada | P0 |
| CT011 | Comercial acessa financeiro restrito | Criar baixa como comercial | Acesso negado | P0 |
| CT012 | Leitura altera cadastro | Usuário leitura tenta editar cliente | Acesso negado | P0 |
| CT013 | Usuário tenta elevar próprio papel | Alterar role para admin | Acesso negado e auditado | P0 |
| CT014 | Admin altera papel permitido | Admin altera papel de outro usuário | Alteração persistida e auditada | P0 |

### Clientes e contatos

| ID | Cenário | Passos resumidos | Resultado esperado | Prioridade |
|---|---|---|---|---|
| CT015 | Criar cliente válido | Informar dados mínimos | Cliente criado com companyId | P0 |
| CT016 | Criar cliente inválido | Omitir nome/documento obrigatório se aplicável | Validação exibida | P1 |
| CT017 | Editar cliente | Alterar telefone/e-mail | Persistência e histórico quando aplicável | P1 |
| CT018 | Buscar clientes | Pesquisar por nome | Resultados apenas da empresa | P0 |
| CT019 | Criar contato | Vincular contato ao cliente | Contato aparece no cliente correto | P1 |
| CT020 | Excluir/desativar cliente com vínculos | Desativar cliente com contas/propostas | Regra respeitada, sem perda indevida | P0 |

### CRM e propostas

| ID | Cenário | Passos resumidos | Resultado esperado | Prioridade |
|---|---|---|---|---|
| CT021 | Criar oportunidade | Cliente + valor + etapa | Oportunidade criada | P1 |
| CT022 | Mover etapa | Alterar etapa no pipeline | Status/histórico atualizado | P1 |
| CT023 | Próximo passo vencido | Definir data passada | Dashboard alerta | P1 |
| CT024 | Criar proposta | Dados válidos | Proposta criada em rascunho/enviada | P0 |
| CT025 | Aceitar proposta válida | Atualizar status | Status aceita | P0 |
| CT026 | Rejeitar proposta | Atualizar status | Status rejeitada | P1 |
| CT027 | Aceitar proposta expirada | Tentar aceitar após validade | Bloqueio ou regra explícita aplicada | P0 |
| CT028 | Converter proposta aceita | Gerar conta a receber | Conta criada uma única vez | P0 |

### Financeiro

| ID | Cenário | Passos resumidos | Resultado esperado | Prioridade |
|---|---|---|---|---|
| CT029 | Criar conta a receber | Cliente, valor, vencimento | Conta aberta | P0 |
| CT030 | Criar conta a pagar | Valor, vencimento, descrição | Conta aberta | P0 |
| CT031 | Baixa total | Pagar valor total | Status pago, saldo zero | P0 |
| CT032 | Baixa parcial | Pagar parte do valor | Status parcial, saldo correto | P0 |
| CT033 | Baixa acima do saldo | Pagar valor maior | Operação negada | P0 |
| CT034 | Baixa duplicada | Repetir mesma requisição | Não duplica pagamento | P0 |
| CT035 | Cancelar conta paga | Tentar cancelar após baixa | Bloqueio ou regra auditada | P0 |
| CT036 | Filtro por vencimento | Listar vencidas/próximas | Resultados corretos | P1 |

### Cobranças e webhooks

| ID | Cenário | Passos resumidos | Resultado esperado | Prioridade |
|---|---|---|---|---|
| CT037 | Criar cobrança | Conta aberta + gateway mock | Link gerado e vinculado | P0 |
| CT038 | Criar cobrança sem permissão | Papel não autorizado tenta gerar | Acesso negado | P0 |
| CT039 | Webhook pago | Receber evento pago | Conta atualizada/baixada conforme regra | P0 |
| CT040 | Webhook duplicado | Reenviar mesmo evento | Sem duplicidade | P0 |
| CT041 | Webhook inválido | Assinatura/token inválido | Evento rejeitado | P0 |
| CT042 | Falha no gateway | Gateway retorna erro | Erro tratado sem inconsistência | P0 |
| CT043 | Cobrança cancelada | Evento cancelamento | Status refletido | P1 |

### Dashboard, tarefas, alertas e relatórios

| ID | Cenário | Passos resumidos | Resultado esperado | Prioridade |
|---|---|---|---|---|
| CT044 | Dashboard vazio | Empresa sem dados | Estado vazio útil | P1 |
| CT045 | Cobranças vencidas | Criar contas vencidas | Ações aparecem no dashboard | P0 |
| CT046 | Propostas pendentes | Criar propostas abertas | Alerta correto | P1 |
| CT047 | Tarefa de hoje | Criar tarefa para hoje | Exibida em ações | P1 |
| CT048 | Concluir tarefa | Marcar concluída | Sai da fila ativa | P1 |
| CT049 | Relatório de recebíveis | Massa controlada | Total igual ao esperado | P0 |
| CT050 | Relatório por período | Filtrar datas | Totais respeitam período | P1 |

### Auditoria, logs e privacidade

| ID | Cenário | Passos resumidos | Resultado esperado | Prioridade |
|---|---|---|---|---|
| CT051 | Auditoria de baixa | Realizar baixa | Evento registrado | P0 |
| CT052 | Auditoria de permissão | Alterar papel | Evento registrado | P0 |
| CT053 | Auditoria de cobrança | Criar cobrança/webhook | Evento registrado | P0 |
| CT054 | Logs sem segredo | Forçar erro controlado | Logs não expõem token/chave/dados sensíveis | P0 |
| CT055 | Erro sem detalhe interno | Provocar erro de validação | Resposta sem stack trace | P0 |
| CT056 | Exclusão/desativação auditada | Desativar registro crítico | Evento e regra aplicados | P0 |

---

## Dados de teste

### Empresas

| Empresa | Uso |
|---|---|
| Empresa Alpha | Tenant principal |
| Empresa Beta | Tenant isolado para testes cruzados |
| Empresa Sem Dados | Estados vazios |
| Empresa Massa | Performance e relatórios |

### Usuários

| Usuário | Papel | Empresa |
|---|---|---|
| admin.alpha@test.local | admin | Alpha |
| financeiro.alpha@test.local | financeiro | Alpha |
| comercial.alpha@test.local | comercial | Alpha |
| leitura.alpha@test.local | leitura/gestor | Alpha |
| admin.beta@test.local | admin | Beta |
| removido.alpha@test.local | removido/inativo | Alpha |

### Massa financeira mínima

| Caso | Dados |
|---|---|
| Recebível vencido | R$ 1.000, vencido há 10 dias |
| Recebível hoje | R$ 500, vencimento hoje |
| Recebível futuro | R$ 750, vencimento em 15 dias |
| Pagável vencido | R$ 300, vencido há 5 dias |
| Baixa parcial | Conta R$ 1.000, baixa R$ 400, saldo R$ 600 |
| Proposta aceita | R$ 2.000 convertida em conta |
| Proposta expirada | Validade anterior à data atual |
| Webhook duplicado | Mesmo `eventId` reenviado |

---

## Testes automatizados

### Estrutura recomendada de repositório

```text
/apps
  /web-flutter
    /test
    /integration_test
/services
  /api
    /src
    /test
      /unit
      /integration
      /contracts
/firebase
  firestore.rules
  storage.rules
  /test
    firestore.rules.test.ts
/tests
  /e2e
    auth.spec.ts
    rbac.spec.ts
    financeiro.spec.ts
    cobrancas.spec.ts
    dashboard.spec.ts
  /fixtures
    companies.json
    users.json
    financial.json
```

### Backend — Jest/Supertest

| Grupo | Objetivo | Critério de aprovação |
|---|---|---|
| Services financeiros | Validar baixas, saldos e status | 100% dos casos P0 passando |
| RBAC middleware | Bloquear papéis sem permissão | Todos os negativos passando |
| Tenant guard | Impedir companyId indevido | Nenhuma leitura/escrita cruzada |
| Gateway adapter | Validar contrato mock/sandbox | Idempotência e erros tratados |
| Auditoria | Eventos gerados em ações críticas | Evento persistido corretamente |
| Webhooks | Validar assinatura, replay e status | Eventos inválidos rejeitados |

### Firestore Rules — Emulator Suite

| Teste | Resultado esperado |
|---|---|
| Usuário Alpha lê cliente Alpha | Permitido |
| Usuário Alpha lê cliente Beta | Negado |
| Usuário leitura escreve cliente | Negado |
| Financeiro cria baixa | Permitido se papel autorizado |
| Comercial cria baixa | Negado |
| Usuário sem vínculo lê qualquer dado | Negado |
| Payload com companyId divergente | Negado |

### Frontend — Flutter

| Grupo | Objetivo |
|---|---|
| Validação de formulários | Campos obrigatórios, máscaras e mensagens |
| Estados de tela | Loading, vazio, erro, sucesso |
| ViewModels/controllers | Filtros, ordenações e ações |
| RBAC visual | Ocultar/desabilitar ações sem permissão |
| Responsividade | Layouts mobile/tablet/desktop em componentes críticos |

### E2E — Playwright

Fluxos P0:

1. login + onboarding;
2. admin cria usuário financeiro;
3. financeiro cria conta a receber;
4. financeiro gera cobrança mock;
5. webhook mock marca como paga;
6. dashboard atualiza ação;
7. auditoria registra eventos;
8. usuário de outra empresa não acessa dados;
9. usuário leitura não altera dados;
10. proposta aceita gera conta apenas uma vez.

### Exemplo de comandos

```bash
# Backend
cd services/api
npm ci
npm run lint
npm run test
npm run test:integration

# Firebase emulators
firebase emulators:start --only auth,firestore,storage

# Firestore rules tests
npm run test:rules

# Frontend Flutter
cd apps/web-flutter
flutter pub get
flutter analyze
flutter test

# E2E
cd tests/e2e
npm ci
npx playwright install --with-deps
npm run test:e2e

# Performance básica
k6 run tests/performance/dashboard.js
```

### Pipeline CI recomendado

```yaml
name: qa
on:
  pull_request:
  push:
    branches: [main]

jobs:
  quality-gate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Backend install
        run: cd services/api && npm ci
      - name: Backend lint
        run: cd services/api && npm run lint
      - name: Backend tests
        run: cd services/api && npm test
      - name: Flutter setup
        uses: subosito/flutter-action@v2
        with:
          channel: stable
      - name: Flutter tests
        run: cd apps/web-flutter && flutter pub get && flutter analyze && flutter test
      - name: E2E install
        run: cd tests/e2e && npm ci && npx playwright install --with-deps
      - name: E2E tests
        run: cd tests/e2e && npm run test:e2e
```

---

## Testes exploratórios

### Roteiro 1 — Dono-operador

1. Entrar no sistema.
2. Ver ações de hoje.
3. Cadastrar cliente.
4. Criar proposta.
5. Converter proposta em recebível.
6. Gerar cobrança.
7. Marcar como paga via simulação.
8. Conferir dashboard e relatório.

Foco: clareza, fluxo, mensagens, esforço cognitivo e confiança.

### Roteiro 2 — Assistente financeiro

1. Listar contas vencidas.
2. Registrar baixa parcial.
3. Gerar cobrança.
4. Filtrar contas por vencimento.
5. Conferir auditoria.
6. Tentar acessar área sem permissão.

Foco: permissões, segurança operacional e consistência.

### Roteiro 3 — Gestor leitura

1. Acessar dashboard.
2. Abrir relatórios.
3. Tentar editar cliente.
4. Tentar baixar conta.
5. Validar que ações restritas não aparecem ou são bloqueadas.

Foco: RBAC visual e backend.

### Roteiro 4 — Multi-tenant

1. Login Empresa Alpha.
2. Criar cliente com nome único.
3. Login Empresa Beta.
4. Buscar mesmo cliente.
5. Tentar acessar URL/API direta da Alpha.
6. Validar ausência total de vazamento.

Foco: isolamento horizontal.

---

## Testes de API, banco e integrações

### API

| Área | Validações |
|---|---|
| Autenticação | Bearer token obrigatório, inválido e expirado |
| Tenant | `companyId` derivado do vínculo/autorização, não confiado cegamente do payload |
| Validação | Tipos, obrigatórios, limites, datas e valores monetários |
| Erros | 400/401/403/404/409/422 consistentes |
| Idempotência | Conversão, baixa e webhook |
| Auditoria | Eventos em operações críticas |

### Banco Firestore

| Validação | Resultado esperado |
|---|---|
| Todo documento operacional tem `companyId` | Obrigatório |
| Índices suportam queries do dashboard | Sem falhas em staging |
| Regras negam cross-tenant | Obrigatório |
| Soft delete preserva histórico | Para entidades críticas |
| Transações financeiras são atômicas | Sem saldo inconsistente |

### Integrações

| Integração | Testes |
|---|---|
| Firebase Auth | login, token, revogação, usuário removido |
| Firestore | rules, queries, transações, índices |
| Storage | uploads permitidos apenas se necessários e seguros |
| Cloud Run API | auth, CORS, erros, logs |
| Secret Manager | segredos não expostos |
| Gateway cobrança | adapter, webhook, idempotência, falhas |
| GitHub Actions | gates obrigatórios e deploy controlado |

---

## Segurança e autorização

### Testes defensivos obrigatórios

| Área | Teste | Critério |
|---|---|---|
| Autenticação | Sem token | 401 |
| Autenticação | Token inválido/expirado | 401/403 |
| Autorização horizontal | Acesso a dados de outro tenant | Negado |
| Autorização vertical | Papel inferior executa ação admin | Negado |
| Validação | Payload com campos extras sensíveis | Ignorado ou rejeitado |
| Sanitização | Entrada com HTML/script em nomes/descrições | Não executa script |
| Logs | Erros com token/chave | Segredo não aparece |
| Sessão | Usuário removido continua usando token | Operações bloqueadas após revogação/checagem |
| Rate limiting | Requisições repetidas em endpoints críticos | Limite aplicado ou risco registrado |
| Upload | Arquivo inválido/grande | Bloqueado se Storage for usado |
| Operações destrutivas | Exclusão sem permissão | Negada |
| Auditoria | Ação crítica sem evento | Falha de teste |
| Webhook | Evento sem assinatura/segredo | Rejeitado |
| Webhook | Replay de evento | Não duplica efeito |

### Riscos críticos de segurança

1. **Cross-tenant por `companyId` manipulável** — deve ser bloqueado em backend e rules.
2. **RBAC apenas no frontend** — proibido; backend deve validar.
3. **Webhook sem idempotência** — risco financeiro alto.
4. **Logs com dados pessoais/segredos** — risco de privacidade.
5. **Exclusões irreversíveis sem auditoria** — risco operacional e jurídico.
6. **Relatórios agregando dados entre empresas** — risco crítico de vazamento.

---

## Acessibilidade, responsividade e UX

### Telas críticas

| Tela | Testes |
|---|---|
| Login | Labels, foco, erro claro |
| Onboarding | Navegação por teclado e validação |
| Dashboard | Hierarquia visual, contraste, ações claras |
| Clientes | Busca, formulário e estados vazios |
| Propostas | Status visíveis e mensagens claras |
| Financeiro | Valores, vencimentos, filtros e botões seguros |
| Cobranças | Confirmações, link e feedback |
| Relatórios | Filtros acessíveis e leitura clara |

### Critérios mínimos

- Navegação por teclado nos fluxos críticos.
- Foco visível.
- Labels em inputs.
- Mensagens de erro associadas ao campo.
- Contraste adequado.
- Layout funcional em 360px, tablet e desktop.
- Estados vazios orientando a próxima ação.
- Confirmação para ações críticas.
- Feedback claro para sucesso, erro e carregamento.

---

## Performance e confiabilidade

### Metas iniciais recomendadas

| Área | Meta sugerida |
|---|---|
| Dashboard | Carregar dados principais em até 3s em staging com massa realista |
| Listagem clientes | Paginação ou lazy loading acima de volume definido |
| Relatórios | Responder sem timeout com massa MVP |
| API crítica | p95 abaixo de 800ms em staging para operações simples |
| Webhook | Processamento idempotente e resposta rápida |
| Baixa financeira | Transacional, sem duplicidade sob concorrência |

### Testes mínimos

| Teste | Ferramenta | Critério |
|---|---|---|
| Carga leve dashboard | k6/Artillery | Sem erro e dentro da meta |
| Concorrência baixa financeira | Jest integração | Saldo consistente |
| Repetição webhook | Jest integração | Sem duplicidade |
| Listagem paginada | API/E2E | Sem travamento |
| Smoke pós-deploy | Playwright | Fluxo crítico passa |

---

## Critérios de aprovação

### Go

Aprovado para release se:

- 100% dos testes P0 automatizados passam.
- Nenhum bug crítico aberto.
- Nenhum vazamento multi-tenant conhecido.
- RBAC validado em backend, frontend e Firestore Rules.
- Baixas financeiras passam em testes de invariantes.
- Webhook/cobrança mock ou sandbox é idempotente.
- Auditoria cobre ações críticas.
- Logs não expõem segredos.
- Smoke pós-deploy passa em staging/produção.
- Lacunas jurídicas/operacionais foram aceitas formalmente ou resolvidas.

### Go com ressalvas

Permitido para beta controlado se:

- Todos os P0 passam.
- Bugs P1 possuem mitigação e dono definido.
- Gateway real ainda está em sandbox/mock, claramente comunicado.
- LGPD/termos estão em revisão, sem uso massivo de dados reais sensíveis.
- Performance foi validada apenas em carga leve.

### No-Go

Reprovar se:

- Qualquer teste de isolamento multi-tenant falhar.
- Qualquer papel conseguir ação crítica indevida.
- Baixa financeira puder duplicar ou exceder saldo.
- Webhook puder ser repetido com efeito duplicado.
- Dados sensíveis aparecerem em logs/respostas.
- Dashboard/relatórios misturarem dados entre empresas.
- Falta de auditoria em operação financeira crítica.
- Smoke crítico falhar após deploy.

---

## Relatório de cobertura, riscos e próximos testes

### Cobertura planejada

| Área | Cobertura planejada | Status |
|---|---:|---|
| Auth | Alta | Não validado |
| Multi-tenant | Alta | Não validado |
| RBAC | Alta | Não validado |
| Clientes | Média/Alta | Não validado |
| CRM | Média | Não validado |
| Propostas | Média/Alta | Não validado |
| Financeiro | Alta | Não validado |
| Cobranças/webhooks | Alta | Não validado |
| Dashboard | Média/Alta | Não validado |
| Relatórios | Média | Não validado |
| Auditoria | Alta | Não validado |
| Acessibilidade | Média | Não validado |
| Performance | Baixa/Média inicial | Não validado |
| LGPD/jurídico | Baixa | Não validado |

### Riscos residuais após esta estratégia

| Risco residual | Tratamento |
|---|---|
| Contrato real do gateway pode mudar | Contract tests por provider antes de produção |
| Regras LGPD não revisadas | Revisão jurídica obrigatória |
| Performance real desconhecida | Massa sintética + testes em staging |
| Regras de negócio financeiras ainda abertas | Congelar máquina de estados |
| UX pode ser complexa para dono-operador | Rodada de teste exploratório/usabilidade |

### Próximos testes recomendados

1. Implementar suíte de Firestore Rules primeiro.
2. Criar fixtures de tenants e papéis.
3. Automatizar P0 de RBAC e financeiro.
4. Criar adapter mock do gateway com contrato fixo.
5. Automatizar webhooks duplicados e inválidos.
6. Criar E2E mínimo de onboarding → cobrança → dashboard.
7. Executar revisão de privacidade/logs.
8. Rodar smoke em staging antes de qualquer demo externa.

---

## Arquivos, comandos e evidências

### Arquivos analisados

- `entrega_tecnica_executavel_copiloto_administrativo_mvp.md`
- `prompt_completo_qa_testes_automatizados.md`
- `plano_tecnico_implementacao_copiloto_administrativo_mvp.md`
- `especificacao_ux_ui_copiloto_administrativo_mvp.md`
- `blueprint_mvp_copiloto_administrativo_saas.md`
- `especificacao_funcional_copiloto_administrativo_saas.md`
- `copiloto_administrativo_saas.md`

### Arquivo gerado

- `estrategia_qa_testes_automatizados_copiloto_administrativo_mvp.md`

### Comandos recomendados

```bash
# Qualidade backend
cd services/api
npm ci
npm run lint
npm test
npm run test:integration

# Emuladores Firebase
firebase emulators:start --only auth,firestore,storage

# Qualidade Flutter
cd apps/web-flutter
flutter pub get
flutter analyze
flutter test

# E2E
cd tests/e2e
npm ci
npx playwright install --with-deps
npm run test:e2e

# Performance
k6 run tests/performance/dashboard.js
```

### Evidências esperadas por ciclo

| Evidência | Obrigatória para |
|---|---|
| Relatório CI verde | Merge |
| Relatório E2E | Release |
| Relatório Rules tests | Release |
| Evidência de smoke staging | Homologação |
| Evidência de auditoria | Release financeiro |
| Relatório bugs P0/P1 | Go/No-Go |
| Checklist segurança | Go/No-Go |
| Checklist acessibilidade | Beta |
| Resultado performance básico | Beta/produção |

---

## Decisão final de QA

**Decisão:** **Go com ressalvas para implementação e testes em ambiente controlado.**

**Justificativa:** a documentação funcional e técnica é suficiente para iniciar a implementação orientada a testes, mas ainda existem lacunas críticas que impedem um Go pleno para produção pública, especialmente matriz final de permissões, regras financeiras detalhadas, contrato real de gateway, política LGPD, backup/restore e critérios objetivos de performance.

**Condição para avançar para Go de produção:** resolver ou aceitar formalmente as lacunas L01, L02, L03, L04, L07 e validar todos os testes P0 automatizados sem falhas.
