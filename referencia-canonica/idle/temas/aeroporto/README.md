# 29 · Aeroporto e conexões — Aeroporto das Ilhas

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Transporte e logística · Rede e transporte.** Conceito de trabalho 29. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Liberar uma decolagem pontual ou aguardar o último voo que traz conexões?

## O que acontece em cena

Pouso → conexão → embarque → partida

- **Unidade contada** · passageiro que conclui a conexão.
- **Ação principal em 3D.** Acompanhar o avião desde a aproximação, toque do trem de pouso, taxiamento e desembarque. Passageira, agente e motorista de pátio cumprem a conexão no mapa.
- **Entorno vivo.** Trens de acesso, ônibus, tratores de bagagem, táxis e moradores dos bairros próximos seguem horários próprios. Um atraso desloca público entre terminais.
- **Ao selecionar.** Mostrar mapa de portões e um relógio por conexão crítica, com passageiros em cada trecho.

## Cenário para comparar duas decisões

Uma aeronave parte no minuto 10. Vinte passageiros chegam no 8 e precisam de quatro minutos para trocar de portão. O portão seguinte abre no 13.

| Alternativa | Consequência |
|---|---|
| A | Manter a partida no minuto 10 e reacomodar os vinte viajantes. |
| B | Aguardar até o minuto 12 e liberar o portão um minuto antes da próxima ocupação, com atraso de dois minutos. |

**O que registrar.** Liquidar tarifa da operação na partida e custo de reacomodação por conexão perdida. Excluir passageiros internos da contagem de novas entradas.

**Automação.** Autorizar espera apenas se a operação couber antes da próxima reserva e o atraso ficar abaixo do teto.

**Falha e recuperação.** Sem portão compatível, marcar o voo como pendente e mostrar quais conexões precisam de remarcação.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Origem → espera por rota → em trânsito → transferência → destino.
3. Reservar vaga, veículo e trecho. Incluir o tempo de fila no cálculo da chegada. Se houver escala, transferir o mesmo identificador entre nós.
4. Processar chegadas antes de liberar nova partida elegível. Persistir posição, próximo trecho e horário previsto. Recalcular a rota somente se a anterior ficar inviável.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Pista curta e terminal de uma ilha |
| Unidade | Aeroporto regional com portões e bagagens |
| Rede | Conjunto de terminais e conexões nacionais |
| Escala final | Centro internacional com pistas, hotéis e ligações ferroviárias |

**Marco do cenário.** Concluir uma onda de conexões sem ocupação dupla de portão libera voo para uma pista curta.

**Expansão.** Rede insular com pistas de tamanhos diferentes. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Sem fila adicional, 8 + 4 = 12. Com limite de dois minutos de atraso, todos embarcam. Com limite de um, vinte perdem a conexão.
- **Indicador.** Medir conexões concluídas por janela e minutos de atraso gerados nos demais voos.
- **Cena de demonstração na fase correspondente.** Após o temporal, as rotas voltam a acender uma a uma. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/airport.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-29) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
