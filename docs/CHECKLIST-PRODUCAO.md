# Checklist Mestre de Produção · Football Idle Tycoon

**Regra absoluta:** nenhum item abaixo pode ser marcado como `[x]` sem prova concreta, reproduzível e versionada conforme [`docs/PROTOCOLO-PROVAS.md`](PROTOCOLO-PROVAS.md).

Legenda dos tipos de prova exigidos: **DOC** = Prova Documental · **AUTO** = Teste Automatizado · **INT** = Prova de Integração Real · **VIS** = Prova Visual em Execução · **DEV** = Medição/Teste em Aparelho Android Real · **HUM** = Aprovação Humana/Artística.

---

## Seção A · Fundação, Repositório Independente e Documentação Base (Fase 0)

| ID | Status | Requisito canônico / do pedido | Origem | Provas | Evidência verificada |
|---|---|---|---|---|---|
| **A01** | `[x]` | Criar repositório independente `HERNESTOAUGUSTO/Football-Idle-Tycoon` sem alterar `Central-Hospital-Tycoon` | Pedido literal / `AGENTS.md` | DOC + AUTO | Repo criado em GitHub; `git -C ../Central-Hospital-Tycoon status --short` vazio (`2026-12-27`) |
| **A02** | `[x]` | Ler 100% da documentação canônica referencial com enxame paralelo de subagentes (zero omissão) | Pedido literal | DOC | 5 subagentes leram 100% dos arquivos normativos, de futebol, 3D, economia, ritmo e QA (`2026-12-27`) |
| **A03** | `[x]` | Copiar integralmente a documentação referencial para `referencia-canonica/` sem cherry-picking (zero dependência externa) | Pedido literal | DOC + AUTO | 134 arquivos idênticos (`diff -rq` = `DIFF_OK`), [`docs/referencia-canonica.sha256`](referencia-canonica.sha256), `node referencia-canonica/idle/testar.mjs` exit 0 |
| **A04** | `[x]` | Criar `AGENTS.md`, `README.md` e `docs/MANIFESTO-REFERENCIA.md` específicos para `Football Idle Tycoon` | `AGENTS.md` / `ENTREGA.md` | DOC + AUTO | Arquivos criados e validados por `node scripts/verificar-docs.mjs` |
| **A05** | `[x]` | Preencher integralmente `docs/FICHA-FOOTBALL-IDLE-TYCOON.md` (6 seções de `FICHA-TEMA.md` + 11 campos de `MONETIZACAO.md`) sem campos vazios | `FICHA-TEMA.md` / `MONETIZACAO.md` / `ENTREGA.md` | DOC + AUTO | Ficha preenchida; verificada ausência de placeholders pelo script `verificar-docs.mjs` |
| **A06** | `[x]` | Criar `docs/ARQUITETURA-E-ESPECIFICACAO-TECNICA.md`, `docs/PROTOCOLO-PROVAS.md`, `docs/PLANO-DE-ACAO.md`, `docs/CHECKLIST-PRODUCAO.md` e `docs/REGISTRO-DEFEITOS-E-REVISOES.md` | Pedido literal / `QUALIDADE.md` / `ACEITE-3D.md` | DOC + AUTO | Todos criados e links conferidos por `node scripts/verificar-docs.mjs` |
| **A07** | `[x]` | Criar e executar script automatizado `scripts/verificar-docs.mjs` (SHA-256 + `testar.mjs` + `verificar.mjs` + 100% links Markdown) | `PROTOCOLO-PROVAS.md` | AUTO | Exit code 0 registrado em [`evidencias/fase-0/auditoria-documental.log`](../evidencias/fase-0/auditoria-documental.log) |
| **A08** | `[x]` | Documentar as 2 imagens oficiais Piko, cobertura de 100% dos assets + Logo no padrão AAA e pipeline de 3 agentes no Blender (`2/2`) em `docs/PADRAO-AAA-PIKO-BLENDER-E-LOGO.md` + `.gitignore` privado | Diretriz do responsável (`2026-12-27`) / `REFERENCIA-PIKO.md` | DOC + AUTO | Especificação criada com hashes SHA-256 das 2 imagens mantidas fora do repo público |
| **A09** | `[x]` | Executar enxame independente de 4 subagentes auditores para confrontar pixel a pixel as 2 imagens Piko contra toda a documentação criada e incorporar 100% das correções | Diretriz do responsável (`2026-12-27`) | DOC + VIS + AUTO | 4 auditores independentes concluídos; síntese em [`evidencias/fase-0/auditoria-visual-piko.md`](../evidencias/fase-0/auditoria-visual-piko.md) e validação em [`evidencias/fase-0/auditoria-documental.log`](../evidencias/fase-0/auditoria-documental.log) |

---

## Seção B · Decisões de Entrada do Responsável (Gate para Fase 1)

