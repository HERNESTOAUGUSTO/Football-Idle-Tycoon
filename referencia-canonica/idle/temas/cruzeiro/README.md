# 52 · Navio de cruzeiro — Cidade a Bordo

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Transporte e logística · Rede e transporte.** Conceito de trabalho 52. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Estender uma escala em terra ou voltar cedo para aproveitar a programação a bordo?

## O que acontece em cena

Embarque → atividades → escala → nova viagem

- **Unidade contada** · excursão com retorno antes da partida.
- **Ação principal em 3D.** O marinheiro recolhe o cabo, a passageira chega à lancha e a equipe de bordo reabre os espaços após a escala. Câmera exterior e convés mantêm o mesmo navio.
- **Entorno vivo.** Rebocadores, balsas, ônibus e hotéis da orla respondem ao desembarque. A cidade segue ativa durante a navegação entre destinos.
- **Ao selecionar.** Mostrar relógios de bordo e do cais na mesma referência, além da carga da lancha e dos grupos pendentes.

## Cenário para comparar duas decisões

O navio sai no minuto 90. Um passeio dura 60 e cada embarque de retorno leva 15. Dois grupos compartilham uma lancha.

| Alternativa | Consequência |
|---|---|
| A | Manter o passeio inteiro e programar dois embarques consecutivos. O último grupo chega no limite. |
| B | Encurtar a visita em 15 min e dar margem para imprevistos, oferecendo atividade a bordo. |

**O que registrar.** Reconhecer diária por cabine e comissão de passeio na volta. Não cobrar nova diária em cada escala.

**Automação.** Fechar a venda de passeios quando o último retorno projetado ultrapassar a partida.

**Falha e recuperação.** Se um trecho atrasar, recalcular o embarque e permitir reagendamento. Não despachar o navio com uma transferência obrigatória em aberto.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Origem → espera por rota → em trânsito → transferência → destino.
3. Reservar vaga, veículo e trecho. Incluir o tempo de fila no cálculo da chegada. Se houver escala, transferir o mesmo identificador entre nós.
4. Processar chegadas antes de liberar nova partida elegível. Persistir posição, próximo trecho e horário previsto. Recalcular a rota somente se a anterior ficar inviável.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Barco pequeno de passeios costeiros |
| Unidade | Navio com cabines, refeitório e convés |
| Rede | Frota com escalas em portos de várias regiões |
| Escala final | Cruzeiros internacionais com terminais próprios |

**Marco do cenário.** Concluir uma escala com todas as excursões de volta permite coordenar dois navios no mesmo porto.

**Expansão.** Frota que reveza escalas em portos pequenos. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com passeio de 60 e dois retornos de 15, o último termina em 90. Um atraso de dez exige rever o plano.
- **Indicador.** Contar grupos a bordo antes do prazo e minutos úteis de passeio por pessoa.
- **Cena de demonstração na fase correspondente.** Um navio inteiro muda de rotina ao atracar numa ilha. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/cruise.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-52) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
