// Busca local e determinística. A mesma função atende o terminal e a página offline.
export function normalizar(valor) {
  return String(valor ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
}

export function nomesDe(ficha) {
  return [...new Set([ficha.slug, ficha.tema, ficha.nome, ...ficha.aliases].map(normalizar))].filter(Boolean);
}

const grupos = {
  "oficina":["55","02"],"hotel":["57","40","31"],"loja":["05","33","51","04","50"],
  "comida":["45","34","27","36","53","59"],"esporte":["10","11","21","22","37","38","42","44"],
  "esportes":["10","11","21","22","37","38","42","44"],"educacao":["03","30","39","56"],
  "parque":["32","41","28"],"cozinha":["45","34","59"],"salao":["01","48","45"],
  "transporte":["43","29","49","16"],"turismo":["31","35","40","52","47"],
  "academia":["38","30"],"navio":["49","52"],"animal":["57","28","44"],"animais":["57","28","44"],
  "livros":["04","06"],"pessoas":["10","12","30"],"escola futebol":["10","30"]
};
const ignorar = new Set("quero um uma uns umas eu criar crie faz fazer faca monte montar desenvolva desenvolver meu minha o a os as de do dos da das para sobre em no na nos nas e com jogo jogos idle idles tycoon simulador sim simulacao gestao estilo tipo projeto tema temas nossa nosso receita bolo 3d aaa gostaria por favor me planejar planeje gerenciar precisa preciso queria um novo".split(" "));
const variantes = [
  {termos:["pizzaria","pizzarias","pizza","pizzas","delivery de pizza"],apoios:["45","34"],arquivo:"idle/exemplos/PIZZARIA.md"},
  {termos:["jardim de luz","jardim que cresce com a luz","jardim solar","jardim de corais"],apoios:["60","19"],arquivo:"idle/exemplos/JARDIM.md"},
  {termos:["oficina mecanica","oficina de carros","mecanica de automoveis","oficina automotiva"],apoios:["55","11"]},
  {termos:["lavanderia","lavanderias"],apoios:["34","55"]},
  {termos:["padaria","padarias","panificadora"],apoios:["53","27"]},
  {termos:["estacao espacial"],apoios:["19","60"]},
  {termos:["clinica veterinaria","hospital veterinario","veterinaria"],apoios:["H","57"]},
  {termos:["hotel de luxo","hotel urbano"],apoios:["40","31"]}
];

function separar(pedido) {
  const partes=String(pedido).replace(/https?:\/\/[^\s]+/giu," ").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()
    // Expressões sobre o método e o caminho do repositório não são temas extras.
    .replace(/\breceita[- ]+de[- ]+bolo\b/g," ")
    .replace(/\b(?:na pasta|no repositorio|do repositorio|no padrao do|da biblioteca|do projeto|do repo|do github)\s+(?:hernestoaugusto\/)?central[- ]hospital[- ]tycoon\b/g," ")
    .replace(/\b(?:em vez de|ao inves de|nao(?:\s+(?:quero|use|usar|incluir|faca|preciso|deve ter))?|sem|exceto|menos|excluir|evitar|nem|not|without)\b/g," __menos__ ")
    .replace(/\b(?:prefiro|mas|porem|quero|faca|use|incluir|e sim)\b/g," __mais__ ")
    .split(/(__menos__|__mais__|[.,;!?\n])/);
  let negativo=false;
  const ok=[],excluido=[];
  for(const parte of partes){
    if (parte==="__menos__") {negativo=true;continue}
    if (parte==="__mais__"||/^[.,;!?\n]$/.test(parte)) {negativo=false;continue}
    const texto=normalizar(parte);
    if(texto)(negativo?excluido:ok).push(texto);
  }
  return {texto:ok.join(" "),excluido};
}

function termosNoTexto(texto,termo){
  return (" "+texto+" ").includes(" "+termo+" ");
}

export function resolver(pedido, fichas) {
  const entrada=String(pedido??"").trim();
  const limpo=normalizar(entrada);
  const porId=new Map(fichas.map(t=>[t.id,t]));
  function resultado(tipo,ids,motivo,extra={}){
    const opcoes=[...new Set(ids)].filter(id=>porId.has(id));
    const usados=opcoes.map(id=>porId.get(id));
    const principal=tipo==="tema"||tipo==="combinar"?usados[0]:undefined;
    const arquivos=[...(principal?usados.map(t=>t.arquivo):[]),
      ...(principal?.projeto?[principal.projeto]:[]),...(extra.exemplo?[extra.exemplo]:[]),
      ...(tipo==="novo"||tipo==="combinar"?["idle/ADAPTACAO.md","idle/FICHA-TEMA.md"]:[]),
      ...(tipo==="esclarecer"||tipo==="listar"?["idle/INDICE.md"]:[]),
      "idle/DIRECAO-3D.md","idle/ACEITE-3D.md","idle/INICIO-AQUI.md","idle/MONETIZACAO.md","economia-real/RITMO.md"];
    return {pedido:entrada,tipo,principal:principal?.id??null,opcoes,motivo,
      caminho:principal?.arquivo??arquivos[0],arquivos:[...new Set(arquivos)],...extra};
  }
  const id=/^(?:(?:tema|ficha|id|numero|codigo) )?(\d{1,3}|h)$/.exec(limpo) ?? /\b(?:tema|ficha|id|codigo) (\d{1,3}|h)\b/.exec(limpo);
  if (id) {
    const chave=id[1]==="h"?"H":id[1].padStart(2,"0");
    return porId.has(chave)?resultado("tema",[chave],"Identificador exato."):
      resultado("listar",[],"O identificador não existe no índice. Verifique o código ou use um nome.");
  }
  const {texto,excluido}=separar(entrada);
  const aviso=excluido.length?{termosExcluidos:excluido}:{};
  const foco=texto.split(" ").filter(w=>!ignorar.has(w)).join(" ");
  const candidatos=[];
  for(const ficha of fichas){
    for(const termo of nomesDe(ficha)){
      if(!termosNoTexto(texto,termo))continue;
      const pos=(" "+texto+" ").indexOf(" "+termo+" ");
      candidatos.push({id:ficha.id,termo,pos,ate:pos+termo.length});
    }
  }
  const melhores=candidatos.filter(x=>!candidatos.some(y=>y.pos<=x.pos&&x.ate<=y.ate&&y.termo.length>x.termo.length))
    .sort((a,b)=>a.pos-b.pos||b.termo.length-a.termo.length);
  const ids=[...new Set(melhores.map(x=>x.id))];
  const variante=variantes.find(v=>v.termos.some(t=>termosNoTexto(texto,t)));
  const lista=Object.hasOwn(grupos,foco)?grupos[foco]:null;
  if (lista && !melhores.some(m=>m.termo.includes(" "))) return resultado("esclarecer",lista,"O termo permite operações diferentes. Escolha o que o jogador vai administrar.",aviso);
  if (variante && (!ids.length || variante.apoios.includes(ids[0]))) {
    return resultado("novo",variante.apoios,"Variante sem ID próprio. Use as propostas indicadas como apoio e preserve o pedido original.",
      {...aviso,...(variante.arquivo?{exemplo:variante.arquivo}:{})});
  }
  if (!ids.length) {
    if(!foco)return resultado("listar",[],"Falta indicar a atividade. Escolha um tema ou descreva o que deve evoluir.",aviso);
    return resultado("novo",[],"Nenhum termo cadastrado. Modele uma operação própria e mantenha o tema informado.",aviso);
  }
  const detalhe={...aviso,correspondencias:melhores.map(m=>m.termo)};
  if(ids.includes("45")&&ids.some(id=>["34","36"].includes(id))&&ids.length===2&&!/\b(ou|versus|vs|comparar|compare|e)\b/.test(texto)){
    return resultado("tema",ids.filter(id=>id!=="45"),"A especialidade de alimentação é mais específica do que o restaurante genérico.",detalhe);
  }
  if (ids.length===1) return resultado("tema",ids,"Uma ficha corresponde ao núcleo do pedido. Preserve os qualificadores e as restrições da frase.",detalhe);
  if (/(^| )(ou|versus|vs|comparar|compare|alternativa|entre)( |$)/.test(texto) || ids.length>2 ||
      melhores.some(m=>melhores.some(o=>m.id!==o.id&&m.termo===o.termo))){
    return resultado("esclarecer",ids,"Há mais de uma alternativa. Compare as decisões e confirme o foco antes de produzir uma versão única.",detalhe);
  }
  const par=ids.includes("45")&&ids.includes("43");
  return resultado("combinar",ids,"Hipótese de combinação. Use a primeira operação como principal e uma restrição da segunda. Confira se o pedido inverte essa ordem.",
    {...detalhe,...(par&&ids[0]==="45"?{exemplo:"idle/exemplos/RESTAURANTE-ESTACAO.md"}:{})});
}

// Produz texto autocontido para IAs sem acesso direto aos arquivos.
export function prepararContexto(res, fichas, modelos) {
  const selecionados=res.opcoes.map(id=>fichas.find(f=>f.id===id));
  const principal=selecionados[0];
  const linhas=[
    "BIBLIOTECA IDLE • PEDIDO DO USUÁRIO",
    JSON.stringify(res.pedido),
    "",
    "Responda no idioma do pedido. Preserve as restrições. Se o usuário disse “receita de bolo”, interprete a expressão como o método da biblioteca salvo indicação culinária explícita. Identifique se a pessoa quer explicação, documento, protótipo ou jogo completo. Se pediu implementação, construa e teste a versão solicitada no destino disponível. Se pediu só planejamento, entregue a especificação.",
    "Seleção sugerida — "+res.motivo,
    "A busca usa palavras cadastradas. Confira o sentido, as negações, a plataforma e os qualificadores originais antes de aplicar as sugestões.",
  ];
  if (res.tipo==="listar"||res.tipo==="esclarecer") {
    linhas.push("Compare as alternativas abaixo. Se for preciso um único jogo e a decisão mudar a operação, pergunte qual atividade deve ser o foco.");
    for(const f of selecionados)linhas.push(f.id+" · "+f.tema+" — "+f.decisao);
    if(!selecionados.length)linhas.push("Tente escrever restaurante, futebol, hospital ou outra atividade que queira administrar.");
  } else if (res.tipo==="novo") {
    linhas.push("TEMA NOVO. Não atribua um ID nem finja que já há projeto pronto. Escreva em uma frase o que se administra, o que entra, o recurso disputado, o que muda e o instante em que a entrega termina. Escolha fluxo, reserva, estoque, lote, rota, território, projeto ou temporada. Se não houver clientes, use recurso físico, ciclo ou condição de mundo. Construa duas alternativas numéricas e uma exceção.");
    for(const f of selecionados)linhas.push("Apoio opcional "+f.id+" · "+f.tema+" — "+f.regra);
    if(res.exemplo?.includes("PIZZARIA"))linhas.push("Pizzaria • Começar na barraca de cachorro-quente. Na fase de pizzaria, um forno assa 4 pizzas em 8 minutos. Dez pedidos exigem 3 fornadas. A 5 minutos de trajeto depois de cada lote, as últimas duas chegam no minuto 29 se houver transporte disponível. Teste a falta de entregador.");
    if(res.exemplo?.includes("JARDIM"))linhas.push("Jardim • Definir um recurso limitado por ciclo de luz e um limiar de crescimento. Só uma germinação por planta. Não criar filas de clientes por hábito.");
  } else {
    const f=principal,m=modelos[f.modelo];
    linhas.push("",f.id+" · "+f.tema+" — "+f.nome,
      ...(f.id==="45"?["ESTÁGIO 1 • Comece na barraca de cachorro-quente. A decisão de cardápio e a coordenação de dois pratos pertencem ao estágio 2, com salão aberto."]:[]),
       "Fluxo • "+f.fluxo, "Unidade • "+f.unidade+".", "Decisão • "+f.decisao,
      "Cenário de teste fictício. "+f.inicio,"A. "+f.opcaoA,"B. "+f.opcaoB,
      "Liquidação. "+f.liquidacao,"Automação. "+f.regra,"Exceção. "+f.excecao,
       "Modelo • "+m.nome+" — "+m.estados+". "+m.processar,
      "Na ausência. "+m.retorno,"Primeiro marco. "+f.marco,"Evolução. "+f.expansao+".",
       "Fases físicas • "+f.fases.join(" → ")+".","Ação em cena. "+f.acao3d,
      "Bairro e tráfego. "+f.entorno,"Detalhe ao selecionar. "+f.tela,
      "Teste de mesa. "+f.teste,"Métrica. "+f.medir);
    if(f.id==="45")linhas.push("Comece pela barraca de cachorro-quente. Antes do salão, use quatro pedidos, dois kits pagos, 15 s por pedido, caixa 20 e venda 6. Dois kits chegam no segundo 40, ou no 25 por 3 moedas. No segundo 60, são 3 entregas e saldo 38 ou 4 e saldo 41. No segundo 70, são 4 e saldo 44 ou 41. No salão, use o cenário de dois pratos acima, um crédito por comanda.");
    if(f.id==="10")linhas.push("Exibir partidas completas em 3D ao vivo desde a várzea até os grandes estádios internacionais. Simular atletas com posições, bola e contatos, arbitragem, torcida, substituições, táticas, calendário e caixa. Um gol anulado não entra no placar. Repetição de lance não paga novamente.");
    if(f.id==="H")linhas.push("Gestão hospitalar original. Não incluir minigames, procedimentos manuais ou anúncios jogáveis. Não transplantar preços observados em outro jogo.");
    if(res.tipo==="combinar")linhas.push("Restrição adicional de "+selecionados[1].tema+". "+selecionados[1].inicio+" Importar uma restrição, ajustar as unidades e manter um único caixa e uma única métrica principal. Não transpor números incompatíveis automaticamente.");
  }
  linhas.push("",
    "DIREÇÃO OBRIGATÓRIA • 100% dos jogos em 3D. Objetivo AAA e piso de modelagem Piko a demonstrar com a imagem do responsável. Não declarar comparação aprovada sem referência e execução. Pessoas, veículos, imóveis, cidade e ação principal vivos em 3D desde o início. Mostrar plano próximo, arredores e horizonte. Contato físico, animações, iluminação e deslocamento coerentes. Sem dashboard, mosaico de cards, planilha ou vídeo substituindo a partida. Esconder a interface por 30 s deve manter a operação compreensível. Em jogos de restaurante, evoluir da barraca de cachorro-quente ao império. Em esportes, mostrar a disputa inteira em 3D.",
    "RITMO • Rotina automática, decisão de gestão com consequência, prêmio automático, avisos não bloqueantes, sem minigames obrigatórios ou interrupção comercial. Permitir pausa, avanço e planejamento. Separar caixa fictício e monetização. Fechar um painel deve restaurar a ação sem disparar uma loja. Conservar a edição e o foco quando avisos coincidirem. Não copiar identidade de referências.",
    "PROVA • Entregar a cena de abertura, as escolhas e seus custos, progressão, regra delegável, salvamento e retorno sem repetir lançamentos. Testar uma escolha, um bloqueio e uma recuperação. Distinguir hipótese, cálculo e execução real. Não afirmar que o jogo foi jogado ou validado sem evidência.",
     "Arquivos de apoio • "+res.arquivos.join(" · "),
    "https://github.com/HERNESTOAUGUSTO/Central-Hospital-Tycoon");
  return linhas.join("\n");
}
