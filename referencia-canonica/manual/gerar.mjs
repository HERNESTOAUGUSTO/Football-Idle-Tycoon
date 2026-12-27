// Fonte editorial do manual. Execute na raiz com node manual/gerar.mjs > arquivo.html
import { readFileSync } from "node:fs";
const ler=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8").replaceAll("\r\n","\n");
const atlas=JSON.parse(ler("idle/INDICE-TEMAS.json"));
const ofertas=JSON.parse(ler("economia-real/ofertas.json"));
const raiz="https://github.com/HERNESTOAUGUSTO/Central-Hospital-Tycoon/blob/main/";
const go=(rotulo,arquivo)=>'<a href="'+raiz+arquivo+'">'+rotulo+' ↗</a>';
const href=(rotulo,numero)=>'<a href="#p'+numero+'">'+rotulo+'</a>';
const pages=[];
const page=(sec,tit,lead,body,ref)=>pages.push({sec,tit,lead,body,ref});
const table=(columns,rows,cl="")=>'<table class="'+cl+'"><thead><tr>'+columns.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
const tip=(title,body)=>'<aside><b>'+title+'</b><p>'+body+'</p></aside>';
const currency=c=>"R$ "+(c/100).toFixed(2).replace('.',',');
const figure=n=>'<div class="diagram">'+ler("economia-real/mapa-"+n+".svg")+'</div>';
const css=`@page{size:A4;margin:0}*{box-sizing:border-box}
:root{--ink:#143935;--pine:#123e37;--muted:#465f59;--line:#bcd1c5;--accent:#a24225;--green:#e9f2eb}
body{margin:0;font:11.4pt/1.47 "Segoe UI",Arial,sans-serif;color:var(--ink);print-color-adjust:exact;-webkit-print-color-adjust:exact}
section{position:relative;padding:14mm 17mm 16mm;margin:0 auto;width:210mm;height:296.6mm;break-after:page;background:#fffef9}
section:last-child{break-after:auto}
header,footer,.tag{font-weight:700;font-size:8.5pt;letter-spacing:1.45px;text-transform:uppercase}
header,footer{display:flex;align-items:center;justify-content:space-between;gap:8px;color:#366459}
header{border-bottom:1.5px solid var(--line);padding-bottom:12px}
header span:first-child:before{content:"";display:inline-block;width:11px;height:11px;background:#e6844b;border-radius:50%;margin-right:10px;vertical-align:-1px}
footer{position:absolute;bottom:11mm;left:17mm;right:17mm;padding-top:10px;border-top:1px solid var(--line);font-size:8.1pt}
h1,h2,h3,p{margin:0;text-wrap:pretty}
h1,h2{letter-spacing:-.045em;line-height:1.06;text-wrap:balance}
h1{font-size:43pt}
h2{font-size:28pt;margin:22px 0 13px}
h3{font-size:14.5pt;line-height:1.15;letter-spacing:-.025em;margin:23px 0 9px}
p{margin-bottom:10px}
.lead{font-size:13.5pt;line-height:1.35;color:#335e54;margin-bottom:20px}
a{color:#126052;text-decoration-color:#87ac9d;text-underline-offset:2px}
table{border-collapse:collapse;width:100%;margin:16px 0;font-size:10.9pt;line-height:1.36}
td,th{text-align:left;padding:9px 10px;vertical-align:top}
td{border-bottom:1px solid #cfddd5}
th{background:#165044;color:white;font-size:10pt}
td:first-child{font-weight:650;width:26%}
tr:nth-child(even) td{background:#f1f5ee}
.tight td,.tight th{padding:6px 9px}
.short td:first-child{width:17%}
.equal td{width:33.33%}
aside{background:#e6f1e8;padding:15px 18px;margin:17px 0;border-left:4px solid #267a64}
aside b{display:block;font-size:11.3pt;margin-bottom:3px}
aside p{margin:0}
.ref{margin:19px 0 0;font-size:10pt;color:var(--muted)}
.bar{display:grid;grid-template-columns:120px 1fr 70px;gap:9px;align-items:center;font-size:10.5pt;margin:10px 0}
.bar b:last-child{text-align:right}
.bar i{height:17px;background:#dfebe1;border-radius:3px}
.bar i span{display:block;height:100%;background:#1c6957;border-radius:3px}
.bar:nth-child(even) i span{background:#ca703f}
.diagram{border:1px solid #ceddd3;border-radius:10px;margin:17px 0}
svg{display:block;width:100%;height:auto}
.cover{background:#123e37;color:white}
.cover header,.cover footer{color:#d9eadb;border-color:#6b9988}
.cover h1{margin:46px 0 16px}
.cover .lead{color:#e2f0dd;font-size:15pt;max-width:560px}
.cover svg{width:64%;margin:12px auto}
.cover .tag{color:#cced9c;margin-bottom:14px}
.cover a{color:white;text-decoration-color:#95c9ac}
.cover .routes{display:grid;grid-template-columns:1fr 1fr;column-gap:24px}
.routes a{display:block;border-top:1px solid #528271;padding:10px 0;font-weight:600;text-decoration:none}
.routes span{color:#ffc486;margin-right:8px;font-variant-numeric:tabular-nums}
.cover .ref{color:white}
code{font:10.3pt/1.5 Consolas,monospace;background:#eff3ec;overflow-wrap:anywhere}
ol,ul{margin:10px 0;padding-left:21px}
li{margin-bottom:8px}
li::marker{color:#98502b;font-weight:650}
.compare td:first-child{width:17%}
.compare td:nth-child(2){width:35%}
.prices td:nth-child(2), .prices td:nth-child(3),.prices td:nth-child(4){white-space:nowrap}
.note{color:#4c625e;font-size:10pt}
#p3 .tight td{padding:4px 8px}#p3 li{margin-bottom:5px}#p2 td:nth-child(2){width:21%}@media screen{body{background:#e1eae3}section{margin:20px auto;box-shadow:0 12px 42px #153a3525}}
`;
const cidade=ler("idle/fontes/guia.html").match(/<svg viewBox=[\s\S]*?<\/svg>/)[0];
page("Guia de produção · v2","Jogos idle de gestão<br>em mundos 3D","Da primeira frase a uma operação que o jogador consegue ver, entender e transformar.",
 cidade+'<div class="tag">Leitura rápida por assunto</div><div class="routes">'+
 [[2,"Começar com uma frase"],[3,"Adaptar qualquer tema"],[4,"Direção 3D e Piko"],[5,"Restaurante"],[6,"Futebol"],[7,"Economia da partida"],[8,"Posições na tela"],[9,"A loja por dentro"],[10,"Os 20 preços em reais"],[11,"Renda e retorno"],[12,"Vídeos e pop-ups"],[13,"A experiência proposta"],[14,"Validação e entrega"]].map(([n,t])=>href('<span>'+String(n).padStart(2,'0')+'</span>'+t,n)).join('')+'</div>',go("Documentação de trabalho","README.md"));
