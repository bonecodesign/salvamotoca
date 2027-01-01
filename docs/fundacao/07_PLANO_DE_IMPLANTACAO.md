# FND-07 — Plano de implantação e marcos de lançamento

**Versão 0.3 — roadmap sujeito à evidência, não cronograma prometido (06/12/2026).**

## Objetivo final

Lançar, após autorização, um piloto comercial controlado em microáreas de Belo Horizonte, sem ampliar automaticamente os limites históricos; a praça planejada do produto inclui Belo Horizonte, Contagem e Betim com prestadores devidamente homologados, transações protegidas e operação de suporte capaz de resolver falhas.

## Marcos com dependências

| Marco | Entrega | Dependência para avançar | Estado |
| --- | --- | --- | --- |
| M0 — Fundação | Identidade, modelo de negócio, requisitos, documentação básica | Decisões registradas e responsável definido | Em elaboração |
| M1 — MVP técnico | Cadastro, catálogo, localização, presença, fila, orçamento, aceite/recusa | Código revisado, testes integrados e ambiente estável | Parcial |
| M2 — Homologação fechada | Teste real com 2 contas e 2 prestadores fictícios consentidos, cenários de rede e segurança | RLS, Auth e logs revisados | Pendente |
| M3 — Operação assistida | Painel administrativo, notificações, timeout, suporte, contestação | Responsáveis humanos e critérios operacionais | Pendente |
| M4 — Pagamento protegido | Pix/cartões, webhooks, split e reembolso com conciliação | PSP homologado, contratos e contas empresariais | Pendente |
| M5 — Conformidade final | Termos, privacidade, contrato de prestador, fiscal e procedimentos | Revisão jurídica e contábil, dados reais minimizados | Pendente |
| M6 — Piloto na praça aprovada | Prestadores verificados, área delimitada, atendimento real monitorado | Aprovação go/no-go de todas as áreas | Pendente |
| M7 — Melhoria e expansão | Indicadores positivos e crescimento sustentável | Dados operacionais reais e segurança mantida | Não iniciado |

## Plano imediato — priorização

**P0, não adiável antes de usuários reais:** finalizar teste E2E com Supabase Auth, segurança de funções privilegiadas, isolamento de pedidos, gerenciamento de sessão e recuperação de falha.

**P1, necessário para piloto assistido:** cadastro/homologação administrativa, notificações de novos pedidos, prazo de resposta, prestadores que ficam offline com pedido atribuído, cancelamento e mediação.

**P2, necessário para comércio real:** PSP e split homologados, comprovantes, conciliação, estorno, contratos e rotina de suporte, confirmação de serviço.

**P3, expansão:** otimização de roteamento, avaliações, prevenção de abuso sofisticada e novas localidades.

## Testes essenciais

1. Visitante vê somente oficinas aprovadas e nenhuma informação pessoal dos donos.
2. Conta não aprovada nunca recebe pedidos.
3. Online voluntário + heartbeat recente é condição de elegibilidade; queda de rede retira elegibilidade sem apagar histórico.
4. Cliente informa pedido sem criar dois registros por repetição de rede.
5. Prestador atribuído dá preço; conta de outro prestador não consegue alterá-lo.
6. Cliente aceita ou recusa; duas recusas do mesmo cliente em pedido único excluem o prestador só naquela rodada.
7. Nova solicitação volta a permitir o mesmo prestador, sem apagar histórico.
8. Sem prestador online o produto não oferece promessa falsa de atendimento.
9. Endereço exato não vaza antes de autorização.
10. Não se pode marcar pagamento como confirmado no navegador; somente sistema financeiro homologado.
11. Cancelamento com valor liquidado exige política de reembolso e revisão apropriada.
12. Auditoria, logs, backup/restore, acessibilidade e testes de carga cumprem critérios medidos.

## Critério Go / No-Go

**Go:** requisitos críticos verificados com evidência, ambiente disponível, especialistas aprovam contratos e fluxo financeiro, prestadores consentidos homologados, suporte ativo e proteção de dados validada.

**No-Go automático:** vazamento de endereço; fraude ou bypass de pagamento; falta de pessoa jurídica para cobrança; prestador não validado; duplicação financeira; ausência de política de estorno; funções administrativas expostas; nenhum canal confiável de suporte; falha em cenários de segurança ou E2E críticos.

## Responsáveis por decisão

| Área | Quem precisa aprovar | Estado |
| --- | --- | --- |
| Produto e marca | Responsável pelo projeto | Validação pendente deste caderno |
| Engenharia | Responsável técnico + testes | A designar |
| Privacidade e jurídico | Profissional jurídico e responsável pelo tratamento | A designar |
| Financeiro/fiscal | Contabilidade e responsável financeiro | A designar |
| Operação e suporte | Fundador inicialmente (SM-DEC-053) | Canal, escala e contingência ainda pendentes |

