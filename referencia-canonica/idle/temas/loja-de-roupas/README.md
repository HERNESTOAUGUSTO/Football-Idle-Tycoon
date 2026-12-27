# 51 · Loja de roupas — Provador de Rua

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Comércio e restauração · Estoque e validade.** Conceito de trabalho 51. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Comprar variedade de modelos ou aprofundar a grade de tamanhos dos mais procurados?

## O que acontece em cena

Compra → vitrine → prova → ajuste

- **Unidade contada** · peça vendida com tamanho compatível.
- **Ação principal em 3D.** A visitante retira uma peça, a atendente separa outro tamanho e a costureira ajusta o manequim. O cabide reservado deixa a arara até a devolução.
- **Entorno vivo.** Entregadores trazem caixas de outra filial, pedestres olham a vitrine e o movimento aumenta depois da saída dos escritórios vizinhos.
- **Ao selecionar.** Exibir a grade por tamanho e modelo. Diferenciar prova, venda, ajuste e devolução por símbolo e texto.

## Cenário para comparar duas decisões

A arara recebe doze peças. A procura é de seis pequenas, quatro médias e duas grandes. Há oportunidade de destacar três modelos novos.

| Alternativa | Consequência |
|---|---|
| A | Dividir igualmente entre três tamanhos. Preservar variedade visual e observar as vendas perdidas. |
| B | Usar seis, quatro e duas posições. Priorizar a procura medida e aceitar menos espaço de teste. |

**O que registrar.** Baixar a peça na venda e registrar estorno na devolução. A prova reserva temporariamente sem cobrar.

**Automação.** Repor tamanhos por provas sem venda, mantendo um limite para devoluções em trânsito.

**Falha e recuperação.** Peça em provador fica reservada até a saída do cliente. Uma devolução só volta à arara após conferência.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Entrada → disponível → reservado → utilizado ou liberado → baixa.
3. Identificar origem, quantidade, validade e destino. Subtrair reservas do saldo livre. Registrar perdas separadamente do consumo produtivo.
4. Avançar até o primeiro vencimento, esgotamento ou reabastecimento. Recalcular o que é produzível em cada intervalo, inclusive a interrupção por falta de insumo.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Arara de roupas na rua |
| Unidade | Butique com provadores e ajustes |
| Rede | Lojas de bairro com estoque compartilhado |
| Escala final | Rede de moda com centros de distribuição e capitais de estilos próprios |

**Marco do cenário.** Resolver uma ruptura sem ampliar a arara libera transferência entre lojas.

**Expansão.** Rede de lojas com estoque compartilhado. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com quatro de cada e procura 6, 4, 2, vender no máximo dez. Com grade 6, 4, 2, vender até doze.
- **Indicador.** Dividir vendas sem devolução pelas provas concluídas e separar indisponibilidade de tamanho.
- **Cena de demonstração na fase correspondente.** Uma vitrine de looks monta combinações a partir de sobras do estoque. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/fukuya.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-51) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
