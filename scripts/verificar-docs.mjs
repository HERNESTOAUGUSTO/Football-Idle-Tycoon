import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { dirname, resolve, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const refDir = resolve(raiz, 'referencia-canonica');
const ler = (p) => readFileSync(p, 'utf8').replaceAll('\r\n', '\n');

// 1. Verificar manifesto SHA-256 dos 134 arquivos de referencia-canonica/
const shaPath = resolve(raiz, 'docs/referencia-canonica.sha256');
assert.ok(existsSync(shaPath), 'Falta docs/referencia-canonica.sha256');
const shaLinhas = ler(shaPath).trim().split('\n').filter(Boolean);
assert.equal(shaLinhas.length, 134, `Esperados 134 hashes SHA-256, encontrados ${shaLinhas.length}`);

function listarArquivos(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name === '.git' || e.isSymbolicLink()) return [];
    const c = resolve(dir, e.name);
    return e.isDirectory() ? listarArquivos(c) : [c];
  });
}

const arquivosRef = listarArquivos(refDir).map((p) => relative(refDir, p)).sort();
assert.equal(arquivosRef.length, 134, `Esperados 134 arquivos em referencia-canonica/, encontrados ${arquivosRef.length}`);

for (const linha of shaLinhas) {
  const m = linha.match(/^([0-9a-f]{64})\s{2}(.+)$/);
  assert.ok(m, `Linha SHA-256 inválida: ${linha}`);
  const [, esperado, relPath] = m;
  const abs = resolve(refDir, relPath);
  assert.ok(existsSync(abs), `Arquivo referencial ausente: ${relPath}`);
  const atual = createHash('sha256').update(readFileSync(abs)).digest('hex');
  assert.equal(atual, esperado, `Divergência SHA-256 em referencia-canonica/${relPath}`);
}
console.log(`OK · 134 arquivos de referencia-canonica/ conferidos por SHA-256 (0 divergências).`);

// 2. Executar suíte canônica oficial dentro da cópia local
const outTestar = execFileSync(process.execPath, [resolve(refDir, 'idle/testar.mjs')], {
  cwd: refDir,
  encoding: 'utf8',
}).trim();
assert.ok(outTestar.includes('OK · conteúdo, cenários e navegação.'), 'Falha em referencia-canonica/idle/testar.mjs');
console.log('OK · referencia-canonica/idle/testar.mjs passou integralmente.');

const outVerificar = execFileSync(process.execPath, [resolve(refDir, 'idle/verificar.mjs')], {
  cwd: refDir,
  encoding: 'utf8',
}).trim();
assert.ok(outVerificar.includes('Cenários, retorno simples, teto, lotes e contribuição verificados.'), 'Falha em verificar.mjs');
console.log('OK · referencia-canonica/idle/verificar.mjs passou integralmente.');

// 3. Validar links Markdown internos nos documentos próprios do projeto (raiz + docs/)
const docsProprios = [
  resolve(raiz, 'AGENTS.md'),
  resolve(raiz, 'README.md'),
  resolve(raiz, 'evidencias/README.md'),
  ...listarArquivos(resolve(raiz, 'docs')).filter((p) => p.endsWith('.md')).sort(),
];

function ancoras(texto) {
  return new Set([
    ...[...texto.matchAll(/^#+\s+(.+)$/gm)].map((m) =>
      m[1]
        .trim()
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s_-]/gu, '')
        .replace(/ /g, '-')
    ),
    ...[...texto.matchAll(/<a (?:id|name)="([^"]+)"/g)].map((m) => m[1]),
  ]);
}

const cacheAncoras = new Map();
function obterAncoras(absPath) {
  if (!cacheAncoras.has(absPath)) cacheAncoras.set(absPath, ancoras(ler(absPath)));
  return cacheAncoras.get(absPath);
}

const errosLink = [];
let totalLinks = 0;
for (const doc of docsProprios) {
  const conteudo = ler(doc);
  for (const m of conteudo.matchAll(/\]\(([^)]+)\)/g)) {
    const url = m[1].trim();
    if (/^(https?:\/\/|mailto:)/i.test(url)) continue;
    const [p, tag] = url.split('#');
    const alvo = p ? resolve(dirname(doc), decodeURIComponent(p)) : doc;
    const label = `${relative(raiz, doc)} → ${url}`;
    if (!alvo.startsWith(raiz + sep) || !existsSync(alvo) || !statSync(alvo).isFile()) {
      errosLink.push(`Arquivo ausente: ${label}`);
      continue;
    }
    if (tag && alvo.endsWith('.md') && !obterAncoras(alvo).has(decodeURIComponent(tag))) {
      errosLink.push(`Âncora ausente: ${label}`);
    }
    totalLinks++;
  }
}
assert.deepEqual(errosLink, [], `Erros de link encontrados:\n${errosLink.join('\n')}`);
console.log(`OK · ${docsProprios.length} documentos próprios e ${totalLinks} links internos validados.`);

// 4. Garantir zero placeholders não preenchidos na Ficha Canônica do projeto
const fichaTexto = ler(resolve(raiz, 'docs/FICHA-FOOTBALL-IDLE-TYCOON.md'));
for (const proibido of ['[preencher]', '[texto do usuário', '[explicação, escopo', '[o que já está em movimento']) {
  assert.ok(!fichaTexto.includes(proibido), `Placeholder não preenchido encontrado na ficha: ${proibido}`);
}
console.log('OK · Ficha canônica de Football Idle Tycoon sem campos vazios.');

// 5. Resumo auditável do checklist de produção
const checklistTexto = ler(resolve(raiz, 'docs/CHECKLIST-PRODUCAO.md'));
const concluidos = (checklistTexto.match(/\|\s*`\[x\]`\s*\|/g) || []).length;
const pendentes = (checklistTexto.match(/\|\s*`\[ \]`\s*\|/g) || []).length;
console.log(`CHECKLIST · ${concluidos} concluídos, ${pendentes} pendentes, ${concluidos + pendentes} itens totais.`);
console.log('NOTA · Esta verificação comprova integridade documental e referencial. Não comprova código de jogo, 3D, Piko/AAA ou build Android.');
