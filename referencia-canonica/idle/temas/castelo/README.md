# 17 · Castelo e defesa de território — Fortaleza de Plantão

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Fantasia e exploração · Território e cobertura.** Conceito de trabalho 17. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Proteger a entrada principal ou abrir uma rota falsa que gasta energia da fortaleza?

## O que acontece em cena

Recrutamento → guarda → incursão simulada → reparo

- **Unidade contada** · incursão resolvida pelo sistema.
- **Ação principal em 3D.** Uma sentinela sinaliza a aproximação, o operador move a ponte e a coluna muda o caminho diante da barreira. A equipe de reparo chega após a onda.
- **Entorno vivo.** Moradores recolhem mercadorias, carroças aguardam a liberação do portão e o bairro protegido mantém trabalhadores nos fornos e armazéns.
- **Ao selecionar.** Mostrar o caminho previsto e a reserva de energia de cada portão. Marcar os pontos que ficarão sem guarda.

## Cenário para comparar duas decisões

Uma muralha possui dois portões e 6 pontos de energia. A defesa principal custa 4 e a rota falsa custa 3.

| Alternativa | Consequência |
|---|---|
| A | Fortalecer o portão mais usado e deixar 2 pontos para reparo. |
| B | Desviar o fluxo com uma rota falsa e reservar 3 para a segunda passagem. |

**O que registrar.** Conceder verba de defesa no encerramento da onda. Debitar reparos por trecho uma vez.

**Automação.** Priorizar o trecho mais desgastado dentro da reserva e alternar sentinelas quando estiverem cansadas.

**Falha e recuperação.** Se faltar energia, manter o último trecho seguro e suspender a expansão até o próximo ciclo.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Mapa → implantação → cálculo de acesso → alocação → cobertura medida.
3. Construir o conjunto de locais alcançáveis. Atribuir cada demanda no máximo uma vez, respeitando capacidade. Não somar áreas que se sobrepõem.
4. Recalcular a cobertura a cada obra ou interdição. Preservar as decisões de zoneamento existentes e o tempo restante de obras em andamento.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Portão remendado e casa de guarda |
| Unidade | Fortaleza com corredores móveis e alojamentos |
| Rede | Cidadela com oficinas e rotas de abastecimento |
| Escala final | Sistema de fortalezas que compartilha guarnições e energia |

**Marco do cenário.** Passar duas ondas dentro da reserva abre um segundo andar com alimentação compartilhada.

**Expansão.** Andares com defesas que compartilham energia. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com energia 6, uma defesa de 4 impede ativar a rota de 3 na mesma onda. O painel mostra falta de 1.
- **Indicador.** Somar custo de reparo por onda e tempo de recuperação de cada portão.
- **Cena de demonstração na fase correspondente.** Um corredor muda de posição e desvia a coluna invasora. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/demoncastle.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-17) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
