# 14 · Estúdio de quadrinhos — Prazo de Capa

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Educação e criação · Projetos e dependências.** Conceito de trabalho 14. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Investir uma semana em pesquisa de campo ou adiantar a edição para criar folga?

## O que acontece em cena

Pesquisa → roteiro → desenho → publicação

- **Unidade contada** · edição finalizada.
- **Ação principal em 3D.** A câmera desce do esboço ao lápis em movimento. Uma assistente passa as páginas à edição e o revisor devolve uma folha marcada à mesa correta.
- **Entorno vivo.** O trem leva a equipe à pesquisa, a gráfica recebe papel e bancas da cidade trocam as capas após uma publicação.
- **Ao selecionar.** Usar uma mesa de páginas numeradas com selos de pesquisa, desenho e revisão. Mostrar a próxima data de impressão.

## Cenário para comparar duas decisões

Faltam quatro dias para a entrega de 12 páginas. O ateliê finaliza quatro por dia e ainda deseja pesquisar o cenário.

| Alternativa | Consequência |
|---|---|
| A | Dedicar um dia à pesquisa e três ao desenho. A série ganha uma referência nova e fica sem folga. |
| B | Desenhar desde o início e reservar o último dia para revisão e descanso. |

**O que registrar.** Receber por edição aceita. Custo de pesquisa reduz o caixa ao reservar a viagem.

**Automação.** Encaminhar páginas aprovadas ao acabamento por prazo. Avisar quando a folga cair abaixo de um dia.

**Falha e recuperação.** Uma revisão reabre a página sem duplicar sua contagem na edição.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Proposta → autorizada → execução → revisão → entrega.
3. Guardar trabalho restante por tarefa e dependências. Distribuir as horas exclusivas de cada pessoa entre os projetos. Revisões reabrem só o que precisa mudar.
4. Avançar até cada entrega ou falta de autorização. Distribuir horas restantes aos projetos elegíveis, sem adivinhar escolhas irreversíveis.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Prancheta ao lado da cama |
| Unidade | Ateliê compartilhado com mesa de luz |
| Rede | Redação, arquivo e gráfica |
| Escala final | Editora com séries simultâneas e feiras próprias |

**Marco do cenário.** Entregar a primeira edição com revisão válida abre uma edição dupla com equipe dividida.

**Expansão.** Revista com séries alternadas e volumes especiais. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com um dia de pesquisa e dois de produção, ficam quatro páginas pendentes. Só no quarto dia a edição pode fechar.
- **Indicador.** Contar edições no prazo sem hora extra e páginas refeitas após revisão.
- **Cena de demonstração na fase correspondente.** Páginas em branco se transformam numa banca cheia. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/manga_ippon.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-14) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
