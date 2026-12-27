# Exemplo preenchido · pizzaria com entregas

**Pedido.** “Quero um idle de pizzaria com delivery.”

**Classificação.** Variante nova. Herda a [origem de rua do restaurante 45](../temas/restaurante/PROJETO.md) e o [agrupamento por lote da hamburgueria 34](../temas/hamburgueria/README.md). A nova regra é encaixar a saída de cada fornada na rota de um entregador. Não dar um ID do catálogo a este exemplo.

## Primeiros cinco segundos e evolução

A barraca de cachorro-quente abre na esquina. O gestor acompanha um pão saindo da caixa, a montagem e a entrega antes da partida do ônibus. Usar o teste B de restaurante. Com a reserva e as quatro entregas, oferecer a locação de uma garagem com forno. A barraca continua vendendo na rua durante as noites de pico.

| Marco | O que existe em 3D | Decisão e desbloqueio de teste |
|---|---|---|
| Barraca | Carrinho, caixa de kits, clientes, atendente e veículo de reposição | Servir quatro, reservar 10 e pagar aluguel de 30. |
| Pizzaria | Forno, mesa de montagem, estante de retirada e motos no recuo | Com uma frota suficiente, concluir dez pedidos em até 30 min. |
| Rede | Duas cozinhas e área comum de entregadores | Redistribuir uma viagem sem atrasar a primeira zona durante dois turnos. |
| Império | Central de massa, frota e unidades com arquitetura de bairros diferentes | Sustentar três regiões com entrega no prazo e resultado acumulado positivo. |

A câmera segue uma caixa até uma residência. A cozinheira retira a forma, o embalador confere o pedido e a entregadora prende a bolsa à moto. Pedestres cruzam a rua. Um caminhão ocupa a baia enquanto outra loja recebe mercadorias. Mostrar a volta da mesma moto antes de permitir nova viagem. Sem controle manual de direção ou preparo.

## Cenário calculado na pizzaria

Entram dez pedidos de uma pizza no minuto zero. O forno aceita quatro unidades e precisa de oito minutos por fornada. Há insumos para dez. Cada viagem leva até quatro caixas para o mesmo endereço coletivo. São cinco minutos de ida e cinco de volta, sem tempo de carga no ensaio. Há duas motos disponíveis no começo.

| Fornada | Pronta | Veículo | Chegada | Livre novamente |
|---|---:|---|---:|---:|
| P1 a P4 | 8 | M1 | 13 | 18 |
| P5 a P8 | 16 | M2 | 21 | 26 |
| P9 e P10 | 24 | M1 | 29 | 34 |

**Comparação.** Com uma moto só, as partidas são 8, 18 e 28. As entregas acontecem em 13, 23 e 33. Com duas motos, todos chegam até 30 min. Com uma, só oito. Se o prazo for 35 min e a segunda moto for alugada por turno, uma pode ser a melhor escolha.

**Caixa isolado.** Começar com 40. Cada pizza entregue rende 9, cada preparo consome 3 e cada saída custa 2. A segunda moto custa 5 por turno. Sem outros custos, com duas motos, encerrar a última entrega com 40 + 90 − 30 − 6 − 5 = 89. Com uma moto ao minuto 33, o caixa é 94. Este teste não soma o aluguel da fase anterior.

## Rotina, falha e prova

- Reunir até quatro pedidos compatíveis, reservando insumos ao montar a fornada. Enviar lote incompleto quando o pedido mais antigo atingir a folga mínima.
- Impedir que uma caixa pertença simultaneamente à estante e a uma moto. Pagar apenas no destino. Uma pizza de reposição mantém a referência do pedido original.
- Se uma moto quebrar, travar a carga na última localização válida, acionar a política de transbordo e preservar o prazo. Fora do jogo, só aceitar custos cobertos pela política de frota.
- Salvar no minuto 17, durante duas viagens. Restaurar no minuto 29 e conferir dez entregas, três saídas, caixa 89 e M1 ainda retornando. Reabrir no mesmo instante não gera novos créditos.
- Testar a cena com a interface oculta e a rua congestionada. Conferir continuidade entre forno, pessoa, moto e destino. Para produção aplicar [V01–V10](../ACEITE-3D.md).

**A validar.** Janela de 30 min, custo das motos e tamanho da carga são hipóteses para a comparação. Uma proposta de decoração pode trocar fachada e pintura das motos sem alterar capacidade ou velocidade.
