# Correções pontuais de auditoria — MeuRitmo 0.10.25

Base: main, commit b9d993203f8af14a091c1e486bb598cede1d131f.
O PR não modifica regras financeiras ou fluxos de negócio; não incorpora a branch à main.
Nenhuma migração, deploy ou alteração no banco de produção foi executada.

## Alterações

1. Rascunhos: chaves por usuário/aba preservam a independência entre abas. Na inicialização são recuperadas também as chaves órfãs antigas, exigindo ação manual. Conflitos são preservados para revisão; logout só prossegue sem pendências e limpa as chaves daquele usuário após sair.
2. Polling: consulta apenas a revisão, baixa o estado completo se a revisão avançou e revalida se é seguro instalar a atualização.
3. Serviços: grade de 15 minutos, duração de 15 a 240 min; catálogo e disponibilidade consistentes. O formulário sinaliza duração inválida.
4. Senhas: cadastro e recuperação com mínimo de 8 caracteres e rejeição de espaços apenas. Login de contas legadas com 6 ou 7 caracteres permanece possível; não é uma alteração de senha.
5. Recuperação: reconhece retorno com code e aguarda validação da sessão.
6. Publicação: validação compartilhada do perfil do negócio com campos obrigatórios preenchidos e UF de duas letras.
7. Telefones antigos com máscara contam para o limite diário; datas da agenda pública usam o calendário de São Paulo.
8. Igualdade profunda sem depender da ordem das chaves JSON; ordem de arrays preservada. Guarda para advanceResolutions ausente.
9. Mensagens amigáveis em português, sem repetir consulta de horários após PT429; aria-pressed nos dias e horários.
10. Template de recuperação com ConfirmationURL visível como alternativa ao botão.
11. Hashes CSP regenerados.

A migração nova é supabase/migrations/20261222132132_audit_catalog_duration_phone.sql. Ela modifica apenas os dois predicados nas definições atualmente instaladas, preservando proprietários, permissões e todas as demais regras. Aborta a transação se a forma esperada não estiver presente. A auditoria de leitura confirmou que os predicados originais são idênticos no QA e na produção, porém as funções de produção têm catálogo ampliado e confirmação obrigatoriamente manual. O teste adicional cobre a definição mais nova simulada; a migração ainda não foi executada nos ambientes reais. Nunca aplique db/schema.sql a um banco existente. A migração de 07/11 permanece intacta.

## Validação executada

- npm ci: passou.
- npm test: 23/23 regressões, 16/16 verificações de esquema/RLS (Auth simulado), 4/4 testes de segurança de imagens, 41/41 testes SQL de segurança (banco vazio, atualização do esquema histórico, definição mais nova simulada, preservação das demais linhas e atributos, idempotência e interrupção sem alteração parcial), e hashes CSP passaram.
- Teste adicional de navegador Chromium: 6/6 passaram. As chamadas são interceptadas e simuladas; não chegam a qualquer projeto real. Inclui fechar/reabrir rascunho, sincronização manual, limpeza no logout, preservar conflitos, revisão sem download, duração inválida, fuso, acessibilidade, PT429 sem nova consulta, cadastro e recuperação, igualdade canônica e guarda de crédito.

Repetição: npm ci; npm test. Com Playwright instalado separadamente (versão usada 1.62.1) e Chromium disponível: node --test tests/audit-frontend-browser.cjs (opcional CHROMIUM_PATH para apontar para o executável). O novo teste bloqueia todas as requisições externas e usa respostas fictícias.

## Passos manuais e validação real pendente

A homologação Supabase qcanceyfwzezvsoimvlc estava pausada e sua reativação foi solicitada antes da instrução adicional de auditoria exclusivamente de leitura. A nova migração não foi aplicada no QA nem em produção. Nenhum deploy foi feito. Portanto, os testes de integração do código alterado com o Auth/PostgREST do QA, inclusive recuperação PKCE real por e-mail, permanecem pendentes. Nenhum teste simulando Auth prova entrega de e-mail.

A reconciliação do frontend publicado foi concluída no próprio PR de revisão, usando a versão exata do deploy como referência. Consulte RECONCILIACAO_VERSOES_2026-12-22.md para os resultados posteriores e para o plano de atualização do QA. Não publicar diretamente este PR; ainda é necessário homologar. Confirmar ambiente QA atualizado e autorizar aplicar somente a nova migração nele e testar o código alterado com contas fictícias isoladas (não usar produção). Realizar backup completo e ensaio de restauração em ambiente separado de acordo com RECUPERACAO_COMPLETA.md. Confirmar cadastro de um participante externo e recuperação por e-mail. No painel do Supabase, em Authentication > Email Templates > Reset Password, atualizar manualmente com emails/recovery.html, primeiro no QA. Só depois de aceitação e aprovação explícita planejar a atualização do piloto (com backup e plano de retorno).

## Recomendações para futura aprovação (não implementadas)

Estimativas preliminares de esforço, sem custo contratado e sujeitas a reavaliação:

- Migrar logos base64 para Storage com políticas de acesso e migração gradual; 1–2 dias. Planejar normalização das coleções JSONB e migração/reversão com validação de dados: levantamento de 2–4 dias, implementação estimada depois.
- Separar CSP/connect-src por ambiente e explicitar HSTS: 0,5–1 dia.
- Tornar syncProfile e estado atômicos por RPC/trigger e restringir UPDATE direto: 2–4 dias, incluindo RLS e testes.
- CAPTCHA/Turnstile ou rate limit por IP na agenda pública: 1–3 dias; avaliar privacidade e impacto no fluxo de clientes.
- Limpar fixtures antigas e logo não utilizado após confirmar referências: 0,5–1 dia.
- Restringir serve.py a arquivos públicos: 0,5–1 dia.
