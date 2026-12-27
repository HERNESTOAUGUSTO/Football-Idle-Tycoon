// Bancada lógica dos cenários B e S de PROJETO.md. Não cria arquivos.
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

const copiar = s => JSON.parse(JSON.stringify(s));

function lancar(s, chave, valor) {
  if (Object.hasOwn(s.extrato, chave)) return false;
  s.extrato[chave] = valor;
  s.caixa += valor;
  return true;
}

function criarBarraca(antecipar) {
  const s = { tempo: -1, caixa: 20, livres: 2, reposicao: antecipar ? 25 : 40,
    emCurso: null, fila: [1,2,3,4], entregues: [], extrato: {} };
  if (antecipar) lancar(s,"frete", -3);
  return s;
}

function barracaAte(s, fim) {
  assert.ok(Number.isInteger(fim) && fim >= s.tempo);
  for (let t = s.tempo + 1; t <= fim; t++) {
    if (s.emCurso?.fim === t) {
      const id = s.emCurso.id;
      if (lancar(s, "B" + id, 6)) s.entregues.push([id,t]);
      s.emCurso = null;
    }
    if (s.reposicao === t) {
      s.livres += 2;
      s.reposicao = null;
    }
    if (!s.emCurso && s.fila.length && s.livres > 0) {
      s.livres--;
      s.emCurso = {id:s.fila.shift(), fim:t+15};
    }
    s.tempo = t;
    assert.equal(s.entregues.length + s.fila.length + Number(!!s.emCurso),4);
    assert.equal(s.livres + Number(!!s.emCurso) + s.entregues.length, s.reposicao === null ? 4 : 2);
  }
  return s;
}

function criarMesa(coordenar, livreAos = 0) {
  // Bancada lenta livre em t=0. Para testar atraso, ela já foi comprometida.
  const rapido = Math.max(coordenar ? 20 : 0, livreAos);
  return {tempo:-1, caixa:20, extrato:{}, entregues:0, sincronizadas:0,
    pratos:[{inicio:0, duracao:30}, {inicio:rapido, duracao:10}]};
}

function servir(s) {
  if (!s.pratos.every(p=>p.prontoEm !== undefined)) return false;
  if (!lancar(s,"mesa-1",12)) return false;
  s.entregues++;
  const [a,b]=s.pratos;
  if (Math.abs(a.prontoEm-b.prontoEm)<=5) s.sincronizadas++;
  return true;
}

function mesaAte(s, fim) {
  assert.ok(Number.isInteger(fim) && fim >= s.tempo);
  for (let t = s.tempo + 1; t <= fim; t++) {
    if (t===0) lancar(s,"insumos-1",-2);
    for (const prato of s.pratos) {
      if (prato.inicio + prato.duracao === t) prato.prontoEm = t;
    }
    servir(s);
    if (t>0 && t%60===0) lancar(s,"operacao-"+t,-10);
    s.tempo=t;
  }
  return s;
}

export function verificarRestaurante() {
  const resultados=[];
  for (const adiantar of [false,true]) {
    const b = criarBarraca(adiantar);
    const direto=barracaAte(copiar(b),70);
    const salvo=copiar(barracaAte(b,24));
    barracaAte(salvo,30);
    assert.equal(salvo.emCurso?.id,adiantar ? 3 : undefined);
    const estado60 = copiar(barracaAte(salvo,60));
    assert.equal(estado60.caixa,adiantar ? 41 : 38);
    assert.equal(estado60.entregues.length,adiantar ? 4 : 3);
    assert.equal(estado60.emCurso?.id,adiantar ? undefined : 4);
    barracaAte(salvo,70);
    assert.deepEqual(salvo,direto);
    assert.deepEqual(salvo.entregues.map(e=>e[1]),adiantar ? [15,30,45,60] : [15,30,55,70]);
    assert.equal(salvo.caixa,adiantar ? 41 : 44);
    assert.equal(salvo.livres,0);
    assert.equal(lancar(salvo,"B4",6),false);
    assert.deepEqual(salvo,direto);
    resultados.push({prova:adiantar?"B com frete":"B normal",caixa60:estado60.caixa,caixa70:salvo.caixa});
  }
  for (const [coordena, livre, fim, pontua] of [[false,0,30,0],[true,0,30,1],[true,25,35,1],[true,26,36,0]]) {
    const s=criarMesa(coordena,livre);
    const antes=mesaAte(s,fim-1);
    assert.equal(antes.caixa,18);
    assert.equal(antes.entregues,0);
    const depois=mesaAte(copiar(antes),fim);
    assert.deepEqual([depois.caixa,depois.entregues,depois.sincronizadas],[30,1,pontua]);
    assert.equal(servir(depois),false);
    assert.equal(mesaAte(depois,60).caixa,20);
    assert.deepEqual(mesaAte(copiar(depois),60),depois);
    assert.deepEqual(mesaAte(criarMesa(coordena,livre),60),depois);
    resultados.push({prova:"S",coordena,livre,fim,pontua});
  }
  return resultados;
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  console.table(verificarRestaurante());
  console.log("Barraca e salão conferidos. O teste cobre lógica, sem renderização 3D.");
}
