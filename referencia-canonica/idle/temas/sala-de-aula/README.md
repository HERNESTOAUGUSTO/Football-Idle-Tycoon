# 03 · Organização da sala de aula — Sala que Muda

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Educação e criação · Reservas e ocupação.** Conceito de trabalho 03. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Dividir a sala para duas turmas ou reservar a bancada central para uma turma grande?

## O que acontece em cena

Inscrição → montagem → oficina → desmontagem

- **Unidade contada** · turma com atividade concluída.
- **Ação principal em 3D.** Ver o professor girar o quadro, a monitora travar as rodas de uma mesa e os alunos ocuparem novos lugares sem cruzar a divisória.
- **Entorno vivo.** Bicicletas chegam ao pátio, a van de material usa o portão de serviço e o comércio abre além do muro. A saída de outra turma muda a circulação no corredor.
- **Ao selecionar.** Mostrar a planta da sala, blocos de montagem e aulas que perderiam minutos em uma troca.

## Cenário para comparar duas decisões

Uma sala para 24 alunos, duas turmas de 12 e uma bancada central. Mudar a disposição leva 10 min de um período de 50.

| Alternativa | Consequência |
|---|---|
| A | Dividir as mesas. Atender 24 alunos em paralelo, com atividades sem a bancada central. |
| B | Reservar a bancada a 12 alunos por vez. A segunda turma recebe o próximo horário disponível. |

**O que registrar.** Receber verba por oficina realizada com material completo. Uma reserva sozinha não rende.

**Automação.** Colocar atividades de mesma disposição em sequência quando não houver conflito de professor e prazo.

**Falha e recuperação.** Se a atividade exigir equipamento exclusivo, nunca confirmar duas turmas para a mesma bancada.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Pedido → reserva → ocupação → preparação → livre.
3. Tratar o início como incluso e o fim como exclusivo. Alocar todos os recursos exigidos de uma vez. Incluir limpeza e montagem como ocupação adicional.
4. Expirar reservas vencidas antes de distribuir vagas. Devolver a disponibilidade apenas depois da preparação, preservando o histórico de uso.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Sala emprestada com mesas dobráveis |
| Unidade | Ateliê com divisórias e bancada central |
| Rede | Escolas que recebem o laboratório móvel |
| Escala final | Rede de centros de prática conectados a polos de pesquisa |

**Marco do cenário.** Realizar duas turmas no mesmo período sem choque de bancada libera o laboratório compartilhado.

**Expansão.** Laboratórios móveis entre escolas. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** No período de 50 min, duas trocas deixam 30 min úteis. Uma troca deixa 40. Exibir a diferença na grade.
- **Indicador.** Somar minutos usados em mudanças e acompanhar quantas turmas realizaram a atividade exigida.
- **Cena de demonstração na fase correspondente.** As mesas se reorganizam entre uma aula de desenho e outra de robótica. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://threejsassets.com/packs/classroom) · [Ficha editorial e procedência](../../catalogo/README.md#tema-03) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
