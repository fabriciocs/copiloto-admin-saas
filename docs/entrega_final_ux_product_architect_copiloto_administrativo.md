# Arquitetura UX/Product — Entrega Final Consolidada  
**Produto:** Copiloto Administrativo SaaS  
**Data:** 2026-05-06  
**Status:** GO para implementação com ressalvas controladas; NO-GO para produção pública até validações críticas.

---

## 1. Arquivos analisados e papel de cada um

| Arquivo | Papel na análise |
| --- | --- |
| analise_requisitos_copiloto_administrativo_mvp.xlsx | Fonte central de requisitos, módulos, funcionalidades, campos, validações, regras, segurança, mercado, legislação, critérios de aceite e mapa de módulos. |
| entrega_final_go_implementacao_copiloto_administrativo_mvp.md | Consolidação executiva de GO para implementação com ressalvas e NO-GO para produção pública. |
| relatorio_final_entrega_tecnica_copiloto_administrativo_mvp.md | Relatório técnico final com status de prontidão, lacunas e recomendações de implementação. |
| estrategia_qa_testes_automatizados_copiloto_administrativo_mvp.md | Estratégia de QA, riscos, requisitos testáveis, automação e critérios de validação. |
| prompt_completo_qa_testes_automatizados.md | Contrato de saída e critérios para um agente de QA rigoroso. |
| entrega_tecnica_executavel_copiloto_administrativo_mvp.md | Especificação técnica implementável, stack, arquitetura, coleções, adapters e decisões. |
| plano_tecnico_implementacao_copiloto_administrativo_mvp.md | Plano de implementação, arquitetura, ambientes, CI/CD, observabilidade e segurança. |
| especificacao_ux_ui_copiloto_administrativo_mvp.md | Especificação de experiência, telas, jornadas, personas, princípios, UI e acessibilidade. |
| blueprint_mvp_copiloto_administrativo_saas.md | Blueprint revisado com arquitetura técnica segura, premissas, lacunas e decisões. |
| especificacao_funcional_copiloto_administrativo_saas.md | Especificação funcional completa, público, dores, objetivos, escopo e funcionalidades. |
| copiloto_administrativo_saas.md | Documento inicial de conceito, benchmarking, posicionamento e escopo MVP. |

---

## 2. Diagnóstico executivo do produto

O **Copiloto Administrativo SaaS** deve ser construído como um SaaS B2B web responsivo para pequenos negócios brasileiros, com posicionamento de **copiloto financeiro-comercial**, não ERP completo.

A tese de produto é simples: o usuário não quer “alimentar mais um sistema”; ele quer saber **o que fazer hoje** para vender, receber e manter o caixa saudável.

### Decisão de produto
- **Construir:** dashboard acionável, clientes, CRM simples, propostas, contas a pagar/receber, cobranças, tarefas, alertas, relatórios básicos, permissões e auditoria.
- **Não construir no MVP:** ERP completo, estoque, contabilidade própria, emissão fiscal nativa, Open Finance obrigatório, app mobile nativo, WhatsApp integrado e IA generativa complexa.
- **Superfície principal de valor:** dashboard operacional com ações priorizadas e CTAs claros.

### Problemas resolvidos
- Cobranças esquecidas.
- Propostas paradas.
- Caixa imprevisível.
- Dados espalhados entre planilhas, banco, WhatsApp, e-mail e anotações.
- Dificuldade de delegar com segurança.
- Retrabalho administrativo.

---

## 3. Requisitos extraídos da planilha central

A planilha enviada foi tratada como fonte central da análise. Ela contém:
- 13 módulos identificados.
- 48 requisitos funcionais.
- 22 requisitos não funcionais.
- 40 funcionalidades detalhadas.
- Campos e validações.
- Regras de negócio.
- Regras de acesso e segurança.
- Pesquisa de mercado.
- Legislações e normas.
- Critérios de aceite.
- Mapa de módulos.

