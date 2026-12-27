# 25 · Cidade compacta de serviços — Cidade de Quinze Minutos

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Cidades e território · Território e cobertura.** Conceito de trabalho 25. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Preservar uma praça próxima ou concentrar serviços num prédio mais distante?

## O que acontece em cena

Moradia → necessidades → comércio → valorização

- **Unidade contada** · moradia coberta por serviço.
- **Ação principal em 3D.** Uma família percorre a calçada, uma pessoa com mobilidade reduzida usa a rampa e a funcionária recebe quem chegou ao serviço. A nova passagem altera o trajeto.
- **Entorno vivo.** Bicicletas, ônibus de linha e veículos de entrega atravessam cruzamentos. Moradores usam a praça mesmo quando nenhuma construção é selecionada.
- **Ao selecionar.** Usar quadras com rótulos de minutos a pé e vagas livres. Duas rotas para a mesma casa contam apenas uma cobertura.

## Cenário para comparar duas decisões

Três quadras reúnem 20, 30 e 50 moradores. Um centro atende as duas primeiras. A terceira depende de uma passagem ainda fechada.

| Alternativa | Consequência |
|---|---|
| A | Abrir a passagem, mantendo os equipamentos onde estão e consumindo um lote público. |
| B | Criar um segundo centro na terceira quadra, pagando operação maior e preservando o lote. |

**O que registrar.** Receber verba municipal periódica por moradores cobertos e pagar operação dos centros ativos.

**Automação.** Recalcular a cobertura pela rede caminhável quando um trecho mudar e destacar as áreas com maior espera.

**Falha e recuperação.** Contar moradores atendidos uma vez, mesmo quando há dois centros ao alcance. Tratar capacidade separadamente.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Mapa → implantação → cálculo de acesso → alocação → cobertura medida.
3. Construir o conjunto de locais alcançáveis. Atribuir cada demanda no máximo uma vez, respeitando capacidade. Não somar áreas que se sobrepõem.
4. Recalcular a cobertura a cada obra ou interdição. Preservar as decisões de zoneamento existentes e o tempo restante de obras em andamento.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Praça entre duas ruas residenciais |
| Unidade | Bairro com travessias acessíveis e serviços próximos |
| Rede | Distritos unidos por corredores verdes |
| Escala final | Rede de centralidades com usos mistos e transporte de integração |

**Marco do cenário.** Atender a terceira quadra por um período inteiro libera um grupo com necessidade de acesso diferenciada.

**Expansão.** Bairros densos com corredores verdes. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Se só as duas primeiras quadras tiverem acesso e houver vagas, cobertura é 50 de 100. Com a terceira conectada, chega a 100 de 100.
- **Indicador.** Dividir moradores com vaga e acesso em até 15 minutos pelo total de moradores.
- **Cena de demonstração na fase correspondente.** Círculos de acesso se encontram e cobrem o último quarteirão. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/miniature.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-25) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
