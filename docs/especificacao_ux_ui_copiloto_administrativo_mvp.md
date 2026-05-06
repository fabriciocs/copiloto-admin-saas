# Especificação UX/UI e Produto — MVP Copiloto Administrativo SaaS

**Produto:** Copiloto Administrativo SaaS  
**Versão do documento UX/UI:** 1.0  
**Data:** 2026-05-06  
**Fase:** MVP — especificação de experiência, interface e produto  
**Stack considerada:** Flutter Web, Firebase, Node.js/Express, Firestore, Cloud Run  
**Princípio central:** o produto deve responder diariamente à pergunta: **“O que preciso fazer hoje para vender, receber e manter meu caixa saudável?”**

---

## 1. Resumo executivo

O Copiloto Administrativo SaaS é um produto web responsivo para pequenos negócios brasileiros que precisam centralizar clientes, propostas, cobranças, contas, tarefas e previsibilidade simples de caixa sem operar um ERP complexo.

A proposta de UX é transformar dados administrativos em ações claras. A tela inicial não deve funcionar como um painel passivo de indicadores, mas como uma central de decisão diária. O usuário deve entrar, entender prioridades, agir e sair com a sensação de controle.

O MVP deve priorizar:

- Dashboard operacional com ações de atenção hoje.
- Clientes e contatos com histórico consolidado.
- CRM simples com pipeline e próximos passos.
- Propostas com validade, status e conversão para conta/cobrança.
- Contas a receber, contas a pagar e baixa total/parcial.
- Cobrança via parceiro externo, link e mensagem copiável.
- Alertas e tarefas acionáveis.
- Relatórios básicos.
- Multiusuário com permissões simples.
- Auditoria para ações críticas.

A experiência deve ser minimalista, mobile-first, acessível, orientada a tarefas e com linguagem clara para donos-operadores que têm baixa tolerância a sistemas administrativos complexos.

---

## 2. Premissas adotadas

### 2.1 Premissas confirmadas pelos documentos-base

1. O produto inicial é um copiloto financeiro-comercial, não um ERP completo.
2. O mercado inicial é o Brasil.
3. O usuário principal é dono-operador de pequeno negócio.
4. O MVP deve reduzir carga mental administrativa.
5. O dashboard é a principal superfície de valor.
6. O produto deve focar em cobrança, propostas, CRM simples, financeiro operacional e caixa previsto.
7. O MVP não deve depender de Open Finance, emissão fiscal nativa, estoque, IA generativa complexa ou WhatsApp integrado.
8. O produto será multiusuário, com papéis básicos.
9. O app será Flutter Web responsivo.
10. Cobrança será feita por gateway externo abstraído, usando Asaas como referência inicial.

### 2.2 Premissas assumidas para UX/UI

1. O produto será usado principalmente em desktop durante a rotina administrativa, mas precisa funcionar bem em celular para consultas e ações rápidas.
2. A primeira versão não terá landing page pública detalhada dentro do app; o foco deste documento é a aplicação autenticada.
3. O onboarding será guiado por checklist interno, sem onboarding humano obrigatório.
4. A navegação principal terá até 7 destinos para evitar sobrecarga cognitiva.
5. Relatórios no MVP serão sintéticos e operacionais, não analíticos avançados.
6. Os textos devem evitar termos contábeis/fiscais quando houver alternativa mais simples.
7. A acessibilidade mínima desejada é WCAG 2.2 AA para fluxos principais.
8. Dados sensíveis serão mascarados em logs e evitados em mensagens públicas.

### 2.3 Lacunas não bloqueadoras

| Lacuna | Decisão UX padrão | Impacto |
|---|---|---|
| Nicho-piloto exato | Usar linguagem genérica para serviços recorrentes, consultorias, agências e pequenos B2B | Pode exigir personalização futura de exemplos |
| Gateway final | Projetar UI independente do provedor | Reduz retrabalho |
| Política jurídica final | Usar minimização de dados e mensagens neutras | Requer revisão jurídica |
| Importação de planilhas | Fora do MVP obrigatório | Pode aumentar esforço manual inicial |
| WhatsApp integrado | Usar mensagem copiável | Menor automação, menor risco |

---

## 3. Objetivo real do produto

O objetivo real é ajudar pequenos negócios a executar a rotina administrativa crítica com menos esquecimento, menos retrabalho e mais previsibilidade.

O produto deve transformar informações como contas vencidas, propostas paradas, clientes sem contato e saldo previsto em ações simples:

- Cobrar agora.
- Registrar pagamento.
- Retomar proposta.
- Criar tarefa.
- Adiar com motivo.
- Dispensar alerta.
- Revisar caixa previsto.

### 3.1 Problema central

Pequenos negócios perdem dinheiro, tempo e previsibilidade porque dados comerciais e financeiros ficam espalhados em planilhas, WhatsApp, bancos, e-mails e anotações.

### 3.2 Proposta de valor

**Controle seu negócio sem virar especialista em ERP.**

### 3.3 Métrica norteadora

Proporção de ações críticas tratadas a partir do dashboard:

- Cobranças vencidas cobradas.
- Propostas retomadas.
- Contas baixadas.
- Tarefas concluídas.
- Alertas adiados ou dispensados com motivo.

---

## 4. Pesquisa e benchmarks

### 4.1 Limitações

Os documentos-base já trazem pesquisa inicial com Conta Azul, Omie, Bling, Asaas, HubSpot, Pipedrive, NFE.io, PlugNotas, WhatsApp Business Platform e Open Finance Brasil. Este documento não copia padrões visuais de concorrentes. Usa os benchmarks apenas para identificar expectativas de mercado e oportunidades de diferenciação.

### 4.2 Aprendizados aplicáveis

| Referência | Aprendizado aplicável ao MVP | Cuidado |
|---|---|---|
| ERPs financeiros | Usuários esperam contas, cobranças, relatórios e status claros | Não virar ERP complexo |
| CRMs simples | Pipeline visual ajuda acompanhamento comercial | Não criar automação avançada no MVP |
| Plataformas de cobrança | Pix, boleto, cartão, link e webhooks são padrões esperados | Não acoplar UX a um único provedor |
| WhatsApp Business | Comunicação é canal natural do pequeno negócio | No MVP, usar mensagem copiável |
| APIs fiscais | Fiscal deve ser integração futura | Não incluir emissão fiscal no MVP |

### 4.3 Oportunidade de diferenciação

A oportunidade não é reunir todas as funções administrativas. A oportunidade é priorizar o que exige ação hoje.

O produto deve se diferenciar por:

- Pouca configuração inicial.
- Dashboard orientado a ação.
- Microcopy direta.
- Alertas explicáveis.
- Baixa fricção para criar cobrança e proposta.
- Histórico por cliente sem exigir disciplina excessiva do usuário.
- Estados vazios educativos.

---

## 5. Personas e perfis de usuário

### 5.1 Persona principal — Carla, dona-operadora

| Campo | Descrição |
|---|---|
| Tipo | Dona de pequena agência/consultoria |
| Contexto | Vende, atende, cobra, administra e entrega |
| Objetivo | Saber o que resolver hoje |
| Dores | Cobranças esquecidas, propostas paradas, planilhas desatualizadas, caixa imprevisível |
| Tarefas frequentes | Cobrar clientes, criar proposta, registrar pagamento, acompanhar caixa, priorizar tarefas |
| Nível técnico | Intermediário baixo |
| Dispositivos | Notebook durante o dia; celular para checagens rápidas |
| Necessidades de acessibilidade | Linguagem simples, boa legibilidade, foco visível, alertas não dependentes apenas de cor |
| Permissões | Administradora |
| Métrica de sucesso | Resolve ações críticas sem pedir ajuda |

