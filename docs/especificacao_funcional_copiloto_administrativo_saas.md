# Especificação Funcional Completa — SaaS Copiloto Administrativo para Pequenos Negócios

**Versão:** 1.0  
**Data:** 2026-05-06  
**Produto:** Copiloto Administrativo SaaS  
**Fase:** Descoberta / Especificação funcional para MVP  
**Posicionamento recomendado:** Copiloto financeiro-comercial para pequenos negócios, com foco em ações diárias, cobrança, propostas, CRM simples e previsibilidade de caixa.

---

## 1. Resumo executivo

O produto proposto é um SaaS de copiloto administrativo para micro e pequenas empresas brasileiras, com foco inicial em donos-operadores de negócios de serviços recorrentes, consultorias, agências, pequenos B2B, clínicas pequenas e prestadores de serviço.

A oportunidade não está em criar mais um ERP completo, mas em reduzir a carga mental administrativa do empresário. O diferencial funcional deve ser a experiência assistiva centrada na pergunta:

> **“O que preciso fazer hoje para vender, receber e manter meu caixa saudável?”**

O MVP deve priorizar:

- Cadastro e gestão de clientes;
- CRM simples e pipeline comercial;
- Criação e acompanhamento de propostas;
- Contas a pagar e a receber;
- Cobrança com meios de pagamento integrados;
- Alertas operacionais;
- Previsão simples de caixa;
- Dashboard de próximas ações;
- Multiusuário básico.

Ficam fora do MVP: ERP completo, estoque avançado, contabilidade própria, emissão fiscal nativa própria, IA generativa complexa, marketplace, app mobile nativo e Open Finance obrigatório.

---

## 2. Contexto e cenário atual

Pequenos negócios brasileiros frequentemente operam com informações espalhadas entre planilhas, aplicativos bancários, WhatsApp, e-mail, anotações, ferramentas de proposta e controles manuais. Isso gera baixa previsibilidade financeira, cobranças esquecidas, perda de oportunidades comerciais, inadimplência e retrabalho operacional.

O mercado já possui ERPs, CRMs e plataformas de cobrança. Porém, muitos desses produtos são percebidos como complexos por donos-operadores que não desejam “operar um sistema”, mas sim saber rapidamente qual ação tomar.

O briefing original recomenda que o produto comece como um **copiloto financeiro-comercial**, não como ERP completo, e que a proposta de valor seja: **“Controle seu negócio sem virar especialista em ERP.”**

---

## 3. Problema a resolver

### 3.1 Problema principal

Micro e pequenos empresários perdem dinheiro, tempo e oportunidades porque não possuem uma visão simples, centralizada e acionável das rotinas administrativas críticas do negócio.

### 3.2 Dores principais

| Dor | Impacto |
|---|---|
| Cobranças esquecidas | Aumento da inadimplência e queda de caixa |
| Propostas sem acompanhamento | Perda de vendas |
| Falta de previsibilidade de caixa | Decisões financeiras reativas |
| Informações espalhadas | Retrabalho e erros operacionais |
| Uso excessivo de planilhas | Baixa confiabilidade dos dados |
| Falta de rotina administrativa | O empresário não sabe o que priorizar |
| Complexidade dos ERPs | Baixa adoção e abandono de ferramenta |

---

## 4. Objetivos do produto

| ID | Objetivo | Métrica associada |
|---|---|---|
| OBJ-001 | Reduzir esquecimentos de cobrança | % de cobranças vencidas sem ação |
| OBJ-002 | Aumentar previsibilidade de caixa | Acurácia da previsão de caixa |
| OBJ-003 | Melhorar acompanhamento comercial | % de propostas com próximo passo definido |
| OBJ-004 | Centralizar dados de clientes e histórico | % de clientes com dados mínimos completos |
| OBJ-005 | Reduzir carga mental administrativa | Frequência de uso do dashboard diário |
| OBJ-006 | Acelerar recebimentos | Prazo médio de recebimento |
| OBJ-007 | Validar demanda de mercado | Conversão de piloto para assinatura paga |

---

## 5. Valor de negócio esperado

| Dimensão | Valor esperado |
|---|---|
| Para o usuário final | Mais clareza sobre o que fazer, menos inadimplência, mais controle financeiro e menos retrabalho |
| Para o negócio SaaS | Produto com proposta clara, MVP validável, menor complexidade inicial e possibilidade de expansão modular |
| Para atendimento e operação | Menos suporte causado por complexidade, onboarding mais simples e menor curva de aprendizado |
| Para vendas | Posicionamento diferenciado frente a ERPs genéricos |
| Para retenção | Produto usado em rotinas recorrentes, especialmente cobrança, caixa e acompanhamento comercial |

---

## 6. Público-alvo, usuários e personas

### 6.1 Público-alvo inicial

| Segmento | Justificativa |
|---|---|
| Prestadores de serviço recorrente | Forte necessidade de cobrança e previsibilidade |
| Consultorias pequenas | Gestão de propostas, clientes e recebimentos |
| Agências pequenas | Pipeline, propostas e mensalidades |
| Pequenos B2B | Ciclo comercial e financeiro recorrente |
| Clínicas pequenas | Agendamento financeiro e cobrança, sem entrar em gestão clínica no MVP |
| Assistências técnicas | Controle de clientes, propostas, serviços e recebimentos |

### 6.2 Persona principal — Dono-operador

| Campo | Descrição |
|---|---|
| Nome representativo | Carla, dona de uma pequena agência |
| Perfil | Vende, atende, cobra, administra e executa |
| Objetivo | Saber o que precisa resolver hoje |
| Dor | Não consegue acompanhar propostas, cobranças e caixa com consistência |
| Comportamento | Usa WhatsApp, planilhas, banco, e-mail e anotações |
| Necessidade | Simplicidade, alertas claros e ações rápidas |
| Frase-chave | “Não quero alimentar sistema; quero saber o que fazer.” |

### 6.3 Persona secundária — Assistente administrativo

| Campo | Descrição |
|---|---|
| Perfil | Apoia cobranças, cadastros, lançamentos financeiros e acompanhamento de clientes |
| Objetivo | Executar rotinas com segurança e priorização |
| Dor | Falta de histórico e orientação clara |
| Necessidade | Lista de tarefas, permissões adequadas e rastreabilidade |

### 6.4 Persona secundária — Sócio ou gestor

| Campo | Descrição |
|---|---|
| Perfil | Acompanha indicadores e decisões financeiras |
| Objetivo | Visualizar saúde financeira e comercial |
| Dor | Falta de previsibilidade e relatórios confiáveis |
| Necessidade | Dashboard e relatórios sintéticos |

---

## 7. Stakeholders

| Stakeholder | Interesse | Impacto |
|---|---|---|
| Dono-operador | Controle e ações diárias | Alto |
| Assistente administrativo | Operação financeira e comercial | Alto |
| Sócio/gestor | Visibilidade gerencial | Médio |
| Cliente final do pequeno negócio | Receber proposta, cobrança e comunicação clara | Médio |
| Time de Produto | Validar proposta e evoluir roadmap | Alto |
| Time de Design | Criar experiência simples e assistiva | Alto |
| Time de Desenvolvimento | Implementar escopo rastreável | Alto |
| QA | Validar regras, fluxos e critérios | Alto |
| Suporte/CS | Onboarding, dúvidas e retenção | Alto |
| Parceiro de pagamento | Processar cobranças | Alto |
| Parceiro fiscal futuro | Emissão fiscal em versão posterior | Médio |
| Jurídico/DPO | LGPD, termos e consentimento | Alto |

---

## 8. Escopo funcional

### 8.1 Escopo por módulo

