# 36 · Restaurante de sushi com esteira — Esteira da Baía

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Alimentação · Rede e transporte.** Conceito de trabalho 36. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

O negócio começa na barraca de cachorro-quente. Use o [teste da barraca](../restaurante/PROJETO.md) e abra a especialização abaixo com o capital da primeira etapa. Mantenha o endereço original como ponto de retirada.

**Decisão do gestor.** Abastecer perto da entrada ou criar um ramal que leva pratos frescos ao fundo?

## O que acontece em cena

Preparo → circulação → consumo → retirada

- **Unidade contada** · prato retirado da esteira por uma mesa.
- **Ação principal em 3D.** Acompanhar um prato do preparo à esteira, o desvio pela junção e a retirada por uma cliente. O atendente recolhe o prato que completou a volta. A câmera não perde sua identidade.
- **Entorno vivo.** O mercado de peixe abre cedo, o veículo refrigerado chega à doca e os passageiros dos barcos atravessam a praça. O pico muda conforme o cais.
- **Ao selecionar.** Mostrar tempo de viagem acima dos pratos e uma marca no ponto em que a janela de qualidade expira.

## Cenário para comparar duas decisões

Uma volta leva 90 s e a regra de qualidade do jogo permite 60 s em circulação. A última mesa recebe o prato em 70 s e o ramal reduz 25 s.

| Alternativa | Consequência |
|---|---|
| A | Preparar mais unidades e atender as mesas próximas. O trajeto longo continua acima do limite. |
| B | Instalar o ramal. A mesa distante passa a receber em 45 s, com custo de espaço no salão. |

**O que registrar.** Cobrar por prato retirado, baixar ingredientes na produção e registrar separadamente o desperdício. Não vender de novo no retorno da esteira.

**Automação.** Reduzir o lote quando um prato voltar sem consumo. Desviar pedidos direcionados antes do limite de circulação.

**Falha e recuperação.** Retirar cada prato vencido uma vez. Um prato descartado não pode gerar venda nem reaparecer no início.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Origem → espera por rota → em trânsito → transferência → destino.
3. Reservar vaga, veículo e trecho. Incluir o tempo de fila no cálculo da chegada. Se houver escala, transferir o mesmo identificador entre nós.
4. Processar chegadas antes de liberar nova partida elegível. Persistir posição, próximo trecho e horário previsto. Recalcular a rota somente se a anterior ficar inviável.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Barraca de cachorro-quente em feira gastronômica |
| Unidade | Pequeno bar de sushi com esteira curta |
| Rede | Restaurantes especializados com ramais e cozinha central |
| Escala final | Rede em cidades portuárias com abastecimento e receitas locais |

**Marco do cenário.** Entregar um prato válido na mesa distante sem duplicar o pedido libera dois ramais com retirada por destino.

**Expansão.** Várias esteiras com cozinhas especializadas. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com percurso 70 e limite 60 o prato não chega válido. Com ramal de 25 a retirada ocorre no segundo 45 e há um único pagamento.
- **Indicador.** Dividir pratos retirados dentro da primeira volta e do limite de qualidade pelo total produzido.
- **Cena de demonstração na fase correspondente.** Uma bifurcação entrega o último prato à mesa mais distante. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/osushi.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-36) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
