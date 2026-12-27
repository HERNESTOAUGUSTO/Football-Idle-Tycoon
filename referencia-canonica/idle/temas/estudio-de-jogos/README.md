# 12 · Estúdio de jogos — Estúdio de Quintal

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Educação e criação · Projetos e dependências.** Conceito de trabalho 12. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Manter uma série lucrativa ou ceder a equipe para testar um gênero novo?

## O que acontece em cena

Pesquisa → protótipo → produção → suporte

- **Unidade contada** · versão publicada e mantida.
- **Ação principal em 3D.** O artista exibe uma maquete, a equipe de teste experimenta a versão e a produtora direciona alguém ao suporte. O cenário das mesas reflete o projeto ativo.
- **Entorno vivo.** Entregas chegam de bicicleta, trabalhadores do prédio usam o elevador e ônibus trazem visitantes para o evento de lançamento.
- **Ao selecionar.** Separar no quadro as horas prometidas, ocupadas e restantes. Mostrar quem revisa a versão.

## Cenário para comparar duas decisões

Uma equipe dispõe de 40 horas. O jogo ativo exige 16 de suporte. Um protótipo pede 30 e a sequência pede 24.

| Alternativa | Consequência |
|---|---|
| A | Usar 24 na sequência e manter suporte completo. Não há tempo para experimentar outro gênero neste ciclo. |
| B | Usar as 24 disponíveis para validar o protótipo. Levar as seis restantes ao ciclo seguinte antes de publicar. |

**O que registrar.** Creditar licenças simuladas após a publicação e contabilizar horas de suporte enquanto houver jogadores ativos.

**Automação.** Separar horas de suporte antes de distribuir produção. Selecionar a especialidade compatível com cada tarefa.

**Falha e recuperação.** Bloquear lançamento sem revisão final. Não transferir a mesma hora de trabalho entre dois projetos.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Proposta → autorizada → execução → revisão → entrega.
3. Guardar trabalho restante por tarefa e dependências. Distribuir as horas exclusivas de cada pessoa entre os projetos. Revisões reabrem só o que precisa mudar.
4. Avançar até cada entrega ou falta de autorização. Distribuir horas restantes aos projetos elegíveis, sem adivinhar escolhas irreversíveis.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Dois computadores em uma garagem |
| Unidade | Estúdio com sala de teste e som |
| Rede | Equipes em edifícios com biblioteca de tecnologia |
| Escala final | Selo com estúdios e feiras em várias cidades |

**Marco do cenário.** Entregar uma versão e manter suporte por um ciclo libera o segundo projeto simultâneo.

**Expansão.** Selo editorial com equipes independentes. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Após reservar 16, o protótipo de 30 avança 24 e ainda deve seis horas. Não registrar receita de lançamento.
- **Indicador.** Comparar margem por versão descontando suporte e horas adiadas.
- **Cena de demonstração na fase correspondente.** Uma equipe de garagem ocupa um andar e lança dois projetos no mesmo dia. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/gamedev.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-12) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
