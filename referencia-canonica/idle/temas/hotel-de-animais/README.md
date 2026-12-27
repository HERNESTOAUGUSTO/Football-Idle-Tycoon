# 57 · Hotel de animais — Hotel dos Bichos Noturnos

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Lazer e hospedagem · Reservas e ocupação.** Conceito de trabalho 57. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Usar a ala silenciosa para recém-chegados ou separar grupos com horários de sono opostos?

## O que acontece em cena

Hospedagem → acomodação → enriquecimento → reencontro

- **Unidade contada** · estadia concluída sem troca de quarto.
- **Ação principal em 3D.** A tutora entrega a guia, o cuidador conduz o animal e outro funcionário prepara o local de repouso. Mostrar ritmos e apoios distintos de cada espécie e alternância real de sono.
- **Entorno vivo.** Vans de coleta seguem agendas, moradores passeiam com seus animais fora do hotel e lojas da quadra reduzem o movimento à noite.
- **Ao selecionar.** Exibir planta com zonas de sono e atividade, horários e camas livres que não são compatíveis.

## Cenário para comparar duas decisões

Duas alas de dois lugares. Um hóspede dorme de dia, dois de noite e o quarto precisa de adaptação em quarto individual.

| Alternativa | Consequência |
|---|---|
| A | Isolar o recém-chegado e aceitar só o par compatível na outra ala. Um aguarda. |
| B | Adiar a admissão individual e acomodar os três por rotina de sono, preservando uma vaga compatível. |

**O que registrar.** Cobrar por estadia encerrada e registrar preparação e alimentação por período. Não multiplicar o valor por troca de ala.

**Automação.** Agrupar por descanso, ruído e isolamento obrigatório. Só mover um grupo depois de validar a nova ala.

**Falha e recuperação.** Um quarto reservado para isolamento não pode aceitar um segundo hóspede, mesmo com cama vazia.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Pedido → reserva → ocupação → preparação → livre.
3. Tratar o início como incluso e o fim como exclusivo. Alocar todos os recursos exigidos de uma vez. Incluir limpeza e montagem como ocupação adicional.
4. Expirar reservas vencidas antes de distribuir vagas. Devolver a disponibilidade apenas depois da preparação, preservando o histórico de uso.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Casa de bairro com dois espaços de acolhimento |
| Unidade | Hotel de animais com alas e jardim |
| Rede | Rede urbana com transporte e horários de adaptação |
| Escala final | Complexos de hospedagem com habitats e equipes especializadas |

**Marco do cenário.** Completar um dia e uma noite respeitando os grupos libera um jardim compartilhado em horários alternados.

**Expansão.** Pousadas urbanas com jardins de convivência. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com uma ala isolada e duas vagas na outra, só três hóspedes entram. O quarto fica em espera com o motivo visível.
- **Indicador.** Contar estadias concluídas sem mudança forçada e pedidos recusados por conflito de horário.
- **Cena de demonstração na fase correspondente.** Câmeras mostram metade do hotel dormindo e a outra metade começando o dia. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Ficha editorial e procedência](../../catalogo/README.md#tema-57) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
