# 08 · Cripta e masmorra — A Cripta Aberta

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Fantasia e exploração · Rede e transporte.** Conceito de trabalho 08. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Abrir um atalho rentável ou interditar o corredor para preservar os relevos?

## O que acontece em cena

Mapeamento → conservação → visita guiada

- **Unidade contada** · visita guiada concluída.
- **Ação principal em 3D.** O guia desvia os visitantes antes de uma barreira, uma conservadora examina o relevo e um auxiliar leva o suporte. A luz rasante revela o desgaste da pedra.
- **Entorno vivo.** Na superfície, carroças descarregam materiais junto ao mercado, peregrinos seguem até a capela e trabalhadores trocam de turno no acesso à cripta.
- **Ao selecionar.** Sobrepor tempo e desgaste ao traçado. Ao interditar uma passagem, mostrar a saída de cada grupo já dentro.

## Cenário para comparar duas decisões

O caminho curto leva 4 min e causa 3 pontos de desgaste. O longo leva 8 e causa 1. O turno libera 5 pontos antes da conservação.

| Alternativa | Consequência |
|---|---|
| A | Usar o atalho para um grupo urgente e conduzir os seguintes pela rota longa. |
| B | Preservar o atalho. Acomodar mais grupos no limite de desgaste se houver tempo de turno. |

**O que registrar.** Registrar ingresso ao concluir o circuito. Deduzir conservação ao fechar a obra.

**Automação.** Escolher a rota mais curta que preserve o limite e uma passagem de volta para cada grupo ativo.

**Falha e recuperação.** Antes de interditar um trecho, manter a saída dos grupos já dentro e suspender novas entradas.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Origem → espera por rota → em trânsito → transferência → destino.
3. Reservar vaga, veículo e trecho. Incluir o tempo de fila no cálculo da chegada. Se houver escala, transferir o mesmo identificador entre nós.
4. Processar chegadas antes de liberar nova partida elegível. Persistir posição, próximo trecho e horário previsto. Recalcular a rota somente se a anterior ficar inviável.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Entrada escavada ao lado de uma capela |
| Unidade | Galerias com passarelas e oficina de conservação |
| Rede | Circuitos entre colinas e vilas |
| Escala final | Rede de sítios históricos ligados por expedições |

**Marco do cenário.** Voltar com três grupos preservando a estrutura libera um corredor sazonal.

**Expansão.** Rede de criptas com escavação compartilhada. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com limite 5, o atalho seguido de dois trajetos longos consome 5. Um quarto grupo aguarda conservação.
- **Indicador.** Comparar receita por desgaste com grupos recusados e minutos de conservação.
- **Cena de demonstração na fase correspondente.** Um túnel oculto conecta duas alas que pareciam isoladas. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://threejsassets.com/packs/dungeon) · [Ficha editorial e procedência](../../catalogo/README.md#tema-08) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