page("01 / Orientação","Começar com uma frase","Dê à IA o pedido original e a ficha que corresponde à atividade. Uma IA sem acesso ao repositório precisa receber o contexto ou os arquivos.",
 tip("Pedido de exemplo","“Quero fazer um idle de restaurante.” Comece pelo tema 45. A primeira unidade é uma barraca de cachorro-quente. A operação cresce até formar uma rede em várias cidades.")+
 '<h3>Escolher o documento correto</h3>'+
 table(['Se o pedido for…','Abrir','Resultado esperado'],[
 ['Restaurante',go('Tema 45','idle/temas/restaurante/PROJETO.md'),'Reposição da barraca, depois sincronia dos pratos no salão.'],
 ['Sushi com esteira',go('Tema 36','idle/temas/sushi/README.md'),'Mudar o percurso para preservar a qualidade até a mesa distante.'],
 ['Clube de futebol',go('Tema 10','idle/temas/futebol/PROJETO.md'),'Tática e partidas completas em 3D desde a várzea.'],
 ['Hospital',go('Tema H','idle/temas/hospital/README.md'),'Fila, cobertura, orçamento e qualidade assistencial simulada.'],
 ['Tema novo',go('Adaptação','idle/ADAPTACAO.md'),'Criar um limite e testar uma decisão típica do setor.']])+
 '<h3>Com ou sem terminal</h3><p>Abra <b>idle/guia.html</b> no navegador. Escreva a ideia, confira a correspondência e escolha “Copiar contexto” ou “Baixar roteiro”. O arquivo funciona localmente. O GitHub exibe o código do HTML, por isso é necessário baixá-lo.</p><p>Se houver Node.js, a partir da raiz use o comando abaixo.</p><p><code>node idle/buscar.mjs "idle de restaurante" --contexto</code></p><p class="note">O guia organiza 60 propostas em nove famílias e uma ficha hospitalar adicional. A busca local é baseada em termos cadastrados. Confira pedidos com negações ou combinações.</p>',
 go('Início para agentes','idle/INICIO-AQUI.md')+' · '+go('Índice por atividade','idle/INDICE.md'));
