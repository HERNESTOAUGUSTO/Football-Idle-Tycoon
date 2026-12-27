# 41 · Parque aquático — Verão em Ondas

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Lazer e hospedagem · Reservas e ocupação.** Conceito de trabalho 41. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Aumentar a frequência das ondas ou reservar períodos tranquilos para outro público?

## O que acontece em cena

Entrada → vestiário → piscina → descanso

- **Unidade contada** · sessão de piscina concluída.
- **Ação principal em 3D.** Acompanhar uma família na fila, o monitor liberando vagas e a equipe preparando o próximo bloco. A densidade na piscina e o movimento na água respondem à lotação.
- **Entorno vivo.** Ônibus chegam por lotes, carros deixam a área de desembarque e vendedores trabalham na avenida do parque entre as sessões.
- **Ao selecionar.** Mostrar lotação do vestiário e da piscina simultaneamente. Destacar o menor limite antes de abrir a próxima sessão.

## Cenário para comparar duas decisões

A piscina aceita 30 pessoas, mas o vestiário permite 20 entradas por rodada. Quarenta visitantes chegam simultaneamente.

| Alternativa | Consequência |
|---|---|
| A | Aumentar a área da piscina em dez lugares. Manter o vestiário como limite da primeira rodada. |
| B | Abrir uma segunda entrada de dez e usar os 30 lugares sem ultrapassar a lotação. |

**O que registrar.** Receber o ingresso na entrada do parque e controlar visitas de piscina separadamente. Debitar custo da sessão por abertura.

**Automação.** Distribuir sessões pelas vagas dos dois ambientes. Interromper novas entradas antes do intervalo de limpeza.

**Falha e recuperação.** Se uma saída estiver bloqueada, interromper admissões e manter o contador de pessoas presentes.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Pedido → reserva → ocupação → preparação → livre.
3. Tratar o início como incluso e o fim como exclusivo. Alocar todos os recursos exigidos de uma vez. Incluir limpeza e montagem como ocupação adicional.
4. Expirar reservas vencidas antes de distribuir vagas. Devolver a disponibilidade apenas depois da preparação, preservando o histórico de uso.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Piscina comunitária com vestiário |
| Unidade | Clube com áreas para diferentes ritmos |
| Rede | Complexo com toboáguas e rio de correnteza |
| Escala final | Parques aquáticos com estruturas cobertas e abertas em várias regiões |

**Marco do cenário.** Atender duas rodadas sem extrapolar a capacidade abre uma sessão calma com lotação própria.

**Expansão.** Complexo com piscinas cobertas e ao ar livre. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com 40 visitantes, a primeira rodada admite 20 na opção A e 30 na B. Os demais aguardam o bloco seguinte.
- **Indicador.** Contar sessões dentro dos limites e tempo que os visitantes passam no vestiário.
- **Cena de demonstração na fase correspondente.** Uma onda passa por três piscinas sem lotar a saída. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/pool.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-41) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
