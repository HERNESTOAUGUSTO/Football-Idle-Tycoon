# Direção visual obrigatória · todos os jogos em 3D

**Decisão do responsável para 100% dos jogos desta biblioteca.** Entregar um mundo tridimensional habitável, com qualidade de produção AAA como objetivo. A modelagem de **Piko**, na referência indicada pelo responsável, define o piso visual a comparar. O resultado precisa superar amplamente o jogo estudado. A comparação específica depende da [referência Piko](REFERENCIA-PIKO.md). A direção abaixo já vale em todos os temas.

[Receita](RECEITA-CANONICA.md) · [Construção dos ativos](PRODUCAO-3D.md) · [Interface durante o jogo](INTERFACE.md) · [Prova de qualidade](ACEITE-3D.md) · [Guia de temas](INDICE.md)

## 1. A primeira imagem da partida

Abrir em **uma atividade acontecendo em tempo real**. Em poucos segundos a pessoa deve conseguir apontar onde o trabalho acontece, quem está trabalhando, quem aguarda e o que está limitando a operação. A câmera chega a um espaço com escala, profundidade, iluminação e movimento. O jogador seleciona o objeto, a pessoa, o veículo ou o espaço que pretende administrar. A ação altera o próprio lugar.

**Exemplo de restaurante.** A câmera acompanha uma pessoa saindo do ponto de ônibus. Ela passa por duas fachadas, encontra a barraca de cachorro-quente, pega o último lugar da fila e observa o atendente finalizar o pedido anterior. Há vapor na panela, marcas de uso na chapa, uma caixa de pães quase vazia, um entregador procurando a área de descarga e outras pessoas seguindo para o trabalho. Ao mudar a prioridade de reposição, o entregador deixa a carga no lugar correto, o atendente pega outro pão e a fila anda. A cena continua enquanto o jogador decide.

**Exemplo de futebol.** Da lateral de um campo de várzea, o jogador vê os times aquecendo, o vendedor guardando uma caixa de bebidas e a chegada de torcedores pelo portão. A bola entra em jogo, os atletas ocupam espaços e a defesa acompanha o ataque. Uma alteração de formação muda o posicionamento na partida visível. Anos depois, uma câmera equivalente mostra iluminação de estádio, bancos, túneis, transporte de torcedores e uma final internacional disputada no mesmo padrão de simulação.

**Teste imediato.** Esconda as informações de interface por 30 segundos. Quem observa deve reconhecer a atividade, a diferença entre funcionamento normal e um problema e ao menos uma consequência da decisão. Se só vê números aumentando ou objetos imóveis em volta de uma janela, a entrega falhou.

## 2. Limites que valem em qualquer tema

| Obrigatório na partida | Motivo para reprovar a entrega |
|---|---|
| Pessoas, veículos, edificações, equipamentos, terreno e atividade principal com geometria e profundidade reais | Figuras chapadas voltadas para a câmera como elenco principal, fundo estático fingindo um bairro, filme pré-renderizado substituindo a simulação |
| Mundo vivo no plano próximo, no entorno e na distância | Ruas vazias fora do lote, torcida congelada, veículos que não têm destino ou todos os pedestres repetindo a mesma volta |
| Trabalho, competição ou transformação representados no palco 3D | Partida decidida apenas por texto ou gráfico, produção resumida a uma barra sobre uma construção, atendimento sem percurso |
| Comandos contextuais ligados ao que foi selecionado | Tela inicial de gestão com mosaico de cartões, planilha ocupando a partida, gráficos como forma principal de jogar |
| Transformação física entre início, consolidação, rede e escala final | Recolorir a mesma peça, aumentar o contador ou trocar o fundo sem mudar circulação, equipe, arquitetura ou operação |
| Direção de arte original, consistente do primeiro ao último estágio | Ativos provisórios no produto final, modelos incompatíveis entre si, copiar a identidade visual de uma referência |

Uma vista isométrica é possível com mundo 3D de verdade. O modo de inspeção deve revelar volume, oclusão, paralaxe com deslocamento de câmera em perspectiva e contato com o piso. Em câmera ortográfica, provar o volume por rotação e mudança de altura. Ícones, tipografia, legendas, texturas e efeitos auxiliares podem usar planos 2D. Nunca substituir por eles a atividade principal, os humanos próximos ou a cidade.

O termo AAA expressa a ambição de qualidade deste projeto. A avaliação usa critérios explícitos, cenas reais, comparação com a referência, desempenho e testes com jogadores. Nome de motor, resolução de textura, quantidade de polígonos e uma imagem promocional isolada não comprovam o resultado.

## 3. Como construir a vida em volta

### Três distâncias com funções diferentes

1. **Área jogável.** Simular os agentes que afetam a decisão. Cada pessoa ou objeto tem identidade, origem, destino, estado e uma ação visível. O cliente que entrou na fila é aquele que retira o pedido. O atleta substituído sai e o reserva entra. O estoque que faltava chega fisicamente.
2. **Entorno imediato.** Manter circulação independente da unidade. Há vizinhos indo ao trabalho, usuários do transporte, entregas, comércio, manutenção e pessoas que apenas passam. Alguns fluxos entram no negócio. Os demais continuam para um destino coerente. Um congestionamento ou uma obra pode alterar o caminho.
3. **Bairro, região ou horizonte.** Mostrar bairros conectados, tráfego distante, mudanças de luz e traços do clima. Simular em grupos quando a distância exigir. Preservar totais, horários e rotas ao voltar a aproximar. A cidade não começa nem termina na borda da propriedade.

