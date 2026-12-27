# Economia real, disposição das ofertas e ritmo de jogo

**Qual pergunta você precisa responder?** Consulte o [inventário de 48 registros](INVENTARIO.md) para valores e condições, o [mapa das telas](TELAS.md) para posição e sequência, a [análise das interrupções](RITMO.md) para problemas de fluidez e a [regra para os nossos jogos](../idle/MONETIZACAO.md) para implementação.

[Início](../README.md) · [Tabela CSV](ofertas.csv) · [Dados para IA](ofertas.json) · [Mapa interativo local](mapa.html) · [Notas de campo originais](../MONETIZACAO.md)

## Leitura de um minuto

O jogador podia gastar dinheiro real na loja, trocar recursos virtuais e optar por benefícios condicionados a vídeos. Ao mesmo tempo, viu anúncios automáticos, pedidos de avaliação e ofertas sobre o mapa. A pressão aparecia no retorno, durante a operação e ao tentar fechar uma faixa. Esse encadeamento é relevante para entender a experiência de interrupção relatada pelo responsável.

**Escopo dos dados.** Uma partida de Idle Mega Hospital Tycoon 1.4.62 em português no Google Play Games para Windows. A coleta terminou com 16/16 metas em Nova York e 10/20 em Roterdã. Os preços são o que a interface mostrou em reais naquela sessão. Não são uma cotação atual ou uma indicação de preço para o projeto próprio. A pesquisa não incluiu compra, assinatura, resgate de vídeo opcional ou acesso ao faturamento do estúdio.

| Grupo | O que está registrado | Como interpretar |
|---|---|---|
| O01–O03 | Três pacotes | Conteúdo indicado pelo jogo e dois selos de desconto sem histórico de preço |
| O04–O09 | Seis opções de acesso | Remover anúncios e gerente em opções semanais, mensais e de compra única |
| O10–O14 | Cinco profissionais | Benefícios de renda ou tempo anunciados por preço individual |
| O15–O20 | Seis lotes de gemas | Preço por lote e por unidade |
| O21–O27 | Sete trocas | Três de energia, três de kits e uma de renda de ausência por gemas |
| O28–O35 | Duas chamadas gratuitas e seis condições ligadas a vídeos | “Grátis” não garante ausência de condição. O marco de cinco vídeos integra o mesmo sistema do multiplicador. |
| O36–O43 | Oito pontos de contato | Intervalo, faixa, indicação de recompensa, retorno, calendário, gerentes, avaliação e preferência |
| O44–O48 | Cinco sistemas internos | Verba inicial, publicidade local, tratamento especial, ambulância e prêmio de meta |

São **20 opções com preço em reais** dentro de **48 registros de naturezas diferentes**. Uma mesma oferta pode ter vários acessos. Um acesso não comprova uma venda. Os identificadores O são desta documentação e não são códigos de produtos da loja.

## Quatro fluxos que precisam ficar separados

1. **Dinheiro real.** Uma oferta com preço em reais aparece na interface. O jogador poderia iniciar uma compra. Não observamos a transação, o valor liquidado, a taxa da loja, a renovação ou a entrega após pagamento.
2. **Moeda virtual.** Um pacote dá uma quantidade anunciada de gemas. Gemas também aparecem como recompensa anunciada. Gastar gemas não permite concluir se foram compradas com dinheiro real.
3. **Publicidade de terceiros.** Existem exposições automáticas e convites voluntários com promessa de vantagem. Faltam dados de anúncios efetivamente faturados, remuneração por impressão, preenchimento, conversão ou comissão.
4. **Economia do hospital.** Pacientes geram caixa simulado, o estacionamento recebe verba de divulgação e o prestígio altera a progressão. Não há base para converter o faturamento do hospital em receita real do desenvolvedor.

## Comparações que uma IA deve saber reproduzir

### Preços em reais

