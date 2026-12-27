# Arquitetura e Especificação Técnica · Football Idle Tycoon

Este documento traduz **100% da documentação canônica referencial** (em `referencia-canonica/`) em arquitetura de engenharia de produção para **Android / Google Play**, sem omissões, sem placeholders e sem reinterpretações.

---

## 1. Princípio arquitetural fundamental (`MOTOR.md`)

> *"A mesma operação deve produzir o mesmo saldo, fila, trajetória lógica e resultado esportivo com a câmera longe, perto ou ausente, dadas as mesmas entradas e decisões nos mesmos instantes."*

Para garantir esse invariante em produção Android, o sistema é estritamente separado em **quatro camadas desacopladas com direção única de dependência**:

```text
[1. Dados do Tema (JSON/Schemas)]
              │
              ▼
[2. Núcleo de Simulação Determinística Headless] ◄───► [4. Persistência Atômica & Serviços]
              │ (somente estado confirmado + eventos com ID único)
              ▼
[3. Apresentação 3D AAA, Animação, Câmera, Áudio e HUD Contextual]
              │ (somente comandos validados com ID e revisão esperada)
              └───────────────────────────► [2. Núcleo]
```

**Proibições arquiteturais absolutas:**
- A camada 3 (Apresentação/Animação/UI) **NUNCA** altera saldo, placar, classificação, posse definitiva de bola, disponibilidade de atleta ou concessão de prêmio.
- A camada 2 (Simulação) **NUNCA** lê FPS, delta-time variável de renderização, estado de frustum/câmera, LOD ou callbacks de fim de animação para decidir eventos.
- A camada 4 (Persistência/Billing) **NUNCA** grava saldo antes de registrar o evento que o gerou, e nunca armazena dados sensíveis (cartão, senha, PII) no save nem na telemetria.

---

## 2. Camada 1 · Dados do Tema (`data/`)

Todos os parâmetros de jogo são dados versionados, originais e validados por schema no boot e em testes automatizados:

- **Unidades físicas:** **metros** (`m`), segundos (`s`), quilogramas (`kg`), radianos (`rad`). Conversão para escala da engine feita **exatamente uma vez** na borda de importação (`PRODUCAO-3D.md`, `PROJETO.md`).
- **Unidades monetárias:** **inteiros na menor unidade** (ex.: moedas inteiras ou centavos inteiros; formatação apenas na camada de exibição — `ECONOMIA.md`).
- **Originalidade jurídica e editorial:** 100% dos clubes, ligas (local de 4 clubes, municipal, nacional, internacional), atletas, escudos, uniformes, estádios e regulamentos são **originais e fictícios** (`PROJETO.md`), eliminando risco de remoção por propriedade intelectual no Google Play.
- **Conjuntos de dados obrigatórios:**
  - `fases.json` — definição das 4 fases físicas (`varzea`, `liga_municipal`, `circuito_nacional`, `competicao_internacional`) e da rede de clubes formadores;
  - `competicoes.json` — formatos fictícios, regras de desempate estável, pontos, premiação/bilheteria e calendários;
  - `formacoes_taticas.json` — esquemas 11×11, zonas de cobertura por setor, altura de linhas e instruções válidas (incluindo recuo/avanço de ponta por corredor);
  - `estruturas.json` — custos, tempos de obra, capacidades de portões/arquibancadas/centro de treino/vestiário e custos fixos;
  - `catalogo_cosmetico.json` — ornamentação fora de campo vinculada a SKUs Google Play Billing (0 campos de impacto esportivo/financeiro).

---

## 3. Camada 2 · Núcleo de Simulação Determinística Headless (`sim/`)

### 3.1 Os 8 objetos de domínio obrigatórios (`futebol/PROJETO.md`)

