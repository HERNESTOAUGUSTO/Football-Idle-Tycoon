# Diário de campo · Idle Mega Hospital Tycoon

[Início](README.md) · [Relatório final](RELATORIO.md) · [Encerramento](RETOMADA.md) · [Regras do hospital original](idle/temas/hospital/README.md)

**Pesquisa encerrada.** Este é o registro histórico da partida. As versões iniciais de algumas leituras foram revistas nos itens posteriores. Para o tempo inicial de odontologia em Roterdã, use E30. Para o crédito de XP, use E19. O destino confirmado é Roterdã, conforme E27 e E28.

Os itens E07, E08, E11, E14, E15 e E18 e as propostas P09 e P15 ficam no [caderno comercial](MONETIZACAO.md). Os demais estão abaixo. Para localizar um item, pesquise seu código no texto. Para criar um jogo de outro tema, comece pelo [guia de adaptação](idle/INICIO-AQUI.md).

## Onde procurar por assunto

| Precisa conferir | Registros na pesquisa |
|---|---|
| Entrada, tutorial e primeiros preços | E01–E05 |
| Missões, cenas, equipe e odontologia | E06, E09, E10, E12 e E13 |
| Loja, preços em reais, vídeos, kits e retorno | [E07, E08, E11, E14, E15 e E18](MONETIZACAO.md) · [Inventário por oferta](economia-real/INVENTARIO.md) |
| Emergência e última sequência de Nova York | E16, E17 e E19–E27 |
| Transição, prestígio e Roterdã | E27–E30 |
| Interrupções e controles sobrepostos | [R01–R08](economia-real/RITMO.md) · [Mapa das telas](economia-real/TELAS.md) |

## Como ler

Os registros com prefixo **E** descrevem uma sessão de Idle Mega Hospital Tycoon 1.4.62, em português, no Google Play Games para Windows. **P** identifica propostas originais para Central Hospital Tycoon. Os números de projeto são hipóteses de teste. A cobertura só será declarada integral quando for possível enumerar os tutoriais, os níveis e as condições de conclusão e verificar cada um. Conteúdo recorrente será acompanhado separadamente.

## Diário de campo

### E01 · Entrada

A tela inicial abriu em português com uma lista de idiomas. A seleção corrente não ficava evidente na parte visível. Continuar preservou o português. A etapa seguinte pediu uma escolha sobre anúncios personalizados. A opção de recusa levou ao carregamento. O aviso informava que a escolha poderia ser revista nas configurações. Durante a transição apareceu brevemente o texto genérico “Button”.

**P01 · Primeira experiência.** Exibir o idioma atual acima da lista e abrir a lista já posicionada nele. Garantir que recusar personalização preserve a campanha. Bloquear a publicação de versões com textos provisórios visíveis. Testar o primeiro acesso com rede lenta e com a fonte ampliada.


### E02 · Prólogo e fluxo de pacientes

Cinco quadros ilustrados introduziram a recuperação de um hospital em dificuldades. Um toque durante a escrita completou o texto. O avanço final exigiu um botão próprio. A câmera mostrou o terreno e acompanhou a chegada pelo estacionamento, o registro na recepção e o encaminhamento à primeira especialidade. Duas profissionais alternaram orientações. Algumas mensagens desapareceram durante a movimentação da câmera.

**P02 · Ensinar acompanhando uma pessoa.** No primeiro turno, uma paciente precisa chegar ao trabalho depois da consulta. Destacar a trajetória, contabilizar caminhada, espera e atendimento em faixas separadas. Permitir pular a abertura, rever uma instrução e pausar a câmera. A primeira decisão deve ocorrer em até 90 segundos no percurso abreviado.

### E03 · Primeira meta de Nova York

O quadro indicou 0/16 e prestígio ×1. Vi metas de otorrinolaringologia, estacionamento e recepção. O atalho da primeira abriu o setor. Ele exibia receita, duração, equipe e velocidade. O tutorial orientou quatro investimentos com dinheiro comum.

| Nível atingido | Custo desta ação | Receita exibida por minuto |
|---|---:|---:|
| 1, inicial | — | 20 |
| 2 | 35 | 30 |
| 3 | 60 | 40 |
| 4 | 85 | 50 |
| 5 | 110 | 60 |

A duração indicada permaneceu em 60 s. O desembolso de 290 elevou a taxa exibida em 40/min. Isso implica retorno simples de 7 min 15 s **se** o fluxo sustentar a taxa, sem contar prêmios. A receita efetivamente recebida por paciente ainda exige medição. A meta apareceu em 5/5 com o contador local ainda em 0/16. Resgatei a recompensa anunciada de 250 e 3 unidades de energia. O saldo de energia passou de 0 a 3. Havia palavras em inglês no quadro e na confirmação, apesar dos diálogos em português.

**P03 · Separar produtividade e faturamento.** Mostrar quanto muda a duração, a capacidade e a receita realizada. Calcular retorno usando o volume atendido nos últimos três minutos. Se faltar demanda, explicar por que a compra pode não se pagar. Contabilizar a meta na conclusão, com prêmio pendente identificado separadamente. Tornar o resgate idempotente para evitar pagamentos repetidos ao reabrir a partida.


