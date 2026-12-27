# Como adaptar um tema, mesmo fora do catálogo

**Resultado esperado.** Uma ficha que outra IA consiga transformar em uma cena jogável, com entidades identificáveis, recursos disputados, uma decisão típica daquele setor, consequência verificável e progressão física. A [ficha editável](FICHA-TEMA.md) organiza a saída.

## 1. Conservar a intenção antes de procurar o tema

Copie o pedido em uma linha. Em seguida, preencha apenas o que foi informado. Se o usuário disse “quero só a documentação de um restaurante de rua em 3D para PC”, a entrega é documento, a atividade é alimentar clientes, a escala inicial é rua e o dispositivo é PC. Motor, preço, orçamento, duração e número de cidades continuam em aberto.

| Pergunta | Identificar | Se nada foi informado |
|---|---|---|
| O que entregar? | explicação, documento, protótipo ou jogo | Interpretar o verbo e o contexto. Perguntar se a diferença muda materialmente a tarefa e não houver evidência. |
| O que o jogador administra? | negócio, cidade, equipe, habitat, operação ou projeto | Procurar o substantivo e a ação no [índice](INDICE.md). Apresentar alternativas se houver ambiguidade decisiva. |
| O que tem de acontecer diante da câmera? | esporte, transformação, circulação ou serviço | Escolher a ação que comprova o resultado. Sempre em 3D. |
| Qual é o estilo visual? | realista, estilizado, época, clima, iluminação | Propor uma direção original coerente com escala humana, mundo vivo e o padrão do projeto. |
| Qual é o ritmo? | contemplativo, intenso, por turnos, temporadas ou produção contínua | Começar com operação automática e uma decisão legível no primeiro minuto. |
| Onde implementar? | plataforma, tecnologia, repositório, controles | Verificar o destino antes de escolher. Para documento, manter o projeto independente de motor. |
| O que evitar? | interrupções, compras, mecânicas, conteúdos ou canais excluídos | Anotar as exclusões literais e testar que não reaparecem em menus ou desbloqueios. |

## 2. Resolver o nome sem confundir especialidade com outro jogo

1. Um ID explicitamente solicitado, como 45, identifica uma entrada. A referência ou o nome de trabalho não muda a propriedade intelectual do novo projeto.
2. Preferir uma expressão específica que contenha outra, como “hotel de animais” em vez de “hotel”. Procurar por palavras completas. “Bar” não pode detectar “barbearia”.
3. Se houver negação, separar o pedido positivo do termo proibido. “Não quero hospital, quero restaurante” vai para 45. A busca é auxiliar. Leia a frase original mesmo quando o comando indicar uma única ficha.
4. Se duas atividades descrevem **o mesmo negócio**, escolher a que recebe o resultado principal. Em “restaurante numa estação”, a unidade entregue é a refeição. Em “estação com uma praça de alimentação”, a unidade entregue pode ser a conexão do passageiro. Explicitar a suposição.
5. Se houver “ou”, comparar possibilidades e evitar fundi-las por padrão. Diante de “hotel” sem complemento, opções legítimas incluem hospedagem humana, estância termal e hotel de pets. Uma pergunta basta quando uma escolha errada causaria retrabalho.
6. Se faltar uma ficha, não forçar o vizinho lexical. Para “lavanderia”, usar a lógica de lotes de roupas, capacidade dos equipamentos, prioridade, atraso e entrega. Não importar provadores de uma loja só porque ambas falam em roupas.

A busca local reconhece sinônimos registrados e algumas negações simples. Ela não interpreta ironia, toda gíria, todos os idiomas ou toda frase complexa. Em dúvida, compare a decisão proposta com o pedido. Se precisar trocar, use o ID correspondente ou uma nova ficha.

## 3. Escolher a operação central

**O que deixa de avançar se o jogador nunca melhorar nada?** Use a resposta para escolher o modelo.

| Resposta | Modelo | A primeira coisa a verificar |
|---|---|---|
| A fila cresce e o último posto não dá conta | Fluxo | Entradas, saídas e saldo de unidades pendentes |
| O mesmo espaço está prometido para pessoas diferentes | Ocupação | Intervalos, preparação e exclusividade |
| Falta um item, energia ou reserva | Estoque | Unidade de medida, consumo, validade e saldo livre |
| Uma viagem perde conexão | Rede | Origem, caminho, chegada, reserva de destino |
| Há um equipamento que agrupa pedidos | Lotes | Capacidade, troca de preparação e entrega parcial |
| A equipe precisa estar pronta numa data | Temporada | Agenda, escala, recuperação e apuração única |
| Uma aprovação depende do trabalho anterior | Projeto | Dependências, horas, revisão e prazo |
| Há demanda que uma instalação não alcança | Território | Cobertura real, rota e pessoas contadas uma única vez |

