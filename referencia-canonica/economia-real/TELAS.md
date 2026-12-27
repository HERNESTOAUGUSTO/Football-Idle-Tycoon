# Onde aparecem dinheiro, incentivos e interrupções

[Visão geral](README.md) · [Inventário](INVENTARIO.md) · [Crítica de ritmo](RITMO.md) · [Abrir o mapa local](mapa.html)

Este documento descreve o que foi possível ver na orientação horizontal do Google Play Games para Windows durante o estudo encerrado. A referência dos desenhos é uma captura reduzida de 640 × 360 com barra do aplicativo no alto e na lateral esquerda. As posições são relativas. Elas mudavam com o painel, o estado da missão e a animação. Não servem como coordenadas de automação nem como molde visual do nosso jogo.

## 1. Mapa de gestão

![Esquema do mapa com indicadores, ofertas, comandos, temporizador e faixa na base](mapa-referencia.svg)

| Região | O que vi | Ação e impacto possível |
|---|---|---|
| A · Alto à esquerda | Saldo comum, gemas, energia e taxa por minuto em uma segunda linha | Mistura de recursos da operação com recursos conversíveis. O mesmo espaço fica sob pressão quando aparece a chamada de 10 de energia. |
| B · Alto central | Apoio temporário da abertura ou contagem de intervalo, comando de parada e indicação de recompensa | O centro superior alterna orientação de progresso e publicidade. O número zero foi visto enquanto um setor ainda estava aberto. |
| C · Alto à direita | XP, reputação e moral | Indicadores da gestão. Não há preço confirmado nessa faixa. |
| D · Borda esquerda | Emergência, remover anúncios, gerente e kit gratuito. Configurações mais abaixo. | Atalho operacional e atalhos comerciais compartilham a coluna. O kit foi seguido de tela sem saída em uma tentativa. |
| E · Borda direita | Ônibus, reforço, símbolo de dinheiro, carrinho de loja, gerentes, escritório e tarefas | O conjunto variou durante a partida. Os dois primeiros abriram convites a vídeo. O símbolo de dinheiro não teve efeito identificado com segurança. |
| F · Centro do mapa | Recepção, setores, estacionamento, personagens, heliponto e veículos | Tocar perto de pessoas podia abrir um detalhe individual no lugar do setor. Tocar no helicóptero apresentou um investidor com oferta de vídeo. |
| G · Rodapé central | Faixa azul com X à direita | O conteúdo parecia vazio em observações feitas. O X levou à oferta premium em uma ocasião. Não classificar como impressão de banner paga sem evidência. |
| H · Abaixo à direita | Ícone de informação e ×2 | O ×2 apresentou duração, chamada de vídeo e sequência de cinco marcos. |

**Ordem de leitura para uma IA.** Primeiro identifique o que o jogador pretendia fazer. Depois registre se o controle era parte da cena, da interface de gestão, de uma oferta ou de uma sobreposição automática. Um helicóptero que aparece no mundo não comprova que o toque despacha uma missão. Na sessão, a emergência foi iniciada pela área de ambulâncias. O helicóptero apresentou outra função.

## 2. Loja e composição das ofertas

![Disposição dos nove conjuntos de ofertas na coluna de rolagem](mapa-loja.svg)

A loja abriu sobre fundo azul e usou uma coluna vertical central. O título e o botão de fechamento permaneceram no alto enquanto o conteúdo rolava. A ordem abaixo acompanha a navegação observada. As condições completas ficam no [inventário](INVENTARIO.md).

| Ordem de rolagem | Organização visível | Registros |
|---|---|---|
| 1. Destaque | Pacote inicial com três ícones e botão de preço abaixo. Quantidades próximas dos símbolos. | O01 |
| 2. Gratuito | Faixa com raio, dez unidades e botão verde de gratuidade à direita | O28 |
| 3. Promoções | Dois blocos com personagens, selo de desconto, benefício e botão de preço | O02–O03 |
| 4. Remoção | Personagem à esquerda e três períodos de compra empilhados à direita | O04–O06 |
| 5. Gerente | Três períodos à esquerda e chamada do gerente à direita | O07–O09 |
| 6. Kits | Grade 2 × 2. Mini e básico em cima, VIP e mega embaixo | O24–O26 e O29 |
| 7. Profissionais | Cinco linhas com retrato, especialização ou benefício e preço na direita | O10–O14 |
| 8. Energia | Três colunas lado a lado. Quantidade em cima, custo em gemas na base | O21–O23 |
| 9. Gemas | Seis pacotes em duas linhas e três colunas, quantidade, ilustração e preço | O15–O20 |

A loja completa não era visível de uma só vez. O usuário precisava rolar para comparar gerente isolado, combinado, energia e gemas. Uma oferta que anuncia recursos de tipos diferentes não esclarece por si só quanto vale cada componente.