### E04 · Demanda e capacidade

O tutorial pediu estacionamento nível 2 por 50. O painel indicou limite de 30 níveis. Ao ampliar, o indicador passou temporariamente a 7/4 e depois 6/4. Reabrir o painel mostrou 7/7. O comportamento sugere um denominador desatualizado. A causa interna é desconhecida. A meta do quadro exigia nível 3 e foi concluída com mais 100.

Publicidade interna do hospital e personalização de anúncios são sistemas distintos. A primeira passou de 0/15 a 5/15 por orientação do tutorial. O fluxo previsto subiu de 6 para 8,2 carros/min (+36,7%). Os preços sucessivos mostrados foram 12, 612, 1,21 mil, 1,81 mil e 2,41 mil. O indicador representa chegadas previstas e não comprova o número de consultas.

Na recepção, tocar numa pessoa revelou humor, destino e etapa em inglês. Tocar no balcão abriu a gestão. A contratação por 100 alterou a equipe de 1/6 para 2/6, abriu uma segunda fila e deixou a próxima contratação em 10 mil. O roteiro apresentou o escritório e sugeriu expansão para outra cidade. Ao terminar, desapareceram as instruções e surgiram atalhos de gestão e um incentivo temporário de 150 a cada 5 s por dez minutos, com indicação de elevar a especialidade ao nível 10. A primeira reabertura do quadro confirmou 1/16. Resgatar a segunda meta abriu o capítulo 1 de Nova York.

**P04 · Mostrar onde a fila nasce.** Projetar em uma mesma escala chegadas, registros e consultas por minuto. Quando a entrada superar a capacidade, simular a fila antes de aceitar uma campanha de divulgação. Atualizar vagas e ocupação numa única operação visual. Ao tocar em uma área disputada por paciente e balcão, oferecer seleção explícita dos dois alvos.

**Teste reproduzível.** Com 8 chegadas/min, dois balcões de 3 registros/min cada e 5 consultas/min, sem desistências e em regime estável, a fila da recepção cresce 2/min e a clínica 1/min. Um terceiro balcão desloca a espera para a clínica. O relatório deve mostrar que o volume final continua em 5/min. Medir o resultado por turno e explicar o efeito antes da próxima compra.


### E05 · Gestão livre e narrativa em Nova York

| Ordem de resgate | Condição verificada | Quadro após resgate |
|---|---|---|
| 1 | Otorrinolaringologia 5 | 1/16 |
| 2 | Estacionamento 3 | 2/16 |
| 3 | Segundo especialista contratado por 100 | 3/16 |
| 4 | Recepção 20 | 4/16 |

No capítulo 1, a chegada de um paciente sem identificação abriu um mistério. Uma cena posterior, em outra sala, retomou o caso com os resultados de exames. Nas duas sequências acompanhei os diálogos até a volta à gestão. Não houve decisão clínica interativa nesses trechos. O número de metas e o de cenas avançam em ritmos diferentes.

No nível 5, contratar o segundo especialista dobrou a taxa indicada de 60 para 120/min. No nível 10 ela chegou a 220/min. A recepção passou de 40 no nível 1 para 420 no 20 e 520 no 25, com duração de 60 s. A fila continuava visível. Elevar receita, contratar em paralelo e acelerar atendimento são escolhas distintas. Não medi uma redução da espera causada apenas pela elevação do nível.

O apoio transitório exibiu 750 por 5 s com especialidade 20, 1.050 com especialidade 30 e 1.400 após recepção 25. A meta seguinte do apoio era especialidade 40. Durante parte da navegação o cronômetro ficou estável. É preciso testar o comportamento em cada menu antes de estimar o total recebido.

**Evento observado.** Uma proposta de transporte privado ofereceu financiamento ou recusa. Escolhi recusar. O painel passou a exibir reputação de +20% e moral de −10%. O efeito da alternativa não foi testado.

**P05 · Decisão com consequência posterior.** No jogo próprio, uma cooperativa oferece transporte compartilhado. Aceitar concentra desembarques a cada 15 minutos e reduz faltas. Recusar preserva o fluxo uniforme e limita a cobertura periférica. Mostrar antes da escolha a previsão de pico e a equipe disponível. Após dois turnos, comparar faltas, espera e horas extras com o turno anterior. Uma intervenção de escala deve conseguir mitigar a sobrecarga. Guardar a decisão e seu resultado no histórico da unidade.

**P06 · Incentivo de abertura.** Vincular o apoio municipal à espera e ao acesso, com prazo visível e previsão de caixa sem subsídio. Antes do vencimento, oferecer um turno de simulação sem apoio. Validar que uma unidade eficiente ainda paga salários e manutenção quando o incentivo expira.


### E06 · Mudança de faixa e primeira escolha narrativa

