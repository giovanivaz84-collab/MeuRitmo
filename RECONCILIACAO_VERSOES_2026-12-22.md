# Reconciliação de versões — 22/12/2026

## O que estava divergente

- GitHub main: `b9d993203f8af14a091c1e486bb598cede1d131f`.
- PR #12 anterior à consolidação: `6b749ebe8d3609eaee44e81402d4891656cf9b3c`.
- Vercel produção: `dpl_37UHiFpT5A5Zsm5uJxgAHkHLRAwK` (18/12), rollback anterior `dpl_B8DxS5m8Ujdq1yZUyAzUF4EZdw8h` (16/12).
- Vercel QA: `dpl_CWsBLSCQBeKEXe4RrtWqN4wuvQnn`, de 23/11. Os sete arquivos não relacionados à configuração do ambiente coincidem com a branch `fix/a11y-four-findings` (`eb5d0ba8cc2205ff51d725f5d7a51750941e0bee`).
- Dos 14 arquivos públicos de produção (excluindo config.local.js), 12 coincidem exatamente com `feature/pagina-publica-profissional` (`cb2b93f271768dd58f69fff314ec5251fbdbb1b1`). Os dois restantes, index.html e mr-app.js, possuem mudanças posteriores presentes na produção.
- Esses arquivos posteriores incluem mensagens assistidas pelo WhatsApp (solicitação de presença, aprovação, agradecimento e personalização), ajustes dos filtros/histórico financeiros, o link Como chegar e a denominação Tutorial. Copiar apenas a main ou a branch de novembro para o piloto poderia remover esses recursos.

## Fonte de referência

Os 14 arquivos publicados foram recuperados sem execução do aplicativo nem acesso a dados privados. Todos tiveram SHA-1 conferido contra o inventário do deployment Vercel. A cópia de QA teve os sete arquivos não relacionados à configuração do ambiente conferidos da mesma forma. `config.local.js` não foi baixado nem versionado; cada ambiente deve ter a própria URL/chave pública fornecida fora do Git.

A tabela abaixo registra o SHA-1 do arquivo original do deploy (não o hash do blob Git).

| Arquivo | Produção, 18/12 | QA, 23/11 |
|---|---|---|
| `agenda/index.html` | `1ad7a5f67686135ffbc85b6d59968ec5dcfbe25c` | `ccfd1dea04e23b33aee3f9996554f7b6868c1ba1` |
| `assets/meuritmo-192.png` | `3e5b2fa09db524339148be0d9d6da861ab88253d` | `—` |
| `assets/meuritmo-512.png` | `aee1932eb704baf207a41a45177e6e0b42853e3a` | `—` |
| `assets/meuritmo-logo.png` | `de14885d99c823d8563e935249f51c3a4ebeddb9` | `—` |
| `assets/meuritmo-maskable-512.png` | `6e6067b0cf86b729ba27b67ace786f1325ddae46` | `—` |
| `index.html` | `b04a1e2def60b4bd48e0cc836d15296315fa1f3c` | `78975f690345c845f5c6e256b6a089be7e0ea08f` |
| `manifest.webmanifest` | `020924c573439b172357ce7e956d0457c56033ac` | `—` |
| `mr-app.js` | `24be303bc9f7fd61a0b6be648956a01014588940` | `—` |
| `mr-core.js` | `4f0c6a4ef335630bbdec2ca97c577d190944742f` | `4f0c6a4ef335630bbdec2ca97c577d190944742f` |
| `mr-public-page.js` | `3044656832b7059335c4dfbf4fff2f86d69d9b0c` | `—` |
| `mr-security.js` | `f87fb64b2ba24815206cef9c987e55a576d195ae` | `f87fb64b2ba24815206cef9c987e55a576d195ae` |
| `recovery.html` | `0d60f39521ebf659caa1e8ac1246ca267da9f1e6` | `0d60f39521ebf659caa1e8ac1246ca267da9f1e6` |
| `recovery.js` | `59a7e6bea98a45178a3657a600645cc37d9abb1d` | `59a7e6bea98a45178a3657a600645cc37d9abb1d` |
| `vercel.json` | `641379c205b55ca2300b8a25c25c91d7ec000a15` | `8928472042273242d354bf3150869da9a3256546` |

