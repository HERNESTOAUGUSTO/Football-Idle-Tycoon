# Exemplo híbrido · restaurante na estação

**Pedido.** “Faça um idle de restaurante em uma estação de trem.”

**Interpretação adotada.** O gestor administra o restaurante. A estação fornece eventos e prazos. O restaurante é o tema [45](../temas/restaurante/README.md). O tema [43](../temas/estacao-ferroviaria/README.md) empresta a partida do trem. O jogador não precisa construir ferrovias.

## Resolver o primeiro turno

Uma barraca de cachorro-quente abre na saída da plataforma. Há quatro pessoas no instante zero, quatro kits, atendimento de 15 s por pedido e seis moedas de venda. Caminhar da retirada ao trem leva dez segundos. A porta fecha no segundo 60, incluindo quem chega exatamente nesse instante. Para este ensaio, o custo dos kits já foi pago.

| Alternativa | Retiradas | Chegadas ao trem | Venda e qualidade |
|---|---|---|---|
| Um atendente | 15, 30, 45 e 60 s | 25, 40, 55 e 70 s | 24 moedas e três embarques a tempo |
| Reforço desde o início por 4 moedas | 15, 15, 30 e 30 s | 25, 25, 40 e 40 s | 24 moedas, menos 4 de custo, quatro embarques a tempo |

A viagem não gera uma segunda venda de lanche. Um atraso de trem altera o prazo dos passageiros ainda na estação. Se a chegada à plataforma estiver bloqueada, mostrar o desvio e recalcular o tempo. O gestor decide se mantém o reforço.

**Automação.** Projetar a hora de retirada do pedido mais antigo em risco mais o tempo de caminhada. Alocar o segundo atendente se a reserva permitir e se isso evitar uma perda de conexão. Suspender na próxima janela sem risco. Manter o registro da razão e do custo.

## Evolução e prova visual

- Após a primeira onda atendida, abrir um salão que reserva mesas para horários mais tranquilos. A cozinha passa a dividir as bancadas entre pratos e retirada rápida.
- Uma segunda estação cria horários de pico desencontrados. O funcionário móvel precisa de tempo de viagem real.
- Na escala internacional, centrais abastecem unidades com cardápios regionais. Preservar a primeira barraca e seus registros.

Mostrar trem freando, pessoas descendo com bagagem, cozinheiro, atendente de retirada, agente na plataforma e transporte da cidade. Acompanhar uma pessoa que perdeu a conexão e a mesma situação com reforço. Sem interface, deve ser possível ver a porta fechando antes ou depois de ela passar.

**Se a frase for “estação de trem com restaurante”**, a hipótese inicial se inverte. O indicador principal passa a ser conexões perdidas. A área tomada pela fila do restaurante reduz a largura do corredor. A venda de comida é uma concessão, sem substituir a contagem de passageiros. Só importar o segundo sistema quando essa restrição mudar uma decisão do gestor.
