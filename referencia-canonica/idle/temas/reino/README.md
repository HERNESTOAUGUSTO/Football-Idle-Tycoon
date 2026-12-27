# 18 · Fundação de reino — Reinos da Maré

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Fantasia e exploração · Território e cobertura.** Conceito de trabalho 18. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Destinar os mestres à reconstrução do cais ou ao treinamento de aprendizes?

## O que acontece em cena

Povoamento → ofícios → produção → comércio

- **Unidade contada** · dia de abastecimento de uma vila.
- **Ação principal em 3D.** O aprendiz tenta uma junta de madeira, a mestra confere o encaixe e o carpinteiro fixa o último trecho do cais. Um barco ocupa a vaga liberada.
- **Entorno vivo.** Barqueiros ajustam amarras à maré, carroças entregam madeira e o mercado vizinho recebe os primeiros visitantes após a conexão.
- **Ao selecionar.** Mostrar o cais em construção e cada mestre com sua única atividade da manhã.

## Cenário para comparar duas decisões

Dois mestres podem reconstruir o cais em três dias. Cada mestre também pode formar um aprendiz em dois dias.

| Alternativa | Consequência |
|---|---|
| A | Colocar os dois no cais e retomar o comércio no terceiro dia. |
| B | Separar um mentor e um construtor. Aceitar obra mais lenta para aumentar a equipe depois. |

**O que registrar.** Receber tributo no encerramento do dia e tarifa no desembarque. Obra incompleta não gera receita portuária.

**Automação.** Priorizar os ofícios que atendem estoques abaixo de dois dias, mantendo a turma de aprendizes alocada.

**Falha e recuperação.** Mestre que está ensinando não produz simultaneamente. Aprendiz só entra na escala depois da formação.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Mapa → implantação → cálculo de acesso → alocação → cobertura medida.
3. Construir o conjunto de locais alcançáveis. Atribuir cada demanda no máximo uma vez, respeitando capacidade. Não somar áreas que se sobrepõem.
4. Recalcular a cobertura a cada obra ou interdição. Preservar as decisões de zoneamento existentes e o tempo restante de obras em andamento.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Barracão de pescadores e cais danificado |
| Unidade | Aldeia com escola de ofícios |
| Rede | Reino com portos, mercados e estradas |
| Escala final | Confederação de cidades costeiras com leis e indústrias locais |

**Marco do cenário.** Concluir o cais e formar um aprendiz abre um acordo de abastecimento com outra vila.

**Expansão.** Confederação com leis locais e portos comuns. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** O cais custa seis dias de trabalho individual. Com um único construtor, após dois dias restam quatro dias de trabalho.
- **Indicador.** Calcular dias de estoque de cada vila e listar a menor autonomia da rede.
- **Cena de demonstração na fase correspondente.** A maré baixa revela o caminho entre dois reinos. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/kingdom.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-18) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
