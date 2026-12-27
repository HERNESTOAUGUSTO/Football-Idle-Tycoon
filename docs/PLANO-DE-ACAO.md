# Plano de Ação Completo · Football Idle Tycoon (Da Fase 0 ao APK/AAB de Produção no Google Play)

Este plano detalha a sequência completa de engenharia, arte 3D, áudio, UX/ritmo, QA, build assinada Android e divulgação no Google Play para entregar **Football Idle Tycoon** como **produto final de produção** — nunca maquete, nunca APK conceito e nunca placeholder — seguindo 100% da documentação canônica espelhada em [`referencia-canonica/`](../referencia-canonica/README.md).

**Regra de avanço entre fases:** nenhuma fase pode ser declarada concluída sem cumprir integralmente o [`PROTOCOLO-PROVAS.md`](PROTOCOLO-PROVAS.md) (prova documental atualizando [`CHECKLIST-PRODUCAO.md`](CHECKLIST-PRODUCAO.md), prova automatizada, prova de integração real com o código já existente e prova visual real em execução).

---

## Visão geral das 8 fases (Fase 0 a Fase 7)

| Fase | Nome | Foco central | Gate de saída obrigatório |
|---|---|---|---|
| **Fase 0** | Fundação Documental, Referência Piko e Cópia Referencial | Repositório independente, cópia integral 134 arquivos, registro e auditoria das 2 imagens Piko, pipeline 3-agentes Gate Duplo `2A+2B` + Logo `LOGO-01A/B/C`, plano e checklist | `node scripts/verificar-docs.mjs` = OK + auditoria visual do enxame de 4 subagentes concluída (`A09 [x]`) + aprovação das 3 decisões restantes (`B01, B03, B04`) |
| **Fase 1** | Núcleo Determinístico Headless e Simulação de Futebol | 8 objetos, 7 passos, física 3D da bola, passe `0→12 m`, economia `30/50/80`, liga 12 jogos, automação, persistência atômica | `INT-01, INT-02, INT-05, INT-06` + `F02, F03, F04, F05, F06` + `Q02–Q09` (headless 100% verde) |
| **Fase 2** | Pipeline 3-Agentes Blender (`Gate 0 + 2A + 2B`), Logo `LOGO-01A/B/C` e Vertical Slice da Várzea | Estúdio travado `studio_audit_piko`, Gate 0 Python, Git LFS, `manifesto-aprovacao.json`, 1 Modelador + 2 Verificadores em Revisão Duplo-Cega (`2/2`, nem 1 pixel abaixo): personagens, grama, bola/equipamentos, várzea, bairro, carros, água, nuvens 3D, chuva volumétrica 5 camadas, `LOGO-01A/B/C`, `CONJ-xxx` + áudio | `INT-03, INT-03B` + 100% assets/Logo aprovados `2/2` (`Gate 2A+2B`) + `CONJ-xxx` + `V01–V05, V07` + `F01 (várzea)` + `F07 (várzea)` + passe visual `0→12 m` + `V10 (comparação inicial Várzea + Logo para revisão humana; aprovação final na Fase 6)` |
| **Fase 3** | Interface Contextual, Gestão no Mundo, Ritmo Zero-Interrupção e Acessibilidade | 6 zonas HUD, ocultação 30 s, seleção 3D, prévia A/B, regra de entrada, telemetria local, 100%/150%, 360×800 / 800×360, PT-BR/EN | `INT-04, INT-08` + `V02, V08` + `Q01, Q10, Q11, Q13` + Protocolo 15 min de `RITMO.md` |
| **Fase 4** | Progressão Completa (4 Fases Físicas + Rede de Clubes + Final Internacional) | Liga Municipal, Circuito Nacional, Competição Internacional (todos os novos estádios/cidades/ônibus/trens/hotéis/água/clima via `Gate 0 + 2A + 2B` `2/2` + `CONJ-ESTADIOS-4-FASES`, `CONJ-VEICULOS`, `CONJ-GRAMA-VEGETACAO-AGUA-CLIMA`), Rede de clubes, cena da 1ª peneira | `INT-07` + 100% assets Fases 2–4 aprovados `2/2` (`Gate 2A+2B`) + `CONJ-xxx` + `V06` + `F01 (várzea + final internacional)` + `F07` + `Q12, Q15` |
| **Fase 5** | Monetização Ética, Google Play Billing, Migração e Robustez Offline | Catálogo cosmético fora de campo (também modelado no Blender e aprovado `2/2` em `Gate 2A+2B`, 0 impacto na simulação), Play Billing 8 estados, restauração/estorno, conflito de save | `INT-09` + cosméticos no `manifesto-aprovacao.json` + teste mesma semente com/sem cosmético + `RITMO.md §5.4` + ficha comercial completa |
| **Fase 6** | Otimização Mobile, Profiling Real e Auditoria Integral (`V01–V10`, `F01–F08`, `Q01–Q15`) | LOD hierárquico, GPU instancing, streaming de distritos, teste térmico 60 s × 3 em aparelho mínimo e pico, re-auditoria `2/2` em **ambos os presets Mínimo e Máximo no APK Android** sem degradação de pixel, sessão 15 min real | `INT-10` + `INT-03B` (Mínimo & Máximo) + `V09, Q14` + 0 defeitos críticos + laudo completo `ACEITE-3D.md §5` + aprovação humana final `V10` |
| **Fase 7** | Produção Android (APK/AAB Assinado), Compliance Google Play e Divulgação Completa | Build release assinada 64-bit, CI `scripts/verificar-assets-aprovados.mjs`, Data Safety/Privacidade/IARC, Store Listing com arte final derivada (`LOGO-01A` `512×512` + `LOGO-01C` `1024×500`) aprovada `2/2` + trailer/capturas reais, Closed/Open Testing, Rollout e Coortes | AAB aprovado no Play Console + APK verificável + CI de ativos `2/2` verde + kit de loja 100% real + painel de coortes D1/D7 |

