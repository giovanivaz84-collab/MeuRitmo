# Design QA — Contas, opção 1

Fonte aprovada: primeira imagem exibida em 7/11/2026, arquivo `/workspace/generated_images/exec-aca31353-dc2b-4887-b2a8-461fddf08d13.png` (852 × 1846). Implementação: `/workspace/output/finance-option-1/01-contas.png`, capturada em Chromium com viewport CSS 390 × 844 e densidade 1. Comparação conjunta: `/workspace/output/finance-option-1/comparacao.png`, fonte normalizada para largura 390 sem deformação. Os dados fictícios de contas e datas são iguais aos da referência. O cabeçalho de sessão e o rodapé do aplicativo existente foram preservados; por isso a captura completa é mais alta que o mock.

## Histórico de comparação

1. P1: botão Nova despesa herdava texto verde sobre fundo verde. Corrigido com texto branco explícito. Recaptura confirmou leitura.
2. P2: lista e total tinham espaçamentos/tipografia maiores que o desenho. Ajustados título 26px, total 32px, linhas com 16px de padding e descrição 15px. Recaptura conjunta confirma hierarquia, sequência e alinhamento.

## Superfícies verificadas

- Tipografia: sans-serif existente do produto, título e total em destaque, rótulos legíveis; descrição e montante mantêm hierarquia. Nenhuma fonte externa adicionada.
- Espaçamento: abas, total, filtros, linhas, nova despesa e recorrentes na ordem aprovada. Diferenças de altura pelo cabeçalho de sessão/rodapé são intencionais. Linhas e ações adaptam-se a 320px e desktop sem overflow.
- Cores: verde escuro e fundo claro existentes; atraso em tom ferrugem com texto, hoje/futuro em verde. Estados não dependem só de cor. Seleção e foco visíveis.
- Imagens: logo original do produto preservada, sem nova arte ou imagens genéricas. Não foram introduzidos gráficos, ícones ou ilustrações.
- Texto: Contas, Histórico, A pagar, A receber, total, filtros e ações correspondem à referência. Repasses usam Ver repasse para não confundir operadora com dívida do cliente.

## Interações e evidência

`tests/browser-finance.py` testa totais e filtros, dívida de cliente versus cartão, pagamento parcial, histórico pago/volta, recorrências e abertura de novas despesas/vendas, além de layouts 320px e desktop. Zero erros de página. Login real QA, dados e gravações financeiras controlados pelo runner, sem escrita financeira remota. As verificações anteriores de backend permanecem documentadas separadamente. Acessibilidade integral com leitor de tela não foi auditada; há labels, foco e estados selecionados nos controles novos.

## Resultado

Sem achados P0/P1/P2 abertos. P3: pequenas diferenças do logo/tipografia pertencem à identidade original preservada; sem substituição de ativos. Captura de largura 390 e inspeção conjunta efetuadas depois das correções.

final result: passed


## Ajuste solicitado pelo proprietário — escala visual

O proprietário pediu que a tela siga o tamanho das demais telas, substituindo a escala maior do mock inicial. Título Contas 24px, descrições e valores das linhas 13px, botões 12px, total 24px, apoio 11px, abas 13px. Removedos os aumentos de título/descrição no desktop. Áreas de toque de 40–44px preservadas. Testes móveis de contas passaram e não houve alteração de cálculo, ação ou dados. Captura atual: `/workspace/output/finance-option-1/01-contas.png`. O mock anterior deixou de ser referência de escala por solicitação explícita do proprietário.

final result: passed
