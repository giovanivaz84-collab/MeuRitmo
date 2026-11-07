# Entrega técnica do MeuRitmo

## 1. Base para continuar

Use a branch `main` do [repositório privado](https://github.com/giovanivaz84-collab/MeuRitmo) como base. Antes de conectar um deploy de produção, abra uma branch de correção para o esquema SQL e valide em um Supabase separado.

| Origem | Versão | Identificador verificado |
|---|---|---|
| [Vercel · produção](https://meuritmo-piloto.vercel.app) | 0.10.25 | `dpl_2QS9RotgpZRC3LRYL4YkX4edh6yF`, READY, alias de produção ativo. A consulta não retornou vínculo com um commit Git. |
| [GitHub · main](https://github.com/giovanivaz84-collab/MeuRitmo/commit/3ed613d552fedeac6d9f706f939b0a3ada72bbb4) | 0.10.25 | `3ed613d552fedeac6d9f706f939b0a3ada72bbb4`. Os hashes dos 11 arquivos entregues batem com os blobs atuais consultados no GitHub. |
| T104/T105 | 0.10.21 de ensaio | Ambiente isolado. T105 também usou 0.10.20. |

**A versão funcional mais recente é 0.10.25 nas duas origens.** O GitHub é a entrega posterior para manutenção. A comparação dos arquivos publicados foi feita com o conteúdo HTTP da produção e o inventário do deploy.

- `mr-core.js` e `assets/meuritmo-logo.png` são idênticos byte a byte.
- `index.html` e `agenda/index.html` no GitHub carregam `/config.local.js`, obtêm a URL e a chave pública de `window.MEURITMO_CONFIG` e exibem um aviso se a configuração estiver ausente. Na produção os valores estão embutidos nos HTMLs. Há também uma diferença de espaço em branco em `index.html`. O diff não mostrou outras mudanças nos fluxos.
- A Vercel lista cinco arquivos de fonte, incluindo `vercel.json`, que encaminha `/agenda/:id` para `/agenda/index.html`. A entrega GitHub inclui também documentação, SQL e ferramentas locais.
- O repositório e a publicação foram inspecionados sem sobrescrever código, publicar novo deploy ou executar migração no banco real.

## 2. Arquivos entregues e componentes externos

| Caminho no GitHub | Papel |
|---|---|
| `index.html` | Aplicativo privado e lógica de interface. |
| `agenda/index.html` | Agenda pública. |
| `mr-core.js` | Regras compartilhadas de finanças e reconciliação. |
| `assets/meuritmo-logo.png` | Identidade visual. |
| `db/schema.sql` | Esquema reconstruído de produção. Requer a correção da seção 6. |
| `config.example.js` e `.gitignore` | Modelo vazio e exclusão da configuração local e arquivos .env. |
| `serve.py` | Servidor HTTP local com rota da agenda pública. |
| `vercel.json` | Rewrite da agenda pública. |
| `README.md` e `STATUS.md` | Instruções e situação registrada na entrega inicial. |

O frontend usa **Supabase JS 2.89.0 via CDN**, Supabase Auth, PostgREST e funções PostgreSQL. O inventário do deploy não contém servidor Node.js, rotas `api/`, pacote npm ou funções Vercel de autoria do app. O Supabase também retornou zero Edge Functions. Node foi usado em testes. `serve.py` é apenas o servidor estático local.

O histórico remoto do Supabase registra cinco migrações que ainda não estão versionadas individualmente no GitHub:

| Versão | Nome |
|---|---|
| 20261105020718 | `meuritmo_auth_private_state_public_identity` |
| 20261105020832 | `meuritmo_atomic_owner_state_updates` |
| 20261105045552 | `meuritmo_0104_secure_public_booking` |
| 20261105142515 | `state_conflict_http409_0108` |
| 20261106154414 | `meuritmo_01023_nonblocking_reschedule_proposals` |

Há SQL histórico da mudança PT409 e da sua reversão no ZIP 0.10.8. O histórico acima foi confirmado por metadados. O SQL original das demais migrações não foi incorporado à entrega. Também não foi encontrada automação de CI/deploy no conjunto entregue.

## 3. Homologação, critérios e evidências

Fonte consolidada: [MeuRitmo_Guia_Homologacao_v1.xlsx](https://chatgpt.com/library?file_id=libfile_f26018f6f9548191b92e3d45496acc8f&account_id=personal), revisão 39.

| Aba | Conteúdo e critério |
|---|---|
| Roteiro | **106 cenários** T001–T106. Cada linha tem ação prática, resultado esperado, tipo de evidência, status, prioridade e histórico de execução/reteste. Resultado consolidado: **92 aprovados em produção**, **13 aprovados localmente**, **1 fora do piloto**. T069, estorno parcial, foi adiado pelo proprietário. |
| Automatizados | **48 verificações registradas**: UI-01–19 (interface simulada), BD-01–13 (regras no Supabase), PUB-01–11 (agenda pública simulada), SEC-01–05 (banco/segurança). **47 passaram e 1 falhou** na rodada registrada. PUB-09 preserva a falha original. O reteste funcional que confirma a correção está em T106/BUG-001. |
| Falhas | **16 registros**, BUG-001 a BUG-016. Consultar reprodução, impacto, evidência, situação e versão corrigida. |
| Oraculos, Movimentos, Persona, Servicos e Clientes | Massa fictícia, valores esperados e critérios para conferir caixa, vendas, custos, resultados e agenda. |
| Painel | Acompanhamento das rodadas. Para a contagem final, use os estados das linhas de Roteiro. |

As duas abas representam cenários e verificações de naturezas diferentes e podem se sobrepor. **Não somar 106 e 48 como testes únicos.** “Passou - produção” e “Passou - local” classificam o ambiente, não a modalidade. A coluna “Tipo de evidência” e o relato de cada T são a referência por cenário. A planilha não fornece uma classificação binária confiável para todos os T, pois vários combinam etapas manuais, consultas e simulações.

- **Manuais e assistidos** — cadastro, login, navegação e fluxos reais via navegador Work ou celular. Exemplos: T001 (login), T097 (perda/retorno da rede no celular), T102 (larguras móveis) e T106 (duas páginas disputando horário). As capturas da rodada estão em `outputs/homologacao/` no workspace desta conversa, incluindo `retest-concorrencia.png`, `retest-falha.png` e `roteiro-final.png`. São evidências históricas, não fazem parte do repositório.
- **Automatizados** — IDs UI/BD/PUB/SEC da aba Automatizados e suíte Node separada. T099 e T100 também registram verificações de permissões no banco com papéis autenticado/anônimo.
- **Mistos ou isolados** — T103 combina teclado, verificações de interface e aprovação manual em zoom de 200%. T104 usou 10.000 atendimentos, 1.000 clientes e 100 serviços fictícios, duas abas com integração simulada e uma consulta separada de disponibilidade. Faixa observada na navegação isolada: 49–776 ms. Não mede capacidade de produção. T105 alternou 0.10.21 → 0.10.20 → 0.10.21 via HTTP com SQLite fictício, preservando o estado. Não comprova restauração do Supabase.

Relatórios históricos adicionais: [auditoria da Visão v0.8.4](https://chatgpt.com/library?file_id=libfile_fb4465ed3c6c819189a61267cb208c80&account_id=personal) e [auditoria de lógica v0.9.14](https://chatgpt.com/library?file_id=libfile_0e497a72124c8191a72488f32a3d2f96&account_id=personal). São avaliações de versões anteriores.

## 4. Como repetir os testes disponíveis

[MeuRitmo_QA_Entrega.zip](MeuRitmo_QA_Entrega.zip) contém os scripts recuperados e adaptados, a fixture T104 e o verificador do esquema.

### Node, regressão funcional

- A suíte original da 0.10.20 fica em `v0.10.20/tests/regression.cjs` no [ZIP 0.10.20](https://chatgpt.com/library?file_id=libfile_5c19ac130e388191826ea77bbeffef19&account_id=personal). Extraia o ZIP e rode `node --test v0.10.20/tests/regression.cjs`. Usa apenas módulos nativos. Verificado com Node **24.22.1**, **23/23**.
- Na 0.10.25 o script histórico sem adaptação deu **22/23**. A fixture não tinha `db.proposals`, agora lido pela Visão. A cópia adaptada acrescenta `proposals: []` à fixture. Copie `tests/regression-0.10.25.cjs` do pacote QA para `tests/` na raiz do clone e rode `node --test tests/regression-0.10.25.cjs`. Resultado verificado **23/23**, sem modificar código do aplicativo.
- Cobre prazos de crédito, vencimentos, pagamentos parciais, devolução, crédito de cliente, conflito PT409 e preservação de rascunho, entre outras regras. É teste de lógica e integração simulada, não suíte E2E.

### Chromium, Playwright e ensaio T104

- Foram localizados registros de Chromium/Playwright na homologação e em auditorias antigas. **Não foram localizados** os arquivos originais `*.spec.*`, `playwright.config.*`, manifesto/lockfile ou versão exata do runner. As 48 verificações registradas não são uma suíte disponível para rodar com um comando.
- O pacote QA inclui `t104/index.html`, `mr-core.js` e `qa-fixture.js` do ensaio. As referências ao projeto real foram substituídas por configuração fictícia. Execute `python3 -m http.server 8001 --bind 127.0.0.1 --directory t104` a partir da raiz do pacote. Abra duas abas em `http://127.0.0.1:8001`, navegue por Clientes, Serviços, Dinheiro, Resultados e Agenda e confira `#qa-metrics` e o total de R$ 500.000. O mock usa dados fictícios e não mede a infraestrutura.
- Para reconstruir a automação em um diretório de QA, use Node, `npm install --save-dev @playwright/test` e `npx playwright install chromium`. Transcreva passos e oráculos da planilha para novos specs e fixe a versão no lockfile quando a nova suíte estiver montada. Faça primeiro as simulações em ambiente isolado.
- Para reteste manual com autenticação real, use um Supabase de teste corrigido, duas contas e serviços fictícios. Exercite os critérios e registre versão, ambiente, resultado e evidência por ID.

## 5. Regras de produto a preservar

- **Visão** — central de trabalho. Atendimento atual e próximos compromissos em destaque. Horário encerrado sem desfecho vira pendência, sem marcar falta automaticamente.
- **Agenda** — edição e bloqueio privados, almoço sugerido conforme disponibilidade, proteção contra conflitos e propostas de reagendamento que não travam o horário novo enquanto aguardam resposta. O link público é permanente por negócio, com confirmação conforme o serviço. O cliente recebe mensagem se outra reserva ocupar o horário antes dele.
- **Finanças** — venda realizada, dinheiro recebido e resultado estimado são conceitos separados. Repasse de cartão usa prazo em dias corridos de Meu Negócio, com padrão de 30 dias, e entra no caixa na data prevista sem confirmação manual. Saldo do cliente precisa de vencimento escolhido ou padrão de 30 dias corridos da execução. Preservar a distinção entre dívida do cliente e repasse da operadora.
- **Cancelamento e falta** — preservar tratamento de adiantamento, devolução integral ou crédito ao cliente. O crédito acompanha o identificador do cliente. Estorno parcial fica fora do piloto.
- **Privacidade e sincronização** — acesso privado por proprietário, informações mínimas na agenda pública, Pix fora da página pública, revisão de versão na gravação e rascunho preservado em falhas. Em conflito, não sobrescrever silenciosamente alterações concorrentes.
- **Resultados** — manter oráculos financeiros e distinção entre período da venda e do recebimento. Comparação de meses depende da consistência dos dados registrados e de mês encerrado. Preservar acessibilidade em zoom de 200%.

## 6. Recriar um banco vazio

**O SQL entregue hoje não instala como está.** As seis políticas de RLS de `public` têm `to` sem papel. O PostgreSQL devolveu `42601`. Na produção, as seis políticas aplicam-se a `authenticated`.

1. Em uma branch, troque, nas seis declarações `CREATE POLICY`, `to  using` por `to authenticated using` e `to  with check` por `to authenticated with check`. Não execute o arquivo integral em produção. É um esquema inicial para banco vazio.
2. O SQL cria as duas tabelas de aplicação, referências a `auth.users`, RLS, permissões autenticadas, a função privada `mr_slot_open`, três RPCs públicos de agenda e `meu_ritmo_save_state`. Depende de um ambiente Supabase, que já fornece os papéis e o esquema Auth.
3. Em PostgreSQL isolado **PGlite 0.5.15** com Auth simulado, a correção criou as seis políticas. Verifiquei leitura exclusiva da própria conta, gravação autenticada, conflito PT409, bloqueio de leitura anônima e catálogo vazio para perfil inexistente. O script `tests/check-schema.mjs` repete essa checagem. Em um diretório temporário, copie o script, instale `npm install --no-save @electric-sql/pglite@0.5.15` e execute `node check-schema.mjs /caminho/do/clone/db/schema.sql` com o SQL original. Ele testa o original e aplica a correção em memória.
4. **Storage de produção ausente no SQL.** Existe um bucket privado `meuritmo-logos`, limite de 3 MiB, MIME JPEG/PNG/WebP, zero objetos na inspeção e quatro políticas para SELECT/INSERT/UPDATE/DELETE em `storage.objects`. Todas limitam `bucket_id` ao bucket e o primeiro segmento do caminho a `auth.uid()::text`. Para paridade, crie o bucket em Storage e restaure essas políticas para `authenticated`, com USING para leitura/remoção, WITH CHECK para inserção e ambos para atualização. A 0.10.25 inspecionada usa `settings.logoData` no estado JSON, sem chamada ao Storage para logo.
5. Ainda falta aplicar o esquema corrigido num **Supabase novo real** e validar Auth, PostgREST, reservas concorrentes e isolamento de escrita/leitura. Configure separadamente URL do site, redirects, provedor de e-mail, SMTP e limites. A prova em PGlite não cobre essas integrações gerenciadas.

## 7. Publicação e recuperação

### Publicação

1. Clone o repositório e crie uma branch. Corrija e teste o SQL num Supabase separado. Configure localmente a URL e a chave publishable no `config.local.js` a partir do exemplo. Use `python3 serve.py` e a rota local da agenda. Nunca coloque chave de serviço ou segredo no frontend.
2. Faça um preview Vercel estático. O artefato de publicação precisa incluir `index.html`, `agenda/index.html`, `mr-core.js`, `assets/`, `vercel.json` e o `config.local.js` gerado fora do Git para o ambiente correspondente. Se automatizar a partir do Git, gere esse arquivo no build com variáveis configuradas por ambiente e confirme que o diretório servido contém o resultado. O deploy ativo tem os valores embutidos e não comprova que o deploy via Git está configurado.
3. No preview, confira cadastro, confirmação externa, agenda pública, reserva concorrente, sincronização, navegação móvel e ausência de segredos no artefato. Registre commit, ID do deploy e versão de banco. Promova apenas depois da aprovação. Para o piloto com profissionais, o Vercel Agent indicou Pro antes dos convites. O Supabase está no Free.

### Recuperação de código

- A Vercel pode devolver o tráfego a um deploy anterior elegível. No Hobby, o Instant Rollback alcança o deploy imediatamente anterior. Confira versão, configuração e compatibilidade com o banco antes de reatribuir produção. Após a troca, teste login, sincronização e agenda. [Documentação de rollback da Vercel](https://vercel.com/docs/instant-rollback)
- Alternativa: recuperar o commit ou pacote histórico em uma branch, revisar diferenças, montar artefato com configuração de ambiente e validar em preview antes de publicar.
- Arquivos encontrados no workspace: ZIPs de código/rollback **0.10.6 e 0.10.8 a 0.10.20**, além do diretório de rollback 0.10.5 e do [pacote GitHub 0.10.25](https://chatgpt.com/library?file_id=libfile_83691814b44881918aebad9af068f98c&account_id=personal). Em 0.10.9 a 0.10.20, confira os diretórios `v<versão>` e `rollback_<versão anterior>` e o `CHANGES.md`. Pacotes históricos podem trazer configuração embutida. Revise antes de compartilhar ou commitar.

### Recuperação de banco

- O rollback da Vercel troca o código servido. Para recuperar registros é necessário um backup do banco e um ensaio de restauração separado.
- O SQL `migrations/rollback_state_conflict.sql` do pacote 0.10.8 troca o erro de conflito da função de gravação de PT409 para 40001. É reversão de função, sem restaurar dados. Verifique compatibilidade com o cliente antes de considerar sua execução.
- Para o Free, mantenha exportações próprias com acesso restrito. Teste restauração em outro ambiente, conferindo schema, registros, Auth, RLS e integridade. Se houver objetos de Storage, trate arquivos e configuração separadamente. [Documentação de backup do Supabase](https://supabase.com/docs/guides/platform/backups)

## 8. Pendências e materiais ausentes

- Corrigir e versionar o schema, recuperar e revisar a cadeia de migrações original, registrar a configuração do Storage e executar smoke tests em Supabase vazio.
- Resolver cadastro externo e recuperação de senha, validar duas agendas públicas com contas distintas e concluir primeiro uso móvel antes de convidar profissionais. O frontend inspecionado não contém chamada para recuperação de senha.
- Verificar recuperação de backup real e definir controle de assinatura, prazo, renovação e preservação de histórico. Medição de carga multiusuário em produção segue em aberto.
- Não encontrados: fonte executável original da suíte Playwright e seus arquivos de configuração, runner original do T105/SQLite, exportação recuperável do banco com dados, e pacotes completos de código/rollback das versões 0.10.21–0.10.24. Existe a fixture isolada da 0.10.21 e há registro das publicações 0.10.22–0.10.24.
- Este documento e o pacote QA foram adicionados ao GitHub após a auditoria. O commit acima identifica a base de código auditada.
