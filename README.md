# MeuRitmo 0.10.25

Aplicativo web de agenda, clientes, serviços e finanças para profissionais independentes.

## Dependências

- Navegador moderno com acesso à internet.
- Supabase Auth e PostgreSQL com o esquema em `db/schema.sql`.
- Supabase JavaScript **2.89.0**, carregado pelo jsDelivr nas duas páginas. Não há instalação npm nem etapa de compilação.
- Python 3 para o servidor local, que usa apenas a biblioteca padrão.

## Executar localmente

1. Em um **projeto Supabase novo e separado do piloto**, execute `db/schema.sql` no SQL Editor. O arquivo cria somente a estrutura do aplicativo e as permissões. Não contém dados das contas.
2. Em Authentication, habilite e-mail e senha e configure a URL do site para `http://127.0.0.1:8000` no projeto de teste. Adicione essa URL à lista de redirecionamentos permitidos.
3. Copie `config.example.js` para `config.local.js` na raiz. Preencha com a URL do projeto de teste e a chave **publishable** do mesmo projeto. Esse arquivo é ignorado pelo Git. O navegador só pode usar a chave pública, jamais uma chave secreta ou service_role.
4. Execute `python3 serve.py` (no Windows, `py serve.py`). Abra [http://127.0.0.1:8000](http://127.0.0.1:8000).
5. Crie uma conta de teste, confirme o e-mail e entre. Configure um negócio fictício e publique um serviço para conferir o link de agendamento. Para testar a entrega a endereços externos, verifique o remetente e os limites em Authentication no Supabase.

## Estrutura

- `index.html`, `mr-core.js` e `mr-security.js` — painel, regras e validação segura de imagens.
- `agenda/index.html` — página de agendamento público.
- `assets/` — recursos visuais.
- `db/schema.sql` — estrutura recuperada do banco em uso, preparada para inicializar um projeto vazio.
- `vercel.json` — redirecionamento interno das URLs de agenda.

Para uma futura publicação, disponibilize `config.local.js` na raiz do artefato por meio do processo de deploy, mantendo-o fora do Git. Configure no Supabase o endereço HTTPS correspondente. Consulte [STATUS.md](STATUS.md) para a situação do piloto.

## Testes de regressão e do esquema

O frontend continua sem etapa de compilação. O npm é usado apenas para QA.
Com Node.js 24.22.1 e npm, execute:

```sh
npm ci
npm test
```

- `npm run test:regression`: 23 testes recuperados do pacote QA para 0.10.25.
- `npm run test:schema`: 16 checagens em PGlite 0.5.15, incluindo instalação do SQL sem transformações, as seis políticas, isolamento de leitura/escrita entre duas identidades, rejeição de troca de proprietário, bloqueio anônimo e conflito PT409.

PGlite usa Auth simulado. Não substitui cadastro, login, PostgREST ou reserva
pública em um Supabase vazio. Os resultados e bloqueios desta correção estão em
[VALIDACAO_RLS.md](VALIDACAO_RLS.md). Não execute o esquema inicial em produção.



## Proteções adicionais

Consulte [VALIDACAO_SEGURANCA.md](VALIDACAO_SEGURANCA.md) para os testes de logo, cabeçalhos, limite de reservas, migração e rollback. O esquema inicial inclui essas proteções; bancos existentes usam a migração específica. A aplicação na produção permanece separada da homologação.

## Comunicação assistida pelo WhatsApp

- **Agenda:** a aprovação mantém a operação atual e utiliza o modelo de mensagem configurado.
- **Visão:** em "Próximas 2 horas", cada atendimento futuro aprovado pode abrir uma mensagem de lembrete e solicitação de presença. A Agenda também disponibiliza a ação em horários futuros.
- A presença é registrada manualmente (não registrada, aguardando resposta, confirmada, solicitou reagendamento); não altera a aprovação, não bloqueia/libera horários e não envia mensagens. Um reagendamento efetivo limpa a confirmação anterior.
- **Finalização:** depois de salvar o atendimento, é possível dispensar ou preparar um agradecimento. O botão também existe no histórico de atendimentos realizados do cliente. Não cria pendências e não altera o pagamento.
- **Meu Negócio > Mensagens pelo WhatsApp:** os três modelos são editáveis, com campos `{nome}`, `{servico}`, `{data}`, `{hora}`, `{negocio}`. Textos vazios usam os padrões. O destaque da confirmação pode ser configurado para 30, 60 ou 120 minutos antes, sem mudar o período de duas horas da Visão.
- O envio é feito manualmente no WhatsApp (comum ou Business). O aplicativo não consulta mensagens, não infere envio/entrega/resposta e não faz disparos. Não usa API paga nem requer migração SQL; os novos campos são salvos no JSON privado existente.

QA: `npm run test:whatsapp` usa as funções e os manipuladores reais do HTML em ambiente Node isolado, com estado fictício e abertura do WhatsApp interceptada. Para homologação, testar no navegador/celular com conta fictícia separada, incluindo abertura do WhatsApp real, retorno à Visão, sincronização, conclusão com recebimento integral/parcial/nenhum/crédito e ausência de telefone. Não enviar mensagens a clientes de produção durante QA.
