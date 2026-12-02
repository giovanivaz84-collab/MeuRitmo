# Painel privado do piloto do MeuRitmo

Artefato independente. Não alterar o deploy ou a navegação dos participantes.
- Interface: publicar apenas `web/`, com `config.js` derivado do exemplo e contendo somente a chave publicável do projeto correto. Não colocar chaves de serviço, credenciais ou dados reais no repositório.
- Banco: testar `db/analytics.sql` antes de aplicar. A migração não libera usuário algum por padrão. Registrar um único UUID de conta confirmada e verificada na tabela privada `mr_pilot_admin.owner_account`; nunca delegar essa escrita ao navegador. A conta do proprietário fica fora das métricas.
- Os indicadores distinguem conta cadastrada, login e uso. Uso recente exige uma alteração salva em serviços ou agendamentos feita por quem é dono da conta. Uma consulta somente de leitura ou uma reserva pública feita por cliente não conta. O painel explicita o começo da janela de rastreamento. Uso histórico só é inferido dos serviços ou agendamentos próprios ainda existentes.
- O painel mostra somente nome do negócio e telefone de contato cadastrados pelo profissional em Meu Negócio; o cadastro não tem campo de nome pessoal. Não expor lista de clientes, endereço, e-mail, serviços ou conteúdo da agenda. Não há envio de mensagem, integração de assinatura ou status de pagamento. Antes de contatar, informar aos participantes como o contato do negócio poderá ser usado para acompanhamento do piloto e respeitar quem não quiser retorno.
- Validar usuário sem login, participante autenticado sem permissão e proprietário; só o último pode receber os dados. Verificar uso recente e tela no celular; não usar dados reais em testes.
- Reversão: desativar a implantação separada e, se necessário, aplicar `db/rollback.sql`, que remove apenas as estruturas do painel.

## Testes locais

Instale `@electric-sql/pglite@0.3.14` e `jsdom@26.1.0` fora dos arquivos publicados e execute `node --test painel-piloto/tests/panel.test.cjs`. Os testes usam PostgreSQL em memória e uma página com interface DOM simulada, sem credenciais ou dados reais.