page("02 / Adaptação","O que limita a operação?","Comece pelo recurso que o jogador precisa distribuir. Trocar apenas as cores e os nomes raramente produz uma decisão nova.",
 table(['Modelo','Pergunta prática','Exemplo'],Object.values(JSON.parse(ler('idle/dados/modelos.json'))).map((m,i)=>[m.nome,m.uso,['Duas bancadas e uma mesa','Um quarto por período','Gasto de água na estufa','Conexões entre trens','Fornadas de pizza','Partidas e descanso','Publicação de uma edição','Acesso a serviços'][i]]),'tight')+
 '<h3>Roteiro de adaptação</h3><ol><li>Escolha a unidade contada. Uma mesa com dois pratos gera uma venda.</li><li>Localize entrada, trabalho, espera e destino no mundo 3D.</li><li>Crie duas alternativas que usem o mesmo recurso. Mostre o que cada uma sacrifica.</li><li>Defina o instante do crédito, a exceção e a regra automática.</li><li>Teste a decisão com e sem intervenção e depois de restaurar a partida.</li></ol>'+
 tip("Exemplo de tema híbrido","Um restaurante de estação atende passageiros. O trem fornece o prazo e o restaurante recebe a venda. Se a pessoa pediu uma estação com restaurante, o foco pode ser a largura da passagem e as conexões perdidas."),
 go('Modelos de operação','idle/MODELOS.md')+' · '+go('Ficha editável','idle/FICHA-TEMA.md'));
page("03 / Direção visual","Um lugar vivo desde o primeiro dia","Todos os jogos devem mostrar a atividade em três dimensões. A meta é acabamento AAA, com avaliação da modelagem em relação ao piso indicado pelo responsável.",
 table(['Distância','O que precisa funcionar'],[
 ['Perto da câmera','Pés apoiados, mãos tocando os objetos, postura, olhar, roupa, materiais, sombra e mudança legível de estado.'],
 ['Dentro da unidade','Pessoas com funções distintas, equipamentos em uso, espaços de espera, portas, entregas e rotas alternativas.'],
 ['Na rua','Vizinhos, horários de pico, veículos com origem e destino, calçadas, comércio e transporte que continuam sem o jogador.'],
 ['Na cidade','Bairros conectados, arquitetura local, luz e densidade de acordo com o horário. Ao aproximar, preservar o estado da simulação.']])+
 tip("Teste de 30 segundos","Esconda a interface. É possível reconhecer o trabalho, identificar o problema e ver o efeito da decisão? Se só o gráfico conta o que mudou, a cena precisa de revisão.")+
 '<h3>Como avaliar o piso de modelagem Piko</h3><p>Comparar silhueta, proporção, junções, superfícies, materiais e acabamento em ângulos e tamanhos aparentes equivalentes. Mostrar o ativo autoral em giro e durante o uso. Nenhuma captura estática confirma animação ou desempenho.</p><p><b>Comparação pendente.</b> A imagem de modelagem indicada ainda não foi fornecida. Este manual estabelece o método de avaliação e não declara equivalência visual.</p><p>O catálogo e os esquemas são documentos. A entrega jogável deve mostrar a operação em cena, sem substituir o jogo por painéis, planilhas, cartões ou vídeos.</p>',
 go('Produção dos ativos','idle/PRODUCAO-3D.md')+' · '+go('Provas V01–V10','idle/ACEITE-3D.md'));
