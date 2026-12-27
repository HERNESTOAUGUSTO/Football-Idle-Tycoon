# Hospital · Central Hospital Tycoon

**Projeto principal · código H · fora da numeração das 60 propostas.** Consulte esta ficha para hospital, clínica e gestão hospitalar. Para outro negócio, volte ao [índice](../../INDICE.md).

[Primeira manhã e teste de fila](../../../SIMULACAO.md) · [Entrega visual 3D](../../DIRECAO-3D.md)

O jogador dirige uma rede hospitalar. A pergunta central de cada turno é onde investir a próxima unidade de capacidade para reduzir a espera sem esgotar a equipe ou perder a sustentabilidade financeira.

## Escopo obrigatório · decisão do responsável pelo projeto

**Central Hospital Tycoon é um jogo de gestão hospitalar. Não haverá minigames nem anúncios jogáveis.** A publicidade externa interativa e os minigames internos observados estão excluídos. Nenhuma recompensa, contratação, expansão ou etapa da campanha exigirá jogar uma atividade alheia ao hospital.

Toda interação de jogo deve alterar ou explicar uma decisão de gestão. Em uma emergência, por exemplo, o jogador redistribui equipes, reserva leitos e reorganiza o atendimento. O resultado decorre da capacidade disponível, da prioridade e do tempo de resposta. Não há sequência de reflexos, quebra-cabeça ou operação manual para resolver o caso.

**Critério de aceite.** Uma partida do primeiro ao último hospital precisa ser concluível inteiramente pelos sistemas de gestão, inclusive eventos, treinamentos e desbloqueios. Uma funcionalidade que interrompa esse fluxo para exigir um jogo paralelo deve ser rejeitada na revisão de escopo.

## Diretriz de produto · preservar o ritmo da gestão

**Avaliação do responsável pelo projeto.** A experiência com a referência foi maçante. As paradas frequentes quebraram o fluxo da partida e deixaram uma impressão de execução muito ruim. Esse é um problema central a evitar em Central Hospital Tycoon.

**O que interrompeu a partida observada.** Ao construir odontologia, o jogador ainda não tinha visto a nova sala em operação quando apareceu o pedido de avaliação. Após atingir uma meta, foi preciso reabrir o quadro para receber o prêmio. O botão do segundo dentista ficou cortado até outra tarefa sair da frente. Em outra ocasião, ao tentar fechar a faixa inferior, abriu-se uma oferta comercial. Fechar a oferta deixou a tela sem controles de gestão, embora o saldo continuasse mudando. Esses exemplos mostram o custo das interrupções. Não medimos a frequência média em todas as cidades.

**Decisão para o nosso jogo.** A pessoa que está reorganizando um turno precisa conseguir terminar o que começou. Ao abrir uma ala, a câmera permanece nela, a equipe entra em serviço e o primeiro atendimento pode ser acompanhado de imediato. O registro de conclusão e o prêmio são automáticos. Eventos e mensagens ficam numa lista lateral consultável quando o jogador quiser. A história pode ser retomada sem perder a seleção, o zoom ou as decisões já preparadas. Acelerar o tempo e planejar a próxima mudança devem ser opções durante uma espera.

[Como testar a fluidez em uma partida de 15 minutos](../../../SIMULACAO.md#teste-de-fluidez)

## Primeira manhã em três dimensões

A pessoa que sai do ônibus cruza uma faixa, procura a entrada, retira a senha e escolhe onde aguardar. A equipe de recepção usa os balcões disponíveis. Quem já foi atendido sai da fila antes de caminhar até a nova sala. A porta fechada impede admissão e mostra se há limpeza, falta de equipe ou agenda cheia. Na câmera alta, enxergar todo o trajeto. Na inspeção, ver os contatos com o mobiliário, a movimentação das mãos e o equipamento no posto.

A primeira decisão deve ser entre redistribuir a equipe para o cadastro e ampliar a capacidade de consulta. Conferir as quantidades da [ficha H](README.md). Deslocar o limite de uma porta a outra deve ser perceptível sem abrir uma planilha. Há tráfego independente de ônibus, pedestres, ambulâncias na via dedicada e fornecedores na doca. A simulação é fictícia e não exige executar tratamentos.

## O que testar antes de ampliar

1. Identificar uma pessoa pelo código, segui-la sem perdê-la ao mudar de câmera e confirmar uma única saída.
2. Deslocar um funcionário. Verificar que o posto de origem deixou de contá-lo. Não criar cobertura simultânea em duas salas.
3. Pausar na edição da escala e receber uma mensagem de história. Continuar sem perder o rascunho. Não exibir um popup de compra.
4. Restaurar durante uma transferência. Não somar outra admissão externa nem repetir o crédito.
5. Conferir a [campanha de teste](../../../SIMULACAO.md), [direção 3D](../../DIRECAO-3D.md) e [provas visuais](../../ACEITE-3D.md) antes de chamar o primeiro recorte de aprovado.