Em uma ilha, o cais liga barcos a passageiros e mercadorias. Em uma estação orbital, o equivalente urbano é um conjunto de módulos habitados, transporte interno, pessoas 3D, elevadores e veículos de carga. Em um cenário fantástico, use assentamentos, montarias, carruagens ou embarcações coerentes. Em todos os casos há gente com rotina, construções funcionais, circulação motorizada ou transporte compatível com a época e um entorno com atividade própria.

### Um dia deve mudar a cena

| Momento simulado | Ação dentro da unidade | Vida no entorno | Evidência observável |
|---|---|---|---|
| Abertura | Funcionário abre acessos e prepara o posto | Equipe chega, fornecedores descarregam, comércio vizinho abre | Vagas e caminhos passam a estar disponíveis |
| Pico | Filas crescem, colegas mudam de posto e o gestor escolhe prioridades | Ônibus desembarca, tráfego aumenta, outras pessoas desviam | A origem do pico é visível antes de consultar o relatório |
| Intervalo | Reposição, limpeza e pausas alternadas | Rua mantém fluxos sem depender da fila principal | Um posto fechado tem razão e previsão de retorno |
| Encerramento ou plantão | Últimos atendimentos, troca de equipe e ajuste de luz | Saída de público, coleta de materiais e transporte da noite | A atividade muda sem apagar agentes na frente da câmera |

Não cumprir uma cota arbitrária de figurantes. A densidade depende de capacidade, horário e lugar. Um campo de bairro pode ter poucos torcedores, mas eles precisam reagir e ter trajetórias. Uma clínica noturna terá outra densidade e rotina. Desativar o comércio principal por um minuto é um teste simples para verificar que a vizinhança ainda vive.

## 4. O que a câmera precisa permitir

- **Visão de operação.** Mostrar entrada, recurso disputado e saída no mesmo enquadramento sempre que possível. Manter escala humana legível, horizonte coerente, rotação e zoom com limites. Evitar que telhados escondam o trabalho.
- **Inspeção.** Aproximar sem atravessar personagens, cortar cabeças ou expor áreas inacabadas. Mostrar materiais, mãos, contatos e estados do equipamento. Paredes e coberturas cedem à visão de maneira previsível.
- **Acompanhamento.** Seguir alguém, um objeto ou uma jogada até o destino. Ao cancelar, retornar à posição, orientação e seleção anteriores. Se o alvo desaparecer por uma razão válida, oferecer o último ponto e o resultado.
- **Rede.** Passar da unidade ao bairro e às outras unidades pelo mundo. A transição pode usar streaming ou mudança de cena, preservando relógio e dados. O resumo estratégico deve retornar ao lugar selecionado.
- **Conforto.** Oferecer câmera estável, redução de movimento, controle de sensibilidade, pausa e recentralização. Evitar enquadramento obrigatório a cada compra. Não mover o alvo entre pressionar e soltar.

Para jogos esportivos, permitir assistir à competição inteira em 3D ao vivo no tempo da simulação, além de acelerar, pausar e rever lances quando implementado. Os destaques são opcionais. A partida de abertura merece o mesmo cuidado com contato, bola, espaço e leitura que a final.

## 5. Crescer é mudar como a cidade funciona

| Escala | Restaurante | Futebol | O que a IA deve desenhar e simular |
|---|---|---|---|
| Início | Barraca de cachorro-quente na calçada | Campo de várzea com acesso local | A atividade completa, pessoas identificáveis, materiais próximos e tráfego local |
| Unidade | Restaurante de bairro com salão e cozinha | Clube municipal com arquibancada e vestiário | Novas funções, áreas de apoio, público e rotas que disputam espaço |
| Rede | Filiais, cozinha central, depósitos e frota | Centro de formação, estádio regional e calendário nacional | Infraestrutura compartilhada, deslocamentos e identidades de bairro |
| Império | Operação em várias cidades, marcas próprias e fornecedores locais | Grandes estádios, competições internacionais, viagens e torcidas visitantes | Lugares com arquiteturas e ritmos distintos. Voltar à unidade de origem deve fazer sentido |

Os demais temas recebem uma progressão de quatro marcos na respectiva ficha. Uma operação simples no início deve ser **pequena e bem acabada**. Não adiar modelagem, animações convincentes e entorno vivo para o último nível. A evolução aumenta a escala e a complexidade sem transformar o início em rascunho visual.

## 6. O que a IA deve entregar

- Para um **documento**, descrever a primeira cena, as três distâncias, os trajetos de pelo menos três papéis humanos, uma rota de transporte, a transformação das quatro fases, uma interação com contato físico, a exceção e os testes. Incluir o que ainda depende de decisão de arte.
- Para um **protótipo exploratório**, entregar uma fatia 3D executável com a decisão funcionando em cena, controles, falha, recuperação e evidência de execução. Identificar qualquer material provisório. Um estudo técnico de lógica sozinho é um teste parcial.
- Para uma **amostra visual de aprovação**, entregar a cena inicial com ativos finais e um recorte da fase avançada para comparação. Mostrar ambiente, tráfego, animação, transição e leitura com a interface escondida. Seguir a [lista de evidências](ACEITE-3D.md).
- Para o **jogo completo**, demonstrar todas as fases e sistemas pedidos no alvo real de execução. Uma amostra de alta qualidade não comprova o restante do jogo. Declarar pendências e não usar “AAA aprovado” sem a avaliação artística e técnica correspondente.