| Módulo | Descrição | MVP | V1.1 | Futuro |
|---|---|---:|---:|---:|
| Dashboard operacional | Mostra ações prioritárias do dia | Sim | Evoluir | Evoluir |
| Clientes e contatos | Cadastro, histórico e dados mínimos | Sim | Evoluir | Evoluir |
| CRM simples | Pipeline e oportunidades | Sim | Evoluir | Evoluir |
| Propostas | Criar, enviar e acompanhar status | Sim | Evoluir | Evoluir |
| Financeiro | Contas a pagar, receber e caixa previsto | Sim | Evoluir | Evoluir |
| Cobrança | Geração e acompanhamento de cobranças | Sim | Evoluir | Evoluir |
| Alertas e tarefas | Ações recomendadas e vencimentos | Sim | Evoluir | Evoluir |
| Multiusuário básico | Perfis simples de acesso | Sim | Evoluir | Evoluir |
| Relatórios básicos | Indicadores essenciais | Sim | Evoluir | Evoluir |
| WhatsApp integrado | Envio assistido ou integração formal | Não | Sim | Evoluir |
| Emissão fiscal | Via integração especializada | Não | Sim | Evoluir |
| Conciliação bancária | Baixa automática e sugestões | Não | Sim | Evoluir |
| Automações avançadas | Réguas configuráveis | Não | Sim | Evoluir |
| App mobile nativo | Aplicativo próprio | Não | Não | Sim |
| Open Finance | Conexão bancária e iniciação | Não | Não | Sim |
| IA generativa avançada | Assistente conversacional amplo | Não | Não | Sim |
| Estoque simples | Controle básico de itens | Não | Não | Sim |
| Marketplace contábil | Conectar contadores | Não | Não | Sim |

---

## 9. Fora de escopo

| ID | Item fora de escopo | Justificativa |
|---|---|---|
| FE-001 | ERP completo | Evita complexidade e perda de foco |
| FE-002 | Estoque avançado | Não é dor principal do público inicial |
| FE-003 | Contabilidade própria | Alto risco regulatório e operacional |
| FE-004 | Emissão fiscal nativa própria | Deve ser feita via APIs especializadas em etapa posterior |
| FE-005 | Folha de pagamento | Escopo amplo e específico |
| FE-006 | Compras e fornecedores avançado | Não essencial ao MVP |
| FE-007 | Marketplace | Não necessário para validar valor |
| FE-008 | App mobile nativo | Web responsivo é suficiente para MVP |
| FE-009 | IA generativa complexa | Pode gerar custo, risco e expectativa excessiva |
| FE-010 | Open Finance obrigatório | Pode ser evolutivo, não bloqueador para MVP |

---

## 10. Jornadas principais

### 10.1 Jornada J-001 — Primeiro uso e ativação

1. Usuário cria conta.
2. Informa dados básicos do negócio.
3. Cadastra ou importa primeiros clientes.
4. Cria primeira proposta ou cobrança.
5. Visualiza dashboard com ações iniciais.
6. Conclui ativação ao enviar primeira proposta ou primeira cobrança.

### 10.2 Jornada J-002 — Rotina diária do dono-operador

1. Usuário acessa o dashboard.
2. Sistema exibe “atenção hoje”.
3. Usuário vê cobranças vencidas, contas a vencer, propostas paradas e tarefas.
4. Usuário executa ações rápidas: cobrar, atualizar proposta, registrar pagamento, criar tarefa.
5. Sistema atualiza indicadores e próximos passos.

### 10.3 Jornada J-003 — Cobrança de cliente inadimplente

1. Sistema identifica cobrança vencida.
2. Dashboard exibe alerta.
3. Usuário seleciona “cobrar agora”.
4. Sistema gera mensagem ou link de cobrança.
5. Usuário envia cobrança pelo canal disponível.
6. Sistema registra ação no histórico.
7. Quando pagamento for confirmado, sistema atualiza status e caixa.

### 10.4 Jornada J-004 — Criação e acompanhamento de proposta

1. Usuário cria cliente ou seleciona cliente existente.
2. Cria proposta com itens, valores e validade.
3. Sistema gera link ou PDF.
4. Cliente recebe proposta.
5. Usuário acompanha status.
6. Sistema alerta proposta parada ou próxima do vencimento.
7. Usuário registra aceite, recusa ou revisão.
8. Se aceita, proposta pode gerar cobrança ou conta a receber.

### 10.5 Jornada J-005 — Previsão simples de caixa

1. Usuário lança contas a pagar e a receber.
2. Sistema considera vencimentos, atrasos e recebimentos confirmados.
3. Dashboard exibe saldo previsto.
4. Sistema alerta risco de caixa negativo.
5. Usuário prioriza cobranças ou renegocia pagamentos.

---

## 11. Fluxos principais

### 11.1 FP-001 — Cadastro de cliente

| Etapa | Ação do usuário | Resposta do sistema |
|---|---|---|
| 1 | Acessa Clientes | Exibe lista e busca |
| 2 | Clica em Novo Cliente | Exibe formulário |
| 3 | Informa dados mínimos | Valida campos obrigatórios |
| 4 | Salva | Cria cliente ativo |
| 5 | Consulta histórico | Exibe propostas, cobranças, tarefas e interações |

### 11.2 FP-002 — Criar cobrança

| Etapa | Ação do usuário | Resposta do sistema |
|---|---|---|
| 1 | Seleciona cliente | Carrega dados do cliente |
| 2 | Informa valor e vencimento | Calcula status inicial |
| 3 | Escolhe meio de pagamento disponível | Prepara cobrança |
| 4 | Confirma geração | Gera cobrança e link, quando aplicável |
| 5 | Envia ao cliente | Registra envio e atualiza histórico |

### 11.3 FP-003 — Registrar pagamento manual

| Etapa | Ação do usuário | Resposta do sistema |
|---|---|---|
| 1 | Abre conta a receber | Exibe detalhes |
| 2 | Clica em Registrar pagamento | Exibe campos de baixa |
| 3 | Informa data, valor e forma | Valida valor |
| 4 | Confirma | Atualiza status para pago ou parcialmente pago |
| 5 | Retorna ao dashboard | Atualiza saldo e indicadores |

### 11.4 FP-004 — Acompanhar pipeline

| Etapa | Ação do usuário | Resposta do sistema |
|---|---|---|
| 1 | Acessa Pipeline | Exibe oportunidades por estágio |
| 2 | Move oportunidade | Atualiza estágio |
| 3 | Define próximo passo | Cria tarefa |
| 4 | Oportunidade fica parada | Sistema gera alerta |
| 5 | Usuário conclui ação | Sistema remove ou reprograma alerta |

---

## 12. Fluxos alternativos e exceções

| ID | Situação | Tratamento esperado |
|---|---|---|
| FA-001 | Cliente já cadastrado | Sistema deve alertar possível duplicidade |
| FA-002 | Cobrança falha na integração | Sistema deve manter rascunho e informar erro acionável |
| FA-003 | Pagamento parcial | Sistema deve permitir saldo residual |
| FA-004 | Proposta vencida | Sistema deve bloquear aceite sem revisão ou exigir renovação |
| FA-005 | Usuário sem permissão | Sistema deve negar ação e explicar restrição |
| FA-006 | Dados obrigatórios ausentes | Sistema deve destacar campos pendentes |
| FA-007 | Cliente inadimplente recorrente | Sistema deve destacar risco no cadastro |
| FA-008 | Conta a receber sem cliente | Sistema deve permitir, mas sinalizar cadastro incompleto |
| FA-009 | Exclusão de registro com histórico | Sistema deve preferir inativação ou cancelamento |
| FA-010 | Integração indisponível | Sistema deve registrar tentativa e permitir nova tentativa |

---

## 13. Histórias de usuário

| ID | História | Prioridade | Persona |
|---|---|---|---|
| HU-001 | Como dono-operador, quero ver o que precisa da minha atenção hoje, para priorizar minhas ações administrativas. | Must | Dono-operador |
| HU-002 | Como dono-operador, quero cadastrar clientes e contatos, para centralizar informações comerciais e financeiras. | Must | Dono-operador |
| HU-003 | Como dono-operador, quero criar cobranças, para receber dos meus clientes com menos esforço manual. | Must | Dono-operador |
| HU-004 | Como dono-operador, quero acompanhar contas a receber, para saber quem pagou, quem está em atraso e quem devo cobrar. | Must | Dono-operador |
| HU-005 | Como dono-operador, quero lançar contas a pagar, para prever meu caixa. | Must | Dono-operador |
| HU-006 | Como dono-operador, quero visualizar caixa previsto, para tomar decisões antes de faltar dinheiro. | Must | Dono-operador |
| HU-007 | Como dono-operador, quero criar propostas, para formalizar vendas de forma profissional. | Must | Dono-operador |
| HU-008 | Como dono-operador, quero acompanhar propostas por status, para não perder oportunidades. | Must | Dono-operador |
| HU-009 | Como assistente administrativo, quero receber uma lista de tarefas e alertas, para executar a rotina com segurança. | Should | Assistente |
| HU-010 | Como gestor, quero ver indicadores financeiros e comerciais, para entender a saúde do negócio. | Should | Gestor |
| HU-011 | Como dono-operador, quero registrar interações com clientes, para manter histórico de relacionamento. | Should | Dono-operador |
| HU-012 | Como administrador, quero convidar usuários com permissões básicas, para delegar tarefas sem perder controle. | Must | Dono-operador |
| HU-013 | Como dono-operador, quero enviar mensagens de cobrança padronizadas, para reduzir esforço e manter comunicação profissional. | Should | Dono-operador |
| HU-014 | Como dono-operador, quero receber alertas de proposta parada, para retomar negociações. | Should | Dono-operador |
| HU-015 | Como gestor, quero exportar dados essenciais, para análises e conferências externas. | Could | Gestor |

