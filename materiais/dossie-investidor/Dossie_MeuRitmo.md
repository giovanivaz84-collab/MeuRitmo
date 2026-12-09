@capa
# MeuRitmo
## Do cadastro ao fechamento do mês
Agenda, clientes e finanças para quem trabalha por conta própria.

Dossiê de produto para investidor anjo

@destaque
Um profissional cadastra o serviço, compartilha a agenda, atende, registra o pagamento e acompanha quanto o serviço contribuiu para o negócio. O MeuRitmo reúne essa sequência em uma única rotina.
@end

**O caso demonstrado.** Ana, do Studio Exemplo, atende com hora marcada. O dossiê segue seu primeiro cadastro e mostra como quatro atendimentos geram vendas, recebimentos, custos, valores em aberto e resultado mensal.

**Estágio.** Produto implementado com histórico de homologação e uso de teste. A validação técnica, a disponibilidade por ambiente e os indicadores comerciais são tratados nas últimas páginas.

23 de novembro de 2026 · Revisão para circulação privada

===

@sumario
# Como ler este dossiê
O percurso segue a rotina de Ana. As capturas, quando presentes, mostram o aplicativo em demonstração local com dados fictícios. Outubro de 2026 é o mês analisado. A consulta foi simulada em 23 de novembro, quando ainda havia recebimentos de outubro pendentes.

@indice

===

@visao
# O problema que o produto resolve
## Público inicial
O foco é o profissional de serviços com hora marcada que administra o próprio negócio, sobretudo aquele que já conversa com clientes pelo WhatsApp. Salões individuais, profissionais de beleza e outros prestadores com atendimentos agendados são perfis a avaliar no piloto. O Studio Exemplo ilustra esse recorte.

## Onde se perde trabalho
**Antes de atender.** A disponibilidade fica em um lugar, o preço e a duração em outro, e acertar o horário exige mensagens repetidas.

**Depois de atender.** Nem sempre o registro do serviço guarda o que foi pago, a data de vencimento ou o que ainda depende do cartão. Na hora de cobrar, é preciso localizar o combinado.

**No fim do mês.** Compra de materiais, retiradas pessoais e recebimentos de meses diferentes podem ser lidos como se pertencessem à mesma medida.

## A proposta do MeuRitmo
O serviço cadastrado informa preço, duração e custos. O atendimento usa esses dados e, quando concluído, passa a compor o faturamento e o histórico. Pagamentos, vencimentos e repasses alimentam leituras financeiras distintas. O profissional ainda registra e confere o que ocorreu. A economia esperada vem de reaproveitar informações e encontrar as pendências no lugar certo.

@destaque
**Hipótese comercial.** O profissional ganha valor logo que agenda ou recebe um pedido e volta ao produto quando precisa cobrar, organizar o dia ou ler o mês. O piloto deve medir se isso se traduz em uso recorrente e disposição a pagar.
@end

===

@cadastro
# 1. Crie a conta e entre no aplicativo
## O primeiro acesso
1. Na entrada do MeuRitmo, escolha **Criar minha conta** e informe e-mail e senha.
2. Quando a confirmação por e-mail for exigida pelo ambiente, abra a mensagem e siga o link. Volte ao MeuRitmo e entre com a senha.
3. Ao acessar, informe como quer ser chamado. Esse nome aparece na área privada e pode ser alterado pelo lápis. O nome comercial é preenchido em Meu Negócio.
4. A tela Visão é o ponto de partida. Abra o menu lateral para acessar cadastro, agenda, finanças e demais áreas.

## Quando a pessoa esquece a senha
O fluxo de recuperação solicita o e-mail e orienta o usuário a seguir o link recebido. Na redefinição, os campos para a senha nova e sua confirmação têm controles independentes de visibilidade. O usuário volta a entrar com a senha atualizada.

## O que vale medir
Tempo até o primeiro acesso, proporção de cadastros que confirmam o e-mail e pedidos de ajuda. Nos testes relatados pelo proprietário, participantes de fora da equipe conseguiram entrar. Houve relatos de mensagens na pasta de spam, um ponto a acompanhar antes de ampliar convites.

@dupla cadastro,157,420,Cadastro por e-mail | visao,0,380,Entrada na tela Visão

===

