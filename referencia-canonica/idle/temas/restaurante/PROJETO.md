# Idle de restaurante · da barraca ao império gastronômico

[Resumo do tema 45](README.md) · [Simulação numérica](simular.mjs) · [Variante de pizzaria](../../exemplos/PIZZARIA.md) · [Qualidade 3D](../../ACEITE-3D.md)

**Pedido de referência.** “Quero fazer um idle de restaurante.” O nome de trabalho é **Mesa de Domingo**. Construir um negócio que começa com uma barraca de cachorro-quente na calçada, ganha um salão, se transforma em rede e chega a um império gastronômico em várias cidades. O jogador decide como o serviço funciona. Os personagens executam os pedidos automaticamente.

A progressão física da barraca à rede e o mundo vivo em 3D são diretrizes. Tempos, preços, personagens, quantidades e nomes abaixo são hipóteses de protótipo. Valores em moedas fictícias. Não há chamada de compra real.

## 1. O que deve estar na tela ao abrir

O carrinho ocupa um trecho de calçada ao lado de uma praça. Um atendente ergue a tampa, um cliente aguarda perto do balcão e outro chega do ponto de ônibus. Um veículo de abastecimento para no recuo. As lojas vizinhas funcionam, uma ciclista procura vaga e pedestres desviam da fila. A rua segue em movimento mesmo quando ninguém compra.

A câmera começa a uma altura em que é possível ver a fila, as mãos do atendente, os pães restantes e a área de descarga. Ao selecionar a caixa, o jogador vê “2 pães · próxima entrega em 40 s”. Pode antecipar uma viagem ou esperar. Ao selecionar a fila, vê o tempo do pedido mais antigo e a próxima saída prevista. Fechar preserva câmera e seleção. Não abrir o jogo em um painel de indicadores.

### Primeiro minuto determinístico

**Configuração de teste B.** Caixa 20. Dois kits no carrinho. Cada kit já contém os ingredientes de um cachorro-quente. O estoque inicial está pago. Cada venda vale 6. Uma pessoa atende um pedido em 15 segundos. Quatro pedidos entram no tempo zero para expor a fila. O fornecedor está a caminho com dois kits pré-pagos para o segundo 40. Não há custo fixo neste teste isolado.

| Instante | Se esperar | Se pagar 3 para adiantar a entrega ao segundo 25 |
|---|---|---|
| 0 s | Iniciar B1. Um kit livre e três pedidos na fila. | Mesmo início. Caixa cai para 17. |
| 15 s | Entregar B1 e iniciar B2 com o último kit. | Igual. |
| 25 s | B2 em andamento. | Descarregar os dois kits. |
| 30 s | Entregar B2. Sem estoque, o posto aguarda. | Entregar B2, iniciar B3 e conservar um kit livre. |
| 40 s | Descarregar e iniciar B3. | Não gerar outra entrega. É a mesma viagem antecipada. |
| 45 s | B3 em preparo. | Entregar B3 e iniciar B4. |
| 55 s | Entregar B3 e iniciar B4. | B4 em preparo. |
| 60 s | Três entregas, B4 em curso, caixa 38. | Quatro entregas, caixa 41. |
| 70 s | Quatro entregas e caixa 44. | Quatro entregas e caixa 41. |

A escolha importa porque adiantar o caminhão ganha tempo e custa dinheiro. Se a meta for atender todos antes do ônibus partir aos 60 s, adiantar é melhor. Se não houver prazo ou perda por espera, aguardar preserva 3 moedas. Estes objetivos devem aparecer antes da decisão. A história do primeiro turno não exige acertar um botão em tempo real. O gestor pode pausar.

**Prova em 3D.** A van chega uma vez. A caixa sai do veículo, o atendente alcança o kit, o lanche é montado e o cliente o leva. Quando a entrega atrasa, o atendente sinaliza falta e a fila continua visível. Não produzir um lanche sem kit. A transferência de estoque ocorre ao concluir a descarga, sem duplicação ao mudar a câmera.

## 2. Passar ao salão sem perder a barraca