### 5.2 Persona secundária — Renata, assistente administrativa

| Campo | Descrição |
|---|---|
| Tipo | Operadora financeira/administrativa |
| Contexto | Apoia cadastros, cobranças, contas e tarefas |
| Objetivo | Executar rotinas com segurança |
| Dores | Falta de histórico, prioridades pouco claras, medo de errar baixa financeira |
| Tarefas frequentes | Atualizar clientes, criar cobranças, registrar pagamentos, concluir tarefas |
| Nível técnico | Intermediário |
| Dispositivos | Desktop/notebook |
| Necessidades de acessibilidade | Confirmações claras, validações próximas ao campo, prevenção de erro |
| Permissões | Financeiro ou comercial conforme função |
| Métrica de sucesso | Baixas e cobranças corretas sem retrabalho |

### 5.3 Persona secundária — Marcos, sócio/gestor

| Campo | Descrição |
|---|---|
| Tipo | Gestor ou sócio com função de acompanhamento |
| Contexto | Não opera tudo, mas precisa entender saúde do negócio |
| Objetivo | Ver caixa previsto, inadimplência e pipeline |
| Dores | Dados dispersos, relatórios atrasados, falta de previsibilidade |
| Tarefas frequentes | Consultar dashboard, relatórios, status de propostas e inadimplência |
| Nível técnico | Intermediário |
| Dispositivos | Desktop e tablet |
| Necessidades de acessibilidade | Indicadores com explicação textual e alternativa a gráficos |
| Permissões | Leitura/Gestor |
| Métrica de sucesso | Toma decisão sem pedir planilha externa |

---

## 6. Jornadas principais

### 6.1 J-001 — Primeiro uso e ativação

| Elemento | Descrição |
|---|---|
| Persona | Carla |
| Objetivo | Configurar o mínimo e gerar primeira ação de valor |
| Gatilho | Criação da conta |
| Passos | Criar conta → criar empresa → escolher segmento → cadastrar primeiro cliente → criar primeira cobrança ou proposta → ver ação no dashboard |
| Telas | Cadastro, onboarding, clientes, cobrança/proposta, dashboard |
| Dados | Nome, e-mail, empresa, segmento, cliente, valor, vencimento |
| Decisões | Criar cobrança primeiro ou proposta primeiro |
| Fricções | Excesso de campos, termos técnicos, ausência de cliente |
| Simplificações | Checklist com 3 passos, dados opcionais, exemplos prontos |
| Resultado | Usuário chega ao dashboard com item acionável |
| Métrica | Primeira cobrança ou proposta criada em até 7 dias |

### 6.2 J-002 — Rotina diária do dono-operador

| Elemento | Descrição |
|---|---|
| Persona | Carla |
| Objetivo | Saber e executar prioridades do dia |
| Gatilho | Acesso diário ao app |
| Passos | Abrir dashboard → revisar Atenção hoje → executar cobrança/baixa/follow-up → concluir ou adiar tarefas → verificar caixa previsto |
| Telas | Dashboard, detalhe de cobrança, conta a receber, proposta, tarefa |
| Dados | Alertas, vencimentos, status, valores, próximos passos |
| Fricções | Muitos indicadores sem ação, listas longas, prioridades pouco claras |
| Simplificações | Ordenação por criticidade, ações rápidas, filtros “Hoje”, “Vencidos”, “Esta semana” |
| Resultado | Ações críticas tratadas |
| Métrica | % de alertas tratados por semana |

### 6.3 J-003 — Cobrança de cliente inadimplente

| Elemento | Descrição |
|---|---|
| Persona | Carla ou Renata |
| Objetivo | Cobrar cliente vencido com rapidez e registro |
| Gatilho | Conta a receber vencida |
| Passos | Ver alerta → abrir cobrança → revisar valor e vencimento → copiar mensagem/link → registrar canal de envio → acompanhar webhook/status → registrar baixa se necessário |
| Telas | Dashboard, cobranças, detalhe da cobrança, cliente |
| Dados | Cliente, valor, vencimento, status, link, histórico |
| Exceções | Gateway indisponível, pagamento parcial, cliente sem contato, usuário sem permissão |
| Resultado | Cobrança enviada e histórico atualizado |
| Métrica | Redução de cobranças vencidas sem ação |

### 6.4 J-004 — Criação e acompanhamento de proposta

| Elemento | Descrição |
|---|---|
| Persona | Carla |
| Objetivo | Formalizar venda e não perder follow-up |
| Gatilho | Nova oportunidade ou pedido de orçamento |
| Passos | Selecionar cliente → criar proposta → adicionar itens → definir validade → gerar PDF/link → marcar como enviada → acompanhar status → retomar se parada → aceitar/recusar/revisar → converter em conta/cobrança |
| Telas | Clientes, oportunidade, proposta, pipeline, dashboard |
| Dados | Cliente, itens, total, validade, status, próxima ação |
| Exceções | Proposta vencida, cliente inativo, item sem valor, usuário sem permissão |
| Resultado | Proposta com status e próximo passo |
| Métrica | % de propostas abertas com próximo passo |

### 6.5 J-005 — Previsão simples de caixa

| Elemento | Descrição |
|---|---|
| Persona | Carla ou Marcos |
| Objetivo | Antecipar risco de caixa |
| Gatilho | Consulta semanal ou alerta de risco |
| Passos | Abrir dashboard/financeiro → escolher período → revisar entradas e saídas → identificar saldo previsto → priorizar cobranças ou revisar pagamentos |
| Telas | Dashboard, financeiro, relatório de caixa |
| Dados | Contas a pagar, receber, vencidas, pagas, parcialmente pagas, canceladas |
| Exceções | Dados incompletos, conta sem cliente, pagamento parcial |
| Resultado | Decisão operacional antes do problema |
| Métrica | Uso semanal da visão de caixa previsto |

---

## 7. Mapa de navegação hierárquico

### 7.1 Áreas públicas

- Login
- Criar conta
- Recuperar senha
- Aceite de termos e política
- Convite de usuário
- Página pública de proposta, se link compartilhável for implementado no MVP

### 7.2 Áreas autenticadas

```text
App autenticado
├── Dashboard
│   ├── Atenção hoje
│   ├── Caixa previsto
│   ├── Cobranças vencidas
│   ├── Propostas paradas
│   └── Tarefas próximas
├── Clientes
│   ├── Lista de clientes
│   ├── Novo cliente
│   ├── Detalhe do cliente
│   │   ├── Visão geral
│   │   ├── Contatos
│   │   ├── Histórico
│   │   ├── Propostas
│   │   ├── Cobranças
│   │   └── Tarefas
├── Pipeline
│   ├── Kanban de oportunidades
│   ├── Nova oportunidade
│   └── Detalhe da oportunidade
├── Propostas
│   ├── Lista de propostas
│   ├── Nova proposta
│   ├── Editor de proposta
│   ├── Prévia/PDF
│   └── Detalhe da proposta
├── Financeiro
│   ├── Contas a receber
│   ├── Contas a pagar
│   ├── Caixa previsto
│   └── Baixas/pagamentos
├── Cobranças
│   ├── Lista de cobranças
│   ├── Nova cobrança
│   └── Detalhe da cobrança
├── Tarefas e alertas
│   ├── Minhas tarefas
│   ├── Alertas
│   └── Agenda simples
├── Relatórios
│   ├── Inadimplência
│   ├── Propostas
│   ├── Pipeline
│   └── Caixa
└── Configurações
    ├── Empresa
    ├── Usuários e permissões
    ├── Preferências de cobrança
    ├── Prazos de alerta
    ├── Integrações
    └── Auditoria
```