No nível 50, o tratamento inicial continuava ativo, com valor 512 por especialista. Ao investir mais 1,26 mil para chegar ao nível 51, o ícone, o nome e a faixa de evolução mudaram. O painel passou a mostrar 932 por especialista, 60 s de duração, próximo marco em 110 e próximo preço de 2,82 mil. O indicador agregado chegou a 1,86 mil/min com duas pessoas. A recompensa em dinheiro anunciada para outras metas também passou de 250 a 932. Essa coincidência merece nova verificação antes de supor uma fórmula.

A quinta recompensa correspondeu ao nível 51 da especialidade. A sexta, ao estacionamento nível 4, por 1.000. O painel confirmou **6/16** e 18 de energia. A cena do contrato colocou em conflito alívio financeiro e autonomia sobre um caso. Escolhi não assinar. O interlocutor retirou a oferta e o controle voltou ao hospital. Não verifiquei impacto de longo prazo nem o caminho alternativo. Uma contagem de intervalo publicitário surgiu sobre o quadro, seguida de anúncio ao voltar à gestão.

**P07 · Marcos compreensíveis.** Antes da compra, exibir a condição exata, os indicadores atuais e previstos e a nova função operacional. Cada marco importante acrescenta uma decisão, como abrir uma sala de atendimento breve ou reservar uma equipe móvel. Provar no teste de usabilidade que o jogador consegue identificar o primeiro nível elegível e prever o gasto total.

**P08 · Continuidade da história.** Gravar a decisão, o estado das filas e o instante da simulação antes da transição. Ao voltar, oferecer um resumo da consequência e restaurar a câmera. Evitar interrupções comerciais obrigatórias no meio de uma decisão. Testar fechamento do jogo antes, durante e depois da confirmação, garantindo que o mesmo evento não pague duas vezes.




### E09 · Equipe, escritório e passagem à segunda especialidade

O 7º resgate foi o terceiro recepcionista, o 8º foi o terceiro especialista e o 9º, a recepção no nível 50. O quadro confirmou **9/16** e 27 de energia. O botão de melhoria aceita pressão contínua. A recepção chegou a 52 e mudou a descrição de tecnologia de cadastro para conforto do saguão. A próxima melhoria custava 9,05 mil. A velocidade tinha aba própria com 1/500 e investimento de 6 mil. Ao contratar o terceiro especialista, a renda agregada passou de 1,86 para aproximadamente 2,8 mil/min e o prêmio em dinheiro exibido passou a 1,4 mil. Os dois valores sustentam a hipótese de prêmio proporcional à taxa, ainda sujeita a um piso.

Em outro evento escolhi financiar orientação às famílias. A reputação exibida passou de 20% para 35%. A cena após o nono resgate retomou a decisão do contrato e apresentou uma pista para a próxima localidade. Não confirmei se a escolha muda o destino ou apenas o diálogo.

O escritório mostrou odontologia por 150 mil. Vi também áreas bloqueadas de oftalmologia, ginecologia, pediatria, virologia, enfermagem, cirurgia, emergência, banco de sangue, esterilização, internação, nutrição e limpeza. Os nomes aqui estão normalizados pela função. Várias traduções da interface são literais ou ambíguas. Visualizar uma entrada bloqueada não equivale a operar o setor.

**P10 · Compras em série e expansão.** Oferecer quantidades 1, 5 e até o próximo marco, com custo agregado e reserva mínima configurável. O orçamento de uma construção inclui equipamentos, equipe mínima e manutenção do primeiro turno. Validar que um clique longo não gaste o valor reservado para salários.


### E10 · Entrada em odontologia

Confirmei 9/16 após a reabertura. O escritório descontou 150 mil do saldo de aproximadamente 193,77 mil. Odontologia apareceu desbloqueada sem espera de obra perceptível e oftalmologia passou a custar 25 milhões. Um pedido de avaliação em inglês surgiu antes da inspeção da nova área. Adiei sem enviar nota.

Um evento ofereceu dar prioridade a uma celebridade. Escolhi seguir o protocolo, com custo anunciado de 14,36 mil. A moral passou de −10% para +15%. Resgatar a construção levou a **10/16** e 30 de energia.

A sala abriu no nível 1 com um profissional, receita indicada de 100 e ciclo inicial de leitura incerta (ver E25). Contratei o segundo dentista por 1.000. O painel mudou para 2/4, com próxima contratação a 1 milhão. Mantive pressionado o botão de melhoria até o nível 26, quando o próximo investimento de 3,3 mil ficou indisponível. O painel geral passou a indicar 4,83 mil/min e a recompensa do quadro passou a 2,42 mil. A meta de contratação indicou conclusão, mas a linha de resgate ficou abaixo da área visível.

**P11 · Abertura de unidade.** Antes da construção, mostrar o orçamento completo com reserva para equipe e operação. Depois, abrir o relatório da unidade com a primeira pessoa encaminhada e o tempo até o primeiro atendimento. Adiar pedidos de avaliação até o encerramento voluntário de um turno. Em telas horizontais, testar a rolagem de todas as metas com mouse e garantir que recompensas sejam acessíveis por teclado.


### E12 · Recuperação e demanda

