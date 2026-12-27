# Clube de futebol · da várzea à final internacional

[Voltar à ficha 10](README.md) · [Requisitos 3D](../../DIRECAO-3D.md) · [Aceite visual](../../ACEITE-3D.md) · [Motor](../../MOTOR.md)

**Primeira promessa.** O jogador administra um clube e consegue assistir a cada partida em 3D, já no campo de várzea. O gol visto no campo é o gol registrado na competição. O gestor decide escalação, formação, treinamento, substituições, orçamento, estrutura e contratos. A simulação executa movimentos e disputas. Não exigir comandos de reflexo.

Os nomes, valores, estádios, atletas, uniforme e torneios abaixo são propostas originais de teste. As regras de calendário são fictícias. Um projeto com competições reais precisa de verificação própria do regulamento e das autorizações aplicáveis.

## O primeiro domingo

**Antes do apito.** A câmera começa ao nível da calçada. Um portão de tela abre, a equipe organiza o banco, os jogadores aquecem e o público ocupa a lateral. A bola tem volume e sombra de contato. O piso mostra desnível e trechos gastos sem impedir a leitura das linhas. Pessoas, casas, vendedores, veículos, iluminação e árvores usam escala coerente.

**Primeira decisão.** Um adversário concentra jogadores no corredor esquerdo. O gestor pode recuar o ponta para ajudar a marcação ou deixá-lo adiantado para receber contra-ataques. Ao escolher, a câmera mostra o setor afetado e a equipe muda suas referências espaciais na próxima oportunidade válida. Há tempo para decidir em pausa. O placar continua discreto, com relógio e acesso à equipe.

**Depois da partida.** O resultado registrado atualiza a classificação, a fadiga, a bilheteria e a sequência de jogos. O gestor pode rever o lance, escolher descanso ou treino e caminhar pela futura área de expansão do clube. A próxima semana tem calendário real dentro da simulação.

## Progressão física e operacional

| Fase de projeto | Lugar e pessoas | Restrição nova | Prova visível |
|---|---|---|---|
| Várzea | Campo de bairro com traves, alambrado, banco, arbitragem, público pequeno e comércio local | Escala incompleta, espaço de treino partilhado e orçamento de deslocamento | Um jogo inteiro pode ser visto da lateral. O público chega e volta ao bairro. |
| Liga municipal | Vestiário, pequena arquibancada, área da base e ingressos controlados | Revezar campo entre treino, base e jogo oficial | Uma alteração de horário libera a área para a equipe seguinte. |
| Circuito nacional | Estádio desenvolvido, setores de torcida, túneis, centro de treino e área de imprensa | Viajar mantendo recuperação e cobertura de posições | Equipe visitante chega de ônibus. Um reserva entra, participa e aparece no relatório da partida. |
| Competição internacional | Arenas e cidades distintas, iluminação noturna, hotéis, trens e terminais, delegações, segurança e torcidas visitantes | Disputar calendário local e internacional com tempo de viagem, clima e orçamento de elenco | Mostrar chegada à cidade, partida integral em estádio avançado, comemoração, saída do público e volta à sede. |

O acesso às disputas pode ser testado por uma liga local fictícia de quatro equipes em turno e returno, depois por torneios regionais, nacionais e internacionais próprios. Na liga local, cada clube disputa seis partidas. São doze jogos no conjunto. Não anunciar que este formato pertence a uma competição real.

## Construir a simulação da partida

### Objetos que precisam existir

- **Clube** com caixa, folha, contratos, estrutura, comissões técnicas e registros de competição.
- **Atleta** com identidade persistente, posição, capacidades, estado de disponibilidade, condição, fadiga, escala e histórico. Um atleta não atua por duas equipes no mesmo horário.
- **Partida** com competição, rodada, local, participantes, regulamento escolhido, calendário, relógio, período, placar, semente, instruções e eventos confirmados.
- **Campo** com orientação, gols, áreas, superfície, pontos de reinício, zona técnica e caminhos separados de atletas e público. Adotar coordenadas locais em metros. Converter para a escala do motor uma única vez.
- **Bola** com posição e velocidade tridimensionais, rotação, estado em jogo ou fora, último toque, origem da jogada, posse contestada ou livre e identificação de quem controla o próximo reinício.
- **Equipe em campo** com formação, zonas de cobertura, altura das linhas, objetivo tático e jogadores elegíveis. Para a partida de campo completo do exemplo, iniciar com onze de cada lado, incluindo um goleiro por equipe. Usar 22 atletas em campo na configuração inicial, antes de possíveis expulsões.
- **Equipe de arbitragem e auxiliares** com posições e gestos observáveis. Aplicar decisões a partir dos eventos do modelo da partida, inclusive bola fora, faltas e validação do gol.
- **Público e cidade** com localização de setores, chegada, reações, circulação e saída. Pessoas do lado de fora podem continuar seu próprio trajeto sem entrar no estádio.

### Ordem de execução sugerida

