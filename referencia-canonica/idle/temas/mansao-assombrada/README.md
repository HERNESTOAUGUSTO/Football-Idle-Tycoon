# 07 · Mansão assombrada — Pensão do Além

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Lazer e hospedagem · Reservas e ocupação.** Conceito de trabalho 07. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Cultivar um quarto assustador ou dar descanso ao fantasma que atrai visitantes?

## O que acontece em cena

Relatos → preparação → visita → restauração

- **Unidade contada** · grupo que completa uma visita.
- **Ação principal em 3D.** O guia interrompe o grupo quando uma cadeira se desloca, o zelador abre a rota silenciosa e uma hóspede observa a sala pela fresta. A entidade reage ao ruído.
- **Entorno vivo.** Uma carruagem aguarda sob a marquise, moradores atravessam a rua sob a chuva e janelas da vizinhança se apagam em horários distintos.
- **Ao selecionar.** Mostrar um relógio de sossego na porta. Uma rota alternativa acende conforme o contrato do morador.

## Cenário para comparar duas decisões

Uma sala tem 3 pontos de sossego. Cada visita consome 2 e uma pausa devolve 1. Dois grupos chegam juntos.

| Alternativa | Consequência |
|---|---|
| A | Abrir a sala principal e enviar o próximo grupo à galeria alternativa. A atração perde destaque no segundo passeio. |
| B | Aguardar uma pausa entre grupos. A mesma sala atende ambos com espera maior. |

**O que registrar.** Fechar o ingresso quando o grupo concluir o passeio. Restituir o valor de um passeio interrompido se já pago.

**Automação.** Redirecionar visitas quando a sala tiver menos de 2 pontos. Reabrir após recuperação e saída do grupo anterior.

**Falha e recuperação.** Não vender ingresso da sala bloqueada. Oferecer rota alternativa ou reagendamento.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Pedido → reserva → ocupação → preparação → livre.
3. Tratar o início como incluso e o fim como exclusivo. Alocar todos os recursos exigidos de uma vez. Incluir limpeza e montagem como ocupação adicional.
4. Expirar reservas vencidas antes de distribuir vagas. Devolver a disponibilidade apenas depois da preparação, preservando o histórico de uso.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Um cômodo de visita em casarão antigo |
| Unidade | Pensão com alas de temperamentos diferentes |
| Rede | Casas conectadas por jardins e passagens |
| Escala final | Roteiro noturno entre cidades históricas |

**Marco do cenário.** Completar dois grupos com descanso válido libera uma sessão com duas alas de ritmos distintos.

**Expansão.** Mansões com pactos incompatíveis. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Partindo de 3, uma visita deixa 1. A segunda não entra até a pausa levar o saldo a 2. Ao sair, o saldo é zero.
- **Indicador.** Contar visitas completas sem expulsão e tempo de espera pelo salão principal.
- **Cena de demonstração na fase correspondente.** Uma poltrona anda sozinha e os hóspedes trocam de quarto. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://threejsassets.com/packs/haunted-parlour) · [Ficha editorial e procedência](../../catalogo/README.md#tema-07) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