@servicos
# 2. Cadastre o serviço que será oferecido
## O que Ana preenche
No menu **Serviços**, Ana abre **Novo serviço**. Cadastra Design de sobrancelhas por R$ 100, com duração de 60 minutos. Informa R$ 20 de material consumido e R$ 5 de outros custos diretos por atendimento. São valores fictícios usados na análise de outubro.

## Decida como o serviço aparece
- **Visibilidade.** Um serviço ativo pode ser mostrado na página pública conforme sua configuração. Serviços arquivados ficam fora da oferta ativa.
- **Confirmação.** Escolha se o pedido exige análise do profissional ou confirmação automática, respeitando as regras da agenda. Ana opta pela confirmação manual.
- **Disponibilidade.** Configure os dias e períodos em que o serviço pode ser oferecido. A duração deve caber na faixa disponível.
- **Custos.** Se o serviço não consome material, informe zero. Se o custo ainda é desconhecido, deixe-o em apuração e regularize antes de interpretar o resultado.

## Como o cadastro reduz retrabalho
Preço e duração são reaproveitados no agendamento. Os custos diretos entram na leitura dos serviços realizados. Os lançamentos históricos preservam seus valores registrados. Assim, reajustar um preço no catálogo não equivale a refazer vendas antigas.

@dupla servico,0,475,Formulário de serviço com preço e duração | catalogo,0,186,Catálogo de serviços ativos

===

@negocio
# 3. Complete Meu Negócio
## Identificação para quem será atendido
Ana cadastra Studio Exemplo, telefone profissional e endereço completo. Confere a localização no mapa e pode usar foto ou logotipo do negócio. Revê esses dados antes de divulgar a página, pois fazem parte das informações exibidas ao cliente.

## Aviso de pendências
Ana escolhe 18h. A partir desse horário, quando abre o aplicativo, a tela inicial a orienta a rever o que ficou para resolver. O aviso depende da abertura do MeuRitmo. Se não houver pendências, a tela indica que está tudo em dia.

## Configure cobrança e prazo do cartão
A chave Pix cadastrada pode ser aproveitada em uma cobrança preparada para WhatsApp. O profissional revisa e envia a mensagem. O prazo de repasse da maquininha é informado em dias corridos. Na ausência de outro prazo, a referência é 30 dias para novas operações de crédito. Alterações posteriores não recalculam previsões já gravadas.

**Benefício.** Uma configuração atende a três necessidades distintas: apresentar o negócio, apoiar a cobrança e prever quando o dinheiro de uma venda no crédito deve entrar.

@dupla negocio,0,360,Identificação do negócio | aviso,0,259,Horário do aviso na tela inicial

===

@publicacao
# 4. Compartilhe a agenda do negócio
## Prepare o link
Em **Meu Negócio → Minha agenda online**, Ana verifica se completou os dados obrigatórios e se tem um serviço ativo, visível e com disponibilidade. Ela abre a página pública para conferir a apresentação, depois copia ou compartilha o link.

O endereço é associado à página do negócio. Editar nome ou logotipo preserva o endereço já divulgado. O mesmo link pode ser enviado em uma conversa ou publicado na bio do Instagram.

## O ponto de vista do cliente
Ao abrir a página, o cliente consulta identificação, localização e contato do negócio e escolhe o serviço. Depois seleciona dia e horário entre as opções oferecidas e informa os dados pedidos para a solicitação. A disponibilidade observada depende dos registros e das regras do serviço.

## O que muda para Ana
Ela pode enviar um link quando alguém pergunta se há vaga, em vez de listar cada horário por mensagem. A página pública expõe as informações necessárias ao agendamento e mantém o restante da rotina na área privada.

@dupla compartilhar,0,402,Controles de abertura e compartilhamento | publica,410,780,Escolha de serviço e dia em prévia interna

===

@agenda
# 5. Transforme o pedido em compromisso
## Dois caminhos chegam à mesma Agenda
**Pelo link.** Com confirmação manual, a solicitação aparece para Ana avaliar. Ela decide se confirma ou recusa. A confirmação automática pode ser escolhida por serviço. Quando outra reserva ocupa a vaga antes da conclusão, a tentativa é tratada como conflito e o cliente recebe retorno sobre a disponibilidade.

**Pelo profissional.** Ana pode criar um compromisso diretamente na Agenda ou no cadastro do cliente. Seleciona a pessoa, o serviço, o dia e o horário. A agenda considera duração, disponibilidade e bloqueios. O aplicativo também oferece o fluxo de encaixe excepcional quando Ana toma essa decisão.

