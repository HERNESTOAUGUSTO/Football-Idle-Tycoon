# 44 · Haras de corrida — Haras Horizonte

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Esportes e carreiras · Calendário e temporada.** Conceito de trabalho 44. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

Mostrar as disputas por inteiro no mundo tridimensional, desde a primeira prova local até o estágio avançado. Destacar uma decisão da equipe com efeito observável na disputa. Acompanhamento em tempo normal e aceleração são opções do gestor.

**Decisão do gestor.** Preparar para um circuito curto ou preservar a recuperação para a prova longa?

## O que acontece em cena

Criação → treino → prova simulada → descanso

- **Unidade contada** · cavalo preparado para uma prova.
- **Ação principal em 3D.** Acompanhar uma corrida do alinhamento à chegada. Mostrar mudança de passada, apoio dos cascos, interação do cavaleiro e resposta da equipe após a prova.
- **Entorno vivo.** Veículos de transporte chegam às baias, tratadores cruzam o pátio e espectadores se distribuem nos acessos da arquibancada.
- **Ao selecionar.** Mostrar baias e pistas ligadas ao calendário de treino e descanso de cada cavalo.

## Cenário para comparar duas decisões

Dois cavalos dividem uma pista com três blocos livres. Cada preparo completo exige dois blocos. Um competidor já tem um bloco válido.

| Alternativa | Consequência |
|---|---|
| A | Terminar primeiro o preparo de quem já treinou e usar dois blocos no outro, se o calendário permitir descanso. |
| B | Guardar um bloco para recuperação da pista e inscrever apenas um competidor nesta rodada. |

**O que registrar.** Liquidar prêmio na chegada e descontar inscrição uma vez por prova confirmada. Registrar alimentação diária como custo fixo.

**Automação.** Alternar pista e descanso conforme aptidão para o percurso e prazo de inscrição.

**Falha e recuperação.** Blocos expirados não contam na etapa seguinte. Nunca inscrever automaticamente quem não cumpriu recuperação.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Inscrição → preparação → evento simulado → resultado → descanso.
3. Uma pessoa ou ativo ocupa uma atividade por vez. Conservar histórico por rodada, separar previsão de resultado e usar desempate estável.
4. Resolver apenas eventos com política válida e equipe elegível. Preservar a semente e o índice do próximo evento para impedir sorteios repetidos.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Haras de família com pista de terra |
| Unidade | Centro de treino e estábulo de prova |
| Rede | Hipódromos do circuito nacional |
| Escala final | Temporada internacional com pistas e condições distintas |

**Marco do cenário.** Concluir um ciclo válido para dois competidores abre uma prova em terreno diferente.

**Expansão.** Centros de treinamento em terrenos diferentes. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Se um já tem um bloco válido e o outro nenhum, três novos blocos bastam para os dois. Com só dois, no máximo um termina.
- **Indicador.** Contar provas concluídas após preparo e descanso registrados, separando cancelamentos.
- **Cena de demonstração na fase correspondente.** Um cavalo criado na primeira baia retorna ao haras campeão. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/horse.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-44) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
