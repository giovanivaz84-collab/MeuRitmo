# Consultorias — atendimento personalizado com Giovanni

Decisão de 09/11/2026: página Consultorias no menu imediatamente após Meu Negócio e antes de Ajuda e suporte. Três serviços de R$100 por 60 minutos: custo de um serviço; preço de um serviço com custos conhecidos; leitura dos resultados de um período (material comprado/consumido, margem de contribuição, resultado e ponto de equilíbrio).

Botão Solicitar consultoria abre https://wa.me/5531988415091 com mensagem codificada para a opção escolhida, valor e duração. A pessoa confere e envia; Giovanni combina detalhes e vende pelo WhatsApp. Não há envio automático, cobrança, reserva de agenda ou compartilhamento dos registros financeiros. Contato comercial fornecido explicitamente pelo proprietário, definido em consultationContact no index.html; não altera WhatsApp dos negócios dos usuários.

## EAP da mudança autorizada
| Pacote | Entrega e limites | Situação / critérios |
|---|---|---|
| CON-01 | Catálogo e escopo de cada sessão | Aprovados pelo proprietário; um serviço/um período; preparação prévia explicitada |
| CON-02 | Navegação, cartões e links | Implementados em index.html, escala visual existente; teste de ordem do menu, 3 links, telefone, texto e nova janela passou |
| CON-03 | Qualidade e segurança | Hash CSP regenerado; 23 regressões, 16 esquema/RLS, 4 imagem, 20 SQL e conferência CSP passaram; fixture de navegador em 320/390/1200px sem escrita/API/WhatsApp |
| CON-04 | Homologação e continuidade | Publicar apenas no Vercel QA, conferir conteúdo e registrar deploy; produção não autorizada nesta etapa |

## Evidências e limites
Runner tests/browser-consultorias.py usa conta fictícia apenas em memória e substitui o bootstrap Auth somente na resposta local de teste, mantendo CSP específica da fixture. Fonte publicada mantém login real e CSP regenerada. Foram conferidos layout mobile por captura, navegação de volta a Meu Negócio, valores, ausência de erros JS, ausência de rolagem horizontal e ausência de gravações/solicitações externas no ensaio.
Não enviou mensagem nem comprovou atendimento na conta WhatsApp. Proprietário deve conferir no seu celular a abertura da conversa. Não houve mudança SQL ou Supabase.

Código parte de fix/expense-category-labels (f6403499), pois esta é a versão atualmente homologada. PR deve apontar para essa branch para manter a alteração de despesas rastreável e pendente. Não mesclar main ou publicar produção como parte deste pedido.


## Revisão de identidade — 09/11/2026
Proprietário corrigiu a marca para MeuRitmo (Automay pertence ao projeto anterior). Interface e mensagens passam a usar especialista MeuRitmo, sem personalização com Giovanni. Contato comercial e condições permanecem. O proprietário confirmou registro concedido de MeuRitmo; aplicado MeuRitmo® — Todos os direitos reservados nos rodapés do aplicativo, login, recuperação e agenda pública. Menu mostra MeuRitmo · Versão 0.10.25 e direitos.
Teste de navegador repetido: mensagem com especialista, sem Giovanni, telefone/preço/duração, navegação, rodapés e versão; 320/390/1200px sem rolagem horizontal. CSP regenerada e conferida. Captura mobile inspecionada. Esta revisão textual não repetiu a suíte SQL/regressão já aprovada no commit anterior.
