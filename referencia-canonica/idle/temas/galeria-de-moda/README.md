# 15 · Shopping de moda e ateliês — Galeria de Autores

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Comércio e restauração · Projetos e dependências.** Conceito de trabalho 15. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Ceder a vitrine ao ateliê mais vendido ou revelar um novo autor que atrai outro público?

## O que acontece em cena

Criação → pequena série → vitrine → encomenda

- **Unidade contada** · coleção lançada por um ateliê.
- **Ação principal em 3D.** A modelista ajusta a peça, o vitrinista a leva ao manequim e uma visitante atravessa a galeria para pedir a combinação. O tecido acompanha o movimento.
- **Entorno vivo.** Furgões levam rolos à doca, passageiros saem do metrô e os cafés da rua ganham público quando termina o desfile.
- **Ao selecionar.** Exibir a vitrine e as filas de costura das duas lojas no mesmo painel de reserva.

## Cenário para comparar duas decisões

A galeria tem um espaço nobre por semana. Duas lojas pedem a vitrine e compartilham um manequim de exposição.

| Alternativa | Consequência |
|---|---|
| A | Expor a coleção líder. Prever mais encomendas imediatas e maior fila de costura. |
| B | Dar espaço ao estreante. Medir quantos visitantes conhecem também o ateliê vizinho. |

**O que registrar.** Receber comissão quando a roupa é entregue e aluguel no fim do período. Excluir encomendas canceladas da comissão.

**Automação.** Alternar destaques por capacidade restante, perfil da semana e limite de semanas seguidas.

**Falha e recuperação.** Se uma coleção atrasar, devolver o espaço e redistribuir reservas sem cobrar duas locações.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Proposta → autorizada → execução → revisão → entrega.
3. Guardar trabalho restante por tarefa e dependências. Distribuir as horas exclusivas de cada pessoa entre os projetos. Revisões reabrem só o que precisa mudar.
4. Avançar até cada entrega ou falta de autorização. Distribuir horas restantes aos projetos elegíveis, sem adivinhar escolhas irreversíveis.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Cabideiro de uma estilista em loja coletiva |
| Unidade | Ateliê com provador e vitrine |
| Rede | Galeria com passarela e oficinas de corte |
| Escala final | Distritos de moda ligados a semanas de lançamento internacionais |

**Marco do cenário.** Alternar dois autores com encomendas entregues abre uma coleção em colaboração.

**Expansão.** Galerias com oficinas e desfiles compartilhados. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Com uma vitrine e duas reservas concorrentes, só uma coleção fica em destaque. A segunda permanece na agenda da próxima semana.
- **Indicador.** Contar compras em mais de um ateliê por visita e acompanhar encomendas em atraso.
- **Cena de demonstração na fase correspondente.** Peças produzidas em bairros diferentes formam um único desfile. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/fashion.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-15) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
