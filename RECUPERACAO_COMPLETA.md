# Ensaio de recuperação do MeuRitmo QA

## Atualização de 23/11/2026 — ensaio de restauração QA aprovado

Origem: MeuRitmo QA RLS (`qcanceyfwzezvsoimvlc`). Destino vazio separado: MeuRitmo – Restauração QA (`mrxgnfjyfmpzjjrytmtd`), criado com autorização e cotação de US$ 0/mês. PostgreSQL 17. O esquema revisado do MeuRitmo foi preparado no destino antes da importação.

- O proprietário exportou o banco no Windows. O arquivo ficou no computador dele, com índice e integridade SHA-256 conferidos na importação.
- O PowerShell restaurou em uma transação os dados das cinco tabelas do escopo. Origem e destino tinham 9 usuários, 9 identidades, 9 estados do aplicativo, 9 perfis e 16 registros de controle de reservas. A comparação agregada confirmou correspondência dos estados, perfis, IDs de usuários, vínculos de identidade e controles de reservas. Zero estados ou perfis sem titular e seis políticas do app no destino.
- O proprietário autenticou uma conta restaurada com a senha do aplicativo e o teste retornou que viu somente o próprio estado e perfil. O log do destino confirmou login HTTP 200 e encerramento da sessão HTTP 204. O primeiro teste retornou credenciais inválidas, e a confirmação veio em execução posterior. Nenhuma senha ou e-mail foi registrada neste documento.
- O ensaio cobre recuperação de registros e login com senha no ambiente separado. A exportação excluiu sessões e tokens transitórios. O QA tinha zero objetos em Storage no inventário consultado. Configurações de plataforma, e-mails e segredos exigem procedimento próprio. Nenhum app foi publicado apontando para o destino restaurado.
- Produção ficou fora do ensaio. O cadastro externo e o fluxo funcional em homologação passaram depois da recuperação. Ver [resultado da etapa 1](docs/VALIDACAO_ETAPA_1_PILOTO.md).

As seções abaixo são o registro histórico da pré-verificação de 07/11/2026.

Data: 7 de novembro de 2026. Origem de ensaio: apenas QA `qcanceyfwzezvsoimvlc`. Produção não alterada.

## Verificado

- Inventário somente de contagens: 7 usuários Auth, 7 estados, 7 perfis, 0 buckets e 0 objetos Storage. Nenhum hash de senha, token, credencial ou dado pessoal foi exportado nesta inspeção.
- As três RPCs públicas privilegiadas correspondem ao catálogo, horários e reserva do aplicativo.
- O ambiente de execução não tem secrets nem identidades de saída configurados. Não há uma conexão de banco disponível para pg_dump/psql.
- A conexão Supabase disponível permite SQL e gerenciamento limitado de projetos, mas não oferece operação de backup lógico integral ou restauração de backup. `restore_project` não deve ser confundido com restauração de um dump: pode se referir à reativação de projeto pausado.
- CLI instalado é 2.75.0. A ajuda dessa versão usa `db dump --db-url`; exemplos atuais dos documentos podem usar sintaxe diferente. Deve-se seguir a ajuda da versão efetivamente instalada ou atualizar e repetir a descoberta.

## Por que não está concluído

Falta fornecer a conexão de banco por um canal de segredo do ambiente e preparar um destino Supabase separado ou uma instalação local compatível. A conexão de frontend/publicável não substitui a senha PostgreSQL. Não se deve pedir senha ou token pelo chat. Acesso SQL via integração não é equivalente a dispor de credenciais de pg_dump.

O plano Free recomenda exportação manual. Backup automático diário gerenciado está documentado para planos pagos. Não foi adquirido plano, branch ou projeto cobrado.

## Execução quando a conexão segura estiver disponível

1. Usar o QA como origem e um destino vazio separado. Não restaurar sobre o QA ativo nem sobre produção. Confirmar espaço e versões compatíveis do PostgreSQL/Supabase.
2. Exportar roles, esquema e dados com a CLI/pg_dump seguindo a documentação e ajuda da versão instalada. Incluir usuários/identidades Auth, objetos customizados em auth/storage, histórico de migrações e o schema privado. Conferir o conteúdo real dos dumps; não assumir que todos os schemas foram incluídos pelo comando padrão.
3. Guardar dumps fora de Git e de artefatos públicos, com acesso restrito e criptografia. Eles podem conter hashes de senha e dados pessoais. Gerar checksums; nunca registrar o conteúdo em logs.
4. Inventariar também configurações Auth, URLs permitidas, SMTP, templates, secrets, Edge Functions e Storage. Dump do banco não transporta toda a configuração da plataforma e não inclui o conteúdo dos arquivos Storage. Neste QA há zero objetos, mas isso não prova que produção também esteja vazia.
5. Verificar uso de Vault/criptografia antes de migrar chaves raiz. Não exportar segredos descriptografados nem sobrescrever chaves de um projeto existente.
6. Restaurar roles, esquema e dados em destino vazio com transação e parada ao primeiro erro. Conferir migrações, políticas, grants, funções, publicações e ajustes de schemas gerenciados.
7. No destino de ensaio, configurar URLs/SMTP de teste. Confirmar contagens e conteúdo, login de conta fictícia restaurada, identidade preservada, isolamento entre contas, reserva pública, revisão de gravação e recuperação de senha. Não enviar notificações automáticas indevidas.
8. Registrar duração e ponto temporal da exportação. Uma cópia guardada apenas no workspace temporário não constitui backup externo durável. Definir armazenamento externo, retenção, frequência e ensaio periódico.

## Resultado histórico de 07/11/2026

Pré-verificação concluída. Exportação integral e restauração completas **não executadas e não aprovadas** por falta de conexão segura e destino preparado. O ensaio anterior dos dados de duas contas em PGlite continua válido somente no seu escopo limitado.

## Documentação consultada

- https://supabase.com/docs/guides/platform/backups
- https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore
- https://supabase.com/changelog