### Módulos centrais
1. Onboarding, Tenant e Configuração.
2. Autenticação, Usuários e Acessos.
3. Dashboard operacional.
4. Clientes e contatos.
5. CRM simples.
6. Propostas.
7. Financeiro — contas a receber.
8. Financeiro — contas a pagar.
9. Cobranças.
10. Tarefas e alertas.
11. Relatórios básicos.
12. Configurações.
13. Auditoria.

---

## 4. Conflitos, lacunas, ambiguidades e decisões

### Lacunas bloqueadoras para produção pública
| Lacuna | Impacto | Decisão segura |
|---|---|---|
| Gateway de cobrança definitivo não validado | Alto | Implementar `PaymentGatewayPort` com mock/sandbox antes do provedor real. |
| Revisão LGPD/jurídica pendente | Alto | Não liberar produção pública sem termos, privacidade, retenção, exclusão, exportação e DPA. |
| Isolamento multi-tenant não homologado | Crítico | Bloquear produção até testes API + Firestore Rules + Storage Rules. |
| RBAC final não congelado | Crítico | Aprovar matriz de permissões antes de implementar fluxos críticos. |
| Backup/restore não testado | Crítico | Definir rotina e executar restauração em ambiente seguro. |
| Observabilidade incompleta | Alto | Definir logs estruturados, métricas, alertas e runbook. |

### Decisões importantes
| Tema | Decisão |
|---|---|
| Posicionamento | Copiloto financeiro-comercial, não ERP. |
| Navegação | Até 7 destinos principais para reduzir carga cognitiva. |
| Dashboard | Tela inicial pós-login e principal superfície de valor. |
| WhatsApp | Sem integração no MVP; usar mensagem copiável. |
| Dados pessoais | Coletar mínimo necessário; CPF/CNPJ opcional salvo exigência do gateway. |
| Operações críticas | Backend como fonte de verdade. |
| Exclusão | Evitar exclusão física em registros financeiros e entidades críticas. |
| Auditoria | Separada de logs técnicos, com ator, tenant, data, entidade e ação. |

---

## 5. Personas

### Carla — dona-operadora
Carla vende, atende, cobra e administra. Quer abrir o sistema e saber o que resolver hoje. Baixa tolerância a sistemas complexos. Métrica de sucesso: concluir ações críticas sem pedir ajuda.

### Renata — assistente administrativa
Executa cadastros, cobranças, baixas e tarefas. Precisa de permissões claras, validações seguras e histórico para não errar. Métrica de sucesso: concluir rotinas sem retrabalho.

### Marcos — sócio/gestor
Acompanha caixa, inadimplência e pipeline. Não opera todos os detalhes. Precisa de indicadores confiáveis e relatórios sintéticos. Métrica de sucesso: tomar decisão sem pedir planilha externa.

---

## 6. Jornada principal do usuário

### Jornada: “Resolver o dia administrativo”
1. Usuário faz login.
2. Sistema valida tenant, papel e permissões.
3. Dashboard mostra ações de hoje: cobranças vencidas, propostas paradas, contas a vencer, tarefas e alertas.
4. Usuário escolhe uma ação prioritária.
5. Executa: cobrar, copiar mensagem, registrar pagamento, retomar proposta, criar tarefa, adiar ou dispensar alerta com motivo.
6. Sistema registra auditoria.
7. Dashboard recalcula prioridades.
8. Usuário sai com sensação de controle.

### Jornada: “Criar proposta e receber”
1. Cadastrar cliente.
2. Criar oportunidade ou proposta.
3. Enviar link/PDF.
4. Atualizar status da proposta.
5. Converter proposta aceita em conta a receber.
6. Gerar cobrança.
7. Copiar mensagem de cobrança.
8. Receber evento de pagamento ou registrar baixa manual.
9. Atualizar dashboard e histórico do cliente.

---

## 7. Arquitetura da informação

### Navegação principal recomendada
1. Início.
2. Clientes.
3. Comercial.
4. Propostas.
5. Financeiro.
6. Tarefas.
7. Relatórios.
8. Configurações/Auditoria dentro de área administrativa, conforme permissão.

