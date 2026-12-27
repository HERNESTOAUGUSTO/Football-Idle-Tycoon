# 48 · Fliperama e campeonatos — Liga dos Fliperamas

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Lazer e hospedagem · Reservas e ocupação.** Conceito de trabalho 48. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Reservar máquinas para um campeonato ou proteger as sessões de quem joga casualmente?

## O que acontece em cena

Assinatura → sessão → liga simulada → renovação

- **Unidade contada** · sessão em máquina disponível.
- **Ação principal em 3D.** Ver os participantes chegarem, se acomodarem e disputarem sessões simuladas. A organização separa máquinas por categoria e o público acompanha o resultado. O jogador continua como gestor.
- **Entorno vivo.** Vans de equipamentos usam o fundo da loja, pessoas saem do cinema vizinho e a praça recebe equipes após a final.
- **Ao selecionar.** Separar no mapa máquinas abertas, reservadas e em manutenção. Exibir o tempo até o próximo bloco casual.

## Cenário para comparar duas decisões

O salão tem oito máquinas e seis clientes por rodada. O torneio pede quatro máquinas por duas rodadas.

| Alternativa | Consequência |
|---|---|
| A | Entregar quatro ao campeonato. Restam quatro lugares por rodada e dois clientes casuais esperam. |
| B | Limitar o torneio a duas máquinas e estender a programação, preservando as seis vagas casuais. |

**O que registrar.** Receber por bloco de uso ou ingresso de liga. Uma máquina bloqueada pelo torneio não gera sessão casual.

**Automação.** Distribuir reservas por rodada, garantir uma cota casual e simular os confrontos de fundo.

**Falha e recuperação.** Máquina em manutenção sai das vagas antes da venda. Não exigir jogar uma partida de arcade para avançar.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Pedido → reserva → ocupação → preparação → livre.
3. Tratar o início como incluso e o fim como exclusivo. Alocar todos os recursos exigidos de uma vez. Incluir limpeza e montagem como ocupação adicional.
4. Expirar reservas vencidas antes de distribuir vagas. Devolver a disponibilidade apenas depois da preparação, preservando o histórico de uso.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Duas máquinas em galeria de bairro |
| Unidade | Salão com campeonato e área de treino |
| Rede | Liga municipal com equipes e calendário |
| Escala final | Rede de arenas de jogos em competições internacionais |

**Marco do cenário.** Encerrar um torneio respeitando a cota casual libera uma temporada entre dois salões.

**Expansão.** Liga entre bairros com equipes patrocinadas. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com oito máquinas e quatro comprometidas, só quatro casuais entram por rodada. Cancelar o torneio libera quatro vagas uma única vez.
- **Indicador.** Medir retorno dos clientes casuais após eventos e minutos de espera por sessão.
- **Cena de demonstração na fase correspondente.** Um placar local vira uma disputa ao vivo entre bairros. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/gamecenter.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-48) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