### 7.3 Rotas sugeridas

| Tela | Rota |
|---|---|
| Dashboard | `/app/dashboard` |
| Clientes | `/app/clientes` |
| Novo cliente | `/app/clientes/novo` |
| Detalhe cliente | `/app/clientes/:clientId` |
| Pipeline | `/app/pipeline` |
| Propostas | `/app/propostas` |
| Nova proposta | `/app/propostas/nova` |
| Detalhe proposta | `/app/propostas/:proposalId` |
| Financeiro | `/app/financeiro` |
| Contas a receber | `/app/financeiro/receber` |
| Contas a pagar | `/app/financeiro/pagar` |
| Caixa previsto | `/app/financeiro/caixa-previsto` |
| Cobranças | `/app/cobrancas` |
| Nova cobrança | `/app/cobrancas/nova` |
| Tarefas | `/app/tarefas` |
| Relatórios | `/app/relatorios` |
| Configurações | `/app/configuracoes` |
| Usuários | `/app/configuracoes/usuarios` |
| Auditoria | `/app/configuracoes/auditoria` |

### 7.4 Regras de acesso por papel

| Área | Admin | Financeiro | Comercial | Leitura/Gestor |
|---|---:|---:|---:|---:|
| Dashboard | Sim | Sim | Sim, com valores limitados se configurado | Sim |
| Clientes | Total | Total | Total | Leitura |
| Pipeline | Total | Leitura | Total | Leitura |
| Propostas | Total | Leitura/financeiro após aceite | Total | Leitura |
| Financeiro | Total | Total | Limitado/sem valores sensíveis | Leitura autorizada |
| Cobranças | Total | Total | Criar a partir de proposta autorizada | Leitura |
| Tarefas | Total | Total | Total | Leitura |
| Relatórios | Total | Financeiros | Comerciais | Leitura |
| Configurações | Total | Não | Não | Não |
| Usuários | Total | Não | Não | Não |
| Auditoria | Total | Não | Não | Leitura opcional |

---

## 8. Inventário de telas

| ID | Tela | Objetivo | Usuários | Prioridade | Dados | Ações principais |
|---|---|---|---|---|---|---|
| T01 | Login | Entrar com segurança | Todos | Must | E-mail, senha | Entrar, recuperar senha |
| T02 | Criar conta | Cadastrar usuário inicial | Dono | Must | Nome, e-mail, senha | Criar conta |
| T03 | Onboarding empresa | Criar tenant | Admin | Must | Empresa, segmento, preferências | Concluir setup |
| T04 | Dashboard | Priorizar ações do dia | Todos | Must | Alertas, contas, propostas, caixa | Cobrar, baixar, retomar, concluir |
| T05 | Clientes | Localizar e gerenciar clientes | Admin, financeiro, comercial | Must | Clientes, status, contato | Novo, editar, inativar |
| T06 | Detalhe cliente | Ver histórico consolidado | Todos autorizados | Must | Contatos, propostas, cobranças, tarefas | Criar proposta, cobrança, tarefa |
| T07 | Pipeline | Acompanhar oportunidades | Admin, comercial | Must | Oportunidades, estágios | Mover, criar próximo passo |
| T08 | Propostas | Gerenciar propostas | Admin, comercial | Must | Status, validade, total | Nova, enviar, revisar |
| T09 | Editor proposta | Criar/editar proposta | Admin, comercial | Must | Itens, valores, validade | Salvar, gerar PDF, enviar |
| T10 | Financeiro | Centralizar contas e caixa | Admin, financeiro, gestor | Must | Contas, saldo, status | Nova conta, registrar baixa |
| T11 | Contas a receber | Controlar entradas | Admin, financeiro | Must | Cliente, valor, saldo, vencimento | Cobrar, baixar, cancelar |
| T12 | Contas a pagar | Controlar saídas | Admin, financeiro | Must | Fornecedor, valor, vencimento | Baixar, cancelar |
| T13 | Cobranças | Gerenciar cobranças | Admin, financeiro | Must | Status, link, vencimento | Criar, copiar link, enviar |
| T14 | Detalhe cobrança | Ver status e histórico | Admin, financeiro | Must | Gateway, eventos, link | Copiar mensagem, atualizar |
| T15 | Tarefas/alertas | Executar rotina | Todos autorizados | Should | Tarefas, severidade, prazo | Concluir, adiar, dispensar |
| T16 | Relatórios | Acompanhar indicadores | Admin, gestor | Should | Indicadores, listas | Filtrar, exportar futuro |
| T17 | Usuários/permissões | Delegar acesso | Admin | Must | Usuários, papéis | Convidar, remover, alterar papel |
| T18 | Configurações | Ajustar preferências | Admin | Should | Empresa, cobrança, alertas | Salvar configurações |
| T19 | Auditoria | Ver ações críticas | Admin | Must | Logs, usuário, ação, data | Filtrar, consultar |
| T20 | Página pública proposta | Cliente final vê proposta | Cliente final | Should | Proposta, itens, validade | Aceitar, recusar, solicitar ajuste |

---

## 9. Especificação detalhada das telas

### 9.1 T04 — Dashboard operacional

| Campo | Especificação |
|---|---|
| Rota | `/app/dashboard` |
| Objetivo | Mostrar o que precisa de atenção hoje e permitir ação rápida |
| Acesso | Todos os papéis, respeitando permissões de valores e ações |
| Prioridade | Must |
| Título | “O que precisa da sua atenção hoje” |
| Subtítulo | “Priorize cobranças, propostas, contas e tarefas antes que virem problema.” |

#### Seções

1. **Resumo de hoje**
   - Cobranças vencidas.
   - Contas a pagar hoje.
   - Propostas paradas.
   - Tarefas atrasadas.
   - Caixa previsto do período.

2. **Atenção hoje**
   - Lista priorizada por criticidade.
   - Cards com tipo, motivo, valor quando permitido, prazo e ação sugerida.

3. **Caixa previsto**
   - Saldo previsto em 7/15/30 dias.
   - Entradas previstas.
   - Saídas previstas.
   - Alerta de risco negativo.

4. **Atalhos rápidos**
   - Novo cliente.
   - Nova cobrança.
   - Nova proposta.
   - Registrar pagamento.

#### Componentes

- Card de KPI.
- Card de alerta acionável.
- Lista priorizada.
- Badge de severidade.
- Botão primário contextual.
- Skeleton de dashboard.
- Empty state de ativação.

#### Ações

| Ação | Tipo | Comportamento |
|---|---|---|
| Cobrar agora | Primária | Abre detalhe da cobrança ou modal com link/mensagem |
| Registrar pagamento | Primária | Abre modal de baixa |
| Retomar proposta | Primária | Abre proposta com próximo passo |
| Adiar | Secundária | Solicita nova data e motivo opcional |
| Dispensar | Secundária | Confirma dispensa e registra auditoria quando aplicável |

