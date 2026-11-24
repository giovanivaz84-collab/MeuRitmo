# Estado e próximas ações

Registro em 07/11/2026, não um monitoramento automático. Antes de executar, conferir estado real dos PRs/deploys.

## Aplicativo antes de ampliar o piloto
- [ ] Concluir backup integral e ensaio de restauração em destino separado; ler RECUPERACAO_COMPLETA.md.
- [ ] Resolver entrega de mensagens no spam antes de ampliar os convites. Envio externo e acesso já foram confirmados por Giovanni; distinguir recebimento de boa entregabilidade.
- [ ] Revisar PR #4 de categorias de despesa, atualmente em rascunho. Aprovado no produto e presente no QA; incorporação pendente.
- [ ] Preparar liberação controlada das correções no destino: banco, frontend, URLs/Auth, SMTP e templates. Conferir PUBLICACAO_SEGURA.md. Não há publicação de produção comprovada nesta entrega.
- [ ] Após a liberação, repetir fluxos essenciais no destino correto e organizar o piloto de dez pessoas com contas individuais e feedback.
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
- [ ] Registrar confirmação por e-mail desde a criação de conta externa no QA e observar entregabilidade.
- [ ] Repetir, na homologação destinada ao piloto, serviço → reserva → confirmação → conclusão → registro financeiro → novo acesso com registro persistido, com contas de teste e sem cobrança real.
