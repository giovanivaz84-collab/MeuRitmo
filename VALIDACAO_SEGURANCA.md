# Proteções de segurança — homologação separada

Esta mudança sucede a correção RLS incorporada à `main` pelo PR #1.
Não foi aplicada no MeuRitmo de produção.

## O que mudou

- `mr-security.js` aceita somente imagens raster PNG/JPEG/WebP em base64 completo,
  com assinatura de formato compatível e até 3 MiB. A imagem é criada por APIs DOM,
  sem interpolar o valor recebido num atributo HTML.
- Painel, prévia da logo e agenda pública usam essa validação. Imagens legítimas
  continuam sendo preparadas pelo seletor e salvas como antes.
- O catálogo público também filtra a logo no banco pela função privada
  `meuritmo_private.safe_logo_data`.
- O agendamento público limita reservas aceitas a 12 por minuto e 60 por hora,
  por negócio. O relógio e os contadores são do servidor. O contador fica em schema
  privado, sem acesso por `anon` ou `authenticated`.
- A verificação de limite ocorre sob o bloqueio da linha de estado já usado para
  reservas concorrentes. Rejeições usam HTTP 429/PT429 e não criam reserva.
- A migração remove DELETE, TRUNCATE, REFERENCES e TRIGGER de `authenticated` nas
  duas tabelas do app. Ela foi aplicada somente ao projeto QA.
- `vercel.json` inclui CSP com hashes dos scripts inline, proteção contra frames,
  `nosniff`, política de referência e restrições de câmera/microfone/localização.
- O SDK Supabase 2.89.0 foi mantido e ganhou verificação de integridade SHA-384.
- `serve.py` reproduz os cabeçalhos para permitir testes locais equivalentes.

Não foram alteradas regras financeiras, cálculos, serviços, agenda ou propriedade
dos dados. O novo limite público pode recusar volumes acima dos valores descritos;
reservas privadas do profissional não usam esse contador.

O limite não é uma proteção completa contra robôs. Ele não autentica o telefone,
não identifica IP e não limita consultas de catálogo/disponibilidade. CAPTCHA ou
verificação de telefone continuam sendo opções para uma próxima camada.

## Resultados

| Grupo | Resultado |
|---|---|
| Regressão recuperada da 0.10.25 | 23/23 passaram |
| Instalação e políticas RLS em PGlite | 16/16 passaram |
| Casos de imagem e injeção em Node | 4/4 passaram |
| Segurança SQL: banco vazio, atualização da 0.10.25 e rollback | 20/20 passaram |
| Hashes CSP correspondentes aos HTMLs | Passou |
| Integração no Supabase QA após migração | 19/19 passaram |
| Reserva, login, cliente correto e logout em tela móvel | 6/6 passaram |
| Logo injetada rejeitada pelo catálogo e pelas telas | Passou |
| Logo PNG válida preparada, salva e exibida na agenda pública | Passou |
| Script inline inesperado bloqueado pela CSP no navegador | Passou |
| Limite real no Supabase devolve 429 sem criar reserva | Passou |
| Outro negócio continua reservando quando o primeiro atinge limite | Passou |
| Cadastro enviado ao endereço autorizado do proprietário | Passou |
| Recebimento e clique no e-mail, confirmação no Auth e login real | Passou |
| Primeiro acesso da conta confirmada cria estado privado vazio | Passou |

Os grupos se sobrepõem. Não são uma nova execução de todos os 106 cenários.
Os testes de navegador usaram Chromium/Playwright e requisições reais ao Supabase
QA, com o encaminhamento HTTPS/TLS validado descrito em `VALIDACAO_RLS.md`.

O teste inicial de CSP usando `page.evaluate(eval)` foi substituído por inserção
real de uma tag de script no DOM: a avaliação via DevTools pode ignorar a restrição
de eval. A política não foi relaxada para acomodar o runner.

## E-mail e configurações que ainda dependem da plataforma

O e-mail chegou e a confirmação ocorreu no Supabase QA. A página final no celular
falhou porque a URL padrão do projeto aponta para `localhost:3000`.
Isso não desfez a confirmação; login e primeiro acesso foram verificados depois.

