# Central Hospital Tycoon
## A gestão precisa continuar enquanto o hospital cresce

**Recomendação de produto.** Construir primeiro um hospital pequeno em que o jogador consiga ver por que uma fila cresceu, comparar duas intervenções e acompanhar a consequência. A operação de rotina continua sozinha. O jogador define prioridades, escala equipes e administra a expansão.

> A pergunta do primeiro protótipo é se o jogador entende por que abrir um balcão pode aumentar a fila na próxima sala.

### O que a partida mostrou

| Observação | Decisão para o projeto |
|---|---|
| Acompanhar a chegada, o cadastro e a consulta torna o fluxo visível. | Permitir seguir uma pessoa e separar caminhada, espera e atendimento. |
| Aos 13/16 em Nova York, faltavam 82 incrementos para as três metas restantes. | Oferecer compra até um marco e reservar caixa para o turno seguinte. |
| Uma recompensa concluída ficou fora da área útil da lista. | Creditar automaticamente e manter um histórico consultável. |
| A mudança de cidade dobrou a renda inicial por serviço, mas repetiu a abertura. | Introduzir uma restrição local nova e preservar as políticas já aprendidas. |

### Alcance da conclusão

Prólogo e tutorial inicial concluídos. Nova York teve 16 de 16 tarefas resgatadas. Roterdã chegou a 10 de 20, com prestígio ×2. A pesquisa foi feita em uma partida de Idle Mega Hospital Tycoon 1.4.62, em português, no Google Play Games para Windows.

**Relatório final de design.** O responsável encerrou o estudo após 26 resgates nas duas cidades. O restante da campanha e as escolhas alternativas não foram verificados. O total global é desconhecido. A viabilidade comercial ainda precisa ser testada.

[Guia para novos temas](idle/INICIO-AQUI.md) · [Diário de campo](DIARIO.md) · [Registro de encerramento](RETOMADA.md)

---

## O que uma melhoria realmente compra

**A receita indicada aumentou sem acelerar o atendimento.** Em Nova York, quatro investimentos somaram 290 e elevaram a receita indicada de 20 para 60 por minuto. A duração continuou em 60 segundos. Contratar outra pessoa trouxe uma segunda frente de trabalho. Acelerar o ciclo era uma terceira escolha.

### Separar capacidade, preço e tempo

| Intervenção observada | Resultado visível |
|---|---|
| Segundo especialista, nível 5 | A taxa indicada passou de 60 para 120 por minuto. |
| Otorrino, equipamento 100 → 101 | O valor por especialista passou de 1,82 mil para 3,30 mil, sem mudança de duração naquele passo. |
| Otorrino, velocidade 30 → 40 | O ciclo caiu de 52,75 para 50,62 segundos em cerca de 45 minutos de partida, incluindo espera e navegação. |
| Odontologia, velocidade 16 → 20 | Quatro compras de 1,227 milhão no total reduziram o ciclo de 74,69 para 73,39 segundos. |

### Receita prevista e caixa recebido

| Janela observada | Previsão pela taxa | Variação de caixa |
|---|---:|---:|
| Mapa, 2 minutos | 19,72 mil | 32,20 mil |
| Tarefas abertas, 2 minutos | 19,72 mil | 32,63 mil |
| Recepção aberta, 10 minutos | 98,60 mil | 198,12 mil |

O saldo cresceu nos menus. A diferença entre previsão e recebimento não prova um bônus do menu. Faltou um extrato que separasse pagamentos por tipo e horário. As janelas representam uma única partida.

> Mostrar lado a lado o custo, a mudança na fila, a receita recebida nos últimos cinco minutos e o caixa que sobra. Se o ganho de capacidade for zero, explicar o motivo antes da compra.

[Medições em CSV](fluxo-nova-york.csv) · Diário E03, E19–E27

---

## Onde a partida perde o ritmo

O responsável pelo projeto considerou a experiência maçante. A observação mais útil foi identificar a tarefa que estava em andamento quando a interface desviou a atenção.

### Três interrupções reproduzíveis no teste próprio

| Ação pretendida | O que aconteceu | Critério de aceitação |
|---|---|---|
| Inspecionar a nova ala | Um pedido de avaliação apareceu logo após a construção. | A primeira inspeção ocorre sem janela comercial. |
| Resgatar a recepção 80/80 | A terceira linha voltava para fora da tela. Só consegui resgatar quando outra meta saiu da frente. | A última linha permanece alcançável em qualquer escala de texto. |
| Retomar uma melhoria | Com o contador publicitário em zero, um comando coincidiu com a abertura de anúncio. | O estado de uma compra é inequívoco, mesmo se uma transição falhar. |

Ainda houve telas sem controles, com o caixa em movimento. A causa técnica não foi isolada. Em uma das tentativas, foi necessário reabrir o aplicativo duas vezes. No projeto próprio, salvar a seleção, a posição da câmera e a escala em edição antes de qualquer transição.

### O que fazer com a emergência

Na ocorrência com duas vítimas, uma ambulância custou 10 de energia para ser enviada. O atendimento terminou em 2min54s, sem medalha, com 18,3 mil e 12 XP. O tempo inclui minha leitura dos controles. Houve comandos separados para atendimento e transporte.

**Proposta.** O gestor escolhe cobertura, equipe e destino. A equipe executa o atendimento e as viagens. A gestão do hospital continua disponível. Uma nova intervenção só é pedida se o destino ficar indisponível ou outra ocorrência disputar o mesmo recurso.

> Sem minigames, anúncios jogáveis ou testes de reflexo. O desafio vem de escolher onde usar recursos escassos e responder às consequências.

