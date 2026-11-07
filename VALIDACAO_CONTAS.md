# Tela Dinheiro — opção 1

A tela agora prioriza duas abas de contas abertas, total da seleção, filtros por vencimento e lista cronológica. Todas inclui todos os vencimentos disponíveis; Próximas inclui os posteriores a hoje. Valores sem vencimento continuam visíveis em Todas, com aviso para definir data. Não há descarte de dívidas antigas por mudança de mês.

Histórico mantém os períodos e os quatro tipos disponíveis anteriormente; o ano do texto passou a vir da data real, sem fixar 2026. Pagamentos parciais mantêm o saldo restante nas contas abertas. Pagamentos completos ficam no Histórico. Contas recorrentes e Nova venda continuam acessíveis. Repasses de cartão têm a ação Ver repasse e não oferecem cobrança ao cliente quitado.

A estimativa de reposição de materiais passou para Resultados no mês selecionado. Não virou despesa nem reserva automática. Métodos de cálculo `mr-core.js`, esquema SQL, RLS, funções e migrações não foram alterados.

Validação: suíte npm de 23 regressões + 16 RLS + 4 imagens + 20 SQL e conferência CSP passou. Testes de tela em Chromium: filtros/totais/lista, cartão/dívida, pagamento parcial, histórico/retorno, acessos a recorrentes e novos lançamentos, 320px/390px/desktop e zero erros JS. Os dados financeiros do runner são fictícios e as escritas interceptadas; isso valida integração da UI com os formulários existentes, não é novo ensaio de persistência financeira no servidor. Smoke real na homologação verifica reserva, login e logout separadamente.

Implementação separada na branch `feat/contas-option-1`, baseada na main com segurança. Publicação somente no projeto QA. Produção não alterada. Capturas e comparação visual descritas em `design-qa.md`.