### Agrupamento por objetivo mental
- **Entender:** Dashboard e relatórios.
- **Vender:** CRM e propostas.
- **Receber:** Contas a receber e cobranças.
- **Organizar:** Clientes, tarefas e alertas.
- **Controlar:** Usuários, permissões, auditoria e configurações.

---

## 8. Wireframes textuais essenciais

### Dashboard operacional
```text
[Topbar: Empresa ativa | Busca | Perfil]
[Resumo: A receber vencido | A receber 7 dias | Propostas paradas | Caixa previsto]
[Ações de hoje]
- Cobrar Cliente X — R$ 1.200 vencido há 3 dias [Copiar mensagem] [Registrar pagamento]
- Retomar proposta Y — expira amanhã [Abrir proposta] [Criar tarefa]
- Conta Z vence hoje [Marcar como paga] [Adiar]
[Alertas explicados]
[Checklist de ativação, se incompleto]
```

### Cliente — detalhe
```text
[Nome do cliente | Status | Tags]
[Dados principais | Contatos]
[Histórico]
- Propostas
- Cobranças
- Contas
- Tarefas
- Interações
[Ações rápidas: Nova proposta | Nova cobrança | Nova tarefa]
```

### Conta a receber — baixa
```text
[Conta: cliente, valor, vencimento, status]
[Valor recebido] [Data de recebimento] [Meio] [Observação]
[Resumo do impacto]
- Valor original
- Valor já recebido
- Saldo restante
[Confirmar baixa]
```

---

## 9. Design system inicial

### Princípios
- Clareza antes de densidade.
- Ação antes de relatório.
- Prevenção de erro em fluxos financeiros.
- Estados explicáveis.
- Consistência de status.
- Acessibilidade desde a fundação.

### Tokens recomendados
| Token | Uso |
|---|---|
| Espaçamento 4/8/12/16/24/32 | Ritmo visual e responsividade. |
| Raio 8/12/16 | Cards, inputs, modais e botões. |
| Tipografia 12/14/16/20/24/32 | Hierarquia clara. |
| Estados semânticos | Sucesso, aviso, erro, informação, neutro. |
| Sombras leves | Elevar cards e drawers sem poluir. |

