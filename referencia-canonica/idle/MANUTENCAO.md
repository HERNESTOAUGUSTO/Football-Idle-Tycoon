# Manter a biblioteca sem perder as rotas

**Local de execução.** Use a raiz do repositório. O material é legível em Markdown. As consultas e os testes usam módulos nativos de Node.js, testados nesta edição com Node 24. Sem terminal, use o [guia local](guia.html), o [índice](INDICE.md) ou uma ficha diretamente.

## 1. Saber o que editar

| Fonte editável | Função |
|---|---|
| [Catálogo editorial](catalogo/temas.json) | ID permanente, nome, família, escopo, decisão, fluxo, expansão, cena e referência original |
| [Operações](dados/operacoes.json) | Slug, tema, apelidos, modelo, caso numérico, escolhas, exceção, teste, indicador, momento de crédito e mundo 3D |
| [Hospital](dados/hospital.json) e [escopo](temas/hospital/ESCOPO.md) | Ficha H e diretrizes exclusivas do projeto principal |
| [Modelos](dados/modelos.json) | Vocabulário comum, processamento, retorno e teste de cada modelo |
| [Roteador](roteador.mjs) | Normalização da busca, termos ambíguos, variantes, geração de contexto e exemplos compactos |
| [Gerador](gerar.mjs) | Montagem dos documentos e exportações determinísticas |
| [Fontes do guia](fontes/guia.html), [do atlas](fontes/atlas.html) e [introdução](fontes/introducao-atlas.md) | Texto e interação das ferramentas offline |
| [Restaurante](temas/restaurante/PROJETO.md) e [futebol](temas/futebol/PROJETO.md) | Regras detalhadas que vão além da ficha gerada |
| Guias da pasta idle, exceto os derivados listados abaixo | Regras editoriais e instruções. Se estiverem embutidas no guia, gerar novamente depois de editar. |

**Derivados.** Não corrigir apenas o resultado gerado. Os arquivos `INDICE.md`, `INDICE-TEMAS.json`, `MODELOS.md`, `temas/<slug>/README.md`, `guia.html`, `catalogo/README.md`, `catalogo/catalogo.html` e `catalogo/temas.csv` são reconstituídos a partir das fontes acima. O hospital tem ID H e não altera os números 01 a 60. Os caminhos são relativos à raiz no índice JSON e relativos à página atual nos links Markdown.

## 2. Consultar, gerar e conferir

~~~sh
node idle/buscar.mjs "quero fazer um idle de restaurante"
node idle/buscar.mjs "restaurante de sushi" --json
node idle/buscar.mjs "futebol" --contexto
node idle/buscar.mjs 45 --ficha
node economia-real/gerar.mjs --conferir
node idle/gerar.mjs --conferir
node idle/testar.mjs
~~~

`--contexto` produz texto curto para uma IA sem acesso ao GitHub. `--json` fornece a interpretação, caminhos e alternativas. `--ficha` mostra a ficha completa para um tema único. Consultas não sobrescrevem projetos. `--conferir` verifica sem escrever. Se os derivados divergirem depois de uma alteração intencional nas fontes, use os comandos abaixo.

~~~sh
node economia-real/gerar.mjs
node idle/gerar.mjs
node idle/testar.mjs
git diff --check
git status --short
~~~

O gerador escreve arquivos derivados que podem estar versionados. Verifique se alguém os alterou manualmente antes de gerar. Preserve o trabalho legítimo na fonte apropriada. Nada aqui envia alterações ao GitHub automaticamente.

### Manter as evidências comerciais

A pasta [economia-real](../economia-real/README.md) conserva os dados do estudo. A fonte de valores é [ofertas.json](../economia-real/ofertas.json). O gerador de economia usa esse arquivo e [o modelo da página](../economia-real/fonte/mapa.html) para criar o inventário, o CSV, os cinco esquemas e o mapa offline. Um registro sem preço não pode assumir preço zero. Para novas observações, indique edição, plataforma, data de coleta e limite de verificação. Mantenha as condições antigas como histórico.

## 3. Criar uma variante particular sem mudar a biblioteca

