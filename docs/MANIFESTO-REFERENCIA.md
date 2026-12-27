# Manifesto de Cópia Integral da Documentação Canônica Referencial

Este documento comprova a cópia integral, sem reinterpretação e sem seleção parcial, da documentação canônica referencial para dentro de `Football-Idle-Tycoon/referencia-canonica/`, eliminando qualquer dependência futura do repositório `Central-Hospital-Tycoon`.

---

## 1. Metadados da captura congelada `[OBSERVADO]`

| Campo | Valor verificado |
|---|---|
| Repositório de origem | `HERNESTOAUGUSTO/Central-Hospital-Tycoon` |
| Commit de origem congelado | `edfecdc0a2ec5d970acab50c602205f317f0d5ee` |
| Data da cópia | `2026-12-27` |
| Diretório de destino (somente leitura) | `referencia-canonica/` |
| Total de arquivos copiados | **134 arquivos** (100% dos arquivos versionados fora de `.git/`) |
| Divergência `diff -rq --exclude=.git` | **0 divergências** (`DIFF_OK`, cópia idêntica byte-a-byte) |
| Manifesto criptográfico SHA-256 | [`docs/referencia-canonica.sha256`](referencia-canonica.sha256) (134 hashes) |
| Integridade do repositório de origem após cópia | `git status --short` vazio (0 alterações em `Central-Hospital-Tycoon`) |

---

## 2. Por que a cópia integral de todos os 134 arquivos foi escolhida `[DECIDIDO]`

1. **Fidelidade total (zero "cherry-picking"):** preserva integralmente todos os guias normativos (`idle/*.md`), a especificação de futebol (`idle/temas/futebol/README.md` e `PROJETO.md`), toda a documentação de ritmo e economia real (`economia-real/`), os dados-fonte (`idle/catalogo/`, `idle/dados/`, `idle/cenarios.json`), o manual ilustrado (`Manual-Idle-3D.pdf`) e os scripts oficiais (`idle/testar.mjs`, `idle/verificar.mjs`, `idle/buscar.mjs`, `idle/gerar.mjs`, `economia-real/gerar.mjs`).
2. **Zero links quebrados:** todos os **1.614 links internos** entre os **102 arquivos Markdown** permanecem 100% válidos localmente dentro de `referencia-canonica/`.
3. **Validação automatizada intacta:** a suíte oficial `node referencia-canonica/idle/testar.mjs` executa sem modificar uma única linha dos arquivos originais e passa integralmente (exit code `0`).
4. **Separação estrita de escopo (conforme `referencia-canonica/AGENTS.md`):** os arquivos históricos do estudo encerrado do hospital (`DIARIO.md`, `RELATORIO.md`, `Relatorio-Central-Hospital-Tycoon.pdf`, `RETOMADA.md`, `SIMULACAO.md`, `MONETIZACAO.md` raiz, `fluxo-nova-york.csv`, `idle/temas/hospital/` e `idle/dados/hospital.json`) permanecem estritamente como **evidências históricas da biblioteca** para integridade referencial, e **não** como especificações do jogo `Football Idle Tycoon`.

---

## 3. Composição exata do acervo copiado (134 arquivos) `[OBSERVADO]`

| Grupo | Quantidade | Conteúdo principal |
|---|---:|---|
| **A · Núcleo normativo + Tema 10 (Futebol) + Economia Real** | 41 | 22 guias em `idle/*.md`, `idle/temas/futebol/{README,PROJETO}.md`, `idle/{cenarios.json,verificar.mjs,calculadora.html}`, 14 arquivos em `economia-real/` |
| **B · Infraestrutura da biblioteca, catálogo, exemplos, manual e scripts** | 82 | `Manual-Idle-3D.pdf`, `manual/gerar.mjs`, `AGENTS.md`, `idle/{buscar,roteador,gerar,testar}.mjs`, `idle/{INDICE-TEMAS.json,guia.html}`, `idle/dados/{modelos,operacoes}.json`, `idle/fontes/`, `idle/catalogo/`, `idle/exemplos/`, demais 59 temas + `restaurante/{PROJETO.md,simular.mjs}` |
| **C · Evidências históricas hospitalares preservadas por integridade** | 11 | `DIARIO.md`, `MONETIZACAO.md` (raiz), `RELATORIO.md`, `Relatorio-Central-Hospital-Tycoon.pdf`, `RETOMADA.md`, `SIMULACAO.md`, `fluxo-nova-york.csv`, `README.md` (raiz), `idle/dados/hospital.json`, `idle/temas/hospital/{README,ESCOPO}.md` |
| **Total verificado** | **134** | **100% idêntico byte-a-byte ao commit `edfecdc0a2ec5d970acab50c602205f317f0d5ee`** |

---

## 4. Saída real da validação executada em `Football-Idle-Tycoon` `[TESTADO]`

Executado em `2026-12-27` na raiz de `/home/antigravity/HERNESTOAUGUSTO/Football-Idle-Tycoon`:

- `diff -rq --exclude=.git ../Central-Hospital-Tycoon ./referencia-canonica` → **exit code 0 (`DIFF_OK`)**
- `node referencia-canonica/idle/testar.mjs` → **exit code 0**:
  - `Conferidos 68 documentos derivados, incluindo 61 fichas.`
  - `OK · 20 preços em reais, 48 registros, cinco esquemas, dados e página offline.`
  - `633 termos cadastrados, 877 consultas por nome, ID, slug ou sinônimo conferidas.`
  - `43 cenários de roteamento e quatro consultas reais pela CLI conferidos.`
  - `102 Markdown, 1614 referências internas verificadas. URLs externas fora do teste.`
  - `Cenários, retorno simples, teto, lotes e contribuição verificados.`
  - `OK · conteúdo, cenários e navegação. Não comprova execução gráfica ou mercado.`
- `node referencia-canonica/idle/verificar.mjs` → **exit code 0**.

> **Ressalva factual:** 7 arquivos originais de exportação/prompt dentro de `referencia-canonica/` contêm strings de URL apontando para `Central-Hospital-Tycoon` apenas como texto/link externo de origem (`economia-real/fonte/mapa.html`, `idle/fontes/atlas.html`, `idle/fontes/guia.html`, `idle/gerar.mjs`, `idle/roteador.mjs`, `idle/PROMPTS.md`, `manual/gerar.mjs`). Elas foram mantidas intactas para preservar a identidade byte-a-byte da cópia congelada e **não** criam dependência operacional de execução local ou offline.
