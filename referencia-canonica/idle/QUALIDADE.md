# Como verificar a entrega antes de dizer que funciona

[Guia de entrega](ENTREGA.md) · [Aceite visual 3D](ACEITE-3D.md) · [Testar a biblioteca](MANUTENCAO.md)

## Separar quatro tipos de evidência

| Declaração possível | Prova correspondente |
|---|---|
| “Há uma regra escrita” | Arquivo, cenário e resultado esperado identificáveis |
| “A conta está correta no exemplo” | Entrada, fórmula, resultado trazido pelo teste e caso limite |
| “Funciona no jogo” | Partida realmente executada no alvo, com versão e ações reproduzíveis |
| “Atende à direção artística” | Comparação com o material do responsável, revisão humana e cenas reais em funcionamento |

Uma camada não substitui a seguinte. O teste automatizado desta biblioteca confirma as duas primeiras nos casos explicitamente cobertos. Objetivos comerciais exigem dados de usuários e coortes próprias.

## Matriz mínima de um protótipo

| ID | Preparar e executar | Resultado verificável |
|---|---|---|
| Q01 | Abrir uma partida nova e aguardar sem tocar | A atividade básica começa e uma restrição fica visível no ambiente |
| Q02 | Rodar A e B da mesma ficha com o mesmo estado inicial | O resultado previsto muda no sentido definido, inclusive no indicador de qualidade |
| Q03 | Tentar reservar o último recurso para duas tarefas | Uma tem êxito, a outra recebe motivo e caminho de recuperação |
| Q04 | Comparar contagem inicial, entradas, saídas e perdas | Nenhuma unidade some ou reaparece. Registros financeiros e físicos fecham separadamente. |
| Q05 | Alternar a câmera, ocultar a interface e acelerar | A mesma sequência de decisões em tempo simulado produz o mesmo estado final |
| Q06 | Usar compra até o marco com reserva suficiente e depois insuficiente | O total informado confere com a soma e a reserva não é invadida |
| Q07 | Fechar durante um pedido ou viagem e voltar duas vezes | O estado é retomado e a mesma entrega só paga uma vez |
| Q08 | Provocar falta de insumo, agenda cheia ou rota fechada | O ramo dependente para, a causa aparece e há saída sem pagamento real |
| Q09 | Habilitar e suspender uma regra automática | Ela opera só nas condições permitidas e informa o motivo ao não agir |
| Q10 | Abrir a última meta em lista comprida com fonte ampliada | O item permanece acessível e o prêmio não depende de toque durante animação |
| Q11 | Editar uma escala enquanto chegam aviso, meta e proposta de evento | A edição continua intacta, sem janelas impostas ou pressão para comprar |
| Q12 | Confirmar o primeiro marco e visitar uma área já existente | O histórico continua acessível e a expansão muda fisicamente o espaço |
| Q13 | Desligar o som, testar teclado ou toque e alterar contraste | A informação necessária continua acessível sem depender só de cor, gesto ou áudio |
| Q14 | Executar uma sessão de pico e uma calma | Registrar orçamento e medições técnicas no equipamento alvo. Não inferir apenas da média de quadros. |
| Q15 | Encerrar o ciclo ou a campanha conforme o pedido | A condição de fim é atingível, visível e reproduzível. Fases ausentes são declaradas. |

Aplique também a [matriz visual](ACEITE-3D.md) e o cenário específico da ficha. Não há nota de compensação para partida que perde o save, venda duplicada ou atividade principal ausente.

## Sessão de fluidez de 15 minutos

[Como classificar janelas sobrepostas e contar o tempo até recuperação do controle](../economia-real/RITMO.md)

- **Minutos 0 a 3.** Pedir que o participante aponte o problema sem abrir relatórios. Medir o tempo até a primeira decisão. Registrar se ele entende o efeito antes de confirmar.
- **Minutos 3 a 7.** Interromper uma rota de forma simulada e disponibilizar duas soluções de gestão. Registrar os cliques necessários. Não contar cliques repetidos de melhoria como decisões novas.
- **Minutos 7 a 11.** Configurar uma automação, gerar três notificações enquanto a pessoa edita e restaurar um estado salvo. Procurar perda de contexto e repetição de pagamento.
- **Minutos 11 a 15.** Ocultar a interface durante um trecho, acompanhar uma demanda, abrir o extrato e pedir que o participante explique o saldo e o próximo objetivo.

**Metas internas propostas.** Zero interrupções comerciais impostas, zero perda de trabalho, zero cobrança ou prêmio duplicado. Toda espera prolongada deve oferecer uma alternativa útil de planejamento ou avanço de tempo. Separar segundos em que o jogador quis pensar de segundos em que o jogo impediu agir. Testar novamente com texto ampliado.

## Registro curto para cada falha

~~~text
ID, versão e dispositivo =
Cena, semente e momento do turno =
Estado antes =
Ação reproduzível =
Esperado =
Observado =
Efeito sobre controle, caixa, progresso e cena =
Evidência e arquivo =
Correção aplicada =
Resultado ao repetir =
Estado final = aprovado / falhou / parcial / ainda não testado
~~~

Em um documento, preencher o esperado e deixar explícito se o teste for futuro. Em um protótipo executável, registrar também o observado e o destino da evidência.
