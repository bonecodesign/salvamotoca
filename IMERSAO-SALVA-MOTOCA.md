# Imersão Salva Motoca! — 01/01/2027

## Bloco 01 — levantamento documental inicial (parcial)

Leitura via GitHub, branch padrão main. Oito arquivos recuperados; análise seletiva, sem alegar leitura integral dos documentos longos. Registro exclusivamente documental, sem testes novos ou promoção de gates.

| Fonte | Blob SHA | Escopo examinado |
|---|---|---|
| README.md | 713ce31cd7bd577e1d9eeb5971bb868cd59d42af | Produto, estado MVP, índice fundador |
| docs/fundacao/00_INDICE_E_CONTROLE_DOCUMENTAL.md | f7dc73956ed84f301c9e348aa5682ebe432aba7a | Hierarquia documental e marca |
| docs/fundacao/07_PLANO_DE_IMPLANTACAO.md | 6845a4d9b4e4cbb05dd7d9aacdfdadbd4dc28a42 | Marcos e checklist (SHA corrigido em 01/01/2027) |
| docs/F7_PLANO_DE_GATES.md | 9a35fc373cedac753860836fcd6ee8feb3c1f608 | Evidências históricas e gates, leitura parcial |
| docs/fundacao/08_REGISTRO_DE_DECISOES.md | e661eab6bd122f1b99df2f0d6e8f5fb22347cb7e | Seleção SM-DEC-045–054 e escolha PagBank |
| docs/PRODUTO_OFICIAL.md | 6c2baed58ff6b5d149ec3494461ec7f529de1cb0 | Produto, busca e orçamento |
| docs/INTEGRACAO_SUPABASE.md | 39aeada95ac5a8ef7370adffa8dc9a2ef2e3f673 | Arquitetura documentada, início do arquivo |
| supabase/README.md | fb4671eb1319b2aa5d13c10e5fd245cb0fe70319 | Esquema histórico e divergências |

## Conhecimento consolidado
- Marketplace gratuito para consulta de mapa; intermediação de delivery e reboque. Praça BH, Contagem e Betim; busca 5/15/60 km. Destino externo de reboque condicionado ao aceite e orçamento.
- SM-DEC-045/046: 10% + 10% sobre serviço com materiais inclusos; deslocamento separado; processamento cliente. Duas recusas excluem profissional apenas da rodada atual. Chat pós-pagamento.
- SM-DEC-050–053: recebimento 24h condicionado à disponibilidade; suporte humano comercial e plantão crítico pelo fundador, ainda a homologar.
- PagBank escolhido (registro de decisões), Connect/split/custódia sujeitos a homologação gratuita; referências antigas a Stripe não prevalecem.
- SM-DEC-054: Supabase existente é TESTE. Arquitetura documentada: front-end JS, Auth, PostgreSQL, RLS, Storage, migrations e CI. Não equivale a auditoria do código atual.
- FND-07: M0–M7, checklist de 65 demandas em dez áreas e seis blocos. IA opcional fora da meta. F7: G0–G8; evidências locais não equivalem a homologação remota. RELEASE=NO_GO.

## Divergências e limites
supabase/README.md ainda contém marca anterior e comissão histórica de 15%; prevalece decisão 045. INTEGRACAO_SUPABASE também contém nomenclatura histórica. Não alterar infraestrutura nem aplicar schema legado. Não inferir status atual de demandas por retratos antigos. Não repetir testes aprovados sem mudança material.

## Retomada
Completar leitura por intervalos dos arquivos longos já recuperados (FND-07, F7, FND-08, produto e integração), examinar FND-01–06/09 e documentação técnica F1–F6; cruzar decisões recentes, inventário de código e PRs. Não repetir trechos já examinados. Percentual de especialização ainda não calculado: falta inventário completo. Sem custo novo, sem publicação do app, sem credenciais, sem escrita hospedada ou pagamentos reais.

## Bloco 02 — fundação e continuidade (01/01/2027)

| Documento | SHA | Escopo efetivamente examinado |
|---|---|---|
| FND-01 | 7e01eb966d19888ad7918669fd4c4c2e2fdc12a0 | Integral: missão, visão, marca e compromissos |
| FND-02 | 9b6ab691b0a8e61d69710a84fce039153d8deefe | Integral: negócio, piloto, indicadores e custos |
| FND-03 | 2dd2cd92d42ddc42ebf74cb1ea096b57d3a54a35 | Primeiros 6500 caracteres: papéis, SM-F01–18, estados e requisitos |
| FND-04 | 6fc697137c9d435d748be4503b21fa23e8cb7155 | Primeiros 6500 caracteres: habilitação, fila, presença e atendimento |
| FND-05 | 403e37b8b6fd29eefcd32000de96866ed68a63ca | Fórmulas, exemplos, riscos e decisões pendentes |
| FND-06 | 05a19c91c56ac57cf71edd2e306f3eb2a03cf213 | Inventário e revisão jurídica, atualização SM-L50/L51 de 01/01 |
| FND-09 | 6336ceb8524cbb4f1586be24dfa9374d7dcb7766 | Integral: apresentação institucional e limites |
| FND-07 | 6845a4d9b4e4cbb05dd7d9aacdfdadbd4dc28a42 | SHA confirmado; atualização PagBank, checklist e piloto |
| docs/F1_WORK_EXECUCAO.md | 691f462cd8add2771479cc70a3cf3665de8652e6 | Últimos 2200 caracteres: dependências Auth e continuidade |
| docs/F4_WORK_EXECUCAO.md | c6179fae71c21595bea6bf324486f65c25508509 | Últimos 2200 caracteres: histórico Stripe, supersedido pela escolha PagBank |

### Conhecimento adicional
- Produto PWA; cinco papéis previstos (visitante, cliente, prestador, administrador, suporte/financeiro futuros). PRD histórico SM-F01–18 não substitui checklist de lançamento.
- Manual FND-04: heartbeat ~90s; convite 5 min após abertura autenticada; orçamento 15 min para decisão do cliente, prevalecendo sobre os 5 min históricos de FND-02; confirmação do serviço 5 min sem aceite por silêncio; 10 ausências em 30 dias levam a revisão, não sanção automática.
- FND-05: cliente S+L+0,1S+F; prestador 0,9S+L; receita bruta 0,2S. Cancelamento pelo prestador ou cliente antes do deslocamento: reembolso integral; após deslocamento, mediação. Não confundir receita com margem.
- FND-06: SM-L50/L51 parciais, revisão humana obrigatória; inventário inclui fotos, GPS, avaliações e metadados financeiros.
- FND-07: 3/65 (4,62%) no registro de 30/12; SM-L02/L05 em espera por decisão do fundador; G1 obrigatório antes de escrita hospedada. Piloto histórico 15 prestadores, 50 convidados, 30 solicitações, meta 80% com orçamento em 15 min; confirmar microárea BH.
- Nenhuma execução operacional, teste novo, alteração de gate ou custo. RELEASE=NO_GO.

### Retomada
Completar trechos ainda não examinados de FND-03/04/06/07/08, F7, PRODUTO_OFICIAL, INTEGRACAO_SUPABASE, F1/F4; localizar F2/F3/F5/F6 por busca individual e examinar código/configuração e testes. Busca conjunta F2 F3 F4 F5 F6 retornou zero resultados; não implica ausência. Não declarar arquitetura integral auditada. Sem percentual de especialização até inventário verificável.
