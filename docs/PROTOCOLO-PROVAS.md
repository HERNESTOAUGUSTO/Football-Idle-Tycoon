# Protocolo de Provas, Integração e Verdade Operacional

Este documento estabelece as regras obrigatórias para comprovar **todo e qualquer avanço** em **Football Idle Tycoon**, integrando integralmente [`referencia-canonica/idle/QUALIDADE.md`](../referencia-canonica/idle/QUALIDADE.md), [`referencia-canonica/idle/ACEITE-3D.md`](../referencia-canonica/idle/ACEITE-3D.md), [`referencia-canonica/idle/REFERENCIA-PIKO.md`](../referencia-canonica/idle/REFERENCIA-PIKO.md), [`referencia-canonica/idle/ENTREGA.md`](../referencia-canonica/idle/ENTREGA.md), [`referencia-canonica/economia-real/RITMO.md`](../referencia-canonica/economia-real/RITMO.md) e [`docs/PADRAO-AAA-PIKO-BLENDER-E-LOGO.md`](PADRAO-AAA-PIKO-BLENDER-E-LOGO.md).

**Regra central:** nunca presumir, inferir ou declarar que algo foi feito ou funciona sem prova concreta, reproduzível e versionada.

---

## 1. Quatro camadas de evidência (uma nunca substitui a seguinte)

Extraído integralmente de [`QUALIDADE.md`](../referencia-canonica/idle/QUALIDADE.md):

| Nível | Declaração permitida | Prova obrigatória mínima | O que este nível NÃO comprova |
|---|---|---|---|
| **N1** | *"Há uma regra escrita"* | Arquivo, seção, cenário e resultado esperado identificáveis | Não comprova conta, código, jogo ou arte |
| **N2** | *"A conta está correta no exemplo"* | Entrada, fórmula, saída real de teste automatizado e caso limite | Não comprova renderização 3D, UI, APK ou diversão |
| **N3** | *"Funciona no jogo"* | Build/APK realmente executado no alvo (versão, aparelho, resolução, semente e ações reproduzíveis) | Não comprova equivalência artística Piko nem aprovação AAA |
| **N4** | *"Atende à direção artística"* | Comparação formal com as **2 imagens Piko** do responsável, aprovação unânime `2/2` (`Gate 2A Blender + Gate 2B Engine/APK`) dos 2 Agentes Verificadores para 100% dos assets e Logo (`LOGO-01A/B/C`), revisão humana registrada e cenas reais em movimento (`V01–V10`) | Não comprova retenção comercial ou receita de mercado |

---

## 2. Etiquetas epistêmicas obrigatórias em todo documento e relatório

Todo dado, decisão ou resultado neste projeto deve ser claramente distinguido entre:

- **`[OBSERVADO]`** — fato diretamente medido ou lido em arquivo/execução/aparelho real, com origem exata.
- **`[DECIDIDO]`** — diretriz fechada pelo responsável ou pela documentação canônica.
- **`[PROPOSTO]`** — hipótese de design, cenário fictício, orçamento ou arquitetura aguardando validação/execução.
- **`[TESTADO]`** — executado de fato com comando, versão, dispositivo/ambiente, entrada, resultado esperado e resultado observado registrados.

---

## 3. Os quatro pilares obrigatórios para marcar qualquer item como `[x]`

Um item de [`docs/CHECKLIST-PRODUCAO.md`](CHECKLIST-PRODUCAO.md) só muda de `[ ]` para `[x]` quando **todos os pilares aplicáveis àquele item** estiverem registrados:

### Pilar 1 · Prova Documental (atualização obrigatória do checklist)
- Atualizar o item exato em [`docs/CHECKLIST-PRODUCAO.md`](CHECKLIST-PRODUCAO.md) com:
  - data,
  - caminho dos arquivos criados/modificados,
  - caminho da evidência gerada em `evidencias/<fase>/`,
  - qualquer pendência residual ou limitação de ambiente.
