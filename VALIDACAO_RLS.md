# Validação das seis políticas RLS

## Mudança

Base: `main` no commit `65708631d535b20568349c050a4d06a21f17d689`.
Branch: `fix/rls-authenticated-schema`.

As seis declarações `CREATE POLICY` de `db/schema.sql` agora informam
`TO authenticated`. Os predicados de proprietário, `USING`, `WITH CHECK`,
permissões e funções permanecem iguais. A correção do SQL está no commit
`955ace85542f25cbb4eb5b48498d07f91c27024c`.

Não houve alteração de HTML, JavaScript funcional, cálculos ou fluxos do produto.
O pacote npm desta branch serve apenas para executar QA, sem build do frontend.
O esquema é inicial e não deve ser executado integralmente no banco de produção.

## Ambiente separado

- Projeto criado: [MeuRitmo QA RLS](https://supabase.com/dashboard/project/qcanceyfwzezvsoimvlc).
- Organização: a mesma do MeuRitmo, conforme escolha do proprietário.
- Região: São Paulo; PostgreSQL `17.11.0.018`.
- As tabelas de `public` estavam vazias de estrutura antes da instalação.
- O arquivo corrigido foi aplicado integralmente, sem substituições em memória,
  como `meuritmo_initial_schema_authenticated_policies`.
- A inspeção posterior confirmou seis políticas destinadas a `authenticated`.
- Duas contas e os dados de serviços, negócios e clientes são fictícios.
- A rodada final usa duas contas novas. Contas e reservas fictícias das tentativas
  anteriores também permanecem no projeto QA; não são dados de produção.
- As contas de Auth foram preparadas e confirmadas administrativamente por SQL
  somente neste projeto. Login e emissão dos tokens ocorreram pelo Supabase Auth.
  Isso não comprova o cadastro com entrega de e-mail.
- Nenhuma migração, registro ou configuração foi alterada no MeuRitmo de produção.
- O proprietário pausou o Automei manualmente para liberar a vaga Free. O projeto
  QA foi criado depois da confirmação de que Automei estava `INACTIVE`.

## Resultados desta rodada

| Verificação | Resultado | Alcance |
|---|---|---|
| Regressão Node 0.10.25 recuperada do ZIP QA | 23/23 passaram | Regras financeiras, agenda e sincronização com integração simulada. |
| Verificador histórico do esquema | Passou | Reproduziu `42601` no original e validou a correção em memória, como documentado na entrega. |
| Novo verificador PGlite 0.5.15 | 16/16 passaram | Instala o arquivo corrigido sem transformá-lo; usa Auth simulado. |
| Supabase hospedado vazio | Instalação passou | Auth/PostgreSQL/PostgREST reais do projeto QA. |
| Integração Auth/API/RPC | 19/19 passaram | Duas identidades, leitura e escrita isoladas e duas agendas públicas. |
| Chromium, tela 390 × 844 | 6/6 passaram | Reserva pública, login, cliente correto e logout em cada conta, sem erros de página. |
| Fixture T104 do pacote QA | Passou nas duas abas | 10.000 atendimentos, 1.000 clientes e 100 serviços fictícios; financeiro R$ 500.000,00. |
| Cadastro e confirmação por e-mail externo | Pendente | O endpoint de signup recusou o endereço fictício com `email_address_invalid`. Não foi validada entrega de mensagens. |

Esses grupos têm alcances diferentes e podem se sobrepor. Não são uma nova
execução dos 106 cenários históricos, nem substituem a planilha de homologação.

### O que as checagens de acesso demonstraram

- Cada identidade autenticada lê apenas seu estado e seu perfil.
- Cada dono cria seu estado e perfil; a alteração do próprio perfil funciona.
- Inserções usando o identificador do outro dono são recusadas.
- Tentativas de atualizar registros do outro dono não afetam linhas.
- A troca do proprietário do próprio registro é recusada por `WITH CHECK`.
- No esquema novo, exclusão e `TRUNCATE` não são concedidos a `authenticated`.
- Anônimos não leem as tabelas privadas nem executam a gravação privada.
- A gravação válida incrementa a revisão; uma revisão antiga devolve HTTP 409/PT409.
- O catálogo público não retorna clientes, finanças ou custo interno do serviço.
- Em cada negócio, duas chamadas concorrentes para o mesmo horário resultaram
  em uma reserva aceita e uma rejeitada. O horário ocupado saiu da disponibilidade.
- Reserva, cliente e conta do profissional ficaram corretamente vinculados.

### Navegador e fixture T104

Playwright Python `1.62.0`, Chromium Headless Shell `151.0.7922.34`.
Os testes de celular usaram os HTMLs da branch, servidor local `serve.py` e
`config.local.js` não versionado apontando exclusivamente para o projeto QA.

O Chromium deste ambiente não confiou na CA do proxy. O runner usou o modo
opcional `MEURITMO_QA_TLS_BRIDGE=1`: as requisições HTTPS foram encaminhadas por
urllib, com validação TLS e proxy herdado, à CDN oficial e ao Supabase QA reais.
Não foram usados `ignore_https_errors`, respostas fictícias ou Auth simulado
nessa verificação. Esse modo não verifica a confiança de certificados do navegador.

A fixture histórica T104 usa seu próprio backend simulado e versão de ensaio
0.10.21; não mede capacidade ou desempenho da produção 0.10.25. As medições de
navegação desta rodada foram de 29 a 253 ms, com carregamentos de 322 e 400 ms.
As duas abas exibiram R$ 500.000,00 e nenhum erro JavaScript.

## Como repetir

### Testes sem conexão com banco remoto

```sh
npm ci
npm test
```

O npm executa os 23 testes recuperados e depois as 16 checagens PGlite.
O novo `tests/check-schema.mjs` difere do verificador histórico: ele não repara
SQL em memória e falha se o arquivo entregue não puder ser instalado como está.

### Integração hospedada

`tests/check-supabase-qa.mjs` aceita somente o hostname do projeto QA acima.
Não pode apontar para produção. Exige duas contas fictícias confirmadas e novas,
sem estado nem perfil prévios. Não reutilizar as contas desta rodada: o script
cria dados e verifica o primeiro revisionamento.

Fora do clone, prepare arquivos privados com acesso restrito:

- Conexão: `{ "url": "https://qcanceyfwzezvsoimvlc.supabase.co", "key": "CHAVE_PUBLICA_DO_QA" }`.
- Contas: array de dois objetos com `id`, `email`, `password` e `slug`.
  O slug deve ser `agenda-` seguido de 16 dígitos hexadecimais únicos.

Não versionar esses arquivos, senhas ou tokens. Não usar chave `service_role`.

```sh
MEURITMO_QA_CONNECTION_FILE=/caminho/privado/conexao.json \
MEURITMO_QA_ACCOUNTS_FILE=/caminho/privado/contas.json \
MEURITMO_QA_BROWSER_FILE=/caminho/privado/sessoes.json \
npm run test:supabase:qa
```

No ambiente gerenciado desta rodada, Node também usou `NODE_USE_ENV_PROXY=1`.
O arquivo opcional de sessões é privado e permite o smoke test de navegador.

Para o navegador, instale `tests/requirements-browser.txt`, instale Chromium com
Playwright, configure `config.local.js` com o projeto QA e execute `python3 serve.py`.
Depois, com `MEURITMO_QA_BROWSER_FILE` apontando para o arquivo privado:

```sh
python tests/browser-qa.py
```

Esse runner exige frontend em loopback e cria novas reservas fictícias. Não é a
suíte Playwright original dos 106 cenários, cujos fontes continuam ausentes.

Na preparação da repetição, uma fixture de disponibilidade em formato legado
foi migrada pelo frontend para o expediente padrão, sem domingo. Isso deixou
o smoke test sem horário no dia escolhido. A fixture foi corrigida para o formato
atual (`mode: 'custom'`, com `days` em array), sem mudança no aplicativo. Também
foi confirmado que reutilizar contas já inicializadas causa conflito na criação
do estado; por isso o runner exige contas novas. A rodada final usa a fixture
atual e novas contas.

## Diagnósticos e pendências

O Security Advisor do projeto QA informou os avisos de execução das três RPCs
públicas `SECURITY DEFINER` por `anon` e `authenticated`. A exposição de catálogo,
horários e reserva é intencional; os testes acima exercitaram essas interfaces.
Isso não elimina os demais achados da auditoria de segurança.

- [Aviso para execução anônima](https://supabase.com/docs/guides/database/database-linter?lint=0028_anon_security_definer_function_executable).
- [Aviso para execução autenticada](https://supabase.com/docs/guides/database/database-linter?lint=0029_authenticated_security_definer_function_executable).

Continuam pendentes: cadastro/entrega de e-mail externo, recuperação de senha,
restauração de backup real e os demais achados da auditoria, incluindo a logo.
O Storage histórico não foi recriado: a versão 0.10.25 usa a logo no estado JSON
e esta mudança se limita às seis políticas das tabelas de aplicação.

A primeira tentativa local com Docker falhou por falta de espaço ao extrair a
imagem PostgreSQL e, depois, por limite de download. Não foi contada como validação
Supabase. A validação hospedada posterior, descrita acima, foi executada com sucesso.

A branch deve ser revisada antes de incorporar em `main`. Não houve deploy,
promoção de produção nem aplicação deste esquema no banco real do piloto.