## Organize os próximos horários
A Agenda tem visões de dia, semana e mês. Períodos de bloqueio ajudam a evitar marcações incompatíveis com a rotina. Ao propor um reagendamento, o horário novo não fica reservado pela proposta enquanto aguarda resposta. Antes de confirmar, Ana confere se a faixa continua disponível.

## O dia na tela Visão
A tela inicial mostra o atendimento atual, os próximos compromissos e os grupos que exigem ação. Uma solicitação imediata pode ser destacada. Horário encerrado sem conclusão vira pendência para decidir o que aconteceu. Se houver intervalo compatível com um serviço, o app pode ajudar a preparar sua divulgação.

@dupla agenda,0,420,Vista diária da Agenda | atencao,0,197,Exemplo de pendências na Visão

===

@clientes
# 6. Acompanhe cada cliente
## Abra o cadastro certo
A aba **Clientes** permite pesquisar pelo nome ou telefone, editar os dados e iniciar outro agendamento com o cadastro já vinculado. Quando existe telefone, Ana pode abrir uma conversa no WhatsApp. A associação com o cadastro ajuda a manter o histórico e o crédito vinculados à pessoa correta.

## Leia o histórico antes de cobrar ou remarcar
A ficha mostra atendimentos realizados, faturamento acumulado, histórico de serviços e ocorrências. Nos detalhes podem aparecer pagamentos registrados, saldo a receber, vencimento e previsão de repasse no cartão. Valores vencidos recebem destaque.

**Exemplo da cliente B.** O atendimento de 15/10 custou R$ 100. Ela pagou R$ 50 por Pix no dia. Os R$ 50 restantes tinham vencimento em 15/11. Na consulta simulada de 23/11, o saldo está atrasado.

## Prepare a cobrança com os dados do próprio registro
Ana pode reunir os valores vencidos em uma mensagem para WhatsApp, revisar o texto e enviá-lo. A chave Pix pode seguir na mensagem quando cadastrada. Após receber de fato, ela registra o pagamento correspondente.

@dupla clientes,0,445,Lista e busca por cliente | cliente,0,500,Ficha com saldo vencido e ação de cobrança

===

@conclusao
# 7. Finalize o atendimento e registre o pagamento
## O atendimento concluído entra nas vendas
Na Agenda ou na Visão, Ana abre as ações do compromisso e escolhe **Finalizar atendimento**. Confere os valores e registra o desfecho. A venda concluída é considerada pelo seu dia de atendimento. A data de entrada em caixa segue o recebimento ou a regra de repasse.

## Formas que mudam a leitura financeira
| O que ocorreu | Como acompanhar |
| Pagamento integral por Pix | O atendimento compõe vendas e o pagamento entra no caixa pela data registrada. |
| Pagamento parcial | Registre o valor pago. O restante aparece como saldo do cliente, com a data combinada. |
| Cliente ficou de pagar depois | Registre a data de vencimento. O fluxo oferece, quando aplicável, uma sugestão de 30 dias corridos para o saldo. |
| Pagamento integral por cartão de crédito | O cliente fica quitado no atendimento e o valor entra na previsão de repasse da operadora. |

Quando há mais de uma forma de pagamento, cada parcela segue sua regra. No caso do cartão, a previsão pode aparecer no caixa do produto quando a data chega. Ana confere a movimentação bancária separadamente.

@foto finalizar,0,368,Formulário de conclusão do atendimento em demonstração

===

@excecoes
# 8. Resolva faltas, cancelamentos e adiantamentos
## Registre o que aconteceu com o horário
Se o atendimento não ocorreu, use o desfecho adequado nas ações do agendamento. Um compromisso em atraso sem decisão permanece como pendência. A distinção importa para a Agenda, o histórico do cliente e a leitura das vendas realizadas.

## Trate o dinheiro já recebido
O profissional pode registrar pagamento antecipado pelo fluxo do atendimento. Se houver cancelamento ou falta com adiantamento, a Visão ajuda a encontrar o caso que exige resolução. As alternativas implementadas incluem devolução integral ou conversão em crédito para aquele cliente, conforme o caso.

**Exemplo.** Uma cliente antecipou R$ 30 e cancelou. Se Ana devolver, registra a saída da devolução e preserva a memória da entrada. Se optar por crédito, o saldo acompanha o cadastro e pode abater um atendimento futuro. O abatimento não representa uma segunda entrada de dinheiro.