- Se uma falha for encontrada, registrá-la imediatamente em [`docs/REGISTRO-DEFEITOS-E-REVISOES.md`](REGISTRO-DEFEITOS-E-REVISOES.md) usando os **11 campos literais** de `QUALIDADE.md`.

### Pilar 2 · Prova Automatizada / Numérica (núcleo headless e regressão)
- Todo cálculo de simulação, física da bola, passe `0 → 12 m`, arbitragem, tabela de liga, liquidação contábil, automação, persistência, retorno offline e máquina de estados comercial deve ter teste automatizado reproduzível sem renderização.
- Registrar o comando exato executado, exit code `0`, semente utilizada e log salvo em `evidencias/`.
- Provar invariância de simulação (`MOTOR.md` e `ACEITE-3D.md §4`): mesma sequência de decisões nos mesmos instantes simulados deve produzir **estado lógico e financeiro idêntico** em:
  1. execução headless (sem renderização),
  2. velocidade normal (`1×`) com câmera próxima,
  3. velocidade normal (`1×`) com câmera distante,
  4. velocidade acelerada (`2×`/`4×`),
  5. execução interrompida no meio, salva e restaurada.

### Pilar 3 · Prova de Integração Real com o Código Já Existente
Todo código novo criado para `Football Idle Tycoon` deve provar integração real com os módulos já existentes do projeto — **proibido entregar módulo isolado, código morto ou integração simulada por mock que esconda desconexão real**:

| Contrato de integração | Módulos conectados | Prova mínima obrigatória |
|---|---|---|
| **INT-01** | Dados do tema → Motor de simulação | Carregamento real dos arquivos de dados do clube/liga/atletas/estádios validado por schema e executado no loop |
| **INT-02** | Física 3D da bola + IA 11×11 + Arbitragem → Livro de Eventos | Gol atravessando plano de gol contínuo gera candidato → arbitragem valida/anula → livro grava 1 evento → placar/tabela/caixa leem o mesmo evento |
| **INT-03** | Livro de Eventos + Estado → Cena 3D / Animação / Câmera / Áudio | Evento de passe, substituição, gol, falta, chuva e chegada de veículos dispara interpolação, IK pé-bola, 4º árbitro, reação de torcida e som usando exclusivamente assets/Logo com hash válido no `manifesto-aprovacao.json`, sem nunca alterar saldo pela animação |
| **INT-03B** | Pipeline Blender (`Gate 2A`) ↔ Engine Mobile / APK Android (`Gate 2B`) | Todo `.glb`/textura/shader híbrido (grama, água, nuvens 3D, chuva volumétrica, veículos, personagens, estádios, Logo `LOGO-01A/B/C`) importado na engine e executado no APK real (presets Mínimo e Máximo) apresenta **0 degradação perceptível** lado a lado na Prancha Comparativa privada contra Blender e Piko (`2/2`) |
| **INT-04** | Seleção 3D / HUD Contextual → Fila de Comandos do Motor | Selecionar corredor no gramado ou proposta 30/50/80 cria comando com ID único, prévia consistente com a revisão atual, validação de conflito e aplicação real no passo seguinte |
| **INT-05** | Automação + Calendário/Temporada → Economia + Escala | Regras de treino/descanso/rotação respeitam teto salarial, disponibilidade e histerese; venda irreversível de titular bloqueada offline sem autorização; escala inválida bloqueia só a partida afetada |
| **INT-06** | Motor + Câmera + Seleção + RNG → Persistência Atômica & Retorno Offline | Salvar em meio a partida/obra/substituição, encerrar processo real, reabrir e restaurar estado completo (incluindo semente, cursor RNG, câmera, seleção, rascunho e referência civil) sem duplicar gols, pontos ou caixa |
| **INT-07** | Progressão 4 Fases (Várzea → Internacional) → Cena 3D + Cidade + Economia | Transição física altera arquitetura, rotas, portões, transporte (a pé → ônibus → trens/hotéis), clima e decisões de gestão preservando histórico e acesso às fases/unidades |
| **INT-08** | Avisos / Camadas / Telemetria de Ritmo → HUD & Regra de Entrada | Disparar meta + narrativa + 3 alertas durante edição de escala preserva edição/foco; fechar camada nunca dispara oferta nem atravessa clique |
| **INT-09** | Catálogo Cosmético (`2/2` Blender) + Google Play Billing → Direitos & Cena 3D | Compra/restauração/estorno em máquina de 8 estados altera apenas ornamentação fora de campo (aprovada `2/2` no Blender); mesma semente prova 0% de alteração em talento, placar, arbitragem, calendário e finanças |
| **INT-10** | Build Android Release (APK/AAB) → Aparelho Real + Android Vitals | Instalação limpa do APK/AAB assinado em aparelho Android real, execução ponta a ponta sem crash/ANR e coleta real de frame time mediano/p95, RAM, carga e estabilidade térmica (60 s × 3) |

