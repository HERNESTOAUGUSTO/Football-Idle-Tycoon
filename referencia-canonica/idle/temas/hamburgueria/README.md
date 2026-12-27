# 34 · Hamburgueria — Chapa de Bairro

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Alimentação · Lotes e preparação.** Conceito de trabalho 34. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

O negócio começa na barraca de cachorro-quente. Use o [teste da barraca](../restaurante/PROJETO.md) e abra a especialização abaixo com o capital da primeira etapa. Mantenha o endereço original como ponto de retirada.

**Decisão do gestor.** Aceitar combinações especiais ou reservar uma chapa para o cardápio rápido?

## O que acontece em cena

Pedido → chapa → montagem → retirada

- **Unidade contada** · lanche conferido e retirado.
- **Ação principal em 3D.** A cozinheira posiciona os ingredientes, o montador fecha a embalagem e o entregador recolhe o pedido correto. A chapa mostra o espaço tomado por cada rodada.
- **Entorno vivo.** Bicicletas, veículos de insumos e ônibus alimentam o ponto de venda. Clientes seguem a caminhos distintos para salão e retirada.
- **Ao selecionar.** Mostrar espaços da chapa, tempo de limpeza e fila de retirada em três linhas alinhadas.

## Cenário para comparar duas decisões

A chapa comporta quatro unidades por rodada. Há seis pedidos simples e dois especiais. Misturar receitas na mesma rodada exige uma pausa de limpeza.

| Alternativa | Consequência |
|---|---|
| A | Produzir quatro simples na primeira rodada e misturar dois simples com dois especiais na seguinte. Incluir a pausa. |
| B | Usar rodadas separadas por receita. Fazer quatro, dois e dois, sem pausa por mistura. |

**O que registrar.** Receber um valor por lanche entregue e cobrar ingredientes ao iniciar cada unidade. Uma correção consome material sem nova venda.

**Automação.** Ordenar por prazo, tipo e tempo de preparo. Abrir a rodada quando estiver cheia ou o pedido mais antigo perder a folga.

**Falha e recuperação.** Sem embalagem para retirada, aguardar expedição. Não registrar uma segunda venda ao passar pela conferência.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Pedido → agrupamento → preparação → processamento → separação → entrega.
3. Atribuir cada item a um lote. Travar a capacidade ao iniciar, considerar troca de configuração e registrar conclusão por item.
4. Liquidar os lotes prontos até o instante de retorno. Se um lote aguarda matéria-prima ou decisão, continuar as outras linhas.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Chapa ambulante de cachorro-quente na praça |
| Unidade | Lanchonete com chapa dupla e retirada |
| Rede | Hamburguerias com cozinhas de bairro |
| Escala final | Rede internacional com produção, logística e lojas de identidade regional |

**Marco do cenário.** Concluir um pedido especial junto de uma rodada comum desbloqueia uma segunda chapa que divide a montagem.

**Expansão.** Cozinhas em bairros com preferências locais. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com receitas separadas são três rodadas e quatro posições ociosas no total. Com mistura são duas rodadas e uma pausa.
- **Indicador.** Medir lanches corretos por minuto de chapa, incluindo limpeza e retrabalho.
- **Cena de demonstração na fase correspondente.** Duas linhas de montagem desfazem o congestionamento do almoço. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/burger.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-34) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
