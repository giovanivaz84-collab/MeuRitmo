# Status do MeuRitmo

## Versão

**0.10.25** — frontend recuperado da publicação do piloto na Vercel em 6 de novembro de 2026. O pacote usa configuração Supabase separada dos HTMLs para excluir chaves do repositório. A versão 0.10.21 foi usada em um ambiente isolado para T104 e T105.

## Pronto

- Visão, Agenda, Clientes, Serviços, Dinheiro, Fechamento, Resultados e Meu Negócio.
- Cadastro com confirmação de e-mail e login já exercitados em contas de homologação.
- Página pública por negócio e agenda interna com sincronização. A leitura direta dos registros operacionais foi conferida com as permissões das duas contas existentes.
- Layout de Resultados com zoom de 200% aprovado pelo proprietário no T103.
- Código do frontend, dependência identificada, instruções locais e esquema SQL inicial sem dados.

## Pendências antes do piloto externo

- Verificar cadastro com e-mail fora da equipe, remetente e limites de entrega. A recuperação de senha precisa de um fluxo validado. A revisão do frontend recuperado não encontrou chamada ao método de recuperação do Supabase.
- Validar duas agendas públicas ponta a ponta, incluindo vínculo correto da reserva e rejeição de horário já ocupado.
- Validar o primeiro uso no celular e a persistência do atendimento e do pagamento.
- Validar backup e restauração em ambiente separado. O esquema inicial foi reconstruído a partir dos metadados de produção e ainda precisa ser aplicado e testado em um Supabase vazio.
- Resolver hospedagem para o piloto com até 10 profissionais. A equipe está no Vercel Hobby e o Vercel Agent orientou usar Pro para esse formato de piloto. O Supabase está no Free.
- Definir e implementar teste com prazo por negócio, assinatura e renovação. A proposta prevê consulta do histórico no estado de pagamento pendente e preservação dos dados após renovação.

## Decisões importantes

- Crédito segue o prazo cadastrado em Meu Negócio, com 30 dias corridos como padrão. Pagamento posterior tem vencimento escolhido ou recebe o padrão de 30 dias corridos após a execução.
- A agenda pública expõe somente as informações necessárias ao agendamento. A chave Pix fica no cadastro do profissional.
- As contas compartilham o mesmo banco, com políticas de acesso por proprietário. As funções públicas ficam limitadas aos fluxos de catálogo, disponibilidade e reserva.
- O piloto externo deve validar a rotina real dos profissionais antes da oferta de assinatura.
