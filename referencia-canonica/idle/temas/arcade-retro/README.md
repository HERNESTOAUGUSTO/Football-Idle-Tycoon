# 02 · Oficina de arcade retrô — Segunda Ficha

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Comércio e restauração · Estoque e validade.** Conceito de trabalho 02. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Guardar a máquina rara para exposição ou colocá-la em uso e gastar peças?

## O que acontece em cena

Compra de máquinas → conserto → aluguel por sessão

- **Unidade contada** · hora de uso de um gabinete.
- **Ação principal em 3D.** Enquadrar o técnico removendo o painel, a aprendiz trazendo a peça e a dupla de visitantes se sentando quando as duas máquinas acendem.
- **Entorno vivo.** Uma van retira equipamentos na rua comercial, um vizinho abre a loja de discos e estudantes seguem ao ponto. A descarga ocupa uma vaga de curta permanência.
- **Ao selecionar.** Exibir quadro elétrico e bancadas de reparo. Distinguir máquina em uso, desligada e aguardando componente.

## Cenário para comparar duas decisões

Quatro gabinetes, uma placa de reposição e duas máquinas paradas. A rara gera 8 por hora, a comum gera 5 e completa uma dupla.

| Alternativa | Consequência |
|---|---|
| A | Recuperar a rara para atrair colecionadores. Aceitar maior desgaste e deixar a dupla incompleta. |
| B | Completar a dupla. Desbloquear sessões em pares e manter a rara no acervo. |

**O que registrar.** Liquidar o aluguel quando o tempo de jogo contratado acabar. Descontar peças no momento da troca.

**Automação.** Trocar a máquina em uso após quatro horas se houver substituta compatível. Guardar a última placa para o tipo escolhido.

**Falha e recuperação.** Sem placa compatível, separar para diagnóstico e impedir agendamento no equipamento parado.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Entrada → disponível → reservado → utilizado ou liberado → baixa.
3. Identificar origem, quantidade, validade e destino. Subtrair reservas do saldo livre. Registrar perdas separadamente do consumo produtivo.
4. Avançar até o primeiro vencimento, esgotamento ou reabastecimento. Recalcular o que é produzível em cada intervalo, inclusive a interrupção por falta de insumo.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Um gabinete usado na garagem |
| Unidade | Oficina com vitrine e bancada de solda |
| Rede | Salões com depósito de peças e assistência móvel |
| Escala final | Rede de preservação com museu de máquinas raras |

**Marco do cenário.** Restaurar a primeira dupla funcional libera contratos de manutenção com prazo.

**Expansão.** Oficina que atende outros salões. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com duas solicitações simultâneas e uma placa, só uma máquina volta ao salão. O estoque final é zero.
- **Indicador.** Dividir horas operacionais pelas peças usadas. Exibir também as horas paradas e o valor histórico preservado.
- **Cena de demonstração na fase correspondente.** Uma fileira inteira de gabinetes apagados volta a acender. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://threejsassets.com/packs/arcade) · [Ficha editorial e procedência](../../catalogo/README.md#tema-02) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
