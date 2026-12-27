# 60 · Estufa orbital — Estufa de Órbita Baixa

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Produção e natureza · Estoque e validade.** Conceito de trabalho 60. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Usar a janela de sol para aumentar o oxigênio da estação ou amadurecer a safra da nave que parte hoje?

## O que acontece em cena

Captar luz → cultivar → colher → enviar

- **Unidade contada** · safra despachada em uma janela orbital.
- **Ação principal em 3D.** A botânica verifica as folhas, a técnica orienta o painel solar e o operador transfere a caixa à nave. O eclipse apaga a luz natural em sequência, preservando a iluminação de suporte.
- **Entorno vivo.** Trens internos percorrem os anéis, cargueiros buscam vagas e janelas das moradias mudam de cor e intensidade com a troca de turno.
- **Ao selecionar.** Sobrepor órbita, iluminação e previsão da bateria. Exibir a parcela reservada e o momento da próxima coleta.

## Cenário para comparar duas decisões

Há 100 unidades de energia até o eclipse. A reserva de ar exige 60. Duas culturas pedem 30 e 25 para chegar à maturidade.

| Alternativa | Consequência |
|---|---|
| A | Aplicar 30 na cultura de ciclo longo e guardar dez além da reserva. |
| B | Aplicar 25 na cultura de ciclo curto e levar 15 extras para o próximo ciclo de iluminação. |

**O que registrar.** Receber créditos pela carga aceita no transporte e tratar a energia como saldo físico separado. Produzir não liquida o contrato.

**Automação.** Proteger a reserva de ar e distribuir somente o excedente a canteiros com nave de coleta confirmada.

**Falha e recuperação.** Se a coleta atrasar, preservar a safra na fila e impedir duplicação do envio no retorno.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Entrada → disponível → reservado → utilizado ou liberado → baixa.
3. Identificar origem, quantidade, validade e destino. Subtrair reservas do saldo livre. Registrar perdas separadamente do consumo produtivo.
4. Avançar até o primeiro vencimento, esgotamento ou reabastecimento. Recalcular o que é produzível em cada intervalo, inclusive a interrupção por falta de insumo.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Módulo de cultivo com uma janela orbital |
| Unidade | Estufa pressurizada com doca |
| Rede | Estações com anéis de produção e bairros habitados |
| Escala final | Rede de cidades orbitais com ciclos solares e rotas complementares |

**Marco do cenário.** Completar um ciclo de sombra com a reserva intacta e uma carga aceita libera a segunda estação.

**Expansão.** Estações com ciclos orbitais complementares. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com 40 livres, não é possível atender 55 de demanda. A opção de 30 encerra com 70, a de 25 com 75 antes de consumir a reserva.
- **Indicador.** Contar entregas por ciclo que manteve a reserva e safras perdidas por partida.
- **Cena de demonstração na fase correspondente.** A sombra cruza o anel e as luzes de cultivo acendem setor por setor. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Ficha editorial e procedência](../../catalogo/README.md#tema-60) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
