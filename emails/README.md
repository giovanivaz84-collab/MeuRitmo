# Recuperação de senha — QA
No Supabase de testes, Auth > Email Templates > Reset Password:
Assunto: Recupere seu acesso ao MeuRitmo
Corpo HTML: copiar recovery.html desta pasta. Preservar {{ .ConfirmationURL }} para manter o token seguro gerado pelo Supabase.
Este arquivo não altera automaticamente o modelo no painel. Não colocar credenciais SMTP no repositório.