#### Estados

- Carregando: skeleton com estrutura dos cards.
- Vazio inicial: checklist “Comece criando cliente, cobrança ou proposta”.
- Sem alertas: “Tudo certo por enquanto. Volte amanhã ou crie uma nova ação.”
- Erro: “Não conseguimos carregar suas prioridades. Tente novamente.”
- Permissão limitada: ocultar valores e mostrar “Valor oculto pelo seu perfil”.

#### Critérios de aceite específicos

- Dado que há contas vencidas, quando o usuário abre o dashboard, então elas aparecem antes de itens futuros.
- Dado que o usuário não tem permissão financeira, quando vê o dashboard, então valores sensíveis são ocultados.
- Dado que o usuário conclui um alerta, quando retorna ao dashboard, então o alerta sai da lista ativa.

---

### 9.2 T05 — Clientes

| Campo | Especificação |
|---|---|
| Rota | `/app/clientes` |
| Objetivo | Buscar, cadastrar e manter clientes ativos/inativos |
| Acesso | Admin, financeiro, comercial; gestor em leitura |
| Prioridade | Must |
| Título | “Clientes” |

#### Seções

- Busca por nome, documento, e-mail ou telefone.
- Filtros: todos, ativos, inativos, inadimplentes.
- Lista/tabela responsiva.
- Ação “Novo cliente”.

#### Campos do formulário

| Campo | Obrigatório | Placeholder | Ajuda |
|---|---:|---|---|
| Nome/Razão social | Sim | “Ex.: Agência Aurora” | Nome principal do cliente |
| Tipo | Sim | Pessoa física/jurídica | Ajuda na organização |
| CPF/CNPJ | Não | “Opcional no MVP” | Pode ser necessário para cobrança |
| E-mail | Não | “cliente@email.com” | Usado em propostas e cobranças |
| Telefone/WhatsApp | Não | “(11) 99999-9999” | Usado para contato manual |
| Observações | Não | “Anote detalhes importantes” | Histórico interno |

#### Validações

- Nome obrigatório.
- E-mail com formato válido quando preenchido.
- Documento com formato válido quando preenchido.
- Alertar possível duplicidade por nome/documento/e-mail.

#### Estados

- Sem clientes: “Cadastre seu primeiro cliente para criar cobranças e propostas.”
- Busca sem resultado: “Nenhum cliente encontrado com esse termo.”
- Cliente inativo: badge “Inativo” e bloqueio de sugestão prioritária.

---

### 9.3 T06 — Detalhe do cliente

| Campo | Especificação |
|---|---|
| Rota | `/app/clientes/:clientId` |
| Objetivo | Consolidar histórico comercial e financeiro do cliente |
| Acesso | Conforme permissões |
| Prioridade | Must |

#### Conteúdo

- Cabeçalho com nome, status, contato principal e risco básico.
- Abas: Visão geral, Contatos, Histórico, Propostas, Cobranças, Tarefas.
- Cards resumidos: total em aberto, atraso, propostas abertas, próxima tarefa.

#### Ações

- Editar cliente.
- Inativar cliente.
- Nova proposta.
- Nova cobrança.
- Nova tarefa.
- Registrar interação.

#### Regras

- Cliente com financeiro ativo não deve ser excluído fisicamente.
- Cliente inativo pode ser consultado, mas não deve ser sugerido como primeira opção para novas cobranças/propostas.

---

### 9.4 T07 — Pipeline

| Campo | Especificação |
|---|---|
| Rota | `/app/pipeline` |
| Objetivo | Acompanhar oportunidades por etapa e próximo passo |
| Acesso | Admin e comercial; leitura para gestor |
| Prioridade | Must |

#### Estrutura padrão de estágios

1. Novo contato.
2. Diagnóstico.
3. Proposta enviada.
4. Negociação.
5. Ganho.
6. Perdido.

#### Card de oportunidade

- Cliente.
- Título.
- Valor estimado.
- Responsável.
- Próximo passo.
- Tempo parado.
- Badge de alerta.

#### Comportamento

- Drag-and-drop no desktop.
- No mobile, mover por menu “Alterar estágio”.
- Ao mover para “Ganho”, sugerir criar proposta aceita/conta a receber.
- Ao mover para “Perdido”, solicitar motivo opcional.

---

### 9.5 T08/T09 — Propostas e editor

| Campo | Especificação |
|---|---|
| Rotas | `/app/propostas`, `/app/propostas/nova`, `/app/propostas/:proposalId` |
| Objetivo | Criar, enviar e acompanhar propostas |
| Acesso | Admin e comercial |
| Prioridade | Must |

#### Campos do editor

| Campo | Obrigatório | Regra |
|---|---:|---|
| Cliente | Sim | Deve estar ativo ou exigir confirmação |
| Título | Sim | Nome amigável da proposta |
| Validade | Sim | Data futura ou hoje |
| Itens | Sim | Pelo menos 1 item |
| Descrição do item | Sim | Texto claro |
| Quantidade | Sim | Maior que zero |
| Valor unitário | Sim | Maior ou igual a zero |
| Observações | Não | Condições comerciais |

#### Status

- Rascunho.
- Enviada.
- Visualizada.
- Aceita.
- Recusada.
- Vencida.
- Cancelada.

#### Ações

- Salvar rascunho.
- Gerar PDF/link.
- Marcar como enviada.
- Registrar aceite.
- Registrar recusa.
- Criar nova versão.
- Converter em conta a receber/cobrança.

#### Regras

- Proposta vencida não pode ser aceita sem revisão ou nova versão.
- Proposta cancelada não gera cobrança automaticamente.
- Conversão em cobrança deve preservar vínculo com cliente e oportunidade.

---

### 9.6 T10/T11/T12 — Financeiro

| Campo | Especificação |
|---|---|
| Rotas | `/app/financeiro`, `/app/financeiro/receber`, `/app/financeiro/pagar` |
| Objetivo | Controlar entradas, saídas, status e caixa previsto |
| Acesso | Admin e financeiro; gestor em leitura |
| Prioridade | Must |

#### Filtros

- Período.
- Status.
- Cliente/fornecedor.
- Categoria.
- Vencidas.
- Hoje.
- Próximos 7 dias.

#### Campos — conta a receber

- Cliente.
- Descrição.
- Valor original.
- Valor pago.
- Saldo em aberto.
- Vencimento.
- Status.
- Proposta de origem.
- Cobrança vinculada.

#### Campos — conta a pagar

- Descrição.
- Fornecedor.
- Valor original.
- Valor pago.
- Saldo em aberto.
- Vencimento.
- Status.
- Categoria.

#### Baixa manual

Campos:

- Data do pagamento.
- Valor pago.
- Forma de pagamento.
- Observação.

Validações:

- Valor deve ser maior que zero.
- Valor não deve exceder saldo, salvo regra explícita de ajuste administrativo.
- Pagamento parcial mantém status parcialmente pago.
- Pagamento total altera status para pago.

---

### 9.7 T13/T14 — Cobranças

| Campo | Especificação |
|---|---|
| Rotas | `/app/cobrancas`, `/app/cobrancas/nova`, `/app/cobrancas/:chargeId` |
| Objetivo | Criar e acompanhar cobranças vinculadas a contas a receber |
| Acesso | Admin e financeiro |
| Prioridade | Must |

#### Fluxo de criação

