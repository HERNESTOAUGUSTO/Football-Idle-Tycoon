# 21 · Pista de patinação — Gelo em Turnos

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Esportes e carreiras · Reservas e ocupação.** Conceito de trabalho 21. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

Mostrar as disputas por inteiro no mundo tridimensional, desde a primeira prova local até o estágio avançado. Destacar uma decisão da equipe com efeito observável na disputa. Acompanhamento em tempo normal e aceleração são opções do gestor.

**Decisão do gestor.** Alugar a pista para uma competição ou manter sessões curtas para iniciantes?

## O que acontece em cena

Preparar gelo → distribuir horários → receber grupos

- **Unidade contada** · sessão de gelo encerrada.
- **Ação principal em 3D.** A instrutora conduz uma curva, o iniciante recupera o equilíbrio e o operador passa a máquina de recuperação onde ficaram marcas. O gelo reflete a mudança.
- **Entorno vivo.** Famílias chegam de ônibus, o veículo de manutenção usa o acesso lateral e a fila de chocolate quente aumenta nos intervalos.
- **Ao selecionar.** Mostrar agenda da pista e opacidade das marcas no gelo, com texto sobre o trecho a recuperar.

## Cenário para comparar duas decisões

A pista oferece 120 min. Cada sessão pública dura 30 e exige 10 para recuperação antes da próxima. Uma competição ocupa 90 min.

| Alternativa | Consequência |
|---|---|
| A | Programar três sessões públicas com duas recuperações. Sobram 10 min. |
| B | Aceitar o torneio de 90 e recuperar a pista por 10. Os 20 min restantes não comportam nova sessão pública. |

**O que registrar.** Receber por sessão encerrada ou aluguel de torneio. Debitar manutenção no início da recuperação.

**Automação.** Inserir manutenção entre reservas e oferecer horários menores apenas quando o regulamento da atividade permitir.

**Falha e recuperação.** Um bloco de recuperação não aceita reserva. Em atraso, mover o próximo grupo e informar a nova hora.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Pedido → reserva → ocupação → preparação → livre.
3. Tratar o início como incluso e o fim como exclusivo. Alocar todos os recursos exigidos de uma vez. Incluir limpeza e montagem como ocupação adicional.
4. Expirar reservas vencidas antes de distribuir vagas. Devolver a disponibilidade apenas depois da preparação, preservando o histórico de uso.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Pista comunitária junto à praça |
| Unidade | Rinque coberto com aluguel de patins |
| Rede | Arena de treino, aulas e campeonatos |
| Escala final | Circuito internacional de arenas de inverno |

**Marco do cenário.** Operar um dia com sessão pública e reserva privada em blocos válidos libera uma pista de treino.

**Expansão.** Centro de inverno com calendário regional. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Uma agenda de 30 + 10 + 30 + 10 + 30 cabe nos 120. A quarta sessão excede o limite.
- **Indicador.** Somar minutos com público e ciclos de recuperação por dia.
- **Cena de demonstração na fase correspondente.** A pista marcada volta a refletir as luzes antes da final. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/skate.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-21) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
