# 40 · Pousada termal — Pousada das Fontes

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Lazer e hospedagem · Estoque e validade.** Conceito de trabalho 40. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Concentrar a água quente em banhos exclusivos ou manter mais áreas comuns abertas?

## O que acontece em cena

Reserva → quarto → banho → limpeza

- **Unidade contada** · banho reservado e concluído.
- **Ação principal em 3D.** Ver a recepcionista entregar a chave, o hóspede de roupão atravessar o jardim e a equipe verificar a sala vazia após a sessão. Representar a ocupação preservando a privacidade.
- **Entorno vivo.** Bondes sobem a serra, fornecedores levam toalhas, moradores vendem artesanato e a neblina muda ao longo da encosta.
- **Ao selecionar.** Mostrar níveis da fonte e blocos de banho e limpeza por ala, com a reserva de água sobre a régua.

## Cenário para comparar duas decisões

A fonte entrega 60 unidades de água útil. Um banho privativo usa 20 e uma sessão comum usa 30 para quatro hóspedes.

| Alternativa | Consequência |
|---|---|
| A | Vender três horários privativos, atendendo três hóspedes por preço maior. |
| B | Abrir duas sessões comuns para até oito pessoas, liberando vagas para grupos. |

**O que registrar.** Receber a reserva após o uso. Descontar consumo de água pela sessão, independentemente de quantas pessoas compareceram.

**Automação.** Reservar água para os horários confirmados e liberar o excedente segundo a recuperação da fonte.

**Falha e recuperação.** Se a vazão cair, oferecer remarcação antes de confirmar novo banho. Não liberar água já reservada.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Entrada → disponível → reservado → utilizado ou liberado → baixa.
3. Identificar origem, quantidade, validade e destino. Subtrair reservas do saldo livre. Registrar perdas separadamente do consumo produtivo.
4. Avançar até o primeiro vencimento, esgotamento ou reabastecimento. Recalcular o que é produzível em cada intervalo, inclusive a interrupção por falta de insumo.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Uma fonte e hospedagem de família |
| Unidade | Pousada com jardins e salas de banho |
| Rede | Vila de águas termais conectada por bondes |
| Escala final | Rede de estâncias de montanha com fontes compartilhadas |

**Marco do cenário.** Atender uma sessão privada e uma comum sem falta de água libera uma segunda fonte com recuperação lenta.

**Expansão.** Vale de pousadas com reservatório comum. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Uma reserva privativa e uma comum consomem 50 e atendem até cinco pessoas. Dez unidades restantes não pagam outro horário.
- **Indicador.** Comparar pessoas atendidas por unidade de água, satisfação e receita líquida.
- **Cena de demonstração na fase correspondente.** A névoa sobe por terraços em sequência ao nascer do sol. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/onsen2.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-40) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