1. Selecionar cliente.
2. Selecionar ou criar conta a receber.
3. Informar valor e vencimento.
4. Escolher meio disponível: Pix, boleto, cartão, conforme gateway.
5. Confirmar geração.
6. Exibir link e mensagem copiável.
7. Registrar envio manual.

#### Status internos

- Criada.
- Aguardando pagamento.
- Enviada.
- Paga/recebida.
- Vencida.
- Cancelada.
- Falha.

#### Mensagem copiável padrão

“Olá, {{nomeCliente}}. Tudo bem? Segue o link para pagamento de {{descricao}}, no valor de {{valor}}, com vencimento em {{data}}: {{link}}. Qualquer dúvida, fico à disposição.”

#### Exceções

- Gateway indisponível: manter rascunho e permitir tentar novamente.
- Cliente sem e-mail/telefone: permitir link, mas alertar cadastro incompleto.
- Webhook divergente: status do parceiro prevalece, com auditoria.

---

### 9.8 T15 — Tarefas e alertas

| Campo | Especificação |
|---|---|
| Rota | `/app/tarefas` |
| Objetivo | Centralizar ações manuais e alertas gerados por regra |
| Acesso | Todos autorizados |
| Prioridade | Should |

#### Tipos de alerta

- Cobrança vencida.
- Conta a pagar hoje.
- Proposta parada.
- Proposta próxima do vencimento.
- Caixa previsto negativo.
- Cliente com cadastro incompleto.
- Oportunidade sem próximo passo.

#### Ações

- Concluir.
- Adiar.
- Dispensar.
- Abrir entidade relacionada.

#### Severidade

- Alta: vencido, risco de caixa, falha de cobrança.
- Média: vence hoje, proposta parada.
- Baixa: cadastro incompleto, recomendação.

---

### 9.9 T16 — Relatórios

| Campo | Especificação |
|---|---|
| Rota | `/app/relatorios` |
| Objetivo | Dar visão sintética de saúde financeira e comercial |
| Acesso | Admin, gestor e perfis autorizados |
| Prioridade | Should |

#### Relatórios MVP

- Inadimplência.
- Contas a receber.
- Contas a pagar.
- Propostas por status.
- Pipeline por estágio.
- Caixa previsto.

#### Regras UX

- Cada relatório deve responder uma pergunta.
- Gráficos devem ter tabela equivalente.
- Filtros persistem durante a sessão.
- Exportação pode ser “Could” caso não caiba no MVP.

---

### 9.10 T17 — Usuários e permissões

| Campo | Especificação |
|---|---|
| Rota | `/app/configuracoes/usuarios` |
| Objetivo | Convidar, remover e definir papéis |
| Acesso | Admin |
| Prioridade | Must |

#### Campos de convite

- E-mail.
- Nome opcional.
- Papel.
- Mensagem opcional.

#### Regras

- Deve existir ao menos um administrador ativo.
- Remover usuário não apaga histórico de auditoria.
- Alterar papel deve exigir confirmação se reduzir acesso.

---

### 9.11 T18 — Configurações

| Campo | Especificação |
|---|---|
| Rota | `/app/configuracoes` |
| Objetivo | Ajustar empresa, preferências e integrações |
| Acesso | Admin |
| Prioridade | Should |

#### Seções

- Dados da empresa.
- Logotipo.
- Preferências de cobrança.
- Prazos de alerta.
- Integrações.
- Privacidade e termos.

---

### 9.12 T19 — Auditoria

| Campo | Especificação |
|---|---|
| Rota | `/app/configuracoes/auditoria` |
| Objetivo | Rastrear ações críticas |
| Acesso | Admin |
| Prioridade | Must |

#### Conteúdo

- Data/hora.
- Usuário.
- Ação.
- Entidade.
- ID/request ID.
- Resultado.

#### Regras

- Não exibir payload sensível.
- Permitir filtro por usuário, ação, período e entidade.

---

## 10. Componentes reutilizáveis

### 10.1 Botão

| Item | Especificação |
|---|---|
| Objetivo | Executar ações claras |
| Variantes | Primário, secundário, terciário, perigoso, ghost, link |
| Estados | Default, hover, focus, pressed, loading, disabled |
| Acessibilidade | Nome acessível, foco visível, alvo mínimo confortável, não depender apenas de ícone |
| Microcopy | Verbo de ação: “Cobrar agora”, “Registrar pagamento”, “Salvar rascunho” |
| Quando evitar | Usar botão primário demais na mesma tela |

### 10.2 Input de texto

| Item | Especificação |
|---|---|
| Objetivo | Coletar dados com clareza |
| Estados | Default, focus, preenchido, erro, disabled, loading |
| Acessibilidade | Label sempre visível; erro associado ao campo; suporte a teclado |
| Microcopy | Placeholder como exemplo, não substituto do label |

### 10.3 Select/Autocomplete

| Uso | Cliente, status, responsável, categoria |
| Regras | Busca quando lista tiver muitos itens; opção de criar cliente quando não encontrado |
| Acessibilidade | Navegação por setas, Enter para selecionar, Esc para fechar |

### 10.4 Card de alerta

| Item | Especificação |
|---|---|
| Objetivo | Apresentar uma situação e ação recomendada |
| Conteúdo | Tipo, motivo, entidade, prazo, valor se permitido, ação primária |
| Variantes | Alta, média, baixa |
| Estados | Novo, visto, adiado, concluído, dispensado |
| Acessibilidade | Severidade textual além da cor |

### 10.5 Tabela/lista responsiva

| Item | Especificação |
|---|---|
| Desktop | Tabela com colunas essenciais e ações por linha |
| Mobile | Cards empilhados com campos-chave |
| Acessibilidade | Cabeçalhos de tabela, ordenação anunciável, ações com nome claro |

### 10.6 Modal

| Uso | Baixa, confirmação, convite, cancelamento |
| Regras | Foco preso no modal; Esc fecha quando não destrutivo; ação perigosa exige confirmação clara |
| Acessibilidade | Título, descrição, foco inicial e retorno de foco ao elemento acionador |

### 10.7 Toast/feedback

| Uso | Confirmações rápidas |
| Regras | Não usar para erro crítico sem persistência; permitir desfazer quando apropriado |
| Exemplos | “Pagamento registrado.”, “Link copiado.”, “Proposta salva como rascunho.” |

### 10.8 Empty state

| Objetivo | Orientar próxima ação quando não há dados |
| Estrutura | Ilustração simples opcional, título, explicação, ação primária |
| Exemplo | “Ainda não há cobranças. Crie uma cobrança para acompanhar pagamentos e vencimentos.” |

### 10.9 Badge/tag

| Uso | Status e severidade |
| Regras | Combinar cor + texto; evitar siglas |
| Exemplos | “Vencida”, “Paga”, “Parcial”, “Rascunho”, “Alta prioridade” |

### 10.10 Skeleton/loading

| Uso | Dashboard, listas, detalhes |
| Regras | Manter estrutura visual; evitar spinner isolado em telas completas |

---

## 11. Padrões de UX/UI

### 11.1 Princípios de experiência

1. Ação antes de informação.
2. Clareza antes de completude.
3. Poucos caminhos, bem nomeados.
4. Dados sensíveis com exposição controlada.
5. Estados vazios educativos.
6. Feedback imediato após ações.
7. Prevenção de erro em ações financeiras.
8. Histórico e auditoria sem assustar o usuário.

### 11.2 Layout

