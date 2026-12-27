# Oito modelos de operação

Escolha pelo problema mais importante que o gestor resolve. Uma pizzaria pode combinar lotes de forno com uma rede de entregas. Um hospital tem fluxo de atendimento, ocupação de leitos e rotas de transporte. No primeiro teste, isole uma decisão e meça uma consequência.

[Adaptação](ADAPTACAO.md) · [Simulação](MOTOR.md) · [Economia](ECONOMIA.md) · [Índice](INDICE.md)

## Fluxo de serviço

A demanda passa por postos e pode esperar entre eles.

**Estados.** entrada → fila → posto ocupado → conferência → saída.

**Como processar.** Registrar a hora de entrada e de início em cada fila. Liberar o posto ao concluir. Em saídas que exigem várias partes, esperar a última antes de liquidar.

**Na ausência.** No retorno, concluir primeiro o trabalho já em execução. Se a fila seguinte encher, preservar o item pronto no posto até surgir uma vaga.

**Teste mínimo.** Desativar o último posto da rota. O acumulado pode subir, mas o total entregue por essa rota deve parar.

**Exemplos.** [32 · Parque de diversões](temas/parque-de-diversoes/README.md) · [45 · Restaurante](temas/restaurante/README.md) · [H · Gestão hospitalar](temas/hospital/README.md)

## Reservas e ocupação

O recurso pertence a um cliente ou grupo por um intervalo.

**Estados.** pedido → reserva → ocupação → preparação → livre.

**Como processar.** Tratar o início como incluso e o fim como exclusivo. Alocar todos os recursos exigidos de uma vez. Incluir limpeza e montagem como ocupação adicional.

**Na ausência.** Expirar reservas vencidas antes de distribuir vagas. Devolver a disponibilidade apenas depois da preparação, preservando o histórico de uso.

**Teste mínimo.** Simular reservas de 10 a 20 e de 20 a 30. Sem limpeza elas cabem no mesmo posto. Com dois minutos de limpeza, a segunda precisa começar às 22.

**Exemplos.** [01 · Casa noturna](temas/casa-noturna/README.md) · [03 · Organização da sala de aula](temas/sala-de-aula/README.md) · [07 · Mansão assombrada](temas/mansao-assombrada/README.md) · [13 · Vila de aventureiros](temas/vila-de-aventureiros/README.md) · [21 · Pista de patinação](temas/patinacao/README.md) · [30 · Escola e infraestrutura](temas/escola/README.md) · [41 · Parque aquático](temas/parque-aquatico/README.md) · [48 · Fliperama e campeonatos](temas/fliperama/README.md) · [57 · Hotel de animais](temas/hotel-de-animais/README.md)

## Estoque e validade

O saldo pode ser consumido, reservado, devolvido ou perdido.

**Estados.** entrada → disponível → reservado → utilizado ou liberado → baixa.

**Como processar.** Identificar origem, quantidade, validade e destino. Subtrair reservas do saldo livre. Registrar perdas separadamente do consumo produtivo.

**Na ausência.** Avançar até o primeiro vencimento, esgotamento ou reabastecimento. Recalcular o que é produzível em cada intervalo, inclusive a interrupção por falta de insumo.

**Teste mínimo.** Reservar seis de dez unidades e tentar consumir cinco livres. A tentativa deve falhar ou consumir só quatro se o pedido permitir divisão.

**Exemplos.** [02 · Oficina de arcade retrô](temas/arcade-retro/README.md) · [04 · Livraria e sebo](temas/livraria/README.md) · [05 · Supermercado](temas/supermercado/README.md) · [19 · Colônia espacial](temas/colonia-espacial/README.md) · [33 · Loja de conveniência](temas/conveniencia/README.md) · [40 · Pousada termal](temas/pousada-termal/README.md) · [50 · Antiquário e achados](temas/antiquario/README.md) · [51 · Loja de roupas](temas/loja-de-roupas/README.md) · [60 · Estufa orbital](temas/estufa-orbital/README.md)

## Rede e transporte

A mesma unidade percorre trechos e disputa horários com outras.

**Estados.** origem → espera por rota → em trânsito → transferência → destino.

**Como processar.** Reservar vaga, veículo e trecho. Incluir o tempo de fila no cálculo da chegada. Se houver escala, transferir o mesmo identificador entre nós.

**Na ausência.** Processar chegadas antes de liberar nova partida elegível. Persistir posição, próximo trecho e horário previsto. Recalcular a rota somente se a anterior ficar inviável.

**Teste mínimo.** Interromper o trajeto no meio e reabrir. O item continua no trecho correto. Uma transferência interna não gera segunda entrada nem segunda passagem.

**Exemplos.** [06 · Biblioteca e empréstimos](temas/biblioteca/README.md) · [08 · Cripta e masmorra](temas/cripta/README.md) · [16 · Correio aéreo de dirigíveis](temas/dirigivel/README.md) · [24 · Mina e exploração de cavernas](temas/mina/README.md) · [29 · Aeroporto e conexões](temas/aeroporto/README.md) · [31 · Resort em ilha](temas/resort/README.md) · [36 · Restaurante de sushi com esteira](temas/sushi/README.md) · [37 · Campo de golfe](temas/golfe/README.md) · [43 · Estação ferroviária](temas/estacao-ferroviaria/README.md) · [49 · Porto de contêineres](temas/porto/README.md) · [52 · Navio de cruzeiro](temas/cruzeiro/README.md) · [54 · Feira sobre trilhos](temas/feira-ferroviaria/README.md) · [56 · Escola flutuante](temas/escola-flutuante/README.md) · [58 · Resgate aéreo insular](temas/resgate-aereo/README.md)

