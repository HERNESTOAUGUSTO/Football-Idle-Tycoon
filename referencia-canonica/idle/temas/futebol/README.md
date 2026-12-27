# 10 · Clube de futebol — Da Várzea à Diretoria

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Esportes e carreiras · Calendário e temporada.** Conceito de trabalho 10. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Partida completa desde a várzea.** Jogadores, bola, árbitros, banco e torcida atuam em 3D até a competição internacional. Placar e reações são derivados dos eventos. [Projeto de futebol, passe de teste e critérios F01 a F08](PROJETO.md).

**Decisão do gestor.** Vender a promessa para pagar o centro de treino ou mantê-la para a disputa regional?

## O que acontece em cena

Base → elenco → temporada → reinvestimento

- **Unidade contada** · temporada de um elenco.
- **Ação principal em 3D.** Assistir ao jogo inteiro. O meia observa a corrida do ponta, passa, o lateral fecha o corredor e o goleiro ajusta a posição. Reservas, arbitragem e torcidas reagem à mesma jogada.
- **Entorno vivo.** O vendedor empurra um carrinho no bairro e jogadores chegam a pé. Em finais, trens, ônibus de delegações, hotéis, portões e torcedores visitantes mudam o entorno antes e depois da partida.
- **Ao selecionar.** Mostrar linha do tempo de contratos, minutos jogados e custo por posição descoberta.

## Cenário para comparar duas decisões

A base tem um titular promissor. O clube dispõe de 30 e precisa de 80 para o centro de treino. Uma proposta líquida de 50 vence hoje.

| Alternativa | Consequência |
|---|---|
| A | Aceitar a proposta e abrir o centro. Reescalar a equipe sem o atleta vendido. |
| B | Manter o atleta, disputar a próxima rodada e adiar a obra até haver caixa. |

**O que registrar.** Reconhecer bilheteria ao encerrar a rodada e transferências na data efetiva. A folha vence mesmo fora de casa.

**Automação.** Distribuir minutos de treino e descanso conforme posição, disponibilidade e limite de folha definido pelo gestor.

**Falha e recuperação.** Atleta transferido sai da escala e do custo futuro na data efetiva. Preservar resultados de rodadas passadas.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Inscrição → preparação → evento simulado → resultado → descanso.
3. Uma pessoa ou ativo ocupa uma atividade por vez. Conservar histórico por rodada, separar previsão de resultado e usar desempate estável.
4. Resolver apenas eventos com política válida e equipe elegível. Preservar a semente e o índice do próximo evento para impedir sorteios repetidos.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Campo de várzea com linhas gastas, traves e público junto ao alambrado |
| Unidade | Clube municipal com vestiários, arquibancada e base |
| Rede | Centro de treino e estádio para a liga nacional |
| Escala final | Grandes estádios de arquitetura própria em competições internacionais |

**Marco do cenário.** Fechar uma rodada sem atleta duplicado e aprovar o orçamento da base libera empréstimos com data de retorno.

**Expansão.** Rede de clubes formadores com estilos distintos. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com proposta aceita uma única vez, o caixa sobe de 30 a 80 e a obra de 80 deixa zero. Reprocessar a negociação não cria receita.
- **Indicador.** Conferir minutos da base, cobertura por posição e orçamento salarial restante por rodada.
- **Cena de demonstração na fase correspondente.** Um atleta da primeira peneira volta para inaugurar a nova sede. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://fifam.miraheze.org/wiki/Main_Page) · [Fonte alternativa consultada](https://eaassets-a.akamaihd.net/eahelp/manuals/fifa-manager-14-manuals_PC.pdf#page=25) · [Ficha editorial e procedência](../../catalogo/README.md#tema-10) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
