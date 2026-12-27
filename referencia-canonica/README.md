# Central Hospital Tycoon · biblioteca de jogos idle

**Quer criar um jogo? Comece pelo [guia de uma página](idle/INICIO-AQUI.md).** Se o pedido for **“quero um idle de restaurante”**, abra diretamente [45 · Restaurante — Mesa de Domingo](idle/temas/restaurante/README.md). A ficha mostra o que construir primeiro, os números da simulação e como verificar o resultado.

[Baixar o manual ilustrado de 14 páginas](Manual-Idle-3D.pdf) · [Mapa da economia e dos pop-ups](economia-real/README.md) · [Direção visual obrigatória](idle/DIRECAO-3D.md)

Este repositório reúne o projeto original **Central Hospital Tycoon**, um método reutilizável para jogos de gestão e uma pesquisa de campo encerrada. Contém documentação, exemplos de cálculo e ferramentas de consulta. O jogo comercial ainda não foi desenvolvido.

| Quero… | Abrir primeiro | O que encontro |
|---|---|---|
| Dar uma frase curta a uma IA | [Instruções para agentes](AGENTS.md) ou [copiar um pedido pronto](idle/PROMPTS.md) | Como identificar tema, escopo e resultado esperado |
| Localizar um dos 60 conceitos | [Índice por tema e sinônimos](idle/INDICE.md) · [JSON](idle/INDICE-TEMAS.json) | Uma rota por tema, inclusive os que têm nomes parecidos |
| Usar sem terminal ou sem acesso ao GitHub | [Assistente offline](idle/guia.html) | Baixe o HTML, abra no navegador e copie o contexto de um tema |
| Criar um tema que falta ou misturar dois | [Método de adaptação](idle/ADAPTACAO.md) · [Ficha editável](idle/FICHA-TEMA.md) | Como criar regras próprias, inclusive sem filas de pessoas |
| Projetar um idle de hospital | [H · Central Hospital Tycoon](idle/temas/hospital/README.md) | Diretrizes, primeira manhã, teste de capacidade e expansão |
| Entender economia, níveis e automação | [Manual da biblioteca](idle/README.md) | Documentos organizados por etapa de trabalho |
| Entender os preços, pop-ups e a economia real | [Inventário de monetização](economia-real/README.md) · [Mapa das telas](economia-real/TELAS.md) · [Ritmo](economia-real/RITMO.md) | 20 preços em reais, vídeos, trocas, limites da evidência e o que evitar |
| Conferir o estudo da referência | [Relatório final](RELATORIO.md) · [PDF](Relatorio-Central-Hospital-Tycoon.pdf) | Resultados históricos e limites da pesquisa |

## O que todo jogo deve mostrar

**Todos os jogos desta biblioteca são 3D.** A atividade principal acontece no mundo vivo. Pessoas, veículos, imóveis e cidades devem ter volume, rotas e ações observáveis. O gestor atua na cena com interface contextual. A partida não pode ser substituída por dashboard, cartões de indicadores, planilha, placar textual ou vídeo pronto. O alvo é qualidade AAA, com o piso de modelagem [Piko](idle/REFERENCIA-PIKO.md) pendente da imagem de referência.

- [Restaurante](idle/temas/restaurante/PROJETO.md) começa numa barraca de cachorro-quente, passa por salão e filiais e chega a um império gastronômico.
- [Futebol](idle/temas/futebol/PROJETO.md) mostra partidas completas desde a várzea até grandes estádios em competições internacionais.
- [Direção 3D](idle/DIRECAO-3D.md) · [Produção de modelos, animações e entorno](idle/PRODUCAO-3D.md) · [Provas de qualidade](idle/ACEITE-3D.md)

## Três exemplos de localização

- **Restaurante com mesas e cozinha** → [45 · Restaurante](idle/temas/restaurante/README.md). Comece na barraca. No salão, o desafio é servir os pratos da mesma mesa juntos.
- **Restaurante de sushi com esteira** → [36 · Sushi](idle/temas/sushi/README.md). A decisão trata de frescor, circulação e mesas distantes.
- **Restaurante em uma estação de trem** → [45 · Restaurante](idle/temas/restaurante/README.md) como operação e [43 · Estação](idle/temas/estacao-ferroviaria/README.md) como fonte de picos de demanda. Se o pedido especificar uma cafeteria voltada a passageiros, use [27 · Cafeteria](idle/temas/cafeteria/README.md).

Com Node.js, a partir da raiz, a consulta também funciona offline. Os comandos apenas escrevem a resposta no terminal.

~~~sh
node idle/buscar.mjs "quero um idle de restaurante"
node idle/buscar.mjs "restaurante de sushi" --contexto
node idle/buscar.mjs "hospital" --json
node idle/testar.mjs
~~~

## O que deve ser preservado

O projeto hospitalar é uma simulação de gestão sem minigames, anúncios jogáveis ou resgates obrigatórios que interrompam a operação. A equipe executa a rotina e o jogador toma decisões de capacidade, prioridade e expansão. Outros temas conservam a fluidez e recebem regras próprias. A [receita](idle/RECEITA-CANONICA.md) explica as partes comuns e o [guia de adaptação](idle/ADAPTACAO.md) mostra como variá-las.

## Pesquisa de campo encerrada

O estudo de Idle Mega Hospital Tycoon 1.4.62 terminou por decisão do responsável. Foram resgatadas **16/16 metas em Nova York e 10/20 em Roterdã**. A campanha completa e a viabilidade comercial permanecem sem comprovação.

- [Diário de campo com observações e propostas](DIARIO.md) · [registro de encerramento](RETOMADA.md) · [medições em CSV](fluxo-nova-york.csv)
- [Simulação hospitalar e critérios de fluidez](SIMULACAO.md) · [modelo comercial e ofertas observadas](MONETIZACAO.md)
- [Atlas com fontes e 60 fichas resumidas](idle/catalogo/README.md) · [comparador](idle/catalogo/catalogo.html) · [calculadora](idle/calculadora.html)

O PDF preserva a edição original. Para localizar o diário mencionado nele, use o link acima. Para acrescentar um tema ou alterar o índice, consulte [manutenção e testes](idle/MANUTENCAO.md).