### Componentes centrais
| Componente | Categoria | Uso | Variações | Estados | Telas onde aparece | Acessibilidade | Observações |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AppShell responsivo | Layout | Estrutura principal autenticada com navegação lateral/topbar. | Desktop sidebar; mobile bottom/nav drawer | Normal, colapsado, loading, erro sessão | Todas as telas autenticadas | Foco visível, landmarks, navegação por teclado, alvo mínimo 44px. | Limitar navegação principal a até 7 destinos. |
| Card de ação prioritária | Dashboard | Representar item que exige ação hoje. | Cobrança, proposta, tarefa, conta, alerta | Pendente, crítico, concluído, adiado, dispensado | Dashboard, Tarefas | Não depender só de cor; incluir texto e ícone. | Deve ter CTA claro e motivo explicável. |
| KPI Card | Dados | Indicadores operacionais sintéticos. | Financeiro, comercial, tarefas, caixa | Carregando, vazio, erro, restrito | Dashboard, Relatórios | Texto alternativo para gráficos e valores legíveis. | Evitar excesso de métricas no P0. |
| Tabela responsiva | Dados | Listagens com busca, filtro, ordenação e ações. | Desktop tabela; mobile cards | Vazio, sem resultado, loading, erro | Clientes, Propostas, Financeiro, Usuários, Auditoria | Cabeçalhos associados, leitura por teclado, paginação acessível. | Paginação/filtros devem preservar contexto. |
| Formulário validável | Entrada | Criar/editar entidades com validação inline. | Simples, com seções, repetível, drawer | Inicial, inválido, salvando, salvo, erro | Clientes, Propostas, Contas, Configurações | Labels persistentes, mensagens próximas ao campo, autocomplete adequado. | Validação local é UX; backend é fonte de verdade. |
| StatusChip | Feedback | Comunicar status de proposta, conta, cobrança e usuário. | Aberta, vencida, paga, aceita, recusada, ativa, inativa | Normal, crítico, neutro, sucesso | Listagens e detalhes | Status textual obrigatório além da cor. | Padronizar vocabulário em todo app. |
| Modal/Drawer de confirmação | Feedback | Confirmar ações críticas e destrutivas lógicas. | Baixa, cancelamento, inativação, estorno futuro | Aberto, erro, confirmando, concluído | Financeiro, Clientes, Usuários, Propostas | Foco preso, ESC, leitura por leitor de tela. | Confirmar valor/data/impacto antes de baixar. |
| Timeline de histórico | Dados | Exibir eventos vinculados a cliente/proposta/cobrança. | Cliente, proposta, cobrança, auditoria | Vazio, carregando, evento sensível mascarado | Clientes, Propostas, Cobranças | Ordem cronológica clara; texto compreensível. | Não exibir dados financeiros para perfis sem permissão. |
| Botão copiar mensagem | Ação | Copiar texto de cobrança para WhatsApp/e-mail externo. | Cobrança vencida, a vencer, proposta | Copiado, erro, indisponível | Cobranças, Dashboard | Feedback não apenas visual; aria-live/toast. | Sem integração WhatsApp no MVP. |
| Toast/Inline Alert | Feedback | Comunicar sucesso, erro, aviso e restrição. | Sucesso, erro, aviso, info | Visível, dispensado, persistente | Todas | Contraste AA, foco quando erro crítico. | Não revelar dados sensíveis em mensagens. |
| Filtro de período/status | Controle | Permitir refinar listagens e relatórios. | Data, status, responsável, cliente | Aplicado, vazio, inválido | Dashboard, Relatórios, Listagens | Labels claros e opção limpar filtros. | Evitar filtros avançados demais no MVP. |
| Empty State educativo | Conteúdo | Orientar próximo passo quando não houver dados. | Clientes, propostas, contas, cobranças, tarefas | Inicial, sem resultado, restrito | Todas as listagens | Texto simples e CTA identificável. | Ajudar ativação sem tutorial longo. |
| Stepper de onboarding | Onboarding | Guiar configuração mínima inicial. | Empresa, usuários, primeiro cliente, primeira cobrança | Completo, pendente, bloqueado | Onboarding, Dashboard | Progresso textual e navegável por teclado. | Sem bloquear uso desnecessariamente. |
| Máscara de dados sensíveis | Segurança | Mascarar CPF/CNPJ, e-mail, telefone e payloads sensíveis quando necessário. | Documento, e-mail, telefone, valores restritos | Mascarado, revelado com permissão | Clientes, Auditoria, Logs UI | Revelação controlada com rótulo claro. | Logs técnicos nunca devem armazenar dado sensível completo. |

---

## 10. Telas principais

