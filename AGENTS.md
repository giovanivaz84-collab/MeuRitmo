# Astryx como referência para revisão de design

## Quando avaliar a interface

Quando o pedido for avaliar, revisar ou sugerir melhorias visuais no MeuRitmo, consulte a documentação atual do Astryx e use-a como referência de design para a análise.

O MeuRitmo é atualmente uma aplicação web em HTML, CSS e JavaScript, sem React ou etapa de compilação. Portanto, use o Astryx como referência de princípios, padrões de interface, componentes equivalentes, acessibilidade e tokens visuais. Não importe componentes React nem proponha uma migração de tecnologia como requisito para a avaliação.

## Consultar a referência Astryx

Use a CLI oficial do projeto Astryx por meio de `npx`, sem instalar dependências permanentes no MeuRitmo:

- `npx --yes @astryxdesign/cli docs principles --dense`
- `npx --yes @astryxdesign/cli docs tokens --dense`
- `npx --yes @astryxdesign/cli component --list`
- Consulte a documentação de componentes específicos que sejam comparáveis à tela avaliada, por exemplo: `npx --yes @astryxdesign/cli component Button`.

Se a CLI ou a rede não estiverem disponíveis, informe isso com clareza e não afirme que a análise consultou a documentação atual do Astryx.

## Como conduzir a avaliação

- Analise a tela e os fluxos reais do MeuRitmo antes de recomendar mudanças.
- Considere hierarquia e clareza, consistência entre telas, legibilidade, acessibilidade, estados vazios e de erro, feedback das ações e comportamento em telas pequenas.
- Compare cada recomendação com um princípio ou padrão relevante do Astryx e explique como adaptá-lo ao HTML/CSS/JavaScript existente.
- Separe problemas observados de oportunidades opcionais. Para cada item, informe impacto para o profissional e uma sugestão concreta.
- Preserve as regras de negócio e as decisões de produto já aprovadas. Não altere arquivos, dependências, arquitetura ou interface durante uma avaliação, a menos que o usuário também peça a implementação.
- Não trate a adoção de React ou do pacote visual Astryx como objetivo implícito. Se uma recomendação realmente exigir essa mudança, explique o custo e proponha uma alternativa compatível com a arquitetura atual.