1. **`Clube`:** `id`, nome/identidade autoral, `caixaMenorUnidade`, `reservaProtegida`, `compromissos`, `tetoSalarialRodada`, `folhaComprometida`, `contratos[]`, `estruturas[]`, `comissaoTecnica[]`, `politicasAutomacao[]`, `registrosCompeticao[]`, `redeClubesFormadores[]`.
2. **`Atleta`:** `id` persistente, nome original, origem (`base`/`contratado`/`emprestado`), `posicaoPrincipal`, `posicoesSecundarias`, atributos (aceleração, velocidade máxima, giro, passe, controle, marcação, finalização, goleiro), `disponibilidade` (`disponivel`/`em_campo`/`substituido`/`lesionado`/`transferido`/`emprestado`), `condicao`, `fadiga`, `contrato`, `historicoRodadas[]`, `minutosJogados`, `atividadeAtualId` (invariante: no máximo 1 atividade simultânea por horário).
3. **`Partida`:** `id`, `competicaoId`, `rodada`, `localId`, `mandanteId`, `visitanteId`, `regulamento`, `dataCalendario`, `relogioJogoS`, `periodo` (`pre_jogo`/`primeiro_tempo`/`intervalo`/`segundo_tempo`/`encerrada`), `placar`, `semente`, `cursorRng`, `instrucoesAtivas[]`, `substituicoesRestantes`, `eventosConfirmados[]`.
4. **`Campo`:** dimensões em metros (padrão oficial configurável por fase: ex. várzea compacta coerente até estádio internacional `105 m × 68 m`), orientação de ataque por período, planos geométricos exatos dos 2 gols (traves, travessão, linha de gol), grande/pequena área, marca de escanteio/lateral/pênalti, propriedades de superfície (atrito, quique, micro-desnível na várzea), zona técnica, banco, portões e grafos de circulação **estritamente separados** para atletas e público.
5. **`Bola`:** `posicao3D (x, y, z)` em metros, `velocidade3D (vx, vy, vz)` em m/s, `rotacao3D (wx, wy, wz)`, `estado` (`em_jogo`/`fora_lateral`/`fora_fundo`/`gol_candidato`/`reinicio`), `ultimoToqueAtletaId`, `origemJogada`, `posse` (`controlada(atletaId)`/`contestada`/`livre`), `responsavelReinicioId`.
6. **`EquipeEmCampo`:** `formacao`, zonas de cobertura por atleta, altura das linhas, objetivo tático, **11 titulares (incluindo 1 goleiro)** + banco de reservas elegíveis (total inicial **22 atletas em campo** antes de possíveis expulsões).
7. **`EquipeArbitragem`:** árbitro central, 2 assistentes de linha, 4º árbitro (posições reais no campo/lateral e gestos). Avalia eventos gerados pelo modelo físico: bola fora, faltas, impedimento (quando previsto no regulamento), substituições e validação/anulação de candidatos a gol.
8. **`PublicoECidade`:** setores/arquibancadas/alambrado com capacidade real, portões com vazão configurável (`F07`), filas físicas, torcida mandante/visitante/neutros, agentes do entorno (vendedor com carrinho, moradores, passantes) e veículos com origem/destino (a pé na várzea → ônibus de delegações → trens/hotéis na fase internacional).

### 3.2 Loop de execução e ordem estrita em cada instante (`MOTOR.md` + `PROJETO.md`)

- **Passo fixo da partida (`dt` fixo, ex.: `1/60 s`):**
  1. **Inicialização da partida:** validar elegibilidade (11 titulares com 1 goleiro, sem atleta duplicado), travar semente + relógio `0`, reservar o campo `[inicio, fim)` e posicionar os 22 atletas, arbitragem, bancos e público.
  2. **Leitura de comandos/instruções válidos:** aplicar comandos agendados para o instante por ordem de sequência (`receber(comando)` idempotente por ID e revisão). Uma mudança tática entra na próxima oportunidade válida e **nunca** altera lance já confirmado.
  3. **IA posicional e movimento (sem perseguição em bando):** para cada atleta, calcular alvo por função, setor de cobertura, distância à bola, linha defensiva/ofensiva e adversários próximos. Aplicar aceleração, velocidade angular (giro) e velocidade linear respeitando limites físicos e fadiga do atleta.
  4. **Decisão de posse e passe preditivo:** atleta com posse escolhe passe, condução, cruzamento ou finalização. Para passe, calcula posição futura do companheiro e avalia risco de interceptação; o passe lança a bola fisicamente e **nunca** teleporta posse ao destino se outro atleta interceptar antes.
  5. **Física contínua da bola e plano de gol:** integrar gravidade, arrasto/atrito do piso, efeito Magnus/rotação, quique com perda de energia e colisões com traves/redes/atletas. Executar **teste contínuo de segmento (`P(t-dt) → P(t)`) contra o plano do gol** para impedir túnel em chutes rápidos. Gerar `CANDIDATO_GOL` → arbitragem valida ou anula → se anulado, grava `GOL_ANULADO` (preservando lance no histórico, placar `+0`).
  6. **Livro imutável de eventos (fonte única de verdade):** cada fato relevante recebe `eventoId` monotônico, `instanteS`, tipo e payload. Placar, estatísticas, reinícios, reações de torcida/banco/arbitragem e narração leem **o mesmo evento**.
  7. **Pausa, substituições, intervalo e encerramento:** na pausa, o relógio de simulação congela e o gestor pode inspecionar áreas e preparar comandos; substituição autorizada retira o titular e libera o reserva **uma única vez** com 4º árbitro na lateral; intervalo inverte sentido de ataque; ao término, consolida resultado **exatamente uma vez** na classificação, histórico, fadiga e bilheteria.
