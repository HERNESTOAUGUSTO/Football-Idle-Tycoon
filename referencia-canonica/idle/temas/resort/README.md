# 31 · Resort em ilha — Ilha de Duas Marés

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Lazer e hospedagem · Rede e transporte.** Conceito de trabalho 31. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Vender mais diárias ou limitar excursões quando a maré encurta o acesso à praia?

## O que acontece em cena

Barco → hospedagem → passeio → retorno

- **Unidade contada** · diária com passeio cumprido.
- **Ação principal em 3D.** A hóspede embarca, o marinheiro recolhe a passarela e a guia acompanha a trilha que some com a maré. A água muda o caminho acessível.
- **Entorno vivo.** Barcos de pesca voltam ao mercado, veículos servem a pousada e moradores usam a avenida litorânea independentemente das excursões.
- **Ao selecionar.** Exibir uma régua de maré sobre os passeios e destacar a janela de volta antes de vender o pacote.

## Cenário para comparar duas decisões

A maré abre uma janela de 90 min e a embarcação leva dez visitantes a cada viagem de 40 min. Há 25 reservas de passeio.

| Alternativa | Consequência |
|---|---|
| A | Fazer duas saídas e mover cinco pessoas para o passeio em terra antes de vender mais diárias. |
| B | Contratar um barco menor para as cinco vagas e aceitar custo fixo adicional. |

**O que registrar.** Liquidar diária na saída e excursão no retorno. Uma excursão cancelada deve liberar a vaga e o valor reservado.

**Automação.** Recalcular horários por maré e número de barcos. Bloquear pacotes que ultrapassem a janela da volta.

**Falha e recuperação.** Se a janela encurtar, preservar a volta dos grupos em trânsito antes de permitir outra partida.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Origem → espera por rota → em trânsito → transferência → destino.
3. Reservar vaga, veículo e trecho. Incluir o tempo de fila no cálculo da chegada. Se houver escala, transferir o mesmo identificador entre nós.
4. Processar chegadas antes de liberar nova partida elegível. Persistir posição, próximo trecho e horário previsto. Recalcular a rota somente se a anterior ficar inviável.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Quiosque com dois chalés e pequeno píer |
| Unidade | Pousada com restaurante e área de desembarque |
| Rede | Resorts com excursões entre ilhas |
| Escala final | Arquipélago de destinos com terminais e vilas costeiras |

**Marco do cenário.** Reacomodar os cinco excedentes sem cancelar diárias abre uma segunda praia com outra janela.

**Expansão.** Arquipélago com reservas compartilhadas. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Duas viagens de 40 min cabem em 90. A terceira terminaria no minuto 120. Sem barco extra, no máximo vinte viajam.
- **Indicador.** Contar diárias com todos os passeios cumpridos, não apenas quartos vendidos.
- **Cena de demonstração na fase correspondente.** Na maré baixa uma trilha liga dois hotéis. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/resort.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-31) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
