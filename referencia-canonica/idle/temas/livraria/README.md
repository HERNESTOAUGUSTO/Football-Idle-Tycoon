# 04 · Livraria e sebo — Livros de Volta

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Comércio e restauração · Estoque e validade.** Conceito de trabalho 04. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Vender agora um exemplar procurado ou completar uma coleção que vale mais?

## O que acontece em cena

Acervo usado → avaliação → recomendação → venda

- **Unidade contada** · livro vendido ou coleção entregue.
- **Ação principal em 3D.** Seguir uma caixa do colecionador ao livreiro. A atendente encaixa o último volume na estante e o comprador confere a coleção antes de levar o pacote.
- **Entorno vivo.** Um ciclista de entregas para no recuo, o bonde desembarca leitores e um vendedor desmonta a banca vizinha quando chove.
- **Ao selecionar.** Destacar volumes faltantes na lombada da série e prazo na ficha de reserva.

## Cenário para comparar duas decisões

Há dois dos três volumes, uma janela de compra e uma oferta de 20 por um exemplar. A coleção completa tem comprador por 55.

| Alternativa | Consequência |
|---|---|
| A | Vender o exemplar agora. Entram 20 e a coleção volta a ter só uma peça. |
| B | Separar o conjunto e pagar 12 pelo último volume. Se o comprador confirmar, entram 55 contra a saída de 12. |

**O que registrar.** Creditar o preço do volume ou do conjunto na retirada. Baixar cada exemplar vendido do acervo.

**Automação.** Marcar volumes com comprador confirmado e procurar a peça faltante até o teto do orçamento.

**Falha e recuperação.** Ao expirar a reserva, liberar os livros. Impedir que um exemplar reservado apareça no caixa avulso.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Entrada → disponível → reservado → utilizado ou liberado → baixa.
3. Identificar origem, quantidade, validade e destino. Subtrair reservas do saldo livre. Registrar perdas separadamente do consumo produtivo.
4. Avançar até o primeiro vencimento, esgotamento ou reabastecimento. Recalcular o que é produzível em cada intervalo, inclusive a interrupção por falta de insumo.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Banca de livros em uma praça |
| Unidade | Sebo com escada, balcão e sala de avaliação |
| Rede | Lojas de bairro com permuta e retirada |
| Escala final | Rede de acervos com feiras em várias cidades |

**Marco do cenário.** Fechar duas coleções diferentes libera permuta de volumes com um sebo vizinho.

**Expansão.** Rede de sebos com permutas. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Um cliente reserva dois volumes e outro tenta comprar um deles. A segunda venda só deve funcionar após cancelamento válido.
- **Indicador.** Contar coleções completas por semana e monitorar capital parado e vendas perdidas.
- **Cena de demonstração na fase correspondente.** O último volume fecha uma lombada panorâmica na estante. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://threejsassets.com/packs/bookshop) · [Ficha editorial e procedência](../../catalogo/README.md#tema-04) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
