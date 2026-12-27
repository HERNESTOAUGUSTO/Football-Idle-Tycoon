# 20 · Cidade e empregos — Bairro de Chegada

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Cidades e território · Território e cobertura.** Conceito de trabalho 20. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Abrir novos lotes ou conectar moradores a empregos antes da próxima mudança?

## O que acontece em cena

Lotes → moradia → empregos → serviços

- **Unidade contada** · família com moradia e acesso ao trabalho.
- **Ação principal em 3D.** Seguir uma moradora saindo de casa, o motorista parando no ponto e o novo empregador abrindo a oficina. A alteração de zoneamento encurta um percurso real.
- **Entorno vivo.** Ciclistas, caminhões, pedestres e transporte coletivo disputam cruzamentos. Os horários de entrada e saída de escolas mudam os picos do bairro.
- **Ao selecionar.** Exibir moradias e empregos ligados por trajetos válidos. Mostrar quantos vínculos seriam rompidos por uma obra.

## Cenário para comparar duas decisões

Existem 40 empregos, 50 famílias e terreno para mais 20 casas ou 15 vagas de trabalho. Cada família pede uma vaga.

| Alternativa | Consequência |
|---|---|
| A | Construir as casas. Ampliar a base fiscal e elevar o déficit de empregos para 30 se todas forem ocupadas. |
| B | Criar 15 vagas de trabalho. Cobrir a população atual e sobrar capacidade para cinco famílias. |

**O que registrar.** Receber imposto por domicílio ocupado ao fechar o período. Cobrar manutenção de vias mesmo sem pedestres.

**Automação.** Liberar novos lotes somente se o número de empregos acessíveis alcançar a meta definida para o bairro.

**Falha e recuperação.** Uma vaga ocupada não atende outra família. Remover uma ponte obriga a recalcular as rotas de trabalho.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Mapa → implantação → cálculo de acesso → alocação → cobertura medida.
3. Construir o conjunto de locais alcançáveis. Atribuir cada demanda no máximo uma vez, respeitando capacidade. Não somar áreas que se sobrepõem.
4. Recalcular a cobertura a cada obra ou interdição. Preservar as decisões de zoneamento existentes e o tempo restante de obras em andamento.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Rua de casas junto a um ponto de ônibus |
| Unidade | Bairro com comércio e escola |
| Rede | Cidade com corredor de empregos e terminais |
| Escala final | Região metropolitana com municípios ligados por pontes e balsas |

**Marco do cenário.** Cobrir a procura das primeiras 50 famílias libera um novo bairro na outra margem.

**Expansão.** Cidades-satélite ligadas por balsas. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com 55 empregos acessíveis e 50 famílias, alocar 50 e deixar cinco livres. Sem a ponte, desconsiderar vagas inacessíveis.
- **Indicador.** Comparar tempo diário de deslocamento e famílias ainda sem vínculo.
- **Cena de demonstração na fase correspondente.** O engarrafamento some quando empregos se mudam para perto das casas. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/towns.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-20) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
