# 39 · Clubes escolares e festival — Depois do Sinal

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Educação e criação · Projetos e dependências.** Conceito de trabalho 39. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Manter clubes pequenos e diversos ou unir grupos para financiar uma grande apresentação?

## O que acontece em cena

Interesses → oficinas → projetos → festival

- **Unidade contada** · projeto apresentado no festival.
- **Ação principal em 3D.** A estudante ajusta o cenário, o professor confere a agenda e integrantes de outro grupo entram depois da desmontagem. O festival acontece em cena.
- **Entorno vivo.** Ônibus escolares deixam o pátio, a equipe de som chega de furgão e famílias atravessam a praça para a apresentação.
- **Ao selecionar.** Mostrar calendário do palco com uma linha por clube e distinção entre ensaio conjunto e exclusivo.

## Cenário para comparar duas decisões

Três clubes querem dois ensaios cada. O palco está disponível por quatro blocos. Duas equipes aceitam ensaiar juntas.

| Alternativa | Consequência |
|---|---|
| A | Distribuir os quatro blocos individualmente por prazo. Uma turma procura espaço alternativo. |
| B | Fazer dois ensaios conjuntos e dois individuais para o clube restante. Coordenar a montagem compartilhada. |

**O que registrar.** Usar uma cota de palco por período. Registrar verba do festival por projeto apresentado, jamais por ensaio duplicado.

**Automação.** Agrupar clubes com equipamento e horários compatíveis, preservando a autoria de cada apresentação.

**Falha e recuperação.** Só compartilhar o palco se ambas as equipes aceitarem e houver espaço físico. Não contar ensaio cancelado.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Proposta → autorizada → execução → revisão → entrega.
3. Guardar trabalho restante por tarefa e dependências. Distribuir as horas exclusivas de cada pessoa entre os projetos. Revisões reabrem só o que precisa mudar.
4. Avançar até cada entrega ou falta de autorização. Distribuir horas restantes aos projetos elegíveis, sem adivinhar escolhas irreversíveis.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Clube após a aula em um pátio |
| Unidade | Escola com salas de ensaio e teatro |
| Rede | Centro cultural entre escolas |
| Escala final | Circuito de festivais estudantis com palcos em várias cidades |

**Marco do cenário.** Apresentar os projetos dos três clubes com a mesma quantidade de blocos libera um encontro entre escolas.

**Expansão.** Festival intercolegial com projetos compartilhados. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Duas equipes juntas em dois blocos completam quatro ensaios de clube. Restam dois blocos para a terceira.
- **Indicador.** Dividir alunos que apresentam projeto de interesse pelo total inscrito e informar desistências.
- **Cena de demonstração na fase correspondente.** O corredor vazio se transforma numa feira de invenções. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/pokegaku2.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-39) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
