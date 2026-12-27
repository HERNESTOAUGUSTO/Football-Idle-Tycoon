# Receita canônica de um idle de gestão

**Versão 2.0 · especificação de protótipo reutilizável**

[Atlas com 60 propostas](catalogo/README.md) · [Comparador offline](catalogo/catalogo.html) · [CSV dos temas](catalogo/temas.csv)

[Comece aqui](INICIO-AQUI.md) · [Projeto hospitalar](temas/hospital/README.md) · [Calculadora interativa](calculadora.html) · [Ficha para criar um tema](FICHA-TEMA.md) · [Cenários numéricos](cenarios.json) · [Verificador de equilíbrio](verificar.mjs)

A promessa ao jogador é simples. **Você vê uma operação travada, toma uma decisão, vê o fluxo melhorar e volta mais tarde para descobrir até onde seu plano funcionou.** A operação básica continua sozinha. O motivo para voltar é encontrar uma decisão nova ou ver a consequência de uma decisão anterior.

O objetivo desta receita é produzir protótipos originais comparáveis com um núcleo comum. A pesquisa em Central Hospital Tycoon fornece exemplos de filas, custos, espera e interrupções. Os valores de equilíbrio e critérios de seleção abaixo são propostas de teste. Não há evidência de viralização, retenção ou receita comercial de nenhum tema nesta etapa.

## Antes de definir os números

[Início](INICIO-AQUI.md) · [Índice](INDICE.md) · [Oito modelos](MODELOS.md) · [Adaptação](ADAPTACAO.md)

1. Escolha a operação principal e escreva o que o jogador verá acontecendo mesmo com a interface oculta.
2. Projete o mundo vivo em 3D com qualidade AAA como alvo e a modelagem de Piko como referência mínima a conferir. Exija humanos, veículos, construções e entorno com rotinas. Não substituir a partida por dashboards, telas de cards, vídeos ou planilhas. Aplique [direção 3D](DIRECAO-3D.md), [produção](PRODUCAO-3D.md) e [critérios de aceite](ACEITE-3D.md).
3. Decida se há fila, lote, reserva, estoque, rede, território, projeto ou temporada. Só use as fórmulas da rota linear quando elas representarem bem o processo.
4. Dê ao jogador uma escolha que altera a operação. Verifique o efeito no mundo e no extrato. Documente o que foi assumido e o que foi implementado.

## 1. O que fica e o que muda

| Núcleo reutilizável | Cada tema deve definir |
|---|---|
| Relógio, filas, rotas, postos, equipe, capacidade e custos | O que chega, como se transforma, por que espera e o que conta como entrega |
| Livro de caixa, compra por lote, reservas e previsão | Unidade monetária, fonte de receita, despesas, condição de qualidade e custo de oportunidade |
| Regras automáticas, turnos e progresso em ausência | O que pode ocorrer sozinho e quais decisões exigem o gestor |
| Contratos, objetivos, eventos e abertura de unidades | Pressão local, conflito entre prioridades, mudança visível e especialização |
| Salvamento, acessibilidade, métricas e testes | Linguagem, personagens, animações, arquitetura, som e motivo para compartilhar |

**Regra de aprovação de tema.** Remova nomes e imagens da proposta. Ainda existe uma decisão que só faz sentido naquele setor? Se a melhor estratégia continuar idêntica em todas as fases, redesenhe pelo menos uma restrição, uma rota e uma consequência. Identidade visual, história e materiais de divulgação devem ser próprios.

## 2. Sequência de uma partida

| Tempo proposto | Experiência | Ação do gestor | Sinal de que funcionou |
|---|---|---|---|
| 0–15 s | Uma unidade pequena já produz e tem um problema visível | Tocar na fila ou no posto | O jogador identifica o que está parado sem ler uma explicação longa |
| 15–60 s | Há verba para uma escolha | Comparar reforço local e aumento de demanda | O mapa responde à decisão e a previsão explica por quê |
| 1–3 min | O gargalo muda de lugar | Redistribuir equipe ou mudar a rota | O jogador entende por que o mesmo investimento perdeu valor |
| 3–8 min | Surge trabalho repetitivo | Criar uma regra de prioridade ou reserva | A regra age sozinha e registra o resultado |
| 8–15 min | Uma nova área compete por recursos | Escolher uma especialização | A planta, a circulação e a estratégia mudam |
| Retorno | O negócio operou na ausência | Conferir extrato e resolver uma pendência | Retomar em uma ação, sem sequência de ofertas |

São janelas para o primeiro teste. Se o jogador não entender a primeira decisão, corrigir a cena e a previsão antes de encurtar todos os tempos.

### Três escalas de decisão

