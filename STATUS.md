# Status do MeuRitmo — 7 de novembro de 2026

## Versão e ambientes

Base funcional 0.10.25, com correções de segurança e recuperação de senha na versão candidata do PR #2. A incorporação no GitHub não aplica migrações nem configura Auth/SMTP na produção.

Homologação: https://meuritmo-seguranca-qa.vercel.app — Supabase `qcanceyfwzezvsoimvlc`.
Piloto existente: https://meuritmo-piloto.vercel.app — Supabase `aecaolbmghqsjxzzhrml`. Nenhuma atualização dessa entrega foi publicada nele.

## Concluído e validado

- Correção das seis declarações de políticas para `TO authenticated` no instalador; instalação em Supabase QA vazio.
- Isolamento de leitura e gravação entre duas contas, tentativa de troca de dono recusada, gravação com revisão e conflitos, reserva concorrente e vínculo correto de cliente. Testes reais no QA e verificações locais, conforme relatórios.
- Proteção de logos contra injeção, CSP/SRI e cabeçalhos, remoção de privilégios excessivos, limite de reservas públicas por negócio, migração e retorno de RPCs testados em isolamento. Essas proteções estão no QA, ainda não no piloto existente.
- Cadastro/confirmacão/login do proprietário, primeiro acesso privado e vazio, reserva pública/login/logout no navegador móvel.
- SMTP Gmail de testes configurado manualmente. Recuperação de senha com envio, recebimento, link, nova senha e login confirmados pelo proprietário. Modelo em português, botão e controles de mostrar/ocultar aceitos.
- 23 regressões recuperadas, 16 verificações de esquema/RLS, 4 de imagem e 20 de segurança SQL, mais hashes CSP. Isso não é nova execução de todos os 106 cenários históricos.
- Exportação/restauração dos dados de duas contas fictícias em banco PGlite separado; dados/revisões/isolamento preservados. Não cobre Auth gerenciado nem recuperação completa do Supabase.
- Pacote reproduzível, com lista explícita, manifesto SHA-256 e instruções de atualização/retorno. Sem configuração local, senhas ou sessões.

## Itens restantes para abrir o piloto externo

O proprietário relatou que participantes externos receberam e-mail, confirmaram e entraram no aplicativo. Esse teste deixou de ser pendência. Relatou também que as mensagens de duas pessoas foram para spam; a entrega permanece pendente.

1. **Backup completo e recuperação:** faltam conexão segura e destino separado; ver `RECUPERACAO_COMPLETA.md`.
2. **Último ajuste de despesas:** PR #4 em rascunho, publicado apenas no QA. Atualização direta de main foi bloqueada anteriormente pela revisão automática por risco de publicação; não contornar por merge indireto.
3. **Entrega de e-mails:** resolver o spam antes de ampliar convites. Domínio adiado, Gmail usado nos testes; não houve compra ou mudança de plano.
4. **Publicação final:** migração, frontend e configurações Auth/SMTP/URLs/templates no destino correto, com hospedagem adequada e checagem dos fluxos após publicar. Produção permanece intacta.

Treinamento está organizado em `treinamento/README.md` e `treinamento/ATIVIDADES.md`. Proposta de gestão dos assinantes em `docs/GESTAO_ASSINANTES.md`; controle comercial ainda não implementado.

## Limites e decisões preservadas

- Proteção Supabase contra senhas vazadas permanece desativada por disponibilidade de plano; nenhuma compra autorizada foi executada. Cota pública não é CAPTCHA, verificação de telefone ou limite por IP.
- Sem compra de domínio; QA usa vercel.app. Gmail pessoal foi validado para envio do proprietário, sem garantia de volume/entrega a todos os participantes.
- Regras financeiras e de agenda existentes foram preservadas. Crédito segue o prazo cadastrado, padrão 30 dias corridos. Pagamento posterior segue a data escolhida ou o padrão documentado.
- A agenda pública fornece somente dados de agendamento; chave Pix permanece no cadastro privado.
- Fluxos funcionais Visão/Agenda/Clientes/Serviços/Dinheiro/Fechamento/Resultados/Meu Negócio pertencem à base. A revisão de segurança não representa homologação de todos os caminhos de negócio.
- Teste com prazo por negócio, assinatura, bloqueio/consulta e renovação constavam como proposta comercial futura. Não foram implementados nesta entrega de segurança. Exigem definição antes de oferecer assinatura; não devem ser anunciados como disponíveis no piloto de testes.
- Teste histórico T104/T105 usou fixture 0.10.21, não capacidade da versão de produção. Fontes da suíte original completa de 106 cenários não foram recuperados.
