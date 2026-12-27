import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { dirname, resolve, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const refDir = resolve(raiz, 'referencia-canonica');
const ler = (p) => readFileSync(p, 'utf8').replaceAll('\r\n', '\n');

const PIKO_REFS = [
  {
    arquivo: 'palacio-1931-blender-g0740i.jpg',
    sha256: 'b17b5b3afa325dcdb2726b159025042188814a4ff7c0d16f4788c1f6da6ac345',
  },
  {
    arquivo: 'gotico-1931-refeito-blender-6iy2rd.jpg',
    sha256: '1bef930f3e7a84ca9916de12ee960cc9f67195fc0ba89c863c8623e9d6b8cbb2',
  },
];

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

// 3. Validar links Markdown internos nos documentos próprios do projeto (raiz + docs/ + evidencias/)
const docsDir = resolve(raiz, 'docs');
const docsEmDocs = listarArquivos(docsDir).filter((p) => p.endsWith('.md')).sort();
const docsProprios = [
  resolve(raiz, 'AGENTS.md'),
  resolve(raiz, 'README.md'),
  resolve(raiz, 'evidencias/README.md'),
  resolve(raiz, 'evidencias/fase-0/auditoria-visual-piko.md'),
  ...docsEmDocs,
];

for (const d of docsProprios) {
  assert.ok(existsSync(d), `Documento próprio obrigatório ausente: ${relative(raiz, d)}`);
}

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

// 4. Garantir que todo .md em docs/ esteja indexado no README.md
const readmeTexto = ler(resolve(raiz, 'README.md'));
for (const docAbs of docsEmDocs) {
  const relDoc = relative(raiz, docAbs).replaceAll('\\', '/');
  assert.ok(readmeTexto.includes(`(${relDoc})`), `README.md não indexa o documento: ${relDoc}`);
}
console.log(`OK · Todos os ${docsEmDocs.length} documentos em docs/ estão indexados no README.md.`);

// 5. Garantir zero placeholders não preenchidos na Ficha Canônica do projeto
const fichaTexto = ler(resolve(raiz, 'docs/FICHA-FOOTBALL-IDLE-TYCOON.md'));
for (const proibido of ['[preencher]', '[texto do usuário', '[explicação, escopo', '[o que já está em movimento']) {
  assert.ok(!fichaTexto.includes(proibido), `Placeholder não preenchido encontrado na ficha: ${proibido}`);
}
console.log('OK · Ficha canônica de Football Idle Tycoon sem campos vazios.');

// 6. Validar padrão AAA Piko/Blender/Logo, hashes SHA-256 e privacidade no .gitignore
const padraoPath = resolve(raiz, 'docs/PADRAO-AAA-PIKO-BLENDER-E-LOGO.md');
const registroPath = resolve(raiz, 'docs/REGISTRO-DEFEITOS-E-REVISOES.md');
const gitignorePath = resolve(raiz, '.gitignore');
assert.ok(existsSync(padraoPath), 'Falta docs/PADRAO-AAA-PIKO-BLENDER-E-LOGO.md');
assert.ok(existsSync(gitignorePath), 'Falta .gitignore na raiz');

const padraoTexto = ler(padraoPath);
const registroTexto = ler(registroPath);
const gitignoreTexto = ler(gitignorePath);

for (const regraIgnore of [
  'privado/',
  'evidencias/privado/',
  '*palacio-1931-blender-g0740i*',
  '*gotico-1931-refeito-blender-6iy2rd*',
]) {
  assert.ok(gitignoreTexto.includes(regraIgnore), `.gitignore não protege padrão privado obrigatório: ${regraIgnore}`);
}

for (const ref of PIKO_REFS) {
  assert.ok(padraoTexto.includes(ref.arquivo), `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md não registra ${ref.arquivo}`);
  assert.ok(padraoTexto.includes(ref.sha256), `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md não registra SHA-256 de ${ref.arquivo}`);
  assert.ok(registroTexto.includes(ref.arquivo), `REGISTRO-DEFEITOS-E-REVISOES.md não registra ${ref.arquivo}`);
  assert.ok(registroTexto.includes(ref.sha256), `REGISTRO-DEFEITOS-E-REVISOES.md não registra SHA-256 de ${ref.arquivo}`);
}

const requisitosPadrao = [
  ['Dimensão Forma e escala', /Forma e escala/i],
  ['Dimensão Construção', /Construção/i],
  ['Dimensão Materiais', /Materiais/i],
  ['Dimensão Acabamento', /Acabamento/i],
  ['Dimensão Coerência da cena', /Coerência da cena/i],
  ['REFERENCIA-PIKO.md §2', /REFERENCIA-PIKO\.md\s*§2/i],
  ['Categoria grama', /grama/i],
  ['Categoria veículos/carros', /veículos|carros/i],
  ['Categoria água', /água/i],
  ['Categoria nuvens', /nuvens/i],
  ['Categoria volumetria de chuva', /volumetria de chuva/i],
  ['Categoria Logo', /LOGO-01A/],
  ['Categoria personagens', /personagens/i],
  ['Categoria estádios', /estádios/i],
  ['Ferramenta Blender', /Blender/],
  ['Aprovação unânime 2/2', /2\/2/],
  ['Gate 2A', /Gate 2A/i],
  ['Gate 2B', /Gate 2B/i],
  ['Reprovação e refação', /reprov|refaz/i],
  ['Tolerância zero (nem um pixel)', /nem (?:um|1) pixel/i],
];
for (const [nome, rx] of requisitosPadrao) {
  assert.ok(rx.test(padraoTexto), `Requisito ausente em PADRAO-AAA-PIKO-BLENDER-E-LOGO.md: ${nome}`);
}
console.log('OK · Padrão AAA Piko/Blender/Logo, 5 dimensões, hashes SHA-256 e regras de privacidade conferidos.');

// 7. Guarda anti-contradição pós-B02 [x] e higiene de caminhos locais
const checklistTexto = ler(resolve(raiz, 'docs/CHECKLIST-PRODUCAO.md'));
assert.ok(/\|\s*\*\*B02\*\*\s*\|\s*`\[x\]`\s*\|/.test(checklistTexto), 'B02 deve estar marcado [x] no CHECKLIST-PRODUCAO.md');
assert.ok(/\|\s*\*\*A09\*\*\s*\|\s*`\[x\]`\s*\|/.test(checklistTexto), 'A09 deve estar marcado [x] no CHECKLIST-PRODUCAO.md');

const padroesProibidos = [
  { nome: 'texto obsoleto de pendência Piko (após recebimento)', rx: /após recebimento da imagem/i },
  { nome: 'texto obsoleto aguardando imagem Piko', rx: /aguardando(?: a)? imagem(?: de referência)?(?: de)? piko/i },
  { nome: 'texto obsoleto pendente de referência', rx: /pendente de referência/i },
  { nome: 'texto obsoleto listando imagem Piko como pendente', rx: /decisões do responsável \([^)]*imagem piko/i },
  { nome: 'contagem obsoleta de 4 decisões pendentes', rx: /\b4 decisões pendentes\b/i },
  { nome: 'caminho absoluto local de VM (/home/antigravity/)', rx: /\/home\/antigravity\// },
  { nome: 'caminho absoluto local de upload (/upload/)', rx: /\/upload\// },
];

const errosHigiene = [];
for (const doc of docsProprios) {
  const texto = ler(doc);
  const rel = relative(raiz, doc);
  for (const regra of padroesProibidos) {
    if (regra.rx.test(texto)) {
      errosHigiene.push(`${rel}: violou "${regra.nome}"`);
    }
  }
}
assert.deepEqual(errosHigiene, [], `Violações de consistência/higiene encontradas:\n${errosHigiene.join('\n')}`);
console.log('OK · Guarda anti-contradição pós-B02 e higiene de caminhos locais (0 violações).');

// 8. Garantir que nenhuma imagem privada Piko exista fora de privado/ ou rastreada pelo git
const arquivosRepo = listarArquivos(raiz).map((p) => relative(raiz, p).replaceAll('\\', '/'));
const vazamentosDisco = arquivosRepo.filter((rel) => {
  const ehPiko = PIKO_REFS.some((r) => rel.includes(r.arquivo.replace(/\.jpg$/, '')));
  const emPastaPrivada = rel.startsWith('privado/') || rel.startsWith('evidencias/privado/');
  return ehPiko && !emPastaPrivada;
});
assert.deepEqual(vazamentosDisco, [], `Imagem privada Piko encontrada fora de pasta privada: ${vazamentosDisco.join(', ')}`);

const rastreadosGit = execFileSync('git', ['ls-files'], { cwd: raiz, encoding: 'utf8' })
  .split('\n')
  .filter(Boolean);
const vazamentosGit = rastreadosGit.filter((rel) =>
  PIKO_REFS.some((r) => rel.includes(r.arquivo.replace(/\.jpg$/, ''))) ||
  rel.startsWith('privado/') ||
  rel.startsWith('evidencias/privado/')
);
assert.deepEqual(vazamentosGit, [], `Arquivo privado Piko rastreado pelo git: ${vazamentosGit.join(', ')}`);
console.log('OK · Privacidade Piko verificada no disco e no índice git (0 vazamentos).');

// 9. Resumo auditável do checklist de produção
const concluidos = (checklistTexto.match(/\|\s*`\[x\]`\s*\|/g) || []).length;
const pendentes = (checklistTexto.match(/\|\s*`\[ \]`\s*\|/g) || []).length;
console.log(`CHECKLIST · ${concluidos} concluídos, ${pendentes} pendentes, ${concluidos + pendentes} itens totais.`);
console.log('NOTA · Esta verificação comprova integridade documental, privacidade e sincronia referencial. Não comprova código de jogo, 3D, Piko/AAA ou build Android.');
