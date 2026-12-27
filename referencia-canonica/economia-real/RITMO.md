# Ritmo e interrupções · o que precisa mudar

**Crítica do responsável.** A referência foi considerada maçante, com paradas e pop-ups constantes que prejudicam a fluidez e passam sensação de execução ruim. É uma avaliação de experiência. O estudo documenta exemplos específicos. Não houve uma contagem independente de todos os pop-ups em cada hora da campanha.

[Mapa das posições](TELAS.md) · [Diário](../DIARIO.md) · [Monetização observada](../MONETIZACAO.md) · [Regras para novas interfaces](../idle/INTERFACE.md)

## 1. A interrupção é uma sequência, não apenas uma janela

| Caso | Ação em curso → desvio → volta | O que se sabe | Mudança exigida no projeto |
|---|---|---|---|
| R01 | Construir odontologia → avaliação → adiar → voltar ao escritório | Repetiu em Nova York e Roterdã. E10 e E30. | Deixar o jogador inspecionar a área. Pedidos de opinião ficam em uma área voluntária. |
| R02 | Elevar o nível → concluir → sair do setor → anúncio → retornar → reabrir tarefas | O contador de intervalo ficou em zero com painel aberto e a publicidade começou ao fechar. E20 e E23. | A conclusão grava o prêmio e emite um aviso discreto. Nenhuma exposição comercial interrompe o caminho. |
| R03 | Procurar o prêmio → rolar a lista → botão sair da área clicável → concluir outra meta → conseguir resgatar | A recepção estava em 80/80 com contador 13/16. A recompensa pôde ser coletada depois de otorrino. E20 e E24. | Acesso completo por teclado, toque e mouse, sem dependência de animação. Separar crédito automático da revisão do histórico. |
| R04 | Tentar fechar uma faixa → ver planos de compra → fechar → perder controles | Fundo roxo e saldo mudando. A primeira reabertura mostrou o mapa sem resposta útil. A segunda recuperou o controle. E14 e E16. | Fechar volta ao contexto anterior. Uma oferta não pode substituir um fechamento. |
| R05 | Abrir kit gratuito → fundo azul → tentar voltar → reabrir aplicativo | Sintoma também ocorreu sem acessar o kit. E08. | Proteger o fluxo contra falhas de interface e conexão. Não afirmar que o kit causou a falha. |
| R06 | Voltar à sessão → multiplicadores e gerente → continuar → calendário diário → continuar → mapa | Recebimento comum e cartão diário eram ações distintas. E18. | Retornar ao mundo com extrato disponível. Um toque opcional abre detalhes, sem venda obrigatória. |
| R07 | Concluir emergência → conferir resultado → receber novo evento de demanda | O evento apareceu logo após o resultado. E16. Não foi uma venda. | Enfileirar a ocorrência sem cobrir a decisão anterior. |
| R08 | Acompanhar o caixa sem interação → anúncio externo → observação interrompida | O mapa estava acessível no início e aos 30 s. Nas amostras de 60, 90 e 120 s o saldo estava coberto. E18 e E19. | Não substituir o ambiente ativo por publicidade automática. |

Em R08, três amostras com o anúncio à frente não representam necessariamente três anúncios diferentes. Os tempos amostrais também não provam uma duração contínua exata. Ver [leituras da sessão](../fluxo-nova-york.csv). O aviso de que seria possível pular depois de 10 a 15 segundos era uma mensagem da interface, não uma garantia aferida.

## 2. Separar as causas de perda de ritmo

- **Interrupção comercial imposta.** O jogo interrompeu o que o jogador fazia sem pedido explícito para abrir uma oferta, como no anúncio automático.
- **Caminho comercial voluntário.** O jogador abriu a loja ou uma oferta identificada. O tempo de consulta deliberada é separado da demora para recuperar o controle depois de fechar.
- **Interrupção de interface.** Resultado, tutorial, avaliação ou aviso bloqueiam a ação anterior, mesmo sem preço ou anúncio.
- **Incidente técnico.** O mundo some, um comando não retorna ou uma ação fica inacessível. Registrar o sintoma e a recuperação, sem adivinhar a causa.
- **Espera econômica.** A câmera pode continuar respondendo enquanto as próximas metas dependem apenas da mesma obra. Em Roterdã, a meta de construção e os dois atributos seguintes dependiam de 25 milhões para oftalmologia. Tratar os três como uma única dependência.
- **Pausa de decisão.** O usuário parou deliberadamente para pensar, comparar ou planejar. Isso pode ser parte valiosa do jogo e deve ser medido à parte.

