# 58 · Resgate aéreo insular — Resgate nas Nuvens

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Fantasia e exploração · Rede e transporte.** Conceito de trabalho 58. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Enviar o único dirigível rápido ou guardar cobertura para ilhas sem pista?

## O que acontece em cena

Chamado → escolha de base → deslocamento → acolhimento

- **Unidade contada** · chamado concluído com cobertura mantida.
- **Ação principal em 3D.** A coordenadora libera o veículo, o piloto decola e a equipe de destino prepara o recebimento. A rota fica visível em cena sem converter a transferência em teste de habilidade.
- **Entorno vivo.** Balsas, ônibus de ligação e veículos de serviço atendem as ilhas. Quando a pista fecha, famílias e fornecedores aguardam alternativas no terminal.
- **Ao selecionar.** Exibir alcance do último veículo disponível, previsão de retorno e bases que perdem cobertura com cada opção.

## Cenário para comparar duas decisões

Duas ilhas têm pista, uma só aceita dirigível. Há um avião e um dirigível. Uma ilha com pista acaba de chamar.

| Alternativa | Consequência |
|---|---|
| A | Enviar o avião mais lento e manter cobertura para a ilha sem pista. |
| B | Enviar o dirigível mais rápido, registrar a janela sem cobertura e deslocar uma reserva quando possível. |

**O que registrar.** Usar orçamento de cobertura por turno e descontar mobilização na saída. O sistema de metas acompanha a cobertura, sem bônus pela gravidade.

**Automação.** Despachar o veículo compatível que preserve cobertura mínima e tenha destino livre.

**Falha e recuperação.** Se o destino lotar, replanejar o trajeto. Um veículo em viagem não conta como reserva disponível.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Origem → espera por rota → em trânsito → transferência → destino.
3. Reservar vaga, veículo e trecho. Incluir o tempo de fila no cálculo da chegada. Se houver escala, transferir o mesmo identificador entre nós.
4. Processar chegadas antes de liberar nova partida elegível. Persistir posição, próximo trecho e horário previsto. Recalcular a rota somente se a anterior ficar inviável.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Base aérea pequena ao lado de um posto de atendimento |
| Unidade | Hangar com dois meios de transporte e sala de coordenação |
| Rede | Bases que cobrem um arquipélago |
| Escala final | Rede de resgate entre regiões com centros de acolhimento integrados |

**Marco do cenário.** Concluir uma transferência mantendo a ilha sem pista coberta libera um segundo ponto de apoio.

**Expansão.** Bases de apoio sustentadas por uma rede civil. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com avião em missão, ainda há um veículo compatível com a ilha sem pista. Com dirigível ocupado, a ilha fica sem veículo até o retorno.
- **Indicador.** Medir o maior intervalo sem cobertura por ilha e o prazo de chegada por chamado.
- **Cena de demonstração na fase correspondente.** Uma rota de emergência atravessa as nuvens e reconecta uma ilha. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Ficha editorial e procedência](../../catalogo/README.md#tema-58) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
