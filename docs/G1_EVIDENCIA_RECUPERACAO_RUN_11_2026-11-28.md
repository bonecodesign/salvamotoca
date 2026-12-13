# G1 — evidência de recuperação atualizada (2026-11-28)

## Execução comprovada

- Workflow: `G1 — backup cifrado + restauração descartável (artefato privado)`
- Execução: [#11](https://github.com/bonecodesign/salvamotoca/actions/runs/46108597694)
- Estado: **sucesso**
- Início: 28/11/2026 01:40 BRT
- Duração total: 38 s
- Job: `Exportar, restaurar em PostgreSQL 17 e publicar ciphertext temporário` — sucesso (31 s)
- Ref executada: `main` / `01ea268d973e5215ce04d9c89d3f87e8cd5f5748`

## Artefato preservado

- Nome: `SalvaMotoca-G1-ciphertext-46108597694`
- ID: `15249075260`
- Tamanho: 105 KB
- SHA-256: `c12ae3dc70159ace64f9c418b2f545c57749fb04991bf3fe1d49fe8fe09ab3af`

## Conclusão

A rotina executou exportação lógica, restauração descartável em PostgreSQL 17 e publicação apenas do artefato cifrado, sem criar atendimentos, pagamentos ou alterar a operação comercial. Esta evidência atualiza a comprovação de recuperação integral no escopo lógico já homologado.

## Observação de runtime

O GitHub exibiu o aviso informativo de compatibilidade: `actions/upload-artifact@v5` foi forçado pelo runner a executar em Node.js 24. O job concluiu com sucesso; não é falha de backup/restauração. A ação está na versão v5, conforme atualização anterior.

## Custódia independente e diferença de escopo — 29/11/2026 BRT

Upload autorizado e concluído no Dropbox privado em 30/11/2026 02:01:10 UTC. O arquivo ZIP recuperado do GitHub possui 107638 bytes e SHA-256 igual à referência registrada acima; CRC ZIP sem erro. O TAR interno contém apenas SQL cifrado e dois manifestos. O content hash informado pelo Dropbox para a cópia salva coincide com o hash calculado sobre os bytes do ZIP original (algoritmo Dropbox de blocos de 4 MiB). Isso comprova a igualdade do conteúdo armazenado, não uma nova restauração após descriptografia. Nenhuma URL temporária, credencial ou identidade privada foi registrada.

Consulta agregada somente leitura em 30/11/2026 02:02:24 UTC: 3 usuários Auth, 3 identidades, 0 sessões, 0 objetos Storage, 1 bucket privado, 3 policies Storage, 0 solicitações e 0 orçamentos. Os três usuários foram criados após o início da execução #11; os três têm e-mail confirmado e nenhum possui last_sign_in_at preenchido. A natureza e autorização desses usuários não foram inferidas apenas das contagens. Não foram lidos e-mails, hashes de senha ou tokens, nem excluídos usuários. Uma primeira consulta falhou por referência incorreta a tabela de pagamentos; a consulta corrigida acima foi bem-sucedida e não inclui contagem de pagamentos.

**Resultado:** guarda durável da cópia lógica #11 comprovada; escopo Auth atual mudou materialmente e não está coberto pelo backup #11. Antes de nova escrita hospedada, reconciliar a origem autorizada dos três usuários e comprovar recuperação adequada ao escopo Auth/Storage atual. G2 autenticado permanece pendente. RELEASE=NO_GO. Não repetir o restore lógico histórico sem necessidade.

### Reconciliação das contas de homologação

Histórico de trabalho de 28/11 registra autorização de três contas fictícias temporárias para testes A/B/C, criação e confirmação, sem sessão ou objeto Storage validado. Consulta agregada confirmou que os três usuários atuais foram criados dentro da janela autorizada (18:37:26–18:40:00 UTC de 28/11); nenhum registra login, sessão ou objeto. A correspondência temporal e a contagem sustentam a origem de teste, sem leitura de identificadores individuais. Não criar contas duplicadas, não eliminar contas antes do término autorizado e não exportar hashes de senha para artefato de repositório público. Reutilizar as contas existentes mediante acesso Auth legítimo; concluir A/B/C, limpeza e reconferência do escopo G1. Se não houver acesso autenticado seguro, manter G2 bloqueado. Nenhuma nova escrita hospedada nesta rodada.


## Comparação do catálogo hospedado com referência histórica — 06/12/2026 BRT

No projeto existente ACTIVE_HEALTHY, foi executado exclusivamente o SELECT extraído de `scripts/g1-reconcile-historical-catalog.sql`, confrontando suas nove classes com os valores históricos já registrados em `g1_expected`. Não foi executada nenhuma parte de DDL, ajuste ACL, política, tabela temporária ou reconciliação destrutiva do script. O resultado devolveu apenas contagens e igualdade dos digests MD5.

| Classe | Referência | Atual | Digest igual |
|---|---:|---:|---|
| column_acl | 36 | 36 | sim |
| constraints | 65 | 65 | sim |
| function_acl | 29 | 29 | sim |
| functions | 9 | 9 | sim |
| indexes | 29 | 29 | sim |
| policies | 20 | 20 | sim |
| relation_acl | 234 | 234 | sim |
| rls | 13 | 13 | sim |
| triggers | 2 | 2 | sim |

**9/9 componentes coincidentes.** Escopo estritamente limitado às definições e classes da consulta histórica, que abrange relações públicas, funções public/private e policies públicas/Storage objects. Os dois triggers desta consulta pertencem à aplicação; não contradizem os 13 triggers dos quatro esquemas auditados anteriormente. MD5 detecta drift nesse escopo e não autentica origem ou conteúdo. Não foi comparado o conteúdo de tabelas, nem realizado novo restore; não abrange todo Auth/Storage gerenciado, bytes, serviços externos ou chaves. A coincidência estrutural não elimina a diferença de dados Auth posterior ao backup #11, não autoriza escrita hospedada nem libera G2. Próxima ação conforme roteiro F1 atualizado no #206. RELEASE=NO_GO.


## Delimitação do conteúdo gerenciado — 07/12/2026 BRT

Inventário somente leitura de pg_class/pg_namespace, incluindo relações de tabela, particionadas (raiz) e estrangeiras em auth/storage; 37 relações encontradas, todas tabelas ordinárias (27 Auth, 10 Storage). Em um SELECT agregado de contagens dessas 37 tabelas, somente cinco apresentaram linhas:

| Relação | Linhas |
|---|---:|
| auth.users | 3 |
| auth.identities | 3 |
| auth.schema_migrations | 85 |
| storage.buckets | 1 |
| storage.migrations | 82 |

As outras 32 tabelas apresentaram zero linhas, incluindo registros de auditoria Auth, instâncias, provedores OAuth/SSO/SAML, sessões/tokens, MFA, WebAuthn, objetos, uploads multipart, buckets analíticos/vetoriais e índices vetoriais. Nenhum conteúdo de usuário, segredo, hash de senha, identificador individual ou token foi extraído. Contagens são um retrato momentâneo e não provam conteúdo, configuração externa ou compatibilidade entre versões dos serviços.

**Implicação operacional G1:** o núcleo de dados Auth a preservar neste retrato é users/identities; o bucket e suas políticas/configuração precisam ser preservados, e não há bytes de objetos a exportar neste momento. Os históricos internos Auth/Storage são referência de compatibilidade, não instrução para sobrescrever tabelas de migrações gerenciadas. O ensaio nativo #200 já comprova restauração de users/identities sintéticos em estrutura compatível; #202 comprova recuperação local do bucket e bytes. Antes de exportar dados hospedados, usar sessão privada, destino local descartável com versões compatíveis, custódia independente e verificação do escopo imediatamente antes/depois; preservar logs/configurações externos conforme aplicável. Não colocar dump Auth ou hashes de senha em artefatos do repositório público. O #210, com CI aprovada, restringe o destino do fallback SQL existente, mas esse fallback continua bloqueando Auth não vazio deliberadamente. Não alterar o guard para forçar execução. Não declarar recuperação integral comprovada nem excluir as contas. Próximo passo: recuperação privada adequada ao escopo e checagem administrativa de origem das contas e hooks, conforme F1. RELEASE=NO_GO.


## SM-L01 — reconciliação individual de origem de teste (12/12/2026 BRT)

Projeto de TESTES existente reativado e confirmado ACTIVE_HEALTHY, PostgreSQL 17.11. Três consultas SELECT retornaram somente ordinais em ordem de criação, booleanos e contagens. Nenhum identificador, endereço de e-mail, credencial, hash de senha ou token foi extraído. Conferência com a janela histórica de criação autorizada (28/11/2026, 18:37:26–18:40:00 UTC, precisão de segundos), domínios reservados para exemplos/testes e identidades de e-mail correspondentes:

| Conta (ordinal) | Janela autorizada | Domínio reservado | Identidade e-mail correspondente | Login anterior | Sessões | Perfis/prestadores/pedidos/mensagens vinculados |
|---|---|---|---|---|---|---|
| 1 | sim | sim | 1 | não | 0 | 0 |
| 2 | sim | sim | 1 | não | 0 | 0 |
| 3 | sim | sim | 1 | não | 0 | 0 |

Total: 3 usuários, todos com e-mail confirmado, 0 refresh tokens, 0 objetos Storage, 1 bucket e 3 policies Storage. Nenhum rótulo funcional A/B/C foi identificado pelos critérios de nomes testados. A consulta histórica de logs da janela de criação não retornou eventos; não constitui prova de ausência de eventos. O registro anterior de criação de três contas fictícias, a coincidência temporal individual, os domínios reservados e as identidades correspondentes sustentam a classificação das três como contas de homologação. Critério SM-L01 de origem de teste atendido por evidência individual não identificadora; não comprova ator administrativo ou atribuição de papel A/B/C. Antes de reutilização ou eventual substituição, permanece necessária a conferência privada dos papéis/identidades, legitimidade do acesso, hooks, dependências atuais, cobertura/custódia G1 e autorizações aplicáveis.

Nenhuma conta excluída, recriada, autenticada ou modificada; nenhum dump novo ou restauração Auth hospedada realizada. A reativação foi do projeto existente, sem criação de outro projeto. As provas anteriores permanecem válidas no escopo declarado. G1 parcial; SM-L02–05 ainda não integralmente concluídas; não promover G2 nem publicar. RELEASE=NO_GO.


## SM-L03 — preservação comprovada de configuração e políticas Storage (12/12/2026 BRT)

Consulta SELECT após reativação do único projeto de TESTES. Comparação da configuração hospedada com a migration versionada [F1](../supabase/migrations/20261114020317_f1_solicitacao_dados_foto_privada.sql) e do digest SHA-256 das definições integrais de policies em pg_policies (ordem por policyname, JSONB, UTF-8) com o baseline protegido em [g1-verify-managed-scope.py](../scripts/g1-verify-managed-scope.py).

| Verificação | Resultado |
|---|---|
| Total de buckets | 1 |
| ID/nome request-photos, privado, limite 5242880 bytes, MIME image/jpeg | Correspondência exata |
| Total de objetos | 0 |
| Total de policies no esquema Storage | 3 |
| Digest das policies de storage.objects igual ao baseline de 22/11/2026 | Sim |
| RLS storage.objects e storage.buckets | Habilitada em ambas |

A configuração e as três definições de policies estão preservadas no código versionado. A migration F1 é a fonte reproduzível; o hash protegido confirma ausência de divergência das definições hospedadas em relação ao baseline. No escopo atual de zero objetos, não existem bytes de arquivos a preservar. O ensaio nativo #202 ([run](https://github.com/bonecodesign/salvamotoca/actions/runs/47586440149)) já demonstrou recuperação de configuração do bucket via API, bytes sintéticos e preservação das policies existentes, não uma restauração real de todas as policies hospedadas. **SM-L03 concluída no escopo de preservação da configuração/policies atuais.** Não equivale a recuperação integral do Storage em novo ambiente, nem prova configurações externas ao catálogo ou políticas futuras. Revalidar o escopo no instante da exportação privada; SM-L02/04/05 permanecem pendentes de comprovação integral. Nenhuma escrita, novo backup, recriação de bucket, teste repetido ou promoção de gate.

Disponibilidade de infraestrutura: listagem de repositórios acessíveis de Salva Motoca!/BorrachaJá identificou somente salvamotoca público. Não utilizar outro projeto, publicar conteúdo Auth ou desativar proteções. A recuperação real Auth permanece dependente de ambiente privado e acesso legítimo, conforme F1. RELEASE=NO_GO.


## SM-L04 — diagnóstico de compatibilidade gerenciada (13/12/2026 BRT)

O [PR #218](https://github.com/bonecodesign/salvamotoca/pull/218) e a [execução 49126044877](https://github.com/bonecodesign/salvamotoca/actions/runs/49126044877), commit 683a1be8418a24268a313765b1cd81a7e7d69728, concluíram o ensaio nativo descartável com sucesso. Comparação de catálogo por SELECT somente leitura na origem e no runtime local, sem registros de usuário: colunas (nome, tipo, nulabilidade, identidade e geração) e restrições (tipo e definição) das quatro relações, ordenadas e resumidas por MD5. Não compara defaults de colunas, índices independentes, triggers, funções, permissões ou configuração de serviços.

| Relação | Colunas origem/local | Restrições origem/local | Assinaturas |
|---|---|---|---|
| auth.identities | 9/9 | 3/3 | iguais |
| auth.users | 35/35 | 3/3 | iguais |
| storage.buckets | 14/14 | 6/6 | iguais |
| storage.objects | 15/15 | 2/2 | iguais |

PostgreSQL major 17 coincidente. Históricos gerenciados divergentes: Auth 85 na origem e 84 no runtime; Storage 82 na origem e 81 no runtime. A execução demonstrou também restauração e autenticação das três identidades exclusivamente sintéticas, recuperação de bucket e bytes sintéticos, isolamento e expiração de URL assinada, conforme log. **SM-L04 parcial: a compatibilidade integral não foi comprovada.**

Investigação complementar somente leitura identificou as últimas entradas hospedadas: Auth versão `20261116120000` e Storage id 81, `s3-multipart-uploads-parts-index`. O diagnóstico foi estendido para confrontar os históricos locais com os históricos hospedados excluindo somente essas entradas (MD5 dos conjuntos ordenados: Auth `89b5e505220d565bc38e8092af7b6c0f`; Storage `28a0165b04725c753731efbce3efae11`). Resultado dessa comparação ainda pendente no momento do registro. A diferença de contagem não prova sozinha que somente a última migration falta. Não aplicar migrations gerenciadas manualmente, não alterar tabelas de histórico, não presumir que MD5 autentica origem ou certifica restauração. A próxima decisão depende dessa comparação e da identificação de runtime oficialmente compatível.

Nenhuma gravação hospedada, nenhuma extração de conteúdo de Auth, nenhum novo backup real, nenhuma autorização de recuperação de dados privados em CI público. G1 parcial, SM-L02/04/05 pendentes, RELEASE=NO_GO.
