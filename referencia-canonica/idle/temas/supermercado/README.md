# 05 · Supermercado — Mercado da Manhã

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Comércio e restauração · Estoque e validade.** Conceito de trabalho 05. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Repor a fruta favorita ou converter a mais madura em kits de cozinha antes de perder o lote?

## O que acontece em cena

Entrega → gôndola → cesta → caixa

- **Unidade contada** · cesta faturada.
- **Ação principal em 3D.** Acompanhar a mão do feirante separando frutas, a montadora selando uma cesta e o cliente levando a compra ao caixa. Os volumes somem do estoque de origem.
- **Entorno vivo.** O caminhão de hortifruti dá ré na doca enquanto clientes chegam a pé e a coleta de recicláveis cruza a rua lateral. A fila da doca tem espaço real.
- **Ao selecionar.** Mostrar o vencimento mais próximo por banca e a quantidade que o caixa consegue absorver.

## Cenário para comparar duas decisões

Dez frutas vencem no fim do turno. Só há quatro vendas avulsas previstas e uma bancada para preparar kits de duas frutas.

| Alternativa | Consequência |
|---|---|
| A | Usar a bancada para repor fruta fresca. Atender a procura imediata, arriscando perder as seis maduras restantes. |
| B | Separar seis maduras em três kits. Usar tempo da bancada e reduzir o descarte se houver compradores. |

**O que registrar.** Registrar venda no caixa e custo na entrada do lote. Na baixa por validade registrar perda física sem debitar o custo duas vezes.

**Automação.** Quando a previsão avulsa for menor que o lote perto do vencimento, separar apenas os pares necessários para kits já pedidos.

**Falha e recuperação.** Lote vencido sai da disponibilidade antes de qualquer nova venda. Uma fruta não pode integrar dois produtos.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Entrada → disponível → reservado → utilizado ou liberado → baixa.
3. Identificar origem, quantidade, validade e destino. Subtrair reservas do saldo livre. Registrar perdas separadamente do consumo produtivo.
4. Avançar até o primeiro vencimento, esgotamento ou reabastecimento. Recalcular o que é produzível em cada intervalo, inclusive a interrupção por falta de insumo.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Banca de feira com dois caixotes |
| Unidade | Mercado com padaria, hortifruti e caixas |
| Rede | Lojas com docas e depósito comum |
| Escala final | Operação regional com centros de distribuição e bairros distintos |

**Marco do cenário.** Dois turnos sem perder o lote de teste liberam caixas de retirada com capacidade reservada.

**Expansão.** Central de distribuição entre bairros. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com dez frutas, quatro avulsas vendidas e três kits entregues, estoque e perdas terminam em zero. Conciliar sete itens de venda e dez frutas.
- **Indicador.** Subtrair compras, preparo e perdas da receita sem descontar novamente custos já reconhecidos.
- **Cena de demonstração na fase correspondente.** Uma banca quase perdida vira centenas de cestas antes do fechamento. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://threejsassets.com/packs/grocery-store) · [Ficha editorial e procedência](../../catalogo/README.md#tema-05) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
