# 43 · Estação ferroviária — Estação Central

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Transporte e logística · Rede e transporte.** Conceito de trabalho 43. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Alugar o corredor a lojas ou ampliar a passagem de passageiros em horário de pico?

## O que acontece em cena

Chegada → plataforma → conexão → saída

- **Unidade contada** · passageiro que atinge uma conexão.
- **Ação principal em 3D.** O trem freia, alinha portas e libera passageiros. A agente orienta a troca, uma pessoa com mala atravessa e o condutor aguarda o fechamento. O corredor ganha largura ao remover o quiosque.
- **Entorno vivo.** Ônibus alimentadores, táxis, pedestres de passagem e entregas abastecem o terminal. As lojas próximas recebem passageiros que perderam uma conexão.
- **Ao selecionar.** Exibir dois trens, a passagem comprimida e os segundos restantes até o fechamento. Marcar passageiros que perderiam o trem.

## Cenário para comparar duas decisões

Desembarcam 120 pessoas no mesmo instante. A passagem libera 20 por minuto e o próximo trem fecha após 4 min, incluindo quem cruzar no quarto minuto.

| Alternativa | Consequência |
|---|---|
| A | Manter o quiosque que paga aluguel. Oitenta passageiros atravessam e quarenta perdem a conexão. |
| B | Remover o quiosque e abrir mais dez passagens por minuto. Cento e vinte seguem a tempo com menor aluguel. |

**O que registrar.** Creditar uma passagem por viagem paga e aluguel por janela de locação. Transferência interna não gera nova tarifa.

**Automação.** Desviar por plataforma quando a capacidade até o fechamento for menor que os passageiros em trânsito.

**Falha e recuperação.** Portão fechado impede embarque. Transferir atrasados à próxima composição sem nova cobrança de entrada.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Origem → espera por rota → em trânsito → transferência → destino.
3. Reservar vaga, veículo e trecho. Incluir o tempo de fila no cálculo da chegada. Se houver escala, transferir o mesmo identificador entre nós.
4. Processar chegadas antes de liberar nova partida elegível. Persistir posição, próximo trecho e horário previsto. Recalcular a rota somente se a anterior ficar inviável.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Plataforma suburbana com passarela simples |
| Unidade | Estação com duas linhas e comércio |
| Rede | Centro ferroviário com ligações metropolitanas |
| Escala final | Rede internacional de grandes terminais e estações locais |

**Marco do cenário.** Concluir uma conexão com todos os 120 viajantes a tempo abre o encontro simultâneo de duas linhas.

**Expansão.** Linhas de subúrbio integradas a terminais expressos. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com largura 20, transportar 80 em 4 min. Com largura 30, transportar 120. Em ambos, total de embarcados e pendentes é 120.
- **Indicador.** Por mil viagens elegíveis, calcular conexões perdidas. Mostrar também o aluguel sacrificado.
- **Cena de demonstração na fase correspondente.** Dois trens chegam juntos e a estação esvazia antes da próxima composição. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/densha.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-43) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
