# Versão candidata — MeuRitmo

Preparada em 7 de novembro de 2026. Código-base funcional 0.10.25 com correções de segurança e recuperação de senha. Branch `fix/security-hardening`, PR #2. Ainda não é uma publicação de produção.

## Aceitação de e-mail

O proprietário confirmou envio, recebimento, link, alteração de senha e login. Confirmou também o novo modelo em português com botão colorido e os controles de mostrar/ocultar senha. O modelo foi salvo manualmente no Supabase QA. Cadastro e confirmação de uma pessoa externa à organização foram adiados a pedido do proprietário; não estão aprovados por inferência.

## Conteúdo da entrega

`scripts/package-release.py` gera ZIP com três pastas: `frontend`, `database` e `documentation`, além do manifesto SHA-256. A lista de arquivos é explícita. Não inclui `config.local.js`, contas, sessões, senhas, dependências ou logs. `frontend/config.example.js` é um modelo vazio: o pacote não está pronto para ser publicado sem preparar a configuração correta.

O frontend deve receber um `config.local.js` com URL e chave PUBLISHABLE/anon do projeto escolhido. Nunca usar service_role, chave secret ou senha SMTP. A configuração deve ser gerada no diretório de publicação, sem versionar credenciais. Os hosts permitidos pela CSP já incluem apenas os projetos conhecidos de QA e produção. Se mudar projeto ou scripts inline, regenerar e verificar os cabeçalhos.

## Ordem da atualização — executar somente na fase de publicação

1. Identificar projeto Supabase e Vercel de destino e registrar o deploy atual. Conferir se há dados reais. Não substituir o banco por `db/schema.sql`: esse é o instalador para banco vazio.
2. Obter backup verificado de dados e de Auth antes de mudar produção; registrar também configurações Auth, templates, URLs e SMTP, mantendo segredos fora do Git. Uma exportação das tabelas do app não é um backup integral do Supabase. Ensaio de recuperação completa continua pendente.
3. Conferir esquema e migrações já aplicados. A correção `TO authenticated` do instalador não reaplica políticas de um banco existente. Inspecionar `pg_policies` e grants do destino; não executar SQL cegamente.
4. Aplicar a migração `20261107033933_security_hardening.sql` uma única vez ao destino correto, por mecanismo de migração; ela foi validada em QA e preserva dados de negócio.
5. Publicar somente `frontend`, com `config.local.js` do ambiente correto. Preservar o deploy anterior para retorno. Incluir `recovery.html`, `recovery.js`, `mr-security.js`, scripts, HTMLs e `vercel.json`.
6. Configurar Auth Site URL e retornos para a origem final e `/recovery.html`; SMTP e modelos são configurações por projeto e NÃO são transportados pelo ZIP. Não copiar para produção uma URL de retorno QA.
7. Verificar login, logout, recuperação, primeiro acesso vazio, reserva pública, dados do dono correto e negação entre contas. Testar envio/cadastro de um participante externo antes de convidar dez.

Nenhuma dessas instruções constitui execução no ambiente de produção. Não houve compra de domínio ou mudança de plano.

## Retorno em caso de falha

- Frontend: retornar ao deploy previamente registrado no MESMO projeto Vercel. QA e piloto são projetos distintos; não trocar aliases entre eles.
- Banco: preferir corrigir o problema mantendo as proteções. `database/rollback-security-hardening.sql` restaura o comportamento anterior das RPCs de catálogo e reserva, removendo o filtro de logo e o limite de reservas no servidor. Não é uma restauração de backup, não desfaz todos os objetos e não restaura grants perigosos. Mantém os dados de negócio. Usar somente após avaliar a perda dessas proteções.
- Não restaurar backup sobre dados novos sem avaliar o intervalo de perda e preservar os registros criados após a atualização.

## Resultado e limites

63 verificações offline de regressão/RLS/segurança passaram, além da conferência CSP. Smoke publicado de reserva/login/vínculo/logout passou. O fluxo real de recuperação foi confirmado pelo proprietário. Testes móveis dos controles de senha passaram.

Exportação/restauração dos dados das duas contas fictícias em PGlite preservou estado, revisões e isolamento. Auth gerenciado foi simulado nesse ensaio; recuperação de desastre do Supabase inteiro permanece pendente.

As RPCs públicas privilegiadas são intencionais para catálogo/horários/reserva; os alertas do Advisor foram registrados. O contador privado sem políticas nega acesso ao cliente. A proteção de senha vazada do Supabase exige plano compatível e permanece desativada. O limite de reservas por negócio não é CAPTCHA nem proteção de volume por IP.

Antes de abrir o piloto: teste externo adiado, plano de backup integral, aplicação controlada das correções no destino e revisão do plano de hospedagem para o uso pretendido. Não há promessa de ausência total de vulnerabilidades nem validação de todos os 106 cenários históricos.
