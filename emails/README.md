# E-mails de acesso do MeuRitmo

Os modelos usam o logotipo do aplicativo e um botão para a ação esperada em cada mensagem.

| Modelo no Supabase | Assunto | Corpo em HTML |
| --- | --- | --- |
| Confirm sign up | Confirme sua conta no MeuRitmo | [confirm-signup.html](confirm-signup.html) |
| Reset password | Recupere seu acesso ao MeuRitmo | [recovery.html](recovery.html) |

## Aplicação no endereço oficial

1. Abra os [modelos do Supabase de produção](https://supabase.com/dashboard/project/aecaolbmghqsjxzzhrml/auth/templates).
2. Em cada modelo, preencha **Subject** com o assunto acima e, em **Body → Source**, cole todo o HTML correspondente. Salve cada modelo.
3. Use uma conta nova no [MeuRitmo oficial](https://meuritmo-piloto.vercel.app/) para receber o e-mail de cadastro. Confirme o endereço e entre. Peça uma recuperação pelo link **Esqueci minha senha** e confira o segundo e-mail.

Preserve `{{ .ConfirmationURL }}` no botão. O Supabase insere o endereço de confirmação ou recuperação no momento do envio. O logo usa a URL pública do MeuRitmo e tem texto alternativo. Preserve `/assets/meuritmo-logo.png` em futuras publicações da Vercel.

A prévia foi conferida em Chromium nas larguras de 320, 390 e 720 px e com a imagem bloqueada. Em 26/11/2026, Giovanni confirmou que salvou os dois modelos no Supabase oficial após ativar o SMTP personalizado. O envio real em produção ainda precisa ser validado. O modelo anterior de recuperação, aprovado em homologação, segue no histórico da branch de publicação.
