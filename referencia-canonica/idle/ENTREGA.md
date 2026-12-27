# Da solicitação à entrega

**Antes de agir, leia o verbo.** “Que jogo daria para fazer?” pede uma ideia. “Escreva um documento” pede especificação. “Faça um protótipo” pede algo executável. “Entregue o jogo completo” pede todas as fases, o conteúdo e a validação no alvo. Não encerrar um pedido de implementação entregando só uma descrição.

## Fluxo curto para a IA

1. **Reconhecer o pedido.** Dizer em uma frase qual atividade será administrada e onde o usuário quer trabalhar. Ler a pasta de destino antes de criar arquivos. Reutilizar a tecnologia existente se for compatível. Se a tarefa for apenas documental, não instalar ferramentas de criação do jogo.
2. **Escolher a ficha.** Procurar o tema em [INDICE.md](INDICE.md) ou por `node idle/buscar.mjs "pedido" --contexto`. Ler uma ficha, suas exceções e os módulos relevantes. Resolver ambiguidades conforme [ADAPTACAO.md](ADAPTACAO.md).
3. **Definir a primeira prova.** Escrever o estado inicial, uma decisão, os dois resultados, o momento de pagamento e o sinal visível de mudança. Mostrar a atividade cedo e delegar tarefas rotineiras.
4. **Desenhar espaço e operação juntos.** Marcar entrada, espera, posto, saída, caminho de equipe e de veículos. Definir o evento que dispara cada animação. Ler [Direção 3D](DIRECAO-3D.md). A primeira cena em execução deve ser reconhecível com a interface escondida.
5. **Verificar e entregar.** Usar exemplos pequenos da ficha antes de testar escala. Diferenciar o que foi calculado, executado, visualmente revisto e medido no dispositivo. Guardar evidências proporcionais ao pedido. Preservar os trabalhos existentes do usuário.

## Se foi pedido um documento

Entregar a [ficha preenchida](FICHA-TEMA.md), sem campos vazios. Incluir um minuto de jogo descrito com tempos, um orçamento, uma falha, a forma de recuperar, a evolução em quatro estágios, a visão inicial, os controles, as regras comerciais se solicitadas e testes com resultados esperados. Nomear suposições e limites. O documento pode especificar uma aparência futura. Não afirmar que há modelo, build, foto ou aprovação que não existe.

## Se foi pedido um protótipo

A sequência abaixo é uma forma de trabalho. Use a estrutura já adotada no projeto quando existir.

| Etapa | Implementar | Como verificar antes de avançar |
|---|---|---|
| 1. Estado | Dados de uma unidade, relógio e eventos | Repetir uma sequência sem renderização e conferir a conta |
| 2. Espaço | Ambiente real em 3D, agentes, rotas, um veículo funcional e vizinhança | Acompanhar um agente da origem ao destino sem teleportes |
| 3. Decisão | Seleção no mundo, prévia de A e B e confirmação | Repetir o cenário com a mesma semente e comparar o efeito |
| 4. Continuidade | Automação, eventos, salvamento e retorno | Fechar durante uma ação, restaurar e conferir saldo e cena |
| 5. Ritmo | Primeiro marco e transição física | Terminar o turno sem minigame, popup comercial ou resgate obrigatório |
| 6. Apresentação | Iluminação, materiais, variação humana, movimento e áudio original ou autorizado | Aplicar [V01–V10](ACEITE-3D.md) e listar pendências reais |
| 7. Entrega | Versão executável ou projeto utilizável no ambiente solicitado, instruções e resultados | Abrir a versão entregue do zero e realizar novamente o caso principal |

Registrar o que continua provisório. Um modelo simplificado pode validar colisão em estudo técnico. O jogo final exige o piso visual solicitado e evidência de execução.

## Se foi pedido o produto completo

Inventariar os requisitos do usuário e, para cada um, registrar onde está implementado, como foi testado e o resultado. Cobrir início, fluxo principal, todas as fases, variação de conteúdo, evolução física, som, controles, interface, acessibilidade, idiomas, persistência, migração de dados, desempenho, distribuição e recuperação de erro. Serviços comerciais ou publicação externa dependem de escopo e autorização. Não usar dados reais ou compra real para um simples ensaio.

## O que deve aparecer na resposta

- O que foi entregue e por onde abrir.
- Por que a ficha corresponde ao pedido e o que foi adaptado.
- Qual ação jogar primeiro e o que observar.
- Resultados dos testes realmente executados, com limitações de dispositivo e referência.
- Hipóteses e itens pendentes em linguagem direta. Se a arte final não foi avaliada, dizer isso.

## Exemplo de resposta a um pedido de plano

> Escolhi o tema 45. A operação começa numa barraca de cachorro-quente. Quatro pedidos chegam juntos. O dono decide se gasta três moedas para antecipar a reposição. Com as hipóteses da ficha, três pessoas são atendidas no primeiro minuto se ele esperar, quatro se antecipar. Depois o salão acrescenta sincronização de pratos. A cena precisa mostrar a fila, a van, as mãos do atendente e a calçada, com o bairro ativo ao redor. O roteiro inclui a progressão até a rede em várias cidades. Estes são resultados esperados de um exemplo de projeto.

A profundidade da resposta deve acompanhar o pedido. Não substituir o trabalho solicitado por esta frase.
