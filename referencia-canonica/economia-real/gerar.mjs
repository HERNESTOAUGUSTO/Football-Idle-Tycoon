// Reconstrói o inventário e mapas da pesquisa com os valores históricos.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const ler=p=>readFileSync(new URL(p,import.meta.url),'utf8').replaceAll('\r\n','\n');
const emitir=(p,s)=>{
  const texto=s.trimEnd()+'\n';
  if(process.argv.includes('--conferir'))assert.equal(ler(p)===texto,true,'Regerar '+p);
  else writeFileSync(new URL(p,import.meta.url),texto);
};
const items=JSON.parse(ler('ofertas.json'));
const grupos=[
 ['produto','Pacotes'],['plano','Acesso com período ou compra única'],['profissional','Profissionais'],
 ['gemas','Lotes de gemas'],['troca','Resgates por gemas'],['gratuito','Chamadas gratuitas'],
 ['video','Vídeos opcionais e meta de repetição'],['interrupcao','Interrupções e elementos de interface'],
 ['retencao','Retorno e retenção'],['preferencia','Preferência inicial'],['simulacao','Recursos da simulação']
];
const dinheiro=n=>'R$ '+(n/100).toFixed(2).replace('.',',');
const valor=o=>o.unidade==='centavos_BRL'?dinheiro(o.valor):o.valor==null?'—':o.valor+' '+o.unidade;
const historico=ler('../DIARIO.md')+'\n'+ler('../MONETIZACAO.md');
const porId=Object.fromEntries(items.map(o=>[o.id,o]));
assert.equal(items.length,48);
items.forEach((o,i)=>{
  assert.equal(o.id,'O'+String(i+1).padStart(2,'0'));
  assert.ok(grupos.some(g=>g[0]===o.grupo));
  assert.ok(o.ref.length&&o.ref.every(c=>historico.includes(c)));
  assert.ok(o.valor===null?o.unidade===null:Number.isInteger(o.valor)&&o.valor>0);
  for(const k of ['nome','condicao','efeito','local','evidencia'])assert.ok(o[k]?.trim()&&!o[k].includes('|'));
});
const pagas=items.filter(o=>o.unidade==='centavos_BRL');
assert.equal(pagas.length,20);
assert.equal(porId.O05.valor-porId.O06.valor,2800);
assert.equal(porId.O06.valor+porId.O09.valor-porId.O03.valor,3699);
const gemas=items.filter(o=>o.grupo==='gemas').map(o=>({id:o.id,q:Number(o.nome.split(' ')[0].replaceAll('.','')),p:o.valor}));
assert.deepEqual(gemas.map(o=>o.q),[20,125,300,625,1625,3500]);
assert.equal((100*(gemas.at(-1).p/gemas.at(-1).q/(gemas[0].p/gemas[0].q)-1)).toFixed(1),'4.2');
assert.equal(9860*Math.min(321,30),295800);
assert.equal(30*20-120-80-500+24,-76);
assert.equal(24*1000/3000,8);
assert.equal(2*porId.O15.valor,998);
const colunas=Object.keys(items[0]);
const escapar=s=>'"'+String(s??'').replaceAll('"','""')+'"';
emitir('ofertas.csv','\uFEFF'+[colunas,...items.map(o=>colunas.map(k=>Array.isArray(o[k])?o[k].join(' '):o[k]))].map(row=>row.map(escapar).join(';')).join('\n'));
const introducao=`# Inventário da referência · 48 registros de economia e interface

[Como interpretar](README.md) · [Posições na tela](TELAS.md) · [Ritmo](RITMO.md) · [CSV](ofertas.csv) · [JSON](ofertas.json)

Preços históricos exibidos em uma sessão. Nenhuma compra ou assinatura externa foi concluída. Benefícios pagos são anúncios da interface e não resultados de transações reais. A unidade de cada valor está na própria tabela. O traço significa que não há preço quantitativo confirmado. Os códigos E remetem ao [diário](../DIARIO.md) e ao [caderno de monetização](../MONETIZACAO.md).

As linhas O01 a O20 são opções com valor em reais. O restante descreve trocas, ações ou condições. A soma de linhas não é uma contagem de vendas ou de anúncios faturados.`;
const tabelas=grupos.map(([key,nome])=>{
  const linhas=items.filter(o=>o.grupo===key).map(o=>{
    const custo=o.valor===null?o.condicao:valor(o)+(o.unidade==='centavos_BRL'?' · '+o.condicao:'');
    return '| '+o.id+' · '+o.nome+' | '+custo+' | '+o.efeito+' | '+o.local+' | '+o.evidencia+' '+o.ref.join(', ')+'. |';
  });
  return '## '+nome+'\n\n| Registro | Valor ou condição | Efeito anunciado | Onde | Evidência e limite |\n|---|---|---|---|---|\n'+linhas.join('\n');
});
emitir('INVENTARIO.md',[introducao,...tabelas].join('\n\n'));