Após nova reabertura, conferi 10/16, odontologia em 26/50 e contratação em 2/2 ainda sem resgate. Com estacionamento 4, o painel indicava 17/17 carros. Aumentei a publicidade interna de 5 para 10. No nível 7 o painel previa 9,6 carros/min e no 9 previa 11,5. O painel de tarefas confirmou 10/15. Não inferir aumento proporcional de consultas quando o estacionamento está cheio.

### E13 · Metas 11 e 12 e atendimento especial

A publicidade chegou a 15/15, com previsão de 30 carros/min e 17 vagas ocupadas de 17. O resgate levou a 11/16. A tarefa do segundo dentista subiu na lista e permitiu o resgate, confirmando **12/16** e 36 unidades de energia. O quadro passou a exigir odontologia 50, velocidade de otorrinolaringologia 40 e velocidade de odontologia 20.

- Otorrinolaringologia passou de velocidade 1 para 2 por 3,6 mil. A próxima melhoria apareceu por 7,1 mil. O indicador de tempo mudou de 60 para aproximadamente 59,7 segundos.
- Odontologia passou do nível 26 ao 35 com dois profissionais. O preço seguinte foi 4,43 mil. A duração inicial precisa de nova conferência (E25). A primeira aceleração apareceu por 18 mil. O indicador de renda geral chegou a cerca de 5,52 mil/min.
- Surgiu uma demanda de aumento salarial da equipe de higiene. Fechei o painel sem escolher uma alternativa. Um indicador de atenção ficou na lateral. Verificar se o evento pode ser retomado.

**Atividades internas excluídas do projeto.** O atendimento especial exibiu alternativas de sequência cronometrada e combinação de peças. Testei a primeira em um caso de nível 4 da especialidade. As três etapas tinham temporizador. A tentativa terminou com zero estrelas, sem prêmio, reduzindo a energia de 36 para 33. A outra opção foi vista no menu e não foi jogada. Isso é distinto do anúncio externo do quebra-cabeça. Nenhuma dessas atividades integra o escopo próprio.

**P12 · Eventos sem minigame.** Encaminhar casos especiais à coordenação. Reservar uma sala pode afetar a fila regular, chamar outro profissional pode criar horas extras, transferir exige transporte. Apresentar as consequências com a simulação pausada. A resolução deve ser determinada pela operação da unidade, sem teste de reflexos. Exibir o impacto ao final do turno.



### E16 · Despacho de emergência em Nova York

A segunda reabertura restaurou o acesso ao quadro com 12/16. Levei odontologia a 43/50. O indicador agregado chegou a 6,12 mil/min. Na emergência, dois investimentos iniciais de 500 habilitaram o primeiro nível em cada função, com tempos exibidos de 60 s e 30 s. A primeira ambulância foi oferecida por 10 mil. Depois do desbloqueio, o painel mostrava 1/4 e próxima aquisição por 1 milhão.

O alerta abriu um mapa de ocorrências. Selecionei uma situação de superlotação com duas vítimas. O painel prometia pelo menos 18,3 mil e 5 XP, com referências de 2min30s, 2min e 1min40s para as três medalhas. Selecionei a ambulância e confirmei o envio. A energia caiu de 33 para 23. A cena mostrava contadores de atendimento e transporte, um relógio e a opção de voltar ao hospital. A simulação financeira continuou em segundo plano.

Para a primeira pessoa, acionei atendimento e depois transferência. Os contadores chegaram a 1/2 em momentos distintos. O veículo saiu e retornou. O marcador da outra pessoa apareceu praticamente no mesmo ponto da tela. Pude selecionar o segundo transporte quando o veículo voltou. O tempo observado inclui o intervalo que levei para interpretar a interface e agir.

**P13 · Despacho sem microgerenciamento.** O gestor escolhe cobertura, unidade de destino e quantas equipes mobilizar. A equipe executa o atendimento e a transferência de rotina automaticamente. A ocorrência permanece consultável numa faixa lateral enquanto o jogador volta à gestão. Exigir nova escolha só com mudança real de capacidade, como a indisponibilidade de leito no destino. Testar duas vítimas no mesmo local, com uma única ambulância, e verificar se os estados individuais continuam legíveis e a segunda viagem ocorre sem cliques repetidos.

**Resultado verificado.** O contador de transporte chegou a 2/2 enquanto o de atendimento ainda marcava 1/2. A missão foi concluída em 2min54s, sem medalha. A tela de resultado anunciou 18,3 mil e 12 XP. O caixa passou de aproximadamente 55,78 mil para 74,08 mil. O painel geral ainda indicava XP 0 em uma captura posterior. Não há confirmação de que os dois indicadores de XP correspondam à mesma progressão. Logo após o resultado abriu um evento de demanda por alergias. Fechei a janela sem escolher um efeito. É outro exemplo de interrupção na volta ao hospital.

### E17 · Décima terceira meta e requisitos finais de Nova York

