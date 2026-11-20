# Visão — primeira prévia escolhida

Data: 20/11/2026. Branch proposta: style/home-banking-option-1.

Giovanni selecionou a primeira imagem do último conjunto, exec-f4f3b968-fd49-4862-94c5-3ad5c2054951.png, e autorizou preparar código e testes locais sem navegador compartilhado. Não publicar até conferir o resultado visual.

Implementação em HTML/CSS/JavaScript, sem React. Cabeçalho verde compacto com marca original, nome editável, sincronização e saída; atalhos circulares para agendamento, cliente e despesa; seções sem caixas; navegação rápida inferior. Ícones Feather v4.29.2 (MIT), servidos localmente.

A fotografia ilustrativa não representa o usuário e foi omitida. Conservadas todas as condições de atendimento atual/próximas duas horas, ordenação após fechamento, urgências, grupos de pendências, ações dos atendimentos e oportunidade na agenda. Os estados continuam calculados com os registros reais, sem copiar números fictícios da imagem.

Os demais destinos conservam seus layouts anteriores. O menu completo continua disponível pelo botão superior e por Mais. Nenhuma migração SQL, configuração Supabase, envio de mensagem ou publicação Vercel foi realizada.

## Validação local

- npm test: 23 regressões, 16 verificações do esquema, 4 verificações de imagens, 20 verificações SQL de segurança e CSP.
- browser-home-banking.py: 320/390/760/1280 px sem overflow horizontal, ícones locais carregados, atalhos abrem os formulários existentes, Mais/Escape devolve foco, pendências expandem; sem chamadas externas nem envio dos formulários.
- browser-a11y.py e browser-consultorias.py passaram.
- Capturas locais: /workspace/output/home-banking/visao-{320,390,760,1280}.png.

## Pendente

Conferência no navegador compartilhado e aprovação visual da implementação. O teste com fixture local não substitui login, sincronização nem homologação no Supabase real. Produção e implantação QA permanecem intactas.
