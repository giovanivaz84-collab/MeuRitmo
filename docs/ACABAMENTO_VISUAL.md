# Acabamento visual — 20/11/2026

Pedido do proprietário: usar ensinamentos do Astryx, podendo pesquisar outros repositórios, para melhorar apenas o acabamento visual. Referência suficiente: Astryx; nenhuma outra biblioteca adicionada. Preservar o padrão compacto e a identidade aprovada.

## Escopo e EAP
- VISUAL-01: tokens CSS locais de borda, superfície, raio, sombra leve e espaçamento; normalizar alinhamento de cabeçalhos sem trocar títulos ou tamanhos principais.
- VISUAL-02: acabamento dos botões, campos e horários do serviço; contornos, raios, foco e hover coerentes. Ajuste discreto do alvo dos botões Novo cliente/serviço para 36px, sem aumentar a fonte.
- VISUAL-03: superfícies e divisórias de listas, filtros de Contas, grupos de Meu Negócio e ofertas de Consultorias. Preservar listas em linhas e agrupamentos existentes.
- VISUAL-04: revisão visual antes/depois, testes e publicação exclusiva em homologação; aceite visual do proprietário ainda pendente.

## Implementação
Bloco CSS VISUAL-01 no final dos estilos de index.html. Nenhuma alteração JavaScript, texto, formulário, navegação ou regra. Comparação automática: todos os blocos script e todo o HTML fora de style são idênticos à base eb5d0ba8cc2205ff51d725f5d7a51750941e0bee. Nenhuma dependência Astryx/React adicionada. Correções anteriores de contraste e teclado preservadas.

## Referências efetivamente consultadas
CLI oficial @astryxdesign/cli, versão 0.7.16/Core 0.7.16. Princípios, layout, tokens de espaçamento, raio e sombra; Button, Field/TextInput e List, consultados nesta sequência de auditoria e implementação. Consultas desta revisão: docs tokens/tokens-radius --dense e docs tokens/tokens-shadow --dense. Adaptação em CSS nativo, sem copiar APIs React.

## Verificação
- Capturas antes/depois das oito telas principais, formulários Serviço/Despesa e menu; revisão visual de Serviços, Meu Negócio e Contas. Viewports 320/390/1280px: nenhuma rolagem horizontal nas oito telas.
- Nenhum erro JS nas capturas finais. Títulos e tamanhos principais idênticos nas métricas antes/depois.
- browser-a11y.py: passou, incluindo foco, Escape, menu fechado, labels, valores/validação e contraste nos pares corrigidos.
- browser-consultorias.py: passou; mensagens/telefone e condições preservados, sem enviar WhatsApp.
- npm test: 23 regressões, 16 esquema/RLS, 4 imagem e 20 segurança SQL passaram. Hashes CSP existentes continuam válidos; scripts não mudaram.
- Capturas usam fixtures fictícias locais, não conta real. Não comprova todos os fluxos remotos, Safari físico ou conformidade WCAG integral.

## Liberação e retorno
Publicar somente no projeto Vercel meuritmo-seguranca-qa. A versão anterior da homologação era dpl_Hw9y2My5uJhAFiCWmsyRKtkgsKRA. Produção e Supabase não devem ser alterados por esta entrega. Base empilhada sobre fix/a11y-four-findings, mantendo a cadeia de PRs anterior. Para remover só este acabamento antes da incorporação, retirar o bloco CSS VISUAL-01 ou retornar ao deploy anterior do mesmo projeto QA; não remover as correções de acessibilidade.