## Preserve a situação de cada registro
| Estado | Ação de Ana |
| Pedido aguardando | Verificar horário e aprovar ou recusar. |
| Proposta de reagendamento | Acompanhar a resposta e conferir disponibilidade antes de concluir. |
| Atendimento sem conclusão | Confirmar que foi realizado ou registrar o desfecho adequado. |
| Adiantamento em aberto | Resolver o valor antes de interpretar a posição do cliente e do caixa. |

A homologação histórica deixou o estorno parcial fora do piloto. Um caso assim exige tratamento operacional compatível com a versão em uso.

===

@dinheiro
# 9. Acompanhe contas, vendas e recebimentos
## Comece pela lista de contas
Na aba **Dinheiro**, Ana alterna entre **A pagar** e **A receber**. Pode filtrar todas, vencidas, de hoje e próximas, abrir detalhes e consultar o histórico. A lista de hoje indica o que exige ação imediata. Os compromissos seguintes ajudam a organizar os próximos dias.

## Registre uma nova despesa
Preencha descrição, valor e vencimento, escolha o tipo e informe o mês de referência. Indique se vai pagar depois ou se já pagou. Quando o pagamento existiu, registre a data real e a forma. Em uma despesa mensal, a repetição cria a obrigação de cada mês. Ana registra cada pagamento efetivo.

## Distinga os tipos de gasto
- **Conta do negócio.** Aluguel, água, energia, telefone ou internet são exemplos de despesas do funcionamento.
- **Compra de materiais.** Registra a aquisição. O custo do material usado em cada serviço é acompanhado a partir dos atendimentos.
- **Retirada pessoal.** É dinheiro que sai para o dono. Entra na leitura das saídas de caixa e é tratado separadamente do custo operacional.

## Quando houver venda avulsa
Use **Nova venda** na área de recebimentos para registrar uma venda fora do agendamento. Conforme o tipo, informe valor, data e situação, e revise os custos quando necessários à leitura do resultado.

@dupla contas-pagar,0,455,Contas e filtros de vencimento | despesa,0,430,Valor, vencimento e categoria

===

@receber
# 10. Saiba de quem o dinheiro vai chegar
## Saldos do cliente
Uma venda pode estar realizada e ainda ter pagamento em aberto. Ana verifica o cliente, o saldo e a data combinada. Quando recebe parte, o restante continua pendente. Quando recebe o total, a obrigação do cliente é quitada.

## Previsão de repasse
No cartão de crédito, Ana acompanha a data prevista da operadora. No exemplo, a venda de 29/10 foi integralmente paga no crédito, com repasse de R$ 100 previsto em 28/11. Em 23/11, esse valor é uma previsão de entrada futura. Cobrar o cliente seria incorreto, pois ele já concluiu sua parte.

## O que fazer com os registros antes do mês virar
1. Conferir o que foi pago e o saldo de cada pessoa em atraso.
2. Checar a data do repasse previsto e comparar com o extrato da operadora ou do banco.
3. Revisar vencimentos e pagamentos das despesas, principalmente as recorrentes.
4. Conferir se o registro foi sincronizado antes de trocar de aparelho.

**Benefício.** O profissional pode decidir se a próxima ação é cobrar um cliente, aguardar a operadora, corrigir um registro ou reservar dinheiro para uma conta.

@foto contas-receber,0,450,Contas a receber em um momento da demonstração

===

@mes
# 11. Reconstrua o mês de outubro
O Studio Exemplo realizou quatro serviços de R$ 100. Cada atendimento consumiu R$ 20 em material e teve R$ 5 de outros custos diretos. Os números abaixo são fictícios e foram conferidos nas telas de Resultados com a mesma amostra.

## Atendimentos realizados
| Data e cliente | Venda | Pagamento e saldo |
| 08/10 · Cliente A | R$ 100 | R$ 100 por Pix em outubro. |
| 15/10 · Cliente B | R$ 100 | R$ 50 por Pix em outubro e R$ 50 a receber em 15/11. |
| 29/10 · Cliente C | R$ 100 | R$ 100 no crédito. Cliente quitado, repasse em 28/11. |
| 30/10 · Cliente D | R$ 100 | R$ 100 a receber em 30/11. |
| **Total em vendas** | **R$ 400** | **R$ 150 entraram em outubro.** |