O nível 50 de odontologia concluiu a tarefa. No 51, o valor por profissional foi de 2,56 mil para 4,66 mil com mudança de equipamento. A primeira melhoria de velocidade custou 18 mil. A duração atribuída a ela foi revista em E25. O resgate mostrou 13/16 e 26 de energia. Rolei o quadro até o fim para identificar as três metas restantes.

| Meta | Última leitura | Próximo preço exibido |
|---|---:|---:|
| Velocidade de otorrinolaringologia | 4/40 | 14,1 mil |
| Velocidade de odontologia | 2/20 | 35,5 mil |
| Nível da recepção | 52/80 | 9,05 mil na última visita ao setor |

**P14 · Evitar repetição sem decisão.** Nesta leitura faltam 82 incrementos distribuídos entre três controles. A interface própria deve calcular o preço até o marco, a variação no tempo de fila e o saldo restante. Permitir reservar verba ou programar uma compra até um teto definido pelo jogador. Informar se a mudança só aumenta receita, sem prometer que resolverá a fila. Se a reserva for insuficiente, mostrar previsão baseada na receita efetiva e permitir avançar a simulação até o próximo ponto de decisão.


### E19 · A renda durante a navegação

Com a mesma taxa indicada de 9,86 mil/min e sem compras durante cada janela, acompanhei o saldo a cada 30 s. [Dados da sessão em CSV](fluxo-nova-york.csv). Os valores estão em milhares de unidades de caixa fictício. Células vazias indicam leitura indisponível.

| Situação | Tempo | Inicial | Final | Variação |
|---|---:|---:|---:|---:|
| Mapa, primeira tentativa | 120 s | 29,55 | anúncio sobre o jogo | indeterminada |
| Mapa, após a reabertura | 120 s | 65,40 | 97,60 | +32,20 |
| Quadro de tarefas aberto | 120 s | 107,02 | 139,65 | +32,63 |

Em ambos os intervalos completos, a alta superou os 19,72 mil previstos pela simples multiplicação da taxa por dois minutos. O saldo subiu mesmo no quadro e os resultados diferiram em apenas 430 unidades. A amostra não estabelece que todas as telas se comportam assim. Os pagamentos também não foram uniformes. No quadro, o primeiro meio minuto rendeu 1,02 mil e o seguinte 20,61 mil. Não é possível atribuir toda a diferença a um serviço sem um extrato de lançamentos.

Na primeira tentativa, as três últimas capturas mostraram publicidade. Na segunda, a leitura intermediária de 90 s ficou fora da área visível, mas o mapa e as duas pontas da medição foram confirmados. Após a reabertura, os 12 XP da missão de emergência apareceram no painel geral. Isso resolve a dúvida levantada em E16 sobre o crédito observado, sem identificar o momento exato da atualização.

**P16 · Explicar o caixa.** Exibir separadamente receita prevista, valor recebido nos últimos cinco minutos e entradas extraordinárias. Cada lançamento precisa de horário e origem. Ao abrir um painel que pause a simulação, indicar a pausa junto ao relógio. No teste de qualidade, confrontar o saldo inicial mais o extrato com o saldo final, inclusive quando o usuário deixa o painel de equipe aberto durante um turno.

### E20 · Dez minutos com o painel da recepção aberto

A recepção evoluiu de 52 para 67. Mantive o painel aberto no 67 por dez minutos, sem fazer compras. O caixa observado em milhares, a cada dois minutos, foi 9,48 → 47,95 → 90,93 → 126,15 → 164,35 → 207,60. A alta de 198,12 mil equivale a 19,81 mil/min. A taxa da interface se manteve em 9,86 mil/min, o que projetaria apenas 98,60 mil no intervalo. A diferença foi de 99,52 mil. Não há evidência suficiente para afirmar que o painel duplica o pagamento. A taxa pode abranger apenas uma parte dos recebimentos.

Com o saldo acumulado completei as 13 melhorias restantes da recepção, de 67 a 80. O valor por serviço no painel passou de 4,04 mil a 4,82 mil, ainda com ciclo de 60 s. A taxa geral continuou em 9,86 mil/min na confirmação. O custo da próxima melhoria passou de 11,65 mil a 13,91 mil. A contagem do intervalo publicitário já estava em zero com o painel aberto e o anúncio começou ao fechá-lo, antes de resgatar a meta.

Após a reabertura, o quadro confirmou recepção 80/80 com resgate pendente e contador **13/16**. A rolagem mostrou o botão de coleta, mas a lista retornou e a tentativa não confirmou o crédito. Não contei a décima quarta recompensa.

### E21 · Ausência longa e produtividade

Após reabrir o jogo, o painel declarou 5h21 de ausência e creditou 295,8 mil na opção comum. A conta confere com o teto gratuito de 30 minutos a 9,86 mil/min. Havia também um aviso de −15 de reputação. O painel de gestão ainda mostrava 35% ao voltar. Não confirmei uma dedução efetiva. O total de caixa disponível após o recebimento já ultrapassava 1 milhão. Nem todo esse saldo é renda de ausência.

O quadro manteve 13/16 e a recepção em 80/80. Ao arrastar a lista, o prêmio aparece brevemente e some com o retorno elástico da rolagem. A operação de resgate ainda não foi confirmada.

