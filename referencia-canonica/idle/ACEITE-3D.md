# Como decidir se a entrega visual está pronta

[Direção visual](DIRECAO-3D.md) · [Produção](PRODUCAO-3D.md) · [Referência mínima](REFERENCIA-PIKO.md) · [Qualidade geral](QUALIDADE.md)

A meta é qualidade AAA em todos os temas. Esta é uma régua interna de aprovação proposta para o projeto. Não há certificação automática por motor, imagem, planilha de polígonos ou nota média. A IA deve apontar o que está ausente e apresentar as evidências que realmente produziu.

## 1. Preparar uma comparação justa

Registrar versão do jogo, plataforma, aparelho, resolução, qualidade gráfica, local da câmera, horário simulado, densidade da população e arquivo de partida ou semente. Escolher a fase inicial e uma fase avançada. Repetir as duas com a mesma ação, câmera de distância equivalente e níveis de detalhe adequados. Testar a hora de menor movimento e o pico da operação.

Entregar ao avaliador uma forma de reproduzir as cenas, por exemplo uma opção de demonstração, dois saves ou um roteiro de chegada aos marcos. A evidência deve vir da versão que o usuário consegue abrir. Uma pintura conceitual pode orientar a equipe, mas não comprova a execução.

## 2. Provas mínimas da amostra visual

| Código | Demonstração pedida | Aprovar quando | Reprovar quando |
|---|---|---|---|
| V01 | Girar e aproximar a câmera da unidade em atividade | Há profundidade, interiores funcionais, oclusão coerente e contatos com o solo | A fachada é um fundo plano ou um volume vazio escondido pela interface |
| V02 | Ocultar a interface por 30 s | É possível reconhecer atividade, problema e consequência de uma intervenção | A cena fica incompreensível sem números ou a atividade só existe numa janela |
| V03 | Acompanhar um agente por um ciclo | Mesma pessoa, trajeto contínuo, ação correspondente ao estado e transições naturais | Teleporte, travessia de corpo, mãos vazias carregando um objeto ou pés deslizando |
| V04 | Observar uma viagem completa | Veículo sai de origem válida, percorre uma via, faz parada funcional e transfere a carga ou passageiros | Tráfego atravessa paredes, não muda de destino ou a mesma carga aparece duas vezes |
| V05 | Interromper o serviço central mantendo o relógio em marcha | Vizinhos, circulação e manutenção continuam, com efeitos coerentes no fluxo | A cidade congela junto com a loja ou é um cenário vazio |
| V06 | Comparar início, unidade, rede e império | Cada marco altera arquitetura, pessoas, logística e ao menos uma decisão | Apenas a renda, cor, textura ou tamanho do mesmo prédio muda |
| V07 | Mostrar a ação principal na câmera normal e próxima | A decisão altera efetivamente o serviço, rota, movimento ou partida | Vídeo genérico, placar sem partida, barra sem trabalho ou cena sem relação com os dados |
| V08 | Abrir uma notificação, consultar detalhe e retornar | A edição, seleção, contexto e câmera são recuperados, com controle acessível | O jogador precisa fechar uma sequência de cartões ou perde a ação em curso |
| V09 | Repetir a cena no alvo mínimo e no pico | Tempos e memória respeitam o orçamento acordado, sem perda de entidade ou travamento | A média esconde pausas longas, surgem objetos no enquadramento ou o estado diverge |
| V10 | Comparar com a referência visual fornecida | Cada aspecto comparável atende ao piso acordado e há revisão registrada | A referência está ausente, uma dimensão essencial fica abaixo do piso ou a avaliação carece de evidência |

Marcar V10 como **pendente de referência** se a imagem de Piko não estiver disponível. Essa pendência não impede desenvolver o protótipo. Impede declarar demonstrada a equivalência artística. Se não foi produzida uma fase avançada, marcar V06 parcial. Não preencher a parte ausente com uma imagem promocional.

### Provas que dependem do tema

- **Futebol.** Oferecer o início na várzea e uma partida internacional avançada. Assistir do pontapé de saída ao apito final em 3D. Conferir jogadores em campo, contato com a bola, impedimentos quando previstos no regulamento do projeto, laterais, faltas, placar, intervalo, substituições e comportamento da torcida. Repetir a mesma partida acelerada com as mesmas decisões e verificar os eventos.
- **Restaurante.** Seguir um pedido desde a chegada ao carrinho até a entrega. Depois seguir os dois pratos de uma mesa e observar a cozinha central atendendo duas filiais. Conferir que cada pão, pacote, bandeja e veículo corresponde a uma unidade física ou lote registrado. Mostrar a barraca inicial em uso durante uma visita posterior.
- **Outros temas.** Usar a seção de mundo 3D da ficha escolhida. Toda ação principal ocorre visivelmente. Para esportes, assistir também a uma disputa inteira. Para produção, seguir o lote até o destino. Para território, acompanhar uma pessoa realocada após uma obra. Para fantasia, manter coerência de peso, contato e deslocamento sob as regras declaradas do mundo.

## 3. Material de revisão

1. **Imagens de execução** da abertura, do pico, de um detalhe humano e da fase avançada. Repetir pelo menos uma vista com a interface escondida. Indicar o que cada imagem pretende provar.
2. **Trechos contínuos** de entrada, movimento, trabalho ou disputa, decisão e consequência. Para provar uma partida inteira, fornecer acesso à partida reproduzível na versão executável. Um trecho pode resumir o teste, mas não substitui a partida.
3. **Medição técnica** com o dispositivo e o intervalo observados. Informar tempo de quadro mediano e p95, picos, memória, tempo de carregamento e população simulada. Registrar a origem dos números. Se indisponíveis, marcar não medido.
4. **Comparação artística** preenchida em [Referência Piko](REFERENCIA-PIKO.md). Manter separado o julgamento da modelagem e a execução em movimento.
5. **Lista de defeitos** com cena, ação, esperado, observado, impacto e nova verificação. Descrever quais ativos permanecem provisórios.

## 4. Como medir desempenho sem inventar aprovação

Definir com o projeto o alvo e o orçamento antes do teste. Para planejar, 60 quadros por segundo correspondem a cerca de 16,67 ms por quadro. Para 30, são 33,33 ms. Esses valores não garantem que um dispositivo os atinja e não impõem um alvo único a toda a biblioteca.

No protocolo proposto, aquecer a cena, registrar ao menos 60 segundos por condição, repetir a rota três vezes e comparar a mesma fila ou partida em todas. Registrar quedas separadamente de carregamentos deliberados. Comparar resultado da simulação entre câmera próxima, câmera distante e execução sem renderização. Fila diferente por mudança de câmera é falha funcional.

## 5. Modelo de conclusão de uma revisão

~~~text
Versão e plataforma =
Cena inicial e avançada =
Aparelho, resolução, alvo e orçamento =
Ação realizada e forma de repetir =
V01 a V10, cada um com estado e evidência =
Teste específico do tema =
Comparação Piko e responsável pela avaliação =
Pendências, impacto, correção e data da próxima verificação =
Decisão = estudo técnico / amostra parcial / apto para revisão / aprovado pelo responsável
~~~

Um teste de documentação só confirma que os critérios estão escritos e acessíveis. Uma implementação visual precisa ser avaliada novamente na versão em execução.
