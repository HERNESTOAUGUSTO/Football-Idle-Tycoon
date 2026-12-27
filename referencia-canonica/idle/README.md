# Receita de bolo · idles de gestão

**Primeira vez aqui? Abra [Início](INICIO-AQUI.md).** A frase “quero fazer um idle de restaurante” aponta para o [tema 45](temas/restaurante/README.md). O jogo hospitalar possui uma [ficha própria](temas/hospital/README.md). A estrutura é independente da tecnologia.

**Regra universal** · Todo jogo deve ser tridimensional e ter atividade principal visível, humanos, imóveis, veículos e cidades vivos. Qualidade AAA é o alvo de produção. O mínimo de modelagem Piko requer a referência do responsável. A interface acompanha o mundo. As ferramentas de leitura e cálculo são utilitários de documentação.

[Manual ilustrado · PDF](../Manual-Idle-3D.pdf) · [Consulta por frase · offline](guia.html) · [Mapa de economia real · offline](../economia-real/mapa.html)

## Qual arquivo ler

| Se a dúvida for… | Leia | Saída concreta |
|---|---|---|
| Por onde uma IA começa? | [Guia rápido](INICIO-AQUI.md) · [Prompts](PROMPTS.md) | Tema escolhido e tipo de entrega |
| Qual ficha corresponde ao pedido? | [Nomes e sinônimos](INDICE.md) · [JSON](INDICE-TEMAS.json) | ID, caminho, nomes próximos e modelo |
| Como enviar apenas o necessário? | [Consulta offline](guia.html) · [Comando](buscar.mjs) | Contexto curto para copiar |
| Que elementos todo idle desse projeto deve ter? | [Receita canônica](RECEITA-CANONICA.md) · [Glossário](GLOSSARIO.md) | Decisão, entrega, feedback e rotina autônoma |
| Como adaptar um tema novo? | [Adaptação](ADAPTACAO.md) · [Ficha editável](FICHA-TEMA.md) | Uma proposta original com conflito próprio |
| Qual é o sistema certo? | [Oito modelos de operação](MODELOS.md) · [Motor](MOTOR.md) | Estados, prioridades, recursos, tempo e limites |
| Como chegam e saem os recursos? | [Economia](ECONOMIA.md) · [Calculadora](calculadora.html) | Custos, margem, lotes, reserva e retorno |
| Como organizar campanha e automação? | [Progressão](PROGRESSAO.md) | Primeira sessão, delegação, eventos e expansão |
| O que acontece ao fechar o jogo? | [Persistência](PERSISTENCIA.md) | Estado salvo, retorno sem crédito duplicado e recuperação |
| O que significa entrega em 3D? | [Direção](DIRECAO-3D.md) · [Ativos](PRODUCAO-3D.md) · [Aceite](ACEITE-3D.md) · [Piko](REFERENCIA-PIKO.md) | Cenas, animações, cidade, desempenho e evidências |
| Como mostrar e controlar a operação? | [Interface e apresentação](INTERFACE.md) | Telas, estados de erro, acessibilidade e resposta visual |
| Onde apareciam as ofertas da referência? | [Mapa de telas](../economia-real/TELAS.md) · [Inventário](../economia-real/INVENTARIO.md) · [Interrupções](../economia-real/RITMO.md) | Separar ofertas observadas de hipóteses de implementação |
| Como financiar o produto? | [Monetização](MONETIZACAO.md) | Escolhas comerciais distintas do caixa fictício |
| O que construir primeiro e como provar? | [Roteiro de entrega](ENTREGA.md) · [Qualidade](QUALIDADE.md) | Passos implementáveis e critérios de aceitação |
| Como adicionar um tema e detectar erros? | [Manutenção](MANUTENCAO.md) | Dados, geração, rotas e testes |

## Se o tempo ou a memória forem curtos

- **Uma página** — use a ficha do tema. Ela tem a decisão central, uma exceção e um caso de teste.
- **Uma conversa** — abra o guia offline ou use a saída de `--contexto`. Cole a resposta com o pedido original.
- **Um protótipo** — leia uma ficha, o [motor](MOTOR.md), a [persistência](PERSISTENCIA.md) e [qualidade](QUALIDADE.md). Só abra os outros módulos quando a tarefa pedir.
- **Um estudo de mercado** — [catálogo resumido](catalogo/README.md), [comparador](catalogo/catalogo.html) e a seção de experimentos da [receita](RECEITA-CANONICA.md). A classificação de complexidade é estimativa de produção. Nenhuma proposta tem receita real verificada.

Veja também [Futebol da várzea ao estádio internacional](temas/futebol/PROJETO.md) para um exemplo com temporada e partida visível.

### Exemplo completo em quatro níveis

1. [Restaurante em uma ficha](temas/restaurante/README.md)
2. [Especificação jogável](temas/restaurante/PROJETO.md) e [simulador numérico de teste](temas/restaurante/simular.mjs)
3. [Variante com forno e entregas](exemplos/PIZZARIA.md)
4. [Tema sem fila comercial](exemplos/JARDIM.md) e [híbrido com transporte](exemplos/RESTAURANTE-ESTACAO.md)

## O que é fonte de verdade

As instruções explícitas da solicitação atual definem a tarefa. O [escopo H](temas/hospital/README.md) registra as decisões do responsável para Central Hospital Tycoon. A [receita](RECEITA-CANONICA.md) organiza as regras comuns. Os guias do tema especializam a receita. As sementes de cenário, tempos, preços e metas são hipóteses para teste. Os resultados históricos da [partida encerrada](../DIARIO.md) inspiram decisões e ficam fora dos parâmetros automáticos.

`catalogo/temas.json` contém as propostas editoriais e as referências. `dados/operacoes.json` guarda os dados específicos das 60 adaptações. Os índices e fichas de leitura são derivados. Consulte [manutenção](MANUTENCAO.md) antes de editar. O catálogo preserva seus IDs. A ficha H é adicional.

## Verificação local

Use os comandos na raiz do repositório com Node.js. Não é preciso instalar pacotes adicionais.

~~~sh
node idle/buscar.mjs "idle de restaurante" --contexto
node idle/temas/restaurante/simular.mjs
node idle/testar.mjs
~~~

Sem terminal, abra o [guia](guia.html) no navegador e siga os testes manuais das fichas. Abrir o código HTML no site do GitHub mostra o texto do arquivo. Baixe o arquivo para executá-lo localmente.