1. Confirmar jogadores elegíveis, banco e instruções. Guardar uma semente reproduzível e o início do relógio. Reservar o campo e colocar os participantes.
2. A cada passo fixo de jogo, ler instruções que entraram em vigor. Definir alvos por função, setor, distância da bola, adversários e cobertura. Calcular aceleração, giro e deslocamento com limites do atleta. Evitar que todos persigam a bola.
3. Escolher uma ação possível de quem tem a posse. Para um passe, usar posição futura do companheiro e caminho provável de interceptação. Um passe não termina automaticamente em posse do destino se alguém alcançar a bola primeiro.
4. Resolver contatos, bola livre, gravidade, quique, desaceleração e limites. A bola precisa atravessar o plano de gol de acordo com o regulamento antes de gerar um candidato a gol. Usar teste contínuo para cruzamentos rápidos entre dois passos. Se a arbitragem invalidar, conservar o lance e não somar ao placar.
5. Persistir um evento por decisão com identificação e instante. Atualizar placar, estatística, reinício e reações a partir do mesmo evento. A apresentação lê o estado e interpola o movimento. Não gerar um resultado textual para depois montar uma encenação sem relação causal.
6. Na pausa, permitir consultar a área afetada e preparar mudanças. Na substituição autorizada, retirar o titular e liberar o reserva uma única vez. Preservar o esquema e os minutos já jogados. No intervalo, trocar o sentido de ataque conforme o regulamento.
7. Encerrar quando forem atingidas as condições de término. Consolidar resultado uma vez na tabela da competição e no caixa. Repetir o lance ou carregar o final não pode conceder outro prêmio.

### Caso visual obrigatório para testar um passe

Em um teste simplificado, orientar o eixo lateral de A para B. A bola sai de A em x = 0 m rumo a B em x = 12 m a 6 m/s. Para este teste isolado, desligar atrito, curva e variação vertical. Sem oposição, a bola atinge B em dois segundos. Com um defensor já posicionado em x = 6 m na trajetória e com contato permitido, registrar o primeiro contato em aproximadamente um segundo. No segundo caso, B não recebe o passe automaticamente. Registrar a tolerância de um passo do simulador. Restaurar a física normal para o jogo.

Na captura aproximada, pé e bola devem coincidir no toque. O receptor prepara o corpo no primeiro caso e reage à perda no segundo. A verificação numérica isolada não substitui a revisão da animação.

## Como o jogador acompanha sem virar operador de planilha

| Momento | Enquadramento e ação | Informação secundária |
|---|---|---|
| Preparação | Selecionar os atletas no gramado e apontar funções por zona | Condição, elegibilidade e limite da competição |
| Bola rolando | Câmera de transmissão com opção de lateral, visão tática e acompanhamento de atleta | Tempo, placar e aviso discreto de incidente |
| Ajuste | Mostrar no campo a posição atual e a nova referência da linha | Efeito previsto e instante em que a instrução entra |
| Substituição | Mostrar o quarto árbitro, saída e entrada na lateral | Trocas restantes e motivo quando indisponível |
| Pós-jogo | Seguir os jogadores ao vestiário e rever lances chave | Classificação e orçamento sob demanda |
| Vida do clube | Visitar treino, base, arquibancada e obras no espaço tridimensional | Contrato e custo do objeto ou atleta selecionado |

Permitir assistir ao jogo inteiro em velocidade normal, acelerar a simulação e consultar destaques. Quando houver execução fora da tela, manter eventos suficientes para revisão fiel do que o jogo promete reproduzir. Não inventar imagens de lances sem registro. Na campanha, permitir assistir à partida ao vivo em qualquer divisão, independentemente da opção de resumo.

## Economia e decisões da diretoria

Começar o primeiro teste de gestão com caixa de 30 moedas e oferta líquida de 50 pela promessa. O centro de treino custa 80. Aceitar a proposta torna a obra possível e remove o atleta da escala a partir da data efetiva. Recusar preserva a escala e mantém a obra adiada. Projetar a folha futura, reposição do elenco e reserva para a viagem. No teste aritmético, a reserva é zero. Na campanha, apresentar o saldo mínimo e os compromissos antes de confirmar.

A automação pode escolher treino, revezar reservas e sugerir contratos conforme a política do gestor. A venda irreversível de um titular não ocorre em ausência sem política autorizada. Uma escala inválida impede o início automático da partida afetada e preserva a gestão dos demais serviços.

## Testes de entrega

- **F01 · Partida completa.** Exibir a primeira partida da várzea e uma final internacional do início ao fim. Entrada, dois períodos, intervalo, reinícios, resultado e saída pertencem à mesma simulação. Sem pular o jogo por falta de modelo.
- **F02 · Tática.** Repetir a mesma cena com a mesma semente, alterando apenas a cobertura do corredor. A posição do ponta e a área protegida mudam. Não exigir que isso garanta a vitória.
- **F03 · Livro de eventos.** Um gol válido e um anulado deixam o placar com um gol. Repetir ambos em câmera lenta mantém tabela e receita.
- **F04 · Escala.** Substituir um atleta e restaurar o save imediatamente depois. O substituído não reaparece e o reserva só entra uma vez.
- **F05 · Competição.** Quatro clubes em turno e returno geram doze jogos. Se todos empatarem e o empate valer um ponto, cada clube termina com seis pontos. Uma reaplicação do último jogo mantém o total.
- **F06 · Ritmo.** Com decisões nos mesmos instantes simulados, comparar velocidade normal e acelerada. Placar, sequência de eventos e finanças devem coincidir. Conferir animações também em velocidade normal.
- **F07 · Cidade.** Abrir os portões, observar transporte e acompanhar a saída após a partida. Alterar a capacidade de uma entrada e confirmar a fila no local correto.
- **F08 · Qualidade.** Anexar os registros [V01–V10](../../ACEITE-3D.md) e a comparação artística quando a imagem estiver disponível.

**Fatia inicial recomendada.** Uma praça esportiva, dois times fictícios, uma partida completa, uma mudança tática real, uma substituição, calendário, bilheteria e retorno após salvar. Para aprovação da direção, acrescentar uma cena jogável avançada em estádio internacional. O primeiro recorte é uma etapa da produção, não a declaração de que a campanha inteira está pronta.