| Módulo | Tela | Objetivo | Funcionalidades relacionadas | Persona principal | Prioridade | Componentes | Estados | Observações |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M01 Onboarding | Criação da empresa e checklist inicial | Configurar tenant, empresa, aceite de termos e preferências mínimas. | RF-001, RF-002, RNF-001, RN-002 | Carla | P0 | Wizard, checklist, formulário, banner de privacidade, stepper | Vazio, carregando, erro, sucesso, pendência de termos | Não pedir dados excessivos; CPF/CNPJ opcional salvo exigência do gateway. |
| M02 Auth/Acessos | Login, sessão e recuperação | Permitir acesso seguro e troca de sessão. | RF-003, RNF-001, RNF-002 | Todos | P0 | Form login, recuperação de senha, seletor de empresa, alertas | Erro credencial, sessão expirada, sem empresa, bloqueado | Firebase Auth com validação backend de tenant. |
| M02 Usuários | Usuários e permissões | Gerenciar convites, papéis e status de acesso. | RF-002, RF-004, RF-005 | Carla | P0 | Tabela, drawer de convite, seletor de papel, modal de inativação | Convidado, ativo, inativo, erro RBAC | Admin não deve ter acesso global fora do tenant. |
| M03 Dashboard | Central de ações de hoje | Mostrar prioridades de cobrança, propostas, tarefas, contas e caixa previsto. | RF-006, RF-007, RF-008, RN-001 | Carla | P0 | Cards KPI, lista priorizada, alertas, ações rápidas, filtros | Sem ações, carregando, parcial, erro, dados restritos | Tela principal do produto; deve ser acionável e não painel passivo. |
| M04 Clientes | Lista de clientes | Buscar, filtrar e acessar clientes e histórico. | RF-009, RF-010, RF-011, RF-012, RF-013 | Renata | P0 | Tabela/cards responsivos, busca, filtros, tags, ações de linha | Vazio, sem resultado, erro, carregando, inativo | Histórico deve respeitar permissões financeiras/comerciais. |
| M04 Clientes | Cadastro/edição de cliente | Registrar dados mínimos de cliente e contatos. | RF-009, RF-011, RF-012 | Renata | P0 | Form, validação inline, máscara CPF/CNPJ, contatos repetíveis | Erro validação, duplicado, salvo, inativo | LGPD: coletar o mínimo; documento opcional quando possível. |
| M05 CRM | Pipeline comercial | Acompanhar oportunidades por etapa e próximo passo. | RF-014, RF-015, RF-016 | Carla | P1 | Kanban/lista, cards oportunidade, filtros, ação próximo passo | Sem oportunidades, etapa vazia, drag/drop bloqueado, erro | Evitar automação avançada no MVP. |
| M06 Propostas | Lista e detalhe de propostas | Criar, acompanhar status, validade e conversão financeira. | RF-017, RF-018, RF-019, RF-020 | Carla | P0 | Tabela, status chip, form itens, preview/link/PDF, CTA converter | Rascunho, enviada, aceita, recusada, expirada, cancelada | Máquina de estados precisa ser congelada. |
| M07 Financeiro | Contas a receber | Controlar recebíveis, vencimentos, baixa total/parcial e cobranças. | RF-021, RF-022, RF-023, RF-024 | Renata | P0 | Tabela, filtros, form baixa, timeline, alerta vencido | Aberta, parcial, paga, vencida, cancelada, erro gateway | Baixa financeira sempre via backend com auditoria. |
| M07 Financeiro | Contas a pagar | Registrar contas, vencimentos e baixas de saída. | RF-025, RF-026, RF-027 | Renata | P0 | Tabela, filtros, form conta, calendário de vencimento, comprovante | Aberta, paga, vencida, cancelada, sem anexo | Evitar exclusão física de registros críticos. |
| M08 Cobranças | Cobrança e link de pagamento | Gerar cobrança por gateway e copiar mensagem para envio externo. | RF-028, RF-029, RF-030, RNF-004 | Renata | P0 | CTA gerar cobrança, status gateway, link, botão copiar mensagem, timeline webhook | Criando, ativa, paga, vencida, cancelada, falha, webhook pendente | Gateway abstraído; webhook idempotente obrigatório. |
| M09 Tarefas/Alertas | Tarefas e alertas operacionais | Consolidar follow-ups, vencimentos, alertas e ações adiáveis/dispensáveis. | RF-031, RF-032, RF-033 | Carla | P1 | Lista de tarefas, prioridade, vínculos, motivo de adiamento | Hoje, atrasada, concluída, adiada, dispensada | Todo adiamento/dispensa crítico deve registrar motivo. |
| M10 Relatórios | Relatórios básicos | Exibir indicadores sintéticos por período/status. | RF-034, RF-035, RNF-006 | Marcos | P1 | Cards, tabela resumo, filtros, exportação autorizada | Sem dados, restrito, erro, carregando | Não virar BI avançado no MVP. |
| M11 Configurações | Configurações da empresa | Ajustar dados da empresa, gateway, preferências e parâmetros. | RF-036, RF-037 | Carla | P1 | Tabs, forms, status integração, avisos LGPD | Não configurado, conectado, erro, pendente sandbox | Segredos nunca visíveis no frontend. |
| M12 Auditoria | Auditoria funcional | Consultar ações críticas por usuário, entidade, data e tenant. | RF-038, RF-039, RNF-007 | Marcos | P1 | Tabela audit log, filtros, detalhe antes/depois mascarado | Sem eventos, restrito, carregando, erro | Separar auditoria de logs técnicos. |

