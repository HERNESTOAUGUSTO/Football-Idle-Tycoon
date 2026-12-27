# 28 · Zoológico e habitats — Reserva de Passagens

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Produção e natureza · Território e cobertura.** Conceito de trabalho 28. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Ampliar a área de observação ou criar um corredor silencioso entre recintos?

## O que acontece em cena

Acolhimento → habitat → visita → conservação

- **Unidade contada** · visita com área de descanso preservada.
- **Ação principal em 3D.** Um cuidador prepara o ambiente, o animal escolhe abrigo ou passagem e a guia conduz o grupo a outro mirante. Mostrar apoio das patas e comportamento por espécie.
- **Entorno vivo.** Micro-ônibus circulam, veículos de apoio seguem a rota de serviço e famílias fazem piquenique na área externa quando um recinto descansa.
- **Ao selecionar.** Exibir rotas separadas de visita e abrigo. Usar ícone de descanso mesmo quando o público estiver oculto.

## Cenário para comparar duas decisões

Há três períodos de visita e um habitat que exige um período de descanso sem público. Outro recinto aceita visitantes durante o intervalo.

| Alternativa | Consequência |
|---|---|
| A | Concentrar duas visitas seguidas e reservar o fim do dia para descanso. |
| B | Alternar os recintos e manter o descanso no meio do dia, reduzindo o pico num só corredor. |

**O que registrar.** Registrar entrada do visitante uma vez por ingresso. Destinar parte da bilheteria à manutenção do habitat.

**Automação.** Fechar automaticamente a área ao atingir o limite e redistribuir grupos para o percurso aberto.

**Falha e recuperação.** Se o recinto alternativo lotar, reduzir a admissão. Não consumir o intervalo de descanso como capacidade extra.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Mapa → implantação → cálculo de acesso → alocação → cobertura medida.
3. Construir o conjunto de locais alcançáveis. Atribuir cada demanda no máximo uma vez, respeitando capacidade. Não somar áreas que se sobrepõem.
4. Recalcular a cobertura a cada obra ou interdição. Preservar as decisões de zoneamento existentes e o tempo restante de obras em andamento.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Pequena área de acolhimento com trilha coberta |
| Unidade | Parque de habitats com abrigos e serviço |
| Rede | Reservas conectadas por corredores de vegetação |
| Escala final | Rede de conservação em regiões com clima e espécies distintos |

**Marco do cenário.** Respeitar todos os descansos de um turno abre um corredor para conectar habitats.

**Expansão.** Reservas interligadas por rotas ecológicas. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com três períodos e um de descanso, aceitar no máximo dois grupos nesse habitat. Um terceiro precisa de rota alternativa.
- **Indicador.** Contar tempo de descanso efetivo por habitat e visitantes redirecionados.
- **Cena de demonstração na fase correspondente.** Uma família atravessa a primeira ponte de copa das árvores. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/zoo.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-28) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