## Decisão de reconciliação

Adotar a versão frontend exata atualmente publicada como base funcional e reaplicar apenas as correções aprovadas no PR #12. Manter a divisão mr-app.js / mr-public-page.js, os assets PWA, os recursos de dezembro e suas regras. O esquema de instalação nova deve refletir as definições de produção; bancos existentes são atualizados somente por migrações revisadas, nunca pelo schema.sql.

Não mesclar indiscriminadamente PRs/branches antigas nem sobrescrever o histórico de migrações. Antes de homologar, atualizar o QA ao estado funcional equivalente ao piloto com estratégia SQL específica revisada e autorização explícita, e só então aplicar a migração de auditoria. Nenhum SQL foi aplicado nem deployment criado durante esta reconciliação. As configurações administrativas de QA e produção permanecem independentes.

## Próxima publicação segura

1. Rever o PR consolidado, documentar o conjunto exato frontend/SQL de referência e manter a main sem alterações até aprovação.
2. Fazer backup integral e ensaio isolado conforme RECUPERACAO_COMPLETA.md.
3. Alinhar QA e testar o artefato exato com contas fictícias e fluxo de confirmação manual, catálogo público, WhatsApp assistido, histórico financeiro, resultados, PWA e recuperação.
4. Só após homologação aprovada, planejar implantação da versão revisada e rollback, mantendo os hosts, chaves e projetos distintos. Toda mudança futura deve primeiro entrar no Git, com commit identificado, antes de publicar código. As migrações aplicadas devem ter fonte/versionamento e evidência correspondente.

## Resultado da consolidação

- Frontend: reaplicados somente os ajustes aprovados de autenticação/rascunho/polling, duração e validação de perfil, igualdade, agenda pública (fuso, mensagens, acessibilidade, limitação), recuperação de senha e CSP. Preservados os arquivos externos, confirmação manual, PWA, detalhes do catálogo, WhatsApp assistido, Tutorial e comportamento do financeiro da versão publicada.
- SQL: as seis funções do núcleo foram comparadas às definições vigentes, idênticas exceto pelos dois predicados da auditoria. As duas migrações públicas de dezembro foram recuperadas com conteúdo exato, nos IDs reais, e a antiga migração de segurança e a nova migração de auditoria ficaram intactas. Ver [Reconciliação SQL](db/RECONCILIACAO_SQL.md). O painel administrativo privado e seu trigger são componentes separados: a fonte no Git difere do ledger e não foi copiada para o esquema novo, nem foram exportados dados do painel. A implantação existente desse componente segue intocada.
- Nenhum arquivo config.local.js, senha, chave secreta, dado de usuário ou configuração administrativa privada foi incluído.
- npm ci e npm test passaram: 23/23 regressões, 16/16 esquema/RLS, 4/4 segurança de imagens, 43/43 testes de segurança SQL, hashes CSP verificados.
- Chromium (API fictícia, rede externa bloqueada): 10/10 testes, incluindo os cenários de rascunho, polling, grade, fuso, PT429, senhas e novas verificações de catálogo profissional, confirmação manual, Tutorial/PWA, WhatsApp assistido (não envia automaticamente) e filtro/histórico de contas. Os testes de integração para a estrutura mais recente foram atualizados e tiveram sintaxe verificada; não foram executados contra backend real.
- Nenhuma modificação foi aplicada aos ambientes ao vivo. O PR continua em rascunho: falta atualizar QA com as migrações aprovadas, homologar com backend real, e revisar o painel privado separadamente; a produção só poderá receber uma versão homologada após aprovação específica.
