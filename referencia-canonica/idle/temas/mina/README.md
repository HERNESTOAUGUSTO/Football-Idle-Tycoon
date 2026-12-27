# 24 · Mina e exploração de cavernas — Sob a Montanha

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Fantasia e exploração · Rede e transporte.** Conceito de trabalho 24. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Aprofundar um poço ou construir um elevador que elimina viagens longas?

## O que acontece em cena

Explorar → sustentar túneis → transportar → catalogar

- **Unidade contada** · carrinho de minério que alcança a superfície.
- **Ação principal em 3D.** O operador prende o vagão, a cabine sobe pelo poço e a recebedora pesa a carga na superfície. A câmera em corte mantém a continuidade do trajeto.
- **Entorno vivo.** Na boca da mina, ônibus de turno, caminhões e pessoal de manutenção alimentam o complexo. Luzes de casas e oficinas mudam com o dia.
- **Ao selecionar.** Mostrar corte vertical do poço com carrinhos em espera e lotação por andar.

## Cenário para comparar duas decisões

Uma equipe enche seis carrinhos por hora. O elevador transporta quatro. Há material para cavar mais fundo ou instalar uma gaiola extra.

| Alternativa | Consequência |
|---|---|
| A | Abrir uma jazida que rende mais por carrinho. A fila do elevador continua. |
| B | Elevar a saída para seis por hora. A equipe passa a limitar a produção. |

**O que registrar.** Receber o valor do minério apenas na entrega na superfície. Consumir manutenção do elevador por viagem.

**Automação.** Interromper a extração quando o depósito intermediário encher e despachar o elevador com lote mínimo ou prazo vencido.

**Falha e recuperação.** Se o elevador parar, conservar os carrinhos acumulados. Só registrar renda na entrega à superfície.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Origem → espera por rota → em trânsito → transferência → destino.
3. Reservar vaga, veículo e trecho. Incluir o tempo de fila no cálculo da chegada. Se houver escala, transferir o mesmo identificador entre nós.
4. Processar chegadas antes de liberar nova partida elegível. Persistir posição, próximo trecho e horário previsto. Recalcular a rota somente se a anterior ficar inviável.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Galeria rasa com guincho manual |
| Unidade | Poço com vagões e elevador |
| Rede | Níveis subterrâneos com equipes e entrepostos |
| Escala final | Complexo de minas ligado a cidades industriais e trens |

**Marco do cenário.** Esvaziar o depósito intermediário com a mina operante libera um segundo poço que disputa o elevador.

**Expansão.** Bases subterrâneas com vias de carga. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Em duas horas sem fila inicial, chegam 12 carrinhos e saem oito na configuração original. Restam quatro.
- **Indicador.** Medir minutos de transporte por descoberta e ocupação do depósito intermediário.
- **Cena de demonstração na fase correspondente.** O corte da montanha revela uma cidade sob a primeira mina. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/cave.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-24) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
