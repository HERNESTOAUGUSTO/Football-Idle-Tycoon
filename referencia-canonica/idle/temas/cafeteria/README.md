# 27 · Cafeteria — Café da Plataforma

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Alimentação · Lotes e preparação.** Conceito de trabalho 27. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Preparar em lote para o próximo trem ou preservar o frescor dos pedidos individuais?

## O que acontece em cena

Torra → preparo → balcão → embarque

- **Unidade contada** · copo entregue antes da partida.
- **Ação principal em 3D.** Seguir o passageiro que encomenda, a barista que extrai a bebida e o atendente que entrega o copo antes de a porta do trem fechar.
- **Entorno vivo.** Trens param na plataforma, o fornecedor recolhe caixas e pessoas passam com malas rumo a outros serviços. A maré de passageiros muda por horário.
- **Ao selecionar.** Exibir partida, lotes no balcão e pedidos em risco. Marcar copos reservados à próxima plataforma.

## Cenário para comparar duas decisões

O trem parte em 6 min. Cada lote prepara quatro cafés em 2 min. Há dez pedidos e apenas oito copos prontos para uso.

| Alternativa | Consequência |
|---|---|
| A | Preparar oito cafés e mandar repor os dois copos durante a terceira rodada. |
| B | Reduzir a promessa a oito e abrir a bancada de bebidas individuais para quem viaja depois. |

**O que registrar.** Cobrar na entrega do copo e descontar o café por lote iniciado. Repor copos antes da expedição.

**Automação.** Programar lotes pela partida, quantidade de copos e tempo máximo de permanência na bancada.

**Falha e recuperação.** Sem reposição de copos, nunca entregar o décimo pedido. Oferecer reagendamento antes do embarque.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Pedido → agrupamento → preparação → processamento → separação → entrega.
3. Atribuir cada item a um lote. Travar a capacidade ao iniciar, considerar troca de configuração e registrar conclusão por item.
4. Liquidar os lotes prontos até o instante de retorno. Se um lote aguarda matéria-prima ou decisão, continuar as outras linhas.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Carrinho de café ao lado do ponto |
| Unidade | Cafeteria com torra, balcão e mesas |
| Rede | Quiosques em plataformas conectadas |
| Escala final | Rede de torrefação com distribuição entre terminais urbanos |

**Marco do cenário.** Atender duas partidas sem perder pedidos aceitos abre um segundo balcão que compartilha a torra.

**Expansão.** Quiosques em estações com horários cruzados. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com oito copos e sem reposição, dois lotes atendem oito e deixam dois pendentes, mesmo que o relógio permita um terceiro lote.
- **Indicador.** Dividir pedidos entregues antes do embarque pelos pedidos aceitos para a partida.
- **Cena de demonstração na fase correspondente.** Uma fila de vinte copos sai antes do apito do trem. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/cafe.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-27) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