- Top bar com nome da empresa, busca e perfil.
- Navegação lateral no desktop.
- Navegação inferior ou drawer no mobile.
- Conteúdo principal com largura confortável.
- Cards para priorização; tabelas para gestão.
- Ações primárias fixas/contextuais em mobile quando necessário.

### 11.3 Formulários

- Labels sempre visíveis.
- Campos obrigatórios indicados no label ou ajuda.
- Validação em tempo apropriado: ao sair do campo e ao salvar.
- Erros próximos ao campo.
- Resumo de erros no topo quando houver múltiplos erros.
- Máscaras para moeda, data, telefone e documento.
- Salvar rascunho quando o fluxo for longo.

### 11.4 Tabelas e filtros

- Filtros principais visíveis.
- Filtros avançados em drawer/modal.
- Ordenação por data, status e valor.
- Ações por linha em menu contextual.
- Persistência de filtros durante a sessão.
- Em mobile, substituir tabela por cards.

### 11.5 Confirmações

Ações destrutivas ou financeiras exigem confirmação:

- Cancelar cobrança.
- Inativar cliente.
- Remover usuário.
- Registrar baixa com valor diferente do saldo.
- Dispensar alerta crítico.

### 11.6 Tom visual

- Minimalista.
- Profissional, mas próximo.
- Evitar excesso de cores.
- Usar cor como apoio, não como única indicação.
- Estados financeiros devem ser claros e consistentes.

---

## 12. Estados da interface

### 12.1 Estados globais

| Estado | Comportamento |
|---|---|
| Carregando | Skeleton contextual |
| Sucesso | Toast curto e atualização da tela |
| Erro recuperável | Mensagem acionável + tentar novamente |
| Erro crítico | Alert persistente + orientação de suporte |
| Sem permissão | Explicar restrição sem expor dados |
| Sessão expirada | Redirecionar para login com mensagem clara |
| Offline/conexão ruim | Informar risco e evitar duplicidade de ação |

### 12.2 Estados de dados

| Entidade | Estados |
|---|---|
| Cliente | Ativo, inativo |
| Proposta | Rascunho, enviada, visualizada, aceita, recusada, vencida, cancelada |
| Conta | Aberta, parcialmente paga, paga, vencida, cancelada |
| Cobrança | Criada, enviada, aguardando pagamento, paga, vencida, cancelada, falha |
| Tarefa | Aberta, concluída, adiada, cancelada |
| Alerta | Novo, visto, concluído, adiado, dispensado |
| Usuário | Convidado, ativo, inativo |

---

## 13. Microcopy e mensagens

### 13.1 Botões principais

- Entrar.
- Criar conta.
- Começar agora.
- Novo cliente.
- Nova proposta.
- Nova cobrança.
- Cobrar agora.
- Registrar pagamento.
- Copiar link.
- Copiar mensagem.
- Salvar rascunho.
- Gerar PDF.
- Enviar proposta.
- Criar conta a receber.
- Concluir tarefa.
- Adiar.
- Dispensar.

### 13.2 Erros e validações

| Situação | Mensagem |
|---|---|
| Campo obrigatório | “Preencha este campo para continuar.” |
| E-mail inválido | “Digite um e-mail válido.” |
| Valor inválido | “Informe um valor maior que zero.” |
| Data vencida em proposta | “A validade precisa ser hoje ou uma data futura.” |
| Sem permissão | “Seu perfil não permite executar esta ação.” |
| Gateway falhou | “Não conseguimos gerar a cobrança agora. Seus dados foram mantidos para tentar novamente.” |
| Erro de conexão | “A conexão falhou. Verifique sua internet e tente novamente.” |
| Sessão expirada | “Sua sessão expirou por segurança. Entre novamente.” |

### 13.3 Sucesso

- “Cliente cadastrado.”
- “Proposta salva como rascunho.”
- “Proposta marcada como enviada.”
- “Cobrança criada.”
- “Link copiado.”
- “Mensagem copiada.”
- “Pagamento registrado.”
- “Tarefa concluída.”
- “Usuário convidado.”

### 13.4 Estados vazios

| Tela | Mensagem |
|---|---|
| Dashboard inicial | “Comece criando um cliente e uma cobrança ou proposta. Depois, suas prioridades aparecem aqui.” |
| Clientes | “Cadastre seu primeiro cliente para centralizar propostas, cobranças e histórico.” |
| Propostas | “Nenhuma proposta criada ainda. Crie uma proposta para acompanhar negociações.” |
| Cobranças | “Ainda não há cobranças. Crie uma cobrança para acompanhar pagamentos.” |
| Tarefas | “Nenhuma tarefa pendente. Quando algo precisar de atenção, aparecerá aqui.” |
| Relatórios | “Os relatórios aparecerão quando houver dados suficientes.” |

### 13.5 Confirmações perigosas

- “Inativar este cliente? Ele não aparecerá como sugestão para novas propostas, mas o histórico será mantido.”
- “Cancelar esta cobrança? O link pode deixar de funcionar e a ação será registrada.”
- “Remover este usuário? Ele perderá acesso à empresa, mas o histórico de ações será mantido.”
- “Registrar pagamento parcial? O saldo restante continuará em aberto.”

---

## 14. Regras de acessibilidade

Meta mínima: WCAG 2.2 AA nos fluxos principais.

### 14.1 Checklist obrigatório

| Critério | Regra aplicada |
|---|---|
| Contraste | Texto e elementos interativos com contraste suficiente |
| Teclado | Todas as ações operáveis por teclado |
| Foco visível | Foco claro em botões, links, campos, cards acionáveis e menus |
| Ordem de foco | Seguir ordem visual e lógica |
| Labels | Todo campo com label persistente |
| Erros | Erros associados ao campo e compreensíveis por leitor de tela |
| Semântica | Usar roles e estrutura semântica em componentes Flutter Web |
| Modais | Foco preso no modal e retorno ao acionador |
| Cor | Não usar apenas cor para status ou severidade |
| Alvos de toque | Área confortável para botões e ações em mobile |
| Gráficos | Tabela ou resumo textual equivalente |
| Autenticação | Não depender de desafios cognitivos complexos no MVP |
| Ajuda consistente | Ajuda e suporte em local previsível |

### 14.2 Flutter Web

- Preferir widgets padrão acessíveis quando possível.
- Ativar e testar árvore semântica.
- Usar Semantics em componentes customizados.
- Definir nomes acessíveis para botões de ícone.
- Testar leitor de tela, navegação por teclado e zoom.

### 14.3 Testes de acessibilidade

- Navegar sem mouse nos fluxos: login, dashboard, criar cliente, criar cobrança, registrar pagamento.
- Testar contraste com ferramenta automatizada.
- Testar leitor de tela em ao menos dashboard, formulário e modal.
- Validar foco em drawer, menu, modal e lista.
- Validar mensagens de erro sem depender de cor.

---

## 15. Regras de responsividade

### 15.1 Breakpoints sugeridos

| Faixa | Uso | Navegação |
|---|---|---|
| 360–599px | Mobile compacto | Bottom navigation ou drawer |
| 600–1023px | Tablet | Navigation rail ou drawer adaptável |
| 1024px+ | Desktop | Sidebar persistente |

### 15.2 Mobile

- Priorizar ações do dia.
- Cards no lugar de tabelas.
- Filtros em drawer inferior.
- Botão primário fixo quando a ação for central.
- Evitar modais grandes; usar bottom sheet quando fizer sentido.
- Pipeline sem drag obrigatório; usar menu de alteração de estágio.

