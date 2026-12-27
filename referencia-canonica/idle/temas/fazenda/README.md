# 09 · Fazenda produtiva — Safra Compartilhada

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Produção e natureza · Lotes e preparação.** Conceito de trabalho 09. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Colher o próprio campo ou alugar a colheitadeira ao vizinho antes da chuva?

## O que acontece em cena

Preparo → plantio → colheita → armazenagem

- **Unidade contada** · lote colhido e entregue no silo.
- **Ação principal em 3D.** O operador baixa a plataforma, o motorista alinha a carreta ao tubo de descarga e a encarregada recebe o grão no silo. A faixa colhida permanece no terreno.
- **Entorno vivo.** Ônibus escolar percorre uma estrada lateral, vizinhos trabalham no campo ao lado e o temporal altera a luz e a circulação de tratores.
- **Ao selecionar.** Mostrar no mapa a faixa já colhida, a rota de descarga e a hora prevista da chuva.

## Cenário para comparar duas decisões

Uma colheitadeira processa duas parcelas por hora. Chove em três horas. Há quatro parcelas próprias e três contratadas.

| Alternativa | Consequência |
|---|---|
| A | Colher as quatro próprias e duas do vizinho. Uma entrega contratada atrasa. |
| B | Honrar as três contratadas e colher três próprias. Uma parcela própria fica exposta à chuva. |

**O que registrar.** Receber no silo pela massa aceita e cobrar serviço contratado uma vez por entrega. Combustível sai ao despachar a máquina.

**Automação.** Ordenar os talhões por vencimento e deslocamento, respeitando a reserva de tempo definida para a cooperativa.

**Falha e recuperação.** Silo cheio interrompe a colheita. Retomar no ponto registrado assim que o caminhão liberar espaço.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Pedido → agrupamento → preparação → processamento → separação → entrega.
3. Atribuir cada item a um lote. Travar a capacidade ao iniciar, considerar troca de configuração e registrar conclusão por item.
4. Liquidar os lotes prontos até o instante de retorno. Se um lote aguarda matéria-prima ou decisão, continuar as outras linhas.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Um talhão, um galpão e um trator usado |
| Unidade | Fazenda com silo e oficina |
| Rede | Cooperativa com colheitadeiras e caminhões compartilhados |
| Escala final | Região agrícola ligada a vilas, terminais e centros de processamento |

**Marco do cenário.** Resolver a janela de chuva e descarregar um talhão contratado libera um segundo silo com distância diferente.

**Expansão.** Cooperativa com silos e tratores compartilhados. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com deslocamento zero e silo livre, a máquina conclui seis das sete parcelas. A sétima continua pendente ao iniciar a chuva.
- **Indicador.** Separar toneladas preservadas por hora de máquina e multas por atraso contratual.
- **Cena de demonstração na fase correspondente.** Três colheitadeiras terminam o campo segundos antes da chuva. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://farmingsimulator.fandom.com/wiki/Farming_Simulator_Wiki) · [Fonte alternativa consultada](https://store.steampowered.com/app/2300320/Farming_Simulator_25/) · [Ficha editorial e procedência](../../catalogo/README.md#tema-09) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