## Despesas lançadas
| Registro | O que foi pago | Onde afeta outubro |
| Conta fixa do espaço | R$ 80 | Caixa e custo do período. |
| Compra de material | R$ 60 | Caixa. O resultado usa o consumo dos atendimentos. |
| Retirada pessoal | R$ 30 | Caixa, em uma categoria própria. |
| **Total de saídas registradas** | **R$ 170** | **Compra e consumo podem cair em datas diferentes.** |

O custo direto de R$ 5 por atendimento foi informado no serviço. O exemplo não lança um pagamento separado para esse custo em outubro. Num caso real, Ana também registra a saída efetiva, na sua data, quando ela ocorrer. Parte dos materiais consumidos pode vir de compras anteriores. O exemplo não pressupõe um controle de estoque.

@destaque
A partir dos R$ 400 de vendas, restaram R$ 150 em saldo de clientes e R$ 100 previstos da operadora na data da consulta. A entrada de outubro foi R$ 150.
@end

===

@resultado
# 12. Leia o resultado do mês
## Vendas menos custos do período
| Medida | Cálculo | Valor |
| Vendas realizadas | 4 × R$ 100 | R$ 400 |
| Material consumido | 4 × R$ 20 | R$ 80 |
| Outros custos diretos | 4 × R$ 5 | R$ 20 |
| Conta fixa de outubro | Mês de referência de outubro | R$ 80 |
| **Custos do período** | **R$ 80 + R$ 20 + R$ 80** | **R$ 180** |
| **Resultado estimado** | **R$ 400 − R$ 180** | **R$ 220** |

## Por que a compra de R$ 60 não entra outra vez
O cálculo de resultado utiliza o material consumido pelos serviços realizados. O valor pago por compras de materiais aparece nas saídas de caixa. Somar de novo o preço da compra como consumo duplicaria medidas de naturezas diferentes. A retirada pessoal também aparece no caixa em sua categoria.

## Se faltar informação
Um serviço vendido com custo de material em branco pode deixar o resultado indicado como **Em apuração**. Zero registrado indica ausência de custo de material. Ana confere o dado em vez de preencher zero só para encerrar a revisão.

@foto outubro-resumo,0,147,Painel de outubro com os três valores conferidos

===

@caixa
# 13. Reconcilie o caixa e os recebíveis
## Entradas menos saídas do período
Outubro teve R$ 150 de entradas registradas e R$ 170 de saídas, uma diferença de **−R$ 20**. O resultado estimado foi **R$ 220** no mesmo mês. A diferença vem do calendário dos pagamentos e de quais desembolsos formam os custos.

| Depois de outubro | Valor | Tratamento |
| Saldo da cliente B | R$ 50 | Vencido em 15/11 na consulta de 23/11. |
| Saldo da cliente D | R$ 100 | A receber em 30/11. |
| Operadora do cartão | R$ 100 | Repasse previsto em 28/11. |

O caixa da tela mostra movimentações registradas no período. Para saber o saldo real da conta, Ana confere o saldo de partida, as entradas e saídas do extrato e eventuais diferenças. Registros de crédito antigos sem data de repasse confiável podem exigir apuração.

## O painel ajuda a responder duas perguntas
**Quanto sobrou da atividade?** Ana verifica receitas e custos do período na leitura de resultado.

**O dinheiro acompanhou as vendas?** Na movimentação do mês, Ana vê que parte das vendas ainda vai virar dinheiro e que houve saídas do caixa que não compõem custo operacional.

@foto outubro-caixa,9,365,Resumo de entradas, saídas e diferença na tela do mês

===

@fechamento
# 14. Feche a revisão do mês
## Faça a conferência em sequência
1. Na **Visão**, resolva atendimentos sem conclusão, pedidos, recebimentos sem data e adiantamentos que exigem uma decisão.
2. Em **Dinheiro**, registre o que foi efetivamente pago e recebido. Compare com extratos e separe o que ainda está pendente ou previsto no cartão.
3. Em **Resultados → Mês**, volte ao mês encerrado. Confira vendas realizadas, custos, materiais utilizados e resultado estimado.
4. Abra **Entradas e saídas** e confira as datas de movimentação. O mês do custo, o vencimento da conta e a data em que saiu dinheiro podem ser diferentes.
5. Observe **Comparar meses** quando houver meses encerrados elegíveis, com registros suficientes. Use **Seus serviços** para comparar a contribuição por hora e a contribuição total de cada serviço realizado.
6. Escolha o que revisar no próximo mês. Por exemplo, atualizar o custo de insumos e acompanhar os R$ 150 que clientes ainda devem.

