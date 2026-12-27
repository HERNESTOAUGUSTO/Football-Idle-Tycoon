# 37 · Campo de golfe — Campo das Encostas

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Esportes e carreiras · Rede e transporte.** Conceito de trabalho 37. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

Mostrar as disputas por inteiro no mundo tridimensional, desde a primeira prova local até o estágio avançado. Destacar uma decisão da equipe com efeito observável na disputa. Acompanhamento em tempo normal e aceleração são opções do gestor.

**Decisão do gestor.** Criar um trecho difícil ou duplicar uma passagem onde os grupos se acumulam?

## O que acontece em cena

Reserva → percurso → manutenção → clube

- **Unidade contada** · grupo que conclui o percurso.
- **Ação principal em 3D.** Assistir à partida desde a preparação do jogador, o contato do taco, a trajetória e a rolagem da bola. O auxiliar recolhe o equipamento e o grupo seguinte espera a liberação.
- **Entorno vivo.** Carrinhos elétricos usam caminhos distintos de pedestres, equipes cuidam do gramado e público chega ao clube pelo bairro próximo.
- **Ao selecionar.** Exibir o horário previsto de cada grupo em cada trecho. Usar uma faixa para o tempo que passa aguardando.

## Cenário para comparar duas decisões

Saem grupos a cada 8 min. O trecho crítico leva 12 min e só recebe um grupo por vez. Três grupos chegam nos minutos 0, 8 e 16.

| Alternativa | Consequência |
|---|---|
| A | Espaçar a saída para 12 min. Reduzir filas, com menos partidas vendidas por hora. |
| B | Instalar uma rota curta alternativa para os grupos iniciantes, usando área do clube. |

**O que registrar.** Liquidar a reserva ao completar o percurso e debitar manutenção por trecho aberto.

**Automação.** Sugerir a próxima saída pela disponibilidade do trecho crítico e duração prevista de cada grupo.

**Falha e recuperação.** Se chover, remover o atalho da programação sem abandonar grupos em trânsito.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Origem → espera por rota → em trânsito → transferência → destino.
3. Reservar vaga, veículo e trecho. Incluir o tempo de fila no cálculo da chegada. Se houver escala, transferir o mesmo identificador entre nós.
4. Processar chegadas antes de liberar nova partida elegível. Persistir posição, próximo trecho e horário previsto. Recalcular a rota somente se a anterior ficar inviável.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Campo comunitário de poucos trechos |
| Unidade | Clube com percursos alternativos |
| Rede | Complexo de provas nacionais com escola |
| Escala final | Circuito internacional de campos em biomas distintos |

**Marco do cenário.** Concluir três percursos sem ultrapassagem indevida libera rota curta para iniciantes.

**Expansão.** Circuito de campos sob climas distintos. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Sem rota alternativa os inícios são 0, 12 e 24. As esperas são 0, 4 e 8 min, somando 12.
- **Indicador.** Somar minutos de espera entre trechos por grupo e acompanhar partidas concluídas.
- **Cena de demonstração na fase correspondente.** Duas ondas de jogadores cruzam o vale sem formar fila. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/golf.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-37) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
