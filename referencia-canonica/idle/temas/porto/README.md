# 49 · Porto de contêineres — Portos de Ida e Volta

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Transporte e logística · Rede e transporte.** Conceito de trabalho 49. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Zarpar no prazo com espaço livre ou esperar carga que garante frete nas duas direções?

## O que acontece em cena

Produção → consolidação → travessia → distribuição

- **Unidade contada** · contêiner entregue e descarregado.
- **Ação principal em 3D.** Seguir o código do contêiner do caminhão ao guindaste e ao navio. Operador, conferente e motorista aguardam a liberação da área antes de mover a próxima carga.
- **Entorno vivo.** Rebocadores aproximam o navio, trens circulam além do pátio e a cidade muda de turno enquanto os barcos locais contornam a área de operação.
- **Ao selecionar.** Mostrar o manifesto da ida e da volta lado a lado. Destacar posições vazias e compromissos em atraso.

## Cenário para comparar duas decisões

Um navio de dez posições tem seis cargas na ida. Pode partir agora e voltar vazio ou esperar quatro horas para garantir oito cargas na volta.

| Alternativa | Consequência |
|---|---|
| A | Zarpar já. Preservar o prazo da ida e aceitar uma viagem de volta sem receita. |
| B | Aguardar o contrato de retorno. Financiar a espera e ocupar até oito posições no segundo trecho. |

**O que registrar.** Liquidar frete por trecho descarregado. Deduzir custo fixo de viagem e espera por hora de cais.

**Automação.** Combinar remessas pela janela do cais, prazo de ida e ocupação prevista da volta.

**Falha e recuperação.** Sem berço reservado, não contar contêiner como entregue. Manter a carga a bordo até a descarga.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Origem → espera por rota → em trânsito → transferência → destino.
3. Reservar vaga, veículo e trecho. Incluir o tempo de fila no cálculo da chegada. Se houver escala, transferir o mesmo identificador entre nós.
4. Processar chegadas antes de liberar nova partida elegível. Persistir posição, próximo trecho e horário previsto. Recalcular a rota somente se a anterior ficar inviável.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Cais de uma cidade pesqueira com guindaste leve |
| Unidade | Terminal de contêineres com pátio e portão de controle |
| Rede | Corredor portuário com trem e armazéns |
| Escala final | Rede global de portos com transbordo e rotas de retorno |

**Marco do cenário.** Cumprir uma viagem com carga de retorno libera uma terceira escala e o problema de transbordo.

**Expansão.** Rotas sazonais entre portos de especialidades distintas. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com duas pernas iguais, seis unidades na ida e oito na volta dão 14 de 20 posições ocupadas no percurso. Sem retorno, 6 de 20.
- **Indicador.** Dividir os quilômetros percorridos por posições carregadas pelo total de quilômetros de todas as posições e atrasos por espera de carga.
- **Cena de demonstração na fase correspondente.** O último contêiner vazio encontra carga no porto de volta. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/trade.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-49) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
