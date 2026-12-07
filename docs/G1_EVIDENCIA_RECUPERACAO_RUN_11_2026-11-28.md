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
