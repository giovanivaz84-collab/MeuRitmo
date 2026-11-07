# Gestão dos assinantes do MeuRitmo — proposta para o lançamento

## Quem está sendo gerenciado

Esta proposta considera 500 profissionais/negócios assinantes do MeuRitmo. Eles são distintos dos clientes que cada profissional cadastra na tela Clientes. Essa tela continua pertencendo à operação privada de cada profissional; não é o cadastro comercial do dono do MeuRitmo.

## Situação atual verificada

O Supabase Auth registra identidades e logins. O aplicativo guarda estado e perfil por proprietário. O STATUS.md registra que teste com prazo, assinatura, renovação e restrições de acesso ainda são proposta futura; não há gestão de assinatura implementada no código revisado. Nenhuma função dessa proposta foi implementada por esta documentação.

O registro de login não informa, sozinho, quem pagou, qual plano foi contratado ou se precisa renovar. Cadastro no aplicativo não equivale a assinatura paga.

## Painel administrativo mínimo, exclusivo do proprietário

| Informação | Para que serve |
|---|---|
| Nome do responsável, e-mail e negócio | Identificar a conta e localizar para suporte. |
| Identificador estável da conta | Evitar confusão entre nomes e troca de e-mail. |
| Data do cadastro e origem da aquisição | Acompanhar entrada de assinantes; origem exige registro próprio. |
| Situação: em teste, ativo, pagamento pendente, cancelado | Organizar a relação comercial, separada da identidade Auth. |
| Plano, valor e ciclo contratado | Saber o que foi vendido; não foi definido nesta proposta. |
| Início/fim do teste e próxima renovação | Acompanhar conversão e vencimentos. |
| Histórico de cobranças e pagamentos confirmados | Conferir pagamentos, estornos e falhas. |
| Último login/atividade | Apoiar onboarding. Login Auth e uso real do aplicativo são medidas distintas; atividade real exige instrumentação. |
| Observações de suporte e histórico das alterações administrativas | Dar continuidade ao atendimento e rastrear decisões. |

Filtros úteis: testes terminando, pagamento pendente, cadastro recente, cancelados e contas sem concluir a configuração inicial. Resumos de assinantes ativos, testes e receita devem vir de dados de assinatura/cobrança, não de contagem de usuários Auth.

## Fluxo de operação

1. Conta criada: associar identidade a cadastro comercial e início do teste, se houver.
2. Assinatura contratada: provedor de pagamento confirma evento ao backend; atualizar situação e período de acesso.
3. Renovação: registrar cobrança, confirmação/falha e próximo vencimento.
4. Problema de pagamento: aplicar regra comercial previamente definida, mostrar situação com clareza e preservar dados conforme política aprovada.
5. Cancelamento: registrar data e período até o qual o acesso continua; definir retenção/exportação e comportamento após o término.
6. Suporte: pesquisar assinante sem precisar entrar como ele ou conhecer sua senha.

## Requisitos antes de implementar

- Definir preço, periodicidade, dias de teste e regras de atraso/cancelamento.
- Escolher provedor de cobrança compatível com o negócio e orçamento, sem contratação automática.
- Criar dados de planos/assinaturas/pagamentos separados do JSON operacional dos profissionais.
- Proteger o painel e as ações administrativas no servidor/banco. Esconder um botão ou confiar em metadado editável pelo usuário não protege uma função administrativa.
- Confirmar pagamentos por eventos autenticados do provedor, com validação, idempotência e tratamento de duplicação/ordem. Nunca liberar acesso por uma simples mensagem do navegador dizendo que houve pagamento.
- Não expor chaves privilegiadas em HTML/JS. Não enviar e-mails ou WhatsApp de cobrança sem instrução/fluxo autorizado.
- Exibir ao administrador somente dados necessários à gestão comercial. Clientes, agenda e finanças internas do profissional não precisam aparecer nesse painel por padrão.

## Etapas sugeridas

1. Cadastro administrativo com pesquisa, filtros, detalhes e exportação restrita para conferência.
2. Controle de teste/plano/período de acesso, com cenários simulados.
3. Integração de cobrança em ambiente de teste, incluindo renovação, falha, estorno e cancelamento.
4. Testar permissões e isolamento de contas, depois liberar de forma gradual.

Capacidade para 500 cadastros e capacidade para 500 usuários simultâneos são coisas diferentes. A projeção de uso deve orientar ensaio de carga, custo e plano de hospedagem. Esta documentação não certifica capacidade de produção nem implementa faturamento.