### 15.3 Tablet

- Usar duas colunas quando houver espaço.
- Navigation rail para áreas principais.
- Detalhe em painel lateral quando aplicável.

### 15.4 Desktop

- Sidebar persistente.
- Tabelas com colunas essenciais.
- Atalhos e ações em toolbar.
- Layout list-detail para clientes, propostas e cobranças quando possível.

### 15.5 Tabelas responsivas

- Desktop: tabela.
- Tablet: tabela reduzida ou cards em duas colunas.
- Mobile: cards com campos essenciais e menu de ações.

---

## 16. Critérios de aceite UX/UI

### 16.1 Jornada de ativação

- Dado que sou um novo usuário, quando crio minha conta e empresa, então vejo um checklist com os próximos passos mínimos.
- Dado que ainda não tenho clientes, quando acesso o dashboard, então vejo orientação para criar cliente, proposta ou cobrança.
- Dado que criei minha primeira cobrança, quando volto ao dashboard, então vejo a cobrança refletida nas prioridades ou indicadores.

### 16.2 Dashboard

- Dado que existem cobranças vencidas, quando acesso o dashboard, então elas aparecem antes de itens futuros.
- Dado que existe proposta parada, quando acesso o dashboard, então vejo uma ação para retomar a proposta.
- Dado que concluo uma tarefa, quando retorno ao dashboard, então a tarefa não aparece mais como pendente.
- Dado que meu perfil não permite ver valores, quando acesso o dashboard, então os valores são ocultados.

### 16.3 Clientes

- Dado que informo nome de cliente válido, quando salvo, então o cliente é criado como ativo.
- Dado que tento salvar cliente sem nome, quando envio o formulário, então vejo erro próximo ao campo.
- Dado que há possível duplicidade, quando salvo cliente semelhante, então o sistema alerta antes de concluir.

### 16.4 Propostas

- Dado que crio proposta sem validade, quando tento salvar/enviar, então o sistema bloqueia e explica o campo faltante.
- Dado que uma proposta está vencida, quando tento aceitar, então o sistema exige revisão ou nova versão.
- Dado que uma proposta é aceita, quando escolho converter, então posso gerar conta a receber ou cobrança vinculada.

### 16.5 Financeiro

- Dado que uma conta está vencida e com saldo, quando acesso contas a receber, então ela aparece como vencida/inadimplente.
- Dado que registro pagamento parcial, quando salvo, então o saldo residual permanece em aberto.
- Dado que registro pagamento total, quando salvo, então a conta muda para paga.
- Dado que tento baixar valor maior que o saldo, quando confirmo, então o sistema bloqueia ou exige ajuste administrativo auditado.

### 16.6 Cobranças

- Dado que crio cobrança com dados válidos, quando confirmo, então o sistema gera cobrança e link quando o gateway responder com sucesso.
- Dado que o gateway falha, quando tento criar cobrança, então o sistema mantém os dados e permite nova tentativa.
- Dado que recebo status confirmado do parceiro, quando consulto a cobrança, então o status interno reflete o evento do parceiro.
- Dado que copio uma mensagem de cobrança, quando a ação é concluída, então vejo feedback “Mensagem copiada”.

### 16.7 Permissões

- Dado que sou operador comercial, quando tento acessar configurações de usuários, então o acesso é negado.
- Dado que sou gestor em leitura, quando vejo relatórios, então não consigo executar ações operacionais não autorizadas.
- Dado que tento remover o último admin ativo, quando confirmo, então o sistema bloqueia a ação.

### 16.8 Acessibilidade

- Dado que navego por teclado, quando percorro a interface, então todo elemento interativo recebe foco visível.
- Dado que uso leitor de tela, quando foco um botão de ícone, então seu propósito é anunciado.
- Dado que há erro em formulário, quando tento salvar, então o erro é anunciado e associado ao campo.
- Dado que um status usa cor, quando visualizo a tela, então também há texto ou ícone com significado claro.

### 16.9 Responsividade

- Dado que acesso em 360px de largura, quando uso dashboard, clientes, cobranças e financeiro, então consigo concluir as ações principais sem rolagem horizontal.
- Dado que acesso em desktop, quando uso listas, então visualizo filtros, tabela e ações com densidade adequada.
- Dado que uso pipeline no mobile, quando altero estágio, então consigo fazê-lo sem drag-and-drop obrigatório.

---

## 17. Riscos, lacunas e decisões

### 17.1 Riscos de produto

| Risco | Impacto | Mitigação |
|---|---|---|
| Virar ERP genérico | Perda de foco e baixa adoção | Priorizar ações diárias e escopo enxuto |
| Nicho amplo demais | Comunicação fraca | Validar piloto por segmento |
| Dashboard informativo demais | Menor valor percebido | Cada card deve ter ação sugerida |
| Cobrança sem automação percebida | Menor encantamento | Mensagem copiável e link rápido no MVP |

### 17.2 Riscos de UX

| Risco | Mitigação |
|---|---|
| Formulários longos | Campos mínimos e opcionais claros |
| Excesso de status | Usar status simples e explicações |
| Tabelas ruins no mobile | Cards responsivos |
| Linguagem técnica | Microcopy simples |
| Alertas demais | Priorização por criticidade e opção de adiar/dispensar |

### 17.3 Riscos técnicos

| Risco | Mitigação |
|---|---|
| Consultas Firestore complexas | Modelagem por agregados e índices planejados |
| Falha de webhook | Eventos idempotentes e auditoria |
| Inconsistência financeira | Backend como fonte de verdade |
| Multi-tenant mal aplicado | `companyId` obrigatório e regras de acesso |
| Logs sensíveis | Mascaramento e request ID |

### 17.4 Riscos de acessibilidade

| Risco | Mitigação |
|---|---|
| Flutter Web com componentes customizados sem semântica | Uso de Semantics e testes com leitor de tela |
| Modais sem foco adequado | Padrão obrigatório de modal acessível |
| Status só por cor | Badge textual |
| Tabelas inacessíveis | Cabeçalhos, labels e alternativa em cards |

### 17.5 Decisões registradas

1. Dashboard é a tela principal do produto.
2. WhatsApp integrado fica fora do MVP; usar mensagem copiável.
3. Asaas é referência de cobrança, mas UX deve ser independente do gateway.
4. Excluir fisicamente dados financeiros deve ser evitado.
5. Acessibilidade deve ser tratada desde o design, não apenas em QA.
6. Mobile deve permitir ações rápidas, mas a operação densa será otimizada para desktop.

---

## 18. Backlog sugerido

### Épico 1 — Fundação de conta e acesso

| Feature | Tarefas |
|---|---|
| Autenticação | Login, criar conta, recuperar senha, sessão expirada |
| Empresa/tenant | Criar empresa, selecionar empresa, dados básicos |
| Permissões | Papéis, bloqueios de UI, mensagens de acesso negado |
| Convites | Convidar usuário, aceitar convite, remover usuário |

### Épico 2 — Dashboard operacional

| Feature | Tarefas |
|---|---|
| Atenção hoje | Cards de alerta, ordenação por criticidade, ações rápidas |
| KPIs iniciais | Cobranças vencidas, contas hoje, propostas paradas, caixa previsto |
| Checklist onboarding | Primeiros passos, estado vazio, progresso |
| Tratamento de alertas | Concluir, adiar, dispensar |

