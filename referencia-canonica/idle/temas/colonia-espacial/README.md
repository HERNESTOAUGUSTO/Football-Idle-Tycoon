# 19 · Colônia espacial — Primeira Órbita

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Fantasia e exploração · Estoque e validade.** Conceito de trabalho 19. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Gastar a energia diária em sondas ou preservar a produção da base?

## O que acontece em cena

Sondagem → extração → pesquisa → assentamento

- **Unidade contada** · ciclo energético de uma base.
- **Ação principal em 3D.** Uma técnica conecta a bateria, o pesquisador encaminha uma sonda e a piloto verifica o retorno. A sombra desliga módulos pela ordem escolhida.
- **Entorno vivo.** Veículos de carga usam vias iluminadas, moradores cruzam passagens protegidas e uma cidade distante inicia outro turno ao amanhecer.
- **Ao selecionar.** Mostrar a linha do dia até o amanhecer e a parcela intocável da bateria.

## Cenário para comparar duas decisões

A bateria armazena 60 unidades. O suporte da base consome 40 até o amanhecer. Uma sonda exige 25 e a pesquisa local 15.

| Alternativa | Consequência |
|---|---|
| A | Manter a pesquisa local e guardar 5 unidades extras acima da reserva. |
| B | Esperar o amanhecer para lançar a sonda sem comprometer o suporte da noite. |

**O que registrar.** Usar energia como limite físico. Receber verba de pesquisa quando a sonda entregar dados inéditos.

**Automação.** Suspender os módulos não essenciais quando a projeção cair abaixo da reserva noturna. Religar pela prioridade configurada.

**Falha e recuperação.** Não permitir que a mesma carga solar seja distribuída a dois módulos. Sem energia disponível, pausar pesquisa sem perder o avanço.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Entrada → disponível → reservado → utilizado ou liberado → baixa.
3. Identificar origem, quantidade, validade e destino. Subtrair reservas do saldo livre. Registrar perdas separadamente do consumo produtivo.
4. Avançar até o primeiro vencimento, esgotamento ou reabastecimento. Recalcular o que é produzível em cada intervalo, inclusive a interrupção por falta de insumo.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Módulo de pouso com pequena tripulação |
| Unidade | Base com laboratório e abrigo pressurizado |
| Rede | Colônia com bairros e linhas de rovers |
| Escala final | Rede de assentamentos em planetas com ciclos de luz próprios |

**Marco do cenário.** Completar a primeira noite sem interrupção libera um segundo módulo com ciclo de luz diferente.

**Expansão.** Colônias com diferentes ciclos de iluminação. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com 60 e reserva de 40, liberar até 20. A sonda de 25 deve esperar e a pesquisa de 15 pode começar.
- **Indicador.** Contar turnos sem interrupção e descobertas por unidade de energia.
- **Cena de demonstração na fase correspondente.** Uma faixa de luz atravessa o planeta e ativa as bases em sequência. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/wakusei.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-19) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