## Entenda a contribuição por hora
Em cada serviço de R$ 100, Ana desconta R$ 20 de material e R$ 5 de outros custos diretos. Restam R$ 75. Como dura uma hora, a contribuição cadastrada é **R$ 75/h**. Os quatro atendimentos contribuem R$ 300 antes da conta fixa. Com a conta de R$ 80, o resultado estimado é R$ 220.

Com o mesmo preço e custo direto, dois serviços contribuem o suficiente para cobrir a conta fixa de R$ 80 do exemplo. Essa estimativa depende da combinação de serviços e dos custos cadastrados.

**Escopo do fechamento.** Trata-se de uma conferência gerencial no painel mensal. O percurso apresentado não bloqueia o período para alterações nem produz fechamento contábil ou fiscal.

@foto outubro-servicos,0,260,Contribuição por hora cadastrada, na tela de outubro

===

@apoio
# 15. Use o suporte ou aprofunde a análise
## Ajuda e suporte
A área de ajuda prepara uma conversa com o suporte via WhatsApp. O usuário confere a mensagem e envia. É outro caminho para registrar dúvidas sobre o uso e orientar o primeiro mês de acompanhamento.

## Consultorias
O profissional pode solicitar um atendimento personalizado com um especialista MeuRitmo sobre três problemas:

- **Quanto custa realizar meu serviço?** Levantar rendimento das embalagens, quantidades usadas, perdas e outros gastos e registrar uma ficha de custo.
- **Quanto devo cobrar pelo meu serviço?** Avaliar custos diretos, duração, taxas, descontos e contribuição para as despesas.
- **Entenda os números do seu negócio.** Fazer uma leitura orientada de material comprado e consumido, margem de contribuição, resultado e ponto de equilíbrio.

O botão prepara uma mensagem de WhatsApp com o tema e, quando disponíveis, o nome do profissional e do negócio. As partes combinam contratação e horário nesse contato. O proprietário aprovou R$ 100 por 60 minutos para a oferta de consultoria em homologação. Receita e conversão desse serviço ainda precisam ser comprovadas.

@foto consultorias,0,435,Consultoria oferecida na versão de homologação

===

@tecnologia
# Produto e operação técnica
## Como a aplicação está organizada
O MeuRitmo usa HTML, CSS e JavaScript na interface, com hospedagem na Vercel. O Supabase cuida do acesso por e-mail, dos dados e das operações de banco. A agenda pública tem um endereço próprio por negócio. As tarefas de regressão em Node são usadas no desenvolvimento e nos testes do projeto.

## Separação entre conta e página pública
O profissional trabalha em uma conta privada. O desenho usa políticas de acesso por linha e funções de gravação para limitar a leitura e a alteração dos dados à conta proprietária. A aplicação dessas políticas deve ser confirmada no ambiente da entrega. As operações públicas têm escopo restrito ao catálogo, à disponibilidade e à solicitação de agendamento. A chave Pix, a ficha de clientes e o financeiro pertencem à área privada.

## Sincronização e concorrência
A gravação usa revisão de estado para identificar alterações concorrentes e evitar sobrescrita silenciosa. Quando não consegue resolver a diferença, a interface oferece caminhos de tentativa, recuperação ou preservação de rascunho conforme o caso. A reserva pública tem verificações de disponibilidade antes de concluir, inclusive diante de concorrência pelo horário.

## O que acompanhar antes de ganhar volume
O estado principal da conta concentra registros usados por vários módulos. Alterações da agenda pública também precisam ser refletidas na área privada do profissional. O piloto deve medir peso das gravações, tempo de sincronização, comportamento com dados de vários meses e conflitos entre abas ou aparelhos. O ensaio com volume fictício é evidência local e deve ser complementado por medição no ambiente de uso.

@destaque
Homologação e piloto de produção são ambientes distintos. Uma função presente no código ou conferida em homologação só deve ser listada como disponível ao cliente após confirmação no destino da entrega.
@end

===

