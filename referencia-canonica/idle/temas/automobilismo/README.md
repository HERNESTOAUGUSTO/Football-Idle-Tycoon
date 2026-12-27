# 11 · Equipe de automobilismo — Janela de Boxes

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Esportes e carreiras · Calendário e temporada.** Conceito de trabalho 11. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

Mostrar as disputas por inteiro no mundo tridimensional, desde a primeira prova local até o estágio avançado. Destacar uma decisão da equipe com efeito observável na disputa. Acompanhamento em tempo normal e aceleração são opções do gestor.

**Decisão do gestor.** Usar o único box na parada prevista ou guardá-lo para uma virada do tempo?

## O que acontece em cena

Projeto → preparação → corrida simulada → revisão

- **Unidade contada** · prova simulada de dois carros.
- **Ação principal em 3D.** A câmera acompanha o carro em pista, a frenagem, a entrada no box e o trabalho dos mecânicos. O chefe libera a saída e o piloto retorna à disputa sem corte de resultado.
- **Entorno vivo.** Carretas descarregam peças, ônibus cruzam passarelas e o público se desloca nas arquibancadas. Ao chover, a concentração na área coberta aumenta.
- **Ao selecionar.** Exibir duas linhas de tempo sobre a mesma faixa de box. Destacar a sobreposição em segundos.

## Cenário para comparar duas decisões

Dois carros solicitam o mesmo box na volta 8. Um serviço ocupa 12 s. Os dois têm ritmos diferentes.

| Alternativa | Consequência |
|---|---|
| A | Priorizar o líder. O outro aguarda ou volta na passagem seguinte com desgaste maior. |
| B | Priorizar o carro mais afetado pela mudança de clima e conservar uma volta de margem para o líder. |

**O que registrar.** Receber prêmio e patrocínio ao homologar a prova. Descontar peças consumidas na parada.

**Automação.** Ordenar paradas por prazo de pneus e janela climática. Prever o tempo de espera antes de confirmar.

**Falha e recuperação.** Jamais reservar o mesmo box duas vezes no mesmo segundo. Recalcular se o carro desistir.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Inscrição → preparação → evento simulado → resultado → descanso.
3. Uma pessoa ou ativo ocupa uma atividade por vez. Conservar histórico por rodada, separar previsão de resultado e usar desempate estável.
4. Resolver apenas eventos com política válida e equipe elegível. Preservar a semente e o índice do próximo evento para impedir sorteios repetidos.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Garagem de uma equipe regional e pista curta |
| Unidade | Oficina de engenharia com dois carros |
| Rede | Autódromos nacionais com clima e pisos distintos |
| Escala final | Temporada internacional com logística de paddock e sedes próprias |

**Marco do cenário.** Concluir uma prova com dois carros e um único box libera uma corrida com clima variável.

**Expansão.** Segunda equipe dividindo engenharia e peças. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com duas entradas simultâneas e sem deslocamento, o segundo aguarda 12 s e a equipe libera o box no segundo 24.
- **Indicador.** Somar segundos de fila de box e separar a duração do serviço do tempo para alcançar o box.
- **Cena de demonstração na fase correspondente.** A chuva chega e dois carros trocam de posição durante a parada. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://motorsportmanagerpc.fandom.com/wiki/Motorsport_Manager_PC_Wiki) · [Fonte alternativa consultada](https://store.steampowered.com/app/415200/Motorsport_Manager/) · [Ficha editorial e procedência](../../catalogo/README.md#tema-11) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