### Pilar 4 · Prova Visual Real em Execução + Gate Duplo de 3 Agentes (`2A Blender + 2B Engine/APK`)
- **Gate obrigatório de tolerância zero — nem um pixel inferior ([`PADRAO-AAA-PIKO-BLENDER-E-LOGO.md`](PADRAO-AAA-PIKO-BLENDER-E-LOGO.md)):** 100% dos assets de `Football Idle Tycoon` — personagens, grama/campo, estádios/cidade, carros/veículos/ônibus/trens, água, nuvens 3D, volumetria de chuva/clima, bola/props, cosméticos opcionais e o **Logo oficial 3D (`LOGO-01A/B/C`)** — passam por **Gate 0 técnico (Python)** + **Gate 2A (Blender glTF-fiel em `studio_audit_piko.blend`)** + **Gate 2B (Paridade Engine Mobile / APK Android)** + **Pranchas de Conjunto (`CONJ-xxx`)**, operados por **1 Agente Modelador no Blender + 2 Agentes Verificadores Independentes em Revisão Duplo-Cega**.
  - O Modelador submete em `evidencias/assets/<codigo-asset>/rodada-<N>/` as 7 provas autorais (PNG lossless `≥ 1024²/2048²` + clipe `30/60 fps` para ativos animados) e a prancha comparativa lado a lado com Piko/1931 em `evidencias/privado/assets/<codigo-asset>/rodada-<N>/prancha-comparativa-piko.png` (SHA-256 gravado nos pareceres públicos).
  - Ambos os verificadores avaliam **às cegas todas as 5 dimensões Piko** (com 3 micro-observações factuais por parecer). **Qualquer veto unilateral (`0/2` ou `1/2`, ou qualquer dimensão `abaixo`/`sem evidência`) resulta em `REPROVADO FORMALMENTE` pelo Gate Conjunto** (preservando os votos individuais) e devolve o asset para refação no Blender até **aprovação unânime `2/2`**, gravada em `evidencias/assets/manifesto-aprovacao.json` (validada por CI bloqueante `scripts/verificar-assets-aprovados.mjs`). Após `3` reprovações consecutivas (`R3`), escala-se para diagnóstico técnico/direção humana.
