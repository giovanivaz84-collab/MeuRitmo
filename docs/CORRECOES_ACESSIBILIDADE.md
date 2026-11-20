# Quatro correções autorizadas — 20/11/2026

Escopo: apenas menu fechado no computador, interação por teclado no menu, associação de rótulos dos formulários e contrastes baixos. Alterações visuais adicionais da auditoria não fazem parte desta entrega. Base: feat/consultorias-whatsapp, b00707f035aa8d94fad8632a0d791f287f6e4a08.

## Entregas
- A11Y-01: gaveta fechada com visibility hidden, pointer-events none, inert e aria-hidden. A posição aberta foi preservada. Não resta um fragmento de menu no desktop.
- A11Y-02: ao abrir, foco em Fechar, fundo inert, identificação dialog/modal e vínculo aria-controls. Tab/Shift+Tab circulam na gaveta, Escape fecha, foco retorna ao disparador; página atual usa aria-current. Fluxos e rótulos do menu preservados.
- A11Y-03: após renderizar, associar labels adjacentes a inputs/selects/textareas com ids únicos, preservando ids já existentes e rótulos implícitos. Ligar ajudas adjacentes compatíveis por aria-describedby. Não alterar required, min, max, nomes, valores ou regras de salvamento.
- A11Y-04: token e declarações de texto secundário escurecidos; fundos claros e estados disabled preservados. Indicadores de Resultados mantêm tamanho e disposição, com gradiente mais escuro para melhorar contraste de texto claro, negativo e positivo. Não foi alterada a semântica dos indicadores.

## Verificação
- tests/browser-a11y.py: fixture de conta isolada em memória, sem requisições remotas. Menu fechado/aberto e geometria em 320/390/1280; foco inicial, circulação, Escape/retorno e fundo inert; identificação da página; labels em Meu Negócio/Pix/prazo de crédito/despesa; clique no rótulo; valores e validações nativas preservados; contraste >=4,5:1 no apoio sobre branco/fundo e nos rótulos/valor negativo dos indicadores contra os extremos do gradiente e a sobreposição decorativa. Sem erros JS.
- tests/browser-consultorias.py: passou; três links, mensagens e condições comerciais preservados, sem envio de WhatsApp.
- npm test: passaram 23 regressões, 16 esquema/RLS, 4 imagem e 20 SQL de segurança, além de hashes CSP.
- Scripts inline alterados: hashes CSP regenerados e conferidos.
- Capturas desktop/celular inspecionadas; a aparência continua compacta. Não houve migração para React, dependência Astryx no app ou mudança SQL.

## Referência e limites
Referência: auditoria do mesmo dia, consultando CLI Astryx 0.7.16/Core 0.7.16: principles, tokens/color/focus, SideNav/Dialog e Field/TextInput. Princípios adaptados à estrutura HTML/CSS/JavaScript existente.
Não equivale a auditoria WCAG completa, teste VoiceOver/TalkBack, Safari real, nem validação de todos os fluxos remotos. A suíte SQL é local; não foi alterado Supabase. Publicar exclusivamente no projeto Vercel de homologação. Aceite visual final do proprietário permanece separado dos testes técnicos.

## Próximas etapas
Conferir publicação em https://meuritmo-seguranca-qa.vercel.app e pedir ao proprietário que confira o menu no computador e a leitura dos textos no celular. Produção fica intacta. Backup integral e entregabilidade dos e-mails continuam pendências separadas.
