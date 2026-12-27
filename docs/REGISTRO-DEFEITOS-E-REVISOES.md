# Registro Oficial de Defeitos, Revisões Visuais, Piko, Gate Blender `2/2` e Integração

Este arquivo consolida os formulários obrigatórios definidos em [`referencia-canonica/idle/ACEITE-3D.md`](../referencia-canonica/idle/ACEITE-3D.md), [`referencia-canonica/idle/REFERENCIA-PIKO.md`](../referencia-canonica/idle/REFERENCIA-PIKO.md), [`referencia-canonica/idle/QUALIDADE.md`](../referencia-canonica/idle/QUALIDADE.md), [`docs/PROTOCOLO-PROVAS.md`](PROTOCOLO-PROVAS.md) e [`docs/PADRAO-AAA-PIKO-BLENDER-E-LOGO.md`](PADRAO-AAA-PIKO-BLENDER-E-LOGO.md), com registro inicial na Fase 0 e atualização obrigatória a cada rodada de asset/Logo no Blender e a cada marco executável.

---

## 1. Registro de Comparação Artística · Referência Piko (`REFERENCIA-PIKO.md`)

- **Estado atual:** `REFERÊNCIA RECEBIDA E AUDITADA EM 2026-12-27 — AGUARDANDO ATIVOS AUTORAIS DE FUTEBOL E LOGO APROVADOS 2/2 NO GATE 2A+2B` (`V10` não aprovado ainda).
- **Imagens escolhidas pelo responsável (piso AAA — tolerância zero, nem 1 pixel abaixo):**
  1. `palacio-1931-blender-g0740i.jpg` (`744×1024 px` JPEG, grade `5×8`, células `~149×128 px`, SHA-256 `b17b5b3afa325dcdb2726b159025042188814a4ff7c0d16f4788c1f6da6ac345`)
  2. `gotico-1931-refeito-blender-6iy2rd.jpg` (`458×1024 px` JPEG, grade `5×13`, células `~92×79 px`, SHA-256 `1bef930f3e7a84ca9916de12ee960cc9f67195fc0ba89c863c8623e9d6b8cbb2`)
- **Data de recebimento:** `2026-12-27`
- **Autorização de publicação em repositório público:** `NÃO` (arquivos e pranchas comparativas compostas mantidos privados fora do repositório público em `evidencias/privado/`, bloqueados no `.gitignore`).
- **Tipo de objetos diretamente visíveis nas referências `[OBSERVADO]`:** Mascote pássaro azul estilizado **Piko** (em voo, sem sombra de piso), edifício neoclássico em tijolo/pedra com pórtico de 4 colunas/3 degraus/balaustrada/4 pináculos/chaminés duplas (identificado pelo sufixo `"1931"` no nome do arquivo, não legível nas células), conjuntos arquitetônicos modulares em evolução de 4 colunas (palacianos e góticos), vegetação esculpida (palmeiras, ciprestes, arbustos, canteiros de grama), água azul-turquesa vibrante (fontes/canais) e mobiliário urbano (bancos, postes com emissão âmbar, gradis, arcos, tendas).
- **Limites da comparação estática e categorias ausentes nas imagens (`REFERENCIA-PIKO.md §2`) `[OBSERVADO]`:** Imagens estáticas de `~92–149 px`/célula não comprovam topologia, contagem de polígonos, shader PBR real, refração física, rig, animação, FPS, texel density em close-up, costuras UV nem lados ocultos. Também não aparecem nas 2 imagens: personagens humanos articulados, carros/veículos, gramados/estádios/bola, nuvens 3D, volumetria de chuva/molhado, iluminação noturna, interiores nem Logo 3D — todas estendidas por `[DECIDIDO]` com provas próprias (`Gate 0 + Gate 2A + Gate 2B` + revisão humana).