- Capturas e gravações de jogo devem vir exclusivamente da **build executável real** que o usuário consegue abrir (nunca concept art, render offline ou mockup estático).
- Todo marco visual deve anexar em `evidencias/<fase>/`:
  1. **Imagens rotuladas** declarando explicitamente o que cada imagem prova: abertura, pico, detalhe humano/contato pé-bola, fase avançada e **ao menos uma vista com interface oculta**.
  2. **Vídeos/trechos contínuos** incluindo obrigatoriamente **30 segundos contínuos com a interface ocultada** (`V02`), acompanhamento de um agente completo (`V03`), viagem completa de veículo (`V04`), cidade ativa com serviço pausado (`V05`), teste visual aproximado do passe `0 → 12 m` com e sem interceptação em `6 m` (`PROJETO.md`), noite + chuva forte em `360×800`/`800×360`, e acesso reproduzível à partida inteira (várzea e final internacional — `F01`).
  3. **Comparação Piko** preenchida em [`docs/REGISTRO-DEFEITOS-E-REVISOES.md`](REGISTRO-DEFEITOS-E-REVISOES.md) com as 5 dimensões classificadas individualmente (`abaixo` / `atende` / `supera` / `sem evidência`) frente às **2 imagens oficiais recebidas em `2026-12-27`** — **uma falha de silhueta ou articulação nunca é compensada pela média**.
  4. **Medições técnicas reais** em aparelho alvo (mediana, p95, picos, memória, tempo de carregamento, população simulada, com HUD ligada e oculta, após aquecimento térmico em 60 s × 3 repetições).
  5. **Ensaio de interface** em **360×800** e **800×360** (mais aparelho real; e 1280×720 / 1920×1080 se houver build desktop de QA) com texto a **100%** e **150%**, troca dinâmica de idioma e último item de lista longa acessível.

---

## 4. Critérios eliminatórios (bloqueiam imediatamente qualquer aprovação)

Extraídos de `QUALIDADE.md`, `DIRECAO-3D.md`, `PRODUCAO-3D.md`, `ACEITE-3D.md`, `REFERENCIA-PIKO.md`, `MONETIZACAO.md`, `economia-real/RITMO.md` e das diretrizes AAA do responsável (`2026-12-27`). **Não existe nota de compensação** para nenhuma das falhas abaixo:

1. Perda ou corrupção silenciosa de save, ou reset automático para mundo vazio em erro de gravação.
2. Qualquer duplicação de gol, ponto na tabela, bilheteria, transferência, prêmio de meta, entrega ou concessão de compra.
3. Atividade principal (partida 3D completa) ausente, pulada por falta de modelo, decidida por texto com encenação sem relação causal, ou substituída por dashboard/cards/planilha/vídeo pré-renderizado.
4. Divergência de resultado lógico ou financeiro por troca de câmera, ocultação de HUD, taxa de quadros ou velocidade (`1×` vs acelerada).
5. Qualquer ativo provisório na entrega final: caixas provisórias, humanos em pose padrão, sinalização ilegível, iluminação de teste ou ativo de origem/licença desconhecida.
6. **Qualquer asset de jogo (personagem, grama, cidade, estádio, carro/veículo, água, nuvem, chuva volumétrica, prop, cosmético) ou Logo (`LOGO-01A/B/C`) incluído na build sem modelagem autoral no Blender, aprovação unânime `2/2` em Revisão Duplo-Cega (`Gate 2A + Gate 2B`, tolerância zero — nem um pixel inferior), re-auditoria pós-LOD/otimização e hash SHA-256 válido em `evidencias/assets/manifesto-aprovacao.json`.**
7. **Qualquer degradação perceptível de qualidade na passagem Blender → Engine Mobile / APK Android** (perda de chanfro/AO, artefato de compressão ASTC/ETC2, brilho plástico, perda de translucidez/emissão, serrilhado, sombra descolada/*peter-panning* ou downgrade silencioso no preset Mínimo).
8. Qualquer interrupção comercial imposta (anúncio automático, anúncio jogável, oferta disparada ao fechar painel ou ao retornar ao jogo) ou paywall bloqueando a campanha.
9. Perda de edição/foco em andamento por chegada de aviso/meta, tela sem saída que obrigue reiniciar o app, ou atravessamento de clique confirmando compra por baixo de uma camada fechada.
10. Alegação de "Piko atingido/superado" ou "AAA aprovado" sem comparação formal das 5 dimensões frente às 2 imagens de referência, aprovação `2/2` dos verificadores e aprovação humana registrada.
11. Uso não autorizado de marcas, escudos, uniformes, nomes de atletas ou regulamentos de competições reais sem licença (ou cópia direta das formas/malhas/identidade das 2 imagens de referência).
