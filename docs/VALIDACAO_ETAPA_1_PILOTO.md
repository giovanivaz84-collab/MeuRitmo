# MeuRitmo — validação da etapa 1 do piloto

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

## Acompanhamento do piloto

- Usar o endereço de homologação com contas individuais. A etapa é gratuita e voltada a observar o cadastro e o uso real do aplicativo.
- Acompanhar a entrega dos e-mails. A confirmação no Zimbra vale para o caso testado e há relatos anteriores de mensagens no spam. Registrar caixa de entrada ou spam quando ocorrer nos próximos cadastros.
- Registrar dúvidas, travamentos e pontos em que o profissional precisou de ajuda. O ensaio desta etapa cobre o roteiro descrito acima. A cobertura integral dos 106 testes históricos segue pendente de comprovação.
- A liberação de produção e o lançamento de assinaturas seguem em etapas próprias.