---

## 14. Requisitos funcionais

| ID | Requisito funcional | Prioridade | Persona | Módulo |
|---|---|---|---|---|
| RF-001 | O sistema deve permitir cadastro de empresas usuárias do SaaS com dados básicos do negócio. | Must | Dono-operador | Conta |
| RF-002 | O sistema deve permitir cadastro, edição, inativação e consulta de clientes. | Must | Dono-operador | Clientes |
| RF-003 | O sistema deve permitir cadastro de contatos vinculados a clientes. | Must | Dono-operador | Clientes |
| RF-004 | O sistema deve exibir histórico consolidado do cliente com propostas, cobranças, contas, tarefas e interações. | Must | Dono-operador | Clientes |
| RF-005 | O sistema deve permitir criação de oportunidades comerciais em pipeline. | Must | Dono-operador | CRM |
| RF-006 | O sistema deve permitir configurar estágios básicos do pipeline no MVP ou usar estágios padrão. | Should | Dono-operador | CRM |
| RF-007 | O sistema deve permitir mover oportunidades entre estágios. | Must | Dono-operador | CRM |
| RF-008 | O sistema deve permitir registrar próximo passo de uma oportunidade. | Must | Dono-operador | CRM |
| RF-009 | O sistema deve alertar oportunidades sem movimentação por período definido. | Should | Dono-operador | CRM |
| RF-010 | O sistema deve permitir criar propostas com cliente, descrição, itens, valores, validade e observações. | Must | Dono-operador | Propostas |
| RF-011 | O sistema deve gerar proposta em PDF ou link compartilhável. | Must | Dono-operador | Propostas |
| RF-012 | O sistema deve controlar status da proposta: rascunho, enviada, visualizada, aceita, recusada, vencida e cancelada. | Must | Dono-operador | Propostas |
| RF-013 | O sistema deve permitir converter proposta aceita em conta a receber ou cobrança. | Must | Dono-operador | Propostas |
| RF-014 | O sistema deve permitir lançamento de contas a receber. | Must | Dono-operador | Financeiro |
| RF-015 | O sistema deve permitir lançamento de contas a pagar. | Must | Dono-operador | Financeiro |
| RF-016 | O sistema deve permitir registrar pagamento total ou parcial de contas a receber. | Must | Assistente | Financeiro |
| RF-017 | O sistema deve permitir registrar pagamento total ou parcial de contas a pagar. | Must | Assistente | Financeiro |
| RF-018 | O sistema deve calcular status financeiro: em aberto, pago, parcialmente pago, vencido, cancelado. | Must | Dono-operador | Financeiro |
| RF-019 | O sistema deve exibir fluxo de caixa previsto por período. | Must | Dono-operador | Financeiro |
| RF-020 | O sistema deve alertar risco de caixa negativo no período configurado. | Should | Dono-operador | Financeiro |
| RF-021 | O sistema deve permitir criação de cobranças vinculadas a cliente e conta a receber. | Must | Dono-operador | Cobrança |
| RF-022 | O sistema deve permitir cobrança por meios disponíveis via parceiro integrado, como Pix, boleto e cartão, conforme disponibilidade contratada. | Must | Dono-operador | Cobrança |
| RF-023 | O sistema deve registrar status da cobrança retornado pela integração. | Must | Dono-operador | Cobrança |
| RF-024 | O sistema deve permitir copiar link de cobrança. | Must | Dono-operador | Cobrança |
| RF-025 | O sistema deve registrar data e canal de envio da cobrança. | Should | Assistente | Cobrança |
| RF-026 | O sistema deve exibir dashboard com cobranças vencidas, contas a vencer, propostas paradas, caixa previsto e próximas tarefas. | Must | Dono-operador | Dashboard |
| RF-027 | O sistema deve ordenar alertas por criticidade e prazo. | Must | Dono-operador | Dashboard |
| RF-028 | O sistema deve permitir concluir, adiar ou dispensar uma ação recomendada. | Should | Dono-operador | Dashboard |
| RF-029 | O sistema deve permitir criação de tarefas vinculadas a cliente, oportunidade, proposta ou cobrança. | Should | Assistente | Tarefas |
| RF-030 | O sistema deve permitir convidar usuários para a empresa. | Must | Administrador | Usuários |
| RF-031 | O sistema deve permitir atribuir perfil básico de acesso a usuários. | Must | Administrador | Permissões |
| RF-032 | O sistema deve impedir ações não autorizadas conforme perfil. | Must | Todos | Permissões |
| RF-033 | O sistema deve disponibilizar relatórios básicos de contas a receber, contas a pagar, inadimplência, propostas e pipeline. | Should | Gestor | Relatórios |
| RF-034 | O sistema deve permitir exportação de relatórios essenciais em formato estruturado. | Could | Gestor | Relatórios |
| RF-035 | O sistema deve permitir configuração básica de dados da empresa, logotipo e preferências de cobrança. | Should | Administrador | Configurações |
| RF-036 | O sistema deve registrar logs de ações relevantes de usuários. | Must | Administrador | Auditoria |
| RF-037 | O sistema deve apresentar mensagens de erro claras e acionáveis em falhas de integração. | Must | Todos | Experiência |
| RF-038 | O sistema deve permitir busca global ou busca por clientes, propostas e cobranças. | Should | Todos | Navegação |
| RF-039 | O sistema deve permitir comunicação padronizada de cobrança por mensagem copiável no MVP. | Should | Dono-operador | Comunicação |
| RF-040 | O sistema deve permitir parametrizar prazos de alerta para vencimentos e propostas paradas. | Could | Administrador | Configurações |

---

## 15. Requisitos não funcionais

| ID | Requisito não funcional | Métrica/Critério | Prioridade |
|---|---|---|---|
| RNF-001 | O sistema deve ser responsivo para uso em desktop e dispositivos móveis. | Telas principais utilizáveis a partir de 360px de largura | Must |
| RNF-002 | O tempo de carregamento do dashboard deve ser aceitável. | Até 3 segundos para contas com volume inicial de dados | Must |
| RNF-003 | O sistema deve proteger dados pessoais e financeiros. | Controles de acesso, criptografia em trânsito e boas práticas de segurança | Must |
| RNF-004 | O sistema deve atender princípios da LGPD. | Consentimento, finalidade, minimização, acesso e exclusão conforme política | Must |
| RNF-005 | O sistema deve manter logs de auditoria para ações críticas. | Logs de criação, edição, exclusão/cancelamento, baixa e envio | Must |
| RNF-006 | O sistema deve ter política de backup. | Backup periódico e restauração testável | Must |
| RNF-007 | O sistema deve manter segregação de dados por empresa. | Usuário de uma empresa não acessa dados de outra | Must |
| RNF-008 | O sistema deve apresentar disponibilidade adequada ao MVP. | Meta inicial mínima de 99,5% mensal, exceto janelas comunicadas | Should |
| RNF-009 | O sistema deve registrar falhas de integração para diagnóstico. | Erros com data, origem, payload seguro e status | Must |
| RNF-010 | O sistema deve evitar exposição indevida de dados sensíveis em logs. | Dados sensíveis mascarados quando aplicável | Must |
| RNF-011 | O sistema deve ser acessível em nível básico. | Contraste, navegação por teclado nos fluxos principais e rótulos claros | Should |
| RNF-012 | O sistema deve permitir evolução modular. | Módulos desacoplados funcionalmente na experiência | Should |
| RNF-013 | O sistema deve suportar operação multiusuário básica. | Ao menos 3 perfis no MVP | Must |
| RNF-014 | O sistema deve manter consistência de status financeiro. | Baixas e cobranças não podem gerar estados contraditórios | Must |
| RNF-015 | O sistema deve exibir feedback claro após ações. | Confirmação visual para criar, editar, enviar, baixar e cancelar | Must |

