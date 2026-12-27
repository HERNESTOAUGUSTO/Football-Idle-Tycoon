# 56 · Escola flutuante — Escola Flutuante

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Educação e criação · Rede e transporte.** Conceito de trabalho 56. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Aguardar uma turma isolada pela cheia ou redistribuir professores entre as demais paradas?

## O que acontece em cena

Preparar material → navegar → ministrar aulas → recolher livros

- **Unidade contada** · aula concluída em uma comunidade.
- **Ação principal em 3D.** A professora monta a mesa na margem, um aluno devolve o livro e o condutor aguarda o material a bordo antes de partir. A água muda o acesso ao cais.
- **Entorno vivo.** Barcos de moradores, transporte de mantimentos, feira de peixe e casas sobre estacas acompanham o ciclo do rio mesmo fora do horário de aula.
- **Ao selecionar.** Mostrar rio, calendário escolar, material embarcado e última aula em cada comunidade.

## Cenário para comparar duas decisões

Um barco dispõe de 6 h. Viajar às duas comunidades leva 3 h no total e cada aula completa dura 2 h.

| Alternativa | Consequência |
|---|---|
| A | Reservar a aula de duas horas à comunidade com maior espera e remarcar a segunda com prioridade. |
| B | Usar um encontro comum de duas horas no cais compartilhado se as duas comunidades tiverem acesso. |

**O que registrar.** Receber verba por turma atendida e cobrar deslocamento por trecho. Contar cada comunidade uma vez no período.

**Automação.** Ordenar paradas por dias sem aula e nível do rio. Confirmar material e professor antes da partida.

**Falha e recuperação.** Alunos sem acesso ao cais comum permanecem na lista. Não contar a passagem do barco como aula ministrada.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Origem → espera por rota → em trânsito → transferência → destino.
3. Reservar vaga, veículo e trecho. Incluir o tempo de fila no cálculo da chegada. Se houver escala, transferir o mesmo identificador entre nós.
4. Processar chegadas antes de liberar nova partida elegível. Persistir posição, próximo trecho e horário previsto. Recalcular a rota somente se a anterior ficar inviável.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Barco com uma sala dobrável |
| Unidade | Escola flutuante com biblioteca |
| Rede | Frota de salas e laboratórios no rio |
| Escala final | Rede de ensino entre cidades ribeirinhas de várias regiões |

**Marco do cenário.** Atender as duas comunidades sem exceder a janela libera um laboratório móvel para o próximo trecho.

**Expansão.** Frota de barcos-escola com laboratórios compartilhados. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Três horas de viagem e quatro de aula excedem a janela em uma hora. Um encontro comum elegível reduz o total para cinco horas.
- **Indicador.** Contar comunidades realmente atendidas no período e maior intervalo entre aulas.
- **Cena de demonstração na fase correspondente.** A sala de aula se desdobra no cais e reúne comunidades distantes. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Ficha editorial e procedência](../../catalogo/README.md#tema-56) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