page("04 / Tema 45","Da barraca ao império","O negócio começa em uma calçada movimentada. A primeira escolha é se vale a pena pagar para a van trazer os pães mais cedo.",
 '<h3>Uma cena, duas decisões testáveis</h3><p>Há quatro clientes, dois kits pagos e caixa inicial de 20. O atendente leva 15 segundos por lanche, vendido por 6. Chegam mais dois kits no segundo 40. Pagar 3 antecipa a mesma entrega para o segundo 25.</p>'+
 table(['Estratégia','Entregas até 60 s','Caixa aos 60 s','Caixa aos 70 s'],[['Esperar','3 de 4','38','44'],['Antecipar','4 de 4','41','41']])+
 '<p>Se o ônibus partir aos 60 segundos, antecipar atende a todos. Sem prazo, esperar poupa três moedas. A câmera precisa mostrar a van, o kit, o preparo, a entrega e a pessoa seguindo para seu destino.</p>'+
 table(['Evolução','O que muda no espaço e no trabalho'],[
 ['Barraca','Carrinho, calçada e reposição. A fila trava sem ingredientes.'],
 ['Restaurante','Duas bancadas, passe e mesas. Sincronizar o serviço sem duplicar a venda.'],
 ['Rede','Unidades competem pela mesma carga da cozinha central. Uma caixa só pertence a um veículo ou depósito por vez.'],
 ['Império','Cidades e marcas respondem a horários e preferências próprias. A primeira barraca continua visitável.']])+
 tip("Prova do salão","Um prato de 30 segundos e outro de 10 ficam prontos juntos se o mais rápido começar no segundo 20. Começar ambos no zero deixa um deles esperando 20 segundos. A mesa produz uma venda nos dois casos."),
 go('Projeto detalhado','idle/temas/restaurante/PROJETO.md')+' · '+go('Cenários executáveis','idle/temas/restaurante/simular.mjs'));
page("05 / Tema 10","A partida acontece no campo","O gestor escolhe equipe, tática e investimentos. As partidas podem ser acompanhadas do início ao fim em 3D, inclusive na várzea.",
 table(['Etapa','Cena a demonstrar','Decisão do clube'],[
 ['Várzea','Alambrado, campo gasto, moradores, vendedores, banco e arbitragem.','Cobrir o corredor esquerdo ou manter o ponta para o contra-ataque.'],
 ['Municipal','Arquibancadas, base, vestiário e portão de entrada.','Dividir o gramado entre treino, base e calendário.'],
 ['Nacional','Centro de formação, transporte e estádio com setores de torcida.','Rodar a equipe entre viagens e compromissos.'],
 ['Internacional','Arenas de identidades distintas, hotéis, túneis e delegações.','Conciliar torneios, descanso e orçamento.']],'short')+
 '<h3>Uma só versão do que aconteceu</h3><p>Posse, trajetórias, gols, arbitragem e substituições pertencem à simulação. Placar, reações e classificação usam o mesmo registro. Um gol anulado não altera o total. Rever um lance não paga a bilheteria de novo.</p>'+
 tip("Teste de interceptação","Em um ensaio linear sem atrito, um passe de 12 metros a 6 m/s chega em dois segundos. Com um defensor apto na trajetória a 6 metros, o contato ocorre perto do primeiro segundo. A bola não chega automaticamente ao destino inicial.")+
 '<p>A câmera permite acompanhar o campo, observar a movimentação de uma linha e voltar à visão da transmissão. O corredor muda quando o gestor recua o ponta. Durante a entrada do público, os transportes do bairro e as filas das catracas reagem à lotação.</p><p>A versão final deve mostrar a competição completa nas fases inicial e avançada. Um placar animado isolado, um vídeo genérico ou uma lista de resultados não substituem a disputa.</p>',
 go('Projeto e testes F01–F08','idle/temas/futebol/PROJETO.md'));

