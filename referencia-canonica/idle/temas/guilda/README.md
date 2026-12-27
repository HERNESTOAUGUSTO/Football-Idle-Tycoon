# 46 · Guilda de missões — Praça das Companhias

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Fantasia e exploração · Projetos e dependências.** Conceito de trabalho 46. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Mandar o primeiro grupo disponível ou aguardar um especialista para elevar a chance de sucesso?

## O que acontece em cena

Pedido → formação de grupo → missão → retorno

- **Unidade contada** · contrato entregue no prazo.
- **Ação principal em 3D.** O responsável prende o pedido no mural, o guia confere a rota e a tradutora se junta ao grupo que parte. Mostrar o percurso da expedição e o retorno dos mesmos integrantes.
- **Entorno vivo.** Montarias e carroças esperam fora do portão, comerciantes recebem viajantes e os sinos marcam trocas na equipe de guarda.
- **Ao selecionar.** Usar um quadro de missões que mostre vagas por habilidade e o momento limite de partida.

## Cenário para comparar duas decisões

Uma missão exige guia e tradutor. O tradutor chega no minuto 6. A viagem completa leva 12 min e o prazo é 20.

| Alternativa | Consequência |
|---|---|
| A | Partir agora para um serviço menor que usa apenas o guia. A missão maior fica sem equipe se o guia atrasar. |
| B | Esperar o tradutor e montar a dupla. Restam dois minutos de margem após a viagem. |

**O que registrar.** Receber o valor do contrato uma vez na volta registrada. Deduzir provisões na partida do grupo.

**Automação.** Formar equipes por competência e prazo, com reserva de uma única missão por pessoa em cada intervalo.

**Falha e recuperação.** Se a partida perder a janela, liberar as pessoas e renegociar o contrato sem conceder o prêmio.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Proposta → autorizada → execução → revisão → entrega.
3. Guardar trabalho restante por tarefa e dependências. Distribuir as horas exclusivas de cada pessoa entre os projetos. Revisões reabrem só o que precisa mudar.
4. Avançar até cada entrega ou falta de autorização. Distribuir horas restantes aos projetos elegíveis, sem adivinhar escolhas irreversíveis.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Mesa de contratos numa praça |
| Unidade | Sede da guilda com oficinas e dormitórios |
| Rede | Casas de missão entre cidades |
| Escala final | Confederação de equipes com rotas e expedições coordenadas |

**Marco do cenário.** Entregar um contrato que exige duas competências libera duas cidades disputando o mesmo tradutor.

**Expansão.** Guildas de cidades diferentes compartilham contratos. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Ao partir no minuto 6 a dupla volta no 18. Com chegada do tradutor no 9, a volta seria no 21 e deve ser marcada como tardia.
- **Indicador.** Dividir contratos no prazo pelos que venceram e informar horas de ausência dos especialistas.
- **Cena de demonstração na fase correspondente.** Grupos que chegaram separados se unem para reabrir a ponte da cidade. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/lobby.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-46) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