---

## 16. Regras de negócio

| ID | Regra de negócio | Prioridade |
|---|---|---|
| RN-001 | Todo cliente deve pertencer a uma empresa usuária do SaaS. | Must |
| RN-002 | Um cliente pode ter múltiplos contatos. | Must |
| RN-003 | Um cliente inativo não deve ser sugerido prioritariamente para novas propostas ou cobranças. | Should |
| RN-004 | Uma proposta deve ter validade definida. | Must |
| RN-005 | Uma proposta vencida não pode ser aceita sem reativação, revisão ou nova versão. | Must |
| RN-006 | Uma proposta aceita pode gerar cobrança ou conta a receber. | Must |
| RN-007 | Uma conta a receber vencida deve ser considerada inadimplente até baixa, cancelamento ou renegociação. | Must |
| RN-008 | Uma conta parcialmente paga deve manter saldo em aberto. | Must |
| RN-009 | O status de cobrança integrada deve prevalecer sobre atualização manual quando houver confirmação do parceiro. | Should |
| RN-010 | O usuário deve poder registrar baixa manual quando a cobrança não for integrada. | Must |
| RN-011 | A exclusão física de registros financeiros deve ser evitada; cancelamento ou inativação deve ser preferido. | Must |
| RN-012 | Alertas do dashboard devem priorizar itens vencidos antes de itens futuros. | Must |
| RN-013 | O caixa previsto deve considerar contas a receber e pagar em aberto, parcialmente pagas e vencidas. | Must |
| RN-014 | Valores cancelados não devem compor caixa previsto. | Must |
| RN-015 | Usuários sem permissão financeira não podem visualizar detalhes sensíveis de valores, salvo configuração específica futura. | Should |
| RN-016 | O administrador da empresa pode convidar e remover usuários. | Must |
| RN-017 | A empresa deve possuir ao menos um usuário administrador ativo. | Must |
| RN-018 | Toda ação crítica deve registrar usuário, data, hora e tipo de operação. | Must |
| RN-019 | Mensagens automáticas ou padronizadas de cobrança devem respeitar consentimento, canal e regras aplicáveis do provedor. | Must |
| RN-020 | Cobranças recorrentes devem ser tratadas como evolução, salvo necessidade validada no piloto. | Should |
| RN-021 | Emissão fiscal não deve ser pré-condição para cobrança no MVP. | Must |
| RN-022 | Integrações de pagamento devem informar status mínimo: criada, enviada, aguardando pagamento, paga, vencida, cancelada ou falha. | Must |
| RN-023 | Dados pessoais devem ser coletados apenas quando houver finalidade clara para operação do produto. | Must |
| RN-024 | Propostas canceladas não devem gerar cobranças automaticamente. | Must |
| RN-025 | O dashboard não deve apenas mostrar dados; deve sempre sugerir ou destacar uma ação operacional. | Must |

---

## 17. Modelo conceitual de entidades

| Entidade | Descrição | Relacionamentos principais |
|---|---|---|
| Empresa | Negócio contratante do SaaS | Possui usuários, clientes, configurações, propostas, contas e cobranças |
| Usuário | Pessoa que acessa o sistema | Pertence a uma ou mais empresas, possui perfil |
| Perfil/Permissão | Define capacidades do usuário | Vinculado a usuários |
| Cliente | Pessoa ou empresa atendida pelo negócio | Possui contatos, propostas, cobranças, contas e interações |
| Contato | Pessoa de contato do cliente | Pertence a cliente |
| Oportunidade | Negociação comercial | Vinculada a cliente, pipeline, tarefas e proposta |
| Pipeline | Estrutura de etapas comerciais | Possui estágios e oportunidades |
| Proposta | Documento comercial enviado ao cliente | Vinculada a cliente, oportunidade e possível cobrança |
| Item de proposta | Linha de produto/serviço | Pertence à proposta |
| Conta a receber | Valor esperado de entrada | Vinculada a cliente, proposta e cobrança |
| Conta a pagar | Valor esperado de saída | Vinculada à empresa e, opcionalmente, fornecedor |
| Cobrança | Instrumento de pagamento | Vinculada a conta a receber e parceiro de pagamento |
| Pagamento/Baixa | Registro de liquidação total ou parcial | Vinculado a conta a receber ou pagar |
| Tarefa | Ação a ser executada | Vinculada a cliente, oportunidade, proposta ou cobrança |
| Alerta | Sinalização gerada pelo sistema | Vinculado a eventos financeiros/comerciais |
| Interação | Registro de contato com cliente | Vinculada a cliente e usuário |
| Configuração da empresa | Preferências operacionais | Pertence à empresa |
| Log de auditoria | Registro de ação crítica | Vinculado a usuário, empresa e entidade afetada |
| Integração externa | Configuração e status de parceiro | Vinculada à empresa |

---

## 18. Dados e campos por entidade

### 18.1 Empresa

| Campo | Obrigatório | Observação |
|---|---:|---|
| ID | Sim | Identificador único |
| Nome fantasia | Sim | Exibição no sistema |
| Razão social | Não | Pode ser exigida por integração |
| CNPJ/CPF | Não no MVP | Pode ser exigido para cobrança |
| E-mail principal | Sim | Comunicação |
| Telefone | Não | Contato |
| Segmento | Sim | Ajuda em validação e onboarding |
| Logotipo | Não | Propostas |
| Status | Sim | Ativa, suspensa, cancelada |
| Data de criação | Sim | Auditoria |

### 18.2 Usuário

| Campo | Obrigatório | Observação |
|---|---:|---|
| ID | Sim | Identificador único |
| Nome | Sim | Exibição |
| E-mail | Sim | Login e convite |
| Telefone | Não | Contato |
| Perfil | Sim | Permissões |
| Status | Sim | Convidado, ativo, inativo |
| Último acesso | Não | Métricas |
| Data de criação | Sim | Auditoria |

### 18.3 Cliente

| Campo | Obrigatório | Observação |
|---|---:|---|
| ID | Sim | Identificador único |
| Nome/Razão social | Sim | Principal |
| Tipo | Sim | Pessoa física ou jurídica |
| CPF/CNPJ | Não no MVP | Recomendado quando cobrança exigir |
| E-mail | Não | Pode estar no contato |
| Telefone | Não | Pode estar no contato |
| Endereço | Não | Futuro fiscal |
| Status | Sim | Ativo, inativo |
| Observações | Não | Livre |
| Risco/Inadimplência | Calculado | Futuro ou alerta básico |
| Data de criação | Sim | Auditoria |

### 18.4 Contato

| Campo | Obrigatório | Observação |
|---|---:|---|
| ID | Sim | Identificador único |
| Cliente | Sim | Relacionamento |
| Nome | Sim | Pessoa de contato |
| E-mail | Não | Comunicação |
| Telefone/WhatsApp | Não | Comunicação |
| Cargo/função | Não | Contexto |
| Principal | Não | Indica contato preferencial |

### 18.5 Oportunidade

| Campo | Obrigatório | Observação |
|---|---:|---|
| ID | Sim | Identificador único |
| Cliente | Sim | Relacionamento |
| Título | Sim | Nome da negociação |
| Valor estimado | Não | Pipeline |
| Estágio | Sim | Pipeline |
| Probabilidade | Não | Futuro |
| Responsável | Sim | Usuário |
| Próximo passo | Não | Tarefa |
| Data prevista de fechamento | Não | Gestão |
| Status | Sim | Aberta, ganha, perdida, cancelada |

### 18.6 Proposta