- **Modo isolado de calibração física do passe (`PROJETO.md`):** flag dedicada exclusivamente para suíte de teste automatizado e inspeção visual que orienta eixo `A (x = 0 m) → B (x = 12 m)`, lança bola a `6 m/s` com atrito/curva/variação vertical desligados, valida chegada em `2,0 s ± 1 passo` sem defensor e primeiro contato em `1,0 s ± 1 passo` com defensor em `x = 6 m` (sem posse automática para B), restaurando obrigatoriamente a física completa para o jogo.

### 3.3 Contabilidade, calendário, automação e exceções (`ECONOMIA.md` + `MODELOS.md` + `PROGRESSAO.md`)

- **Estados do modelo `Calendário e temporada`:** `INSCRICAO → PREPARACAO → EVENTO_SIMULADO → RESULTADO → DESCANSO`.
- **Regras de liquidação:** bilheteria no fechamento homologado da rodada; transferências na data efetiva (retirando atleta da escala e do custo futuro sem alterar rodadas passadas); folha salarial liquidada no vencimento mesmo fora de casa; desempate estável determinístico (pontos → vitórias → saldo de gols → gols pró → confronto direto → ID estável).
- **Lotes e prévias:** `saldoLivre = max(0, caixa − compromissos − reservaProtegida)`; compra em lote soma preços reais na transição de faixa; retorno simples só é exibido positivo quando delta operacional `> 0`; tempo para pagar usa falta atual ÷ entrada líquida disponível.
- **Falhas com recuperação segura:** 2 compras disputando o mesmo saldo (1ª aceita, 2ª reavaliada com motivo); escala inválida bloqueia só o início automático da partida afetada; crise de caixa oferece recuperação sem dinheiro real (enxugar folha, promover base, empréstimo/venda, suspender obra); proteção contra cadeia infinita de eventos no mesmo instante.

---

## 4. Camada 3 · Apresentação 3D AAA, Piko, Câmera, Áudio e HUD (`DIRECAO-3D.md`, `PRODUCAO-3D.md`, `INTERFACE.md`)

### 4.1 Pipeline de arte 3D e governança de ativos
- **Catálogo de ativos antes da produção (`PRODUCAO-3D.md §1`):** cada ativo possui código único (`AT-xxx`), função de jogo, referência em metros, área de contato, estados/animações, distância mínima de câmera, responsável, origem e licença/direito de uso, preservando arquivos editáveis (`.blend`/fonte) + glTF 2.0/recursos importados + preset de importação.
- **Critérios de modelagem e materiais:**
  - Silhueta validada **sem textura contra fundo neutro em 3 ângulos**.
  - Zero faces duplicadas, normais corrigidas, espessura real, pivôs e colisores conferidos com referência humana em pé/sentada/passando por portas.
  - PBR consistente (cor, rugosidade, metalicidade, transparência e variação de superfície): grama/terra batida, couro/sintético, tecido, metal, vidro, asfalto e concreto coerentes sob a mesma luz, sem brilho plástico uniforme e sem sombras pintadas contraditórias.
  - **História física do lugar:** marcas de uso na várzea e marcas de ampliação progressiva nas arquibancadas.
  - **Iluminação:** leitura clara de volumes em **dia, tarde, noite (refletores), contraluz e interiores (vestiário/túnel)** com sombras de contato reais.
- **Personagens, rig, animações e multidões:**
  - Variedade coerente de silhuetas, alturas, tons de pele, uniformes, acessórios e posturas por função (atleta, goleiro, árbitro, técnico, vendedor, torcedor).
  - Rig completo com verificação de ombro, cotovelo, joelho, quadril e calçado em aproximação; **IK de pé no solo** e **alinhamento pé-bola no instante exato do toque**; passada sincronizada à velocidade (zero pés deslizando); cabeça e olhar antecipando passe/interação.
  - Multidões com identidade separada de LOD: torcidas próximas com geometria, variedade e reações síncronas aos eventos (gol, quase-gol, falta, substituição); arquibancadas/assentos e torcida distante usando **GPU instancing** (`MultiMesh`/equivalente) sem empobrecer mãos, bola ou atletas em foco.
  - **Gate de rejeição:** proibida aprovação final com caixas provisórias, humanos em T-pose/A-pose, sinalização ilegível, iluminação de teste ou ativos sem origem/licença comprovada.
