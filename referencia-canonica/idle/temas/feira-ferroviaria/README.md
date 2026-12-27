# 54 · Feira sobre trilhos — Feira sobre Trilhos

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Transporte e logística · Rede e transporte.** Conceito de trabalho 54. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Descarregar a mercadoria mais madura agora ou atender a cidade com maior escassez adiante?

## O que acontece em cena

Produtor → vagão → feira na estação → retorno

- **Unidade contada** · caixa de alimentos vendida em uma parada.
- **Ação principal em 3D.** Acompanhar uma caixa saindo da lavoura, o carregador prendendo-a no vagão e o feirante abrindo a lateral na parada. As sobras permanecem a bordo.
- **Entorno vivo.** Produtores chegam em utilitários, passageiros cruzam a estação e a rua local se enche quando o trem-feira chega, voltando à rotina após a partida.
- **Ao selecionar.** Exibir o trem em corte e ordenar caixas por validade na chegada a cada cidade.

## Cenário para comparar duas decisões

Dez caixas, duas cidades e um vagão. Quatro caixas vencem antes do destino final. A primeira parada absorve até seis.

| Alternativa | Consequência |
|---|---|
| A | Entregar seis agora. Guardar apenas quatro para a cidade mais distante. |
| B | Descarregar as quatro urgentes e reservar seis para o destino final, aceitando espaço ocioso na primeira feira. |

**O que registrar.** Receber por caixa retirada e cobrar transporte por vagão em cada trecho. Registrar sobras sem nova compra de estoque.

**Automação.** Atribuir caixas a estações pela validade na chegada e pela procura ainda livre.

**Falha e recuperação.** Se a viagem atrasar, recalcular a validade antes de abrir o vagão. Não vender a mesma caixa em duas cidades.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Origem → espera por rota → em trânsito → transferência → destino.
3. Reservar vaga, veículo e trecho. Incluir o tempo de fila no cálculo da chegada. Se houver escala, transferir o mesmo identificador entre nós.
4. Processar chegadas antes de liberar nova partida elegível. Persistir posição, próximo trecho e horário previsto. Recalcular a rota somente se a anterior ficar inviável.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Um vagão aberto em feira de bairro |
| Unidade | Composição de venda com duas estações |
| Rede | Linha de abastecimento com vagões refrigerados |
| Escala final | Rede de feiras sobre trilhos ligada a cinturões agrícolas |

**Marco do cenário.** Completar as duas paradas sem vender produto vencido abre um vagão refrigerado com capacidade menor.

**Expansão.** Trens refrigerados com trocas em estações menores. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com quatro urgentes e limite de seis na primeira parada, enviar as outras seis ao destino mantém dez caixas vendáveis sem atraso.
- **Indicador.** Medir caixas vendidas dentro da validade por quilômetro e demandas não atendidas por cidade.
- **Cena de demonstração na fase correspondente.** Um trem se abre em dezenas de bancas e fecha vazio ao fim da feira. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Ficha editorial e procedência](../../catalogo/README.md#tema-54) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