- **Agora.** O que impede a próxima entrega? Mostrar a fila, o posto ocioso e o tempo estimado.
- **Neste turno.** Que regra evitará a mesma intervenção nas próximas dez entregas? Oferecer equipe, prioridades, manutenção e limites de gasto.
- **Na rede.** O que a próxima unidade fará de modo diferente? Definir uma restrição estrutural, como uma única doca, espaço limitado ou demanda sazonal. Preservar o acesso às unidades antigas.

## 3. Modelo econômico mínimo

Usar uma unidade de tempo comum. No protótipo, valores por minuto simulado. A equipe só aumenta capacidade quando existe posto utilizável. Uma sala vazia ou sem insumo não atende.

| Variável | Cálculo para uma rota linear |
|---|---|
| Postos ativos | menor valor entre postos operacionais, profissionais disponíveis e equipamentos compatíveis |
| Capacidade de uma etapa | postos ativos × 60 ÷ segundos por atendimento |
| Limite sustentável de entregas | menor valor entre demanda e capacidades das etapas obrigatórias |
| Margem por entrega | preço recebido menos custo variável |
| Resultado operacional por minuto | entregas por minuto × margem − despesas fixas por minuto |
| Retorno simples em minutos | custo do investimento ÷ aumento do resultado operacional por minuto, apenas quando o aumento for positivo |
| Tempo até uma compra | máximo entre zero e valor faltante após reservar despesas, dividido pelo resultado positivo disponível |

Essas contas projetam regime estável com fila suficiente, sem deslocamento, abandono, lote ou interrupção. Na partida, creditar apenas entregas efetivas, uma vez. Em redes com retornos ou bifurcações, cada rota disputa capacidade nos postos que utiliza. Simular o fluxo e não somar a capacidade máxima de todas as salas como se fosse faturamento.

### Uma decisão que muda de valor

O exemplo parte de seis chegadas por minuto, quatro registros e três entregas possíveis. Cada entrega rende 12 e consome 2. A despesa fixa é 10/min. Todas as alternativas abaixo partem do mesmo estado, salvo a última.

| Escolha | Custo | Entregas/min | Resultado/min | Leitura |
|---|---:|---:|---:|---|
| Manter a operação | 0 | 3 | 20 | A etapa final limita o fluxo |
| Atrair mais duas chegadas/min | 30 | 3 | 20 | Aumenta a fila, sem retorno de caixa |
| Abrir dois registros/min adicionais | 40 | 3 | 20 | Desloca a fila para a etapa final |
| Aumentar a etapa final em duas entregas/min | 60 | 4 | 30 | O registro passa a limitar. Retorno em 6 min |
| Ampliar o registro depois da etapa final | mais 40 | 5 | 40 | A mesma melhoria de registro agora retorna em 4 min |

Para experimentar, salve o arquivo [calculadora.html](calculadora.html) e abra-o no navegador. Ela funciona offline. Selecionar um tema muda os rótulos e preserva os números para comparação. Ajuste as capacidades e os custos à sua hipótese. A linha “Dois postos” aplica os dois investimentos simultaneamente, com retorno de 5 min sobre o total de 100. A tabela acima separa a segunda compra de 40 para analisar o retorno marginal. Use “Salvar análise” para guardar o resultado.

O primeiro investimento não precisa ter o melhor retorno financeiro se o cenário exigir outra prioridade. A interface deve explicar o efeito sobre espera, qualidade e caixa separadamente. O [verificador](verificar.mjs) reproduz esta tabela e testa as exceções de cálculo.

### Custos e ritmo

1. Para prototipar, escolher o intervalo de espera desejado e multiplicá-lo pelo excedente real previsto. Com 20/min e 30 segundos até a primeira compra, o valor faltante deve ser 10. Não confundir preço total com valor ainda faltante.
2. Dentro de uma faixa curta, testar custo linear por incremento. Para custo inicial C e aumento d, comprar n níveis custa n × C + d × n × (n − 1) ÷ 2. Não usar a fórmula se houver troca de faixa no meio do lote. Somar os preços reais até o marco.
3. Separar capacidade, duração, valor por entrega e qualidade. Mostrar as variações antes da compra. Exibir um aviso quando a melhoria não alterar o fluxo total.
4. Oferecer uma unidade, até o marco e máximo preservando a reserva. Descrever custo total, saldo restante e nova função. Impedir que a pressão prolongada atravesse uma mudança de preço sem aviso.
5. Se o resultado for negativo, oferecer redução de despesa, realocação ou revisão do contrato. Nenhuma falência exige pagamento real para retomar.

## 4. Automação e ausência

