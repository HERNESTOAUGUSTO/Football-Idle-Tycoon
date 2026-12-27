# 42 · Clube de basquete — Quinteto da Rua

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Esportes e carreiras · Calendário e temporada.** Conceito de trabalho 42. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

Mostrar as disputas por inteiro no mundo tridimensional, desde a primeira prova local até o estágio avançado. Destacar uma decisão da equipe com efeito observável na disputa. Acompanhamento em tempo normal e aceleração são opções do gestor.

**Decisão do gestor.** Desenvolver um quinteto entrosado ou dar minutos aos reservas para resistir à temporada?

## O que acontece em cena

Seleção → treino → rodízio → campeonato

- **Unidade contada** · partida simulada.
- **Ação principal em 3D.** Ver a partida inteira em 3D. O armador quica, passa e corta, o defensor reage e o pivô disputa o rebote. Mostrar tabela, aro, rede, arbitragem e substituição conforme o placar real.
- **Entorno vivo.** Torcedores do bairro chegam a pé. Mais tarde, delegações desembarcam de ônibus, lojas do entorno recebem público e a estação absorve a saída.
- **Ao selecionar.** Mostrar cinco faixas de quadra e um banco com minutos disponíveis por posição.

## Cenário para comparar duas decisões

Cinco vagas durante um período de 10 min geram 50 minutos de participação. Dois titulares só podem jogar seis minutos cada.

| Alternativa | Consequência |
|---|---|
| A | Usar os dois até o limite e distribuir oito minutos ao banco. Os demais titulares jogam o período inteiro. |
| B | Reservar os dois por metade do período, cedendo dez minutos ao banco para ganhar experiência. |

**O que registrar.** Receber bilheteria ao homologar a partida e pagar contratos no período. Não converter minutos individuais em receita adicional.

**Automação.** Revezar atletas por posição e limite de minutos sem permitir mais de cinco na quadra.

**Falha e recuperação.** Se faltar reserva compatível, recalcular a escala e sinalizar o intervalo descoberto.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Inscrição → preparação → evento simulado → resultado → descanso.
3. Uma pessoa ou ativo ocupa uma atividade por vez. Conservar histórico por rodada, separar previsão de resultado e usar desempate estável.
4. Resolver apenas eventos com política válida e equipe elegível. Preservar a semente e o índice do próximo evento para impedir sorteios repetidos.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Quadra aberta com cesta e público no alambrado |
| Unidade | Ginásio municipal com banco e vestiário |
| Rede | Arena de liga nacional com centro de formação |
| Escala final | Campeonatos internacionais em arenas lotadas |

**Marco do cenário.** Completar uma partida com participação do banco e sem estourar limites abre duas rodadas no mesmo fim de semana.

**Expansão.** Liga regional com equipes de formação. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Três titulares de 10 e dois de 6 somam 42. Completar 8 com reservas. O total precisa fechar em 50.
- **Indicador.** Medir o saldo de pontos por minuto de participação dos reservas com amostra de minutos visível.
- **Cena de demonstração na fase correspondente.** A equipe reserva assume o último período e vira o placar. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/basket.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-42) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
