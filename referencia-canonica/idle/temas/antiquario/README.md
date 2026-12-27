# 50 · Antiquário e achados — Galpão dos Achados

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Comércio e restauração · Estoque e validade.** Conceito de trabalho 50. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Vender um lote como chegou ou separar as raridades e ocupar a bancada de avaliação?

## O que acontece em cena

Garimpo → avaliação → exposição → negociação

- **Unidade contada** · peça vendida após avaliação.
- **Ação principal em 3D.** O comprador abre o caixote, a avaliadora ilumina a marca de origem e um cliente confere a peça antes do leilão. O espaço se esvazia ao vender o lote.
- **Entorno vivo.** Furgões chegam com lotes, ajudantes levam móveis pela calçada e o mercado de rua monta barracas ao amanhecer.
- **Ao selecionar.** Mostrar peças com código individual, tempo da bancada e horário do leilão.

## Cenário para comparar duas decisões

Chegam oito peças. A bancada examina três por hora e o leilão começa em duas horas. O comprador de lote aceita as oito sem laudo.

| Alternativa | Consequência |
|---|---|
| A | Vender o lote inteiro pelo preço certo de hoje. Recuperar espaço e abrir mão da possibilidade de achar raridades. |
| B | Avaliar até seis antes do leilão e reter as duas restantes para a semana seguinte. |

**O que registrar.** Pagar o lote no recebimento e receber na venda confirmada. Registrar custo por hora de avaliação e separar consignação.

**Automação.** Ordenar a avaliação por incerteza de valor e prazo. Liberar laudo apenas ao concluir o trabalho.

**Falha e recuperação.** Uma peça já vendida em lote fica indisponível para avaliação e venda individual.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Entrada → disponível → reservado → utilizado ou liberado → baixa.
3. Identificar origem, quantidade, validade e destino. Subtrair reservas do saldo livre. Registrar perdas separadamente do consumo produtivo.
4. Avançar até o primeiro vencimento, esgotamento ou reabastecimento. Recalcular o que é produzível em cada intervalo, inclusive a interrupção por falta de insumo.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Um caixote e uma mesa na feira de usados |
| Unidade | Galpão com bancada, vitrine e balcão |
| Rede | Casas de leilão em cidades vizinhas |
| Escala final | Rede internacional de acervos privados e exposições |

**Marco do cenário.** Vender uma peça avaliada e outra sem laudo, com estoques conciliados, libera leilões em lote.

**Expansão.** Leilões itinerantes ligados a galpões regionais. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Na avaliação individual, três por hora em duas horas geram seis laudos e duas peças pendentes. Vender as seis não zera o estoque.
- **Indicador.** Calcular margem líquida por hora de bancada e espaço preso em objetos sem laudo.
- **Cena de demonstração na fase correspondente.** Um caixote esquecido revela a peça que completa uma exposição. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/hakkutu.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-50) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
