# 53 · Confeitaria — Vitrine de Açúcar

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Alimentação · Lotes e preparação.** Conceito de trabalho 53. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Decisão do gestor.** Usar o forno para encomendas garantidas ou reservar espaço para uma receita experimental?

## O que acontece em cena

Receita → fornada → acabamento → venda

- **Unidade contada** · encomenda de doces entregue.
- **Ação principal em 3D.** A confeiteira coloca formas na assadeira, o auxiliar retira a fornada e a atendente fecha a caixa do cliente. A ocupação do forno corresponde aos pedidos.
- **Entorno vivo.** Ciclistas recolhem encomendas, uma van traz insumos e o movimento da escola vizinha esvazia a vitrine em outro horário.
- **Ao selecionar.** Exibir forno, bandejas, relógio de retirada e espaço que vai sobrar no lote.

## Cenário para comparar duas decisões

Um forno comporta seis formas. A fornada leva 20 min e mudar temperatura leva 10. Há nove pedidos do mesmo tipo para os próximos 40 min.

| Alternativa | Consequência |
|---|---|
| A | Fazer duas fornadas sem mudar a temperatura. Entregar os nove no prazo com três espaços livres no segundo lote. |
| B | Usar a segunda rodada para uma receita experimental em outra temperatura. Três pedidos passam do prazo. |

**O que registrar.** Receber o total da encomenda na retirada. Cobrar insumos por fornada e energia extra na troca de temperatura.

**Automação.** Agrupar por temperatura e prazo de retirada, protegendo a capacidade prometida antes de experimentar.

**Falha e recuperação.** Um bolo pronto não deve ocupar o forno depois de passar ao acabamento. Não vender o mesmo lote no balcão e por encomenda.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Pedido → agrupamento → preparação → processamento → separação → entrega.
3. Atribuir cada item a um lote. Travar a capacidade ao iniciar, considerar troca de configuração e registrar conclusão por item.
4. Liquidar os lotes prontos até o instante de retorno. Se um lote aguarda matéria-prima ou decisão, continuar as outras linhas.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Banca de doces com pequeno forno de apoio |
| Unidade | Confeitaria com vitrine e cozinha visível |
| Rede | Cozinha central e lojas de retirada |
| Escala final | Rede de confeitarias com especialidades por cidade |

**Marco do cenário.** Entregar as nove formas sem atraso libera encomendas com duas temperaturas.

**Expansão.** Cozinha central com vitrines de bairro. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Em 40 min sem troca, cabem duas fornadas. Com troca após a primeira, a segunda só termina aos 50 min.
- **Indicador.** Calcular margem por hora de forno contando as trocas de temperatura e as encomendas atrasadas.
- **Cena de demonstração na fase correspondente.** Uma única fornada se transforma em três coleções de doces. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Fonte do tema](https://kairosoft.net/game/appli/okashi.html) · [Ficha editorial e procedência](../../catalogo/README.md#tema-53) · [Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