| Dimensão | O que é diretamente observável nos pixels das 2 imagens `[OBSERVADO]` | Prova exigida no ativo próprio (`Football Idle Tycoon`) `[DECIDIDO]` | Classificação atual (`abaixo` / `atende` / `supera` / `sem evidência`) | Revisão e evidência |
|---|---|---|---|---|
| **Forma e escala** | Silhuetas encorpadas legíveis até em `92×79 px`, aparência de espessura forte, câmera 3/4 teleobjetiva e salto visual em 4 colunas (T1→T4) | Clay neutro em 3 ângulos (`≥1024²`), silhueta à distância + miniatura `148×128 px`, cânone humano `1:4,2–1:5,2` e escala humana | `Sem evidência` | Aguardando ativos autorais no Blender (Fase 2) |
| **Construção** | Aparência clara de recuos (janelas/pórticos/degraus), cunhais, balaustradas, pináculos, chaminés duplas, telhas articuladas, gradis espessos, plintos/meios-fios arredondados e folhagem em camadas; contato firme no solo nas peças apoiadas | Gate 0 Python limpo + giro 360° + close-up 1:1 (`2048²`) + clipe `30/60 fps` de contatos (pé-solo, pé-bola, pneu-asfalto, portas) | `Sem evidência` | Aguardando ativos autorais no Blender (Fase 2) |
| **Materiais** | Paleta vibrante/limpa, diferenciação aparente fosco × brilhante, olhos azul-índigo com duplo catchlight + crescente inferior, água azul-turquesa com bordas claras, lanternas âmbar, gradiente de estúdio `#EEEDD8→#BBE4F8` e sombras azul-ardósia (`B > G > R`, sem preto sujo) | Clean Stylized PBR (`ORM` c/ Baked AO + Normal OpenGL `+Y`) validado em dia, sombra, noite, chuva, interior e no **APK real (`Gate 2B`)** | `Sem evidência` | Aguardando ativos autorais no Blender (Fase 2) |
| **Acabamento** | Bordas chanfradas capturando realce claro, detalhes secundários nítidos (aros/lentes dos óculos, ponta bipartida + argola dourada do cachecol, lanças douradas, globos, bandeirinhas, telhas losango/xadrez) sem ruído visual | Bevel real + Weighted Normals, PNG lossless sem serrilhado/fireflies/borramento, `LOGO-01A/B/C` em `24–512 px` + 4 máscaras Android | `Sem evidência` | Aguardando ativos autorais no Blender (Fase 2) |
| **Coerência da cena** | Piko, prédio neoclássico, palácios, gótico, vegetação, água e mobiliário compartilhando exatamente o mesmo rig quente×frio, densidade de detalhe e sombras de contato macias | **Pranchas de Conjunto (`CONJ-xxx`)** + cena completa no **APK real** (presets Mínimo e Máximo, noite + chuva forte em `360×800`/`800×360`) | `Sem evidência` | Aguardando ativos autorais no Blender (Fase 2) |

**Regra de decisão:** exigir **aprovação unânime `2/2` em Revisão Duplo-Cega** (`Gate 2A + Gate 2B`) com todas as 5 dimensões `≥ atende` nos 2 verificadores (tolerância zero: nem 1 pixel abaixo; veto unilateral em `0/2` ou `1/2`) + aprovação registrada do responsável artístico (`V10`).

### 1.1 Registro Append-Only do Gate de 3 Agentes (`Gate 0 + Gate 2A Blender + Gate 2B Mobile/APK`)
*(Regra: NUNCA sobrescrever rodadas anteriores — adicionar 1 linha imutável por rodada `R1`, `R2`, ..., `RN`; 3 reprovações consecutivas escalam para diagnóstico humano.)*

| Código Asset | Categoria | Rodada | Gate 0 (Python) | Verificador A (`F/C/M/A/Cen` · `2A` / `2B`) | Verificador B (`F/C/M/A/Cen` · `2A` / `2B`) | Placar / Decisão (`2/2` · `1/2` · `0/2`) | SHA-256 (`.glb` / Prancha Privada) & Pareceres | Aprovação Humana (`V10`) |
|---|---|---|---|---|---|---|---|---|
| `LOGO-01A` | Ícone Adaptativo Android (`512²` + 4 máscaras) | `R0` | Pendente | Pendente | Pendente | `NÃO INICIADO` | `evidencias/assets/LOGO-01A/` | Pendente |
| `LOGO-01B` | Logotipo 3D Completo (Título/Abertura) | `R0` | Pendente | Pendente | Pendente | `NÃO INICIADO` | `evidencias/assets/LOGO-01B/` | Pendente |
| `LOGO-01C` | Feature Graphic (`1024×500`) Google Play | `R0` | Pendente | Pendente | Pendente | `NÃO INICIADO` | `evidencias/assets/LOGO-01C/` | Pendente |
| `AT-*` | 100% dos assets (personagens, grama, estádios/cidade, carros/veículos, água, nuvens 3D, chuva volumétrica, bola/props, cosméticos) | `R0` | Pendente | Pendente | Pendente | `NÃO INICIADO` | `evidencias/assets/` + `manifesto-aprovacao.json` | Pendente |

