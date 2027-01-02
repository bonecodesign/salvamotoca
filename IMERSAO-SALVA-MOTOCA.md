# Imersão Salva Motoca! — 01/01/2027

## Bloco 01 — levantamento documental inicial (parcial)

Leitura via GitHub, branch padrão main. Oito arquivos recuperados; análise seletiva, sem alegar leitura integral dos documentos longos. Registro exclusivamente documental, sem testes novos ou promoção de gates.

| Fonte | Blob SHA | Escopo examinado |
|---|---|---|
| README.md | 713ce31cd7bd577e1d9eeb5971bb868cd59d42af | Produto, estado MVP, índice fundador |
| docs/fundacao/00_INDICE_E_CONTROLE_DOCUMENTAL.md | f7dc73956ed84f301c9e348aa5682ebe432aba7a | Hierarquia documental e marca |
| docs/fundacao/07_PLANO_DE_IMPLANTACAO.md | 9a35fc373cedac753860836fcd6ee8feb3c1f608 | Marcos e checklist (SHA a reconferir; este hash corresponde a F7, não FND-07) |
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
Completar leitura por intervalos dos arquivos longos já recuperados (FND-07, F7, FND-08, produto e integração), confirmar SHA de FND-07, examinar FND-01–06/09 e documentação técnica F1–F6; cruzar decisões recentes, inventário de código e PRs. Não repetir trechos já examinados. Percentual de especialização ainda não calculado: falta inventário completo. Sem custo novo, sem publicação do app, sem credenciais, sem escrita hospedada ou pagamentos reais.