| Otorrinolaringologia | Receita indicada por especialista | Tempo de atendimento | Próximo preço de velocidade |
|---|---:|---:|---:|
| Nível 100, velocidade 4 | 1,82 mil | 59,16 s | 14,1 mil |
| Nível 101, velocidade 4 | 3,30 mil | 59,16 s | 14,1 mil |
| Nível 101, velocidade 11 | 3,30 mil | cerca de 57 s | 38,6 mil |
| Nível 101, velocidade 24 | 3,30 mil | 54,10 s | 84,1 mil |

A passagem de 100 para 101 mudou o tratamento e elevou o valor por atendimento em aproximadamente 81%. Na sequência, 20 incrementos de velocidade reduziram o ciclo em 5,06 s, ou 8,55%. Com três profissionais sempre ocupados, o limite teórico passa de 3,04 para 3,33 atendimentos/min. O ganho real depende da fila e das pausas.

**P17 · Comparar antes de investir.** Apresentar a previsão de atendimentos adicionais por turno e a variação no caixa lado a lado. Quando uma meta exigir muitos incrementos, mostrar a quantidade de melhorias, o custo total e a estimativa de espera antes da primeira compra. Não reduzir reputação do jogador apenas por fechar o aplicativo.



### E22 · Tempo para financiar a meta de velocidade

O salto de velocidade 24 para 25 custou 84,1 mil. Nos quinze minutos seguintes, com o setor aberto, o caixa passou de cerca de 74 mil para 482 mil. A primeira tentativa de investir após o intervalo coincidiu com o início de um anúncio. Ao retornar, o painel confirmou que a velocidade continuava em 25/40. As cinco compras seguintes levaram ao nível 30, ciclo de 52,75 s, com preço de 105,1 mil para a próxima.

Os preços de 84,1 mil, 87,6 mil e 105,1 mil nas velocidades 24, 25 e 30 são compatíveis com aumentos de 3,5 mil por nível. Se a sequência continuar, os dez níveis até 40 exigirão 1.208.500. A projeção considera dez termos, do primeiro de 105.100 ao último de 136.600. Isso equivale a aproximadamente 44 minutos à arrecadação observada de 27,2 mil/min, antes de descontar o saldo disponível. Valores e prazo são hipóteses até a conferência do gasto.

### E23 · Meta de velocidade em 40/40

O relógio local marcava 04h52 quando o setor chegou a 30. Às 05h34 havia aproximadamente 1,15 milhão em caixa. As compras levaram a 39/40. A conclusão foi confirmada às 05h37, após acumular o restante. Esse intervalo de cerca de 45 minutos inclui a navegação e a espera. A previsão de E22 ficou próxima neste trecho específico da partida.

| Velocidade | Ciclo mostrado | Custo seguinte |
|---|---:|---:|
| 30 | 52,75 s | 105,1 mil |
| 31 | cerca de 52,5 s | 108,6 mil |
| 38 | cerca de 51 s | 133,1 mil |
| 39 | 50,82 s | 136,6 mil |
| 40 | 50,62 s | 140,1 mil |

Confirmados o preço previsto para o último incremento e a queda de 2,13 s por atendimento entre os níveis 30 e 40. O total de 1.208.500 continua sendo uma estimativa pela progressão, pois parte da compra ocorreu com o botão pressionado. A conclusão da meta exibiu uma confirmação sobre o painel. O anúncio começou ao fechar a janela, antes da coleta.

**P18 · Critério de ritmo para a receita idle.** Se a próxima ação útil estiver a mais de um turno de distância, o jogador deve poder delegar a compra, ver quanto falta e trabalhar em outra unidade. No teste, medir o intervalo entre decisões que mudam a operação e excluir cliques repetidos da contagem de decisões. Um jogador que só está aguardando a barra encher não demonstrou interesse pelo tema.


### E24 · Dois resgates e última tarefa da cidade

Após o anúncio e a reabertura, o quadro ainda indicava 13/16 com otorrinolaringologia em 40/40. Coletei a recompensa do primeiro item e o contador foi a 14/16. A recepção passou da terceira linha parcialmente cortada para a segunda linha, permitindo coletar o prêmio de 80/80. O contador atingiu **15/16** e a energia passou de 36 para 39 e depois 42. O único item que ficou no quadro foi a velocidade de odontologia, com alvo 20.

A primeira compra desta etapa levou a velocidade de odontologia de 2 para 3 por 35,5 mil. O preço seguinte era de 53 mil. O setor continuava no nível 51. O nível de equipamento e o atributo de velocidade são independentes.

**P19 · Teste de interface.** Preparar uma lista de três metas cujas duas primeiras estejam incompletas e a terceira já possa ser recebida. Em cada proporção de tela, exigir que o jogador consiga acessar a última linha sem concluir nenhuma das outras. No projeto próprio o crédito deve acontecer automaticamente e o histórico deve permitir rever cada prêmio.
A segunda compra por 53 mil confirmou velocidade de odontologia 4/20, com próximo investimento por 70,5 mil. Permanecem 16 incrementos desse atributo antes do resgate final da cidade.

