# 55 · Oficina de restauração — Oficina de Memórias

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Comércio e restauração · Projetos e dependências.** Conceito de trabalho 55. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Preservar marcas de uso que contam a história ou devolver a função com uma peça nova?

## O que acontece em cena

Receber objeto → pesquisar procedência → restaurar → devolver

- **Unidade contada** · objeto devolvido com autorização.
- **Ação principal em 3D.** A câmera se aproxima da inscrição do rádio, a técnica reposiciona o ponteiro e o proprietário reconhece a peça. O assistente embala o mesmo objeto para devolução.
- **Entorno vivo.** O fornecedor estaciona uma bicicleta de carga, o vizinho abre o sebo e um furgão recolhe itens autorizados para exposição.
- **Ao selecionar.** Mostrar uma bancada com a peça original, autorização do dono e comparação do estado anterior e posterior.

## Cenário para comparar duas decisões

Uma bancada, quatro horas de turno e dois rádios. Um dono exige a inscrição original. Preservá-la leva três horas. Uma substituição leva uma.

| Alternativa | Consequência |
|---|---|
| A | Dedicar três horas ao item histórico e uma ao item sem restrição. Entregar os dois conforme os acordos. |
| B | Priorizar os serviços rápidos da fila e reservar outro turno para o item histórico se o dono concordar. |

**O que registrar.** Registrar orçamento aceito sem renda imediata. Creditar o serviço na devolução aprovada e lançar peça nova na utilização.

**Automação.** Encaminhar à bancada somente métodos autorizados, preservando uma janela para itens de procedência sensível.

**Falha e recuperação.** Uma peça irreversível exige autorização registrada. Em ausência, pausar só esse objeto e seguir com a fila elegível.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Proposta → autorizada → execução → revisão → entrega.
3. Guardar trabalho restante por tarefa e dependências. Distribuir as horas exclusivas de cada pessoa entre os projetos. Revisões reabrem só o que precisa mudar.
4. Avançar até cada entrega ou falta de autorização. Distribuir horas restantes aos projetos elegíveis, sem adivinhar escolhas irreversíveis.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Bancada de conserto em garagem de família |
| Unidade | Oficina com avaliação, acervo e retirada |
| Rede | Cooperativa de ateliês especializados |
| Escala final | Rede de restauração com exposições e oficinas em vários países |

**Marco do cenário.** Entregar dois objetos respeitando os pedidos dos donos libera um ateliê parceiro com outra especialidade.

**Expansão.** Cooperativa de ateliês e exposições da vizinhança. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com métodos aprovados de três e uma hora, duas devoluções cabem em quatro. Sem autorização do primeiro, concluir apenas a segunda.
- **Indicador.** Dividir encomendas aceitas na primeira entrega pelas devolvidas e mostrar quantas aguardam aprovação.
- **Cena de demonstração na fase correspondente.** Um rádio mudo volta a mover o ponteiro, com a inscrição da família preservada. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Ficha editorial e procedência](../../catalogo/README.md#tema-55) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