- **Piso Piko (`REFERENCIA-PIKO.md`):** aguarda imagem oficial do responsável. Ao recebê-la: registrar privadamente (sem publicar imagem de terceiros em repo público sem autorização), analisar acabamento sem copiar identidade, produzir ativo autoral comparável e preencher as 5 dimensões (`Forma e escala`, `Construção`, `Materiais`, `Acabamento`, `Coerência da cena`).

### 4.2 Três distâncias vivas e ciclo diário
1. **Área jogável:** gramado, bancos, vestiários, zona técnica, centro de treino, portões e bilheteria.
2. **Entorno imediato:** calçadas, casas/comércio, carrinho do vendedor, pontos de embarque, baia do ônibus visitante, fluxos que entram e fluxos que apenas passam.
3. **Bairro / região / horizonte:** vias conectadas, tráfego distante, trens/terminais/hotéis nas fases avançadas, silhueta urbana e transições climáticas/horárias sem cortes secos e sem apagar agentes na frente da câmera.

### 4.3 Câmera e interface contextual
- **Modos de câmera obrigatórios (`DIRECAO-3D.md §4` + `PROJETO.md`):**
  - *Na partida:* Transmissão (padrão), Lateral, Visão Tática e Acompanhamento de Atleta/Jogada (cancelar retorna à posição/orientação/seleção anteriores).
  - *No clube/rede:* Operação (entrada + recurso + saída visíveis), Inspeção próxima (paredes/telhados cedem previsivelmente sem cortar cabeças nem atravessar corpos), Rede (passar entre sede, centro de treino, arenas visitantes e clubes formadores preservando relógio e seleção).
  - *Conforto:* câmera estável, redução de movimento, sensibilidade, pausa, recentralização; nunca forçar movimento obrigatório de câmera a cada compra nem mover alvo entre toque e soltar.
- **HUD de 6 zonas + Ocultação 30 s (`INTERFACE.md`, `RITMO.md`):**
  - Ocultação completa de HUD por 1 toque/atalho com recuperação garantida sem perder alvo (`V02`).
  - **Regra de entrada anti-dark-pattern:** toda ação valida `(alvoInicial, revisaoInterfaceInicial)` no `pointerUp`; cliques que fecham camadas nunca atravessam para controles inferiores; `X` fecha exatamente sua camada e nunca redireciona para loja.
  - **Avisos agrupados por chave `(assunto, entidade)`** na borda lateral; metas creditadas automaticamente sem exigir toque durante animação; lista longa testada com texto a **150%**.
- **Áudio original/autorizado + acessibilidade (`ENTREGA.md`, `QUALIDADE.md`, `INTERFACE.md`):**
  - Apito, toque de bola, rede, reações de torcida proporcionais à fase (várzea íntima → grande arena), ambiente urbano/trânsito e feedback tátil/sonoro discreto de UI — **100% original ou com licença documentada**, acompanhado de **legendas e equivalentes visuais** para jogar perfeitamente em mudo (`Q13`).

---

## 5. Camada 4 · Persistência Atômica, Telemetria de Ritmo e Serviços Google Play

- **Persistência atômica local (`PERSISTENCIA.md`):**
  - Snapshot validado ao término do instante (IDs únicos, ausência de ocupação duplicada, números finitos, reconciliação fechada).
  - Escrita em `save.v1.tmp` → `fsync` → cópia de backup da revisão anterior `save.v1.bak` → substituição atômica para `save.v1.json` (ou transação SQLite/equivalente). Falha preserva revisão anterior e exibe aviso persistente com opção de tentar novamente (nunca reseta para mundo vazio).
  - Migração versionada em cópia com verificação antes de substituir; recusa segura de formato futuro desconhecido preservando o arquivo original.
  - Resolução de conflito entre revisões (ex.: nuvem vs local via Play Games Services opcional) mantendo ambas para escolha explícita quando divergirem.
- **Telemetria local de ritmo (`economia-real/RITMO.md §4`):**
  - Grava localmente em sessões de teste os 6 eventos obrigatórios (`tarefa_iniciada`, `camada_aberta`, `camada_fechada`, `controle_recuperado`, `tarefa_concluida`, `tempo_sem_decisao`) com relógio real e simulado, calculando bloqueio visual, recuperação e interrupção total **sem somar intervalos sobrepostos duas vezes**. Zero PII (nunca registra nome, e-mail, texto livre ou área de transferência).