page("06 / Economia da partida","O caixa tem de fechar","O jogador precisa entender se está aumentando o preço, a capacidade, a velocidade ou a qualidade. São decisões diferentes.",
 '<h3>Uma conta de produção</h3><p>Chegam seis unidades por minuto. A primeira etapa registra quatro e a segunda entrega três. A margem é 10 por entrega. Com despesa fixa de 10 por minuto, o resultado inicial é 20.</p>'+
 table(['Ação','Custo','Entregas/min','Resultado/min'],[['Manter','0','3','20'],['Atrair mais demanda','30','3','20'],['Ampliar só o registro','40','3','20'],['Ampliar só a entrega','60','4','30'],['Ampliar os dois','100','5','40']],'tight')+
 '<p>Aumentar só a saída devolve o investimento em seis minutos. Depois disso, ampliar a entrada devolve os 40 adicionais em quatro minutos. São previsões estáveis de uma rota simples, não medições de um jogo publicado.</p>'+
 '<h3>O que apareceu na partida observada</h3><p class="note">Dez minutos com a recepção aberta em Nova York. Valores em milhares de moedas fictícias.</p><div class="bar"><b>Taxa × tempo</b><i><span style="width:49.77%"></span></i><b>98,60</b></div><div class="bar"><b>Alta do caixa</b><i><span style="width:100%"></span></i><b>198,12</b></div>'+
 tip("Implicação para o produto","Não há evidência suficiente para atribuir a diferença ao menu. Exibir o extrato por origem e horário, o que ainda está a receber e o saldo já comprometido. Separar apoio temporário e resultado operacional."),
 go('Economia do jogo','idle/ECONOMIA.md')+' · '+go('Dados medidos','fluxo-nova-york.csv'));
page("07 / Interface observada","Onde aparecem as ofertas","A referência combinava comandos de operação, incentivos e publicidade na mesma área de jogo. O esquema abaixo identifica as posições relativas na janela horizontal.",
 figure("referencia")+
 '<h3>O conflito principal</h3><p>Um helicóptero no ambiente apresentou um investidor com proposta de vídeo. O caminho de despacho da ambulância estava na emergência. O X de uma faixa inferior abriu uma oferta de remoção de anúncios em uma das tentativas.</p>'+
 tip("Regra para a nova interface","O toque em transporte deve informar rota, ocupação ou destino. Um controle de fechamento deve encerrar apenas sua própria camada. A loja deve ter uma entrada voluntária e identificada."),
 go('Posições e comportamento dos controles','economia-real/TELAS.md'));