## Medição honesta de progresso

Usar progresso por **evidência por marco**, não porcentagem inventada ou ponderada sem método. O percentual de 40% mencionado em discussões anteriores é apenas estimativa subjetiva, não indicador auditado.

## Registro de riscos e alterações

Cada bloqueio deve conter ID, gravidade, evidência, responsável e próxima decisão. Impedir que pendência crítica seja marcada como concluída sem prova verificável.


## Caminho crítico — evidências atualizadas em 25/11/2026 BRT

A [matriz F7](../F7_PLANO_DE_GATES.md) é a referência técnica dos gates; não substituir a sua verificação por este roadmap. G1 histórico restaurado (#123); G1 atual ainda pendente. G2–G6 dispõem de ensaios locais integrados, incluindo Auth/Storage/REST (89 verificações HTTP no Native), concorrência e isolamento. #168–170 verificaram cache e abertura offline no Chrome; não são testes de aparelho físico. #171 atualizou minutas jurídicas não vigentes. Nenhum desses marcos autoriza operação comercial.

| Ordem | Ação indispensável | Dependência humana específica | Critério de conclusão |
|---|---|---|---|
| 1 | Novo backup cifrado e verificação/restauração correspondente | Acionamento manual protegido no GitHub; custódia privada independente da chave, sem excluir exemplar único | Snapshot atual verificado e restaurável, cobertura declarada |
| 2 | Homologar F1 no Supabase existente de TESTES e preparar migrações reais sob gates desligados | Autorização específica somente após G1 atual e análise de impacto | Sessões A/B/C, bytes Storage, isolamento e limpeza comprovados |
| 3 | Homologar pagamentos de teste em Stripe exclusivo | Criar/conectar sandbox dedicado; nenhuma operação live | PSP, valores, webhooks, cancelamento/estorno e conciliação aprovados |
| 4 | Validar Android, GPS, câmera, notificações e contingência | Aparelho físico e operador autorizado, ambiente fictício seguro | Roteiro com evidência por caso e sem risco crítico aberto |
| 5 | Concluir governança e conformidade | Identificação empresarial, revisão jurídica/contábil, canal e plantão comprovados | Aceite humano documentado, minutas revisadas, procedimentos testados |
| 6 | Avaliar piloto assistido | Autorização final explícita e participantes homologados | Todos gates críticos aprovados; plano reversível e limites definidos |

Stripe permanece pendente: não misturar o sandbox compartilhado com outros projetos. Não criar segundo Supabase. Não publicar, contratar, ativar flags nem iniciar cobranças sem autorização. Limites históricos do piloto (SM-DEC-029) exigem confirmação do escopo com a praça posterior SM-DEC-048; não ampliar automaticamente participantes ou metas.

**RELEASE=NO_GO.** Não repetir provas já concluídas sem mudança material ou requisito novo.


## Continuidade atual — 06/12/2026 BRT

Esta seção atualiza os estados históricos acima sem eliminar registros anteriores. Consulte [F7](../F7_PLANO_DE_GATES.md), [F1](../F1_WORK_EXECUCAO.md) e [F4](../F4_WORK_EXECUCAO.md) para critérios e evidências.

1. **G1:** backup lógico e cópia durável demonstrados; Auth e Storage recuperados em laboratório. Falta cobertura atual adequada para escrita hospedada, incluindo tratamento autorizado das três contas temporárias. Não repetir restore histórico por rotina.
2. **G2/G3:** Supabase existente reativado e auditado em leitura; nenhum indicador heurístico de automação externa encontrado. Conferir configuração de hooks/integrações no painel privado e cumprir G1 antes do teste A/C; B/pedidos só com isolamento demonstrado e autorização específica.
3. **G4:** Stripe dedicado reservado ao Work; tentativas anteriores não homologaram pagamento. Não criar outro sandbox temporário ou usar ambiente compartilhado. #204 aprovado em CI.
4. **G5/G6:** Android físico e testes operacionais remotos ainda não demonstrados; reaproveitar ensaios locais já aprovados.
5. **G7:** design e marketing recuperados (#205), sem substituir marca nem autorizar divulgação. Concluir revisão jurídica/contábil e governança humana existentes.
6. **G8:** piloto não liberado. Todos os gates críticos e aceite final são necessários; não ampliar automaticamente SM-DEC-029.

Não promover nenhum gate remoto por documentação, simulação ou ausência de alertas. RELEASE=NO_GO.


## Meta oficial de fechamento até o lançamento — decisão de 12/12/2026

**Decisão do idealizador:** encerrado, por enquanto, o ciclo de melhorias locais. A meta de trabalho passa a ser cumprir as demandas remanescentes já levantadas até a autorização de lançamento do Salva Motoca!, sem ampliar o escopo obrigatório; a gestão por IA fica reservada como expansão opcional. Esta seção é o checklist mestre de fechamento, subordinado aos critérios técnicos da [matriz F7](../F7_PLANO_DE_GATES.md) e às decisões vigentes do produto. Substitui a ordem de trabalho anterior quando houver divergência de prioridade, preservando seu histórico.

**Linha de base:** main após PR #211, em 12/12/2026; G0 aprovado no escopo estático, G1/G2 parciais, G3–G8 bloqueados. Nenhum PR aberto no levantamento inicial. Issues existentes: [#2 — Supabase](https://github.com/bonecodesign/salvamotoca/issues/2), [#3 — fundação/jurídico](https://github.com/bonecodesign/salvamotoca/issues/3), [#5 — reboque](https://github.com/bonecodesign/salvamotoca/issues/5), [#28 — áreas complementares](https://github.com/bonecodesign/salvamotoca/issues/28). Não criar issues duplicadas para os itens abaixo.

### Patrimônio já entregue — reutilizar, não refazer

- Fundação: caderno FND-00–09, produto oficial, modelo econômico, manual operacional, governança e decisões.
- Marca e comunicação: conceito, Design System e manual/calendário de marketing recuperados no #205 (vetor final, aplicações e divulgação ainda não aprovados).
- Produto: F1–F7 integradas; jornadas de mapa, solicitação, orçamento, reboque, financeiro, chat, acompanhamento, conclusão, avaliações e suporte em diferentes níveis de código, simulação e testes. Seis flags públicas desligadas; não confundir módulos integrados com implantação real.
- Prospecção: 36 candidatos e 40 ofertas, não prestadores homologados.
- Segurança e engenharia: ensaios Node/Chrome/PG17, Native Auth/Storage/REST, concorrência, isolamento, capacidade local e recuperação de falhas; #204 protege subtotais financeiros, #208 alinha validade de orçamento. #198 consolida 19 PRs históricos.
- Backup: recuperação lógica #11 ([evidência](../G1_EVIDENCIA_RECUPERACAO_RUN_11_2026-11-28.md)), cópia cifrada no Dropbox #197; recuperação Auth/Storage sintética #200/#202; comparação estrutural 9/9 #207; dependências Auth #209; proteção de destino #210 ([CI](https://github.com/bonecodesign/salvamotoca/actions/runs/47725670451)); inventário de 37 tabelas gerenciadas #211 (32 vazias no retrato de 07/12). Não equivale à cobertura integral hospedada.
- Jurídico: quatro minutas existentes (termos, privacidade, adesão de prestadores, cancelamento/mediação), ainda não vigentes.

### Checklist oficial de 65 demandas — correção de 12/12/2026

As 65 demandas originais são a unidade de acompanhamento, em dez áreas e seis blocos de execução. Os 41 agrupamentos do PR #212 permanecem abaixo somente como roteiro e critérios de aceite, sem contagem adicional. As 12 áreas complementares da issue #28 permanecem no bloco 5. Linha de base inicial: 0/65. Atualização de 13/12/2026: 3/65 (SM-L01, SM-L03 e SM-L04); preservar todas as evidências parciais anteriores.

#### Backup e recuperação (B1/G1)

- [x] SM-L01 — Confirmar individualmente a origem das três contas temporárias. **Concluído em 12/12/2026**, no escopo de classificação da origem de teste; [evidência individual anonimizada](../G1_EVIDENCIA_RECUPERACAO_RUN_11_2026-11-28.md#sm-l01--reconciliação-individual-de-origem-de-teste-12122026-brt). Atribuição A/B/C e acesso legítimo ainda pendentes; não autoriza exclusão.
- [ ] SM-L02 — Comprovar recuperação privada adequada ao Auth hospedado.
- [x] SM-L03 — Preservar configuração e políticas do Storage. **Concluído em 12/12/2026**, no escopo de preservação: configuração hospedada idêntica à migration, três policies com digest coincidente, RLS ativa e zero objetos. [Evidência](../G1_EVIDENCIA_RECUPERACAO_RUN_11_2026-11-28.md#sm-l03--preservação-comprovada-de-configuração-e-políticas-storage-12122026-brt). Recuperação integral em novo ambiente ainda pendente.
- [x] SM-L04 — Verificar compatibilidade do ambiente de recuperação. **Concluído em 13/12/2026**, no escopo do runtime descartável selecionado: PostgreSQL 17, Auth v2.199.0-r0, Storage v1.97.2-r0, históricos 85/82 e assinaturas de colunas/restrições das quatro relações coincidentes; 50 verificações HTTP aprovadas ([PR #219](https://github.com/bonecodesign/salvamotoca/pull/219), [run 49179802560](https://github.com/bonecodesign/salvamotoca/actions/runs/49179802560)). Revalidar a origem antes da restauração privada; não equivale à prova de recuperação real nem de toda configuração externa.
- [ ] SM-L05 — Confirmar custódia independente e cobertura do backup atualizado. **Parcial (13/12/2026):** cópia histórica cifrada ainda presente no cofre existente, 107638 bytes; listagem de links diretos da pasta e arquivo não retornou links. Metadados indicam arquivo identificado como chave privada junto ao backup; custódia independente ainda não comprovada. Não acessar conteúdo da chave, mover ou excluir arquivos sem autorização; comprovar separação e recuperação antes de finalizar. Cópia atual das três contas ainda pendente.

#### Supabase e segurança (B2/G2)

- [ ] SM-L06 — Conferir hooks e integrações privadas do Supabase.
- [ ] SM-L07 — Homologar autenticação das contas A/B/C.
- [ ] SM-L08 — Testar upload, download, isolamento e expiração das fotos.
- [ ] SM-L09 — Validar as seis funções privilegiadas (RPCs).
- [ ] SM-L10 — Revisar permissões, RLS e proteção dos dados pessoais.
- [ ] SM-L11 — Comprovar revogação de sessões e limpeza dos testes.

#### Solicitações, orçamentos e reboque (B2/G3)

- [ ] SM-L12 — Preparar e homologar as migrations reais restantes.
- [ ] SM-L13 — Validar disponibilidade e elegibilidade dos prestadores.
- [ ] SM-L14 — Validar busca progressiva de 5, 15 e 60 km.
- [ ] SM-L15 — Homologar capacidade e equipamento de reboque.
- [ ] SM-L16 — Testar concorrência, aceite, recusa e expiração de orçamentos.
- [ ] SM-L17 — Homologar entrega de notificações e controle de ausências.
- [ ] SM-L18 — Validar segurança de origem e destino.

#### Sistema financeiro e PagBank (B3/G4)

- [ ] SM-L19 — Criar ou localizar o sandbox exclusivo do Salva Motoca!.
- [ ] SM-L20 — Validar identidade e configuração brasileira do sandbox.
- [ ] SM-L21 — Homologar Pix e cartão.
- [ ] SM-L22 — Implementar e validar a integração financeira real no servidor.
- [ ] SM-L23 — Homologar PagBank Connect, divisão financeira, custódia e repasses.
- [ ] SM-L24 — Validar comissões e tarifa de processamento.
- [ ] SM-L25 — Homologar webhooks oficiais e prevenção de duplicidade.
- [ ] SM-L26 — Comprovar conciliação financeira e contábil.
- [ ] SM-L27 — Testar cancelamentos e estornos integrais e parciais.
- [ ] SM-L28 — Homologar chargebacks e disputas financeiras.
- [ ] SM-L29 — Validar liberação financeira condicionada à conclusão bilateral.

#### Chat, GPS e acompanhamento (B4/G5)

- [ ] SM-L30 — Validar abertura do chat somente após pagamento confirmado.
- [ ] SM-L31 — Homologar mensagens, fotos e privacidade do endereço.
- [ ] SM-L32 — Testar localização consentida e rastreamento.
- [ ] SM-L33 — Homologar chegada e encerramento do rastreamento.
- [ ] SM-L34 — Testar notificações e recuperação após perda de conexão.

#### Conclusão, reputação e mediação (B4/G6)

- [ ] SM-L35 — Homologar comprovação do serviço realizado.
- [ ] SM-L36 — Validar confirmação bilateral e janela de cinco minutos.
- [ ] SM-L37 — Testar divergências, cancelamentos e suporte humano.
- [ ] SM-L38 — Homologar avaliações bilaterais e moderação.
- [ ] SM-L39 — Comprovar bloqueio de repasse em caso de disputa.

#### Android e desempenho (B4/G2–G6)

- [ ] SM-L40 — Testar o aplicativo em aparelho Android físico.
- [ ] SM-L41 — Validar câmera, galeria, permissões e GPS.
- [ ] SM-L42 — Testar som, vibração e notificações.
- [ ] SM-L43 — Validar acessibilidade, teclado e usabilidade.
- [ ] SM-L44 — Testar conexão móvel, interrupções e retomada.
- [ ] SM-L45 — Comprovar capacidade e estabilidade no ambiente hospedado.

#### Jurídico, fiscal e governança (B5/G7)

- [ ] SM-L46 — Aprovar formalmente o Caderno Fundador.
- [ ] SM-L47 — Definir titularidade, operador, razão social e CNPJ.
- [ ] SM-L48 — Revisar e aprovar os quatro documentos jurídicos.
- [ ] SM-L49 — Validar enquadramento tributário e responsabilidades.
- [ ] SM-L50 — Validar LGPD, retenção, consentimento e direitos dos usuários.
- [ ] SM-L51 — Definir responsabilidades administrativas e técnicas.
- [ ] SM-L52 — Estabelecer canal oficial de atendimento e plantão crítico.
- [ ] SM-L53 — Homologar administração, auditoria e resposta a incidentes.

#### Design e marketing (B5/G7)

- [ ] SM-L54 — Finalizar a versão vetorial fiel à marca escolhida.
- [ ] SM-L55 — Validar logotipo, ícones, aplicações e identidade no app.
- [ ] SM-L56 — Verificar disponibilidade e riscos de registro da marca.
- [ ] SM-L57 — Revisar materiais e campanhas conforme a operação efetiva. **Parcial (13/12/2026):** revisão factual de FND-09, SM-MKT-01 e SM-MKT-02; apresentação institucional corrigida (comissão, modalidades, praça, estágio). [FND-09 v0.2](09_APRESENTACAO_INSTITUCIONAL.md). Peças finais, identidade, direitos, cobertura real e aprovação editorial continuam pendentes na janela B5.9; nenhuma publicação.
- [ ] SM-L58 — Aprovar calendário, canais e orçamento de divulgação.

#### Piloto e lançamento (B6/G8)

- [ ] SM-L59 — Confirmar região e limites do piloto.
- [ ] SM-L60 — Selecionar e homologar prestadores participantes.
- [ ] SM-L61 — Selecionar motociclistas convidados.
- [ ] SM-L62 — Reconfirmar segurança, backup e capacidade.
- [ ] SM-L63 — Executar piloto monitorado após autorização.
- [ ] SM-L64 — Avaliar indicadores, incidentes e resultados.
- [ ] SM-L65 — Obter decisão final GO/NO-GO antes de ampliar a operação.

### Expansão opcional — gestão do aplicativo por IA (SM-IA-01)

Por decisão do idealizador em 12/12/2026, esclarecida posteriormente, a gestão do Salva Motoca! por IA é um plus, uma expansão possível e opcional do projeto. A meta obrigatória de lançamento permanece 65/65 demandas originais e os respectivos gates e autorizações. SM-IA-01 não é requisito de G7/G8, não bloqueia o lançamento e não integra o denominador de 65. Preservar a proposta para avaliação ao final, ou após o lançamento, sem atrasar o produto principal. Desenvolver somente mediante decisão específica do idealizador.

A concepção anterior recuperada é de empresa digital enxuta, com automação de tarefas repetitivas e supervisão humana em decisões sensíveis. Não foi localizada especificação detalhada anterior de agentes, fornecedor ou arquitetura. A seguinte proposta deve ser refinada e validada na etapa final:

- Gestão operacional: monitorar filas, disponibilidade, prazos, notificações e incidentes; emitir alertas e recomendações.
- Administração e atendimento: triagem de solicitações, resumos, sugestões de respostas, encaminhamento ao responsável e acompanhamento de pendências.
- Financeiro, qualidade e dados: identificar divergências, riscos e indicadores; preparar relatórios verificáveis. Sem aprovação autônoma de pagamentos, estornos, repasses, disputas ou sanções.
- Governança: automações determinísticas permanecem responsáveis pelas transições críticas; IA inicialmente assistiva, acesso mínimo por função, registros auditáveis, validação humana, contingência manual e possibilidade de desativação.
- Desenvolvimento e homologação: aprovar escopo, permissões, critérios, privacidade e custos; testar em ambiente isolado com dados fictícios, cenários de falha e supervisão, sem efeitos operacionais indevidos. Nenhuma contratação, ativação comercial ou ampliação de autonomia sem autorização.

**Aceite SM-IA-01:** escopo aprovado, gestão assistida desenvolvida e homologada em ambiente isolado, limites de atuação e supervisão comprovados, privacidade e custos avaliados e aprovação explícita antes de eventual uso. Status: EXPANSÃO OPCIONAL — AVALIAÇÃO FUTURA, sem dependência de lançamento. Nenhuma implementação realizada nesta rodada.

### Roteiro e critérios de aceite dos seis blocos

Os itens B1–B6 abaixo detalham os requisitos e não são um segundo checklist contabilizado.

### Bloco 1 — Recuperação integral adequada ao escopo atual (G1)

- B1.1 — Conferir privadamente origem e autorização das três contas Auth temporárias, dependências e inventário imediatamente antes de qualquer operação.
- B1.2 — Comprovar backup privado e recuperação das contas/identidades hospedadas em destino descartável compatível, ou tratamento alternativo expressamente autorizado com escopo de recuperação demonstrado; não excluir contas para contornar o guard.
- B1.3 — Preservar configuração, políticas e metadados necessários de Storage; conferir bytes/objetos existentes e cobertura dos serviços gerenciados.
- B1.4 — Validar compatibilidade, integridade, restauração, custódia independente e cópia durável atual; comprovar acesso privado seguro e, quando necessário, autorização renovável do cofre existente.
- B1.5 — Registrar evidência e limitações, obter aceite G1 para a escrita de teste proposta.

**Aceite:** recuperação adequada ao escopo vigente comprovada, sem expor dados ou segredos; G1 não é promovido por contagens, pelo backup histórico ou pela fixture. **Dependência:** ambiente privado autorizado (Work ou equivalente), custódia do operador, GitHub/Supabase/Dropbox existentes.

### Bloco 2 — Supabase, segurança e jornadas de solicitação (G2/G3; issues #2 e #5)

- B2.1 — Conferir hooks Auth, integrações e automações privadas; impedir efeitos externos reais. G1 e autorização específica antes de escrever.
- B2.2 — Homologar sessões A/C com contas fictícias legítimas, foto mínima, upload/download, acesso cruzado negado, URL assinada e expiração, revogação, limpeza e inventário; depois B/pedidos apenas com autorização específica.
- B2.3 — Validar as seis RPCs privilegiadas, RLS, permissões, isolamento de perfis/pedidos e proteção de endereço; revisar os quatro casos RLS sem policy sem abrir acesso indevido.
- B2.4 — Preparar/revisar migrations reais restantes confrontadas com o catálogo atual, idempotência, concorrência, rollback e gates server-side desligados; não implantar SQL mock.
- B2.5 — Validar elegibilidade, presença online/heartbeat, perda de conexão, busca 5/15/60 km, capacidade/equipamento de reboque, origem/destino, compatibilidade e troca de prestador.
- B2.6 — Homologar envio, aceite/recusa, validade de 15 min dos orçamentos, convite de 5 min após abertura autenticada, ausência apenas com prova de abertura e revisão humana de 10 ausências em 30 dias.
- B2.7 — Comprovar isolamento, revogação de acesso, recuperação de pedidos incertos e ausência de duplicação/despacho real; evidências G2/G3.

**Aceite:** jornadas hospedadas seguras comprovadas com fixtures autorizadas e limpeza; nenhum risco crítico aberto. Usar roteiro [F1](../F1_WORK_EXECUCAO.md), preservar regras vigentes e reaproveitar testes.

### Bloco 3 — Homologação financeira (G4)

- B3.1 — Localizar ou criar, somente se ausente e sem custo, sandbox Stripe exclusivo permanente Salva Motoca!, Brasil, test mode, sem copiar live nem usar contextos compartilhados; preflight privado somente leitura.
- B3.2 — Validar viabilidade PSP/Connect, Pix/cartão, responsabilidades contratuais, tarifa, repasse e retenção compatível; Stripe não é escrow. Revisão jurídica/fiscal em paralelo ao bloco 5.
- B3.3 — Implementar backend financeiro real com migrations revisadas, orçamento imutável, idempotência, recibos, ledger, inbox de webhook e estados validados exclusivamente no servidor.
- B3.4 — Homologar Pix/cartão em teste, taxas 10% + 10% sobre serviço com materiais inclusos, deslocamento fora da base e processamento separado a cargo do cliente quando juridicamente viável.
- B3.5 — Homologar Connect/divisão financeira, webhooks oficiais (assinatura, replay, fora de ordem, concorrência), conciliação e prevenção de duplicidade.
- B3.6 — Homologar cancelamentos, estornos integrais/parciais, chargebacks, reversões, disputas e bloqueio de repasse sem pagamento confirmado, confirmação bilateral e ausência de disputa.
- B3.7 — Comprovar conciliação independente e condições de repasse com testes sintéticos autorizados; aprovação técnica/financeira e evidências G4.

**Aceite:** integração PSP e backend homologados em ambiente de teste identificado, com validação profissional quando aplicável. #203 não homologou pagamentos: não repetir sandbox anônimo. Seguir [F4](../F4_WORK_EXECUCAO.md); nenhuma operação live.

### Bloco 4 — Homologação completa do aplicativo (G5/G6, Android e capacidade)

- B4.1 — Confirmar chat, mensagens/fotos, endereço exato e autorização somente após pagamento validado pelo servidor, com privacidade, RLS e encerramento seguro.
- B4.2 — Validar GPS consentido, deslocamento, registro/aviso de chegada, interrupção do rastreamento na chegada/cancelamento/conclusão.
- B4.3 — Validar comprovação de serviço, confirmação bilateral e janela de 5 min para o motociclista confirmar ou contestar após o resumo do serviço, silêncio sem aceite automático, contestação/mediação, avaliação bilateral e moderação; nenhuma liberação financeira indevida.
- B4.4 — Testar Android físico: câmera, galeria, foto/EXIF, teclado, GPS, permissões, acessibilidade, som/vibração e notificações (entrega, abertura e resposta).
- B4.5 — Testar rede móvel, cache público restrito, perda/retorno da conexão, sessão, retomada e contingência; capacidade hospedada, concorrência e reserva de prestadores conforme F7.
- B4.6 — Validar E2E integrado, auditoria administrativa e suporte em cenário fictício, registrar evidência por caso, corrigir apenas falhas impeditivas e obter aceite G5/G6.

**Aceite:** testes E2E e físicos comprovados, sem riscos críticos; emulação não substitui aparelho físico. Depende de G1–G4 para os fluxos respectivos; testes independentes autorizados podem avançar em paralelo.

### Bloco 5 — Finalização empresarial, design e operação (G7; issues #3 e #28)

- B5.1 — Aprovar Caderno Fundador, identidade, titular/operador, razão social, CNPJ, contatos oficiais, responsabilidades técnicas/administrativas e propriedade intelectual.
- B5.2 — Revisar e aprovar as quatro minutas, consumo, contratos, responsabilidades do prestador, enquadramento fiscal/trabalhista, tributação, pagamento/estorno e LGPD (inventário, bases legais, retenção, direitos, fornecedores/transferências e segurança).
- B5.3 — Comercial/parcerias e qualidade: validar critérios, consentimento, credenciamento, contratos, documentos, capacidade e área de atendimento dos participantes; não confundir prospecção com homologação.
- B5.4 — Operações/logística e CX: consolidar manual, suporte, protocolos, reclamações/mediação, horário comercial e plantão crítico, contingência, responsabilidades e resposta a incidentes; demonstrar canal e escala.
- B5.5 — Tecnologia, dados e inteligência: consolidar arquitetura, E2E, observabilidade, backup/recuperação, capacidade/cotas, indicadores de qualidade, CAC, margem e incidentes com definições/fontes verificáveis; não inventar métricas realizadas.
- B5.6 — Reputação/antifraude: moderação, contestação, prevenção de abuso e medidas proporcionais; pesquisa/usabilidade: validar compreensão dos dois públicos; comunidade/educação: consolidar materiais e relacionamento pertinentes ao piloto.
- B5.7 — Governança/expansão: matriz de aprovação, responsáveis, controle de mudanças, indicadores e condições de expansão; expansão efetiva fora do escopo pré-lançamento.
- B5.8 — Finalizar vetor fiel à marca escolhida, versões, ícones, aplicações e acessibilidade visual; verificar disponibilidade/risco de marca (INPI) e obter aprovação de identidade.
- B5.9 — Revisar manual e calendário de marketing recuperados, direitos de imagem/autoria, dados, mensagens, canais e orçamento; aprovar materiais antes de divulgação, sem gasto/publicação automática.
- B5.10 — Obter aceite formal de governança e especialistas aplicáveis; revisar o backlog #28 na janela originalmente acordada (após evolução M3–M5, antes de M6), sem duplicar documentação.

**Aceite:** documentação aprovada, operação e suporte capazes de funcionar, conformidade revisada por responsáveis competentes; zero lacunas críticas. Não presumir contratação, CNPJ, registro de marca ou autorização de campanha. As 12 frentes complementares ficam contempladas nos itens acima e preservadas na issue #28.

### Bloco 6 — Piloto assistido e decisão de lançamento (G8)

- B6.1 — Reconfirmar G0–G7 e escopo atual de segurança/backup/capacidade; validar ambiente de lançamento, participantes e plano reversível, sem criar outro Supabase automaticamente.
- B6.2 — Confirmar microárea e limites históricos do piloto BH (SM-DEC-029), respeitando a praça planejada BH/Contagem/Betim (SM-DEC-048); não ampliar automaticamente.
- B6.3 — Homologar e selecionar até 15 prestadores e 50 motociclistas convidados, com suporte/plantão, monitoramento e limite de até 30 solicitações de teste.
- B6.4 — Obter GO/NO-GO explícito do idealizador para iniciar o piloto; nenhuma ativação de flags, publicação ou cobrança antes de autorização correspondente.
- B6.5 — Após autorização, executar piloto assistido, avaliar meta interna de ao menos 80% das solicitações com orçamento em até 15 minutos, segurança, incidentes e capacidade, documentar resultados e contingência.
- B6.6 — Obter decisão explícita sobre lançamento/abertura comercial após avaliação do piloto, revisão dos riscos e critérios de aceite; publicação/ativação apenas dentro da autorização concedida.

**Aceite final:** evidências suficientes de todos os gates aplicáveis, piloto avaliado e autorização final do responsável. SM-IA-01 não condiciona o aceite. M7 (melhorias e expansão após lançamento) não integra esta meta.

### Regras de execução e acompanhamento

1. Priorizar B1 → B2 → B3 → B4 → B5 → B6, respeitando dependências. Antecipar somente itens independentes necessários ao fechamento (por exemplo, revisão jurídica e preflight Stripe), sem contrariar a janela da issue #28.
2. Não iniciar ciclos de melhorias locais, novas funcionalidades, novos manuais redundantes ou repetição de testes aprovados. Exceções: falha crítica/requisito já existente que impeça homologação, ou nova decisão expressa; registrar motivo e teste de regressão.
3. Cada item só é marcado concluído mediante evidência: data, ambiente, escopo, resultado, link PR/run/relatório e aprovação quando exigida. Status: PENDENTE, EM_EXECUÇÃO, BLOQUEADO, PARCIAL ou CONCLUÍDO. Não promover por documentação, tentativa ou ausência de erro. Atualizar este checklist mestre e referenciar as issues existentes, sem contar itens duplicados.
4. Relatórios: número de demandas SM-L01–SM-L65 concluídas sobre 65 (contagem sem pesos; não mede esforço), progresso nas dez áreas e seis blocos e gates aprovados separadamente; registrar SM-IA-01 separadamente como expansão opcional, sem efeito no progresso obrigatório. Linha de base de gates: 1/9 aprovado no escopo G0, 2/9 parciais, 6/9 bloqueados; não chamar 11,1% de percentual de desenvolvimento.
5. Não contratar, gerar custos, instalar novos plugins, usar TinyFish tarifado, expor credenciais, criar outro Supabase, alterar ambiente hospedado sem autorização específica, publicar ou iniciar operação comercial. Agrupar intervenções humanas indispensáveis. Preservar dados, provas e autorizações existentes.
6. **Ponto de retomada:** SM-L02 e SM-L05, bloco 1, recuperação privada adequada às três contas/identidades; não repetir a auditoria #211 ou os testes #210 sem mudança material. Consultar F1/F4 e F7 antes da execução. Na ausência de acesso privado indispensável, registrar bloqueio e avançar apenas em demandas independentes autorizadas.

**RELEASE=NO_GO.** Aprovar esta meta é aprovar o plano de fechamento, não liberar o piloto nem a produção. Nenhuma data de lançamento foi estabelecida.

## Atualização vigente — 30/12/2026

Prevalece a [decisão aprovada do fundador](https://github.com/bonecodesign/salvamotoca/issues/2#issuecomment-8235949162) sobre referências históricas ao Stripe, inclusive B3.1 e regras de priorização. G4/SM-L19–29 passam a utilizar PagBank Connect + split + custódia, em sandbox exclusivo, isolado de outros projetos. Pix/cartão, estornos, chargeback, conciliação e liberação bilateral devem ser comprovados antes da integração definitiva. Custo zero até lançamento. Limite operacional proposto de 330 dias e margem de 35 dias dependem de validação técnica e jurídica; não autorizam repasse em disputa. Nenhum requisito é dispensado.

SM-L02 e SM-L05 ficam temporariamente em espera por decisão do fundador; avançar nas demandas independentes de segurança, PagBank e governança. G1 continua obrigatório antes de escrita hospedada. Consulta somente leitura de Edge Functions em 30/12 retornou lista vazia; SM-L06 parcial, hooks e integrações privadas ainda pendentes. Progresso 3/65 (4,62%). RELEASE=NO_GO.


## Preparação G8 — critérios de verificação propostos em 01/01/2027

Preservar SM-DEC-029/048 e B6.1–6.6. Não selecionar pessoas reais nem ativar operação nesta revisão.

| Demanda | Evidência exigida antes do aceite |
| --- | --- |
| SM-L59 | Microárea BH confirmada pelo fundador; limites 15 prestadores, 50 motociclistas e 30 solicitações preservados |
| SM-L60 | Cadastro privado, verificação de capacidade, cobertura e aprovação individual auditável |
| SM-L61 | Convite consentido, elegibilidade e ciência das restrições do piloto |
| SM-L62 | G0–G7 aplicáveis aprovados, recuperação privada, segurança, capacidade, PagBank homologado e plantão comprovado |
| SM-L63 | Autorização explícita, registro de cada solicitação e plano de interrupção |
| SM-L64 | Numerador de solicitações válidas com orçamento em até 15 min e denominador de solicitações válidas, meta interna >=80%; registrar exclusões justificadas, incidentes, cancelamentos e falhas |
| SM-L65 | Decisão explícita do fundador após avaliação das evidências, sem expansão automática |

Interromper piloto diante de risco crítico não controlado, perda de integridade financeira ou exposição de dados; preservar evidências e encaminhar revisão humana. Critérios propostos não comprovam execução nem alteram limites aprovados. Nenhum participante contatado. RELEASE=NO_GO.
