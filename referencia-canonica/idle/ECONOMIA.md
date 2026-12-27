# Economia da simulação · caixa, limites e decisões

Este arquivo trata de recursos **dentro da partida**. Moedas, horas, vagas e materiais são unidades distintas. Dinheiro cobrado de uma pessoa numa loja de aplicativos pertence ao [modelo comercial](MONETIZACAO.md).

[Receita](RECEITA-CANONICA.md) · [Calculadora linear](calculadora.html) · [Teste executável](verificar.mjs) · [Modelos além de filas](MODELOS.md)

## Primeiro defina o que vale uma entrega

| Tema | Unidade que pode ser contada | Quando há receita ou resultado | O que não contar de novo |
|---|---|---|---|
| Barraca | Um lanche | Ao entregar ao comprador | Passar o pão de uma mão para outra |
| Salão | Uma mesa com todos os pratos | Ao servir o conjunto | Cada prato pronto |
| Biblioteca | Retirada e devolução do exemplar | Ao cumprir uma reserva. A verba pode vir por período. | Deslocar o mesmo livro entre filiais |
| Futebol | Um jogo homologado | Ao fechar bilheteria e direitos previstos | Repetir um lance |
| Jardim | Uma planta que muda de estágio | Ao cumprir o consumo e o tempo | Mostrar de novo a animação |

Escolha a unidade mínima de cada saldo. Se houver centésimos, guardar inteiros na menor unidade e formatar só para exibição. Não aceitar valor negativo, indefinido ou infinito onde o campo pede quantidade física. Arredondar uma vez no limite definido pelo contrato. Guardar o preço efetivo aceito, sem recalcular o passado com o preço de hoje.

## Capacidade e fila

Use as fórmulas a seguir apenas para uma linha simples que tem serviço contínuo. Um posto sem operador, acesso ou equipamento não produz.

1. Defina a demanda por minuto e a duração em segundos por unidade. Converta tudo para a mesma base de tempo.
2. Multiplique o número de postos ativos por 60 e divida pela duração. Dois postos de 30 s têm capacidade de quatro unidades por minuto.
3. Em regime sustentado, a saída média não ultrapassa o menor valor entre demanda e capacidades obrigatórias. Se já existe fila, a saída de uma janela curta pode superar as novas chegadas daquela janela.
4. Reconcilie a fila por posto. Fila final = fila inicial + entradas − inícios de serviço − desistências. A unidade em atendimento já saiu da fila, mas ainda está no mundo. Para a operação inteira conte também o que está em trânsito ou em execução.
5. Se o negócio tiver etapas paralelas, combine cada ramo no ponto de encontro. Uma mesa com dois pratos paralelos de 30 s e 10 s pode ficar pronta em 30 s. Se houver só uma bancada incompatível com trabalho simultâneo, são pelo menos 40 s.

### Uma operação que fecha as contas

Em um turno com 12 presentes, 100 entradas externas, 82 saídas completas e 5 transferências externas, restam 25. Mudanças internas de setor são movimentos, sem nova entrada externa. Uma unidade não pode ser simultaneamente vendida, descartada e em trânsito.

- **Resultado operacional** = receita reconhecida − custo variável − despesa fixa.
- **Caixa final** = caixa inicial + recebimentos + apoio − pagamentos − obras − estornos.
- **Saldo livre para compra** = máximo entre zero e caixa menos compromissos e reserva protegida.

Se o caixa inicial é 100, o compromisso é 15 e a reserva é 25, há 60 livres. Uma compra de 60 é válida e deixa 40 em caixa. Uma de 61 deve explicar que falta 1. Reservar não é pagar. O débito só ocorre quando a reserva vira compromisso liquidado.

## Prévias de compra

| Alteração | O que deve mudar | Exemplo de efeito nulo |
|---|---|---|
| Demanda | Entradas por intervalo | O último posto já está saturado |
| Capacidade | Trabalhos simultâneos | O novo posto não tem pessoa habilitada |
| Velocidade | Duração de um trabalho | A maior parte do tempo é espera pelo transporte |
| Valor | Receita por entrega | O prazo expirou e a entrega não é elegível |
| Qualidade | Condição de aceitação ou retorno | A etapa seguinte perde o produto por falta de espaço |

**Retorno simples** = preço ÷ aumento de resultado por período. Se o aumento é zero ou negativo, não mostrar um tempo de retorno positivo. O projeto pode aceitar a melhoria por outro motivo, como cobertura ou conforto. Mostrar esse motivo. **Tempo para pagar uma compra** usa a falta de caixa atual e a entrada líquida disponível, não o ganho futuro dessa compra.

### Preço de um lote

Com preço inicial de 35, aumento fixo de 25 e quatro compras, a sequência é 35, 60, 85 e 110. Total de 290. Para uma faixa linear, usar `n × primeiro + passo × n × (n − 1) ÷ 2`. Se o marco mudar a regra, somar os preços um por um, incluindo a transição. A prévia e a confirmação devem consumir o mesmo orçamento calculado para a mesma revisão da partida.

Para “máximo permitido”, parar antes do primeiro preço que ultrapassa o saldo livre, antes de consumir um recurso protegido ou no limite escolhido. Com saldo livre de 150, a sequência anterior permite duas compras por 95 e sobra livre de 55. Nunca comprar um terceiro item fracionado sem uma regra específica.

## Saída de uma crise

1. Identificar a primeira etapa que não consegue concluir trabalho.
2. Oferecer uma opção sem dinheiro real, como reordenar, devolver recurso não usado, reprogramar, aceitar um contrato menor ou realocar equipe.
3. Se o resultado for persistentemente negativo, indicar a duração provável da reserva e o custo de suspender uma área. Preservar uma operação básica que possa produzir novamente.
4. Medir se a intervenção restaurou a saída, se apenas mudou a fila ou se sacrificou qualidade. Narrar isso no mundo 3D antes de abrir um relatório.

O [exemplo numérico da receita](RECEITA-CANONICA.md) e a calculadora exploram uma linha estável com duas etapas. Não aplicá-los cegamente a competições, bairros, prazos de validade ou viagens. Para esses casos, utilizar o [motor por eventos](MOTOR.md).