page("08 / Loja observada","A loja por dentro","Os preços estavam distribuídos ao longo de uma coluna central. Comparar pacotes, profissionais e recursos exigia percorrer a lista.",
 figure("loja")+
 '<h3>Três saldos, três significados</h3><p>O caixa fictício financia a operação. As gemas dão acesso a trocas virtuais. A energia pode ser usada em atividades internas. Um gasto de energia não comprova compra de gemas nem receita do estúdio.</p><p>A oferta gratuita de dez unidades não foi testada. O kit menor tinha opção de abrir. Os demais apareciam por 10, 50 ou 100 gemas. Conteúdo e distribuição dos kits não foram confirmados.</p><p>As opções de energia mostravam 25 unidades por 10 gemas, 100 por 30 e 250 por 80. A intermediária rendia aproximadamente 3,33 unidades por gema, mais que as 3,125 da maior.</p>',
 go('Inventário completo · O01–O48','economia-real/INVENTARIO.md'));
const precos=ofertas.filter(o=>o.unidade==='centavos_BRL');
const preco=id=>currency(precos.find(x=>x.id===id).valor);
page("09 / Preços observados","Vinte opções com preço em reais","Idle Mega Hospital Tycoon 1.4.62, Google Play Games para Windows. Valores históricos da sessão. Nenhum pagamento foi feito.",
 table(['Pacote ou profissional','Preço','Benefício anunciado'],precos.filter(o=>o.grupo==='produto'||o.grupo==='profissional').map(o=>[o.nome, currency(o.valor),o.efeito]),'tight')+
 table(['Oferta','Semanal','Mensal','Compra única'],[['Sem anúncios',preco('O04'),preco('O05'),preco('O06')],['Gerente',preco('O07'),preco('O08'),preco('O09')]],'tight prices')+
 table(['Gemas','Preço','R$ por gema'],precos.filter(o=>o.grupo==='gemas').map(o=>[o.nome.split(' ')[0],currency(o.valor),(o.valor/100/Number(o.nome.split(' ')[0].replaceAll('.',''))).toFixed(4).replace('.',',')]),'tight')+
 '<p class="note">A remoção mensal aparecia R$ 28,00 acima da compra única. O maior lote tinha custo por gema cerca de 4,2% maior que o menor. Não se confirmou a equivalência de benefícios, a duração real ou a renovação dos planos.</p>',
 go('Preços em CSV','economia-real/ofertas.csv')+' · '+go('Cálculos e limites','economia-real/README.md'));
page("10 / Retorno","Voltar ao jogo sem perder o fio","A sessão de retorno mostrou multiplicadores e ofertas antes de um calendário diário. O recebimento comum estava na base do primeiro painel.",
 figure("retorno")+
 '<h3>Conferir a conta e o recurso entregue</h3><p>Após 5h21 indicadas, o crédito comum foi de 295,8 mil. O valor corresponde a 30 minutos a 9,86 mil/min. O gerente na tela de retorno citava duas horas. Na loja, apareciam dez. A relação entre as duas ofertas não foi confirmada.</p><p>Também havia opção de dobrar a renda por vídeo e triplicar por 20 gemas. O crédito usado na sessão foi o comum. A pesquisa não verificou o acúmulo de bônus pagos.</p><p>O primeiro cartão dizia gemas, mas o contador de energia passou de 26 a 36. As gemas permaneceram em zero. Em uma nova implementação, título, ícone, extrato e saldo devem apontar para o mesmo recurso.</p>',
 go('Como salvar e restaurar','idle/PERSISTENCIA.md')+' · '+go('Dados de retorno','MONETIZACAO.md'));
page("11 / Ritmo","Medir até recuperar o controle","Uma tela pode desaparecer antes de o jogador retomar a ação anterior. Registrar o tempo bloqueado e o tempo até voltar a executar um comando útil.",
 figure("video")+
 '<h3>Dois exemplos de interrupção</h3><p>Ao construir odontologia em duas cidades, surgiu um pedido de avaliação antes da inspeção. Em outro momento, um anúncio encobriu o hospital nas leituras de 60, 90 e 120 segundos. São três observações da tela, sem prova de três anúncios separados.</p><p>As ofertas de vídeo também incluíam um ônibus com 30 visitantes, um reforço de equipe e um investidor que mostrou 9,85 mil em caixa fictício. Os três convites foram recusados.</p><p>O responsável descreveu a experiência como maçante. O teste proposto separa espera econômica, pausa deliberada, falha de interface e interrupção comercial.</p>',
 go('Oito casos e protocolo de medição','economia-real/RITMO.md'));