| Campo | Obrigatório | Observação |
|---|---:|---|
| ID | Sim | Identificador único |
| Número | Sim | Sequencial por empresa |
| Cliente | Sim | Relacionamento |
| Oportunidade | Não | Relacionamento comercial |
| Validade | Sim | Regra de negócio |
| Valor total | Sim | Calculado |
| Status | Sim | Ciclo de vida |
| Link/PDF | Sim após envio | Compartilhamento |
| Observações | Não | Condições |
| Data de envio | Não | Histórico |
| Data de aceite | Não | Quando aplicável |
| Responsável | Sim | Usuário |

### 18.7 Item de proposta

| Campo | Obrigatório | Observação |
|---|---:|---|
| ID | Sim | Identificador |
| Proposta | Sim | Relacionamento |
| Descrição | Sim | Serviço/produto |
| Quantidade | Sim | Padrão 1 |
| Valor unitário | Sim | Financeiro |
| Desconto | Não | Futuro ou MVP simples |
| Valor total | Sim | Calculado |

### 18.8 Conta a receber

| Campo | Obrigatório | Observação |
|---|---:|---|
| ID | Sim | Identificador |
| Cliente | Sim | Relacionamento |
| Descrição | Sim | Contexto |
| Valor original | Sim | Financeiro |
| Valor pago | Sim | Pode ser zero |
| Saldo em aberto | Sim | Calculado |
| Vencimento | Sim | Alertas |
| Status | Sim | Ciclo financeiro |
| Proposta | Não | Origem |
| Cobrança | Não | Relacionamento |
| Categoria | Não | Relatórios |
| Data de competência | Não | Futuro |

### 18.9 Conta a pagar

| Campo | Obrigatório | Observação |
|---|---:|---|
| ID | Sim | Identificador |
| Descrição | Sim | Contexto |
| Fornecedor | Não | MVP pode ser texto |
| Valor original | Sim | Financeiro |
| Valor pago | Sim | Pode ser zero |
| Saldo em aberto | Sim | Calculado |
| Vencimento | Sim | Caixa |
| Status | Sim | Ciclo financeiro |
| Categoria | Não | Relatórios |
| Recorrente | Não | Evolução |

### 18.10 Cobrança

| Campo | Obrigatório | Observação |
|---|---:|---|
| ID | Sim | Identificador |
| Conta a receber | Sim | Relacionamento |
| Cliente | Sim | Relacionamento |
| Meio de pagamento | Sim | Pix, boleto, cartão ou link |
| Valor | Sim | Financeiro |
| Vencimento | Sim | Financeiro |
| Status | Sim | Ciclo da cobrança |
| Link de pagamento | Sim quando disponível | Integração |
| ID externo | Sim quando integrada | Parceiro |
| Última sincronização | Não | Integração |
| Erro de integração | Não | Diagnóstico |

### 18.11 Tarefa

| Campo | Obrigatório | Observação |
|---|---:|---|
| ID | Sim | Identificador |
| Título | Sim | Ação |
| Descrição | Não | Detalhe |
| Responsável | Sim | Usuário |
| Prazo | Sim | Priorização |
| Status | Sim | Aberta, concluída, adiada, cancelada |
| Entidade vinculada | Não | Cliente, proposta, cobrança etc. |
| Prioridade | Não | Baixa, média, alta |

### 18.12 Alerta

| Campo | Obrigatório | Observação |
|---|---:|---|
| ID | Sim | Identificador |
| Tipo | Sim | Cobrança vencida, proposta parada etc. |
| Severidade | Sim | Baixa, média, alta, crítica |
| Mensagem | Sim | Texto claro |
| Ação sugerida | Sim | Ex.: cobrar agora |
| Entidade vinculada | Sim | Origem |
| Status | Sim | Ativo, resolvido, dispensado |
| Data de geração | Sim | Auditoria |

---

## 19. Estados e ciclos de vida

### 19.1 Cliente

```mermaid
stateDiagram-v2
    [*] --> Ativo
    Ativo --> Inativo
    Inativo --> Ativo
```

### 19.2 Proposta

| Estado | Descrição | Próximos estados |
|---|---|---|
| Rascunho | Criada, ainda não enviada | Enviada, Cancelada |
| Enviada | Compartilhada com cliente | Visualizada, Aceita, Recusada, Vencida, Cancelada |
| Visualizada | Cliente acessou ou usuário marcou como visualizada | Aceita, Recusada, Vencida, Cancelada |
| Aceita | Cliente aprovou | Cobrança gerada, Encerrada |
| Recusada | Cliente rejeitou | Encerrada, Nova versão |
| Vencida | Validade expirada | Nova versão, Cancelada |
| Cancelada | Encerrada manualmente | Encerrada |

### 19.3 Conta a receber / pagar

| Estado | Descrição |
|---|---|
| Em aberto | Ainda não liquidada |
| Parcialmente paga | Parte do valor foi liquidado |
| Paga | Valor integral liquidado |
| Vencida | Data de vencimento passou sem liquidação integral |
| Cancelada | Não deve compor caixa previsto |

### 19.4 Cobrança

| Estado | Descrição |
|---|---|
| Rascunho | Preparada, ainda não gerada no parceiro |
| Criada | Gerada internamente |
| Enviada | Disponibilizada ao cliente |
| Aguardando pagamento | Em aberto no parceiro |
| Paga | Confirmada |
| Vencida | Passou do vencimento |
| Cancelada | Cancelada |
| Falha | Erro na geração ou sincronização |

### 19.5 Oportunidade

| Estado | Descrição |
|---|---|
| Aberta | Em negociação |
| Ganha | Venda concluída |
| Perdida | Venda perdida |
| Cancelada | Encerrada sem desfecho comercial |

---

## 20. Matriz de permissões

| Ação / Perfil | Administrador | Operador financeiro | Operador comercial | Leitura/Gestor |
|---|---:|---:|---:|---:|
| Gerenciar usuários | Sim | Não | Não | Não |
| Configurar empresa | Sim | Não | Não | Não |
| Ver dashboard | Sim | Sim | Sim | Sim |
| Cadastrar clientes | Sim | Sim | Sim | Não |
| Editar clientes | Sim | Sim | Sim | Não |
| Inativar clientes | Sim | Não | Não | Não |
| Criar propostas | Sim | Não | Sim | Não |
| Aprovar/cancelar propostas | Sim | Não | Sim | Não |
| Ver valores financeiros | Sim | Sim | Opcional | Sim |
| Criar contas a receber | Sim | Sim | Não | Não |
| Criar contas a pagar | Sim | Sim | Não | Não |
| Registrar pagamento | Sim | Sim | Não | Não |
| Criar cobrança | Sim | Sim | Não | Não |
| Cancelar cobrança | Sim | Sim | Não | Não |
| Ver relatórios | Sim | Sim | Sim parcial | Sim |
| Exportar relatórios | Sim | Sim | Não | Sim |
| Configurar integrações | Sim | Não | Não | Não |
| Ver logs | Sim | Não | Não | Não |

---

## 21. Notificações e comunicações

### 21.1 Notificações internas no MVP

| ID | Evento | Canal | Destinatário | Prioridade |
|---|---|---|---|---|
| N-001 | Cobrança vencida | Dashboard | Responsável financeiro/admin | Must |
| N-002 | Conta a pagar vence hoje | Dashboard | Responsável financeiro/admin | Must |
| N-003 | Conta a receber vence hoje | Dashboard | Responsável financeiro/admin | Must |
| N-004 | Proposta próxima do vencimento | Dashboard | Responsável comercial/admin | Should |
| N-005 | Proposta parada sem próximo passo | Dashboard | Responsável comercial/admin | Should |
| N-006 | Risco de caixa negativo | Dashboard | Admin/gestor | Should |
| N-007 | Falha na integração de cobrança | Dashboard/e-mail interno futuro | Admin/financeiro | Must |

### 21.2 Comunicações externas no MVP

| Comunicação | MVP | Observação |
|---|---:|---|
| Link de cobrança copiável | Sim | Usuário envia pelo canal que preferir |
| Mensagem de cobrança padronizada | Sim | Texto copiável |
| Envio automático por WhatsApp | Não | V1.1, depende de regras da plataforma |
| E-mail transacional de cobrança | Could | Depende de decisão de escopo |
| Confirmação automática de pagamento | Should | Quando integração disponibilizar status |

