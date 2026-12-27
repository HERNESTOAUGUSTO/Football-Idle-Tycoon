# 06 · Biblioteca e empréstimos — Acervo em Movimento

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Educação e criação · Rede e transporte.** Conceito de trabalho 06. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Manter exemplares raros na sede ou enviá-los a bairros com lista de espera?

## O que acontece em cena

Devolução → triagem → reserva → empréstimo

- **Unidade contada** · reserva retirada e devolvida.
- **Ação principal em 3D.** O leitor devolve o volume, a bibliotecária o separa por bairro e o condutor o encaixa na prateleira da van. A câmera reencontra o mesmo código na filial.
- **Entorno vivo.** Ônibus passam junto à praça, a escola vizinha termina as aulas e um grupo segue para o auditório sem entrar na fila de livros.
- **Ao selecionar.** Exibir estante, veículo e prateleira de retirada com o mesmo código de exemplar.

## Cenário para comparar duas decisões

Três exemplares na sede. Há duas reservas locais e quatro no bairro. A van leva dois exemplares por viagem.

| Alternativa | Consequência |
|---|---|
| A | Proteger as reservas locais e enviar um livro. Um assento de carga fica ocioso. |
| B | Enviar dois livros. Atender o bairro mais cedo e renegociar uma reserva local antes do embarque. |

**O que registrar.** Usar orçamento cultural por período e registrar circulação. O empréstimo não consome o exemplar nem cobra do leitor.

**Automação.** Distribuir exemplares livres pela reserva mais antiga respeitando os compromissos já confirmados.

**Falha e recuperação.** Livro em trânsito fica indisponível para empréstimo e para novo despacho até a chegada.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Origem → espera por rota → em trânsito → transferência → destino.
3. Reservar vaga, veículo e trecho. Incluir o tempo de fila no cálculo da chegada. Se houver escala, transferir o mesmo identificador entre nós.
4. Processar chegadas antes de liberar nova partida elegível. Persistir posição, próximo trecho e horário previsto. Recalcular a rota somente se a anterior ficar inviável.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Carrinho de livros no centro comunitário |
| Unidade | Biblioteca com leitura e devolução separadas |
| Rede | Filiais com depósitos e biblioteca itinerante |
| Escala final | Sistema metropolitano de acervo e memória |

**Marco do cenário.** Concluir uma ida, uma retirada e uma devolução sem livro duplicado libera uma parada intermediária.

**Expansão.** Bibliotecas itinerantes com rotas noturnas. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com duas reservas locais confirmadas e sem remarcação, só um exemplar viaja. Permanecem três pedidos no bairro.
- **Indicador.** Medir mediana da espera por título e a reserva aberta mais antiga. Acompanhar bairros sem atendimento.
- **Cena de demonstração na fase correspondente.** O mapa ilumina os bairros por onde passou o mesmo livro. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://threejsassets.com/packs/library) · [Ficha editorial e procedência](../../catalogo/README.md#tema-06) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
