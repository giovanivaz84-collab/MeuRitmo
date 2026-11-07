# Mapa para retomada

Repositório privado: giovanivaz84-collab/MeuRitmo.
Branch de continuidade: docs/treinamento-e-operacao (PR #5 ainda aberto no registro).

## Documentação e artefatos
| Caminho | Finalidade |
|---|---|
| COMECE_AQUI.md | Entrada única para qualquer novo chat |
| memoria/HISTORICO.md | Evolução das decisões e entregas |
| memoria/PROXIMAS_ACOES.md | Pendências e ordem de retomada |
| STATUS.md | Resumo técnico e limites |
| ENTREGA_TECNICA.md | Inventário e homologação da base 0.10.25 |
| MeuRitmo_QA_Entrega.zip | Pacote QA original recuperado |
| VALIDACAO_RLS.md | Correção e testes de isolamento |
| VALIDACAO_SEGURANCA.md | Proteções, resultados e evolução histórica |
| VALIDACAO_CONTAS.md e design-qa.md | Tela Dinheiro e revisão visual |
| PUBLICACAO_SEGURA.md | Procedimento de atualização e retorno |
| RECUPERACAO_COMPLETA.md | Recuperação integral ainda pendente |
| emails/ | Modelo de e-mail preparado em código; plataforma exige aplicação por ambiente |
| tests/ e scripts/ | Runners e empacotamento existentes |
| treinamento/README.md e treinamento/ATIVIDADES.md | Catálogo e produção de vídeos |
| treinamento/videos/ e treinamento/roteiros/ | MP4s, roteiros e legendas já preservados |
| docs/GESTAO_ASSINANTES.md | Proposta inicial de gestão comercial |
| PROXIMOS_PASSOS_PAINEL_ADMIN.md | Aprovação e retomada do painel |
| prototipos/admin-assinantes/ | Fontes completas da prévia fictícia |

## Ambientes — não trocar
- Piloto existente/produção: https://meuritmo-piloto.vercel.app ; Supabase aecaolbmghqsjxzzhrml. Último deploy registrado dpl_2QS9RotgpZRC3LRYL4YkX4edh6yF. Verificar plataforma antes de qualquer ação; identificador histórico não garante estado atual.
- Homologação app: https://meuritmo-seguranca-qa.vercel.app ; Supabase qcanceyfwzezvsoimvlc. Segurança/recuperação e interface testadas aqui.
- Prévia admin: https://meuritmo-admin-previa.vercel.app ; projeto Vercel prj_CJpLsoDGRW2APs4tchWC1AiyXhG7 ; deploy inicial dpl_9ZG1K1nnJ25qJRTtK61dVK7XiG7i. Sem banco ou pagamentos.

## Referências GitHub verificadas
- PR #1 RLS incorporado.
- PR #2 segurança/recuperação incorporado ao código GitHub; isso não comprova aplicação na produção.
- PR #3 tela Dinheiro opção 1 incorporado.
- PR #4 fix/expense-category-labels aberto, rascunho.
- PR #5 docs/treinamento-e-operacao aberto, rascunho.
- Commit e07edfd16b093fc94d1c1bde78bdc1c3355d5f9c preserva o protótipo e próximos passos antes desta consolidação.
- Branch main última referência registrada no trabalho: b9d993203f8af14a091c1e486bb598cede1d131f. Conferir remoto ao retomar.

## Segurança dos registros
Nunca versionar .env real, service_role, senha do banco/SMTP, senhas de participantes, tokens de sessão ou links de recuperação. Arquivos privados temporários usados nos testes não são parte da entrega. Se uma nova sessão não tiver credenciais conectadas, explicar o acesso faltante sem pedir segredos pelo chat.