## Lotes e preparação

O custo e o tempo dependem do agrupamento e da ordem de execução.

**Estados.** pedido → agrupamento → preparação → processamento → separação → entrega.

**Como processar.** Atribuir cada item a um lote. Travar a capacidade ao iniciar, considerar troca de configuração e registrar conclusão por item.

**Na ausência.** Liquidar os lotes prontos até o instante de retorno. Se um lote aguarda matéria-prima ou decisão, continuar as outras linhas.

**Teste mínimo.** Com capacidade quatro e nove itens compatíveis, dois lotes não bastam. O terceiro pode sair incompleto pelo prazo se a política permitir.

**Exemplos.** [09 · Fazenda produtiva](temas/fazenda/README.md) · [27 · Cafeteria](temas/cafeteria/README.md) · [34 · Hamburgueria](temas/hamburgueria/README.md) · [53 · Confeitaria](temas/confeitaria/README.md) · [59 · Cozinha de festival](temas/cozinha-de-festival/README.md)

## Calendário e temporada

As decisões afetam disponibilidade futura, resultados e recuperação.

**Estados.** inscrição → preparação → evento simulado → resultado → descanso.

**Como processar.** Uma pessoa ou ativo ocupa uma atividade por vez. Conservar histórico por rodada, separar previsão de resultado e usar desempate estável.

**Na ausência.** Resolver apenas eventos com política válida e equipe elegível. Preservar a semente e o índice do próximo evento para impedir sorteios repetidos.

**Teste mínimo.** Reabrir uma rodada já liquidada. Pontos, prêmio e desgaste não podem entrar novamente.

**Exemplos.** [10 · Clube de futebol](temas/futebol/README.md) · [11 · Equipe de automobilismo](temas/automobilismo/README.md) · [22 · Produção de luta livre](temas/luta-livre/README.md) · [38 · Academia de boxe](temas/boxe/README.md) · [42 · Clube de basquete](temas/basquete/README.md) · [44 · Haras de corrida](temas/haras/README.md)

## Projetos e dependências

Uma entrega depende de tarefas concluídas, especialidades e aprovações.

**Estados.** proposta → autorizada → execução → revisão → entrega.

**Como processar.** Guardar trabalho restante por tarefa e dependências. Distribuir as horas exclusivas de cada pessoa entre os projetos. Revisões reabrem só o que precisa mudar.

**Na ausência.** Avançar até cada entrega ou falta de autorização. Distribuir horas restantes aos projetos elegíveis, sem adivinhar escolhas irreversíveis.

**Teste mínimo.** Uma pessoa com oito horas não entrega duas tarefas de seis no mesmo dia. Concluída a primeira, sobram duas horas para a segunda.

**Exemplos.** [12 · Estúdio de jogos](temas/estudio-de-jogos/README.md) · [14 · Estúdio de quadrinhos](temas/quadrinhos/README.md) · [15 · Shopping de moda e ateliês](temas/galeria-de-moda/README.md) · [26 · Estúdio de televisão](temas/televisao/README.md) · [39 · Clubes escolares e festival](temas/clubes-escolares/README.md) · [46 · Guilda de missões](temas/guilda/README.md) · [55 · Oficina de restauração](temas/restauracao/README.md)

## Território e cobertura

O lugar de uma construção altera quem é atendido e quais rotas continuam válidas.

**Estados.** mapa → implantação → cálculo de acesso → alocação → cobertura medida.

**Como processar.** Construir o conjunto de locais alcançáveis. Atribuir cada demanda no máximo uma vez, respeitando capacidade. Não somar áreas que se sobrepõem.

**Na ausência.** Recalcular a cobertura a cada obra ou interdição. Preservar as decisões de zoneamento existentes e o tempo restante de obras em andamento.

**Teste mínimo.** Dois centros cobrem 50 e 40 pessoas com 20 em comum. Há no máximo 70 pessoas distintas cobertas, antes de considerar falta de vagas.

**Exemplos.** [17 · Castelo e defesa de território](temas/castelo/README.md) · [18 · Fundação de reino](temas/reino/README.md) · [20 · Cidade e empregos](temas/cidade/README.md) · [23 · Capital histórica e festivais](temas/capital-historica/README.md) · [25 · Cidade compacta de serviços](temas/cidade-a-pe/README.md) · [28 · Zoológico e habitats](temas/zoologico/README.md) · [35 · Camping e trilhas](temas/camping/README.md) · [47 · Fazenda turística](temas/fazenda-turistica/README.md)

Ao combinar modelos, defina quem detém cada recurso, em que instante ele troca de dono e qual evento paga. Um pedido que deixa o forno e viaja de moto não é uma segunda venda ao trocar de sistema.
