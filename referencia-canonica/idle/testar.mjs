import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync,statSync} from 'node:fs';
import {dirname,resolve,relative,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {resolver,normalizar,prepararContexto,nomesDe} from './roteador.mjs';
import {verificarRestaurante} from './temas/restaurante/simular.mjs';

const raiz=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const caminho=p=>resolve(raiz,p);
const ler=p=>readFileSync(caminho(p),'utf8').replaceAll('\r\n','\n');
const json=p=>JSON.parse(ler(p));
const executar=(...args)=>execFileSync(process.execPath,args,{cwd:raiz,encoding:'utf8'}).trim();
console.log(executar('idle/gerar.mjs','--conferir'));
console.log(executar('economia-real/gerar.mjs','--conferir'));
const indice=json('idle/INDICE-TEMAS.json'),temas=indice.temas;
const dados=json('idle/dados/operacoes.json'),base=json('idle/catalogo/temas.json');
const fichas=[...dados.map(f=>({...base.find(b=>b.id===f.id),...f})),json('idle/dados/hospital.json')];
const modelos=json('idle/dados/modelos.json');
assert.equal(indice.catalogados,60,'Rever a versão e a contagem editorial ao mudar o catálogo');
assert.equal(temas.length,61);
assert.equal(new Set(temas.map(x=>x.arquivo)).size,61);
assert.equal(new Set(temas.map(x=>x.modelo)).size,8);
assert.equal(temas.filter(t=>t.id==='H').length,1);
assert.equal(new Set(base.filter(t=>t.url).map(t=>t.url)).size,53);
assert.equal(ler('idle/catalogo/temas.csv').trim().split('\n').length,61);
const siglas=new Set(),rotas=new Map();
let aliases=0,consultas=0,links=0;
for(const f of fichas){
  const t=temas.find(t=>t.id===f.id);
  assert.ok(t);assert.equal(t.tema,f.tema);
  const md=ler(t.arquivo);
  for(const campo of ['tema','nome','unidade','fluxo','decisao','inicio','opcaoA','opcaoB','regra','excecao','teste','medir','liquidacao','tela','marco','acao3d','entorno']){
    assert.ok(f[campo]?.trim()&&md.includes(f[campo]),f.id+' '+campo);
  }
  assert.equal(f.fases.length,4);
  assert.equal(new Set(f.fases).size,4);
  f.fases.forEach(s=>assert.ok(s.trim()&&md.includes(s)));
  assert.ok(md.includes('Piko')&&md.includes('AAA')&&md.includes('V01')&&md.includes('3D'));
  assert.ok(f.aliases.length>=3);
  assert.ok(!siglas.has(f.teste));siglas.add(f.teste);
  aliases+=f.aliases.length;
  for (const n of nomesDe(f)){
    assert.ok(!rotas.has(n)||rotas.get(n)===f.id,'Conflito de nome '+n);
    rotas.set(n,f.id);
  }
  for(const q of [f.id,f.slug,f.tema,f.nome,...f.aliases]){
    const entrada=q===f.id?q:'Quero fazer um idle de '+q;
    const result=resolver(entrada,temas);
    assert.equal(result.tipo,'tema',entrada);
    assert.equal(result.principal,f.id,entrada);
    assert.equal(result.caminho,t.arquivo);
    result.arquivos.forEach(p=>assert.ok(existsSync(caminho(p)),p));
    consultas++;
  }
  const contexto=prepararContexto(resolver(f.id,temas),fichas,modelos);
  assert.ok(contexto.includes(f.teste)&&contexto.includes(f.acao3d)&&contexto.includes(f.fases[3]));
  assert.ok(contexto.includes("Piko")&&contexto.includes("3D"));
}
console.log(aliases+' termos cadastrados, '+consultas+' consultas por nome, ID, slug ou sinônimo conferidas.');
const amostras=[
  ['Quero criar um idle de restaurante utilizando nossa receita de bolo.','tema','45'],
  ['Use https://github.com/HERNESTOAUGUSTO/Central-Hospital-Tycoon/blob/main/AGENTS.md e o guia idle/INICIO-AQUI.md. Quero fazer um idle de restaurante. Prepare a especificação do protótipo, com os testes de lógica e de entrega 3D.','tema','45'],
  ['Use o método do projeto Central Hospital Tycoon e faça um idle de futebol','tema','10'],
  ['Quero um idle de futebol usando a receita de bolo','tema','10'],
  ['Quero a receita de bolo para uma loja de bolos','tema','53'],
  ['Quero um jogo sobre a várzea','tema','10'],
  ['Faça a barraquinha de cachorro-quente evoluir até um império','tema','45'],
  ['Desenvolva a ficha 45 em 3D','tema','45'],
  ['Quero um restaurante especializado em sushi','tema','36'],
  ['Quero um restaurante ou uma hamburgueria','esclarecer',null],
  ['Quero um supermercado em vez de uma clínica','tema','05'],
  ['restaurante','tema','45'],['ID 45','tema','45'],['id 5','tema','05'],
  ['Quero criar um idle de RESTAURANTE com visual AAA','tema','45'],
  ['um restaurante de sushi','tema','36'],['Quero um idle de futebol na várzea','tema','10'],
  ['restaurante na estação de trem','combinar','45','43'],['estação de trem com restaurante','combinar','43','45'],
  ['restaurante ou supermercado','esclarecer',null],['hotel','esclarecer',null],['oficina','esclarecer',null],
  ['restaurante e aeroporto','combinar','45','29'],['quero um idle de hospital','tema','H'],
  ['quero só o plano para restaurante, sem hospital','tema','45'],
  ['Não quero um hospital, quero um restaurante','tema','45'],
  ['sem minigames, quero um idle de clube de futebol','tema','10'],
  ['quero um idle de estação ferroviária','tema','43'],['livraria','tema','04'],['biblioteca','tema','06'],
  ['escola de futebol','esclarecer',null],['hotel de pets','tema','57'],['fliperama retrô','tema','02'],
  ['clínica veterinária','novo',null],['oficina mecânica','novo',null],
  ['idle de pizzaria com delivery','novo',null],['jardim de luz','novo',null],
  ['lavanderia','novo',null],['idle de barbearia','novo',null],['idle de relojoaria','novo',null],
  ['','listar',null],['999','listar',null],['quero um idle','listar',null]
];
for(const [str,tipo,id,apoio] of amostras){
  const r=resolver(str,temas);
  assert.equal(r.tipo,tipo,str);assert.equal(r.principal,id,str);
  if(apoio)assert.equal(r.opcoes[1],apoio,str);
  assert.equal(r.pedido,str.trim());
  assert.equal(resolver(str,fichas).tipo,tipo,str);
  assert.ok(prepararContexto(r,fichas,modelos).includes('3D'));
  r.arquivos.forEach(p=>assert.ok(existsSync(caminho(p)),p));
}
const consultar=(q,formato)=>executar('idle/buscar.mjs',q,formato);
assert.equal(JSON.parse(consultar("restaurante","--json")).principal,'45');
assert.match(consultar('45','--ficha'),/barraca de cachorro-quente/i);
assert.match(consultar('futebol','--contexto'),/várzea/i);
assert.match(consultar('supermercado','--contexto'),/dez frutas/i);
console.log(amostras.length+' cenários de roteamento e quatro consultas reais pela CLI conferidos.');

function arquivos(pasta){
  return readdirSync(pasta,{withFileTypes:true}).flatMap(e=>{
    if(e.name.startsWith('.')||e.name==='node_modules'||e.isSymbolicLink())return [];
    const c=resolve(pasta,e.name);
    return e.isDirectory()?arquivos(c):e.name.endsWith('.md')?[c]:[];
  });
}
const docs=arquivos(raiz);
function ancoras(texto) {
  return new Set([
    ...[...texto.matchAll(/^#+\s+(.+)$/gm)].map(m=>m[1].trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,'').replace(/ /g,'-')),
    ...[...texto.matchAll(/<a (?:id|name)="([^"]+)"/g)].map(m=>m[1])
  ]);
}
const arquivosMD=new Map(docs.map(p=>[p,ler(p)]));
const hash=new Map(docs.map(p=>[p,ancoras(arquivosMD.get(p))]));
const erros=[];
for(const [doc,conteudo] of arquivosMD){
  for(const m of conteudo.matchAll(/\]\(([^)]+)\)/g)){
    const url=m[1];if(/^https?:\/\//i.test(url))continue;
    const [p,tag]=url.split('#');
    const alvo=p?resolve(dirname(doc),decodeURIComponent(p)):doc;
    const label=relative(raiz,doc)+' → '+url;
    if(!alvo.startsWith(raiz+sep)||!existsSync(alvo)||!statSync(alvo).isFile()){erros.push(label);continue}
    if(alvo.endsWith('.md')&&!arquivosMD.has(alvo))erros.push('Capitalização inválida '+label);
    if(tag&&hash.has(alvo)&&!hash.get(alvo).has(decodeURIComponent(tag)))erros.push('Âncora ausente '+label);
    links++;
  }
}
assert.deepEqual(erros,[]);
console.log(docs.length+' Markdown, '+links+' referências internas verificadas. URLs externas fora do teste.');
assert.equal(verificarRestaurante().length,6);
console.log(executar('idle/verificar.mjs'));
const hist=ler('DIARIO.md')+'\n'+ler('MONETIZACAO.md');
for(let n=1;n<=30;n++)assert.ok(new RegExp('^#{2,3} .*?E'+String(n).padStart(2,'0')+'\\b','m').test(hist),'Falta evidência E'+n);
for(let n=1;n<=21;n++)assert.ok(new RegExp('^(?:## |\\*\\*)P'+String(n).padStart(2,'0')+'\\b','m').test(hist),'Falta proposta P'+n);
assert.ok(ler('RETOMADA.md').includes('10/20')&&ler('RETOMADA.md').includes('16/16'));
console.log('OK · conteúdo, cenários e navegação. Não comprova execução gráfica ou mercado.');
