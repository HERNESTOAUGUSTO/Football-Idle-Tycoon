# Progressão · da primeira decisão à rede

**Começar pequeno significa ter poucas operações e alto acabamento.** O primeiro local já precisa de pessoas 3D, veículos, um edifício ou instalação coerente, circulação no bairro e uma atividade completa. Os marcos ampliam o que o jogador pode decidir.

[Direção visual](DIRECAO-3D.md) · [Economia](ECONOMIA.md) · [Persistência](PERSISTENCIA.md)

## Primeira sessão de referência

| Janela de teste | O jogador observa | Ação de gestão | Evidência mínima |
|---|---|---|---|
| 0 a 15 s | Uma operação ativa e uma restrição | Localizar fila, falha ou prazo | O usuário identifica o problema sem abrir o menu |
| 15 a 60 s | Duas formas de agir | Escolher entre tempo e custo | O mundo responde e a alternativa permanece compreensível |
| 1 a 3 min | O limite mudou ou persistiu | Checar consequência e corrigir | O usuário aponta o novo limite |
| 3 a 8 min | Uma ação útil volta a ser necessária | Delegar dentro de um orçamento | A equipe executa a regra e explica a razão |
| 8 a 15 min | Duas áreas disputam algo | Abrir uma nova função ou planejar expansão | A planta e o trabalho mudam de modo visível |
| Retorno | Houve operação sem o usuário | Conferir resumo e retomar o contexto | Sem sequência compulsória de caixas de diálogo |

Os intervalos são metas de ensaio. Não parar o mundo no segundo 15 para forçar uma mensagem. Se o usuário já realizou uma ação, reconhecer o estado atual, concluir a orientação e oferecer o próximo desafio.

## Como escrever um objetivo

Use `id + escopo + condição + evidência + prêmio + momento de concessão + próximo desafio`. Salve o ID da unidade e da temporada para não pagar a mesma entrega mais de uma vez nem bloquear uma meta distinta de outra região.

**Exemplo da barraca.** Quando existirem quatro entregas únicas no ponto inicial e houver reserva de 10 depois de pagar o aluguel de 30, liberar a opção de locar o salão. A locação é uma escolha voluntária. A disponibilidade é reconhecida automaticamente e não exige botão de coleta. Se faltarem duas moedas, mostrar a falta e o próximo pedido que pode cobri-la.

### Gerar variedade sem multiplicar tarefas idênticas

- **Meta de fluxo.** Reduzir a espera em um pico sem abandonar mais clientes.
- **Meta de qualidade.** Sincronizar três mesas. Registrar também as recusadas e pendentes.
- **Meta de limite.** Terminar um turno dentro da reserva de caixa ou energia.
- **Meta de adaptação.** Superar uma interrupção de rota usando outra instalação.
- **Meta de aprendizado.** Configurar uma regra que resolva um caso e deliberadamente não execute em outro.

Se três metas dependerem da mesma obra, reuni-las num único plano e manter outra decisão útil disponível. Permitir comprar até um marco com prévia de custo. Não trocar 40 cliques por 40 confirmações.

## Contrato de automação

| Elemento | Restaurante de exemplo |
|---|---|
| Gatilho | Estoque livre menor que a demanda confirmada até a chegada do fornecedor |
| Ação | Antecipar a viagem existente se isso evitar uma perda de prazo |
| Limites | Custo máximo de três moedas por viagem, sem romper reserva mínima |
| Parada | Entrega já confirmada, prazo já perdido ou fornecedor sem rota |
| Registro | Instante, regra, viagem, previsão antes e depois, custo e motivo |
| Controle do jogador | Suspender, editar o teto ou manter manual. Não desfazer um gasto já liquidado sem regra de estorno. |

Se houver duas regras simultâneas, aplicar primeiro a que protege o compromisso existente. Resolver empates por ordem explícita. Evitar alternância a cada passo com dois limites diferentes para ativar e encerrar a regra.

## Calendário, eventos e expansão

1. Um evento tem local físico, sinal no mundo, prazo simulado, efeito sem ação e política de resposta. A notificação é consultável. Nenhuma ação se confirma porque o jogador estava clicando em outro controle.
2. Uma expansão exige prévia de custo total, custos futuros, capacidade de acesso e regra herdada. A entrada em outro mapa preserva histórico e pendências válidas.
3. A segunda unidade muda a estratégia. Restaurante começa com barraca, depois salão, rede e império. Futebol começa com jogos na várzea, passa ao circuito municipal, ao nacional e ao internacional. Os demais temas têm sua própria sequência na ficha.
4. Se houver prestígio, explicar o que se mantém e o que se perde, fornecer recuperação quando suportada e confirmar separadamente. O padrão inicial da biblioteca é conservar a operação e abrir outra frente, sem zerar o trabalho anterior.
5. O final precisa de evidência observável, como temporada concluída, bairros atendidos ou rede estável por três turnos. Definir modo livre e conteúdo recorrente separadamente. Contar uma cidade completa não prova toda a campanha.

**Teste.** Entregar a um jogador o estado anterior a um marco. Verificar se ele consegue prever a compra, adiá-la, executar outra ação, voltar e recebê-la uma única vez. Cronometrar tempo sem decisão separadamente de tempo gasto escolhendo.