### 1.2 Registro de Pranchas de Conjunto / Família (`CONJ-xxx`)

| Código Conjunto | Escopo da Prancha | Rodada | Verificador A | Verificador B | Decisão (`2/2`) | Pasta de evidência |
|---|---|---|---|---|---|---|
| `CONJ-ESTADIOS-4-FASES` | Várzea → Municipal → Nacional → Internacional (`T1→T4`) | `R0` | Pendente | Pendente | `NÃO INICIADO` | `evidencias/assets/CONJ-ESTADIOS-4-FASES/` |
| `CONJ-ELENCO-HUMANO` | 22 atletas, goleiros, árbitros, técnico, vendedor, torcida | `R0` | Pendente | Pendente | `NÃO INICIADO` | `evidencias/assets/CONJ-ELENCO-HUMANO/` |
| `CONJ-VEICULOS` | Carrinho, carros civis, vans, ônibus visitante, trens | `R0` | Pendente | Pendente | `NÃO INICIADO` | `evidencias/assets/CONJ-VEICULOS/` |
| `CONJ-GRAMA-VEGETACAO-AGUA-CLIMA` | Gramados T1–T4, árvores, canteiros, fontes/água, nuvens 3D, chuva volumétrica | `R0` | Pendente | Pendente | `NÃO INICIADO` | `evidencias/assets/CONJ-GRAMA-VEGETACAO-AGUA-CLIMA/` |
| `CONJ-LOGO-LOJA` | `LOGO-01A`, `LOGO-01B`, `LOGO-01C` + multiescala `24–512 px` | `R0` | Pendente | Pendente | `NÃO INICIADO` | `evidencias/assets/CONJ-LOGO-LOJA/` |

### 1.3 Template Obrigatório de Parecer Duplo-Cego (`parecer-verificador-A.md` / `parecer-verificador-B.md`)

```text
assetId =
rodada = R1
verificadorId = Verificador-A | Verificador-B (sessão isolada, revisão cega)
dataUtc =
versaoBlender_e_Engine =
sha256_blend =
sha256_glb =
sha256_prancha_privada =
gate0_python = PASS | FAIL
tres_micro_observacoes_factuais_da_imagem =
  1.
  2.
  3.
dimensoes_piko_gate2A_blender =
  Forma e escala: abaixo | atende | supera | sem evidência
  Construção: abaixo | atende | supera | sem evidência
  Materiais: abaixo | atende | supera | sem evidência
  Acabamento: abaixo | atende | supera | sem evidência
  Coerência da cena: abaixo | atende | supera | sem evidência
dimensoes_piko_gate2B_engine_apk =
  Forma e escala: abaixo | atende | supera | sem evidência
  Construção: abaixo | atende | supera | sem evidência
  Materiais: abaixo | atende | supera | sem evidência
  Acabamento: abaixo | atende | supera | sem evidência
  Coerência da cena: abaixo | atende | supera | sem evidência
paridade_blender_vs_apk_e_presets_min_max = PASS | FAIL
defeitos_bloqueantes_para_refacao = [lista numerada com região da imagem; vazio se aprovado]
veredito_individual = APROVADO | REPROVADO
```

---

## 2. Modelo Oficial de Conclusão de Revisão Visual (`ACEITE-3D.md §5`)

Copiar este bloco a cada revisão de marco (Fase 2, Fase 4, Fase 6, Release Candidate):

