# Preparação da liberação — 16/11/2026

## Autorização e escopo
Giovanni pediu instalar o necessário e avançar nas próximas etapas. Instalação isolada do aplicativo; produção e banco do piloto preservados. Não houve compra ou publicação de código novo.

## Skills instaladas
CLI skills@1.9.0. Diretório desta execução: /workspace/work/meuritmo-skills/.agents/skills/.
- email-best-practices: resend/email-best-practices, commit cf5438cf10970d715dd204de721ffc89869d8f6d, versão declarada 1.0.2.
- webapp-testing: anthropics/skills, commit e4bb5d960d87126ff3b3a8af1a104b7db67560ba.
Manifesto com proveniência e SHA-256 em ferramentas/skills/installation-manifest.json. Fontes disponíveis nos respectivos repositórios; a instalação é local ao ambiente, não promessa de ativação automática em qualquer novo chat.

Comandos utilizados, em pasta separada do aplicativo:
```sh
npx --yes skills@1.9.0 add resend/email-best-practices --agent codex --yes
npx --yes skills@1.9.0 add anthropics/skills --skill webapp-testing --agent codex --yes
```
Esses comandos acompanham a revisão corrente dos repositórios; comparar os commits com o manifesto ao reproduzir. Não instalar dependências dessas skills no frontend ou publicar .agents na Vercel.

## Verificações realizadas
- Releitura de RECUPERACAO_COMPLETA.md e memoria/PROXIMAS_ACOES.md.
- Ambiente sem conexão PostgreSQL/secrets configurados. psql/pg_dump ausentes no PATH; Docker disponível, versão 29.9.2. Não foi criado destino nem exportado dump.
- Vercel QA READY em dpl_FHuor5G2DENpQnPfcJp9uURyQvqE; piloto READY em dpl_2QS9RotgpZRC3LRYL4YkX4edh6yF, o mesmo registrado anteriormente.
- Supabase informou QA e piloto INACTIVE. Solicitada retomada somente do QA qcanceyfwzezvsoimvlc; serviço aceitou e passou a COMING_UP. Piloto aecaolbmghqsjxzzhrml mantido inativo. Não confundir restore_project (retomar projeto) com restaurar dados de backup.
- Consulta de contagens ao QA durante a inicialização falhou com Database is possibly not accessible at the moment; não há inventário atualizado nem teste real de banco concluído nesta etapa.
- PRs #4 despesas, #5 documentação e #6 consultorias continuam em rascunho; #6 tem como base a branch de #4. Não mesclar main ou publicar produção por inferência.
- npm test: 23 regressões + 16 esquema/RLS + 4 imagem + 20 segurança SQL passaram, além da conferência de hashes CSP. Bancos locais/simulados; não são 106 testes históricos.
- Teste browser-consultorias.py passou: três opções, mensagens com nomes e fallback, preço apenas nos cartões, links WhatsApp, layout 320/390/1200px e ausência de gravações/envios externos. Esse ensaio não confirma login remoto, e-mail ou backup.
- Proprietário já confirmou funcionamento das mensagens com e sem nome/negócio; atualizar pendência antiga que ainda pedia esse aceite.

## Revisão de e-mails com a nova skill
Inspecionado apenas o modelo recovery.html versionado; não foi comparado ao template atualmente salvo no Supabase. Assunto e ação são claros, link ConfirmationURL preservado, parágrafos e botão existentes. Melhorias possíveis: título/preheader, tamanho de texto explícito e remover frase de marketing do rodapé. Ainda não aplicadas, preservando o modelo aprovado.
Não há evidência de falha SPF/DKIM/DMARC nem causa comprovada de spam. Precisamos dos cabeçalhos de mensagem externa e configuração real do remetente, sem segredo SMTP. Gmail pessoal não permite ao proprietário alterar DNS de gmail.com. Não copiar registros de um domínio próprio para gmail.com.
As recomendações genéricas de volume/aquecimento e List-Unsubscribe da skill não devem ser aplicadas indiscriminadamente às mensagens transacionais deste piloto. Não desligar confirmação de conta ou reduzir proteção para contornar spam.
Não foram enviados e-mails, mensagens a terceiros ou links de recuperação para serviços de diagnóstico.

## Próximos passos concretos
1. Confirmar QA ACTIVE_HEALTHY e repetir inventário somente de contagens; não reativar produção automaticamente.
2. Configurar conexão PostgreSQL QA em um canal de segredo do ambiente e preparar destino local Supabase compatível. Nunca solicitar senha/token no chat nem registrar URI completa em Git.
3. Exportar/restaurar integralmente conforme RECUPERACAO_COMPLETA.md, conferir Auth/esquema/dados/isolamento e preparar armazenamento externo durável. Pasta temporária não é backup.
4. Receber cabeçalhos da mensagem que caiu em spam, diagnosticar antes de mudar remetente/modelo.
5. Consolidar PRs e liberação somente após backup comprovado e revisão do destino.

Documentos oficiais consultados: https://supabase.com/changelog.md , https://supabase.com/docs/guides/platform/backups e https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore .
