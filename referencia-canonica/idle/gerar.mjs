// Reconstrói apenas os arquivos de consulta derivados. Execute com --conferir para não escrever.
import {readFileSync,existsSync,writeFileSync,mkdirSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {normalizar} from './roteador.mjs';

const raiz=dirname(fileURLToPath(import.meta.url));
const ler=p=>readFileSync(resolve(raiz,p),'utf8').replaceAll('\r\n','\n');
const dados=p=>JSON.parse(ler(p));
const conferir=process.argv.includes('--conferir');
const saidas=new Map();
const gerar=(p,s)=>saidas.set(p,s.trimEnd()+'\n');
const basicos=dados('catalogo/temas.json');
const operacoes=dados('dados/operacoes.json');
const modelos=dados('dados/modelos.json');
const hospital=dados('dados/hospital.json');
assert.equal(basicos.length,operacoes.length,'Fichas e catálogo divergentes');
assert.equal(new Set(basicos.map(x=>x.id)).size,basicos.length);
assert.equal(hospital.id,'H');
const especiais={'45':'PROJETO.md','10':'PROJETO.md',H:'ESCOPO.md'};
const temas=[...operacoes.map(f=>{
  const original=basicos.find(r=>r.id===f.id);
  assert.ok(original, 'ID sem entrada editorial '+f.id);
  return {...original,...f};
}),hospital].map(f=>{
  assert.match(f.slug,/^[a-z0-9]+(-[a-z0-9]+)*$/);
  assert.match(f.id,/^(?:\d{2,3}|H)$/);
  assert.ok(Object.hasOwn(modelos,f.modelo));
  const pasta='idle/temas/'+f.slug+'/';
  return {...f,arquivo:pasta+'README.md',...(especiais[f.id]?{projeto:pasta+especiais[f.id]}:{})};
});
assert.equal(new Set(temas.map(f=>f.slug)).size,temas.length);
assert.equal(new Set(temas.map(f=>f.id)).size,temas.length);

const porNome=[...temas].sort((a,b)=>normalizar(a.tema)<normalizar(b.tema)?-1:1);
const indice={
  versao:2,base:"Caminhos relativos à raiz do repositório",
  direcao:"Mundo 3D vivo em todas as fases. Sem jogo em cards ou planilhas.",
  leiaPrimeiro:"idle/INICIO-AQUI.md",visual:"idle/DIRECAO-3D.md",foraDoCatalogo:"idle/ADAPTACAO.md",
  catalogados:basicos.length,projetoPrincipal:"H",
  temas:temas.map(({id,slug,tema,nome,familia,aliases,modelo,arquivo,projeto})=>
    ({id,slug,tema,nome,familia,aliases,modelo,arquivo,...(projeto?{projeto}:{})}))
};
gerar('INDICE-TEMAS.json',JSON.stringify(indice,null,2));

gerar('INDICE.md',`# Encontre o jogo pelo nome da atividade

[Como escolher](INICIO-AQUI.md) · [Contexto offline](guia.html) · [Dados para IA](INDICE-TEMAS.json) · [Tema que não existe](ADAPTACAO.md)

Pesquise o nome comum com Ctrl+F. Cada link abre uma ficha de trabalho. O número permanece o mesmo do atlas. A letra H identifica o hospital, fora dos ${basicos.length} temas numerados.

| Pedido | Escolha | Quando mudar |
|---|---|---|
| Idle de restaurante | [45 · Restaurante](temas/restaurante/README.md) | Sushi com esteira → [36](temas/sushi/README.md). Hambúrguer → [34](temas/hamburgueria/README.md). Pizzaria → [variante](exemplos/PIZZARIA.md). |
| Futebol | [10 · Clube](temas/futebol/README.md) | A escola do clube pode aproveitar as reservas do tema [30](temas/escola/README.md). |
| Fazenda | [09 · Produção](temas/fazenda/README.md) | Turismo rural → [47](temas/fazenda-turistica/README.md). Cultivo orbital → [60](temas/estufa-orbital/README.md). |
| Escola | [30 · Campus](temas/escola/README.md) | Organizar uma sala → [03](temas/sala-de-aula/README.md). Vida estudantil → [39](temas/clubes-escolares/README.md). |
| Fliperama | [48 · Liga](temas/fliperama/README.md) | Consertar gabinetes retrô → [02](temas/arcade-retro/README.md). |
| Hospital | [H · Central Hospital Tycoon](temas/hospital/README.md) | Resgate aéreo insular → [58](temas/resgate-aereo/README.md). |

## Índice alfabético

| Atividade e ficha | Nome de trabalho | Termos para busca |
|---|---|---|
${porNome.map(t=>'| ['+t.id+' · '+t.tema+']('+t.arquivo.slice(5)+') | '+t.nome+' | '+t.aliases.join(', ')+' |').join('\n')}

## Se não encontrou

A ausência de uma palavra no índice não limita o tema. Siga [adaptação](ADAPTACAO.md), escolha um [modelo de operação](MODELOS.md) e registre as diferenças na [ficha editável](FICHA-TEMA.md). Os atalhos são hipóteses, não proibições de criar uma variante.

Arquivo produzido por [gerar.mjs](gerar.mjs). [Como atualizar o índice](MANUTENCAO.md).`);

gerar('MODELOS.md',`# Oito modelos de operação

Escolha pelo problema mais importante que o gestor resolve. Uma pizzaria pode combinar lotes de forno com uma rede de entregas. Um hospital tem fluxo de atendimento, ocupação de leitos e rotas de transporte. No primeiro teste, isole uma decisão e meça uma consequência.

[Adaptação](ADAPTACAO.md) · [Simulação](MOTOR.md) · [Economia](ECONOMIA.md) · [Índice](INDICE.md)

${Object.entries(modelos).map(([k,m])=>`## ${m.nome}

${m.uso}

**Estados.** ${m.estados}.

**Como processar.** ${m.processar}

**Na ausência.** ${m.retorno}

**Teste mínimo.** ${m.teste}

**Exemplos.** ${temas.filter(f=>f.modelo===k).map(t=>'['+t.id+' · '+t.tema+']('+t.arquivo.slice(5)+')').join(' · ')}`).join('\n\n')}

Ao combinar modelos, defina quem detém cada recurso, em que instante ele troca de dono e qual evento paga. Um pedido que deixa o forno e viaja de moto não é uma segunda venda ao trocar de sistema.`);

function extra(f){
  if(f.id==='45')return '**Comece com a barraca de cachorro-quente.** A primeira decisão é antecipar a reposição. Com quatro clientes, dois kits, preparo de 15 s e reposição aos 40 s, servir três até o segundo 60. Pagar 3 para antecipar a mesma reposição para o segundo 25 permite servir os quatro. O caso de duas bancadas abaixo entra quando o salão abrir. [Projeto detalhado](PROJETO.md) · [Teste executável](simular.mjs) · [Variante de pizzaria](../../exemplos/PIZZARIA.md).';
  if(f.id==='10')return '**Partida completa desde a várzea.** Jogadores, bola, árbitros, banco e torcida atuam em 3D até a competição internacional. Placar e reações são derivados dos eventos. [Projeto de futebol, passe de teste e critérios F01 a F08](PROJETO.md).';
  if(f.id==='H')return '**Diretriz do responsável.** Sem minigames, procedimentos manuais ou anúncios jogáveis. O gestor administra recursos, equipes e filas. [Escopo original e prioridades](ESCOPO.md) · [Campanha e teste de fluidez](../../../SIMULACAO.md) · [Relatório da pesquisa encerrada](../../../RELATORIO.md).';
  if(['34','36','59'].includes(f.id))return 'O negócio começa na barraca de cachorro-quente. Use o [teste da barraca](../restaurante/PROJETO.md) e abra a especialização abaixo com o capital da primeira etapa. Mantenha o endereço original como ponto de retirada.';
  if(f.familia==='Esportes e carreiras')return 'Mostrar as disputas por inteiro no mundo tridimensional, desde a primeira prova local até o estágio avançado. Destacar uma decisão da equipe com efeito observável na disputa. Acompanhamento em tempo normal e aceleração são opções do gestor.';
  return '';
}
for(const f of temas){
  const m=modelos[f.modelo];
  const ref=f.url?'[Fonte do tema]('+f.url+')'+(f.alternativa?' · [Fonte alternativa consultada]('+f.alternativa+')':'')+' · ':'';
  const adendo=extra(f);
  gerar(f.arquivo.slice(5),`# ${f.id} · ${f.tema} — ${f.nome}

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**${f.familia} · ${m.nome}.** ${f.id==='H'?'Código H.':'Conceito de trabalho '+f.id+'.'} Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

${adendo?adendo+'\n\n':''}**Decisão do gestor.** ${f.decisao}

## O que acontece em cena

${f.fluxo}

- **Unidade contada** · ${f.unidade}.
- **Ação principal em 3D.** ${f.acao3d}
- **Entorno vivo.** ${f.entorno}
- **Ao selecionar.** ${f.tela}

## Cenário para comparar duas decisões

${f.inicio}

| Alternativa | Consequência |
|---|---|
| A | ${f.opcaoA} |
| B | ${f.opcaoB} |

**O que registrar.** ${f.liquidacao}

**Automação.** ${f.regra}

**Falha e recuperação.** ${f.excecao}

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. ${m.estados[0].toUpperCase()+m.estados.slice(1)}.
3. ${m.processar}
4. ${m.retorno}
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
${f.fases.map((fase,i)=>'| '+['Início','Unidade','Rede','Escala final'][i]+' | '+fase+' |').join('\n')}

**Marco do cenário.** ${f.marco}

**Expansão.** ${f.expansao}. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** ${f.teste}
- **Indicador.** ${f.medir}
- **Cena de demonstração na fase correspondente.** ${f.cena} Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

${ref}${f.id!=='H'?'[Ficha editorial e procedência](../../catalogo/README.md#tema-'+f.id+') · ':''}[Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.`);
}

// Página estática, independente de rede. Links nos roteiros exportados apontam para o GitHub.
const baseGit='https://github.com/HERNESTOAUGUSTO/Central-Hospital-Tycoon/blob/main/';
const caminhos=[...temas.flatMap(t=>[t.arquivo,t.projeto]).filter(Boolean),
  ...['INICIO-AQUI','ADAPTACAO','FICHA-TEMA','DIRECAO-3D','ACEITE-3D','ENTREGA','QUALIDADE',
      'MOTOR','ECONOMIA','PROGRESSAO','PERSISTENCIA','INTERFACE','PRODUCAO-3D','REFERENCIA-PIKO','MONETIZACAO',
      'exemplos/PIZZARIA','exemplos/JARDIM','exemplos/RESTAURANTE-ESTACAO'].map(s=>'idle/'+s+'.md')];
const docs={};
for(const arquivo of caminhos){
  const local=arquivo.slice(5);
  const conteudo=saidas.get(local)??ler(local);
  docs[arquivo]=conteudo.replace(/\]\((?!https?:)([^)]+)\)/g,(_,src)=>']('+new URL(src,baseGit+arquivo).href+')');
}
const fonte=ler('fontes/guia.html');
const funcoes=ler('roteador.mjs').replace(/^export function /gm,'function ');
const serializar=o=>JSON.stringify(o).replaceAll('<','\\u003c');
gerar('guia.html',fonte.replace('/*FUNCOES*/',()=>funcoes)
  .replace('/*DADOS*/',()=>serializar({temas,modelos,docs})));

const registros=temas.filter(f=>f.id!=='H');
const categorias=[...new Set(registros.map(f=>f.familia))];
const grupos=categorias.map(familia=>'- **'+familia+'** · '+registros.filter(t=>t.familia===familia).map(t=>'['+t.id+' '+t.nome+'](#tema-'+t.id+')').join(' · '));
const partes=registros.map(t=>{
  const ref=t.url?'['+t.fonte+(t.alternativa?' · wiki indicada':'')+']('+t.url+')'+
    (t.alternativa?' · ['+(t.id==='10'?'Manual da EA':'Página do jogo')+']('+t.alternativa+')':''):
    (t.conceito.match(/\d+/g)||[]).map(id=>'[Ver '+id+'](#tema-'+id+')').join(' · ')+(t.id==='58'?' · [Hospital](../temas/hospital/README.md)':'');
  return `<a id="tema-${t.id}"></a>

### ${t.id} · ${t.nome}

**${t.familia}** · ${t.escopo} · ${t.conceito}

[Guia de implementação e mundo 3D](../${t.arquivo.slice(5)}) · ${ref}

${t.fluxo}

- **Decisão.** ${t.decisao}
- **Automação.** ${t.automatizar}
- **Expansão.** ${t.expansao.replace(/\.$/,'')}.
- **Cena para teste.** ${t.cena}
- **Medida operacional.** ${t.metrica.replace(/\.$/,'')}.`;
});
gerar('catalogo/README.md',ler('fontes/introducao-atlas.md').trimEnd()+'\n\n## Índice por família\n\n'+grupos.join('\n')+'\n\n## Fichas de conceito\n\n'+partes.join('\n\n'));
gerar('catalogo/catalogo.html',ler('fontes/atlas.html')
  .replace('/*TOTAL*/',String(registros.length))
  .replace('/*FUNCOES*/',()=>funcoes)
  .replace('/*DADOS*/',()=>serializar(registros)));
const campos=Object.keys(basicos[0]);
const csv=[campos,...basicos.map(r=>campos.map(k=>r[k]))].map(a=>a.map(s=>'"'+String(s).replaceAll('"','""')+'"').join(';')).join('\n');
gerar('catalogo/temas.csv','\uFEFF'+csv);

for(const [arquivo,conteudo] of saidas){
  const path=resolve(raiz,arquivo);
  if(conferir){
    assert.ok(existsSync(path),'Arquivo ausente: '+arquivo);
    assert.equal(ler(arquivo)===conteudo,true,'Refaça a geração de '+arquivo);
  }else{
    mkdirSync(dirname(path),{recursive:true});
    writeFileSync(path,conteudo);
  }
}
console.log((conferir?'Conferidos':'Gerados')+' '+saidas.size+' documentos derivados, incluindo '+temas.length+' fichas.');