```text
Versão e plataforma = [ainda não executado — Fase 0 documental]
Cena inicial e avançada = [Várzea / Estádio Internacional — pendente]
Aparelho, resolução, alvo e orçamento = [aguardando definição B03 e medição real]
Ação realizada e forma de repetir = [save/semente/roteiro reproduzível]
V01 a V10, cada um com estado e evidência =
  V01 (Profundidade, interiores, oclusão, contatos): ainda não testado
  V02 (30 s com interface oculta): ainda não testado
  V03 (Ciclo completo de um agente sem teleporte/deslize): ainda não testado
  V04 (Viagem completa de veículo sem duplicação): ainda não testado
  V05 (Serviço central parado com cidade/vizinhança ativa): ainda não testado
  V06 (Comparação física das 4 fases — Várzea a Internacional): ainda não testado
  V07 (Ação principal em câmera normal e próxima derivada dos dados): ainda não testado
  V08 (Notificação/detalhe e retorno preservando foco e edição): ainda não testado
  V09 (Desempenho no alvo mínimo e no pico 60 s x 3 sem divergência): ainda não testado
  V10 (Comparação formal Piko): referência recebida e auditada em 2026-12-27; aguardando ativos autorais aprovados 2/2 (Gate 2A+2B)
Teste específico do tema = [F01–F08 + passe 0->12 m com/sem defensor em 6 m: ainda não testado]
Comparação Piko e responsável pela avaliação = [referência registrada; aguardando ativos autorais e revisão humana]
Pendências, impacto, correção e data da próxima verificação = [fechar decisões B01/B03/B04 e iniciar Fase 1]
Decisão = estudo técnico / amostra parcial / apto para revisão / aprovado pelo responsável [NENHUM — Fase 0 documental]
```

---

## 3. Matriz de Provas de Integração Real (`PROTOCOLO-PROVAS.md`)

| ID | Contrato de integração | Estado | Comando / Cenário reproduzível | Arquivo de evidência | Data |
|---|---|---|---|---|---|
| **INT-01** | Dados do tema → Motor de simulação | `não testado` | — | — | — |
| **INT-02** | Física 3D + IA 11×11 + Arbitragem → Livro de Eventos | `não testado` | — | — | — |
| **INT-03** | Livro de Eventos → Cena 3D / Animação / Câmera / Áudio (com `manifesto-aprovacao.json`) | `não testado` | — | — | — |
| **INT-03B** | Pipeline Blender (`Gate 2A`) ↔ Engine Mobile / APK Android (`Gate 2B`, Mín/Máx) | `não testado` | — | — | — |
| **INT-04** | Seleção 3D / HUD Contextual → Fila de Comandos do Motor | `não testado` | — | — | — |
| **INT-05** | Automação + Calendário/Temporada → Economia + Escala | `não testado` | — | — | — |
| **INT-06** | Motor + Câmera + Seleção + RNG → Persistência Atômica & Retorno Offline | `não testado` | — | — | — |
| **INT-07** | Progressão 4 Fases → Cena 3D + Cidade + Economia | `não testado` | — | — | — |
| **INT-08** | Avisos / Camadas / Telemetria de Ritmo → HUD & Regra de Entrada | `não testado` | — | — | — |
| **INT-09** | Catálogo Cosmético (`2/2` Blender) + Google Play Billing → Direitos & Cena 3D | `não testado` | — | — | — |
| **INT-10** | Build Release Android (APK/AAB) → Aparelho Real + Android Vitals | `não testado` | — | — | — |

---

## 4. Registro Curto de Defeitos (11 campos literais de `QUALIDADE.md`)

Usar este bloco literal para cada defeito encontrado durante desenvolvimento ou QA:

```text
ID, versão e dispositivo =
Cena, semente e momento do turno =
Estado antes =
Ação reproduzível =
Esperado =
Observado =
Efeito sobre controle, caixa, progresso e cena =
Evidência e arquivo =
Correção aplicada =
Resultado ao repetir =
Estado final = aprovado / falhou / parcial / ainda não testado
```

*(Nenhum defeito de execução registrado até o momento — Fase 0 documental concluída após auditoria visual do enxame de 4 subagentes, sem código executável de jogo até o momento.)*