### Épico 3 — Clientes e histórico

| Feature | Tarefas |
|---|---|
| CRUD clientes | Lista, busca, formulário, edição, inativação |
| Contatos | Adicionar, editar, contato principal |
| Histórico | Propostas, cobranças, tarefas e interações por cliente |
| Duplicidade | Alerta por nome/documento/e-mail |

### Épico 4 — CRM simples

| Feature | Tarefas |
|---|---|
| Pipeline | Colunas padrão, cards, movimentação |
| Oportunidade | Criar, editar, responsável, valor, próximo passo |
| Alertas comerciais | Proposta parada, oportunidade sem próximo passo |

### Épico 5 — Propostas

| Feature | Tarefas |
|---|---|
| Editor | Dados da proposta, itens, validade, totais |
| Status | Rascunho, enviada, aceita, recusada, vencida, cancelada |
| PDF/link | Gerar prévia e arquivo/link |
| Conversão | Criar conta a receber/cobrança a partir de proposta aceita |

### Épico 6 — Financeiro

| Feature | Tarefas |
|---|---|
| Contas a receber | CRUD, filtros, status, vencimentos |
| Contas a pagar | CRUD, filtros, status, vencimentos |
| Baixas | Total, parcial, validações, auditoria |
| Caixa previsto | Períodos, entradas, saídas, saldo, alerta negativo |

### Épico 7 — Cobranças

| Feature | Tarefas |
|---|---|
| Criar cobrança | Cliente, valor, vencimento, meio, confirmação |
| Link/mensagem | Copiar link, copiar mensagem, registrar envio |
| Gateway | Adaptador, erros, rascunho, retry |
| Webhooks | Processamento, idempotência, status, auditoria |

### Épico 8 — Relatórios

| Feature | Tarefas |
|---|---|
| Inadimplência | Lista e indicadores |
| Propostas | Status e conversão |
| Pipeline | Oportunidades por estágio |
| Caixa | Período e saldo previsto |

### Épico 9 — Design system e acessibilidade

| Feature | Tarefas |
|---|---|
| Componentes base | Botões, inputs, selects, cards, tabelas, modais |
| Estados | Loading, vazio, erro, sucesso, sem permissão |
| Acessibilidade | Foco, semântica, contraste, teclado, leitor de tela |
| Responsividade | Breakpoints, cards mobile, sidebar/rail/drawer |

### Épico 10 — Auditoria, privacidade e qualidade

| Feature | Tarefas |
|---|---|
| Auditoria | Logs críticos, filtros, request ID |
| LGPD | Minimização, consentimento, termos, privacidade |
| QA | Casos por jornada, regressão, acessibilidade |
| Observabilidade | Erros seguros, logs sem dados sensíveis |

---

## 19. Métricas de sucesso

### 19.1 Produto

| Métrica | Meta inicial |
|---|---:|
| Primeira cobrança criada em até 7 dias | 60% |
| Primeira proposta enviada em até 7 dias | 40% |
| Empresas com dashboard usado semanalmente | 50% |
| Conversão piloto para pago | 20% |

### 19.2 UX

| Métrica | Meta inicial |
|---|---:|
| Usuário cria cliente sem suporte | 85% |
| Usuário cria cobrança sem suporte | 75% |
| Tempo para primeira cobrança | Até 5 minutos após cliente criado |
| Alertas tratados | 40% dos alertas gerados |
| Propostas com próximo passo | 70% das propostas abertas |

### 19.3 Adoção e retenção

| Métrica | Meta inicial |
|---|---:|
| Empresas ativas semanalmente | 50% |
| Retorno ao dashboard em 7 dias | 50% |
| Cobranças processadas por empresa ativa | A definir no piloto |
| Tarefas concluídas por semana | A definir no piloto |

### 19.4 Eficiência e suporte

| Métrica | Meta inicial |
|---|---:|
| Chamados sobre “como cobrar” | Baixo e decrescente |
| Erros de formulário por criação | Monitorar e reduzir |
| Falhas de integração recuperadas | 90% com nova tentativa ou status claro |
| Ações financeiras auditadas | 100% das críticas |

### 19.5 Financeiro/comercial do usuário

| Métrica | Meta inicial |
|---|---:|
| Redução de cobranças vencidas sem ação | 30% no piloto |
| Redução de propostas sem próximo passo | 30% no piloto |
| Contas pagas/recebidas com status consistente | 99% |

---

## 20. Próximos passos priorizados

### Prioridade 1 — Alinhar produto e protótipo

1. Validar nicho-piloto com stakeholders.
2. Definir linguagem e exemplos por segmento inicial.
3. Criar wireframes das telas Must.
4. Prototipar jornada de ativação, dashboard, cobrança e baixa.
5. Rodar teste moderado com 5 a 8 donos-operadores.

### Prioridade 2 — Preparar design system MVP

1. Definir tokens de cor, tipografia, espaçamento, raio, sombra e estados.
2. Criar componentes base acessíveis.
3. Documentar padrões de formulário, tabela, modal e feedback.
4. Testar contraste e navegação por teclado nos componentes.

### Prioridade 3 — Transformar em backlog técnico

1. Quebrar épicos em histórias de usuário.
2. Associar critérios de aceite por história.
3. Mapear endpoints e contratos necessários por tela.
4. Definir eventos de auditoria por ação crítica.
5. Definir índices Firestore para listas e dashboard.

### Prioridade 4 — Validar integrações e operação

1. Confirmar gateway de pagamento.
2. Validar status e webhooks mínimos.
3. Definir mensagens de erro por falha de integração.
4. Testar fluxo em sandbox.
5. Criar runbook de suporte para falhas de cobrança.

### Prioridade 5 — Medir após lançamento

1. Instrumentar eventos de ativação.
2. Medir uso do dashboard.
3. Medir ações críticas tratadas.
4. Medir abandono em criação de cobrança/proposta.
5. Coletar feedback qualitativo do piloto.

---

## 21. Checklist final de prontidão UX/UI

| Item | Status esperado |
|---|---|
| Proposta de valor clara | Validar em teste de landing/protótipo |
| Jornada de ativação | Prototipada e testada |
| Dashboard acionável | Must para MVP |
| Clientes, propostas, cobranças e financeiro | Must para MVP |
| Estados vazios | Definidos |
| Estados de erro | Definidos |
| Microcopy | Definida para fluxos críticos |
| Permissões | Refletidas na navegação e ações |
| Acessibilidade | Critérios definidos e testáveis |
| Responsividade | Regras por breakpoint definidas |
| Auditoria | Ações críticas mapeadas |
| Métricas | Eventos e metas iniciais definidos |

---

## 22. Conclusão

O MVP deve ser desenhado como uma central diária de decisão para pequenos negócios. A experiência precisa evitar a armadilha de ERP: excesso de módulos, campos, relatórios e configurações antes de entregar valor.

O caminho recomendado é lançar com poucos fluxos muito bem resolvidos:

1. Criar cliente.
2. Criar cobrança.
3. Criar proposta.
4. Registrar pagamento.
5. Ver prioridades no dashboard.
6. Acompanhar caixa previsto.
7. Delegar com permissões básicas.

Se o produto conseguir fazer o usuário responder rapidamente “o que preciso resolver hoje?”, terá uma base forte para expandir para automações, conciliação, fiscal, WhatsApp integrado e IA assistiva em fases futuras.

