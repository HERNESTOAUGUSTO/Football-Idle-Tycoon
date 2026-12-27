# 23 · Capital histórica e festivais — Cidade dos Cortejos

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Cidades e território · Território e cobertura.** Conceito de trabalho 23. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Reservar a avenida para a procissão ou liberar entregas do mercado antes da festa?

## O que acontece em cena

Ofícios → abastecimento → festas → prestígio

- **Unidade contada** · dia de abastecimento e celebração.
- **Ação principal em 3D.** Uma comerciante recolhe a banca, o guia dá passagem e o cortejo ocupa a avenida. Ver as entregas desviarem pelas vias realmente livres.
- **Entorno vivo.** Carruagens, embarcações, carregadores e moradores atravessam mercados. As lanternas são acesas por setores e as lojas reabrem após a procissão.
- **Ao selecionar.** Mostrar um mapa por hora com ruas fechadas e entregas pendentes em cada portão.

## Cenário para comparar duas decisões

A avenida abre por seis horas. O cortejo usa duas e cada entrega de mercado ocupa uma. Cinco entregas aguardam.

| Alternativa | Consequência |
|---|---|
| A | Reservar as duas horas centrais do cortejo e transferir uma entrega para outra rua. |
| B | Priorizar as cinco entregas. Negociar um cortejo curto de uma hora com menos prestígio cultural. |

**O que registrar.** Usar imposto sobre entregas e apoio ao cortejo concluído. Reservar despesas da festa antes de licenciar as barracas.

**Automação.** Bloquear ruas conforme o calendário e mover entregas compatíveis para vielas livres.

**Falha e recuperação.** Não encaminhar carga pesada por uma viela estreita. Manter o pedido pendente com indicação do motivo.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Mapa → implantação → cálculo de acesso → alocação → cobertura medida.
3. Construir o conjunto de locais alcançáveis. Atribuir cada demanda no máximo uma vez, respeitando capacidade. Não somar áreas que se sobrepõem.
4. Recalcular a cobertura a cada obra ou interdição. Preservar as decisões de zoneamento existentes e o tempo restante de obras em andamento.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Portão de madeira, oficina e primeira rua de feira |
| Unidade | Bairro de artesãos com pátios |
| Rede | Capital com canais, pontes e distritos cerimoniais |
| Escala final | Conjunto de cidades históricas com calendários e estilos arquitetônicos próprios |

**Marco do cenário.** Cumprir a festa e abastecer o mercado por duas rotas libera outro distrito com calendário próprio.

**Expansão.** Distritos históricos com calendários próprios. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Em seis horas com duas bloqueadas, a avenida aceita quatro entregas de uma hora. A quinta usa outra rota ou fica pendente.
- **Indicador.** Contar entregas no prazo durante festas e público do cortejo.
- **Cena de demonstração na fase correspondente.** As ruas comerciais viram um cortejo de lanternas ao anoitecer. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/heiankyo.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-23) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