- Remover anúncios apareceu por R$ 67,99 semanalmente, R$ 104,99 mensalmente ou R$ 76,99 em compra única. A diferença entre mensal e única era de **R$ 28,00** a mais na opção mensal. A interface não permitiu garantir a equivalência dos direitos.
- O gerente apareceu por R$ 37,99 por semana, R$ 56,99 por mês ou R$ 119,99 em compra única. A loja citava dez horas de ganhos fora do jogo. O retorno mencionava duas horas. Não assumir que as duas telas correspondem ao mesmo benefício.
- O combinado custava R$ 159,99. As duas opções únicas separadas somavam R$ 196,98. A diferença aritmética é R$ 36,99. Isso **não valida o selo de 30%**. Não foram confirmados preço de referência, mesma duração ou equivalência de direitos.
- O pacote inicial anunciava recursos em três unidades diferentes. As quantidades exibidas foram 800 de energia, 550 gemas e 10 bilhões em caixa fictício. O preço do pacote não permite atribuir um valor independente a cada componente.

### Gemas e energia

Custo unitário = preço do lote ÷ quantidade. Vinte gemas saíam por R$ 0,2495 cada. O maior pacote, com 3.500 por R$ 909,99, custava aproximadamente R$ 0,2600 por gema. A unidade no maior lote estava cerca de 4,2% mais cara. Em energia, as alternativas rendiam 2,5, 3,33 e 3,125 unidades por gema, respectivamente.

**Exemplo que distingue equivalência e desembolso.** A troca de 30 gemas por 100 de energia exigia 30 gemas disponíveis. Com saldo zero e aceitando apenas a hipótese de comprar duas vezes o lote de 20 por R$ 4,99, haveria desembolso de R$ 9,98, entrega de 40 gemas e sobra de 10. O valor proporcional de 30 gemas pelo mesmo preço unitário seria R$ 7,485. Esse valor proporcional não aparecia como botão de compra. A repetição da compra não foi testada.

### Tempo e renda fora do jogo

| Tempo mostrado | Taxa fictícia observada | Recebimento comum | O que se pode concluir |
|---|---:|---:|---|
| 1 min | 9,86 mil/min | 9,86 mil | Uma unidade de tempo na taxa indicada |
| 2 min | 9,86 mil/min | 19,72 mil | Duas unidades de tempo |
| 5 h 21 min | 9,86 mil/min | 295,8 mil | 30 minutos pagos, compatíveis com o teto da tela |

No terceiro caso, 321 minutos apareceram no relógio de ausência. O valor base correspondeu a 30. As opções ×2 por vídeo e ×3 por 20 gemas não foram acionadas. Aplicar os multiplicadores diretamente sobre 295,8 mil daria 591,6 mil ou 887,4 mil. Esses últimos valores são **simulações matemáticas**, sem comprovação de crédito, acúmulo ou arredondamento do aplicativo.

### Quanto o estúdio realmente ganha?

Não há dado para estimar faturamento com base nos preços de uma única sessão. Seriam necessárias vendas confirmadas por produto, reembolsos, taxas efetivas, receita publicitária liquidada, usuários elegíveis, período, custo de aquisição e custo operacional. O [modelo comercial reutilizável](../idle/MONETIZACAO.md) mostra como montar uma conta de teste sem inventar resultados.

## Como consultar os registros

- Arquivo principal em [ofertas.json](ofertas.json). O valor dos itens em dinheiro é um inteiro em centavos de real. Nas trocas, ler a unidade de cada linha. Ausência de valor significa que o registro não tem preço quantitativo confirmado.
- As referências E01–E30 são entradas no [diário](../DIARIO.md) e no [caderno comercial](../MONETIZACAO.md). O gráfico das telas é uma descrição analítica original, sem republicar fotos, anúncios ou identificação da conta.
- Para o jogo próprio, começar pela [política de entrega comercial](../idle/MONETIZACAO.md), pelas [regras de interface](../idle/INTERFACE.md) e pelo [teste de fluidez](RITMO.md). Não importar as ofertas como itens obrigatórios.
