# 16 · Correio aéreo de dirigíveis — Correio das Nuvens

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Fantasia e exploração · Rede e transporte.** Conceito de trabalho 16. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Levar encomendas pesadas ou instalar uma cabine para viagens mais longas?

## O que acontece em cena

Carga → rota aérea → parada → entrega

- **Unidade contada** · remessa entregue dentro do prazo.
- **Ação principal em 3D.** O carteiro sela a bolsa, a estivadora a prende no porão e o comandante recolhe a amarra. A aeronave ganha altura com balanço coerente com o vento.
- **Entorno vivo.** Elevadores trazem moradores da cidade baixa, balsas carregam barris e embarcações menores permanecem atracadas quando a frente de vento chega.
- **Ao selecionar.** Mostrar manifesto de peso e mapa com raio de alcance antes e depois de instalar a cabine.

## Cenário para comparar duas decisões

Um dirigível suporta 100 kg. Uma cabine pesa 30 e permite a rota longa. Duas bolsas locais de 40 e uma distante de 25 aguardam.

| Alternativa | Consequência |
|---|---|
| A | Levar as duas bolsas locais sem cabine. A carga distante perde a partida de hoje. |
| B | Instalar a cabine e levar 40 kg locais e 25 distantes. Limitar a carga restante a 5 kg. |

**O que registrar.** Creditar frete por remessa recebida no destino. Cobrar energia da escala ao decolar.

**Automação.** Agrupar remessas por alcance e embarcar primeiro as de menor folga até o limite de peso.

**Falha e recuperação.** Uma remessa não cabe em duas viagens ativas. Se o clima fechar a rota, devolver ao depósito com o prazo original.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Origem → espera por rota → em trânsito → transferência → destino.
3. Reservar vaga, veículo e trecho. Incluir o tempo de fila no cálculo da chegada. Se houver escala, transferir o mesmo identificador entre nós.
4. Processar chegadas antes de liberar nova partida elegível. Persistir posição, próximo trecho e horário previsto. Recalcular a rota somente se a anterior ficar inviável.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Uma gôndola postal e um mastro em ilha habitada |
| Unidade | Dirigível com cabine e porão funcional |
| Rede | Rotas entre docas suspensas e oficinas de altitude |
| Escala final | Rede de portos aéreos com frotas para climas distintos |

**Marco do cenário.** Concluir a primeira entrega distante abre uma parada de reabastecimento em ilha sem armazém.

**Expansão.** Frota postal entre ilhas flutuantes. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Cabine de 30 e carga de 65 totalizam 95 kg. Recusar uma caixa extra de 6 e manter a reserva anterior.
- **Indicador.** Medir cartas no prazo por quilograma de carga e peso deixado em terra.
- **Cena de demonstração na fase correspondente.** Uma aeronave pequena vira uma agência postal voadora. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/airship.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-16) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