const pal={ink:'#163b39',white:'#fffefa',field:'#e8eee9',line:'#b2c6bc',operation:'#1a6555',sale:'#8c4027',alert:'#774f0d',muted:'#46625d',blue:'#255677'};
const rect=(x,y,w,h,fill,r=12,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}" stroke="${stroke}" stroke-width="2"/>`;
function txt(x,y,str,font=21,fill=pal.ink,weight=600,anchor='start'){
 return `<text x="${x}" y="${y}" font-family="Segoe UI,Arial,sans-serif" font-size="${font}" fill="${fill}" font-weight="${weight}" text-anchor="${anchor}">${str}</text>`;
}
function pill(x,y,w,h,lines,color){
 const labels=Array.isArray(lines)?lines:[lines];
 return rect(x,y,w,h,color,9)+labels.map((s,i)=>txt(x+w/2,y+h/2+7+(i-(labels.length-1)/2)*25,s,20,pal.white,600,'middle')).join('');
}
const figura=(titulo,subtitulo,corpo,nota)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 668" width="1120" height="668" role="img">
<title>${titulo}</title><desc>${subtitulo}</desc>
${rect(0,0,1120,668,pal.white,16)}
${txt(34,47,titulo,31,pal.ink,700)}
${txt(35,81,subtitulo,20,pal.muted,400)}
${corpo}
${txt(35,640,nota,18,pal.muted,500)}
</svg>`;
const c=pal;
const cores=txt(38,600,'VERDE   Operação',17,c.operation,700)+txt(304,600,'TERRACOTA   Acesso comercial',17,c.sale,700)+txt(685,600,'OCRE   Interrupção ou disputa por espaço',17,c.alert,700);
const ref=figura('01   Mapa de gestão observado','Esquema de localização. Alguns atalhos aparecem só em determinadas situações.',
  rect(35,108,1050,456,c.field,14,c.line)+
  pill(48,121,300,60,['A   Caixa, gemas e energia','Taxa indicada'],c.operation)+
  pill(396,121,328,58,['B   Apoio ou contagem','do intervalo'],c.alert)+
  pill(762,121,309,51,'C   XP, reputação e moral',c.operation)+
  pill(48,197,199,41,'D   Energia grátis',c.sale)+
  pill(48,267,199,43,'Emergência',c.operation)+
  pill(48,323,199,43,'Remover anúncios',c.sale)+
  pill(48,377,199,43,'Gerente',c.sale)+
  pill(48,431,199,43,'Kit gratuito',c.sale)+
  pill(48,509,171,40,'Configurações',c.operation)+
  pill(844,188,227,48,'E   Ônibus e reforço',c.sale)+
  pill(844,249,227,43,'Loja',c.sale)+
  pill(844,304,227,43,'Gerentes',c.sale)+
  pill(844,359,227,43,'Escritório',c.operation)+
  pill(844,414,227,43,'Tarefas',c.operation)+
  pill(890,500,181,49,'H   Renda ×2',c.sale)+
  txt(544,290,'F   Hospital e bairro',32,c.ink,700,'middle')+
  txt(544,327,'Setores, pacientes, veículos e filas',21,c.muted,400,'middle')+
  pill(337,372,414,53,'Helicóptero → oferta de investidor',c.sale)+
  pill(363,500,383,49,'G   Faixa inferior com X',c.alert)+cores,
  'Posições aproximadas na janela horizontal. Os elementos foram agrupados por função.');
const retorno=figura('02   Quanto falta para voltar ao hospital?','O retorno observado passou por duas superfícies centrais antes de devolver o mapa.',
 rect(35,111,507,473,c.field,14,c.line)+rect(578,111,507,473,c.field,14,c.line)+
 txt(59,151,'1   Ganho de ausência',25,c.ink,700)+
 pill(61,176,455,54,'Valor base acumulado',c.operation)+
 pill(61,244,221,53,'Vídeo ×2',c.sale)+pill(296,244,220,53,'20 gemas ×3',c.sale)+
 pill(61,310,455,52,'Remover anúncios',c.sale)+
 pill(61,375,455,51,'Tempo ausente, teto e aviso',c.alert)+
 pill(61,439,455,50,'Oferta de gerente',c.sale)+
 pill(295,514,221,48,'Continuar →',c.operation)+
 txt(601,151,'2   Cartão diário',25,c.ink,700)+
 [10,15,20,25,30,35].map((v,i)=>pill(605+234*(i%2),176+77*Math.floor(i/2),218,61,'Dia '+(i+1)+'   ·   '+v,i===0?c.operation:c.muted)).join('')+
 txt(604,442,'Primeiro cartão testado',21,c.ink,650)+txt(604,477,'+10 de energia e zero gemas',21,c.muted,500)+
 pill(605,514,452,48,'Continuar → mapa',c.operation),
 'A posição e o texto podem variar. O rótulo dos cartões e o recurso entregue divergiram no primeiro dia.');
const loja=figura('03   Rolagem da loja','Uma única coluna, vista aqui em três trechos consecutivos. Cada botão é descrito pelo efeito anunciado.',
  [35,396,757].map((x,i)=>rect(x,110,328,475,c.field,14,c.line)+txt(x+17,149,['A   Entrada','B   Planos e kits','C   Itens e moedas'][i],23,c.ink,700)).join('')+
  pill(52,169,294,66,['O01  Pacote inicial','Recursos e preço'],c.sale)+
  pill(52,249,294,48,'O28  Energia grátis',c.operation)+
  pill(52,310,294,72,['O02  Renda por minuto','Selo de desconto'],c.sale)+
  pill(52,395,294,76,['O03  Pacote combinado','Gerente e anúncios'],c.sale)+
  txt(199,523,'Deslizar para ver',20,c.muted,600,'middle')+
  txt(199,550,'as outras opções →',20,c.muted,600,'middle')+
  pill(413,169,294,71,['O04–06  Sem anúncios','Semana, mês, única'],c.sale)+
  pill(413,253,294,71,['O07–09  Gerente','Semana, mês, única'],c.sale)+
  txt(413,362,'Kits em duas colunas',20,c.ink,700)+
  pill(413,378,142,70,['Mini','Abrir'],c.operation)+pill(565,378,142,70,['Básico','10 gemas'],c.blue)+
  pill(413,463,142,70,['VIP','50 gemas'],c.blue)+pill(565,463,142,70,['Mega','100 gemas'],c.blue)+
  pill(774,169,294,70,['O10–14  Profissionais','Cinco linhas com preço'],c.sale)+
  txt(774,279,'Energia por gemas',20,c.ink,700)+
  [25,100,250].map((v,i)=>pill(774+i*100,295,94,49,String(v),c.blue)).join('')+
  txt(774,388,'Lotes de gemas em reais',20,c.ink,700)+
  ['20','125','300','625','1.625','3.500'].map((v,i)=>pill(774+100*(i%3),404+64*Math.floor(i/3),94,55,v,c.sale)).join(''),
  'Terracota indica preço em reais. Azul indica troca por gemas. Verde indica uma chamada gratuita ou de abertura.');
const video=figura('04   Uma oferta é diferente de um intervalo','O primeiro painel foi aberto pelo jogador. O segundo fluxo tomou a frente sem uma solicitação de vídeo.',
  rect(35,112,508,470,c.field,14,c.line)+rect(577,112,508,470,c.field,14,c.line)+
  txt(61,153,'A   Multiplicador opcional',24,c.ink,700)+txt(603,153,'B   Interrupção automática',24,c.ink,700)+
  pill(61,178,456,53,'Toque em ×2 no canto inferior',c.operation)+
  pill(61,246,456,76,['Tempo acumulado','Vídeo oferece mais 30 minutos'],c.sale)+
  [1,2,3,4,5].map((v,i)=>pill(61+i*93,341,84,44,String(v),c.blue)).join('')+
  txt(289,422,'Cinco anúncios → 30 gemas',21,c.ink,700,'middle')+
  txt(289,468,'O prêmio não foi resgatado.',19,c.muted,500,'middle')+
  pill(61,505,456,49,'Fechamento pelo X do painel',c.operation)+
  pill(603,178,456,53,'Contagem no alto da tela',c.alert)+
  pill(603,246,456,76,['Anúncio externo sobre o jogo','Convite para instalar'],c.sale)+
  pill(603,341,456,67,['Em parte das voltas','Oferta para remover anúncios'],c.sale)+
  txt(831,458,'O caminho de saída variou.',19,c.muted,500,'middle')+
  pill(603,505,456,49,'Retomar ou recuperar o aplicativo',c.alert),
  'Os números na sequência foram anunciados pela interface. Não houve adesão voluntária aos vídeos.');

const proposta=figura('05   Nossa proposta de enquadramento 3D','A ação do mundo ocupa o centro. Os comandos aparecem junto ao objeto selecionado.',
 rect(35,108,1050,456,'#eaf2ea',14,c.line)+
 pill(51,127,255,48,'Local e saldo relevante',c.operation)+pill(808,127,261,48,'Tempo, pausa e opções',c.operation)+
 txt(560,159,'Horizonte e cidade ativa',21,c.muted,500,'middle')+
 txt(558,251,'Vizinhança, veículos e pessoas',24,c.operation,600,'middle')+
 txt(558,317,'Atividade principal em 3D',34,c.ink,700,'middle')+
 txt(558,360,'Entrada  →  trabalho  →  consequência',23,c.ink,500,'middle')+
 pill(886,210,183,43,'Avisos por área',c.blue)+
 pill(244,470,632,65,['Apenas com seleção ativa','Alvo, custo, efeito e comando de voltar'],c.operation)+
 txt(38,604,'Loja acessível pelo menu, somente quando solicitada. Nenhuma faixa comercial cobre a cena.',20,c.operation,600),
 'Diagrama funcional para documentação. A aparência final precisa ser demonstrada na versão 3D executável.');
for(const [id,fig] of Object.entries({referencia:ref,retorno,loja,video,proposto:proposta}))emitir('mapa-'+id+'.svg',fig);

const seguro=d=>JSON.stringify(d).replaceAll('<','\\u003c');
const html=ler('fonte/mapa.html').replace('/*DADOS*/',()=>seguro(items)).replace('/*TIPOS*/',()=>seguro(grupos)).replace('/*FIGURAS*/',()=>seguro([ref,retorno,loja,video,proposta]));
emitir('mapa.html',html);
console.log('OK · '+pagas.length+' preços em reais, '+items.length+' registros, cinco esquemas, dados e página offline.');
