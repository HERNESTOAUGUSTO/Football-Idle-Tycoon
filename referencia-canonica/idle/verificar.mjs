import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const dados = JSON.parse(readFileSync(new URL("cenarios.json", import.meta.url), "utf8"));
const resultados = new Map();
for (const c of dados.casos) {
  const volume = Math.min(c.demanda, c.registro, c.entrega);
  const lucro = volume * (dados.preco - dados.variavel) - dados.fixo;
  assert.equal(lucro, c.esperado, c.nome);
  resultados.set(c.nome, lucro);
  if (c.origem) {
    assert.ok(resultados.has(c.origem));
    const delta = lucro - resultados.get(c.origem);
    assert.equal(delta > 0 ? c.custo / delta : null, c.retorno, c.nome);
  }
  console.log(c.nome, {volume, lucro});
}
function credito(minutos, taxa, teto) {
  return Math.max(0, Math.min(minutos, teto)) * taxa;
}
assert.equal(credito(12,20,30),240);
assert.equal(credito(45,20,30),600);
assert.equal(credito(-1,20,30),0);
assert.equal(credito(321,9860,30),295800);
function lote(c,d,n) { return n*c+d*n*(n-1)/2; }
for (const n of [0,1,5,13,82]) {
  assert.equal(lote(35,25,n), Array.from({length:n},(_,i)=>35+25*i).reduce((a,b)=>a+b,0));
}
assert.equal(30*20-120-80-500,-100);
console.log("Cenários, retorno simples, teto, lotes e contribuição verificados.");