O jogador deve conseguir automatizar uma tarefa assim que demonstrar que sabe executá-la. Uma regra contém uma condição, uma ação, um limite, o motivo da última execução e um botão de suspensão. Uma regra simples é abrir um segundo posto quando houver seis pessoas esperando, desde que a cobertura mínima da outra área permaneça intacta. Fechar apenas depois que a fila cair a duas, evitando alternância contínua.

**Contabilidade de retorno.** Salvar o instante do último fechamento, versão das regras, filas, recursos, contratos e último evento liquidado. Calcular o tempo válido sem permitir valores negativos. Simular os intervalos até o próximo evento relevante. Se houver teto, mostrar o tempo real, o tempo contado e o motivo da diferença. Uma decisão pendente bloqueia só o ramo afetado. Depósito e atualização do instante de liquidação devem formar uma única operação.

Exemplo controlado com limite experimental de 30 min e lucro constante de 20/min. Uma ausência de 12 min rende 240. Uma de 45 min rende 600, com 15 min fora do cálculo. Reabrir a mesma liquidação rende zero adicional. Se os insumos acabarem aos 8 min, recalcular o restante com a produção interrompida. O teto do exemplo serve para testar o sistema e não define o limite comercial do produto.

## 5. Progressão, apresentação e qualidade

- **Mudanças visíveis.** Um posto novo traz equipamento, profissional, rota e uma nova animação. Mostrar a diferença de circulação no próprio mapa. Um número flutuante sozinho não demonstra uma melhoria.
- **Eventos.** Um pedido entra na lateral. Exibir prazo, custo de intervir e consequência da inação. Oferecer uma política padrão. Uma notificação não pode apagar uma edição nem obrigar o jogador a fechar uma oferta.
- **Prestígio opcional.** Primeiro testar abrir outra unidade com competências herdadas. Se a equipe experimentar reinício, exigir prévia do que se perde, ganho permanente, confirmação e recuperação. Não tornar a repetição do mesmo tutorial uma fonte de progresso.
- **Qualidade.** Tempo e saldo devem coincidir independentemente da taxa de quadros. Toda entidade deve estar em exatamente um estado. Testar retorno após falha, rota bloqueada, duas compras simultâneas e último item de lista em telas pequenas. Preservar movimento reduzido, texto legível e controle por teclado.
- **Limite do projeto hospitalar.** O jogador administra serviços. Não há minigames, anúncios jogáveis nem intervenção manual em procedimentos. A orientação de fluidez também vale como padrão inicial dos demais protótipos.

## 6. Três temas para testar com o mesmo núcleo

Os três exemplos desta seção mostram como adaptar o núcleo. Para a rodada de seleção após a ampliação do repertório, use o [catálogo de 60 propostas](catalogo/README.md), que inclui alternativas com outras restrições, suas fontes e um teste comparativo entre oficina, esteira e estação ferroviária.

| Tema | O que se vê em cinco segundos | Restrição e decisão exclusiva | Consequência compartilhável |
|---|---|---|---|
| Oficina de restauração | Uma peça abandonada recupera cor e movimento | Preservar a pátina para colecionadores ou restaurar para uso diário. As rotas usam bancadas e contratos diferentes | Antes e depois da coleção com a assinatura visual da oficina |
| Aeroporto de ilhas | Um temporal interrompe conexões entre ilhas | Reprogramar pousos conforme clima, autonomia e conexões. Priorizar voos individuais pode isolar uma ilha | Mapa acelerado das rotas retomadas antes da noite |
| Hotel de animais | Hóspedes com hábitos diferentes chegam ao mesmo pátio | Organizar descanso, energia e compatibilidade de grupos com área limitada | Vídeo curto da rotina da turma e transformação do pátio |

**Primeira hipótese para teste · oficina de restauração.** O contraste visual entre entrada e saída cabe em uma cena curta e a escolha entre preservar e transformar altera o trabalho. É uma hipótese de comunicação, não uma previsão de sucesso. O aeroporto testa planejamento sob pressão. O hotel testa vínculo e identificação. Usar o mesmo orçamento de produção e a mesma lógica básica de filas na primeira rodada.

## 7. Como escolher o tema com evidência

**Rodada A · compreensão.** Montar um clipe original de duração idêntica por tema, sem prometer recursos ausentes. Usar o mesmo enquadramento de problema, decisão e resultado. Alternar a ordem para cada participante. Depois de cinco segundos, perguntar o que ele acha que faria e o que mudaria primeiro. Registrar a resposta espontânea antes de explicar.

**Rodada B · protótipo jogável.** Distribuir aleatoriamente versões comparáveis. Manter canal, dispositivo, idioma, preço, duração e dificuldade inicial constantes. Registrar separadamente a origem do visitante. Uma segunda variante visual por tema ajuda a distinguir apelo do tema de qualidade de um único clipe.

