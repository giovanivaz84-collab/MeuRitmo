# Acabamento mantendo o layout aprovado

20/11/2026 — esclarecimento de Giovanni: a primeira prévia foi aprovada como referência de aparência, não de reorganização. A proposta anterior style/home-banking-option-1 foi rejeitada por introduzir navegação inferior e atalhos novos. Não incorporar aquela branch.

Esta implementação parte de 6cf5e5511eb61ddfd1ad0dd85a362ec3af108ffd (style/visual-polish-astryx). Nova branch: style/finish-preserve-layout.

## Alteração

Cabeçalho verde, superfícies brancas, bordas e sombras discretas, formatos arredondados dos botões, fotografia ilustrativa solicitada. Marca original preservada. A imagem gerada é decorativa, não é foto do usuário e não cria upload/perfil.

A estrutura mantém o menu lateral, ordem dos blocos, botões, funções, formulários e todas as regras anteriores. Não há menu inferior, atalhos novos nem React. Todos os scripts são byte a byte iguais ao ponto de partida; o HTML fora do CSS é igual após excluir apenas a imagem decorativa.

## Verificação

- npm test passou: regressão, esquema SQL simulado, segurança e CSP.
- browser-a11y.py e browser-consultorias.py passaram.
- browser-finish-preserve.py: oito telas a 320/390/1280 px, sem overflow, sem erros JS, imagem carregada, menu lateral e ausência de navegação inferior/atalhos novos.
- Capturas locais em /workspace/output/finish-preserve.

Validação limitada à fixture local sem contas reais. Navegador compartilhado não disponível; conferência nele permanece pendente, conforme alternativa autorizada pelo usuário. Sem publicação Vercel, alteração Supabase ou alteração da main. O app publicado permanece intacto.
