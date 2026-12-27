# 47 · Fazenda turística — Fazenda de Portas Abertas

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Produção e natureza · Território e cobertura.** Conceito de trabalho 47. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Colher cedo para vender no mercado ou reservar a área para visitantes da semana?

## O que acontece em cena

Plantio → colheita → visita → venda direta

- **Unidade contada** · visita a um talhão pronto.
- **Ação principal em 3D.** A guia leva a família ao canteiro reservado, o produtor colhe na área vizinha e o vendedor pesa a cesta. A colheita altera o terreno e a oferta visível.
- **Entorno vivo.** Vans de visitantes e tratores usam acessos distintos, o mercado da vila recebe remessas e a estação de trem muda o tamanho dos grupos.
- **Ao selecionar.** Mostrar data de maturação e destino reservado sobre cada talhão. Destacar as incompatibilidades no mapa.

## Cenário para comparar duas decisões

Quatro canteiros estão maduros. Uma excursão precisa de dois e a feira pede três. Cada canteiro atende só um destino hoje.

| Alternativa | Consequência |
|---|---|
| A | Colher três para a feira e reagendar a excursão, com um canteiro ainda disponível. |
| B | Preservar dois para os visitantes e entregar só dois à feira. |

**O que registrar.** Receber por remessa aceita ou ingresso de visita. Separar os canteiros já colhidos do estoque disponível para turismo.

**Automação.** Bloquear a colheita automática nos lotes reservados a passeios e reabrir após a visita registrada.

**Falha e recuperação.** Uma excursão cancelada libera o canteiro. Não antecipar venda de um lote que ainda não amadureceu.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Mapa → implantação → cálculo de acesso → alocação → cobertura medida.
3. Construir o conjunto de locais alcançáveis. Atribuir cada demanda no máximo uma vez, respeitando capacidade. Não somar áreas que se sobrepõem.
4. Recalcular a cobertura a cada obra ou interdição. Preservar as decisões de zoneamento existentes e o tempo restante de obras em andamento.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Canteiro de flores com acesso a visitantes |
| Unidade | Fazenda com loja e trilhas |
| Rede | Propriedades com calendário de colheita e passeios |
| Escala final | Circuito regional de turismo agrícola conectado a mercados urbanos |

**Marco do cenário.** Cumprir uma excursão e uma entrega em lotes distintos abre uma rota com a fazenda vizinha.

**Expansão.** Roteiro rural com calendário de colheitas. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com quatro canteiros maduros e dois reservados, apenas dois entram na remessa. Nunca registrar cinco usos simultâneos.
- **Indicador.** Somar resultado líquido das visitas e das vendas por hectare usado, separando receita futura.
- **Cena de demonstração na fase correspondente.** Um campo floresce em faixas durante o passeio do primeiro grupo. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/bokujou.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-47) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
