# 59 · Cozinha de festival — Cozinha de Festival

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Alimentação · Lotes e preparação.** Conceito de trabalho 59. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

O negócio começa na barraca de cachorro-quente. Use o [teste da barraca](../restaurante/PROJETO.md) e abra a especialização abaixo com o capital da primeira etapa. Mantenha o endereço original como ponto de retirada.

**Decisão do gestor.** Concentrar cozinhas na saída do palco ou circular com carrinhos por setores menores?

## O que acontece em cena

Previsão de público → preparação → distribuição → reaproveitamento

- **Unidade contada** · pedido retirado no intervalo.
- **Ação principal em 3D.** O cozinheiro prepara um lote, a vendedora posiciona o carrinho e o público sai do palco para áreas de retirada. Cada embalagem corresponde a um pedido.
- **Entorno vivo.** Caminhões de montagem e transporte coletivo chegam por acessos próprios. O trânsito da cidade recebe ondas de pedestres ao fim de cada show.
- **Ao selecionar.** Mostrar palcos e cronômetros de intervalo, estoque em cada carrinho e tempo para reposicionar.

## Cenário para comparar duas decisões

O intervalo dura 10 min. Cada carrinho serve dois pedidos por minuto. Há 25 pessoas no palco A e 15 no B. Dois carrinhos começam em A.

| Alternativa | Consequência |
|---|---|
| A | Manter os dois em A. Atender os 25 locais, deixando o público de B sem ponto de retirada se não puder circular. |
| B | Enviar um a B antes do intervalo. Atender 20 em A e 15 em B. Cinco aguardam em A. |

**O que registrar.** Receber por pedido entregue e lançar custos de preparo e deslocamento por carrinho. Separar pedidos não atendidos.

**Automação.** Reposicionar carrinhos antes de cada intervalo pelo estoque e horário de encerramento de cada palco.

**Falha e recuperação.** Se o deslocamento terminar tarde, descontar os minutos perdidos. Não vender pedidos além dos itens preparados.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Pedido → agrupamento → preparação → processamento → separação → entrega.
3. Atribuir cada item a um lote. Travar a capacidade ao iniciar, considerar troca de configuração e registrar conclusão por item.
4. Liquidar os lotes prontos até o instante de retorno. Se um lote aguarda matéria-prima ou decisão, continuar as outras linhas.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Barraca de cachorro-quente perto de um palco de rua |
| Unidade | Cozinha de festival com dois carrinhos |
| Rede | Frota que abastece palcos de um circuito regional |
| Escala final | Operação gastronômica internacional com cozinhas móveis e grandes eventos |

**Marco do cenário.** Redistribuir o público entre dois pontos sem duplicar vendas abre um terceiro palco com horário sobreposto.

**Expansão.** Circuito de festivais com barracas modulares. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Sem deslocamento durante a janela e com estoque suficiente, a divisão entre os dois palcos atende 35 de 40, contra 25 em A somente.
- **Indicador.** Medir pedidos perdidos no intervalo por setor e sobras por carrinho.
- **Cena de demonstração na fase correspondente.** A onda de público sai do palco e encontra os carrinhos já distribuídos. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Ficha editorial e procedência](../../catalogo/README.md#tema-59) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
