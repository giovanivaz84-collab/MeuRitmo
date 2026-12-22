# Reconciliação SQL do núcleo MeuRitmo — 22/12/2026

**Sem aplicação em bancos existentes.** A conferência de produção foi exclusivamente de leitura
de metadados PostgreSQL e dos dois scripts públicos históricos. Nenhuma consulta a registros
de clientes/usuários, nenhuma exportação de dados privados, nenhuma alteração de ACL, schema,
migração ou deploy em produção ou no QA.

## Fontes confirmadas

- O núcleo em produção possui 3 tabelas (estados, perfis públicos e contador privado de reservas),
  10 constraints, 4 índices, 6 políticas RLS e 6 funções (4 RPCs e 2 auxiliares privadas).
  A estrutura das tabelas, índices e políticas RLS coincide com o esquema anterior.
- O catálogo ampliado e confirmação manual de dezembro são da branch
  `feature/pagina-publica-profissional`, commit `cb2b93f271768dd58f69fff314ec5251fbdbb1b1`.
  As duas funções dessa branch coincidem com as definições vigentes em produção.
- A tabela de migrações em produção confirmou o conteúdo exato destas versões:
  - `20261212142335_public_page_professional_catalog.sql` — blob Git
    `434ae207110bee3cdd96e16354c688c46eaa4f83` (catálogo ampliado).
  - `20261212153808_manual_confirmation_public_bookings.sql` — blob Git
    `b9382c089e9167283b3350aacfd74d4ce249d54e` (confirmação manual).
  As duas foram recuperadas sem editar o conteúdo histórico. A ordem é importante.
- O hardening de novembro tem conteúdos **iguais** em produção e no histórico do QA:
  MD5 `945a91b32966f5ed6a8afa496854d435`. Produção usa versão
  `20261126113759_security_hardening`; o arquivo original do QA
  `20261107033933_security_hardening.sql` tem blob Git
  `2dbabbbfd7cd6a7dbba4a5500debad5fdf2e59ed` e permanece intacto.
  Não se acrescentou uma segunda cópia da mesma migração, pois ela contém CREATE TABLE e
  sua repetição pode falhar ou interferir na implantação.
- A migração nova de auditoria mantém exatamente o arquivo aprovado no PR #12,
  `20261222132132_audit_catalog_duration_phone.sql`, blob Git
  `2d16961e02f8e2e65d713eb8b1e73809e7301031`.
  Sua técnica de alteração de dois predicados, com validação e falha atômica em caso de
  divergência, preserva a definição instalada, confirmação manual, catálogo e ACL.

## Esquema de instalação nova

`db/schema.sql` **é somente para um projeto Supabase novo, executado como postgres**.
As seis definições foram comparadas a `pg_get_functiondef` de produção, com diferenças
intencionais exclusivamente nos dois predicados do PR #12:
1. telefone legado com máscara no limite de quatro agendamentos/dia;
2. duração do catálogo múltipla de 15, dentro da faixa existente de 15–240 minutos.

Verificado: as demais linhas das seis funções são idênticas às definições reais.
Confirmação permanece exclusivamente manual; preço, duração, categoria, descrição,
foto, prioridade, preço a partir de, capa, paleta e ordenação de categorias são preservados.

As ACL observadas em produção foram explicitadas no esquema **novo** para não depender
de privilégios padrão variáveis da plataforma:

- `anon`: executa apenas catálogo, slots e reserva; sem leitura das tabelas privadas.
- `authenticated`: SELECT/INSERT/UPDATE nas duas tabelas públicas com RLS por proprietário;
  também possui MAINTAIN na produção (PostgreSQL 17). Isso foi reproduzido no esquema novo
  para equivalência de ACL, não adicionado a nenhum ambiente existente. Recomenda-se
  avaliar separadamente a remoção de MAINTAIN, privilégio existente porém desnecessário
  ao app; não faz parte destes ajustes.
- `service_role`: privilégios de tabela observados e execução das quatro RPCs públicas;
  nenhum grant explícito no schema/contador/funções privados. Não usar essa credencial
  no cliente. As seis políticas RLS permanecem as mesmas.

## Painel privado: não reconstruído

O painel administrativo é um componente separado. Há um trigger de produção
`mr_pilot_capture_action` na tabela de estados que invoca
`mr_pilot_admin.capture_action()`. Ele não foi copiado para um esquema novo por não haver
fonte de implantação completa verificada: a branch
`feat/painel-privado-piloto` (commit `e5845fc1e8b38b22f268e1797764ab04d93b18a4`)
contém um SQL de 4.993 caracteres, enquanto o ledger da produção registra
`20261202200129_private_pilot_owner_dashboard` com 5.220 caracteres e checksum diferente.
Nenhum identificador de proprietário, dado privado ou conteúdo dessa migração privada
foi exportado. Painel atual, trigger e dados permanecem intactos; auditar a implantação
privada separadamente antes de replicá-la em um novo ambiente.

## Validação reproduzível (somente banco isolado)

`npm ci` para obter PGlite e, depois:
- `node tests/check-schema.mjs`: 16/16 verificações de schema/RLS com Auth simulado.
- `node tests/security-schema.mjs`: 43/43 verificações SQL, incluindo instalação nova,
  upgrade histórico pré-dezembro, upgrade pelas duas migrações reais de dezembro,
  paridade de ACL do núcleo, rejeição de drift, idempotência, logo/foto/capa,
  confirmação manual e metadados ampliados, grade válida e telefone legado.
- Comparação adicional de todas as seis funções instaladas em PGlite com as definições
  reais obtidas em leitura, ajustadas apenas pelos dois predicados: 6/6 idênticas.

O arquivo `db/rollback-security-hardening.sql` é um rollback **histórico** preservado
para testes históricos, não indicado para produção atual: ele pode retirar as regras de
segurança e catálogo de dezembro. O rollback de uma futura implantação deve restaurar
somente as definições imediatamente anteriores, coletadas e auditadas previamente.

## Implantação futura — não autorizada agora

1. Backup completo e restauração validada em ambiente separado.
2. Conferir histórico de migrações de QA e produção individualmente. Várias versões mais
   antigas de produção não possuem arquivo fonte neste checkout, e o hardening tem
   IDs distintos com conteúdo idêntico. **Não executar `supabase db push` automático**,
   não reescrever o ledger e não executar `db/schema.sql` sobre nenhum banco existente.
3. QA: revisar e aplicar somente as migrações realmente faltantes e aprovadas, preservando
   a ordem do catálogo e confirmação manual de dezembro antes da correção da auditoria.
   Executar testes reais de integração, login/recuperação, catálogo público e reserva,
   contas e resultados. Nenhum destes testes remotos foi executado nesta reconciliação.
4. Produção: as duas migrações públicas de dezembro e o hardening já constam no ledger;
   não repetir. Se houver aprovação específica depois de todos os testes, aplicar apenas
   a nova migração da auditoria sobre as definições verificadas, sem recriação do esquema.
5. O painel privado, o template de e-mail, teste externo e publicação final exigem
   tratamento e aprovação próprios.