---

## 11. Descrição de UI de alta fidelidade

A interface deve parecer leve, operacional e confiável. A tela inicial deve privilegiar:
- área superior com contexto da empresa ativa e sessão;
- cards de indicadores com números grandes e rótulos simples;
- lista de ações priorizadas com CTAs diretos;
- explicações curtas do motivo de cada alerta;
- estados vazios que ensinam o primeiro passo;
- feedback imediato após cada ação.

Em desktop, usar sidebar persistente e tabelas densas com filtros. Em mobile, substituir tabelas por cards, manter ações rápidas e reduzir filtros a drawers/bottom sheets.

---

## 12. Acessibilidade WCAG

### Regras mínimas
- Contraste AA para textos e componentes.
- Navegação completa por teclado.
- Foco visível em todos os elementos interativos.
- Labels explícitos em todos os campos.
- Mensagens de erro próximas ao campo.
- Não comunicar status apenas por cor.
- Modais com foco preso e retorno de foco ao elemento acionador.
- Tabelas com cabeçalhos semânticos.
- Feedbacks críticos com texto persistente, não apenas toast temporário.

---

## 13. Microcopy recomendada

| Contexto | Texto sugerido |
|---|---|
| Dashboard vazio | “Cadastre seu primeiro cliente para começar a organizar cobranças, propostas e tarefas.” |
| Cobrança vencida | “Esta cobrança venceu há {n} dias. Copie uma mensagem ou registre o pagamento.” |
| Proposta parada | “Esta proposta está sem retorno. Defina o próximo passo para não perder a venda.” |
| Baixa financeira | “Confira os valores antes de confirmar. Esta ação será registrada no histórico.” |
| Permissão negada | “Seu perfil não permite executar esta ação. Peça acesso a um administrador.” |
| Erro gateway | “Não conseguimos atualizar a cobrança agora. Você pode tentar novamente ou registrar uma baixa manual com auditoria.” |
| Inativar cliente | “O cliente será inativado, mas o histórico financeiro será mantido.” |

---

## 14. Responsividade

| Breakpoint | Comportamento |
|---|---|
| Mobile | Navegação inferior/drawer, cards em coluna, ações principais visíveis, tabelas viram cards. |
| Tablet | Navegação compacta, grid 2 colunas, filtros em painel. |
| Desktop | Sidebar, grid 3/4 colunas, tabelas com filtros persistentes. |

---

## 15. Métricas de UX e produto

| Métrica | Objetivo |
|---|---|
| % de ações críticas tratadas pelo dashboard | Medir valor principal do copiloto. |
| Tempo até primeira cobrança criada | Medir ativação. |
| % de propostas com próximo passo | Medir disciplina comercial. |
| % de contas vencidas sem ação | Medir redução de inadimplência operacional. |
| Taxa de baixa com erro/correção | Medir qualidade dos fluxos financeiros. |
| Frequência semanal de uso do dashboard | Medir recorrência. |
| Adoção de convite multiusuário | Medir delegação e colaboração. |

---

## 16. Plano de testes de usabilidade

### Objetivo
Validar se donos-operadores e assistentes conseguem entender prioridades, executar cobranças, registrar baixas e acompanhar propostas sem treinamento longo.

### Amostra
5 a 8 usuários do nicho-piloto inicial.

### Tarefas
1. Criar empresa e completar checklist inicial.
2. Cadastrar cliente.
3. Criar proposta.
4. Converter proposta aceita em conta a receber.
5. Gerar cobrança e copiar mensagem.
6. Registrar baixa parcial ou total.
7. Resolver uma ação no dashboard.
8. Convidar usuário com permissão restrita.

### Critérios de sucesso
- Usuário entende a ação prioritária sem explicação.
- Usuário conclui cobrança/baixa sem erro crítico.
- Usuário compreende diferença entre proposta, conta e cobrança.
- Usuário identifica quando não tem permissão.
- Usuário considera o dashboard útil para rotina diária.

