# 38 · Academia de boxe — Academia de Esquina

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Esportes e carreiras · Calendário e temporada.** Conceito de trabalho 38. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

Mostrar as disputas por inteiro no mundo tridimensional, desde a primeira prova local até o estágio avançado. Destacar uma decisão da equipe com efeito observável na disputa. Acompanhamento em tempo normal e aceleração são opções do gestor.

**Decisão do gestor.** Concentrar o treinador na próxima disputa ou preparar a turma que garante a renda mensal?

## O que acontece em cena

Captação → preparação → luta simulada → recuperação

- **Unidade contada** · ciclo de preparação de um atleta.
- **Ação principal em 3D.** Acompanhar a luta simulada, deslocamento dos atletas, atuação do árbitro e instruções da equipe entre períodos. O desgaste altera a movimentação e a estratégia.
- **Entorno vivo.** Vans trazem equipes visitantes, vendedores atendem o público e os alunos regulares continuam chegando à academia fora da competição.
- **Ao selecionar.** Mostrar sessões por treinador e uma régua de descanso por atleta. Prever quem não ficará pronto antes da inscrição.

## Cenário para comparar duas decisões

O treinador tem seis sessões. Dois competidores pedem três cada e uma turma iniciante precisa de duas para renovar matrícula.

| Alternativa | Consequência |
|---|---|
| A | Concentrar seis nos competidores e adiar as aulas de base. |
| B | Reservar duas à turma e duas para cada atleta. Ajustar o calendário da próxima disputa. |

**O que registrar.** Receber mensalidade por turma ativa e bolsa ao fechar a prova. Contratos e equipe consomem verba mesmo sem luta.

**Automação.** Garantir descanso e distribuir as sessões restantes pela data da prova e pelas metas de formação.

**Falha e recuperação.** Se o atleta ficar indisponível, transferir o horário ao próximo elegível sem eliminar o descanso definido.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Inscrição → preparação → evento simulado → resultado → descanso.
3. Uma pessoa ou ativo ocupa uma atividade por vez. Conservar histórico por rodada, separar previsão de resultado e usar desempate estável.
4. Resolver apenas eventos com política válida e equipe elegível. Preservar a semente e o índice do próximo evento para impedir sorteios repetidos.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Ringue em galpão de bairro |
| Unidade | Academia com espaço de preparação e recuperação |
| Rede | Centro de treinamento com torneios nacionais |
| Escala final | Equipe profissional em arenas internacionais |

**Marco do cenário.** Fechar um ciclo sem sobrecarga e renovar a turma permite contratar um treinador itinerante.

**Expansão.** Academias parceiras com especialistas itinerantes. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Seis sessões menos duas da turma permitem quatro sessões individuais, nunca seis. Reagendar as duas faltantes.
- **Indicador.** Contar atletas prontos sem exceder a carga e acompanhar permanência da turma iniciante.
- **Cena de demonstração na fase correspondente.** O quadro de alunos vira uma árvore de treinadores da própria casa. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/boxing.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-38) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
