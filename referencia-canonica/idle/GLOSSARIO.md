# Glossário para a primeira leitura

| Termo | Significado neste repositório | Exemplo |
|---|---|---|
| Idle de gestão | O sistema continua a executar tarefas sob regras escolhidas pelo jogador | A barraca atende sozinha, o dono define quando reabastecer |
| Tema | Atividade que dá sentido às escolhas e aos recursos | Clube de futebol, estufa ou hotel |
| Estilo visual | Tratamento de formas, cores, materiais, iluminação e câmera | Estilizado em 3D com luz de fim de tarde |
| Modelo de operação | Forma de representar o limite central do negócio | Reserva de sala, lote de forno, partida de temporada |
| Ciclo | Sequência que produz um resultado e volta a permitir outra entrada | Aceitar, preparar, entregar e liberar o balcão |
| Entidade | Algo com identidade persistente no mundo | Mesa S1, passageiro P9 ou veículo V1 |
| Estado | Situação atual que limita as próximas ações | Reservado, em preparo, pronto, entregue |
| Evento | Fato identificado que altera o estado em determinado instante | V1 chegou com dois kits |
| Comando | Tentativa de realizar uma ação, ainda sujeita a validação | Solicitar a antecipação do veículo |
| Gargalo | Recurso que limita o resultado naquele cenário | O cozinheiro termina, mas o único garçom está ocupado |
| Capacidade | Máximo que um posto conseguiria fazer sob as condições indicadas | Três entregas por minuto |
| Vazão ou fluxo realizado | Quantidade efetivamente concluída por período | Duas mesas recebidas por minuto |
| Fila | O que aguarda o próximo recurso | Pessoas esperando um balcão |
| Trabalho em curso | O que começou e ainda não chegou ao destino | Uma pizza está no forno |
| Cobertura | Parte da demanda que consegue acessar o serviço com capacidade disponível | 80 de 100 moradores |
| Crédito único | Repetir o mesmo evento não cria um segundo ganho | Reabrir a venda S1 deixa o caixa inalterado |
| Prestígio | Progressão entre unidades ou ciclos com algum benefício persistente | Uma política que a próxima filial já conhece |
| Ausência | Tempo que o jogo reconhece enquanto o aplicativo estava fechado | O estoque permite produzir oito minutos de uma ausência de doze |
| Custo de oportunidade | O benefício da alternativa que se deixou de escolher | A mesma bancada não recebe dois trabalhos simultâneos |
| Marco | Condição que muda o que pode ser feito | O aluguel do salão fica disponível |
| P90 ou percentil 90 | Em uma lista ordenada de menor para maior, valor que cobre pelo menos 90% das observações | Com dez tempos ordenados, usar o nono pelo método da posição arredondada para cima |
| Coorte | Grupo que começou na mesma janela e sob condições comparáveis | Pessoas que iniciaram a mesma versão na segunda-feira |
| D1 e D7 | Retorno em janelas de tempo contadas desde o início individual | Definição exata na [receita](RECEITA-CANONICA.md) |
| Save | Registro persistente que permite continuar | Saldo, pedidos, câmera, eventos pendentes e revisão |
| Semente | Valor que permite repetir uma sequência de sorteios na mesma implementação | Comparar duas táticas sob a mesma sequência de condições |
| Interface ou HUD | Controles e informações sobrepostos à cena | Relógio e placar no estádio |
| Rig | Estrutura de controle para deformar e animar o modelo | Ossos e controles de mão do atendente |
| LOD | Diferentes níveis de detalhe da mesma entidade | Uma pessoa distante usa menos detalhe e mantém identidade ao aproximar |
| Instanciamento | Desenho eficiente de vários exemplares de uma geometria | Assentos do estádio com variações de cor |
| AAA | Ambição de qualidade de produção que exige avaliação da versão real | [Critérios de prova](ACEITE-3D.md) |
| Piko | Referência de modelagem escolhida pelo responsável | [Estado da comparação](REFERENCIA-PIKO.md) |
| Ficha | Documento de design de um tema | [Restaurante 45](temas/restaurante/README.md) |
| E e P | E identifica observação no estudo. P identifica proposta própria. | [Diário](../DIARIO.md) |

Quando aparecer um termo novo no projeto, explicar em uma frase e mostrar uma ação observável. A palavra “receita” pode significar método de design, dinheiro do jogo, faturamento real ou receita culinária. Especificar o sentido ao usar.
