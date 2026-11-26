# MeuRitmo — validação da etapa 1 do piloto

> A versão aprovada também está no endereço oficial. Ver [registro e verificações em produção](PUBLICACAO_PRODUCAO.md).

Em 23/11/2026, os três critérios combinados passaram no ambiente de homologação. O MeuRitmo está pronto para o teste funcional fechado e gratuito nesse ambiente.

[Ambiente de homologação do MeuRitmo](https://meuritmo-seguranca-qa.vercel.app/)

| Critério | Evidência | Resultado |
| --- | --- | --- |
| Cadastro externo e confirmação | Giovanni acompanhou o cadastro de uma pessoa externa. A mensagem de confirmação chegou à caixa de entrada do Zimbra, a pessoa confirmou a conta e conseguiu entrar no MeuRitmo. | Aprovado para o destinatário testado. |
| Fluxo de trabalho do profissional | Ensaio `de1aaa` em Chromium, com área visível de 390 × 844 px, Vercel de homologação e Supabase QA. O navegador percorreu a interface com duas contas fictícias já preparadas. | Aprovado. |
| Backup, restauração e login | Backup exportado no Windows. Restauração em projeto separado, com comparação dos cinco conjuntos de registros e login seguido de leitura dos registros da própria conta. | Aprovado no escopo do [ensaio de recuperação](../RECUPERACAO_COMPLETA.md). |

## Fluxo testado em homologação

1. A conta fictícia A entrou e cadastrou um serviço público com confirmação manual.
2. Em outra sessão, um visitante solicitou um horário pelo link público. A página confirmou o envio do pedido.
3. A conta A abriu a Agenda, encontrou o pedido, confirmou a reserva e conferiu o horário no dia escolhido.
4. Uma nova sessão pública consultou a mesma data. O horário confirmado já estava indisponível para aquele serviço.
5. A conta A concluiu o atendimento pelas ações da Agenda e registrou R$ 127,50 recebidos em Pix. O registro foi fictício, sem transferência ou envio de WhatsApp.
6. Depois de sair e entrar em uma sessão nova, a conta A encontrou o recebimento quitado em **Dinheiro → Histórico** e o atendimento no histórico do cliente.
7. A conta B entrou e consultou Serviços, Clientes e o Histórico de recebimentos. O serviço, o cliente e o recebimento criados na conta A ficaram fora dessas telas. O navegador completou o roteiro sem erros de JavaScript registrados.

O teste usou o Supabase QA `qcanceyfwzezvsoimvlc` e dados fictícios. O ambiente de restauração foi usado somente no ensaio anterior. O código, a configuração de publicação e a produção ficaram intactos durante esta validação.

## Versão final para o piloto fechado

A versão de referência para o piloto foi publicada em 23/11/2026 no projeto Vercel `meuritmo-seguranca-qa`. O endereço de homologação passou a servir o deploy `dpl_CWsBLSCQBeKEXe4RrtWqN4wuvQnn`, da branch [release/piloto-fechado](https://github.com/giovanivaz84-collab/MeuRitmo/tree/release/piloto-fechado), commit [`eb5d0ba`](https://github.com/giovanivaz84-collab/MeuRitmo/commit/eb5d0ba8cc2205ff51d725f5d7a51750941e0bee). O Supabase de homologação continua atendendo as contas e os dados do piloto.

- Escopo consolidado. Proteções de segurança e isolamento pelo banco, recuperação de senha, tela Dinheiro, categorias de despesa, consultorias e quatro ajustes de acessibilidade. A interface usa como referência a revisão anterior ao acabamento CSS do PR #9.
- Verificação antes de publicar. As 23 regressões, 16 verificações de esquema, quatro testes de segurança do frontend, 20 verificações de segurança no banco, conferência de cabeçalhos e testes de navegador de acessibilidade e consultorias passaram.
- Verificação depois de publicar. Seis arquivos servidos corresponderam aos arquivos da branch. A configuração pública apontou para o Supabase QA e os cabeçalhos de segurança foram conferidos no endereço de homologação.
- Novo ensaio hospedado `1c580a`. Em Chromium de 390 × 844 px, duas contas fictícias confirmaram criação do serviço, reserva pública, confirmação na Agenda, indisponibilidade do horário confirmado, conclusão, persistência de recebimento fictício após novo login e visibilidade dos próprios registros. Nenhum erro de JavaScript foi registrado.
- A confirmação externa via Zimbra e a restauração são os ensaios anteriores registrados acima. Durante o piloto gratuito, acompanhar a entrega de e-mail dos demais participantes.
- A publicação ocorreu exclusivamente no projeto de homologação. A consulta à Vercel confirmou que o endereço oficial segue vinculado ao deploy `dpl_2QS9RotgpZRC3LRYL4YkX4edh6yF`. A branch `main` segue no commit `b9d9932`.

[Link para os participantes](https://meuritmo-seguranca-qa.vercel.app/)

## Acompanhamento do piloto

- Usar o endereço de homologação com contas individuais. A etapa é gratuita e voltada a observar o cadastro e o uso real do aplicativo.
- Acompanhar a entrega dos e-mails. A confirmação no Zimbra vale para o caso testado e há relatos anteriores de mensagens no spam. Registrar caixa de entrada ou spam quando ocorrer nos próximos cadastros.
- Registrar dúvidas, travamentos e pontos em que o profissional precisou de ajuda. O ensaio desta etapa cobre o roteiro descrito acima. A cobertura integral dos 106 testes históricos segue pendente de comprovação.
- A liberação de produção e o lançamento de assinaturas seguem em etapas próprias.
