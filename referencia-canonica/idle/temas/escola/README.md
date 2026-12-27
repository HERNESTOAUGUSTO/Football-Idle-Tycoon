# 30 · Escola e infraestrutura — Campus em Expansão

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Educação e criação · Reservas e ocupação.** Conceito de trabalho 30. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Abrir outra turma ou equipar um laboratório que atende cursos distintos?

## O que acontece em cena

Matrícula → grade → laboratório → formação

- **Unidade contada** · turma com atividade prevista atendida.
- **Ação principal em 3D.** Ver a turma trocar de sala, a professora preparar o equipamento e a equipe de apoio mover uma bancada. Um conflito de horário se revela na porta.
- **Entorno vivo.** Bicicletas ocupam o bicicletário, vans de material chegam ao almoxarifado e a saída dos estudantes altera a fila do comércio da rua.
- **Ao selecionar.** Mostrar agenda de sala e professor lado a lado. Destacar o recurso ausente numa reserva recusada.

## Cenário para comparar duas decisões

Três turmas precisam do laboratório. Há dois horários por dia e só um professor habilitado. A direção pode abrir uma turma ou financiar outro horário.

| Alternativa | Consequência |
|---|---|
| A | Criar a turma. Aumentar matrículas e o atraso da atividade prática. |
| B | Pagar um terceiro horário com equipe disponível. Recuperar a pendência sem ampliar a turma. |

**O que registrar.** Liberar verba por turma com aulas obrigatórias cumpridas. Debitar horas docentes ao fim do turno.

**Automação.** Reservar simultaneamente professor, sala e equipamento. Dar prioridade à turma adiada no dia anterior.

**Falha e recuperação.** Se a sala ficar indisponível, cancelar apenas o bloco afetado e conservar a prioridade da turma.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Pedido → reserva → ocupação → preparação → livre.
3. Tratar o início como incluso e o fim como exclusivo. Alocar todos os recursos exigidos de uma vez. Incluir limpeza e montagem como ocupação adicional.
4. Expirar reservas vencidas antes de distribuir vagas. Devolver a disponibilidade apenas depois da preparação, preservando o histórico de uso.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Escola de uma sala com pátio |
| Unidade | Bloco de aulas, biblioteca e laboratório |
| Rede | Campus com transporte entre prédios |
| Escala final | Rede de instituições com centros especializados e intercâmbio |

**Marco do cenário.** Repor uma atividade atrasada sem criar outro conflito abre um laboratório móvel entre prédios.

**Expansão.** Rede de escolas com laboratórios itinerantes. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com três turmas e duas vagas, uma aguarda. Um laboratório extra sem professor no mesmo horário não aumenta as entregas.
- **Indicador.** Somar horas úteis de laboratório e informar turmas sem prática no período.
- **Cena de demonstração na fase correspondente.** Uma sala ociosa recebe três cursos ao longo do dia. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/pokegaku3.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-30) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