@evidencia
# Evidência disponível e pontos em aberto
## O que já foi verificado
| Evidência | Resultado registrado | Limite |
| Homologação histórica | 106 cenários. 92 aprovados em produção da época, 13 localmente e um fora do piloto. | Registro histórico de versões específicas. Não equivale à reexecução atual. |
| Regressão e segurança | Série automatizada com 23 regressões da base, 16 checagens de esquema, quatro de validação de imagens e 20 SQL, além do controle da política de conteúdo. | Parte em dados e autenticação simulados. |
| Uso externo relatado | Recuperação por e-mail e acesso com participante de fora da equipe confirmados pelo proprietário. | Relato funcional. Houve mensagens no spam. |
| Exemplo deste dossiê | Capturas da interface local e conferência de vendas, custos, resultado, caixa e contribuição. | Dados montados para demonstração. Sem operação comercial. |

## Pontos a verificar para o piloto
- **Recuperação de dados.** Concluir o backup e repetir a restauração em destino isolado, incluindo identidade das contas, políticas de acesso e integridade dos registros.
- **E-mail.** Medir entregas e confirmar funcionamento de links em provedores externos. Reduzir a ida ao spam antes de escalar convites.
- **Liberação.** Conferir versões e configuração no destino antes de habilitar novos profissionais. Repetir login, reserva, isolamento entre contas, sincronização e leitura financeira.
- **Operação.** Definir como atender incidentes, como baixar ou recuperar registros e quais regras de retenção, exportação e exclusão serão comunicadas.
- **Escala.** Medir concorrência e desempenho no ambiente real com uma amostra compatível. O ensaio fictício com 10 mil atendimentos ajuda na investigação e não confirma capacidade em produção.

===

@negocios
# Modelo de negócio e validação comercial
## Hipóteses de receita
A proposta é cobrar uma assinatura pelo uso do aplicativo. O plano discutido dá **14 dias de experiência**. Definição de preço, meio de pagamento, renovação, controle de acesso pós-teste e política de dados ainda fazem parte da preparação de lançamento.

As consultorias podem gerar receita complementar e mostrar onde os profissionais precisam de ajuda. Como consomem horas de especialista, o custo e a capacidade do atendimento precisam ser medidos separadamente da receita de software.

## Onde o produto pretende se diferenciar
A combinação que vale testar é a continuidade do fluxo. Um atendimento registrado na agenda alimenta o histórico do cliente, a cobrança, o caixa e a leitura do resultado. A tese depende de o profissional conseguir começar sem implantação longa e manter os registros durante a semana.

## Como medir se o modelo funciona
| Indicador | Definição proposta |
| Ativação | Entre contas que confirmam acesso, quantas cadastram serviço e registram o primeiro atendimento. |
| Uso no teste | Quantas voltam para concluir atendimento, lançar despesa ou consultar o mês. Registrar quantas não fizeram nenhuma ação relevante. |
| Conversão | Entre contas com período de experiência encerrado, quantas iniciam assinatura, quando a cobrança estiver disponível. |
| Retenção | Quantas contas pagantes continuam ativas por mês, com cancelamentos medidos por grupo de entrada. |
| Custo e suporte | Hospedagem, dados, e-mail e atendimento por conta ativa. Separar aquisição, operação e consultoria. |

Os valores de preço, receita, margem comercial, custo de aquisição e tamanho de rodada ainda precisam de dados e definição do proprietário.

===