## 3. Painéis que interrompem ou desviam a ação

![Sequência de multiplicador voluntário e intervalo automático](mapa-video.svg)

| Tela | Entrada | Organização e saída observadas | Ponto de atenção |
|---|---|---|---|
| Personalização | Primeira abertura | Escolha no centro, recusa à esquerda e aceite à direita | Recusar personalização não impediu anúncios posteriores. |
| Multiplicador | ×2 na borda inferior | Título e X no alto, duração no meio, botão de vídeo à direita, cinco marcas e coleta abaixo | A oferta reúne benefício imediato e incentivo a repetir. |
| Ônibus e reforço | Ícones de oportunidade à direita | Janela sobre mapa escurecido, benefício central, recusar à esquerda, aceitar com vídeo à direita | Recusar deve voltar ao ponto anterior. As duas ofertas foram recusadas. |
| Investidor | Helicóptero no mapa | Retrato central, cálculo do valor e opções abaixo | A faixa inferior encobria parte dos botões. |
| Atendimento especial | Ícones acima do setor | Escolha de modo no centro. A opção de combinação abriu objetivo, prêmio e três reforços na base. | A parte de baixo ficou cortada e o X da faixa levou ao premium. |
| Remoção premium | Acesso comercial ou X da faixa em uma ocasião | Painel roxo central, X acima e três opções amarelas empilhadas | Após o fechamento, houve fundo roxo sem controles em uma ocorrência. |
| Missões | Prancheta lateral direita | Cidade e progresso em cima, tarefas abaixo com ação à direita | A terceira linha podia ficar inacessível após a rolagem elástica. Não é uma venda. |
| Avaliação | Construção de odontologia nas duas cidades | Estrelas acima, três botões abaixo para enviar, adiar e dispensar | A solicitação chegou antes da inspeção da nova ala. Foi adiada. |
| Eventos de gestão | Surgimento sobre o mapa | Título e X acima, arte, duas alternativas e efeitos sobre dinheiro, reputação ou moral | Misturar evento e anúncio em sequência torna mais difícil retomar uma ação. |
| Anúncio externo | Contagem automática | Área de jogo coberta, às vezes com conteúdo vertical e laterais escuras, com convite de instalação | Nem sempre havia saída visível. Não foi acionada a instalação. |

## 4. O retorno tem mais de uma etapa

![Esquema da coluna de retorno com opções comerciais e da etapa diária seguinte](mapa-retorno.svg)

1. A primeira coluna central mostra o valor acumulado acima das ofertas.
2. Logo abaixo aparecem ×2 por vídeo à esquerda e ×3 por 20 gemas à direita.
3. A região seguinte promove a remoção de anúncios. Uma régua compara tempo de ausência e teto. Em uma ausência longa apareceu aviso de reputação.
4. A faixa inferior promove o gerente. A opção comum de continuar fica na base, à direita do painel.
5. Ao continuar, surgiu outro painel central, com seis cartões diários dispostos em duas colunas. Tocar no primeiro cartão disponível rendeu energia. Continuar sem tocá-lo não havia confirmado crédito na tentativa anterior.
6. Só após sair dessa sequência o jogador recuperou o mapa. Reaberturas e estados de partida podem mudar a ordem. Não se mediu a taxa de ocorrência global.

## 5. Nossa disposição proposta

![Esquema de enquadramento 3D em que o ambiente domina e apenas a seleção traz comandos](mapa-proposto.svg)

**A tela principal é o mundo em uso.** Não reaproveitar a grade de preços, os retratos, as barras de atalhos ou os desenhos do jogo estudado. O esquema é uma orientação funcional para a primeira câmera, não uma maquete do visual final. A produção deve seguir [direção 3D](../idle/DIRECAO-3D.md).

- **No alto**, exibir apenas a informação de gestão necessária ao momento e os controles de tempo. Em futebol, usar relógio e placar. Em restaurante, mostrar o recurso que afeta o próximo pedido quando relevante.
- **No ambiente**, selecionar pessoas, prédios ou veículos para ações da própria operação. O ônibus tem rota e passageiros. O helicóptero representa transporte da simulação. Uma solicitação comercial deve estar identificada antes da ação.
- **Na borda**, reunir avisos repetidos numa única fila discreta. O gestor abre, adia ou dispensa sem perder a seleção. O último item precisa ficar acessível com texto ampliado.
- **Na base**, mostrar somente o detalhe do objeto selecionado, com uma saída previsível. Sem seleção, recolher. Não permitir que esconda o trabalho, o destino ou o botão de voltar.
- **No menu voluntário**, concentrar conteúdo opcional, histórico e restauração. Não abrir venda na construção, na volta ao jogo, em uma falha, no fim de uma partida ou no fechamento de outro painel.

A apresentação em tabelas acima existe para localizar achados na documentação. A interface do produto deve ser avaliada pela cena tridimensional executável.
