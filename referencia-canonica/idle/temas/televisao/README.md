# 26 · Estúdio de televisão — Canal da Madrugada

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Educação e criação · Projetos e dependências.** Conceito de trabalho 26. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Dar o horário principal a uma estreia ou segurar o público de um programa antigo?

## O que acontece em cena

Pauta → gravação → edição → grade

- **Unidade contada** · programa pronto para exibição.
- **Ação principal em 3D.** O operador enquadra a apresentadora, a diretora sinaliza a troca e a equipe move o cenário físico durante o intervalo. Ver o programa em produção no lugar.
- **Entorno vivo.** Uma unidade móvel atravessa o centro, convidados chegam à portaria e trabalhadores da cidade assistem à transmissão em uma vitrine próxima.
- **Ao selecionar.** Mostrar uma grade de blocos com faixa de edição abaixo. Marcar o horário que ficaria vazio.

## Cenário para comparar duas decisões

Uma ilha de edição disponível por 60 min. A estreia precisa de 45 e o programa antigo de 30. A grade exige preencher os dois horários.

| Alternativa | Consequência |
|---|---|
| A | Finalizar a estreia e usar uma reprise do programa antigo. |
| B | Editar o programa antigo e estrear a produção nova no dia seguinte. |

**O que registrar.** Liquidar contratos de programação após exibição. Separar custos de gravação dos direitos de reprise.

**Automação.** Reservar edição por prazo de exibição. Se o material não ficar pronto, inserir reprise autorizada e avisar a direção.

**Falha e recuperação.** Reprise não deve gerar custo de produção integral nem ser contada como uma nova estreia.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Proposta → autorizada → execução → revisão → entrega.
3. Guardar trabalho restante por tarefa e dependências. Distribuir as horas exclusivas de cada pessoa entre os projetos. Revisões reabrem só o que precisa mudar.
4. Avançar até cada entrega ou falta de autorização. Distribuir horas restantes aos projetos elegíveis, sem adivinhar escolhas irreversíveis.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Estúdio comunitário em uma única sala |
| Unidade | Emissora com ilha de edição e dois cenários |
| Rede | Complexo com unidades móveis e plateia |
| Escala final | Rede de emissoras regionais que troca cenários e transmissões |

**Marco do cenário.** Preencher uma noite sem lacuna e com pelo menos uma estreia libera produção ao vivo com janela fixa.

**Expansão.** Canais regionais que dividem equipes e cenários. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Sem horas extras, 45 + 30 excede o limite em 15. Um programa novo e uma reprise devem ocupar a grade.
- **Indicador.** Dividir espectadores que continuam no programa seguinte pelos presentes no encerramento anterior.
- **Cena de demonstração na fase correspondente.** Três cenários mudam durante uma única transmissão simulada. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/television.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-26) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