### 21.3 Templates iniciais de mensagem

| ID | Uso | Template base |
|---|---|---|
| TPL-001 | Cobrança antes do vencimento | Olá, [Nome]. Passando para lembrar que sua cobrança de [Valor] vence em [Data]. Você pode pagar pelo link: [Link]. |
| TPL-002 | Cobrança vencida | Olá, [Nome]. Identificamos que a cobrança de [Valor], vencida em [Data], ainda está em aberto. Segue o link para regularização: [Link]. |
| TPL-003 | Envio de proposta | Olá, [Nome]. Segue a proposta [Número] para avaliação: [Link]. A validade é até [Data]. |
| TPL-004 | Follow-up de proposta | Olá, [Nome]. Tudo bem? Passando para saber se conseguiu avaliar a proposta [Número]. |

---

## 22. Relatórios, dashboards e indicadores

### 22.1 Dashboard operacional

| Card | Conteúdo | Ação sugerida |
|---|---|---|
| Atenção hoje | Lista priorizada de alertas | Executar ação |
| Cobranças vencidas | Quantidade e valor vencido | Cobrar agora |
| Contas a receber hoje | Valor a receber no dia | Conferir |
| Contas a pagar hoje | Valor a pagar no dia | Marcar como pago |
| Caixa previsto | Saldo futuro por período | Revisar recebimentos |
| Propostas paradas | Propostas sem movimentação | Fazer follow-up |
| Oportunidades abertas | Valor em negociação | Atualizar pipeline |

### 22.2 Relatórios MVP

| Relatório | Campos mínimos |
|---|---|
| Contas a receber | Cliente, descrição, valor, vencimento, status |
| Contas a pagar | Descrição, fornecedor, valor, vencimento, status |
| Inadimplência | Cliente, valor vencido, dias em atraso, última ação |
| Propostas | Número, cliente, valor, status, validade |
| Pipeline | Estágio, oportunidade, cliente, valor, responsável |
| Caixa previsto | Período, entradas, saídas, saldo previsto |

### 22.3 Indicadores de sucesso do usuário

| Indicador | Definição |
|---|---|
| Valor em atraso | Soma de contas a receber vencidas |
| Taxa de inadimplência | Valor vencido / valor total a receber no período |
| Prazo médio de recebimento | Média de dias entre vencimento e pagamento |
| Propostas sem próximo passo | Propostas abertas sem tarefa futura |
| Acurácia do caixa previsto | Diferença entre saldo previsto e realizado |
| Ações concluídas no dashboard | % de alertas tratados |

---

## 23. Integrações externas

| Integração | MVP | Objetivo | Observação |
|---|---:|---|---|
| Parceiro de pagamento | Sim | Pix, boleto, cartão, link de pagamento e status | Exemplo de referência: Asaas |
| E-mail transacional | Could | Enviar convites, notificações e documentos | Decisão pendente |
| WhatsApp Business Platform | Não | Comunicação automatizada futura | Exige cuidado com regras e custos por categoria |
| API fiscal | Não | Emissão de notas em V1.1 | Exemplo: NFE.io ou PlugNotas |
| Open Finance | Não | Conciliação e dados bancários futuros | Não obrigatório no MVP |
| Contabilidade | Não | Futuro marketplace ou exportação | Não identificado nesta fase |
| CRM externo | Não | Sincronizações futuras | Não identificado nesta fase |

---

## 24. Critérios de sucesso mensuráveis

| ID | Critério | Meta inicial sugerida |
|---|---|---|
| CS-001 | Ativação por primeira cobrança criada | 60% dos novos usuários em até 7 dias |
| CS-002 | Ativação por primeira proposta enviada | 40% dos novos usuários em até 7 dias |
| CS-003 | Uso semanal do dashboard | 50% das contas ativas semanalmente |
| CS-004 | Redução de cobranças sem ação | Redução de 30% em contas piloto |
| CS-005 | Ações concluídas a partir do dashboard | 40% dos alertas tratados |
| CS-006 | Propostas com próximo passo definido | 70% das propostas abertas |
| CS-007 | Retenção no piloto | 50% dos pilotos ativos após 8 semanas |
| CS-008 | Conversão para plano pago | 20% dos pilotos qualificados |
| CS-009 | Tempo para criar primeira cobrança | Até 5 minutos após cliente cadastrado |
| CS-010 | Tempo para entender prioridades do dia | Até 30 segundos no dashboard |

---

## 25. Critérios de aceite gerais

| ID | Critério |
|---|---|
| CAG-001 | Toda funcionalidade Must deve possuir fluxo testável, status esperado e mensagem de erro quando aplicável. |
| CAG-002 | O usuário deve conseguir completar a jornada de cadastro de cliente, criação de cobrança e visualização no dashboard sem suporte humano. |
| CAG-003 | O dashboard deve apresentar ações, não apenas indicadores passivos. |
| CAG-004 | Os status financeiros devem permanecer consistentes após criação, baixa parcial, baixa total, vencimento e cancelamento. |
| CAG-005 | Usuários sem permissão não devem conseguir executar ações restritas nem acessar dados indevidos. |
| CAG-006 | Falhas de integração devem ser comunicadas de forma clara e registradas para diagnóstico. |
| CAG-007 | O produto não deve exigir configuração fiscal ou contábil para entregar valor no MVP. |
| CAG-008 | Todas as entidades críticas devem registrar data de criação e última atualização. |
| CAG-009 | Toda cobrança deve estar relacionada a uma empresa e, preferencialmente, a um cliente. |
| CAG-010 | Todas as decisões automáticas de alerta devem ser explicáveis ao usuário. |

---

## 26. Critérios de aceite por requisito