---

## 17. Handoff para desenvolvimento

### Frontend
- Flutter Web responsivo.
- Estrutura por features.
- Rotas protegidas com `go_router`.
- Estado com Riverpod.
- Design system separado.
- Forms com validação local e mensagens claras.
- Leitura direta Firestore apenas quando autorizada e não crítica.

### Backend
- Node.js + Express + TypeScript.
- Firebase Admin SDK.
- Zod para validação.
- Pino/logs estruturados.
- Middlewares: requestId, auth, tenant resolver, RBAC, rate limit, error handler, audit hook.
- Operações críticas via API: baixa, cobrança, webhook, conversão de proposta, permissões e auditoria.

### Dados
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

### Segurança
- `companyId` obrigatório em dados operacionais.
- Backend como autoridade de RBAC.
- Firestore Rules como segunda barreira.
- Storage Rules segregadas por tenant.
- Webhooks idempotentes.
- Logs sem dados sensíveis.
- Auditoria funcional obrigatória.

---

## 18. Checklist final de qualidade

| Categoria | Item | Critério de aceite | Prioridade | Responsável | Status | Observações |
| --- | --- | --- | --- | --- | --- | --- |
| Produto | Escopo MVP confirmado como copiloto, não ERP. | Backlog não inclui estoque, contabilidade, fiscal nativo, app nativo ou IA generativa complexa no MVP. | P0 | PM/Product Lead | Pendente | Manter controle de escopo em refinamentos. |
| UX | Dashboard operacional priorizado. | Primeira tela pós-login apresenta ações de hoje, com CTAs executáveis e estados vazios. | P0 | Product Designer | Pendente | Principal superfície de valor. |
| UX | Jornadas críticas prototipadas. | Protótipo cobre onboarding, cliente, proposta, cobrança, baixa, dashboard e permissões. | P0 | Product Designer | Pendente | Validar com 5 a 8 usuários do nicho-piloto. |
| Acessibilidade | Baseline WCAG 2.2 AA aplicado. | Fluxos P0 passam por teclado, contraste, foco visível, labels e mensagens de erro claras. | P0 | Design + QA | Pendente | Incluir teste manual e automatizado básico. |
| Frontend | Arquitetura Flutter Web por features. | Rotas protegidas, Riverpod, go_router e design system inicial implementados. | P0 | Frontend | Pendente | Separar design_system de features. |
| Backend | API como fonte de verdade para operações críticas. | Baixa, cobrança, webhook, permissões, conversão de proposta e auditoria não dependem do frontend. | P0 | Backend | Pendente | Firebase Admin SDK exige RBAC explícito. |
| Segurança | Isolamento multi-tenant testado. | Usuário do Tenant A não lê/escreve recurso do Tenant B via API, Firestore Rules ou Storage Rules. | P0 | Backend + QA | Pendente | Bloqueador de produção. |
| Segurança | RBAC congelado e testado. | Papéis admin, financeiro, comercial e leitura/gestor têm matriz aprovada e testes automatizados. | P0 | PM + Backend + QA | Pendente | Bloqueador de produção. |
| Dados | Modelo Firestore com companyId obrigatório. | Todas entidades operacionais sensíveis possuem companyId e índices necessários. | P0 | Backend | Pendente | Obrigatório para queries e segurança. |
| Financeiro | Regras de baixa total/parcial formalizadas. | Transições preservam invariantes financeiros, auditam valores e previnem baixa inválida. | P0 | Backend + QA | Pendente | Risco de inconsistência financeira. |
| Cobrança | PaymentGatewayPort implementado com mock/sandbox. | Criar cobrança, consultar status e processar webhook idempotente com externalEventId. | P0 | Backend | Pendente | Gateway real ainda pendente. |
| LGPD | Revisão jurídica planejada. | Termos, privacidade, retenção, exclusão, exportação, base legal e DPA validados antes da produção pública. | P0 | Jurídico/DPO | Pendente | Bloqueador de produção pública. |
| Logs | Logs sem dados sensíveis. | Nenhum log contém CPF/CNPJ, token, e-mail completo, telefone completo ou payload financeiro sensível. | P0 | Backend + DevOps | Pendente | Usar requestId e mascaramento. |
| QA | Suíte de testes incremental. | Unitários, integração com emuladores, E2E crítico, rules, API, webhook, acessibilidade e smoke em staging. | P0 | QA | Pendente | Automatizar regressão crítica. |
| Operação | Backup/restore testado. | Restauração Firestore documentada e executada em ambiente seguro com RTO/RPO iniciais. | P0 | DevOps | Pendente | Bloqueador de produção. |
| Operação | Runbook e rollback definidos. | Incidentes, deploy, rollback, webhooks com falha e suporte inicial documentados. | P0 | DevOps + Suporte | Pendente | Necessário para piloto real. |
| Homologação | Critérios de GO/NO-GO aplicados. | Release só segue após smoke, regressão, segurança, performance básica e aceite dos fluxos P0. | P0 | QA + PM | Pendente | Manter decisão objetiva. |