@mercado
# Mercado e concorrência
## Dimensão e recorte inicial
O Ministério do Empreendedorismo informou **17,56 milhões de MEIs ativos no Brasil** em publicação de 30/09/2026. A estatística descreve o universo nacional de MEIs. O mercado atendível do MeuRitmo depende de filtrar atividades com hora marcada, rotina compatível, acesso digital e disposição a pagar. [Publicação do MEMP](https://www.gov.br/memp/pt-br/assuntos/noticias/governo-lanca-desenrola-mei-pequeno-valor-e-amplia-opcoes-para-negociar-dividas)

O piloto começa pelo perfil de profissional que atende individualmente e acumula agenda e gestão. Para estimar o tamanho desse recorte, a equipe precisa selecionar atividades econômicas e regiões, validar o perfil por entrevistas e estimar quantos profissionais podem ser alcançados pelos canais de venda. A receita estimada depende de base qualificada, conversão, retenção e preço validado.

## Alternativas que o cliente pode considerar
| Alternativa | O que oferece e como comparar |
| Trinks | Solução de gestão para negócios de beleza com agenda online, finanças, estoque e outros recursos. É uma referência próxima para avaliar custos, tempo de configuração e profundidade da gestão no segmento. |
| Google Agenda | Disponibilidade e página de agendamento conforme conta e plano. É uma referência para comparar a experiência de compartilhar horários. |
| Conta Azul | Sistema de gestão com contas a pagar e a receber e acompanhamento de fluxo de caixa. É uma referência para comparar as rotinas financeiras. |
| WhatsApp, caderno e planilha | Processo que pode atender o início da operação. O MeuRitmo precisa justificar a mudança pela redução de trabalho ao passar do agendamento ao acompanhamento financeiro. |

## Critérios do piloto
Comparar o tempo para oferecer um horário, os passos para concluir um atendimento e a facilidade de explicar a diferença entre resultado e caixa. Complementar com observação de uso e disposição de continuar após o período de experiência.

As descrições dos produtos vêm de materiais oficiais. A comparação é de posicionamento e escopo, sem afirmação de exclusividade ou de superioridade.

===

@plano
# Próximos marcos de implantação
## 1. Prontidão operacional
Concluir a restauração isolada e os testes no destino do piloto. Conferir e-mails, acesso, agendamento e proteção dos dados. Definir como registrar falhas e quem responde. A revisão de layout está fora deste ciclo.

## 2. Piloto acompanhado com dez profissionais
Priorizar pessoas que já recebem pedidos por WhatsApp e têm pelo menos um serviço com hora marcada. Observar o ciclo de cadastro, primeiro pedido, primeiro atendimento concluído e primeira revisão financeira. Levantar o que impediu o uso nas contas inativas e comparar o relato com as ações registradas.

## 3. Preparar cobrança e relatórios do proprietário
Definir os planos, o pagamento, os avisos e as regras de acesso após os 14 dias. Implementar cobrança e controle de assinatura. O painel de gestão deve permitir ver ativação, assinaturas e contas inativas. Existe um protótipo separado do produto, com números fictícios. Previsão de recebíveis e simulação de antecipação do proprietário dependem de integração e regras da operadora.

## 4. Ampliar com base em evidência
Avançar quando houver consistência na restauração, boa experiência de acesso, primeiros grupos de uso recorrente e uma justificativa econômica com dados do piloto. Definir metas e cronograma junto ao responsável antes de apresentá-los como compromisso.

@destaque
Uma conversa de investimento pode avaliar quais recursos aceleram esses marcos. O valor pedido, o uso detalhado do capital, a equipe necessária e os termos da rodada ainda não foram definidos neste material.
@end

===

@referencias
# Notas para diligência
## Materiais que sustentam o dossiê
- Entrega técnica e registros de homologação do MeuRitmo. Registram os cenários, a evolução do produto e os limites de cada ambiente.
- Histórico de segurança, acessibilidade e recuperação de acesso. Registra correções e provas de teste disponíveis.
- Código e demonstração local do fluxo. Capturas feitas em Chromium com a aparência preservada e sem dados reais de clientes.
- Cenário de outubro. Vendas de R$ 400, custos de R$ 180, resultado estimado de R$ 220, R$ 150 de entrada, R$ 170 de saída e R$ 75/h por serviço conferidos na interface local.
- Relato do proprietário sobre o teste externo de recuperação e as conversas de consultoria. Evidência funcional, sem medição agregada de usuários.

## Dados a reunir para uma rodada
Critérios e resultados do piloto, coortes de ativação e uso, prova de recuperação, ambiente que será entregue, custo por conta ativa, histórico financeiro, organização societária, titularidade de marca e software, termos da assinatura e plano de uso de capital com responsáveis e prazos.

## Como interpretar as capturas
O ambiente local reproduz as telas do aplicativo com dados sintéticos. Alguns recortes mostram só a área relevante da tela. Na jornada pública, a imagem é da prévia interna. Valores, horários, endereços e cadastros do Studio Exemplo são ilustrativos.

## Referências públicas de mercado
- [MEMP · número de MEIs ativos divulgado em setembro de 2026](https://www.gov.br/memp/pt-br/assuntos/noticias/governo-lanca-desenrola-mei-pequeno-valor-e-amplia-opcoes-para-negociar-dividas)
- [Trinks · recursos de agenda, finanças e marketing](https://negocios.trinks.com/solucoes/)
- [Google Agenda · agendamento de horários](https://support.google.com/calendar/answer/11608416?hl=pt-BR)
- [Conta Azul · painel de contas a pagar e receber](https://ajuda.contaazul.com/hc/pt-br/articles/44911367593101-Dashboard-da-Conta-Azul-Mais-Dashboard-de-Contas-a-pagar-e-receber)
