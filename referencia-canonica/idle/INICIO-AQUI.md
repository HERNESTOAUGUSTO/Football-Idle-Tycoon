# Comece aqui · uma frase até a primeira decisão jogável

**Um idle de gestão é uma operação que continua sem cliques constantes.** O jogador escolhe como alocar recursos. O sistema executa a rotina, apresenta o efeito e oferece a próxima escolha. A pasta contém especificações e instrumentos de teste. A [versão ilustrada](../Manual-Idle-3D.pdf) serve como leitura rápida. Nenhum tema é um jogo comercial pronto.

**Obrigatório em todos os temas.** Entregue a atividade em 3D no mundo, com humanos, veículos, edificações e cidade em movimento. A interface complementa a ação. Não entregar uma partida baseada em dashboard, cards ou planilhas. A direção busca qualidade AAA desde a primeira unidade. Avaliação comparativa de Piko depende da referência visual. Consulte [direção](DIRECAO-3D.md) e [aceite](ACEITE-3D.md).

## Se você só puder ler uma página

1. **Identifique o trabalho.** Guarde a frase original. “Explique” pede uma resposta. “Planeje” pede um documento. “Crie o jogo” pede implementação e testes no destino disponível. Respeite plataforma, tecnologia, idioma e restrições informadas. Se o usuário só quer uma ideia, não crie um projeto por conta própria.
2. **Escolha o tema.** Use o [índice de nomes](INDICE.md). “Idle de restaurante” leva a [45 · Mesa de Domingo](temas/restaurante/README.md). “Restaurante de sushi” leva a [36 · Esteira da Baía](temas/sushi/README.md). “Hospital” leva a [H](temas/hospital/README.md). Leia uma ficha por vez.
3. **Descreva o trabalho da operação.** Complete a frase “chega ___, passa por ___, espera por ___ e termina quando ___”. Defina uma unidade com identificação própria. Na barraca de cachorro-quente, um cliente recebe um lanche. Mais tarde, no salão, uma mesa pede dois pratos e só é atendida quando ambos chegam.
4. **Crie duas escolhas reais.** Use o mesmo limite de equipe, tempo, espaço ou verba para as duas. Diga quem ganha e quem espera. No salão, liberar tudo imediatamente antecipa um prato. Sincronizar o preparo evita que ele espere, mas reserva o uso da bancada em um horário específico.
5. **Faça a rotina funcionar sozinha.** Modele a entrada, o trabalho, a espera, a entrega e o pagamento. Mostre a regra automática, quando ela para e como desfazer. Mostre o efeito antes de vender uma melhoria.
6. **Prove o resultado.** Descreva um estado inicial, uma ação e números esperados. Na segunda fase do tema 45, começar os pratos de 30 s e 10 s nos segundos 0 e 20 produz uma mesa no segundo 30, com diferença de 0 s e uma única venda. Recarregar o mesmo instante não deve repetir o pagamento.
7. **Entregue no formato pedido.** Identifique o que você assumiu, o que verificou e as limitações. Não afirme que algo foi testado só porque há uma especificação. Para um jogo, abra e jogue a versão executável, inclusive depois de salvar e restaurar.

## Quando não há correspondência direta

| Frase recebida | Como agir |
|---|---|
| “Quero um restaurante em pixel art” | Escolher 45. Preservar mundo 3D e usar, se compatível, textura pixelada ou tratamento estilizado que mantenha os volumes. Se pedirem 2D obrigatório, sinalizar a divergência com a diretriz antes de publicar uma versão fora dela. |
| “Futebol” | [10 · Clube](temas/futebol/PROJETO.md). Partidas em campo 3D da várzea ao circuito internacional. |
| “Restaurante na estação de trem” | Usar 45 como operação, 43 para o horário das partidas e uma métrica principal de pontualidade por mesa. |
| “Restaurante ou supermercado?” | Comparar 45 e 05. Se pedirem uma implementação única e nada permitir decidir, perguntar qual negócio será administrado. |
| “Oficina” | Distinguir oficina de objetos, de máquinas de arcade ou outro tipo. Evitar escolher uma oficina de automóveis só pelo nome. |
| “Idle de pizzaria com entregas” | Montar um tema derivado com cozinha em lotes e entregas em rotas. Ver [exemplo preenchido](exemplos/PIZZARIA.md). |
| “Um jardim que cresce com a luz” | Criar um sistema de reservas e ciclos. Não é preciso colocar clientes ou dinheiro. Ver [exemplo sem filas](exemplos/JARDIM.md). |
| “Um jogo de corrida em que eu dirijo” | O pedido prioriza controle direto. Use apenas partes úteis de progressão ou calendário. Não converta silenciosamente a ideia em gestão de equipe. |

Se a regra for nova, use [Adaptação](ADAPTACAO.md) e preencha a [ficha](FICHA-TEMA.md). Quando a pessoa disser “sem hospital”, “sem anúncios” ou “só o documento”, mantenha a restrição escrita até a revisão final.

**Se pedirem economia real**, abra [preços, ofertas e limites](../economia-real/README.md). Para o novo produto, use o [modelo comercial](MONETIZACAO.md) e a [regra contra interrupções](../economia-real/RITMO.md). A fila, a cidade e o jogo em campo continuam visíveis durante os avisos comuns.

## Três formas de passar o pedido a uma IA

- **Com acesso ao GitHub.** Envie o endereço deste arquivo e a frase. A IA precisa conseguir ler o repositório.
- **Sem acesso à internet.** Baixe [guia.html](guia.html), abra-o no navegador, digite o pedido e copie o contexto preparado para a conversa. Ele funciona sem acessar uma API.
- **Com terminal.** Na raiz do clone, execute `node idle/buscar.mjs "quero um idle de restaurante" --contexto`. Use `--json` para obter a rota em formato de dados. A consulta não modifica arquivos.

**A próxima leitura depende da tarefa.** [Regras comuns](RECEITA-CANONICA.md) · [Simulação](MOTOR.md) · [Economia](ECONOMIA.md) · [Entrega](ENTREGA.md) · [Testes](QUALIDADE.md) · [Índice completo](README.md)