Na primeira prova de campanha, concluir quatro entregas corretas e reservar 10 para operação. Oferecer aluguel inicial de 30. Tanto 41 quanto 44 cobrem o aluguel e a reserva. A barraca vira o ponto de retirada ou continua como filial de rua. O jogador pode voltar a ela. Instalar a cozinha revela duas bancadas, um passe de expedição e mesas alcançáveis pelos garçons. A fachada cresce sobre o quarteirão já conhecido.

O aluguel inclui os utensílios, o pessoal inicial e os primeiros insumos da cozinha em quantidade suficiente para o tutorial. A contabilidade dos ingredientes passa a ser por comanda iniciada. Repor os kits da barraca usa o estoque próprio dela. Manter os dois livros separados e adicionar uma transferência entre unidades apenas quando houver uma remessa identificada.

### O que é uma comanda

- **Mesa** é um recurso físico do salão que pode estar livre, reservada, ocupada ou em limpeza.
- **Comanda** é o pedido de um grupo, com identificador próprio. Contém dois pratos no primeiro cenário. Cada prato tem duração, bancada e horário de início. O volume de vendas usa comandas completas.
- **Passe** é a bancada onde os pratos prontos aguardam a expedição conjunta. Uma comanda pronta deve ter lugar no passe ou permanecer retida na origem.
- **Sincronia** é a diferença entre o último e o primeiro prato prontos. Uma mesa conta como sincronizada quando essa diferença é de até 5 segundos, inclusive.
- **Entrega** conclui a comanda quando os dois pratos chegam ao grupo. Um único lançamento de 12 é feito. Cada comanda iniciada usa 2 moedas em insumos. Debitar 10 de operação por minuto simulado completo no salão. Caminhada, limpeza e espera ocupam tempo real da simulação quando habilitadas.

### Teste S · dois pratos, uma mesa e uma única venda

Para isolar a coordenação, use uma mesa, uma bancada rápida, uma lenta, passe livre e deslocamento de teste zero. O modo de jogo normal tem distância, garçom e transferência visível. A tolerância de sincronização usa os horários de preparo, separados dos horários de entrega.

| Regra | Prato lento | Prato rápido | Diferença | Resultado no segundo 30 |
|---|---|---|---:|---|
| Começar tudo junto | 0–30 s | 0–10 s | 20 s | Uma venda, zero mesas sincronizadas |
| Coordenar a saída | 0–30 s | 20–30 s | 0 s | Uma venda, uma mesa sincronizada |

Se a bancada rápida estiver ocupada até o segundo 26, o segundo prato termina no 36. O primeiro espera seis segundos. A mesa fica fora da meta. O sistema pode, antes de iniciar o prato longo, prever o conflito, atrasar sua partida ou sugerir um menu alternativo. Nunca modificar o horário de conclusão de um prato já servido.

**Como repetir a conta.** Com 20 moedas de teste, uma comanda iniciada deixa 18. No segundo 29, ainda não há venda. No 30, a entrega em condição isolada leva a 30. No 60, sem mais pedidos, o custo fixo deixa 20. Reabrir no segundo 30 e reenviar a conclusão não aumenta o saldo.

### Simular a cozinha

1. Ao aceitar uma comanda, validar mesa, disponibilidade de insumos e autorização do preço. Enfileirar sem debitar até começar a produção. Ao iniciar o primeiro prato, registrar o custo uma vez.
2. Reservar intervalos separados em cada bancada. Para saída coordenada, calcular o primeiro instante em que cada bancada termina o trabalho. Usar o maior como alvo e calcular para trás os inícios compatíveis. Se a janela estiver ocupada, avançar o alvo e verificar de novo.
3. Em cada conclusão, mover o prato ao passe ou marcar a bancada bloqueada. Se faltar um prato, aguardar. Quando ambos estiverem prontos, reservar o garçom e uma rota até a mesa.
4. Ao entregar, registrar uma venda por comanda e o indicador de sincronia. O grupo termina a refeição, sai e libera a mesa para limpeza. A mesa só aceita outro grupo após essa limpeza.
5. Ativar a política de saída coordenada depois de três mesas sincronizadas. O jogador pode pausar a regra, definir tolerância e simular o efeito da próxima decisão. Manter a produção básica automática desde o primeiro pedido.

## 3. Escolhas que sustentam a carreira