---

## 19. Próximos passos recomendados

| Etapa | Ação | Objetivo | Prioridade | Dependências | Resultado esperado | Observações |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Congelar escopo P0 por módulo. | Evitar MVP virar ERP e alinhar roadmap inicial. | P0 | Planilha de requisitos e decisão de produto | Backlog P0/P1/P2 aprovado. | Usar a aba Funcionalidades Detalhadas como base. |
| 2 | Aprovar matriz RBAC final. | Fechar permissões admin, financeiro, comercial e leitura/gestor. | P0 | Mapa de módulos e regras de acesso | Tabela de permissões implementável e testável. | Bloqueador de segurança. |
| 3 | Formalizar máquinas de estado. | Definir estados de proposta, cobrança, conta, tarefa e usuário. | P0 | Regras de negócio e critérios de aceite | Transições e invariantes documentadas. | Necessário para backend e QA. |
| 4 | Criar protótipo navegável P0. | Validar UX antes de codificar telas críticas. | P0 | Arquitetura de informação e telas principais | Protótipo validado em teste de usabilidade. | Priorizar dashboard, cobrança e baixa. |
| 5 | Implementar fundação técnica. | Criar monorepo, auth, tenant, API, Firestore, rules, CI/CD e ambientes. | P0 | Plano técnico | Base segura para features. | Sem features financeiras antes do tenant isolation. |
| 6 | Implementar dashboard + clientes + financeiro mínimo. | Entregar primeira fatia vertical de valor. | P0 | Fundação técnica | Usuário cadastra cliente, conta e vê ação no dashboard. | Fatia validável com dados mock/sandbox. |
| 7 | Implementar cobrança mock/sandbox. | Validar link, status, webhook e idempotência. | P0 | PaymentGatewayPort | Cobrança criada e atualizada com evento idempotente. | Gateway real pode entrar depois. |
| 8 | Executar QA crítico em staging. | Reduzir risco de vazamento, inconsistência e regressão. | P0 | Suíte de testes e ambiente staging | Relatório de homologação e bugs críticos resolvidos. | Cobrir Firestore Rules, API e E2E. |
| 9 | Fechar LGPD e operação. | Preparar piloto responsável. | P0 | Jurídico, runbook, backup/restore | Termos, privacidade, retenção, backup e suporte aprovados. | Bloqueador de produção pública. |
| 10 | Rodar piloto controlado. | Validar ativação, uso recorrente e disposição de pagamento. | P1 | MVP homologado | Aprendizados por segmento e métricas iniciais. | Começar com 10 a 15 empresas. |

---

## 20. Planilha final copiável

As tabelas finais também foram entregues em arquivo `.xlsx` separado com as seções:
1. Resumo Executivo da Proposta.
2. Lista das Telas Principais.
3. Lista dos Componentes.
4. Checklist de Implementação.
5. Próximos Passos Recomendados.
6. Referência de Arquivos Analisados.