Consulte [Modelos](MODELOS.md). Quando nenhum servir, defina os estados e a regra de conservação do novo processo. Um jogo de exploração pode usar descobertas, uma simulação ecológica pode usar luz e água, e um estúdio criativo pode medir horas e direitos de aprovação. A essência idle é a rotina autônoma sob decisões do jogador.

## 4. Construir uma situação inicial em oito passos

1. **Nomear a entrega.** Uma mesa servida, um trem recebido ou uma música licenciada. Dê um código único à unidade contada. Caso uma entrega contenha várias partes, liste a condição que encerra o conjunto.
2. **Desenhar o percurso.** Escreva de três a cinco passos com um verbo em cada um. Identifique o ponto espacial e o responsável por passo. Decida onde ocorre a espera física.
3. **Definir o limitante.** Escolha um limite mensurável, como duas bancadas, quatro vagas ou seis horas. Fixe uma demanda que ultrapasse esse limite na primeira situação.
4. **Propor duas alternativas.** A e B devem afetar o mesmo problema com consequências distinguíveis. Em algum cenário, a alternativa mais barata ou a menos rápida precisa ter uma razão para existir.
5. **Fechar as contas.** Escolha unidade de tempo, recurso inicial e instante de crédito ou transformação. Trabalhe um exemplo de mão com entrada, entrega, custo e sobra. Um negócio sem moeda pode usar estoque e qualidade em lugar de lucro.
6. **Dar vida à escolha.** Nomeie três papéis humanos, uma construção com interior, um meio de transporte, o sinal de bloqueio e o gesto que resolve o problema. Mostre a etapa pequena e a mais avançada com igual cuidado de modelagem.
7. **Delegar.** Descreva gatilho, ação, custo máximo, condição de parada e forma de cancelar. Diga o que acontece sem o jogador. Uma decisão irreversível sem autorização aguarda.
8. **Criar a prova.** Teste normal, limite, falha e volta ao jogo. Exija que a câmera e a interface possam mudar sem alterar indevidamente o resultado.

## 5. Traduzir ideias de outros estilos sem perder a identidade

- **Esporte.** O jogador define equipe, tática e calendário. A disputa acontece em 3D. O gestor não precisa marcar gols por reflexo. Se o usuário solicitar controle direto como núcleo, reconhecer que o gênero mudou e separar gestão e controle explicitamente.
- **Fantasia ou ficção científica.** Trocar a restrição física de forma coerente. Uma ilha que flutua modifica alcance e capacidade de carga. Um castelo com corredores móveis muda o acesso. Explicar custos e limites dessas regras.
- **Histórico.** Substituir caminhões por meios de transporte da época escolhida e desenhar sua circulação. Se houver exigência de fidelidade histórica, verificar fatos em fontes adequadas antes de afirmar autenticidade.
- **Contemplativo.** Usar luz, estações ou diversidade como recurso. O jogador escolhe o que preservar e o que fazer crescer. O mundo mostra o tempo passar sem exigir punições ao retornar.
- **Híbrido.** Começar com uma unidade contada e um relógio. Acrescentar um impedimento do segundo tema. Só criar uma segunda economia se a troca de recursos for a decisão central e houver testes de reconciliação.

## 6. Revisão antes de produzir

Substitua os nomes do seu conceito por “item”, “posto” e “pessoa”. Se continuar sendo a mesma operação com a mesma resposta ótima do jogo hospitalar, altere ao menos uma regra física, uma consequência e a condição de sucesso. Depois esconda a interface. Se a decisão não puder ser entendida por uma ação em 3D, reescreva a encenação.

### Exemplos de ponta a ponta

- [Pizzaria com entregas](exemplos/PIZZARIA.md) — uma adaptação de restaurante que precisa de lotes e rotas.
- [Jardim de luz](exemplos/JARDIM.md) — operação sem dinheiro nem fila de clientes.
- [Restaurante na estação](exemplos/RESTAURANTE-ESTACAO.md) — uma decisão comum a dois setores.
- [Restaurante completo](temas/restaurante/PROJETO.md) e [futebol completo](temas/futebol/PROJETO.md) — especificações detalhadas de protótipo e evolução física.
