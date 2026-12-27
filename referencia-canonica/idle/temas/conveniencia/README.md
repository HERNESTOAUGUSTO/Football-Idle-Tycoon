# 33 · Loja de conveniência — Esquina das 24 Horas

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Comércio e restauração · Estoque e validade.** Conceito de trabalho 33. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Dar espaço a refeições no almoço ou manter o estoque do turno noturno?

## O que acontece em cena

Recebimento → prateleira → compra → reposição

- **Unidade contada** · compra atendida por faixa horária.
- **Ação principal em 3D.** A reposição troca a exposição, o cliente escolhe a unidade e a operadora fecha a venda. Os pacotes reservados ficam em local diferente dos que podem ser comprados.
- **Entorno vivo.** Caminhões chegam fora do pico, trabalhadores do turno noturno entram por outra rua e a fila de táxis cresce depois do último ônibus.
- **Ao selecionar.** Exibir uma prateleira com faixas por turno e pedidos confirmados ainda sem produto.

## Cenário para comparar duas decisões

Uma gôndola comporta dez unidades. Há oito pedidos de almoço e quatro noturnos. A reposição só ocorre no dia seguinte.

| Alternativa | Consequência |
|---|---|
| A | Destinar oito ao almoço. Aceitar falta de duas unidades à noite. |
| B | Reservar quatro para a noite. Ofertar seis no almoço e medir quantos compradores aceitam substitutos. |

**O que registrar.** Cobrar a unidade vendida no caixa. Lançar compra de estoque no recebimento. Separar demanda perdida de gasto real.

**Automação.** Reposicionar o estoque por previsão horária, preservando pedidos confirmados do turno seguinte.

**Falha e recuperação.** Estoque reservado não pode ser vendido por outra fila. Antes de descartar, verificar validade lote a lote.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Entrada → disponível → reservado → utilizado ou liberado → baixa.
3. Identificar origem, quantidade, validade e destino. Subtrair reservas do saldo livre. Registrar perdas separadamente do consumo produtivo.
4. Avançar até o primeiro vencimento, esgotamento ou reabastecimento. Recalcular o que é produzível em cada intervalo, inclusive a interrupção por falta de insumo.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Janela de venda com uma prateleira |
| Unidade | Loja de esquina com depósito |
| Rede | Lojas em postos e estações conectadas |
| Escala final | Rede urbana de conveniência com centros de distribuição noturnos |

**Marco do cenário.** Encerrar almoço e noite sem vender reservas alheias abre uma reposição entre turnos.

**Expansão.** Rede de pontos com armazém compartilhado. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com dez unidades e doze pedidos sem reposição ou substitutos, faltam duas entregas em qualquer das divisões.
- **Indicador.** Medir rupturas por turno e vencimentos para evitar transferir o problema de horário.
- **Cena de demonstração na fase correspondente.** A mesma prateleira muda do café da manhã para o turno da madrugada. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/convenience.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-33) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