- **Google Play Billing & Compliance (`idle/MONETIZACAO.md §5`):**
  - Integração real com **Google Play Billing Library** (versão vigente exigida pelo Google Play) implementando a máquina de **8 estados** (`Disponível`, `Em confirmação`, `Pendente`, `Confirmado`, `Já entregue`, `Restaurado`, `Estornado/Expirado`, `Falhou`), verificação idempotente por `purchaseToken`/`orderId`, `acknowledgePurchase` correto, restauração de compras em novas instalações e degradação segura para cosmético básico em caso de estorno.

---

## 6. Análise de Stack 3D e Decisões em Aberto para o Responsável

### 6.1 Ambiente atual observado nesta VM `[OBSERVADO]`
- Instalado hoje na VM: Android SDK (`platforms/android-34`, `android-35`, `android-36`; `build-tools/33.0.2`, `34.0.0`, `35.0.0`; `platform-tools/adb`, `cmdline-tools`), OpenJDK 21, Gradle, Flutter 3.50.0 / Dart 3.14.0, Node.js 22.23.5, Python 3.12.16.
- Não instalados hoje na VM (em conformidade com `ENTREGA.md`: *"Se a tarefa for apenas documental, não instalar ferramentas de criação do jogo"*): Godot 4, Unity, Unreal Engine, Blender, Android NDK.

### 6.2 Comparação técnica de Engines 3D para APK/AAB de produção Android `[PROPOSTO]`

| Critério | **Opção A · Godot 4 (Mobile Vulkan/GLES3 + C# / C++ GDExtension)** *(Recomendada)* | **Opção B · Unity (URP Mobile + C#)** | **Opção C · Nativo Android (Kotlin/C++ + Filament + Jolt)** |
|---|---|---|---|
| **Fidelidade 3D AAA mobile** | PBR completo, glTF 2.0 nativo, esqueleto/IK, `MultiMesh` instancing, LOD, sombras dinâmicas, ciclos de luz | PBR URP maduro, amplo ecossistema de shaders/animação mobile | PBR Filament excelente, mas sem editor de cenas/animação/navmesh integrado |
| **Núcleo headless determinístico** | Núcleo C#/.NET (ou C++) 100% isolado e testável por CLI sem engine gráfica | Núcleo C# puro isolado testável por `dotnet test` | Núcleo C++/Kotlin testável por JUnit/GoogleTest |
| **Build Android APK/AAB em Linux CI** | Exportação nativa headless em Linux com Android SDK + Gradle já presentes na VM; 100% open-source (MIT), zero royalties ou ativação de licença | Exige conta/ativação de licença Unity e imagem pesada em ambiente headless | Compila direto com Gradle/NDK, porém esforço de engenharia de engine multiplica prazo e risco visual |
| **Google Play Billing & Plugins** | Plugins Android Gradle nativos (Play Billing v7+, Play Games Services, Play Asset Delivery) | SDKs oficiais Google Play para Unity | Integração direta Kotlin/Java |
| **Pipeline de ativos 3D** | Blender → glTF 2.0 (`.glb`) direto e auditável em texto/Git | Blender → FBX/glTF | Blender → glTF com tooling customizado |

### 6.3 Quatro decisões de entrada necessárias do responsável antes da Fase 1 `[DECISÃO PENDENTE]`
1. **Engine 3D:** aprovar **Opção A (Godot 4 + núcleo determinístico C#/.NET + Blender glTF)** ou indicar preferência por outra stack (ex.: Unity ou Filament nativo).
2. **Imagem de referência Piko (`REFERENCIA-PIKO.md`):** fornecer a imagem escolhida como piso mínimo de modelagem (e confirmar se permanece privada fora do repositório público). Sem ela, o desenvolvimento técnico pode começar, mas `V10` permanecerá explicitamente `pendente de referência`.
3. **Aparelho mínimo alvo Android e orçamento de desempenho (`ACEITE-3D.md §4`):** confirmar o perfil mínimo de hardware alvo (ex.: intermediário Android ARM64 com 4 GB RAM, Android 10+ / API 29+, alvo `30 fps` estável [p95 ≤ 33,33 ms] no mínimo e `60 fps` [p95 ≤ 16,67 ms] em aparelhos intermediários-alto/topo).
4. **Modelo comercial final para Google Play (`idle/MONETIZACAO.md`):** confirmar entre **(a)** Jogo gratuito completo com cosméticos ornamentais opcionais fora de campo (0 paywall, 0 anúncios impostos) ou **(b)** Demonstração jogável transferível + licença única do jogo completo + cosméticos opcionais.