| RF | Critério de aceite em Dado/Quando/Então |
|---|---|
| RF-001 | Dado um novo usuário, quando concluir o cadastro da empresa com dados obrigatórios, então a empresa deve ser criada ativa e associada ao usuário administrador. |
| RF-002 | Dado um usuário com permissão, quando salvar um cliente com nome obrigatório, então o cliente deve aparecer na lista de clientes ativo. |
| RF-003 | Dado um cliente existente, quando adicionar um contato válido, então o contato deve ficar vinculado ao cliente. |
| RF-004 | Dado um cliente com histórico, quando abrir sua página, então o sistema deve exibir propostas, cobranças, contas, tarefas e interações vinculadas. |
| RF-005 | Dado um cliente ativo, quando criar uma oportunidade, então ela deve aparecer no pipeline no estágio inicial. |
| RF-006 | Dado um administrador, quando configurar estágios do pipeline, então novas oportunidades devem usar a estrutura definida. |
| RF-007 | Dado uma oportunidade aberta, quando movê-la para outro estágio, então o sistema deve atualizar estágio e data da movimentação. |
| RF-008 | Dado uma oportunidade aberta, quando registrar próximo passo, então uma tarefa deve ser criada ou atualizada. |
| RF-009 | Dado uma oportunidade sem movimentação além do prazo configurado, quando o dashboard for carregado, então um alerta deve ser exibido. |
| RF-010 | Dado um cliente ativo, quando criar proposta com dados obrigatórios, então a proposta deve ser salva como rascunho. |
| RF-011 | Dado uma proposta válida, quando o usuário gerar link ou PDF, então o documento deve conter dados essenciais e valor total. |
| RF-012 | Dado uma proposta existente, quando ocorrer envio, aceite, recusa, vencimento ou cancelamento, então o status deve ser atualizado conforme ciclo de vida. |
| RF-013 | Dado uma proposta aceita, quando o usuário escolher gerar cobrança, então o sistema deve criar conta a receber vinculada. |
| RF-014 | Dado um usuário financeiro, quando lançar conta a receber válida, então ela deve aparecer no financeiro e no caixa previsto. |
| RF-015 | Dado um usuário financeiro, quando lançar conta a pagar válida, então ela deve aparecer no financeiro e no caixa previsto. |
| RF-016 | Dado uma conta a receber em aberto, quando registrar pagamento parcial, então o status deve ficar parcialmente pago e saldo residual deve ser calculado. |
| RF-017 | Dado uma conta a pagar em aberto, quando registrar pagamento total, então o status deve ficar pago. |
| RF-018 | Dado uma conta com vencimento passado e saldo em aberto, quando o sistema atualizar status, então ela deve ser marcada como vencida. |
| RF-019 | Dado contas a pagar e receber abertas, quando visualizar caixa previsto, então o sistema deve calcular entradas, saídas e saldo por período. |
| RF-020 | Dado previsão de saldo negativo, quando abrir dashboard, então alerta de risco de caixa deve ser exibido. |
| RF-021 | Dado uma conta a receber, quando criar cobrança, então ela deve ficar vinculada à conta e ao cliente. |
| RF-022 | Dado integração de pagamento ativa, quando selecionar meio disponível, então o sistema deve gerar cobrança conforme retorno do parceiro. |
| RF-023 | Dado uma cobrança integrada, quando o parceiro atualizar status, então o sistema deve refletir o status correspondente. |
| RF-024 | Dado uma cobrança com link disponível, quando clicar em copiar link, então o link deve ser copiado e a ação registrada. |
| RF-025 | Dado uma cobrança enviada, quando usuário registrar canal de envio, então o histórico deve armazenar canal e data. |
| RF-026 | Dado dados financeiros e comerciais existentes, quando acessar dashboard, então cartões críticos devem ser exibidos com ações sugeridas. |
| RF-027 | Dado múltiplos alertas, quando abrir dashboard, então itens vencidos e críticos devem aparecer antes dos demais. |
| RF-028 | Dado um alerta ativo, quando o usuário concluir, adiar ou dispensar, então o status do alerta deve ser atualizado. |
| RF-029 | Dado uma entidade vinculável, quando criar tarefa, então ela deve aparecer na lista do responsável. |
| RF-030 | Dado um administrador, quando convidar usuário por e-mail, então convite deve ser gerado com perfil definido. |
| RF-031 | Dado usuário convidado, quando perfil for atribuído, então permissões correspondentes devem ser aplicadas. |
| RF-032 | Dado usuário sem permissão, quando tentar ação restrita, então o sistema deve bloquear e exibir mensagem clara. |
| RF-033 | Dado dados existentes, quando acessar relatórios básicos, então o sistema deve exibir informações filtráveis por período e status. |
| RF-034 | Dado um relatório gerado, quando exportar, então arquivo estruturado deve ser disponibilizado. |
| RF-035 | Dado administrador, quando atualizar configurações da empresa, então preferências devem ser salvas e aplicadas. |
| RF-036 | Dado uma ação crítica, quando ela for executada, então log deve registrar usuário, data, entidade e operação. |
| RF-037 | Dado uma falha de integração, quando ela ocorrer, então o usuário deve ver mensagem acionável e o erro deve ser registrado. |
| RF-038 | Dado dados cadastrados, quando buscar termo existente, então resultados relevantes devem ser exibidos por tipo. |
| RF-039 | Dado uma cobrança existente, quando gerar mensagem padronizada, então o texto deve conter nome, valor, vencimento e link quando disponível. |
| RF-040 | Dado administrador, quando parametrizar prazos de alerta, então o dashboard deve considerar os novos prazos. |

---

## 27. Premissas

| ID | Premissa |
|---|---|
| PR-001 | O foco inicial será o mercado brasileiro. |
| PR-002 | O público inicial será formado por MEIs, microempresas e prestadores de serviço. |
| PR-003 | O MVP não será um ERP completo. |
| PR-004 | Cobranças serão viabilizadas por parceiro externo. |
| PR-005 | Emissão fiscal será tratada em versão posterior via integração especializada. |
| PR-006 | O usuário principal tem baixa tolerância a complexidade operacional. |
| PR-007 | Web responsivo será suficiente para validação inicial. |
| PR-008 | O dashboard será a principal superfície de valor do produto. |
| PR-009 | Dados financeiros podem ser inseridos manualmente no MVP. |
| PR-010 | Integrações devem acelerar validação, não ampliar escopo indevidamente. |
| PR-011 | O produto deve priorizar “ação recomendada” em vez de relatórios complexos. |
| PR-012 | O piloto será realizado com empresas reais de serviços recorrentes ou pequenos B2B. |

---

## 28. Restrições

| ID | Restrição |
|---|---|
| RE-001 | Não escolher tecnologia como premissa funcional do produto. |
| RE-002 | Não construir módulo fiscal próprio no MVP. |
| RE-003 | Não depender de Open Finance para entregar valor inicial. |
| RE-004 | Não exigir parametrizações complexas para primeira cobrança. |
| RE-005 | Não misturar gestão clínica, estoque ou contabilidade no MVP. |
| RE-006 | Mensagens automáticas externas devem respeitar políticas dos provedores. |
| RE-007 | Dados pessoais e financeiros devem seguir princípios de privacidade e segurança. |
| RE-008 | A experiência deve ser compreensível por usuários não especialistas em administração. |

---

## 29. Riscos e mitigação

| ID | Risco | Impacto | Probabilidade | Mitigação |
|---|---|---:|---:|---|
| RI-001 | Produto virar ERP genérico | Alto | Alta | Manter foco em dashboard, cobrança, caixa e propostas |
| RI-002 | MVP amplo demais | Alto | Alta | Priorizar Must Have e cortar módulos futuros |
| RI-003 | Baixa adoção por complexidade | Alto | Média | UX simples, onboarding guiado e ações rápidas |
| RI-004 | Dependência de integração de pagamento | Alto | Média | Permitir registro manual e mensagens copiáveis |
| RI-005 | Falhas em status financeiro | Alto | Média | Regras claras de ciclo de vida e testes de consistência |
| RI-006 | Risco LGPD | Alto | Média | Minimização de dados, permissões e logs seguros |
| RI-007 | Concorrência com ERPs estabelecidos | Médio | Alta | Posicionamento assistivo e nicho específico |
| RI-008 | WhatsApp ter custo ou regra impeditiva | Médio | Média | MVP com texto copiável e integração posterior |
| RI-009 | Segmento inicial amplo | Médio | Alta | Escolher nicho-piloto: serviços recorrentes, consultorias, agências |
| RI-010 | Usuário não alimentar dados | Alto | Média | Reduzir campos obrigatórios e gerar valor rápido |
| RI-011 | Projeção de caixa pouco confiável | Médio | Média | Explicar origem dos dados e permitir ajustes |
| RI-012 | Suporte elevado no onboarding | Médio | Média | Checklist inicial e templates |

---

## 30. Decisões tomadas

| ID | Decisão | Justificativa |
|---|---|---|
| DEC-001 | Posicionar como copiloto financeiro-comercial, não ERP | Diferenciação e foco no problema real |
| DEC-002 | Priorizar dashboard operacional no MVP | Principal proposta de valor |
| DEC-003 | Incluir cobrança no MVP | Dor crítica e ativação clara |
| DEC-004 | Incluir propostas no MVP | Conecta vendas, clientes e financeiro |
| DEC-005 | Incluir CRM simples no MVP | Evita perda de oportunidades |
| DEC-006 | Incluir caixa previsto simples | Entrega previsibilidade sem Open Finance |
| DEC-007 | Deixar fiscal para V1.1 | Reduz complexidade e risco |
| DEC-008 | Deixar WhatsApp integrado para V1.1 | MVP pode validar valor com mensagem copiável |
| DEC-009 | Evitar IA generativa complexa no MVP | Reduz custo, risco e dependência |
| DEC-010 | Começar com nicho de serviços recorrentes e pequenos B2B | Maior aderência às dores de cobrança e caixa |

---

## 31. Lacunas e perguntas em aberto

### 31.1 Perguntas bloqueadoras

| ID | Pergunta | Por que bloqueia |
|---|---|---|
| PB-001 | Qual será o nicho-piloto inicial exato? | Define linguagem, onboarding, exemplos e priorização |
| PB-002 | Qual parceiro de pagamento será usado no MVP? | Define meios disponíveis, status e fluxo de integração |
| PB-003 | O MVP terá envio de e-mail transacional ou apenas link/mensagem copiável? | Afeta comunicação e ativação |
| PB-004 | Quais perfis de usuário serão realmente necessários no piloto? | Afeta permissões e segurança |
| PB-005 | O produto precisa operar com CPF, CNPJ ou ambos no MVP? | Afeta cadastro, cobrança e privacidade |

### 31.2 Perguntas não bloqueadoras