page("12 / Proposta","Devolver a cena ao jogador","A operação precisa continuar legível durante avisos comuns. Tratar a tela como lugar de trabalho, com controles ligados ao objeto selecionado.",
 figure("proposto")+
 '<h3>O que pode financiar o produto</h3><p>Testar demonstração transferível, licença completa, conteúdo visual opcional e expansões originais. No restaurante, uma pintura não muda o tempo do forno. Em futebol, um uniforme não altera a habilidade. No hospital, uma decoração não afeta a espera.</p><p>Nenhum anúncio jogável, venda obrigatória para progredir ou popup comercial acionado por uma tarefa de gestão. Os valores observados na referência não definem preços para os novos temas.</p><p>Em um teste de sobreposição, duas janelas cobrem a cena entre os segundos 12 e 20. O primeiro comando útil volta no 23. Contar um episódio de onze segundos com três de recuperação.</p>',
 go('Política comercial e métricas','idle/MONETIZACAO.md'));
page("13 / Revisão","Antes de chamar de entregue","Escolha o tipo de entrega e confira a prova correspondente. Uma descrição completa de uma cena não atesta que ela já existe em execução.",
 table(['Verificação','Demonstração exigida'],[
 ['Tema','Mostrar uma decisão cuja consequência muda de verdade quando o setor muda. Completar o teste numérico da ficha.'],
 ['Mundo vivo','Ocultar a interface por 30 segundos. Observar a atividade, os agentes próximos, veículos e uma rotina independente no bairro.'],
 ['Progressão','Comparar início, unidade, rede e escala final. Mostrar mudança de arquitetura, trabalho e circulação.'],
 ['Continuidade','Interromper uma compra de teste e restaurar o mesmo instante. Conferir saldo, inventário, pessoa, câmera e histórico.'],
 ['Fluidez','Editar uma escala enquanto chegam três avisos. Exigir zero perda de edição e nenhuma abertura comercial imposta.'],
 ['Qualidade artística','Comparar modelagem com a referência quando fornecida. Verificar em movimento e no aparelho-alvo. Declarar o que ainda não foi avaliado.']])+
 '<h3>O que este estudo comprova</h3><p>A partida de referência foi encerrada com o tutorial inicial, 16/16 tarefas em Nova York e 10/20 em Roterdã. As cidades restantes, decisões alternativas e dados reais de receita do estúdio ficaram fora da amostra.</p>'+
 tip("Um bom próximo teste","Dê a uma IA apenas o guia e a frase “quero um idle de restaurante”. A resposta deve começar pela barraca, explicar o custo de antecipar a van e chegar à rede de restaurantes sem depender do histórico da conversa."),
 go('Qualidade','idle/QUALIDADE.md')+' · '+go('Provas visuais','idle/ACEITE-3D.md')+' · '+go('Encerramento da partida','RETOMADA.md'));
const two=n=>String(n).padStart(2,'0');
const sections=pages.map(({sec,tit,lead,body,ref},i)=>`<section id="p${i+1}"${i===0?' class="cover"':''}><header><span>Central Hospital Tycoon</span><span>${sec.replace(/^\d+ \/ /,"")}</span></header><article><h${i===0?1:2}>${tit}</h${i===0?1:2}><p class="lead">${lead}</p>${body}<div class="ref">${ref}</div></article><footer><span>Biblioteca de gestão 3D · ${atlas.catalogados} temas + hospital</span><span>${two(i+1)} / ${two(pages.length)}</span></footer></section>`).join('\n');
process.stdout.write('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Biblioteca Idle 3D · Manual de criação e economia</title><style>'+css+'</style><body>'+sections+'</body></html>');