[Teste de fluidez de 15 minutos](SIMULACAO.md#teste-de-fluidez) · Diário E13, E16 e E24

---

## Outra unidade, outra estratégia

A passagem para Roterdã exigiu vender o hospital virtual de Nova York. A confirmação informava que a decisão era irreversível. A cena seguinte retomou o mistério narrativo e a operação recomeçou sem repetir o tutorial inicial.

| Indicador | Saída de Nova York | Entrada em Roterdã |
|---|---:|---:|
| Tarefas | 16/16 | 0/20 |
| Prestígio | ×1 | ×2 |
| Caixa aproximado | 1,2 milhão | 250 mil |
| Taxa indicada por minuto | 19,35 mil | 40 |
| Energia, gemas e XP | 50 / 0 / 12 | 50 / 0 / 12 |
| Otorrino, recepção e estacionamento | 101 / 80 / 4 | 1 / 1 / 1 |
| Odontologia | Nível 51 | Obra de 150 mil |

No mesmo nível inicial de otorrino, o valor passou de 20 em Nova York para 40 em Roterdã. A primeira melhoria continuou custando 35. A tarefa de contratar um segundo especialista reconheceu o investimento feito antes de a meta aparecer.

### Modelo próprio de expansão

**Primeira unidade.** Resolver filas de cadastro e consulta em um bairro com horários previsíveis. A primeira política automática desloca uma pessoa da agenda quando o cadastro acumula demanda.

**Segunda unidade.** Administrar uma clínica portuária. Duas chegadas em massa coincidem com a troca de turno. O jogador pode negociar os desembarques, revezar profissionais ou abrir postos temporários. O orçamento suporta apenas duas alternativas.

> Herde políticas e conhecimento da primeira unidade. Deixe o gestor consultar o histórico e comparar o resultado entre hospitais. Antes da expansão, identifique o que permanece, o que muda e o custo da decisão.

[Simulação e campanha original](SIMULACAO.md) · Diário E27–E30

---

## Três tarefas, uma única barreira

Em Roterdã, as dez primeiras recompensas repetiram uma parte do percurso de Nova York com metas diferentes. Na metade do quadro, as três tarefas visíveis dependiam da mesma obra. O jogador podia continuar administrando outros setores, mas nenhum dos três objetivos avançava antes do investimento.

### O que foi concluído em Roterdã

| Resgates | Condições verificadas |
|---|---|
| 1 a 4 | Otorrino 25, estacionamento 3, segundo especialista e recepção 30. |
| 5 a 7 | Velocidade 20 em otorrino, construção de odontologia e resgate do nível 51 de otorrino. |
| 8 a 10 | Odontologia 51, segundo dentista e estacionamento 4. |

### O custo de abrir a próxima especialidade

A construção de odontologia custou 150 mil. O escritório anunciou oftalmologia por 25 milhões, cerca de 167 vezes mais. A lista pedia abrir a ala, elevá-la ao nível 51 e melhorar sua velocidade até 30. A obra não foi executada no período estudado. Os valores usam moeda fictícia do jogo.

> No projeto próprio, mostrar os três requisitos como etapas de uma única expansão. Enquanto a obra estiver fora do orçamento, oferecer uma meta de gestão que o jogador possa resolver com os recursos atuais.

### Como testar a alternativa

Preparar um turno com caixa insuficiente para uma obra e uma fila na recepção. Permitir reorganizar a escala, reservar verba e avançar até a próxima mudança de demanda. Verificar se o jogador consegue reduzir a espera sem comprar recursos, sabe quanto falta para a obra e consegue explicar o efeito da própria decisão.

[Registro das dez metas](DIARIO.md) · [Escopo final do estudo](RETOMADA.md)

---

## O que construir e como validar

### Primeiro protótipo jogável

| Prioridade | Entrega | Prova de funcionamento |
|---|---|---|
| 1 · Fluxo | Chegadas, recepção, duas especialidades e alta | Cada pessoa tem um único estado. A soma de entradas, saídas e pessoas presentes fecha por turno. |
| 2 · Gestão | Escalas, custos, previsão e compra por lote | Abrir um posto só aumenta o fluxo final se houver capacidade na etapa seguinte. |
| 3 · Continuidade | Automação, retorno, salvamento e histórico | Reabrir duas vezes não duplica recompensa nem perde uma edição. |
| 4 · Experiência | Câmera estável, prioridade visível, texto ampliado e controle por teclado | Em 15 minutos, nenhum anúncio ou resgate obrigatório impede concluir uma ação. |

### Monetização a testar separadamente

A referência ofereceu vendas de recursos, bônus de renda, gerentes, assinaturas, remoção de publicidade e vídeos recompensados. No retorno após 5h21 de ausência, creditou 295,8 mil, equivalentes ao limite de 30 minutos. Os benefícios pagos foram observados na interface. Nenhuma compra foi feita.

**Recomendação inicial.** Testar uma demonstração de gestão que transfere o progresso para uma licença completa. Comparar a procura por decoração opcional. Manter a produtividade, a recuperação de desastres e a carreira básica independentes de pagamentos. Os preços e a viabilidade comercial ainda precisam ser testados.

### Critério para ampliar o escopo

Antes de produzir mais hospitais, testar se o jogador identifica o gargalo, prevê o efeito da compra e explica o resultado. Registrar o tempo sem decisão, as interrupções impostas e o retorno no dia seguinte. Se a única mudança percebida for o crescimento de um número, revisar a simulação antes de investir em mais conteúdo.

[Monetização](MONETIZACAO.md) · [Receita idle](idle/README.md) · [Atlas de 60 propostas](idle/catalogo/README.md)
