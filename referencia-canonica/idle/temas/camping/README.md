# 35 · Camping e trilhas — Clareira Reservada

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Lazer e hospedagem · Território e cobertura.** Conceito de trabalho 35. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Abrir terrenos perto do lago ou proteger uma área para a vegetação voltar?

## O que acontece em cena

Recepção → instalação → trilha → recuperação do terreno

- **Unidade contada** · diária de acampamento.
- **Ação principal em 3D.** A visitante descarrega o carro, a equipe monta uma barraca e o monitor desvia o grupo de uma clareira em recuperação. A trilha muda com a chuva.
- **Entorno vivo.** Vans de trilha, barcos, pequenos comércios e moradores da vila seguem sua atividade. Na noite, lanternas e fogueiras autorizadas alteram a iluminação.
- **Ao selecionar.** Mostrar mapa com lotação, desgaste e contagem até a reabertura de cada espaço.

## Cenário para comparar duas decisões

Oito clareiras recebem uma barraca cada. Três precisam de recuperação, seis grupos solicitam a noite e só cinco espaços estão liberados.

| Alternativa | Consequência |
|---|---|
| A | Reservar cinco e oferecer a data seguinte ao sexto grupo. |
| B | Transferir o sexto grupo para um parceiro com custo de transporte, protegendo a área em descanso. |

**O que registrar.** Reconhecer a diária cumprida e a comissão do parceiro na confirmação externa. Cobrar recuperação por clareira usada.

**Automação.** Dar preferência a áreas recuperadas há mais tempo e retirar da venda as que atingirem o limite de desgaste.

**Falha e recuperação.** Chuva prolonga o descanso sem cancelar as demais reservas do parque.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Mapa → implantação → cálculo de acesso → alocação → cobertura medida.
3. Construir o conjunto de locais alcançáveis. Atribuir cada demanda no máximo uma vez, respeitando capacidade. Não somar áreas que se sobrepõem.
4. Recalcular a cobertura a cada obra ou interdição. Preservar as decisões de zoneamento existentes e o tempo restante de obras em andamento.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Uma clareira e recepção em cabana |
| Unidade | Camping com caminhos, áreas de apoio e lago |
| Rede | Circuito de trilhas e propriedades parceiras |
| Escala final | Rede de parques com vilas de acesso e estações de transporte |

**Marco do cenário.** Reabrir uma clareira depois de um ciclo completo de recuperação libera uma trilha com limite diário próprio.

**Expansão.** Circuito de trilhas com reservas integradas. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Oito menos três permite cinco barracas. Uma sexta nunca deve usar área interditada. Após uma recuperação, uma nova reserva cabe.
- **Indicador.** Cruzar diárias concluídas com número de clareiras recuperadas e dias de interdição.
- **Cena de demonstração na fase correspondente.** Clareiras voltam a ficar verdes entre duas temporadas. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/camp.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-35) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