| ID | Pergunta | Premissa assumida |
|---|---|---|
| PNB-001 | Haverá importação de planilha no MVP? | Não obrigatório; cadastro manual suficiente para piloto |
| PNB-002 | Haverá cobrança recorrente no MVP? | Não obrigatório; pode ser evolução V1.1 |
| PNB-003 | O pipeline será customizável no MVP? | Pode iniciar com estágios padrão |
| PNB-004 | Haverá app mobile nativo? | Não; web responsivo |
| PNB-005 | Haverá conciliação bancária automática? | Não; baixa manual ou status do parceiro |
| PNB-006 | Haverá assinatura eletrônica da proposta? | Não; aceite simples ou status manual |
| PNB-007 | Haverá multiempresa? | Não no MVP, salvo validação específica |
| PNB-008 | Haverá cálculo de impostos? | Não no MVP |
| PNB-009 | Haverá chat interno? | Não no MVP |
| PNB-010 | Haverá score de inadimplência? | Apenas indicadores simples no MVP |

---

## 32. Priorização por MVP, versão 1.1 e versão futura

### 32.1 MVP

| Item | Prioridade |
|---|---|
| Dashboard “O que precisa da minha atenção hoje?” | Must |
| Clientes e contatos | Must |
| CRM simples | Must |
| Propostas com PDF/link | Must |
| Contas a pagar e receber | Must |
| Caixa previsto simples | Must |
| Cobranças com parceiro | Must |
| Mensagem de cobrança copiável | Should |
| Multiusuário básico | Must |
| Relatórios básicos | Should |
| Logs de auditoria | Must |
| Configurações básicas | Should |

### 32.2 Versão 1.1

| Item | Prioridade |
|---|---|
| WhatsApp integrado | Should |
| E-mail transacional completo | Should |
| Cobrança recorrente | Should |
| Conciliação bancária | Should |
| Emissão fiscal via API | Should |
| Templates avançados de proposta | Could |
| Permissões avançadas | Should |
| Automações configuráveis | Should |
| Importação de planilha | Should |
| Relatórios gerenciais avançados | Could |

### 32.3 Futuro

| Item | Prioridade |
|---|---|
| IA assistente financeira | Could |
| Previsão avançada de caixa | Could |
| Open Finance | Could |
| App mobile nativo | Could |
| Estoque simples | Could |
| Compras | Could |
| Multiempresa | Could |
| Marketplace contábil | Could |
| Analytics avançado | Could |

---

## 33. Matriz de rastreabilidade

| Objetivo | História | Requisito funcional | Regra de negócio | Critério de sucesso |
|---|---|---|---|---|
| OBJ-001 | HU-003, HU-004, HU-013 | RF-021 a RF-025, RF-039 | RN-007, RN-009, RN-019, RN-022 | CS-004, CS-009 |
| OBJ-002 | HU-005, HU-006 | RF-014 a RF-020 | RN-013, RN-014 | CS-005, CS-010 |
| OBJ-003 | HU-007, HU-008, HU-014 | RF-005 a RF-013 | RN-004, RN-005, RN-006, RN-024 | CS-006 |
| OBJ-004 | HU-002, HU-011 | RF-002 a RF-004 | RN-001, RN-002, RN-003 | CS-001 |
| OBJ-005 | HU-001, HU-009 | RF-026 a RF-029 | RN-012, RN-025 | CS-003, CS-005, CS-010 |
| OBJ-006 | HU-003, HU-004 | RF-021 a RF-025 | RN-007, RN-008, RN-010 | CS-004 |
| OBJ-007 | Todas Must | RF-001 a RF-037 | RN-001 a RN-025 | CS-007, CS-008 |

---

## 34. Checklist de qualidade

| Item verificado | Status | Observação |
|---|---|---|
| Objetivo do produto claro | OK | Copiloto financeiro-comercial |
| Problema definido | OK | Carga mental, cobrança, caixa e propostas |
| Público-alvo definido | Parcial | Nicho-piloto exato ainda pendente |
| Personas definidas | OK | Dono-operador como principal |
| Escopo MVP delimitado | OK | Evita ERP completo |
| Fora de escopo explícito | OK | Fiscal, estoque e IA complexa fora |
| Requisitos funcionais numerados | OK | RF-001 a RF-040 |
| Requisitos não funcionais mensuráveis | Parcial | Algumas métricas precisarão calibragem técnica posterior |
| Regras de negócio separadas | OK | RN-001 a RN-025 |
| Critérios de aceite testáveis | OK | Dado/Quando/Então por RF |
| Permissões coerentes | OK | Perfis básicos definidos |
| Estados e ciclos de vida definidos | OK | Proposta, cobrança e financeiro |
| Entidades suficientes para MVP | OK | Modelo conceitual cobre módulos Must |
| Integrações identificadas | OK | Pagamento no MVP; fiscal e WhatsApp posteriores |
| Premissas registradas | OK | PR-001 a PR-012 |
| Riscos registrados | OK | Com mitigação |
| Lacunas separadas por bloqueio | OK | Bloqueadoras e não bloqueadoras |
| Priorização MoSCoW aplicada | OK | Must/Should/Could |
| Tecnologia prematura evitada | OK | Sem stack definida como requisito |
| MVP alinhado ao valor | OK | Dashboard + cobrança + caixa + propostas |
| Rastreabilidade criada | OK | Objetivo → história → RF → RN → métrica |

---

## 35. Próximos passos recomendados

| Ordem | Próximo passo | Entregável |
|---:|---|---|
| 1 | Definir nicho-piloto inicial | Segmento prioritário e critérios de seleção |
| 2 | Selecionar parceiro de pagamento para MVP | Matriz funcional de integração |
| 3 | Validar proposta de valor com 10 a 15 empresários | Relatório de descoberta |
| 4 | Criar protótipo navegável do dashboard e fluxos críticos | Protótipo de alta fidelidade |
| 5 | Testar jornada: cliente → proposta → cobrança → dashboard | Relatório de usabilidade |
| 6 | Definir métricas de piloto | Plano de mensuração |
| 7 | Especificar detalhes finais da integração de pagamento | Contrato funcional de integração |
| 8 | Refinar permissões reais para o piloto | Matriz final de acesso |
| 9 | Planejar MVP concierge ou beta fechado | Plano de validação |
| 10 | Revisar requisitos após feedback de usuários reais | Versão 1.1 da especificação |

---

## 36. Anexo — Benchmark funcional utilizado como referência

| Referência | Tipo | Aprendizado funcional |
|---|---|---|
| Conta Azul | ERP financeiro para pequenas empresas | Mercado espera financeiro, cobranças e emissão fiscal integrados |
| Omie | ERP para PMEs | Há demanda por gestão integrada, mas complexidade deve ser evitada no MVP |
| Bling | ERP para comércio/e-commerce | Estoque e marketplaces são relevantes para comércio, mas não para foco inicial |
| Asaas | Plataforma de cobrança | Pix, boleto, cartão, links e recorrência são capacidades esperadas em cobrança |
| HubSpot | CRM | Pipeline e automação geram valor, mas podem ser simplificados |
| Pipedrive | CRM de vendas | Pipeline simples é aderente a pequenos times |
| NFE.io | API fiscal | Fiscal deve ser tratado por integração especializada |
| PlugNotas | API fiscal | Reforça decisão de não construir fiscal do zero |
| WhatsApp Business Platform | Comunicação | Canal relevante, mas com regras e custos próprios |
| Open Finance Brasil | Ecossistema financeiro | Pode viabilizar evolução futura de conciliação e dados bancários |

---

## 37. Conclusão

A especificação recomenda um MVP enxuto, assistivo e operacional, centrado em ações diárias que impactam diretamente caixa e vendas. O produto deve evitar competir frontalmente como ERP completo e deve se diferenciar por simplicidade, orientação prática e redução de carga mental administrativa.

A melhor formulação do MVP é:

> **Um copiloto financeiro-comercial que mostra o que fazer hoje, ajuda a cobrar, acompanhar propostas, organizar clientes e prever caixa.**

A validação deve medir se pequenos empresários realmente usam o dashboard como rotina e se o produto reduz esquecimentos de cobrança, aumenta previsibilidade e melhora acompanhamento comercial.
