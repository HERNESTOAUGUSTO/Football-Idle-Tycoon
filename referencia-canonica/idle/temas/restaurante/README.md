# 45 · Restaurante — Mesa de Domingo

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Alimentação · Fluxo de serviço.** Conceito de trabalho 45. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Comece com a barraca de cachorro-quente.** A primeira decisão é antecipar a reposição. Com quatro clientes, dois kits, preparo de 15 s e reposição aos 40 s, servir três até o segundo 60. Pagar 3 para antecipar a mesma reposição para o segundo 25 permite servir os quatro. O caso de duas bancadas abaixo entra quando o salão abrir. [Projeto detalhado](PROJETO.md) · [Teste executável](simular.mjs) · [Variante de pizzaria](../../exemplos/PIZZARIA.md).

**Decisão do gestor.** Oferecer menu fixo com giro alto ou pratos sob encomenda que fidelizam famílias?

## O que acontece em cena

Reserva → cozinha → serviço → retorno

- **Unidade contada** · mesa de dois pratos servida por completo.
- **Ação principal em 3D.** Acompanhar a montagem do cachorro-quente, a entrega na mão e o retorno do troco. No salão, ver o cozinheiro montar os dois pratos e o garçom levar ambos à mesma mesa.
- **Entorno vivo.** Pedestres chegam do ponto de ônibus, clientes deixam a fila para comer na praça e um furgão repõe os pães. Nas filiais, caminhões ocupam docas e a vida da rua muda por turno.
- **Ao selecionar.** Mostrar mesa, duas bancadas, horários previstos e passe. Marcar o primeiro prato pronto e contar a diferença até o segundo.

## Cenário para comparar duas decisões

Uma mesa pede um prato de 30 s e outro de 10 s em bancadas distintas. A tolerância é de 5 s entre pratos prontos. O passe aguarda os dois.

| Alternativa | Consequência |
|---|---|
| A | Iniciar os dois juntos. O primeiro termina em 10 s e espera 20. Há uma entrega, com falha de sincronia. |
| B | Iniciar o mais longo agora e o rápido no segundo 20. Ambos terminam no segundo 30 e a mesa conta como sincronizada. |

**O que registrar.** Liquidar 12 moedas por mesa completa. Debitar 2 de ingredientes no início da comanda e 10 de custo por minuto completo de operação. A sincronização mede qualidade sem venda extra.

**Automação.** Agendar cada prato para terminar junto do mais demorado, respeitando as reservas de bancada. Recalcular antes de iniciar se houver atraso.

**Falha e recuperação.** Uma mesa gera um único crédito mesmo se a segunda conclusão ou o comando de servir chegar duas vezes.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Entrada → fila → posto ocupado → conferência → saída.
3. Registrar a hora de entrada e de início em cada fila. Liberar o posto ao concluir. Em saídas que exigem várias partes, esperar a última antes de liquidar.
4. No retorno, concluir primeiro o trabalho já em execução. Se a fila seguinte encher, preservar o item pronto no posto até surgir uma vaga.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Barraca de cachorro-quente em uma calçada movimentada |
| Unidade | Restaurante de bairro com salão, duas bancadas e passe |
| Rede | Filiais com cozinha central, depósito e frota própria |
| Escala final | Império gastronômico com cidades, marcas, fornecedores e restaurantes de estilos locais |

**Marco do cenário.** Servir três mesas sincronizadas sem cobrança duplicada libera a regra de coordenação automática. A unidade seguinte compartilha a bancada rápida com a retirada.

**Expansão.** Casas de cozinha regional com compras coletivas. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** No segundo 29, nenhuma mesa entregue. No 30, uma entrega em ambos os casos. A opção B soma uma mesa sincronizada e A soma zero.
- **Indicador.** Dividir mesas servidas com diferença de até 5 s pelo total servido. Mostrar pedidos ainda abertos ao lado.
- **Cena de demonstração na fase correspondente.** Uma mesa de doze pessoas recebe todos os pratos juntos. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/restaurant.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-45) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
