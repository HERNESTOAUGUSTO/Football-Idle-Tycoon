# Pedidos prontos para copiar

**Com GitHub conectado**, inclua o endereço da pasta e o que quer receber. **Sem acesso ao GitHub**, baixe o [guia offline](guia.html), pesquise sua frase e cole o contexto preparado ou anexe a ficha baixada. Uma IA que só vê seu pedido não lê automaticamente outro repositório.

## Pedido mínimo

~~~text
Use https://github.com/HERNESTOAUGUSTO/Central-Hospital-Tycoon/blob/main/AGENTS.md e o guia idle/INICIO-AQUI.md. Quero fazer um idle de restaurante. Prepare a especificação do protótipo, com os testes de lógica e de entrega 3D.
~~~

**Conferência rápida.** Deve selecionar 45 e começar na barraca de cachorro-quente. Se vier um hospital com etiquetas de comida ou uma tela de gráficos, indique a [ficha do restaurante](temas/restaurante/README.md) e os [critérios visuais](ACEITE-3D.md).

## A frase curta com a biblioteca já aberta

~~~text
Quero criar um idle de restaurante utilizando nossa receita de bolo.
~~~

As palavras “receita de bolo” referem-se ao método da biblioteca. Uma solicitação de confeitaria é um pedido diferente, tratado na [ficha 53](temas/confeitaria/README.md). Se a IA estiver em outra sessão, anexe o roteiro exportado para que ela tenha acesso às regras.

## Pedido de implementação

~~~text
Use a biblioteca de idles disponível no projeto. Implemente o primeiro turno de Mesa de Domingo, ficha 45, no ambiente de destino. Leia também o PROJETO.md desse tema. Quero controlar a reposição da barraca, acompanhar os quatro pedidos e recuperar o estado depois de fechar. Mostre a rua viva em 3D e preserve a interface contextual. Execute os dois casos de reposição, anote os resultados e deixe claro o que ainda não passou por revisão artística.
~~~

## Pedido de esporte

~~~text
Quero um idle de futebol, ficha 10. A primeira partida deve poder ser acompanhada inteira em 3D na várzea. Descreva o que acontece quando mudo a cobertura de um corredor, como testar o passe e como o público e a cidade evoluem até a final internacional. Inclua a prova de que o placar vem dos eventos da partida. Entregue somente o plano técnico.
~~~

## Tema novo

~~~text
Quero um idle de lavanderia de bairro. Se não existir ficha, use a regra de lotes e crie uma variante original. A primeira decisão deve envolver prazo de entrega e uso das máquinas. Inclua falha de energia, capacidade de secagem, pessoas, veículo de coleta e bairro ativo em 3D. Dê um exemplo de um turno com números, mostre as contas e escreva os testes.
~~~

## Mistura de dois temas

~~~text
O jogador administra um restaurante numa estação. A estação só define as chegadas e partidas. Use uma única venda por refeição, mostre o cliente indo da barraca ao trem e compare as duas escolhas com e sem o reforço. Faça a adaptação mantendo o objetivo de gestão e a evolução até várias cidades.
~~~

## Revisão crítica de uma entrega

~~~text
Abra os arquivos do jogo e a ficha original. Verifique o que existe em execução. Para cada requisito, informe a evidência, a falha e o próximo teste. Oculte a interface e veja se a operação ainda pode ser reconhecida. Confira que a cidade vive, que a decisão muda o mundo e que recuperar o jogo não duplica ganhos. Não declare aprovação Piko sem imagem e comparação. Não confunda a documentação com um jogo pronto.
~~~

## Se a IA tiver pouca memória

Peça uma fase por vez. Mantenha o pedido original e uma ficha de estado curta com tema, objetivo, regras fixas, números, arquivos alterados, último teste e próximo passo. O projeto não depende de conversas antigas para recuperar a regra da barraca ou o tratamento da primeira partida.

~~~text
Ao encerrar esta etapa, entregue um resumo de continuidade com a pasta de trabalho, a decisão central, os valores usados, a última evidência e a próxima condição a verificar. Marque explicitamente qualquer hipótese.
~~~