### E25 · O custo da última meta de Nova York

Por volta das 05h42, o setor de odontologia estava no nível de equipamento 51 e velocidade 4/20, com cerca de 37 mil no caixa. Às 06h17, o saldo era de aproximadamente 984 mil. O jogo permaneceu aberto no painel do setor. A compra em série permitiu chegar à velocidade 11/20. O próximo preço passou de 70,5 mil para 193 mil. Esses extremos conferem com sete aumentos sucessivos de 17,5 mil. A estimativa para o lote é 861 mil, sem extrato individual para confirmar o total.

**Correção da leitura de tempo.** Em uma captura ampliada, a velocidade 11 mostrava 76,38 segundos por atendimento, com valor de 4,66 mil. As primeiras capturas reduzidas haviam sido interpretadas como 90 e 89,6 segundos. A série mais recente sugere leitura incorreta do primeiro algarismo nas capturas pequenas. Retirei esses tempos das conclusões de E10, E13 e E17. Não é possível provar o valor inicial de um nível anterior com a leitura atual.

Na velocidade 11, estimar nove compras a partir de 193 mil, com aumento constante de 17,5 mil, dá 2.367.000. O último preço projetado antes da meta é 333 mil. A soma das duas faixas dá 3.228.000 do nível 4 ao 20. A verificação deve comparar a projeção com os próximos marcos sem confundir aumento de saldo com preço de compra.

### E26 · Medição dos últimos níveis de odontologia

Mantive a velocidade de odontologia em 11 e a área em operação até o saldo ultrapassar 1,2 milhão. Uma compra em série levou a velocidade a 16/20, com duração de 74,69 s e próximo preço de 280,5 mil. O valor por atendimento permaneceu em 4,66 mil. A leitura de 76,38 s no nível 11 e a de 74,69 s no 16 foram ampliadas para conferência.

O primeiro comando ao voltar a um painel com a contagem publicitária em zero pode coincidir com a abertura do anúncio. Nesta sessão o quadro de gestão foi substituído por uma oferta externa. É necessário verificar o saldo e o nível antes de tentar comprar novamente.


### E27 · Nova York concluída em 16/16

O quadro restaurado manteve 16/20 na velocidade de odontologia. O primeiro clique na volta do painel não resultou em compra. Confirmei separadamente as quatro melhorias finais, sempre no nível 51 do setor.

| Velocidade alcançada | Preço da ação | Duração exibida |
|---|---:|---:|
| 17 | 280.500 | 74,36 s |
| 18 | 298.000 | 74,04 s |
| 19 | 315.500 | 73,71 s |
| 20 | 333.000 | 73,39 s |

**Total verificado de 1.227.000** pelas quatro compras. O ciclo caiu 1,30 s em relação ao nível 16. O preço posterior de 350,5 mil confirma que 20 era o requisito da missão, não o limite do equipamento. O quadro mostrou 20/20 com 15/16 na cidade antes da coleta. O prêmio anunciado era 9,67 mil e 3 de energia. Após o resgate, houve uma cena narrativa sobre a identidade do paciente desaparecido e uma nova pista. O quadro confirmou **16/16**, com 50 de energia no painel. A variação de 42 para 50 supera as 3 unidades indicadas na linha. Não isolei a origem da diferença.

**Estado antes da viagem.** Cerca de 1,15 milhão, 19,35 mil/min, zero gemas, 50 de energia, 12 XP, reputação 23%, moral 15% e prestígio ×1. O escritório ainda tinha setores bloqueados. Logo, concluir as tarefas locais e maximizar o hospital são condições distintas.

**Próximo destino confirmado.** A interface identificou Rotterdam, Netherlands. A leitura anterior de Dubai não identifica o próximo destino. O jogo informa que exige vender o hospital e iniciar uma nova operação em troca de prestígio ×2. O exemplo de receita dobrada exibido no aviso é uma simulação didática. A confirmação efetiva depende do painel seguinte.

### E28 · Roterdã, prestígio ×2 e reinício da operação

O jogo pediu uma segunda confirmação e avisou que a venda virtual não poderia ser desfeita. Após a confirmação, o mapa foi recarregado e houve uma nova cena ligada à investigação do paciente. O jogo voltou à gestão sem repetir o tutorial de chegada. A fachada ainda mostrava o nome do hospital anterior. Os saldos abaixo distinguem o que vi do que só foi anunciado.

| Indicador | Nova York antes da transição | Roterdã ao abrir |
|---|---:|---:|
| Tarefas | 16/16 | 0/20 |
| Prestígio | ×1 | ×2 |
| Caixa | cerca de 1,2 milhão | 250 mil |
| Taxa indicada | 19,35 mil/min | 40/min |
| Energia e gemas | 50 e 0 | 50 e 0 |
| XP, reputação e moral | 12, 23% e 15% | 12, 23% e 15% |
| Otorrinolaringologia, recepção e estacionamento | 101, 80 e 4 | 1, 1 e 1 |
| Publicidade interna | 15 | 0 |
| Odontologia | 51 | precisa de construção por 150 mil |

