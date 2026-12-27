# 32 · Parque de diversões — Parque das Quatro Filas

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Lazer e hospedagem · Fluxo de serviço.** Conceito de trabalho 32. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Inaugurar uma atração de alta procura ou desviar o público para uma área vazia?

## O que acontece em cena

Entrada → atração → alimentação → saída

- **Unidade contada** · visitante que completa uma atração.
- **Ação principal em 3D.** Acompanhar a passageira entrando na cabine, o operador fechando a proteção e outra família mudando de caminho após a abertura da apresentação. A atração completa o ciclo em cena.
- **Entorno vivo.** Bondes, ônibus de excursão, vendedores e manutenção ocupam áreas diferentes. As saídas do parque mudam o trânsito no entorno.
- **Ao selecionar.** Mostrar o tempo em cada fila e o trajeto até a atração vizinha antes de sugerir a troca.

## Cenário para comparar duas decisões

Doze pessoas chegam por minuto à roda principal que atende oito. Uma atração vizinha tem quatro vagas livres por minuto.

| Alternativa | Consequência |
|---|---|
| A | Aumentar a capacidade da roda em duas por minuto. A fila ainda cresce em duas. |
| B | Mudar os horários de uma apresentação para levar quatro pessoas por minuto à atração vizinha, se elas aceitarem. |

**O que registrar.** Cobrar entrada uma vez. Pontuar satisfação por visita concluída em cada atração, sem repetir a bilheteria na saída.

**Automação.** Desviar apenas visitantes interessados quando a espera superar a meta e o segundo percurso estiver livre.

**Falha e recuperação.** Se a segunda atração parar, remover os desvios futuros e reagendar quem já foi encaminhado.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Entrada → fila → posto ocupado → conferência → saída.
3. Registrar a hora de entrada e de início em cada fila. Liberar o posto ao concluir. Em saídas que exigem várias partes, esperar a última antes de liquidar.
4. No retorno, concluir primeiro o trabalho já em execução. Se a fila seguinte encher, preservar o item pronto no posto até surgir uma vaga.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Uma roda de bairro e bilheteria móvel |
| Unidade | Parque com setores e áreas de descanso |
| Rede | Complexo regional com transporte interno |
| Escala final | Rede de parques urbanos e destinos de temporada |

**Marco do cenário.** Manter a fila estável durante um pico abre uma apresentação móvel que modifica a circulação.

**Expansão.** Parques sazonais conectados por transporte interno. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com adesão integral e sem fila antiga, oito ficam na roda e quatro vão à vizinha. Ninguém é contado duas vezes.
- **Indicador.** Contar atrações concluídas por hora de visita e a maior fila em aberto.
- **Cena de demonstração na fase correspondente.** A fila que atravessava o parque se desfaz em duas rotas. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/themepark.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-32) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
