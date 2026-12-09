# Próximos passos — painel do proprietário MeuRitmo

## Decisão de Giovanni — 07/11/2026
Protótipo aprovado. Guardar como referência e implementar perto do lançamento, alinhando detalhes nessa etapa. Não conectar a produção agora.

[Abrir prévia clicável](https://meuritmo-admin-previa.vercel.app)

Os arquivos completos estão em [prototipos/admin-assinantes](prototipos/admin-assinantes). Para executar localmente, servir essa pasta como site estático (ex.: python -m http.server 8000). Sem dependências de instalação.

## O que foi aprovado
- Lista de assinantes, busca, filtros e ficha individual.
- Acompanhamento de pessoas que iniciaram os 14 dias e não configuraram serviços, com observações e retorno.
- Financeiro: quantidade e valor por ciclo, calendário mensal e comparação com antecipação de recebíveis.
- Simulação editável de quantidades, preços, taxa da venda e taxa de antecipação.

## Limites da prévia
Todos os dados são fictícios. Notas ficam apenas no navegador. Não há autenticação administrativa, cobrança, bloqueio de teste ou conexão com banco real. Não inserir dados pessoais reais.

## Retomar na implementação
1. Conferir o protótipo e alinhar planos, preços, métricas e critérios de ativação.
2. Proteger o painel com autorização de proprietário no servidor; manter isolamento dos dados dos assinantes.
3. Integrar eventos reais de cadastro confirmado, primeiro serviço, negócio preenchido e primeiro agendamento.
4. Implementar cobrança e eventos da operadora, com tratamento de duplicações, cancelamentos e inadimplência.
5. Aplicar teste de 14 dias a partir do primeiro acesso com e-mail confirmado; ao expirar sem assinatura, bloquear operações e permitir pagamento/suporte. Sem sete dias extras de uso gratuito.
6. Definir retenção, exportação e exclusão de dados antes de implementá-las.
7. Trocar projeções por recebíveis confirmados e validar fórmula/taxas com a operadora.
8. Validar em homologação, inclusive permissões, fim do teste e conciliação; revisar antes de disponibilizar assinaturas.

## Exemplo financeiro preservado
As quantidades informadas somam 4.000 assinantes (não 5.000): 2.000 × R$19,90 por 3 meses; 1.000 × R$17,90 por 6; 1.000 × R$15,90 por 12. Total contratado R$417.600. Sem renovações: R$73.600/mês nos meses 1–3; R$33.800 nos meses 4–6; R$15.900 nos meses 7–12.

Hipótese de contratos vendidos integralmente no cartão, primeira parcela em 30 dias e demais a cada 30 dias. Desconto simples de 1% ao mês por parcela, taxa de venda zero: desconto R$18.549 e estimativa líquida de antecipação R$399.051. Não é lucro nem proposta de operadora. Cobranças recorrentes futuras ainda não realizadas não são recebíveis antecipáveis confirmados. Antecipação e recebimento mensal são alternativas para o mesmo dinheiro.

## Validações já realizadas
Cálculos do exemplo e de taxa zero; rejeição de taxa que supera a parcela; navegação e abertura de ficha; ausência de erros JavaScript e de rolagem horizontal em 320, 390 e 1200 pixels; revisão visual da captura mobile. Integrações reais não foram testadas porque não existem nesta prévia.

## Para continuar em outro chat
“Leia PROXIMOS_PASSOS_PAINEL_ADMIN.md e prototipos/admin-assinantes na branch docs/treinamento-e-operacao. O protótipo foi aprovado como referência; antes de implementar, alinhe os detalhes e mantenha a produção intacta.”