No nível 1 da primeira especialidade, o painel mostrou valor 20, multiplicador ×2 e valor efetivo 40, com duração de 60 s e custo de melhoria de 35. O prestígio dobrou o valor informado por atendimento. Isso não implica que uma unidade reiniciada receba o dobro de toda a operação anterior. O escritório manteve a exigência de construir odontologia antes da próxima especialidade.

**Sequência de resgates em Roterdã.** Otorrinolaringologia 25, estacionamento 3, segundo especialista e recepção 30. O quadro confirmou 4/20 e a energia foi de 50 a 62. A tarefa de contratação já apareceu completa porque o investimento ocorreu antes de ela entrar nas primeiras linhas. O indicador de atividade do estacionamento voltou a mostrar ocupação antiga durante a ampliação. Um evento de negociação salarial foi fechado sem escolher uma alternativa.

**Estado após a sequência.** Otorrinolaringologia 101, velocidade 2, três especialistas, três recepcionistas, estacionamento 3 e publicidade 1. O novo alvo de velocidade é 20. A taxa exibida com três especialistas no nível 101 chegou a cerca de 19,79 mil/min antes da primeira aceleração. O desembolso de 3,6 mil para a velocidade 2 foi igual ao observado na primeira cidade.

**P20 · Fazer a expansão mudar a estratégia.** A segunda unidade do projeto próprio deve começar com um problema operacional novo. Um exemplo é uma clínica junto a um porto com chegadas concentradas na troca de turno. O desafio é coordenar transporte e escalas, sem pedir ao jogador que repita a mesma sequência inicial de compras. Antes da mudança, mostrar saldo, equipe, serviços e direitos que serão mantidos. Permitir consultar o resultado da primeira unidade. Se houver reinício voluntário, registrar uma confirmação separada e um ponto de recuperação.

### E29 · Quinta meta de Roterdã e fechamento da análise inicial

A velocidade de otorrinolaringologia passou de 2 para 20. O painel confirmou a meta de 20/20. A coleta levou o quadro a 5/20, com 65 de energia. O escritório voltou a apresentar odontologia por 150 mil e a construção ainda estava bloqueada por falta de caixa na última consulta. Entre os itens seguintes estão a obra e a evolução da nova área até 51. A meta de nível 51 de otorrinolaringologia já aparecia cumprida mais abaixo, ainda sem resgate.

**Conclusão de design.** Os dados já permitem decidir o escopo da primeira unidade jogável e montar testes de economia, progressão e fluidez. O [relatório final](RELATORIO.md) consolida essas decisões. Esta conclusão não cobre o restante da campanha, o total de cidades nem a validação comercial.

### E30 · Metade do quadro de Roterdã

Ao voltar ao escritório, havia cerca de 229,72 mil. A construção de odontologia por 150 mil foi seguida de um pedido de avaliação. Escolhi adiar. A oferta repetiu a mesma interrupção observada na primeira cidade. O fechamento do escritório foi seguido por um anúncio. Depois da reabertura, a construção permanecia concluída.

| Resgate em Roterdã | Ação confirmada | Evidência após a ação |
|---|---|---|
| 6/20 | Construir odontologia | Cena no porto e missão de nível 51 acessível |
| 7/20 | Resgatar o nível 51 de otorrino | Meta já cumprida antes de aparecer entre as duas primeiras linhas |
| 8/20 | Elevar odontologia ao nível 51 | O equipamento mudou e o prêmio indicado subiu para 17,78 mil |
| 9/20 | Contratar o segundo dentista | Contratação anterior à melhoria do setor, resgatada em seguida |
| 10/20 | Estacionamento 4 | 80 de energia e três requisitos de oftalmologia no quadro |

**Revisão de E25.** A leitura ampliada de odontologia no nível 1 em Roterdã confirmou ciclo de **80 segundos**, valor base por atendimento de 100 e valor efetivo de 200 sob prestígio ×2. A primeira atualização estava anunciada por 175. Isso esclarece a leitura para Roterdã, sem reconstruir uma medição perdida da primeira cidade.

Duas cenas deram continuidade à investigação, uma no porto e outra envolvendo prontuários. Ao voltar, surgiu uma demanda de isolamento acústico para uma celebridade. Fechei a janela sem escolher a obra. Os três próximos itens visíveis exigem construir oftalmologia, elevá-la ao nível 51 e atingir velocidade 30. O escritório exibia **25 milhões** para a obra, aproximadamente 167 vezes o custo inicial de odontologia. Os demais itens da campanha ainda não foram verificados.

**P21 · Diversificar as metas.** Três linhas podem representar uma única decisão quando todas dependem da mesma obra. Ao identificar essa situação, agrupar os requisitos num plano de expansão e mostrar uma meta operacional disponível, como reduzir o tempo de cadastro com a equipe existente. Exibir o saldo necessário para abrir o setor e o custo de colocá-lo em operação.
