# 13 · Vila de aventureiros — Porto dos Viajantes

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Fantasia e exploração · Reservas e ocupação.** Conceito de trabalho 13. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Reduzir o preço da pousada para atrair iniciantes ou reservar camas para expedições longas?

## O que acontece em cena

Chegada → hospedagem → expedição → comércio

- **Unidade contada** · grupo hospedado e abastecido.
- **Ação principal em 3D.** Ver a viajante entregar a bagagem, o estalajadeiro preparar a cama e o ajudante prender os mantimentos na montaria. O grupo sai junto só depois de pronto.
- **Entorno vivo.** Carroças cruzam a ponte, habitantes negociam no mercado e guardas trocam de posto mesmo sem novos hóspedes.
- **Ao selecionar.** Pintar o calendário de camas com o emblema de cada grupo e informar a primeira noite que não cabe.

## Cenário para comparar duas decisões

Seis camas estão livres. Um grupo longo pede quatro por duas noites e dois grupos pequenos pedem três cada por uma noite.

| Alternativa | Consequência |
|---|---|
| A | Reservar quatro camas para a expedição. Ficam duas livres, insuficientes para outro grupo inteiro. |
| B | Aceitar os dois grupos pequenos. Liberar todas as camas pela manhã e perder o contrato longo. |

**O que registrar.** Fechar diária na saída e registrar provisões quando retiradas. Diferenciar hóspedes de visitantes do mercado.

**Automação.** Combinar camas e provisões antes de aceitar o grupo. Manter a reserva até o limite de chegada.

**Falha e recuperação.** Um grupo indivisível aguarda se faltar uma cama ou uma ração. Liberar as duas reservas ao cancelar.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Pedido → reserva → ocupação → preparação → livre.
3. Tratar o início como incluso e o fim como exclusivo. Alocar todos os recursos exigidos de uma vez. Incluir limpeza e montagem como ocupação adicional.
4. Expirar reservas vencidas antes de distribuir vagas. Devolver a disponibilidade apenas depois da preparação, preservando o histórico de uso.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Pouso na beira de uma estrada de terra |
| Unidade | Estalagem com estábulo e cozinha |
| Rede | Vila com oficinas de viagem, hospedagem e muralhas |
| Escala final | Cadeia de cidades em desertos, serras e portos |

**Marco do cenário.** Completar uma hospedagem de duas noites e abastecer a expedição libera uma rota que exige reserva de retorno.

**Expansão.** Rede de entrepostos em biomas diferentes. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Seis camas e duas reservas de três ocupam a pousada. A chegada de um grupo de quatro não cria vagas negativas.
- **Indicador.** Medir grupos que retornam abastecidos e noites de cama ociosa.
- **Cena de demonstração na fase correspondente.** Um povoado vazio acende ao receber a caravana inteira. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/bouken2.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-13) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