## 3. Como implementar o controle de avisos

O mundo processa fatos e a interface recebe mensagens. Use uma chave por assunto e entidade. Três alertas de fila na mesma porta atualizam o mesmo aviso. O histórico conserva os três registros para análise. O aviso expande somente quando solicitado.

| Tipo | Destino padrão | Pode parar o tempo? | Ao dispensar |
|---|---|---|---|
| Falta de estoque ou fila alta | Símbolo no local e item discreto na lateral | Apenas se a pessoa ativou essa prioridade | Manter a operação e o acesso ao motivo |
| Meta cumprida | Crédito automático e histórico | Não | Sem perda do prêmio |
| Narrativa | Caixa de mensagens acessível no local | Só na leitura voluntária se for a opção do jogador | Guardar ponto de leitura |
| Informativo de produto | Menu acessado voluntariamente | Apenas durante a consulta se o usuário preferir | Voltar ao mesmo alvo e rolagem |
| Confirmação irreversível | Diálogo explícito após uma ação do jogador | Sim, para proteger a escolha | Cancelar preserva o estado |
| Falha de gravação | Aviso persistente, sem apagar a partida | Se houver risco real de perder progresso | Manter revisão válida e opção de corrigir |

**Regra de entrada.** Um toque iniciado em um controle não pode terminar aceitando uma janela que surgiu depois. Confirmar apenas se o alvo e a revisão da interface ainda corresponderem ao início da interação. Um clique que fecha uma camada não atravessa para a compra por baixo.

## 4. Instrumentação do protótipo

Usar relógio real para a experiência e relógio simulado para o negócio. Guardar identificador de sessão de teste, tela, evento, origem, instante, motivo, ação em curso, seleção e confirmação de retorno. Não registrar nome pessoal, e-mail, texto do jogador ou conteúdo da área de transferência.

| Evento de teste | Quando registrar | Dado mínimo |
|---|---|---|
| tarefa_iniciada | Primeiro comando que demonstra intenção | ID da tarefa e alvo |
| camada_aberta | Uma superfície surge sobre o mundo | Tipo, origem voluntária ou imposta e se bloqueia |
| camada_fechada | A superfície deixa de receber interação | Motivo e destino pretendido |
| controle_recuperado | O primeiro comando útil no alvo anterior funciona | Alvo e revisão preservada |
| tarefa_concluida | A operação esperada foi confirmada | Resultado e número de ações |
| tempo_sem_decisao | Não existe outra ação útil além de esperar | Dependência, duração e alternativas disponíveis |

**Exemplo fictício para testar a medição.** Uma janela abre no segundo 12 e outra no 15. A primeira fecha no 18 e a segunda no 20. O comando útil volta no 23. Registrar duas janelas, um episódio, oito segundos de bloqueio visual, três de recuperação e onze de interrupção total. Não somar os intervalos sobrepostos duas vezes. Se o controle nunca voltar, registrar episódio sem recuperação e duração até o fim da observação.

## 5. Protocolo de aceite em quinze minutos

1. Iniciar uma operação. Enquanto o gestor altera a escala, disparar simultaneamente uma meta, uma conversa e três alertas repetidos. Conferir que a edição permanece pronta para confirmação.
2. Abrir manualmente o histórico e voltar. Comparar câmera, seleção, alvo, rolagem e rascunho. Um fechamento não abre outra oferta.
3. Com fonte a 150%, criar três metas e concluir só a terceira. Verificar a concessão e a leitura do último item com os controles suportados.
4. Testar retorno sem conexão, transação de teste em espera e falha de um serviço opcional. A unidade precisa continuar acessível. Reabrir não duplica nem perde crédito.
5. Criar uma espera por obra. Conferir planejamento, ação alternativa e opção de avançar ao próximo evento útil.
6. Repetir numa unidade avançada durante o pico. No futebol, manter a bola em jogo e o placar visíveis durante avisos. No restaurante, manter a comanda e a chegada do fornecedor visíveis. No hospital, preservar a escala e a ocorrência em curso.

**Critérios propostos.** Zero publicidade imposta, zero diálogos comerciais disparados por fechamento, zero edição perdida, zero prêmio duplicado e zero tarefa que exija acertar um clique durante a rolagem. Comandos comuns de fechar devem devolver o foco imediatamente. Uma operação externa lenta pode permanecer pendente em segundo plano. O teste falha se for necessário reiniciar para retomar.

Registrar o observado separadamente do esperado. Nenhuma destas metas foi validada em um jogo próprio já pronto.
