# 01 · Casa noturna — Último Metrô

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Lazer e hospedagem · Reservas e ocupação.** Conceito de trabalho 01. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Encher a pista até tarde ou encerrar em ondas antes do último trem?

## O que acontece em cena

Reservas → pista → saída para transporte

- **Unidade contada** · grupo de clientes por sessão.
- **Ação principal em 3D.** Seguir o porteiro conferindo o ingresso, uma pessoa guardando o casaco e outra deixando a pista para alcançar o trem. A fila se divide junto às catracas.
- **Entorno vivo.** O trem cruza o viaduto, táxis param no recuo e os moradores voltam aos prédios da quadra. Depois do último trem, o ponto de ônibus recebe a demanda restante.
- **Ao selecionar.** Mostrar sala, saídas e relógio da última partida. Destacar quantos clientes precisam sair agora.

## Cenário para comparar duas decisões

Há 80 pessoas, 40 lugares no último trem e duas saídas com dez minutos de intervalo. A segunda saída perde o trem.

| Alternativa | Consequência |
|---|---|
| A | Liberar 40 na primeira chamada. Esses clientes saem a tempo e o salão perde metade do público cedo. |
| B | Manter a lotação até o bis. O bar vende por mais dez minutos, mas o grupo depende de outro transporte. |

**O que registrar.** Bilheteria na entrada confirmada e consumo no fechamento da comanda. Cancelar ingresso antes da entrada estorna apenas a reserva.

**Automação.** Ao faltar o tempo da caminhada mais dois minutos, convocar até o limite de passagens reservadas. Suspender se o transporte mudar.

**Falha e recuperação.** Romper a sincronia com o transporte exige remarcar, sem vender o mesmo lugar duas vezes.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Pedido → reserva → ocupação → preparação → livre.
3. Tratar o início como incluso e o fim como exclusivo. Alocar todos os recursos exigidos de uma vez. Incluir limpeza e montagem como ocupação adicional.
4. Expirar reservas vencidas antes de distribuir vagas. Devolver a disponibilidade apenas depois da preparação, preservando o histórico de uso.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Pista improvisada em um galpão |
| Unidade | Clube de bairro com dois acessos |
| Rede | Casas em bairros com trens e ônibus noturnos |
| Escala final | Circuito internacional com distritos de entretenimento |

**Marco do cenário.** Após dois fechamentos em que todos os passageiros confirmados embarcaram, negociar um ônibus complementar para a próxima noite.

**Expansão.** Circuito de casas com ingresso integrado. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com 50 interessados e 40 lugares, emitir 40 confirmações e deixar 10 em espera. Uma repetição do aviso não emite mais passagens.
- **Indicador.** Contar embarques antes da partida, com receita de bar e lotação como contrapesos.
- **Cena de demonstração na fase correspondente.** A multidão se divide em três saídas e alcança o último trem. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://threejsassets.com/packs/nightclub) · [Ficha editorial e procedência](../../catalogo/README.md#tema-01) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