| ID | Status | Decisão necessária | Origem | Provas | Evidência / Decisão registrada |
|---|---|---|---|---|---|
| **B01** | `[ ]` | Aprovar engine 3D runtime (recomendada: Godot 4 Mobile Vulkan/GLES3 + núcleo C#/.NET integrando `.glb` do **Blender já decidido**, ou alternativa escolhida) | `PRODUCAO-3D.md` | DOC + HUM | Blender aprovado em `2026-12-27`; engine runtime pendente |
| **B02** | `[x]` | Fornecer imagens oficiais de referência **Piko** e registrar privadamente sem publicar em repositório público sem autorização | `REFERENCIA-PIKO.md` | DOC + HUM | 2 imagens recebidas em `2026-12-27` (`palacio-1931-blender-g0740i.jpg` e `gotico-1931-refeito-blender-6iy2rd.jpg`), SHA-256 em [`PADRAO-AAA-PIKO-BLENDER-E-LOGO.md`](PADRAO-AAA-PIKO-BLENDER-E-LOGO.md) |
| **B03** | `[ ]` | Confirmar perfil do aparelho Android mínimo alvo e orçamento de FPS/RAM (ex.: ARM64, Android 10+, 4 GB RAM, 30/60 fps) | `ACEITE-3D.md §4` / `PRODUCAO-3D.md §5` | DOC + HUM | Pendente de resposta do responsável |
| **B04** | `[ ]` | Confirmar modelo comercial final para Google Play (base gratuita + cosméticos ornamentais vs demo transferível + licença única + cosméticos) | `idle/MONETIZACAO.md` | DOC + HUM | Pendente de resposta do responsável |

---

## Seção C · Núcleo Determinístico Headless e Simulação de Futebol (Fase 1)

| ID | Status | Requisito canônico | Origem | Provas | Evidência |
|---|---|---|---|---|---|
| **C01** | `[ ]` | Separar estritamente as 4 camadas (`Dados`, `Simulação`, `Apresentação`, `Persistência`) sem dependências reversas | `MOTOR.md §1` | DOC + AUTO + INT | Pendente |
| **C02** | `[ ]` | Validar arquivos de dados originais/fictícios (metros, inteiros na menor unidade, zero marcas/clubes/ligas reais sem licença) | `PROJETO.md` / `ECONOMIA.md` / `PRODUCAO-3D.md` | AUTO + INT (`INT-01`) | Pendente |
| **C03** | `[ ]` | Implementar os 8 objetos obrigatórios: `Clube`, `Atleta`, `Partida`, `Campo`, `Bola`, `EquipeEmCampo` (11×11 = 22), `EquipeArbitragem`, `PublicoECidade` | `futebol/PROJETO.md` | AUTO + INT (`INT-01`) | Pendente |
| **C04** | `[ ]` | Garantir exclusividade de atleta: nenhum atleta atua por 2 equipes ou ocupa 2 atividades no mesmo horário | `PROJETO.md` / `MODELOS.md` | AUTO | Pendente |
| **C05** | `[ ]` | Implementar passo fixo de partida com semente + cursor RNG persistidos e ordem de 7 etapas (`MOTOR.md` + `PROJETO.md`) | `MOTOR.md §3` / `PROJETO.md` | AUTO | Pendente |
| **C06** | `[ ]` | Implementar IA posicional 11×11 por função/setor/cobertura/linhas/fadiga evitando que todos persigam a bola | `PROJETO.md` | AUTO + VIS | Pendente |
| **C07** | `[ ]` | Implementar passe preditivo interceptável (bola física livre/contestada; passe nunca garante posse automática se interceptado) | `PROJETO.md` | AUTO + VIS | Pendente |
| **C08** | `[ ]` | Implementar física 3D da bola (posição, velocidade, rotação, gravidade, quique, desaceleração, limites) e **teste contínuo de plano de gol** | `PROJETO.md` | AUTO | Pendente |
| **C09** | `[ ]` | Executar **Teste isolado de passe** (`x=0→12 m` a `6 m/s`, sem atrito/curva/vertical): sem oposição = `2 s ± 1 passo`; defensor em `6 m` = contato `~1 s ± 1 passo` e B não recebe; restaurar física normal | `PROJETO.md` | AUTO + VIS | Pendente |
| **C10** | `[ ]` | Implementar arbitragem e auxiliares derivados dos eventos (bola fora, lateral, faltas, impedimento conforme regulamento, validação/anulação de gol) | `PROJETO.md` / `ACEITE-3D.md` | AUTO + INT (`INT-02`) | Pendente |
| **C11** | `[ ]` | Implementar livro imutável de eventos com ID único como fonte única de verdade (placar, estatísticas, reinício e reações derivados do mesmo evento; gol anulado não soma no placar) | `PROJETO.md` / `MOTOR.md` | AUTO + INT (`INT-02`) | Pendente |
| **C12** | `[ ]` | Implementar pausa tática, substituição única preservando esquema/minutos, intervalo com troca de lado e encerramento idempotente | `PROJETO.md` | AUTO + INT (`INT-02`) | Pendente |
| **C13** | `[ ]` | Provar invariância total de estado entre headless, `1×` câmera próxima, `1×` câmera distante, acelerada e restaurada no meio | `MOTOR.md §5` / `ACEITE-3D.md §4` | AUTO + INT | Pendente |
| **C14** | `[ ]` | Implementar modo de execução fora de tela preservando eventos fiéis para destaques (zero lances inventados) e permitir assistir ao vivo em qualquer divisão | `PROJETO.md` | AUTO + VIS | Pendente |

---

## Seção D · Economia da Partida, Temporada, Automação e Exceções (Fase 1)

| ID | Status | Requisito canônico | Origem | Provas | Evidência |
|---|---|---|---|---|---|
| **D01** | `[ ]` | Implementar estados de `Calendário e temporada` em ordem (`inscrição → preparação → evento simulado → resultado → descanso`) com histórico por rodada e desempate estável | `MODELOS.md` / `futebol/README.md` | AUTO | Pendente |
| **D02** | `[ ]` | Implementar liga local fictícia de 4 clubes em turno e returno (12 jogos, 6 por clube) + competições municipal, nacional e internacional originais | `PROJETO.md` | AUTO | Pendente |
| **D03** | `[ ]` | Implementar cenário de diretoria `30/50/80` com liquidação idempotente (proposta `50` + caixa `30` = `80`; obra `80` → `0`; reprocessar proposta não cria receita) | `futebol/README.md` / `PROJETO.md` | AUTO | Pendente |
| **D04** | `[ ]` | Implementar regras de liquidação: bilheteria ao encerrar rodada, transferência na data efetiva (remove escala e custo futuro preservando passado), folha vence mesmo fora de casa | `futebol/README.md` | AUTO + INT (`INT-05`) | Pendente |
| **D05** | `[ ]` | Implementar saldos em inteiros na menor unidade, `saldoLivre = max(0, caixa − compromissos − reserva)`, prévias fiéis de lote/marco e proteção contra compra fracionada ou invasão de reserva | `ECONOMIA.md` / `PROJETO.md` | AUTO | Pendente |
| **D06** | `[ ]` | Implementar métricas oficiais (minutos da base, cobertura por posição, orçamento salarial restante por rodada) tratando denominador zero como `"sem base"` | `futebol/README.md` / `FICHA-TEMA.md` | AUTO | Pendente |
| **D07** | `[ ]` | Implementar contrato completo de automação (gatilho, ação, limites salariais/reserva, histerese, parada, log inclusive de não-execução, suspensão/edição manual) | `PROGRESSAO.md` / `futebol/README.md` | AUTO + INT (`INT-05`) | Pendente |
| **D08** | `[ ]` | Garantir travas obrigatórias: venda irreversível de titular **nunca** ocorre em ausência sem política autorizada; escala inválida impede só a partida afetada preservando demais serviços | `PROJETO.md` | AUTO + INT (`INT-05`) | Pendente |
| **D09** | `[ ]` | Implementar saídas de crise sem dinheiro real (enxugar folha, promover base, empréstimo/venda, suspender obra mantendo operação básica) + proteção contra corrida de 2 compras e loop infinito de eventos | `ECONOMIA.md` / `MOTOR.md` | AUTO | Pendente |

---

## Seção E · Persistência Atômica, Retorno Offline e Migração (Fases 1 e 5)

| ID | Status | Requisito canônico | Origem | Provas | Evidência |
|---|---|---|---|---|---|
| **E01** | `[ ]` | Persistir todos os campos mínimos do save (formato, tema, partida, revisão, referência civil, tempo simulado, pausa, entidades, reservas, eventos, políticas, saldos, lançamentos, metas, escolhas, RNG semente/cursor, câmera, seleção, rascunho) sem PII/chaves | `PERSISTENCIA.md` | AUTO + INT (`INT-06`) | Pendente |
| **E02** | `[ ]` | Implementar escrita atômica (`tmp` → `fsync` → backup da revisão anterior → substituição atômica) com recuperação automática e aviso persistente em falha (nunca resetar silenciosamente) | `PERSISTENCIA.md` | AUTO + INT (`INT-06`) | Pendente |
| **E03** | `[ ]` | Implementar cálculo de retorno offline atômico (`ausente = max(0, agora − ref)`, proteção contra relógio retrocedido, `1 s civil = 1 s simulado`, teto opcional avançando referência civil inclusive excedente, pausa de planejamento suspende offline) | `PERSISTENCIA.md` | AUTO + INT (`INT-06`) | Pendente |
| **E04** | `[ ]` | Passar os 6 testes obrigatórios de `PERSISTENCIA.md` (teto 45 min → 600 sem re-crédito, escassez 8/12 min → 120, reabertura repetida de viagem/evento, gol confirmado + replay + restore, pendência em 1 unidade sem travar outra, arquivo incompleto recuperando revisão anterior) | `PERSISTENCIA.md` | AUTO + INT (`INT-06`) | Pendente |
| **E05** | `[ ]` | Implementar migração versionada em cópia com verificação prévia, proteção contra formato futuro desconhecido e resolução explícita de conflito entre duas sessões | `PERSISTENCIA.md` | AUTO | Pendente |

---

## Seção F · Direção 3D AAA, Padrão Piko, Pipeline Blender `Gate 0 + 2A + 2B`, Clima, Veículos e Logo (Fases 2, 4 e 6)

| ID | Status | Requisito canônico | Origem | Provas | Evidência |
|---|---|---|---|---|---|
| **F3D-01** | `[ ]` | Criar catálogo mestre de ativos (`AT-xxx`, `LOGO-01A/B/C`, `CONJ-xxx`) com código, função, escala em metros, contatos, estados, distância mínima de câmera, responsável, origem e licença + arquivos `.blend` editáveis sob **Git LFS (`.gitattributes`)** | `PRODUCAO-3D.md §1` / `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md` | DOC + AUTO | Pendente |
| **F3D-02** | `[ ]` | Configurar o estúdio canônico travado (`studio_audit_piko.blend`) e sua cena espelho idêntica na engine mobile (câmera `35°–40°`/`yaw 45°`/`70–85 mm`, fundos `#EEEDD8→#BBE4F8` e `#D8E2EC`, key quente / fill azul-celeste / rim, sombras azul-ardósia `L≥55%`, `AgX`) + geração automática da **Prancha Comparativa Privada** em `evidencias/privado/assets/` (gitignored) | `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md §3.1, §4` | DOC + AUTO + VIS | Pendente |
| **F3D-03** | `[ ]` | Implementar e exigir **Gate 0 técnico automatizado em Python** para 100% dos assets (malha fechada sem non-manifold/faces duplicadas/normais invertidas, pivô `Z=0 ± 0,001 m`, UV sem overlap, texel density `≥ 512 px/m` perto / `≥ 256 px/m` médio, `ORM` com **Baked AO obrigatório**, Normal OpenGL `+Y`, `≤ 4` pesos/vértice, PNG lossless, orçamento tri/draw-call) | `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md §4.1` | AUTO | Pendente |
| **F3D-04** | `[ ]` | Operar pipeline obrigatório de **3 agentes em Gate Duplo (`2A Blender glTF-fiel` + `2B Engine/APK`)** com **Revisão Duplo-Cega** (**1 Modelador + 2 Verificadores independentes**, todas as 5 dimensões Piko avaliadas por ambos + 3 micro-observações factuais; **veto unilateral em `0/2` ou `1/2`**; refação no Blender até `2/2`; escalonamento humano após `R3`; re-auditoria pós-LOD e em cosméticos) | Diretriz do responsável (`2026-12-27`) / `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md §4` | DOC + VIS | Pendente |
| **F3D-05** | `[ ]` | Validar modelagem e silhuetas de 100% dos ativos em clay neutro (3 ângulos `≥1024²`), turntable 360°, close-up 1:1 (`2048²`) e miniatura `148×128 px`, com chanfros geométricos reais + Weighted Normals (zero aresta viva `90°`) | `PRODUCAO-3D.md §2` / `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md` | VIS | Pendente |
| **F3D-06** | `[ ]` | Implementar materiais **Clean Stylized PBR** (tabela numérica Roughness/Metallic/Clearcoat/SSS/Sheen/Emissivos `2700K–4500K`, hue-shift em sombras sem `sRGB < 25` morto, marcas históricas de uso/ampliação) usando exclusivamente mapas bakeados compatíveis com glTF 2.0 (sem nós Cycles não bakeáveis) | `PRODUCAO-3D.md §2` / `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md §3.2` | VIS | Pendente |
| **F3D-07** | `[ ]` | Comprovar iluminação legível (dia, tarde, noite com refletores, chuva, contraluz e interiores) + **Gate 2B / `INT-03B` Paridade Engine Mobile e APK Android** (ASTC/ETC2, MSAA, contact shadows sem *peter-panning*, shaders híbridos mobile, re-auditoria `2/2` em **ambos os presets Mínimo e Máximo**) | `PRODUCAO-3D.md §2` / `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md §4` / `PROTOCOLO-PROVAS.md` | INT (`INT-03B`) + VIS + DEV | Pendente |
| **F3D-08** | `[ ]` | **Personagens humanos 3D modelados no Blender e aprovados `2/2` (`Gate 2A+2B`):** elenco diverso (22 atletas, goleiros, reservas, comissão, 4 árbitros, vendedor, torcedores, vizinhos), cânone `1:4,2–1:5,2`, cabelos esculpidos (zero alpha-card), olhos com duplo catchlight + crescente inferior, rig verificado, IK pé-solo sem deslize e **contato pé-bola exato** | `PRODUCAO-3D.md §3` / `PROJETO.md` / `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md §3.3` | VIS + INT (`INT-03`) | Pendente |
| **F3D-09** | `[ ]` | **Multidões próximas e distantes modeladas no Blender e aprovadas `2/2` (`Gate 2A+2B`):** geometria diversa, separação de torcidas/neutros/comissão, reações síncronas aos eventos da simulação e LOD preservando identidade sem degradação de pixel | `PRODUCAO-3D.md §3` / `DIRECAO-3D.md` | VIS + INT (`INT-03`) | Pendente |
| **F3D-10** | `[ ]` | **Grama, gramados (`T1→T4`) e vegetação modelados no Blender e aprovados `2/2` (`Gate 2A+2B`):** campos várzea/municipal/nacional/internacional, tufos 3D com *Normal Transfer* (up-bent), canteiros com meio-fio creme 3D arredondado e árvores/palmeiras/ciprestes esculpidos em camadas orgânicas | Diretriz do responsável (`2026-12-27`) / `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md §3.3` | VIS + INT (`INT-03`) | Pendente |
| **F3D-11** | `[ ]` | **Arquitetura, estádios (4 fases `T1→T4`), cidade e mobiliário urbano modelados no Blender e aprovados `2/2` (`Gate 2A+2B`):** janelas/portais recuados, cunhais, escadarias, balaustradas, vestiários navegáveis, arquibancadas, hotéis, terminais, bancos ripados, postes âmbar e alambrados/gradis anti-serrilhado | Diretriz do responsável (`2026-12-27`) / `DIRECAO-3D.md` / `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md §3.3` | VIS + INT (`INT-03`, `INT-07`) | Pendente |
| **F3D-12** | `[ ]` | **Bola e equipamentos esportivos modelados no Blender e aprovados `2/2` (`Gate 2A+2B`):** bola com gomos/costuras em relevo real + sombra de contato dedicada sempre legível, traves e redes com espessura anti-serrilhado e deformação, bandeirinhas e placa de substituição do 4º árbitro | `PROJETO.md` / `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md §3.3` | VIS + INT (`INT-03`) | Pendente |
| **F3D-13** | `[ ]` | **Veículos e carros modelados no Blender e aprovados `2/2` (`Gate 2A+2B`):** carrinho de vendedor, carros civis, vans, ônibus de delegações e trens com caixas de roda cavadas, interior visível, faróis 2 camadas, Clearcoat, rodas sincronizadas (`ω = v/r`), suspensão, porta animável e contato pneu-asfalto | Diretriz do responsável (`2026-12-27`) / `PRODUCAO-3D.md` / `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md §3.3` | VIS + INT (`INT-03`) | Pendente |
| **F3D-14** | `[ ]` | **Água, nuvens 3D e volumetria de chuva/clima modelados no Blender + shaders mobile aprovados `2/2` (`Gate 2A+2B`):** leitos/fontes 3D com profundidade real e shader 4 camadas, nuvens 3D esculpidas com SSS/paralaxe, chuva volumétrica em 5 camadas com oclusão real de cobertura, `global_wetness`, vento global unificado e leitura comprovada em noite + chuva forte (`360×800` e `800×360`) | Diretriz do responsável (`2026-12-27`) / `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md §3.3` | VIS + DEV | Pendente |
| **F3D-15** | `[ ]` | **Logo Oficial 3D e arte de loja modelados no Blender e aprovados `2/2` (`Gate 2A+2B`):** `LOGO-01A` (Ícone Adaptativo Android 4 máscaras + multiescala `24–512 px`), `LOGO-01B` (Logotipo 3D completo de abertura/título) e `LOGO-01C` (Feature Graphic `1024×500`) | Diretriz do responsável (`2026-12-27`) / `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md §3.4` | DOC + VIS + HUM | Pendente |
| **F3D-16** | `[ ]` | **Pranchas de Conjunto / Família (`CONJ-xxx`) aprovadas `2/2`:** `CONJ-ESTADIOS-4-FASES`, `CONJ-ELENCO-HUMANO`, `CONJ-VEICULOS`, `CONJ-GRAMA-VEGETACAO-AGUA-CLIMA` e `CONJ-LOGO-LOJA` comprovando coesão absoluta entre categorias sob o mesmo rig | `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md §4.5` | DOC + VIS | Pendente |
| **F3D-17** | `[ ]` | **Trava criptográfica anti-drift (`evidencias/assets/manifesto-aprovacao.json` + CI `scripts/verificar-assets-aprovados.mjs`):** bloquear automaticamente qualquer build APK/AAB caso exista `.glb`, textura, cosmético ou Logo sem aprovação `2/2` ativa ou com SHA-256 divergente | `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md §4.6` / `PROTOCOLO-PROVAS.md` | AUTO + INT | Pendente |
| **F3D-18** | `[ ]` | Implementar as **3 distâncias vivas** (área jogável, entorno imediato independente, bairro/região/horizonte) e o **ciclo diário** (sem apagar agentes diante da câmera) + áudio 100% original/licenciado com legendas e equivalentes visuais | `DIRECAO-3D.md §3` / `ENTREGA.md` / `QUALIDADE.md` | DOC + VIS + DEV | Pendente |
| **F3D-19** | `[ ]` | Passar gate final de rejeição de ativos: 0 caixas provisórias, 0 humanos em pose padrão, 0 sinalização ilegível, 0 iluminação de teste, 0 ativos sem licença, 0 assets/Logo/cosméticos sem aprovação `2/2` em `Gate 2A+2B` | `PRODUCAO-3D.md §5` / `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md` | DOC + AUTO + VIS | Pendente |
| **F3D-20** | `[ ]` | Fechar comparação formal **Piko (`V10`)** (5 dimensões em `REGISTRO-DEFEITOS-E-REVISOES.md` frente às 2 imagens oficiais: câmera normal, inspeção, giro e uso) com todas `≥ atende`, aprovação `2/2` dos verificadores e aprovação artística humana final | `REFERENCIA-PIKO.md` / `ACEITE-3D.md` | DOC + VIS + HUM | Referência recebida em `2026-12-27`; aguardando ativos autorais (`V10`) |

---

## Seção G · Progressão Física e Operacional Completa (4 Fases + Rede de Clubes — Fases 2 e 4)

| ID | Status | Requisito canônico | Origem | Provas | Evidência |
|---|---|---|---|---|---|
| **G01** | `[ ]` | **Fase Física 1 — Várzea:** campo de bairro gasto com linhas legíveis, traves, alambrado, portão de tela, banco, arbitragem, vendedor com carrinho, carros no bairro, público chegando/saindo a pé e partida 3D completa | `futebol/README.md` / `PROJETO.md` | INT + VIS | Pendente |
| **G02** | `[ ]` | **Primeiro Marco:** fechar rodada sem atleta duplicado + aprovar orçamento da base → libera **empréstimos com data de retorno** (crédito/desbloqueio automático) | `futebol/README.md` | AUTO + INT + VIS | Pendente |
| **G03** | `[ ]` | **Fase Física 2 — Liga Municipal:** vestiário com interior navegável, pequena arquibancada, área da base, ingressos controlados e conflito de agenda treino/base/jogo oficial com prova visível | `PROJETO.md` | INT (`INT-07`) + VIS | Pendente |
| **G04** | `[ ]` | **Fase Física 3 — Circuito Nacional:** estádio desenvolvido, setores de torcida, túneis, centro de treino, área de imprensa, **ônibus da equipe visitante** chegando e **substituição visível com 4º árbitro** | `PROJETO.md` | INT (`INT-07`) + VIS | Pendente |
| **G05** | `[ ]` | **Fase Física 4 — Competição Internacional:** grandes estádios de arquitetura própria em cidades distintas, iluminação noturna, hotéis, trens/terminais, água/praças, clima/chuva volumétrica, delegações, segurança, torcidas visitantes, calendário duplo e final internacional integral em 3D + volta à sede | `PROJETO.md` / `DIRECAO-3D.md` | INT (`INT-07`) + VIS | Pendente |
| **G06** | `[ ]` | **Expansão — Rede de Clubes Formadores:** múltiplos clubes formadores com estilos distintos alterando a decisão original do gestor, preservando acesso à sede inicial | `futebol/README.md` / `DIRECAO-3D.md` | AUTO + INT + VIS | Pendente |
| **G07** | `[ ]` | **Cena de demonstração canônica:** atleta da primeira peneira retorna para inaugurar a nova sede, gravada em versão executável **com interface oculta**, provando origem na simulação | `futebol/README.md` | INT + VIS | Pendente |
| **G08** | `[ ]` | **Encerramento e Modo Livre:** condição verificável de conclusão da campanha internacional + transição limpa para modo livre/temporadas recorrentes sem reset destrutivo | `PROGRESSAO.md` / `QUALIDADE.md` | AUTO + VIS | Pendente |

---

## Seção H · Interface Contextual, Câmera, Acessibilidade e Ritmo Zero-Interrupção (Fase 3)

| ID | Status | Requisito canônico | Origem | Provas | Evidência |
|---|---|---|---|---|---|
| **H01** | `[ ]` | Implementar 4 modos de câmera (`Operação`, `Inspeção` com telhado/parede cedendo, `Acompanhamento` com retorno exato, `Rede`) + 4 vistas de partida (`Transmissão`, `Lateral`, `Tática`, `Atleta`) + opções de conforto | `DIRECAO-3D.md §4` / `PROJETO.md` | INT + VIS | Pendente |
| **H02** | `[ ]` | Implementar composição HUD em 6 zonas com mundo 3D em primeiro plano (0 dashboard/cards/planilha) e atalho de **ocultar HUD por 30 s** restaurando seleção | `INTERFACE.md` / `TELAS.md §5` | VIS | Pendente |
| **H03** | `[ ]` | Implementar detalhe contextual na seleção (atleta: linha do tempo de contratos, minutos jogados, custo por posição descoberta; campo/corredor: posição atual + nova referência + instante de entrada; obras: custo/reserva/saldo) | `futebol/README.md` / `PROJETO.md` / `INTERFACE.md` | INT (`INT-04`) + VIS | Pendente |
| **H04** | `[ ]` | Implementar **Regra de Entrada** anti-dark-pattern: validar `(alvoInicial, revisaoInterfaceInicial)` no `pointerUp`, impedir atravessamento de clique ao fechar camadas e garantir `X` fechando só sua camada | `economia-real/RITMO.md` / `INTERFACE.md` | AUTO + INT (`INT-08`) + VIS | Pendente |
| **H05** | `[ ]` | Implementar controle de avisos agrupados por chave `(assunto, entidade)`, crédito automático de metas sem botão obrigatório e retorno direto ao mundo com extrato recolhível (eliminando R01–R08) | `economia-real/RITMO.md` | AUTO + INT (`INT-08`) + VIS | Pendente |
| **H06** | `[ ]` | Implementar telemetria local de ritmo (6 eventos: `tarefa_iniciada`, `camada_aberta`, `camada_fechada`, `controle_recuperado`, `tarefa_concluida`, `tempo_sem_decisao`; sem PII; cálculo correto de sobreposições) | `economia-real/RITMO.md §4` | AUTO + INT (`INT-08`) | Pendente |
| **H07** | `[ ]` | Validar acessibilidade e layout em **360×800**, **800×360** e aparelho real (mais 1280×720 / 1920×1080 em QA) com texto a **100%** e **150%**, área segura, alto contraste, símbolos além de cor, mudo, redução de movimento e navegação sem hover | `INTERFACE.md §5` / `QUALIDADE.md` | VIS + DEV | Pendente |
| **H08** | `[ ]` | Implementar troca dinâmica de idioma (**PT-BR** e **EN-US**) com painel de detalhe aberto mantendo botões visíveis e último item de lista de metas acessível a 150% | `INTERFACE.md §5` / `RITMO.md` | VIS + DEV | Pendente |

---

## Seção I · Monetização Ética e Google Play Billing (Fase 5)

| ID | Status | Requisito canônico | Origem | Provas | Evidência |
|---|---|---|---|---|---|
| **I01** | `[ ]` | Separar estritamente as 5 unidades circulantes em código, UI e relatórios (caixa fictício, recurso físico, moeda virtual se houver, dinheiro real, receita de anúncios = 0 impostos) | `idle/MONETIZACAO.md §1` | DOC + AUTO | Pendente |
| **I02** | `[ ]` | Implementar catálogo cosmético opcional 100% fora de campo (arquitetura ornamental de arquibancadas e identidade gráfica autoral aprovados `2/2` em `Gate 2A+2B` e registrados no `manifesto-aprovacao.json`) com acesso exclusivamente voluntário, prévia 3D gratuita e preço direto em moeda local | `idle/MONETIZACAO.md §3–4` | VIS + INT (`INT-09`) | Pendente |
| **I03** | `[ ]` | Provar com mesma semente que ativar, restaurar ou estornar cosméticos causa **ZERO** impacto em talento, capacidade, calendário, placar, arbitragem ou finanças | `idle/MONETIZACAO.md §3,5` | AUTO + INT (`INT-09`) | Pendente |
| **I04** | `[ ]` | Integrar **Google Play Billing Library** real com máquina de **8 estados** (`Disponível`, `Em confirmação`, `Pendente`, `Confirmado`, `Já entregue`, `Restaurado`, `Estornado/Expirado`, `Falhou`), idempotência, `acknowledgePurchase`, restauração e fallback seguro em estorno/offline | `idle/MONETIZACAO.md §5` | AUTO + INT (`INT-09`) + DEV | Pendente |
| **I05** | `[ ]` | Confirmar 0 anúncios impostos, 0 anúncios jogáveis, 0 paywalls, 0 diálogos comerciais no retorno/obra/erro/fechamento e 0 dados de cartão/credenciais na simulação | `idle/MONETIZACAO.md` / `RITMO.md` | AUTO + VIS + DEV | Pendente |

---

## Seção J · Baterias Completas de Aceite Canônico (Fases 2, 3, 4 e 6)

| ID | Status | Bateria / Critério | Origem | Provas | Evidência |
|---|---|---|---|---|---|
| **J-F01** | `[ ]` | **F01 · Partida completa:** várzea + final internacional do pontapé inicial ao apito final na mesma simulação | `futebol/PROJETO.md` | INT + VIS + DEV | Pendente |
| **J-F02** | `[ ]` | **F02 · Tática:** mesma semente alterando apenas cobertura do corredor → posição do ponta e área protegida mudam | `futebol/PROJETO.md` | AUTO + VIS | Pendente |
| **J-F03** | `[ ]` | **F03 · Livro de eventos:** 1 gol válido + 1 anulado = placar 1; replay em câmera lenta mantém tabela e receita | `futebol/PROJETO.md` | AUTO + VIS | Pendente |
| **J-F04** | `[ ]` | **F04 · Escala:** substituir atleta e restaurar save imediatamente → substituído não volta e reserva entra 1× | `futebol/PROJETO.md` | AUTO + INT + VIS | Pendente |
| **J-F05** | `[ ]` | **F05 · Competição:** 4 clubes turno/returno = 12 jogos; todos empatando (1 pt) → todos com 6 pts; reaplicar último jogo mantém 6 | `futebol/PROJETO.md` | AUTO | Pendente |
| **J-F06** | `[ ]` | **F06 · Ritmo:** decisões nos mesmos instantes em `1×` vs acelerada → placar, eventos e finanças coincidem; animações conferidas em `1×` | `futebol/PROJETO.md` | AUTO + VIS | Pendente |
| **J-F07** | `[ ]` | **F07 · Cidade:** portões abrem, transporte circula, saída pós-jogo funciona; alterar capacidade de entrada gera fila no local correto | `futebol/PROJETO.md` | INT + VIS | Pendente |
| **J-F08** | `[ ]` | **F08 · Qualidade:** anexar registros completos **V01–V10** e comparação artística Piko | `futebol/PROJETO.md` | DOC + VIS + HUM | Pendente |
| **J-Q** | `[ ]` | **Matriz Q01 a Q15** integralmente executada e aprovada na build real | `QUALIDADE.md` | AUTO + INT + VIS + DEV | Pendente |
| **J-V01** | `[ ]` | **V01:** girar e aproximar câmera → profundidade, interiores, oclusão, contatos com solo | `ACEITE-3D.md` | VIS + DEV | Pendente |
| **J-V02** | `[ ]` | **V02:** ocultar HUD por 30 s → atividade, problema e consequência reconhecíveis sem números | `ACEITE-3D.md` | VIS + DEV | Pendente |
| **J-V03** | `[ ]` | **V03:** acompanhar agente por 1 ciclo → mesma pessoa, trajeto contínuo, sem teleporte/deslize | `ACEITE-3D.md` | VIS + DEV | Pendente |
| **J-V04** | `[ ]` | **V04:** observar viagem completa de veículo → origem, via, parada funcional, transferência única | `ACEITE-3D.md` | VIS + DEV | Pendente |
| **J-V05** | `[ ]` | **V05:** interromper serviço central com relógio ativo → bairro/circulação seguem vivos | `ACEITE-3D.md` | VIS + DEV | Pendente |
| **J-V06** | `[ ]` | **V06:** comparar 4 fases (Várzea → Municipal → Nacional → Internacional) → mudança real de arquitetura, pessoas, logística e decisão | `ACEITE-3D.md` | VIS + DEV | Pendente |
| **J-V07** | `[ ]` | **V07:** ação principal em câmera normal e próxima derivada dos dados da simulação | `ACEITE-3D.md` | VIS + DEV | Pendente |
| **J-V08** | `[ ]` | **V08:** abrir notificação/detalhe e retornar → edição, seleção, contexto e câmera preservados | `ACEITE-3D.md` | VIS + DEV | Pendente |
| **J-V09** | `[ ]` | **V09:** desempenho em alvo mínimo e pico (`60 s × 3` repetições pós-aquecimento; mediana, p95, RAM, carga; 0 divergência por câmera) | `ACEITE-3D.md` | DEV + AUTO | Pendente |
| **J-V10** | `[ ]` | **V10:** comparação Piko completa (100% dos assets + `LOGO-01A/B/C` + `CONJ-xxx` aprovados `2/2` em `Gate 2A+2B` nos presets Mínimo e Máximo + revisão artística humana final frente às 2 imagens oficiais) | `ACEITE-3D.md` / `REFERENCIA-PIKO.md` / `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md` | DOC + VIS + HUM | Referência recebida (`2026-12-27`); aguardando ativos autorais |
| **J-RIT** | `[ ]` | **Protocolo de Fluidez 15 min (`RITMO.md` + `QUALIDADE.md`):** 0 interrupções comerciais impostas, 0 edições perdidas, 0 prêmios duplicados, 0 travamentos sem saída | `economia-real/RITMO.md` / `QUALIDADE.md` | VIS + DEV + HUM | Pendente |
| **J-INT** | `[ ]` | **Matriz de Integração `INT-01` a `INT-10` (incluindo `INT-03B` de paridade Blender↔APK)** 100% executada, verde e registrada em `REGISTRO-DEFEITOS-E-REVISOES.md` | `PROTOCOLO-PROVAS.md` | INT + DEV | Pendente |

---

## Seção K · Produção Android, APK/AAB Assinado, Compliance e Divulgação Completa no Google Play (Fase 7)

| ID | Status | Requisito de produção e lançamento | Origem | Provas | Evidência |
|---|---|---|---|---|---|
| **K01** | `[ ]` | Configurar projeto Android release: `applicationId` único, `versionCode`/`versionName`, `targetSdk` vigente (API 35/36), arquitetura 64-bit (`arm64-v8a`), R8/shrink + símbolos nativos/mapping + CI `scripts/verificar-assets-aprovados.mjs` verde | Pedido literal / Google Play | AUTO + DEV | Pendente |
| **K02** | `[ ]` | Configurar **Play Asset Delivery** (se pacote > limite base) e validar tempo/tamanho de download e instalação limpa | Google Play / `ACEITE-3D.md` | DEV | Pendente |
| **K03** | `[ ]` | Gerar e assinar com **Play App Signing** o **`.aab` de produção** e o **`.apk` release verificável** (`apksigner verify` OK), testar instalação do zero via `adb` em aparelho físico limpo | Pedido literal / `ENTREGA.md` | AUTO + DEV + VIS | Pendente |
| **K04** | `[ ]` | Publicar Política de Privacidade real e preencher **Data Safety** (Segurança de Dados) no Play Console em total coerência com o binário (0 PII indevida) | Google Play / `RITMO.md` | DOC | Pendente |
| **K05** | `[ ]` | Concluir questionário de classificação indicativa **IARC**, declaração de compras no app, declaração de anúncios e auditoria legal de 100% dos ativos/nomes/Logo (`LOGO-01A/B/C`) originais | Google Play / `futebol/PROJETO.md` | DOC | Pendente |
| **K06** | `[ ]` | Produzir **Kit de Loja 100% real** (zero render falso/promessa ausente): arte final de loja aprovada `2/2` (`LOGO-01A` ícone adaptativo `512×512` + 4 máscaras e `LOGO-01C` feature graphic `1024×500`), 4–8 capturas reais smartphone + tablet 7"/10" (várzea a final internacional), trailer real em vídeo + clipe de 5 s da Rodada A | Pedido literal / `RECEITA-CANONICA.md §7` / `PADRAO-AAA-PIKO-BLENDER-E-LOGO.md` | VIS + HUM | Pendente |
| **K07** | `[ ]` | Redigir textos ASO de loja (Título, Descrição curta, Descrição completa, Release Notes) em **PT-BR** e **EN-US** com fidelidade absoluta às funcionalidades reais | Pedido literal / `RECEITA-CANONICA.md` | DOC + HUM | Pendente |
| **K08** | `[ ]` | Executar faixas do Play Console: **Internal Testing** → **Closed Testing** (testadores reais + janela mínima exigida) → **Open Testing** → **Staged Rollout** (`5% → 20% → 50% → 100%`) | Pedido literal / Google Play | DEV + DOC | Pendente |
| **K09** | `[ ]` | Validar **Android Vitals** (crash rate e ANR abaixo dos limites do Play Console) e painel de coortes (`RECEITA-CANONICA.md §7` + `MONETIZACAO.md §6`: ativação, D1, D7, tempo sem controle, contribuição líquida, reembolsos) | `RECEITA-CANONICA.md` / `MONETIZACAO.md` | DEV + DOC | Pendente |
| **K10** | `[ ]` | Fechar **Laudo Final de Revisão (`ACEITE-3D.md §5`)** com 0 defeitos críticos abertos e aprovação expressa do responsável para publicação global | `ACEITE-3D.md §5` / `ENTREGA.md` | DOC + HUM | Pendente |
