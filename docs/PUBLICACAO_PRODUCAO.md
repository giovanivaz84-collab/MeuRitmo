# MeuRitmo — liberação no endereço oficial

O projeto Vercel `meuritmo-piloto` serve a versão aprovada para o piloto. [Endereço oficial](https://meuritmo-piloto.vercel.app/)

- Código publicado. Commit [`eb5d0ba`](https://github.com/giovanivaz84-collab/MeuRitmo/commit/eb5d0ba8cc2205ff51d725f5d7a51750941e0bee), branch `release/piloto-fechado`. Inclui segurança, recuperação de senha, Dinheiro, categorias de despesa, consultorias e acessibilidade. O visual segue a revisão validada para o piloto.
- Banco oficial. O Supabase `aecaolbmghqsjxzzhrml` foi reativado após pausar o projeto separado do ensaio de restauração. O proprietário autorizou e confirmou a remoção das duas contas antigas e dos seus dados para iniciar o uso do zero. Uma transação apagou os usuários do Auth e conferiu a limpeza por cascata. A leitura posterior confirmou zero contas, identidades, sessões, estados e perfis. O ensaio de backup e restauração anterior corresponde ao banco de homologação.
- Segurança do banco. A migração `security_hardening` consta no histórico oficial como `20261126113759`. Conferi RLS ativo nas duas tabelas do app e na tabela privada de controle de reservas, seis políticas para usuários autenticados, permissões restritas e acesso público às funções de catálogo e reserva.
- Vercel. O alias oficial aponta para o deploy `dpl_Hf6Yopjnaf7njzGsvH3HwHsCFhK4`, com status READY. Sete arquivos conferidos por hash correspondem ao código aprovado. Os cabeçalhos HTTP e a conexão exclusiva do frontend ao Supabase oficial também passaram.
- Navegador. Em Chromium no tamanho de celular, login e formulário de cadastro abriram, o link Esqueci minha senha abriu a página correta, e a agenda pública consultou o banco vazio. O Supabase respondeu com os endereços oficiais esperados nos redirecionamentos de cadastro e recuperação verificados. A configuração pública informa que o cadastro está habilitado e exige confirmação por e-mail.
- Piloto. A entrega real da mensagem de cadastro em produção e o primeiro fluxo completo com uma conta nova ficam para o primeiro participante. A recuperação e a reserva com dados foram verificadas em homologação. O diagnóstico de spam foi adiado por decisão do proprietário.
- Retorno. O deploy anterior do mesmo projeto é `dpl_2QS9RotgpZRC3LRYL4YkX4edh6yF`. O painel de Deployments permite voltar a esse frontend. Isso preserva a possibilidade de retorno do código. As duas contas removidas e os respectivos registros foram apagados por decisão do proprietário. [Deployments na Vercel](https://vercel.com/giovanivaz84-4135/meuritmo-piloto/deployments)

O ambiente de homologação e o [relatório do piloto](VALIDACAO_ETAPA_1_PILOTO.md) continuam disponíveis para reproduzir os testes.

## Modelos de e-mail

Os modelos de confirmação de conta e recuperação de senha foram preparados e conferidos em tela pequena. Em 26/11/2026, Giovanni confirmou o salvamento dos dois modelos no Supabase oficial. A primeira entrega de cada mensagem ainda precisa ser validada. Veja [os modelos e as instruções](../emails/README.md).