O proprietário salvou Site URL/Redirect URLs no painel do QA. A verificação
posterior de links inválidos confirmou redirecionamento HTTP 303 para a
homologação, tanto com o retorno permitido quanto com um retorno externo
não autorizado (que foi substituído pelo endereço seguro). Não foi enviado
outro e-mail para essa checagem. O wildcard não é necessário no fluxo atual
que retorna à raiz. As ferramentas conectadas não oferecem alteração dessas
opções de Auth. A homologação não aponta para o banco de produção.

O teste foi com um membro da organização. O remetente padrão do Supabase só envia
para endereços autorizados da equipe; para cadastro de profissionais externos é
necessário configurar SMTP próprio. Não foi configurado nem comprado um serviço.

- [Restrições e configuração de SMTP](https://supabase.com/docs/guides/auth/auth-smtp).
- [URLs de retorno do QA](https://supabase.com/dashboard/project/qcanceyfwzezvsoimvlc/auth/url-configuration).

A proteção do Supabase contra senhas já vazadas está desativada. A documentação
atual informa que esse recurso exige Pro ou superior. Não houve mudança de plano
nem cobrança autorizada por esta execução.

- [Disponibilidade da proteção de senhas](https://supabase.com/docs/guides/auth/password-security).

O Security Advisor ainda informa as RPCs públicas SECURITY DEFINER, que são
intencionais para o catálogo, horários e reserva. A tabela privada de contadores
tem RLS sem políticas por decisão de negar acesso aos clientes; só a RPC opera
com os privilégios de seu proprietário. Os testes conferem a negação de acesso.

- [RLS sem políticas](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy).
- [RPC pública privilegiada](https://supabase.com/docs/guides/database/database-linter?lint=0028_anon_security_definer_function_executable).

## Executar e publicar com segurança

```sh
npm ci
npm test
```

Depois de mudar scripts inline, execute `node scripts/security-headers.cjs` e
repita os testes. `--check` acusa hashes desatualizados e faz parte de `npm test`.
Os runners remotos continuam restritos ao projeto QA e recebem credenciais apenas
por arquivos privados fora do Git.

O artefato de frontend precisa incluir `mr-security.js`, além dos arquivos já
descritos na entrega, e `config.local.js` gerado para o ambiente correto. Nunca
incluir as contas, sessões, senhas ou arquivos de QA privados na publicação.

Para atualizar um banco existente, usar a migração gerada pelo CLI em
`supabase/migrations/20261107033933_security_hardening.sql`, não o esquema inicial
inteiro. A aplicação desta migração na produção ainda não ocorreu.

`db/rollback-security-hardening.sql` restaura somente as duas RPCs antigas,
preservando os registros de negócio. Ele não restaura os privilégios perigosos,
nem apaga os contadores privados. Esse rollback remove o limite e a filtragem
de logo do servidor; o frontend novo mantém sua própria validação de imagem.
Foi testado em PostgreSQL isolado e não foi executado na produção ou no QA real.

A recuperação de senha foi concluída e confirmada pelo proprietário em teste real (ver atualização abaixo). A restauração completa de um projeto Supabase continua pendente; o ensaio de dados do aplicativo está descrito abaixo. Não foi alterado nem exportado o banco de produção.

## Homologação publicada

- URL: https://meuritmo-seguranca-qa.vercel.app
- Projeto Vercel separado: `meuritmo-seguranca-qa`, `prj_0pd1Twb5pJFfTshxIpcmqzwxabtp`.
- Deploy: `dpl_4tKZNMBPR1pCAG8wZkCH4ESe7QdJ`, READY.
- Código funcional: `c890e01e85406b28a427c0dce55871a8c9017de6`.
- Destino Vercel: production **somente do projeto QA**, para manter URL estável.
- Artefato: HTMLs, `mr-core.js`, `mr-security.js`, logo, `vercel.json` e configuração
  pública exclusiva do Supabase QA. Não inclui scripts QA, senhas ou sessões.
- Acesso público à tela de login; os dados privados continuam exigindo Supabase
  Auth e RLS. A proteção Vercel SSO foi retirada somente desse novo projeto QA.
- HTTP confirmou 200, todos os cabeçalhos e HTML idêntico ao código revisado.
- O arquivo de configuração publicado usa exclusivamente o backend QA e não
  contém chave secreta ou `service_role`.
- Dois smoke tests na URL publicada passaram: reserva pública com CSP/SRI; login,
  vínculo correto do cliente e logout, em tela de celular e sem erro de página.
- Runner: `tests/browser-deployed-qa.py`, restrito aos hosts QA/CDN conhecidos.

O projeto `meuritmo-piloto` permanece no deploy anterior
`dpl_2QS9RotgpZRC3LRYL4YkX4edh6yF`. Nenhum alias ou banco do piloto foi trocado.


## Atualização — 7 de novembro de 2026

- SMTP Gmail configurado pelo proprietário diretamente no painel QA, usando senha de aplicativo. Nenhuma credencial SMTP passou pelo código ou Git.
- Tentativas iniciais retornaram SMTP 535; após substituir a credencial, `/recover` retornou 200 e o proprietário confirmou recebimento na caixa de entrada.
- `recovery.html` e `recovery.js` publicados exclusivamente no projeto QA. Link “Esqueci minha senha” no login; confirmação de senha, tratamento de link expirado, remoção do fragmento sensível da URL e saída da sessão após atualizar.
- O proprietário confirmou que conseguiu alterar a senha pelo link recebido e entrar no aplicativo com a nova senha. Este é o teste real completo da recuperação.
- Campos de nova senha e confirmação possuem controles independentes para mostrar/ocultar, com rótulo e estado acessíveis; senhas permanecem ocultas inicialmente.
- Testes de contrato da tela (`tests/browser-recovery.py`) usam respostas controladas do Auth: solicitação/retorno, controles de visibilidade em 390 × 844, senhas diferentes sem atualização, atualização/saída e link expirado. Não substituem o teste real confirmado acima.
- Nova execução: 23 regressões + 16 verificações RLS + 4 de imagem + 20 SQL de segurança, e hashes CSP, passaram.
- Smoke publicado repetido: reserva pública, vínculo do cliente ao dono, login e logout passaram com CSP/SRI.
- `tests/backup-qa.mjs` exportou apenas os estados e perfis das duas contas fictícias do QA com seus acessos normais. Gravou JSON privado temporário, restaurou em PGlite vazio com o esquema atual e verificou dados, revisões e isolamento. O arquivo temporário foi removido.
- Este ensaio NÃO restaura Auth gerenciado, configurações SMTP, sessões, Storage ou o projeto Supabase completo. Não se trata de backup de produção nem de comprovação de recuperação de desastre.
- Modelo em português: `emails/recovery.html`, assunto “Recupere seu acesso ao MeuRitmo”, botão “Criar minha nova senha”. Preparado no Git; ainda requer aplicação manual em Auth > Email Templates > Reset Password no painel QA, pois a conexão disponível não altera modelos Auth.
- Entrega a um endereço fora da equipe ainda não foi exercitada. O teste recebido foi no endereço do proprietário. Antes de convidar as dez pessoas, validar cadastro e confirmação de uma delas com consentimento.
- Limites de envio Gmail/Supabase e o plano de hospedagem devem ser compatíveis com o uso pretendido. Nenhum domínio, plano pago ou serviço foi comprado.
- As proteções SQL/frontend continuam em homologação; produção não recebeu migração nem novo deploy.

### Próximas etapas de liberação

1. Aplicar o modelo de e-mail em português no QA e confirmar aparência no celular.
2. Validar cadastro de um participante externo, sem adicioná-lo como administrador da organização.
3. Revisar e incorporar o PR de segurança; planejar backup/recuperação e aplicação da migração no ambiente destinado ao piloto.
4. Convidar primeiro um participante, verificar sua agenda e isolamento, e então os outros nove.

Não usar contas fictícias ou senhas de QA compartilhadas com participantes. Cada pessoa deve criar sua própria conta. O projeto QA contém registros de ensaio e não é apresentado como produção limpa.


### Aceitação final do e-mail pelo proprietário

O proprietário salvou o modelo em português no painel QA e confirmou recebimento com cores e botão, abertura do link e presença dos controles de visibilidade de senha. E-mail de recuperação e tela aceitos. Cadastro/entrega de confirmação para participante externo continuam adiados; não se confundem com o teste de recuperação do proprietário.
