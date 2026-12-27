# 22 · Produção de luta livre — Lona Itinerante

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Esportes e carreiras · Calendário e temporada.** Conceito de trabalho 22. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

Mostrar as disputas por inteiro no mundo tridimensional, desde a primeira prova local até o estágio avançado. Destacar uma decisão da equipe com efeito observável na disputa. Acompanhamento em tempo normal e aceleração são opções do gestor.

**Decisão do gestor.** Manter uma rivalidade popular ou formar uma dupla que renova o elenco?

## O que acontece em cena

Ensaios → montagem → espetáculo → turnê

- **Unidade contada** · espetáculo realizado.
- **Ação principal em 3D.** Acompanhar a apresentação em 3D, entradas, apoio na lona, troca de dupla e reação do árbitro. A direção do espetáculo vem da agenda do gestor.
- **Entorno vivo.** Caminhões descarregam treliças, técnicos montam iluminação e a chegada do público muda a circulação na praça e nas lanchonetes.
- **Ao selecionar.** Exibir cartaz, mapa da turnê e dupla mais recente em cada destino.

## Cenário para comparar duas decisões

Quatro artistas estão disponíveis. Uma dupla por apresentação. O público local já viu a formação principal nas duas últimas datas.

| Alternativa | Consequência |
|---|---|
| A | Repetir a dupla conhecida e financiar a viagem com a venda antecipada maior. |
| B | Formar dois pares inéditos, gastando horas de ensaio para renovar o programa. |

**O que registrar.** Creditar ingressos contabilizados ao fim do espetáculo. Cobrar viagem por deslocamento da caravana.

**Automação.** Sugerir escala por descanso, repertório local e tempo de montagem. Alternar a atração principal entre cidades.

**Falha e recuperação.** Uma pessoa não pode ensaiar e participar de outra apresentação na mesma faixa horária.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Inscrição → preparação → evento simulado → resultado → descanso.
3. Uma pessoa ou ativo ocupa uma atividade por vez. Conservar histórico por rodada, separar previsão de resultado e usar desempate estável.
4. Resolver apenas eventos com política válida e equipe elegível. Preservar a semente e o índice do próximo evento para impedir sorteios repetidos.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Ringue em um ginásio de bairro |
| Unidade | Casa de espetáculos com bastidores |
| Rede | Caravanas e arenas em circuito nacional |
| Escala final | Eventos internacionais com arquibancadas e equipes de produção próprias |

**Marco do cenário.** Apresentar dois programas distintos sem conflito de elenco abre uma segunda cidade na mesma semana.

**Expansão.** Duas caravanas que se encontram em grandes eventos. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com quatro artistas, duas apresentações simultâneas de dois são possíveis. Uma terceira aguarda mesmo com palco livre.
- **Indicador.** Medir lugares ocupados por programa inédito e carga de cada artista.
- **Cena de demonstração na fase correspondente.** O ringue é desmontado e reaparece lotado em outra cidade. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/wrestling.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-22) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
