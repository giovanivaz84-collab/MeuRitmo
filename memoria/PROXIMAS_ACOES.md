# Estado e próximas ações

Atualizado em 23/11/2026. Antes de publicar, conferir o estado atual dos PRs e deploys.

## Diagnóstico público para o piloto

Versão 4 aprovada pelo proprietário e liberada para qualquer pessoa com o link em 05/12/2026. A página apresenta oito perguntas, comenta os pontos de atenção nas respostas e mostra exemplos do MeuRitmo com as artes aprovadas dos carrosséis. O botão **Testar grátis** abre o aplicativo oficial. [Diagnóstico MeuRitmo](https://diagnostico-meuritmo.giovani-vaz84.chatgpt.site)

- [x] Verificar acesso anônimo à página, aos arquivos do questionário e às imagens. Conferir resposta HTTP do aplicativo oficial.
- [ ] Giovanni compartilhar o link no Instagram e no status do WhatsApp quando desejar e observar as primeiras respostas e cadastros.

## Piloto no endereço oficial

A versão aprovada foi publicada em [meuritmo-piloto.vercel.app](https://meuritmo-piloto.vercel.app/) e está pronta para o primeiro cadastro. Ver [publicação e ponto de retorno](../docs/PUBLICACAO_PRODUCAO.md).

- [x] Reativar o Supabase oficial, zerar os dados antigos com confirmação do proprietário e aplicar a migração de segurança.
- [x] Publicar o commit aprovado e conferir os arquivos, a conexão e as telas públicas.
- [ ] Confirmar o primeiro cadastro real em produção. Após o acesso, conferir reserva, conclusão e recebimento com uma pessoa, depois ampliar para as dez.
- [ ] Investigar a entrega no spam quando houver cabeçalhos de uma mensagem afetada.

## Piloto funcional em homologação

A etapa 1 passou em 23/11/2026. Os três critérios e a cobertura de cada ensaio estão no [relatório](../docs/VALIDACAO_ETAPA_1_PILOTO.md).

- [x] Exportar e restaurar o backup em ambiente separado e validar login. Ver [ensaio de recuperação](../RECUPERACAO_COMPLETA.md).
- [x] Confirmar o cadastro pelo e-mail recebido por uma pessoa de fora da equipe.
- [x] Validar a reserva pública, a confirmação, a conclusão e a persistência do recebimento em homologação.
- [x] Publicar a versão final de homologação da branch `release/piloto-fechado` (`eb5d0ba`) e repetir o fluxo completo no endereço de testes.
- [ ] Conduzir o piloto fechado e gratuito com contas individuais em homologação. Acompanhar a entrega de e-mails e colher feedback do fluxo.

## Acompanhamentos técnicos
- [ ] Revisar PR #4 de categorias de despesa, atualmente em rascunho. Aprovado no produto e presente no QA; incorporação pendente.
- [x] Publicar as correções aprovadas no endereço oficial. Conferir [publicação em produção](../docs/PUBLICACAO_PRODUCAO.md).
- [ ] Validar entrega de confirmação de cadastro e recuperação no endereço oficial com uma conta nova do piloto.
- [ ] Não declarar validação completa dos 106 testes históricos: recuperar fontes faltantes ou explicitar cobertura disponível.

## Treinamento
- [ ] Giovanni avaliar vídeo 1 Serviços.
- [ ] Revisar vídeo Meu Negócio com Voz 1, aviso de pendências, função do Pix e prazo do cartão.
- [ ] Produzir sequência restante em treinamento/README.md, uma tarefa por vídeo, ritmo aprovado.

## Perto do lançamento — deliberadamente adiado
- [ ] Retomar painel aprovado em PROXIMOS_PASSOS_PAINEL_ADMIN.md.
- [ ] Definir planos/preços finais e operadora; exemplos financeiros não são preços publicados.
- [ ] Implementar cobrança, controle de 14 dias e autorização do proprietário antes de abrir assinaturas.
- [ ] Definir política de retenção/exportação/exclusão e comunicar ao assinante.
- [ ] Integrar dados e eventos reais, conciliar recebíveis e validar antecipação com operadora.

## Forma de trabalhar
Giovanni não é programador e usa principalmente celular. Dar links diretos e passos curtos quando uma ação manual for necessária. Executar autonomamente o que estiver autorizado; perguntar somente por informação/permissão realmente necessária. Não presumir acesso ao computador.
Separar dados fictícios de reais, homologação de produção e aprovação visual de teste técnico.
Após cada entrega, atualizar este documento e o histórico com commit/ambiente/testes, incluindo o que ficou pendente.


## Atualização — 09/11/2026: consultorias
- [x] Implementar as três consultorias aprovadas e os links WhatsApp no QA, commit 002efd3, PR #6.
- [x] Validar navegação/links/layout em fixture sem dados reais e repetir suíte offline/CSP; verificar publicação QA.
- [x] Giovanni confirmou no celular a abertura da conversa e a personalização com/sem nome pessoal e negócio.
- [ ] Planejar incorporação do PR #6 após resolver sua base PR #4, mantendo liberação de produção separada.
Detalhes em HISTORICO.md, seção 10. Cobrança/venda de consultoria combinada via WhatsApp; não há checkout ou agendamento automático.


## Atualização — 16/11/2026: skills e verificação
Duas skills instaladas em pasta isolada; 63 verificações offline, CSP e navegador consultorias passaram. Ver [relatório](../docs/VERIFICACAO_2026-11-16.md) e [manifesto](../ferramentas/skills/installation-manifest.json).
- [x] Instalar email-best-practices e webapp-testing, registrar origens e hashes.
- [x] Conferir deploys e situação Supabase; produção não alterada.
- [ ] Confirmar conclusão da retomada do Supabase QA (COMING_UP no último retorno; SQL ainda indisponível).
- [ ] Cadastrar conexão PostgreSQL QA por canal seguro e preparar destino para backup integral. Sem senha no chat.
- [ ] Diagnosticar spam com cabeçalhos da mensagem externa; skill não identificou a causa por si só.


## Atualização — 20/11/2026: quatro correções aprovadas
- [x] Corrigir menu no desktop, teclado, associação de labels e contrastes; testes e publicação exclusivos em QA, PR #8.
- [ ] Proprietário conferir esta revisão na homologação.
- [ ] Planejar incorporação respeitando a cadeia de PRs (#8 depende de #6, que depende de #4). Não liberar produção antes dos critérios de backup/publicação.
Ver HISTORICO.md e docs/CORRECOES_ACESSIBILIDADE.md na branch fix/a11y-four-findings.


## Atualização — 20/11/2026: acabamento visual
- [x] Aplicar acabamento somente CSS e testar em homologação, PR #9; scripts/HTML fora de style idênticos à base.
- [ ] Proprietário conferir o novo acabamento no celular; não interpretar publicação QA como aceite.
- [ ] Preservar cadeia de PRs: #9 sobre #8, sobre #6, sobre #4; liberação de produção continua condicionada às etapas já registradas.

## Atualização — 23/11/2026: recuperação de dados QA
- [x] Backup no computador do proprietário, restauração em destino vazio separado, comparação dos cinco conjuntos de registros e login de uma conta restaurada com leitura exclusiva dos próprios registros. Ver [registro do ensaio](../RECUPERACAO_COMPLETA.md).
- [x] Confirmar cadastro completo de conta externa no QA. O e-mail chegou à caixa de entrada do Zimbra no caso testado.
- [x] Repetir serviço, reserva, confirmação, conclusão e registro financeiro na homologação. O registro permaneceu disponível após novo login. Ver [resultado da etapa 1](../docs/VALIDACAO_ETAPA_1_PILOTO.md).