| Pergunta | Medida e denominador |
|---|---|
| O conceito é claro? | Participantes que descrevem corretamente a ação principal ÷ participantes expostos |
| A promessa virou jogo? | Pessoas que concluem a primeira decisão com efeito observado ÷ pessoas que iniciam a versão |
| A sessão tem ritmo? | Mediana e p90 do tempo até a primeira decisão. Contar interrupções obrigatórias e segundos sem ação relevante |
| Há interesse em voltar? | Pessoas da coorte que retornam entre 24 e 48 h ou entre 168 e 192 h ÷ pessoas que já completaram a janela correspondente. Apurar D1 e D7 separadamente |
| O compartilhamento trouxe alguém? | Novos jogadores ativados por indicação única ÷ jogadores ativados na coorte de origem, em janela fixa de sete dias |
| O tema se sustenta? | Receita líquida acumulada por usuário adquirido, descontando custos variáveis e aquisição, comparada na mesma idade de coorte |

Um compartilhamento iniciado não equivale a uma instalação. Contar o destinatário uma única vez, excluir autorreferências e separar tráfego pago, direto e indicado. Coletar apenas dados mínimos com identificadores pseudônimos. Não ler agenda de contatos nem enviar convites automaticamente.

**Rodada C · decisão.** Antes da coleta, definir a métrica primária, a diferença mínima útil, a janela, a amostra e os critérios de interrupção. Para um primeiro piloto, priorizar ativações por mil exposições elegíveis, com retorno D1 e tempo perdido como salvaguardas. Se o clipe atrair e a partida decepcionar, revisar a correspondência entre ambos. Se a ativação e a retenção forem boas, mas poucos compartilharem, testar outra apresentação do resultado. Se os dados forem inconclusivos, manter os finalistas e repetir. Não declarar vencedor por visualizações isoladas.

## 8. Monetização a validar

[Mapa de preços e ofertas](../economia-real/README.md) · [Posições observadas](../economia-real/TELAS.md) · [Regras de produto](MONETIZACAO.md) · [Ritmo e pop-ups](../economia-real/RITMO.md)

A receita comercial é uma hipótese separada da renda da simulação. Comparar primeiro a experiência gratuita de demonstração com a versão completa de preço único. Depois testar coleções visuais e expansões de cenário. Uma variante gratuita com publicidade opcional, se aprovada para outro projeto, precisa manter o caminho completo sem anúncios e permitir fechar a oferta sem consequências. A política de Central Hospital Tycoon está no [catálogo comercial](../MONETIZACAO.md).

Por coorte, registrar vendas recebidas, estornos, taxas efetivas, custos variáveis de operação e aquisição. Exemplo ilustrativo. Em 1.000 aquisições, 30 compras de 20 geram 600 brutos. Se taxas e estornos somarem 120, operação 80 e aquisição 500, a contribuição é negativa em 100. Medir retorno de jogadores, reclamações e reembolsos junto com o resultado. Não escalar uma campanha com base apenas em venda bruta.

Para regras detalhadas, consulte [política comercial](MONETIZACAO.md) e [testes de experiência](QUALIDADE.md).

## 9. Evidência e rotina de uso

| Observação de campo | Regra de projeto a experimentar |
|---|---|
| [E03 e E04](../DIARIO.md) · aumento de receita sem redução de ciclo e fila deslocada | Prévia independente de receita e capacidade |
| E13 e E17 · atividades paralelas e 82 incrementos em três controles | Decisões gerenciais e compras até um marco |
| [E18](../MONETIZACAO.md) e E21 · oferta de multiplicador, teto e ausência longa | Extrato acessível, sem penalidade por ficar fora |
| [E19 e E20](../fluxo-nova-york.csv) · taxa indicada e recebimento divergentes | Separação entre previsão e lançamentos, com teste de reconciliação |

Para abrir um novo projeto, copiar a [ficha](FICHA-TEMA.md), preencher as regras exclusivas, criar um cenário inicial com números, executar o verificador e testar uma sessão de quinze minutos. Guardar as decisões e resultados da coorte junto da ficha. Uma regra comum só muda de versão depois que seus efeitos forem reavaliados nos outros temas. As observações da referência ficam no diário e não são requisitos automáticos para o novo produto.

Para repetir os cálculos, na raiz do repositório execute `node idle/verificar.mjs`. O teste usa somente módulos nativos do Node.js. Verifica os cinco cenários da tabela, o teto simples, a compra em lote e o exemplo de contribuição. Persistência, comportamento de jogadores e resultados comerciais dependem de testes posteriores.