| Fase | O que muda no espaço | Escolha obrigatória de design | O que delegar | Evidência |
|---|---|---|---|---|
| Barraca de cachorro-quente | Calçada, carrinho, fornecedor, ponto e fila | Pagar por entrega antes da partida do ônibus ou economizar | Repor kits quando a fila exceder o estoque confirmado | A escassez para o posto. A van só entrega uma vez. |
| Restaurante de bairro | Cozinha, salão, passe, retirada, banheiros e área de serviço | Menu fixo com giro rápido ou encomendas que usam duas bancadas e favorecem retorno | Sincronizar pratos, revezar garçons e limpar mesas | Dois pratos chegam juntos sem duplicar o pagamento. |
| Rede regional | Central, duas filiais, estoque, doca e veículos rastreáveis | Concentrar produção e pagar frete ou finalizar localmente e tolerar ociosidade | Distribuir lotes por validade, demanda e capacidade | Cada lote pertence a um veículo ou depósito por vez. |
| Império gastronômico | Cidades de arquitetura e ritmo distintos, mercados, frota e sedes próprias | Adaptar o cardápio aos hábitos locais ou preservar o ganho de escala | Delegar operação local sob metas de qualidade, orçamento e autonomia | Uma filial pode prosperar enquanto outra tem falta de insumo explicável. |

**Primeiro conflito entre filiais.** A central tem 12 caixas e dois destinos que pedem oito cada. Uma viagem permite levar seis caixas por veículo, com dois veículos disponíveis. Enviar seis para cada uma deixa dois pedidos pendentes por filial. Se optar por enviar oito à primeira, serão necessárias duas viagens ou outro veículo. Não produzir quatro caixas extras. A visão da rua mostra o mesmo veículo que saiu da central.

**Objetivo de longo prazo proposto.** Manter por três turnos cobertura de todas as filiais, taxa de sincronia de pelo menos 90%, nenhuma entrega duplicada e saldo operacional positivo. Exibir pedidos não atendidos e desistências para impedir que recusar pedidos difíceis pareça uma melhoria. Os limites devem ser calibrados com testes de jogadores.

## 4. Interface dentro do mundo

| Alvo selecionado | Informação curta | Ação e resultado visível |
|---|---|---|
| Caixa de pães | Reservados, livres, chegada do fornecedor | Antecipar a mesma viagem altera trajeto e horário |
| Mesa | Quantos pratos faltam, tempo de espera e garçom | Trocar prioridade antes do preparo e ver a ordem na cozinha |
| Bancada | Agenda e colisão com próxima retirada | Reprogramar pratos ainda não iniciados |
| Veículo | Origem, destino, conteúdo, retorno estimado | Desviar carga ainda não entregue quando a outra unidade precisar |
| Fachada | Demanda local e reserva após aluguel | Alugar, reformar ou manter o posto atual. A planta muda de verdade. |

A vista principal é o salão ou a rua em 3D. Relatórios de margem e estoque podem ser abertos em detalhe. Ao fechar, retomar câmera e seleção. O jogo não exige arrastar ingredientes, acertar o tempo da chapa ou resolver quebra-cabeças.

## 5. Salvamento e teste

Salvar comando, valor confirmado, lote reservado, mesa, pratos, tempos restantes, rota, garçom, estado do fornecedor, agenda, câmera, contador do custo fixo e chaves de pagamento. Após ausência, processar as políticas autorizadas. Uma decisão de expansão sem autorização fica pendente. As filiais independentes continuam a funcionar. Ver [persistência](../../PERSISTENCIA.md).

Na raiz, execute `node idle/temas/restaurante/simular.mjs`. O ensaio verifica B e S, atraso, saldo, recuperação no meio do processo e crédito único. Ele não desenha a cidade nem prova que o jogo está pronto. A taxa linear do exemplo da [calculadora](../../ECONOMIA.md) é outro ensaio e não deve ser somada ao caixa destes cenários.

**Aprovação visual.** Demonstrar a operação da barraca, a cozinha com as duas bancadas, uma entrega entre filiais e uma cidade avançada. Em cada fase, mostrar pessoas 3D, arquitetura utilizável, veículos com origem e destino, entorno ativo e a decisão mudando o trabalho em cena. Aplicar [V01–V10](../../ACEITE-3D.md).