---

## Detalhamento passo a passo por fase

### Fase 0 · Fundação Documental, Referência Piko e Cópia Referencial `[CONCLUÍDA — AGUARDANDO DECISÕES B01, B03, B04]`
1. Criar repositório independente `HERNESTOAUGUSTO/Football-Idle-Tycoon` sem interferir em `Central-Hospital-Tycoon`.
2. Espelhar byte-a-byte 100% da documentação canônica (134 arquivos) em `referencia-canonica/` com prova `diff -rq`, manifesto SHA-256 e `node referencia-canonica/idle/testar.mjs`.
3. Registrar oficialmente as **2 imagens de referência Piko** recebidas em `2026-12-27` (`palacio-1931-blender-g0740i.jpg` e `gotico-1931-refeito-blender-6iy2rd.jpg`, mantidas privadas fora do repositório público), formalizar a cobertura de **100% dos assets + Logo oficial (`LOGO-01A/B/C`)** no padrão AAA (nem um pixel inferior) e instituir o **Gate Duplo (`2A Blender glTF-fiel` + `2B Engine/APK`) operado por 3 Agentes (`1 Modelador + 2 Verificadores em Revisão Duplo-Cega 2/2`)** em [`PADRAO-AAA-PIKO-BLENDER-E-LOGO.md`](PADRAO-AAA-PIKO-BLENDER-E-LOGO.md), com auditoria visual pixel a pixel concluída por enxame de 4 subagentes ([`evidencias/fase-0/auditoria-visual-piko.md`](../evidencias/fase-0/auditoria-visual-piko.md)).
4. **Entradas restantes do responsável para destravar a Fase 1:**
   - Aprovar **engine 3D runtime** (`B01` — recomendação: **Godot 4 Mobile Vulkan/GLES3 + núcleo determinístico C#/.NET**, consumindo os `.glb` do Blender já decidido);
   - Confirmar **aparelho mínimo Android alvo e orçamento de FPS/RAM** (`B03`);
   - Confirmar **opção comercial final Google Play** (`B04` — base gratuita + cosméticos ornamentais vs demo transferível + licença única + cosméticos).

---

### Fase 1 · Infraestrutura, CI e Núcleo Determinístico Headless (`sim/` + `data/`)
**Objetivo:** provar 100% das regras de futebol, física da bola, economia, calendário, automação e persistência **antes** de acoplar qualquer renderização, criando a fonte única de verdade imutável.

1. **Setup do projeto e pipeline CI:**
   - Inicializar estrutura do projeto na engine aprovada + projeto separado para o núcleo determinístico puro (`sim/`), compilável e testável em CLI Linux + workflow GitHub Actions rodando `scripts/verificar-docs.mjs` e suíte do núcleo a cada commit.
   - Estruturar arquivos de dados validados por schema (`data/fases.json`, `competicoes.json`, `formacoes_taticas.json`, `estruturas.json`, `catalogo_cosmetico.json`) em metros e inteiros na menor unidade.
2. **Implementar os 8 objetos obrigatórios (`PROJETO.md`):** `Clube`, `Atleta`, `Partida`, `Campo`, `Bola`, `EquipeEmCampo` (11×11 = 22), `EquipeArbitragem`, `PublicoECidade`.
3. **Implementar o loop determinístico em 7 passos (`MOTOR.md` + `PROJETO.md`):**
   - PRNG determinístico com semente e cursor persistidos;
   - IA posicional 11×11 por setor/cobertura evitando perseguição em bando;
   - Passe preditivo interceptável;
   - Física 3D da bola (gravidade, quique, rotação, desaceleração, limites) + **teste contínuo de plano de gol** + validação/anulação pela arbitragem;
   - Livro imutável de eventos com ID único;
   - Pausa, substituição única preservando minutos/esquema, intervalo com troca de lado de ataque e encerramento idempotente.
4. **Implementar teste isolado obrigatório de passe (`PROJETO.md`):** `x = 0 m → 12 m` a `6 m/s`, sem atrito/curva/variação vertical; sem oposição = `2 s ± 1 passo`; com defensor em `x = 6 m` = contato em `~1 s ± 1 passo` e B não recebe posse; restauração obrigatória da física normal.
5. **Implementar economia, liga, automação e persistência atômica:**
   - Cenário `30/50/80`, liquidação de bilheteria ao encerrar rodada, transferência na data efetiva preservando passado, folha vencendo mesmo fora de casa, reserva mínima e saída de crise sem dinheiro real;
   - Liga fictícia de 4 clubes (turno e returno = 12 jogos, 6 por clube, desempate estável);
   - Automação com 6 componentes, histerese, log de motivos (inclusive quando não age) e bloqueio contra venda irreversível offline sem autorização;
   - Save atômico (`tmp` → `fsync` → `bak` → `rename`), migração em cópia, recusa segura de versão futura, retorno offline atômico com proteção contra relógio retrocedido e pausa de planejamento.
6. **Provas obrigatórias da Fase 1:**
   - Testes automatizados headless verdes para `F02, F03, F04, F05, F06`, passe `0→12 m`, `Q02–Q09`, os 6 testes de `PERSISTENCIA.md` e `INT-01, INT-02, INT-05, INT-06`.
   - Atualização documental de `CHECKLIST-PRODUCAO.md` e logs em `evidencias/fase-1/`.

---

### Fase 2 · Pipeline de 3 Agentes no Blender (`Gate 0 + 2A + 2B`), Logo 3D (`LOGO-01A/B/C`) e Vertical Slice da Várzea (Fase Física 1)
**Objetivo:** entregar o **Logo oficial 3D (`LOGO-01A/B/C`)** e a primeira cena jogável completa em 3D real no padrão AAA das 2 imagens Piko (nem um pixel inferior), com **100% dos assets modelados no Blender e aprovados `2/2` em Gate Duplo (`2A Blender glTF-fiel` + `2B Engine/APK`)**, conectados ao núcleo da Fase 1.

1. **Setup do Pipeline de 3 Agentes no Blender + Engine (`PADRAO-AAA-PIKO-BLENDER-E-LOGO.md`):**
   - Instalar e configurar **Blender** + **estúdio canônico travado (`studio_audit_piko.blend`)** e sua **cena espelho idêntica na engine mobile** (câmera 3/4 tele `35°–40°`/`yaw 45°`/`70–85 mm`, presets `#EEEDD8→#BBE4F8` e `#D8E2EC`, rig Key quente / Fill azul-celeste / Rim, sombras azul-ardósia `L≥55%`, `AgX` sincronizado).
   - Configurar **Git LFS (`.gitattributes`)** para `.blend`, `.glb`, texturas PNG e renders; implementar o **Gate 0 técnico em Python** (malha/normais/`Z=0`/UV/texel `≥512/256 px/m`/`ORM` com Baked AO/Normal OpenGL `+Y`/`≤4` bone weights/PNG lossless); implementar a geração da **Prancha Comparativa Privada** em `evidencias/privado/assets/` (gitignored) e a trava criptográfica **`evidencias/assets/manifesto-aprovacao.json` + `scripts/verificar-assets-aprovados.mjs`**.
   - Criar catálogo mestre de ativos (`AT-xxx`, `LOGO-01A/B/C`, `CONJ-xxx`) com escala em metros, contatos, estados, distância mínima de câmera, origem e licença.
   - Operar estritamente o loop em **Revisão Duplo-Cega**: **Agente 1 (Modelador Blender)** → **Gate 0 (Python)** → **Agentes 2 e 3 (Verificadores Independentes em sessões isoladas)** inspecionando **Gate 2A (Blender glTF-fiel, apenas mapas bakeados)** + **Gate 2B (Engine Mobile / APK Android)**. Em qualquer nota `abaixo` ou `0/2` / `1/2` (veto unilateral), o asset é reprovado e refeito no Blender até **aprovação unânime `2/2`** (3 reprovações consecutivas `R3` escalam para diagnóstico humano).
2. **Modelagem no Blender + Aprovação `2/2` (`Gate 2A+2B`) de 100% dos assets da Fase 1 e do Logo:**
   - **Logo oficial 3D de `Football Idle Tycoon` (`LOGO-01A/B/C`):** `LOGO-01A` (Ícone Adaptativo Android com foreground/background separados, 4 máscaras e legibilidade multiescala `24–512 px`), `LOGO-01B` (Logotipo 3D completo de abertura/título) e `LOGO-01C` (Feature Graphic `1024×500`).
   - **Grama, campo de várzea, bola e equipamentos esportivos:** superfície estilizada de alto acabamento com micro-desnível legível, trechos gastos, tufos 3D com *Normal Transfer* (up-bent), linhas legíveis, **bola com gomos/costuras em relevo real + sombra de contato dedicada sempre visível**, **traves e redes com espessura anti-serrilhado e deformação**, **bandeirinhas**, **placa de substituição do 4º árbitro**, alambrado, portão de tela articulado, banco e zona técnica.
   - **Elenco humano 3D diverso (0 T-pose, 0 boneco clonado):** 22 atletas + reservas + comissão técnica + trio de arbitragem + 4º árbitro + vendedor ambulante + torcedores + vizinhos no bairro, no cânone `1:4,2–1:5,2`, cabelos/barbas esculpidos em mechas (zero alpha-card), olhos com duplo catchlight + crescente inferior, rig verificado (`≤4` pesos), IK pé-solo sem deslize e **contato pé-bola exato**.
   - **Entorno, carros, água, nuvens 3D e volumetria de chuva em 5 camadas (3 distâncias):** casas de bairro, comércio, árvores/arbustos esculpidos em camadas, canteiros com meio-fio creme 3D arredondado, postes âmbar, bancos urbanos, carrinho do vendedor, **carros civis** e vans no padrão AAA (caixas de roda cavadas, interior visível, faróis 2 camadas, Clearcoat), **água** (leito 3D com profundidade real + shader 4 camadas), **nuvens 3D esculpidas** com SSS/paralaxe e **volumetria de chuva em 5 camadas** (precipitação 3D Near/Mid/Far, oclusão real de cobertura/teto, feixes volumétricos, `global_wetness` com respingos/secagem e vetor global de vento + leitura total em noite + chuva forte em `360×800`/`800×360`).
   - **Pranchas de Conjunto (`CONJ-xxx`):** aprovar `2/2` a coerência conjunta da cena de Várzea e do Logo antes de encerrar a fase.
3. **Integração real Núcleo → Cena 3D (`INT-03`) e Paridade Blender↔APK (`INT-03B`) + Áudio original/autorizado:**
   - Conectar o livro de eventos da Fase 1 diretamente à apresentação 3D (interpolação de posições, disparo de animações, física visual da bola sincronizada ao passo fixo, reação da torcida/árbitro, placar derivado exclusivamente dos eventos).
   - Comprovar `INT-03B` (paridade visual Blender↔Engine Mobile/APK com ASTC/ETC2, Baked AO no ORM, Normal `+Y`, MSAA, shaders híbridos de grama/água/nuvens/chuva e contact shadows sem *peter-panning*).
   - Integrar áudio espacial e ambientes originais/licenciados (apito, chute, rede, torcida de bairro, rua, chuva) com equivalentes visuais/legendas.
4. **Comparação inicial Piko (`V10`) e Provas Visuais da Fase 2:**
   - Registrar aprovação `2/2` (`Gate 2A+2B`) de cada asset, `LOGO-01A/B/C` e `CONJ-xxx` em `evidencias/assets/<codigo>/rodada-<N>/`, atualizar `evidencias/assets/manifesto-aprovacao.json` e preencher o append-only em [`REGISTRO-DEFEITOS-E-REVISOES.md`](REGISTRO-DEFEITOS-E-REVISOES.md) para **comparação inicial `V10` (Várzea + Logo)** com o responsável humano (aprovação final de `V10` ocorre na Fase 6).
   - Gravar e anexar em `evidencias/fase-2/`: abertura ao nível da calçada (5 s), partida completa da várzea (`F01` várzea), captura aproximada pé-bola do passe `0→12 m` com e sem defensor em `6 m`, giro/inspeção (`V01`), 30 s sem HUD (`V02`), ciclo de agente (`V03`), viagem completa de carro/carrinho (`V04`), cidade viva com campo fechado (`V05`), prova de ação derivada dos dados (`V07`) e capacidade de portão (`F07` várzea).

---

### Fase 3 · Interface Contextual, Gestão no Mundo, Ritmo Zero-Interrupção e Acessibilidade
**Objetivo:** construir toda a experiência de gestão dentro do mundo 3D sem transformar o jogo em dashboard, cumprindo integralmente `INTERFACE.md`, `economia-real/TELAS.md` e `economia-real/RITMO.md`.

1. **Composição de HUD em 6 zonas e Câmeras completas:**
   - Implementar os 4 modos de câmera (`Operação`, `Inspeção`, `Acompanhamento`, `Rede`) + 4 vistas de partida (`Transmissão`, `Lateral`, `Tática`, `Atleta`) com conforto, limites, telhados/paredes que cedem na inspeção e retorno exato ao cancelar.
   - Implementar HUD mínima de 6 zonas, botão/atalho de ocultar HUD por 30 s preservando seleção e placar discreto no topo esquerdo.
2. **Fluxo de seleção contextual e decisões no mundo (`INT-04`):**
   - Tocar no corredor do campo, atleta, banco, área de obra ou portão abre painel contextual recolhível na borda inferior (linha do tempo de contratos, minutos jogados, custo por posição descoberta; prévia clara de A vs B, custo, reserva mínima, compromissos e instante de entrada).
   - Implementar confirmação explícita para ações irreversíveis e opção de desfazer em ações reversíveis; bloquear duplo envio em comandos pendentes.
3. **Blindagem contra interrupções e dark patterns (`INT-08`):**
   - Fila lateral agrupada por chave `(assunto, entidade)`; crédito automático de metas sem botão de resgate obrigatório; retorno direto ao mundo com extrato recolhível.
   - Implementar a **Regra de Entrada** (`RITMO.md`): validar `(alvoInicial, revisaoInterfaceInicial)` no `pointerUp`, impedir atravessamento de clique ao fechar camadas e garantir que `X` fecha exatamente sua camada.
   - Implementar telemetria local de ritmo (6 eventos obrigatórios sem PII + cálculo correto de intervalos sobrepostos).
4. **Acessibilidade completa e internacionalização:**
   - Suporte a texto **100% e 150%**, alto contraste, símbolos além de cor, operação 100% jogável em mudo com legendas, redução de movimento de câmera independente, navegação por toque/teclado/foco sem dependência de hover, área segura Android (notch/gestos) e troca dinâmica entre **PT-BR** e **EN-US** com detalhe aberto.
5. **Provas obrigatórias da Fase 3:**
   - Executar e gravar `V08`, `Q01, Q10, Q11, Q13`, ensaios em `360×800`, `800×360` e aparelho real com texto `100%` e `150%`, e o **Protocolo de Aceite de 15 minutos** de `economia-real/RITMO.md` completo (`evidencias/fase-3/`).

---

### Fase 4 · Progressão Completa das 4 Fases Físicas, Campanha Integral e Rede de Clubes
**Objetivo:** construir e integrar **todas** as 4 fases físicas distintas (sem recolorir ou reaproveitar prédio único — `V06`) até a final internacional e o modo livre, passando **100% dos novos assets pelo Gate Duplo `2A+2B` (`2/2`)** e fechando as **Pranchas de Conjunto (`CONJ-xxx`)**.

1. **Fase Física 2 · Clube Municipal (assets aprovados `2/2` em `Gate 2A+2B`):**
   - Construir vestiários reais com interior visitável, pequena arquibancada, área dedicada da base e portões com controle de ingressos;
   - Integrar restrição operacional de revezar campo entre treino, base e jogo oficial (com prova visível de mudança de horário liberando área para a equipe seguinte) + marco de **empréstimos com data de retorno**.
2. **Fase Física 3 · Circuito Nacional (assets aprovados `2/2` em `Gate 2A+2B`):**
   - Construir estádio desenvolvido com setores separados de torcida, túneis, centro de treino dedicado, área de imprensa e via/baia de chegada do **ônibus da equipe visitante**;
   - Integrar viagens mantendo recuperação e cobertura de posições + substituição completa em cena com 4º árbitro, saída do titular, entrada do reserva e registro no relatório da partida.
3. **Fase Física 4 · Competição Internacional e Rede de Clubes Formadores (assets aprovados `2/2` em `Gate 2A+2B`):**
   - Construir grandes estádios de arquitetura própria em cidades distintas, iluminação noturna com refletores, hotéis, **trens/terminais**, praças/fontes de água, nuvens 3D/volumetria de chuva/clima variado, delegações, segurança e setores de torcida visitante;
   - Integrar calendário simultâneo local + internacional com tempo de viagem, variações climáticas e orçamento de elenco, além da **rede de clubes formadores com estilos distintos** (comprovando mudança real na decisão original do gestor);
   - Implementar encerramento verificável da campanha internacional (chegada à cidade → partida integral em 3D → comemoração → saída do público → volta à sede) + **modo livre** e temporadas recorrentes;
   - Implementar e gravar a **cena de demonstração canônica com HUD oculta**: **um atleta da primeira peneira retorna para inaugurar a nova sede**, provando que sua trajetória/identidade veio da simulação.
4. **Provas obrigatórias da Fase 4:**
   - `INT-07`, 100% dos assets das Fases 2–4 aprovados `2/2` (`Gate 2A+2B`) no `manifesto-aprovacao.json`, aprovação `2/2` de `CONJ-ESTADIOS-4-FASES`, `CONJ-VEICULOS` e `CONJ-GRAMA-VEGETACAO-AGUA-CLIMA`, `V06` completo (comparação lado a lado das 4 fases), `F01` integral (várzea + final internacional reproduzíveis por save/semente), `F07` (portões, transporte, saída pós-jogo e alteração de capacidade gerando fila no local correto), `Q12` e `Q15` (`evidencias/fase-4/`).

---

### Fase 5 · Monetização Ética, Google Play Billing Real, Migração e Robustez Offline
**Objetivo:** implementar a camada comercial opcional em estrita conformidade com `idle/MONETIZACAO.md` e políticas do Google Play, sem qualquer impacto competitivo ou interrupção.

1. **Catálogo cosmético voluntário fora de campo (aprovado `2/2` em `Gate 2A+2B`):**
   - Arquitetura ornamental de arquibancadas e identidade gráfica autoral modelada no Blender no mesmo padrão AAA Piko (registrada no `manifesto-aprovacao.json`), acessível somente no menu voluntário de personalização fora da partida, com prévia 3D em tempo real sem consumo de saldo, preço direto em moeda local, conteúdo garantido e posse clara.
2. **Integração real com Google Play Billing Library (`INT-09`):**
   - Implementar a máquina de **8 estados** (`Disponível`, `Em confirmação`, `Pendente`, `Confirmado`, `Já entregue`, `Restaurado`, `Estornado/Expirado`, `Falhou`), idempotência por chave de transação, `acknowledgePurchase`, restauração de direitos em outra instalação e substituição automática por equivalente básico em estorno preservando 100% do progresso.
   - Provar em teste automatizado + em cena que ativar/estornar qualquer cosmético produz **estado esportivo e financeiro 100% idêntico** na mesma semente.
3. **Migração de save e concorrência entre sessões:**
   - Testar migração `formato v1 → v2` em cópia com rollback seguro, recusa informativa de formato futuro desconhecido e resolução explícita de conflito entre revisões (local vs nuvem se Play Games Services estiver ativo).
   - Testar retorno offline sem rede, transação pendente em segundo plano e falha de serviço externo garantindo acesso imediato à gestão local (`RITMO.md §5.4`).
4. **Provas obrigatórias da Fase 5:**
   - Logs de licença de teste Google Play (sandbox), teste de idempotência/restauração/estorno, comparação de semente com/sem cosmético e atualização completa de `CHECKLIST-PRODUCAO.md` (`evidencias/fase-5/`).

---

### Fase 6 · Otimização Mobile, Profiling em Aparelhos Reais e QA Integral
**Objetivo:** comprovar estabilidade térmica, fluidez real e zero regressão visual/funcional em aparelhos Android físicos (alvo mínimo e pico), fechando todas as matrizes canônicas sem degradar um único pixel do piso Piko.

1. **Otimização hierárquica 3D (`PRODUCAO-3D.md §5`) e Re-Auditoria `2/2` em Presets Mínimo & Máximo:**
   - LOD progressivo por distância, GPU instancing para assentos/torcida distante/grama/chuva, redução controlada de sombras distantes e streaming de distritos preservando contabilidade/viagens em segundo plano; **nunca empobrecer mãos, bola, foco da decisão ou o padrão visual aprovado `2/2`**.
   - **Re-auditar obrigatoriamente com os 2 Agentes Verificadores (`Gate 2B / INT-03B`) em ambos os presets gráficos (`Mínimo` e `Máximo`) no APK Android real** — proibido downgrade silencioso de textura, normal, bevel, sombra de contato ou silhueta.
2. **Protocolo de medição técnica em aparelho real (`ACEITE-3D.md §4`):**
   - Aquecer o aparelho; medir **≥ 60 segundos** por condição, repetir a mesma rota/partida **3 vezes** no alvo mínimo e no pico (com HUD aberta e fechada);
   - Registrar dispositivo, resolução, qualidade gráfica, CPU simulação, CPU cena, GPU, tempo de quadro **mediano e p95**, picos, memória RAM, tempo de carregamento e população simulada;
   - Comparar resultado final da simulação entre câmera próxima, câmera distante e execução headless (divergência = falha funcional bloqueante).
3. **Bateria completa de aceite final:**
   - Executar e evidenciar **100%** de: `F01–F08`, `Q01–Q15`, `V01–V10` (incluindo revisão Piko final aprovada pelo responsável artístico), **Sessão de Fluidez de 15 minutos** com jogadores reais (`QUALIDADE.md` + `RITMO.md`) e **INT-01 a INT-10 (incluindo `INT-03B`)**.
   - Zerar 100% dos defeitos críticos/bloqueantes em `REGISTRO-DEFEITOS-E-REVISOES.md` e preencher integralmente o **Modelo de Conclusão de Revisão (`ACEITE-3D.md §5`)** com veredito humano `aprovado pelo responsável`.

---

### Fase 7 · Build de Produção Android (APK/AAB Assinado), Compliance Google Play e Divulgação Completa
**Objetivo:** empacotar, assinar, submeter, validar em testes reais do Google Play Console e lançar com kit completo de divulgação 100% fiel ao jogo real e à identidade `LOGO-01A/B/C` aprovada `2/2`.

1. **Engenharia de release Android e CI de Integridade de Ativos:**
   - Exigir aprovação obrigatória no CI de `node scripts/verificar-docs.mjs` e **`node scripts/verificar-assets-aprovados.mjs`** contra `evidencias/assets/manifesto-aprovacao.json` (bloqueio duro contra qualquer asset, textura, cosmético ou Logo sem aprovação `2/2` em `Gate 2A+2B` ou com SHA-256 divergente).
   - Configurar `applicationId` único, `versionCode` / `versionName`, `minSdk` conforme alvo aprovado, `targetSdk` no nível vigente exigido pelo Google Play (API 35/36), suporte obrigatório 64-bit (`arm64-v8a`), otimização/minificação R8 + símbolos de depuração nativos e mapping para Play Console / Android Vitals;
   - Configurar **Play Asset Delivery** (install-time / fast-follow) se o pacote exceder o limite base de download do Google Play;
   - Gerar e assinar com keystore segura de produção (via **Play App Signing**):
     - **`.aab` (Android App Bundle)** oficial para envio ao Google Play Console;
     - **`.apk` release assinada** (universal ou `arm64-v8a`) verificada via `apksigner verify` e instalada do zero via `adb install` em aparelho físico limpo (`ENTREGA.md` etapa 7).
2. **Compliance obrigatório Google Play:**
   - Página pública de Política de Privacidade real (alinhada à coleta mínima/pseudônima sem PII);
   - Formulário **Data Safety** (Segurança de Dados) consistente com o comportamento real do binário;
   - Classificação indicativa **IARC**;
   - Declaração correta de **Compras no App** e ausência de anúncios impostos;
   - Auditoria final de PI: 100% nomes, escudos, uniformes, modelos, texturas, fontes, áudios e Logo 3D (`LOGO-01A/B/C`) originais ou com licença arquivada.
3. **Kit completo de divulgação e Google Play Store Listing (100% baseado em execução real e arte final aprovada `2/2`):**
   - **Ícone adaptativo final (`LOGO-01A`, `512×512 PNG` + 4 máscaras Android) e Feature Graphic final (`LOGO-01C`, `1024×500`)** derivados do Blender e **aprovados `2/2` em sua arte final de loja** + capturas reais da build de produção para smartphones e tablets 7"/10" (mostrando várzea, tática em campo, substituição, estádio nacional, final internacional, clima/cidade e gestão sem poluição);
   - Vídeo/Trailer oficial de gameplay gravado diretamente do jogo real + **clipe de 5 s da Rodada A** (`RECEITA-CANONICA.md §7`) validado para compreensão espontânea;
   - Textos de loja (Título, Descrição curta ≤ 80 caracteres, Descrição completa, Notas de versão) em **PT-BR** e **EN-US** sem prometer recursos ausentes e declarando competições originais fictícias.
4. **Lançamento faseado e validação por coortes (`RECEITA-CANONICA.md §7` + `MONETIZACAO.md §6`):**
   - **Internal Testing** → **Closed Testing** (atendendo exigência vigente de testadores/14 dias para contas pessoais no Play Console quando aplicável) → **Open Testing** → **Production Staged Rollout** (`5% → 20% → 50% → 100%`);
   - Monitorar Android Vitals (crash rate e ANR abaixo dos limites de comportamento incorreto do Google Play) + métricas de coorte separadas (ativação na 1ª decisão, D1 24–48 h, D7 168–192 h, indicação única 7 d, conversão, ARPPU líquido, ARPDAU, CAC de mídia paga separado de orgânico, contribuição líquida e taxa de reembolso).