1. Copiar [FICHA-TEMA.md](FICHA-TEMA.md) para a pasta do projeto novo. Guardar tema original, regras herdadas e diferenças.
2. Usar uma ficha como referência. Definir a operação que falta e provar com um caso de mesa. Se o tema não tem números comerciais, escolher uma grandeza física ou indicador de qualidade.
3. Especificar o ambiente vivo, quatro marcos e a decisão com efeito visível. Se for esporte, manter a disputa inteira. Em restaurantes, preservar a barraca inicial.
4. Se o projeto não pede alteração da biblioteca, manter a variante no destino dele. Não é preciso obter um ID oficial para prototipar.

## 4. Publicar um novo tema na biblioteca

1. Procurar sinônimo e tema semelhante antes. Escolher o próximo ID numérico livre sem reutilizar IDs removidos. Manter o ID como texto e usar um slug minúsculo sem espaço ou acento.
2. Adicionar um registro com as mesmas colunas em `catalogo/temas.json`. Usar nome, ativos e cena originais. Para combinações, identificar as fichas usadas. Distinguir nome de trabalho, fonte e hipótese.
3. Adicionar o mesmo ID em `dados/operacoes.json`. Usar o registro 45 como exemplo de formato. Preencher todos os campos, quatro fases físicas, ao menos três termos de busca e um teste calculável que só faça sentido naquela atividade.
4. Se houver homônimos, cadastrar o grupo de alternativas no roteador. Antes de aceitar um sinônimo genérico, testar termos que ele poderia capturar por engano. Atualizar variantes que agora passaram a ter ficha própria.
5. Se escrever um projeto detalhado além do resumo, criar `temas/<slug>/PROJETO.md`, registrar a associação em `especiais` do gerador e ligar a ficha ao documento. Não remover a fonte editorial de um tema anterior.
6. Conferir contagens no cabeçalho, na introdução do atlas e no teste. Revisar ícones e filtros se houver uma nova família. Atualizar as listas da versão quando o número de propostas mudar.
7. Executar geração, testes e uma busca com as frases do usuário. Revisar o diff, os links e a leitura em tela pequena. Evitar incluir capturas privadas, dados pessoais, credenciais ou material gráfico de terceiros no pacote.

## 5. Ensaio manual de uma IA nova

- Abrir apenas a raiz e localizar restaurante. A primeira ficha deve ser 45. Verificar a barraca no primeiro estágio, os dois pratos na segunda fase e o império no final.
- Usar “restaurante de sushi”, “clube de futebol”, “hospital”, “uma escola de futebol”, “oficina mecânica”, “não quero hospital, quero restaurante” e um tema inédito. Documentar quando o resultado lexical precisar de correção.
- Abrir `guia.html` sem internet. Copiar o texto, salvar o roteiro, selecionar outro tema e conferir que a decisão anterior desapareceu. Se a área de transferência estiver indisponível, usar o texto selecionado.
- Abrir o atlas, comparar três temas e acessar a especificação de cada um. Os links remotos precisam de rede. A lista, filtros e comparação devem funcionar localmente.
- Em tela de celular, verificar largura, rolagem, foco e posição dos botões. Confirmar contraste, acentos e seleção por teclado.
- Comparar o material antigo com a pesquisa em [DIARIO.md](../DIARIO.md) e [MONETIZACAO.md](../MONETIZACAO.md). O relatório da partida permanece encerrado.

## 6. Reconstruir o manual ilustrado

A [fonte do manual](../manual/gerar.mjs) reúne as escolhas editoriais e usa o inventário, a ilustração do guia e os cinco esquemas. Gere os arquivos de economia e da biblioteca primeiro. Em seguida, na raiz, execute o comando abaixo em um terminal que preserve UTF-8.

~~~sh
node manual/gerar.mjs > manual-local.html
~~~

Abra o resultado em navegador moderno, imprima em A4, escala 100%, fundos ativados e cabeçalhos automáticos desativados. Confira sumário, links, preços, legibilidade, rodapés e o total de 14 páginas antes de substituir o PDF do manual. O relatório hospitalar original tem seis páginas e fica preservado como edição histórica.

## 7. O que os testes comprovam

A suíte verifica a integridade da documentação, as rotas registradas e cenários de cálculo. A ferramenta não consulta um modelo de linguagem, não avalia a qualidade de uma IA externa, não testa todo o universo de palavras e não aprova nenhum jogo em 3D. Para validar uma implementação, utilizar [qualidade](QUALIDADE.md) e [aceite visual](ACEITE-3D.md).
