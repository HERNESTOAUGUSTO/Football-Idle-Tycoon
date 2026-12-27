# Governança obrigatória para agentes · Football Idle Tycoon

Este repositório hospeda o projeto original **Football Idle Tycoon** (Tema `10 · Clube de futebol — Da Várzea à Diretoria`), construído do zero em estrita conformidade com 100% da documentação canônica referencial espelhada localmente em [`referencia-canonica/`](referencia-canonica/README.md).

Este repositório **não depende** de `Central-Hospital-Tycoon`. Toda consulta normativa deve ser feita na cópia local congelada em `referencia-canonica/` e na especificação viva deste projeto em `docs/`.

---

## 1. Regras inegociáveis

1. **Zero reinterpretação e zero seleção parcial ("cherry-picking").** Todo requisito dos documentos canônicos em `referencia-canonica/` aplicável a jogos da biblioteca e ao Tema `10` (Futebol) é obrigatório. Nenhuma IA pode omitir, suavizar, reinterpretar ou substituir requisitos por conveniência técnica.
2. **Proibição de alucinação, meia-entrega e placeholder na entrega final.** Nunca entregar maquete, APK conceito, cubo/caixa provisória, humano em pose padrão, sinalização ilegível, iluminação de teste ou ativo de origem desconhecida como entrega final (`referencia-canonica/idle/PRODUCAO-3D.md`). Se algo ainda estiver pendente ou provisório durante uma etapa intermediária, rotular explicitamente como pendência.
3. **100% 3D vivo com qualidade AAA, padrão Piko (recebido em `2026-12-27`, tolerância zero — nem um pixel inferior) e pipeline obrigatório de 3 agentes no Blender (`Gate 2A + Gate 2B`).**
   - Ler obrigatoriamente [`docs/PADRAO-AAA-PIKO-BLENDER-E-LOGO.md`](docs/PADRAO-AAA-PIKO-BLENDER-E-LOGO.md), [`referencia-canonica/idle/DIRECAO-3D.md`](referencia-canonica/idle/DIRECAO-3D.md), [`referencia-canonica/idle/REFERENCIA-PIKO.md`](referencia-canonica/idle/REFERENCIA-PIKO.md), [`referencia-canonica/idle/ACEITE-3D.md`](referencia-canonica/idle/ACEITE-3D.md) e [`referencia-canonica/idle/PRODUCAO-3D.md`](referencia-canonica/idle/PRODUCAO-3D.md).
   - **100% dos assets** de `Football Idle Tycoon` — personagens, campo/grama, estádios/cidade, veículos/carros/ônibus/trens, água, nuvens 3D, volumetria de chuva/clima, bola/props, cosméticos opcionais e o **Logo oficial 3D do jogo (`LOGO-01A/B/C`)** — devem ser modelados no **Blender** no padrão AAA das 2 imagens Piko enviadas pelo responsável (`palacio-1931-blender-g0740i.jpg` e `gotico-1931-refeito-blender-6iy2rd.jpg`, mantidas privadas fora do repositório público salvo autorização explícita). **Não pode ser um pixel inferior à qualidade dessas imagens**, tanto no Blender (`Gate 2A`) quanto na Engine Mobile / APK Android (`Gate 2B`, presets Mínimo e Máximo).
   - **Gate obrigatório de 3 agentes no Blender (Revisão Duplo-Cega + aprovação unânime `2/2`):** **1 Agente Modelador no Blender** cria/refaz cada asset (passando pelo Gate 0 técnico) e **2 Agentes Verificadores de Qualidade Independentes** auditam às cegas, em sessões isoladas, **todas as 5 dimensões Piko** + critérios técnicos em `Gate 2A` e `Gate 2B` (além de Pranchas de Conjunto `CONJ-xxx`). Qualquer voto de reprovação (`0/2` ou `1/2`, veto unilateral, ou qualquer dimensão `abaixo`/`sem evidência`) resulta em **reprovação formal pelo Gate Conjunto**, mantendo os votos independentes e devolvendo o asset para refação no Blender até aprovação unânime `2/2` + registro criptográfico em `manifesto-aprovacao.json` + aprovação humana final (`V10`).
   - Partidas completas de futebol em 3D desde o campo de várzea até os grandes estádios em competições internacionais (`referencia-canonica/idle/temas/futebol/PROJETO.md`).
   - Proibido substituir partida ou gestão por dashboard, mural de cards, planilha, placar textual ou vídeo pré-renderizado.
   - **Nunca** alegar equivalência ou aprovação de **Piko** ou **AAA** sem comparação executável de cada ativo autoral (`Gate 2A + 2B`), aprovação `2/2` dos verificadores e aprovação humana registrada.
4. **Separação de escopo com o estudo hospitalar histórico.** Os arquivos históricos do estudo de campo encerrado de hospital em `referencia-canonica/` (`DIARIO.md`, `RELATORIO.md`, `RETOMADA.md`, `SIMULACAO.md`, `MONETIZACAO.md`, `fluxo-nova-york.csv`, `idle/temas/hospital/`) existem exclusivamente como evidência histórica preservada da biblioteca canônica (`referencia-canonica/AGENTS.md`). Seus preços e regras hospitalares específicas **não** são especificações de `Football Idle Tycoon`.
5. **Economia da partida × monetização × zero dark patterns.**
   - Separar rigorosamente caixa fictício, recursos físicos, moeda virtual opcional, dinheiro real e receita de publicidade (`referencia-canonica/idle/MONETIZACAO.md`).
   - Zero minigames alheios à gestão, zero comandos de reflexo, zero anúncios impostos ou jogáveis, zero paywalls, zero bloqueios de progresso por compra.
   - Fechar uma camada **nunca** confirma compra nem redireciona para loja; crédito de metas é automático e idempotente; foco, seleção, câmera, rolagem e edição em curso são sempre preservados (`referencia-canonica/economia-real/RITMO.md`).
6. **Separação estrita de diretórios.**
   - `referencia-canonica/` — espelho congelado (somente leitura; nunca alterar sem instrução explícita do responsável).
   - `docs/` — documentação base, ficha preenchida, padrão AAA Piko/Blender/Logo, arquitetura, protocolo de provas, plano de ação, checklist mestre e registros de revisão/defeitos.
   - `evidencias/` — provas versionadas por marco (logs de testes, matrizes de integração, aprovações `2/2` de assets em `evidencias/assets/` + `manifesto-aprovacao.json`, capturas de tela, vídeos, medições de desempenho). `privado/` e `evidencias/privado/` ficam fora do Git público (`.gitignore`).
   - `scripts/` — verificadores automatizados de integridade documental, de ativos aprovados e de integração.
   - Código de produção do jogo (a ser criado em pasta própria separada da biblioteca, após aprovação da engine runtime pelo responsável).

---

## 2. Regra absoluta de prova (proibido "achar que fez")

Nenhuma tarefa, código, cena 3D, asset, Logo, tela ou integração pode ser marcada como concluída (`[x]`) em [`docs/CHECKLIST-PRODUCAO.md`](docs/CHECKLIST-PRODUCAO.md) sem atender integralmente ao [`docs/PROTOCOLO-PROVAS.md`](docs/PROTOCOLO-PROVAS.md):

1. **Classificação epistêmica explícita** em todo relato: `[OBSERVADO]`, `[DECIDIDO]`, `[PROPOSTO]` ou `[TESTADO]`.
2. **Prova documental:** atualizar [`docs/CHECKLIST-PRODUCAO.md`](docs/CHECKLIST-PRODUCAO.md) com estado real, arquivos tocados, comando executado e referência da evidência.
3. **Prova automatizada / numérica:** executar os testes reais (headless, determinismo, idempotência, economia, persistência) e registrar saída real.
4. **Prova de integração real:** comprovar em teste e em execução que todo código novo criado está efetivamente integrado, invocado e reconciliado com o código já existente do projeto `Football Idle Tycoon` (zero código órfão, zero mock mascarando integração).
5. **Prova visual real e aprovação `2/2` (`Gate 2A + Gate 2B`):** anexar pacote de aprovação `2/2` (Blender + Paridade Engine Mobile/APK) de cada asset/Logo/conjunto + evidências geradas pela versão executável real (HUD ligada e oculta por 30 s, inspeção próxima, fases inicial e avançada, resoluções e texto 100%/150%) acompanhadas do laudo `V01–V10`, `F01–F08`, `Q01–Q15` e protocolo de 15 min de `RITMO.md`.

---

## 3. Leituras obrigatórias antes de qualquer ação

1. [`README.md`](README.md) — visão geral e estado atual verificado do projeto.
2. [`docs/PADRAO-AAA-PIKO-BLENDER-E-LOGO.md`](docs/PADRAO-AAA-PIKO-BLENDER-E-LOGO.md) — referência Piko oficial, especificações técnicas AAA para 100% dos assets + Logo e Gate Duplo `2A+2B` de 3 agentes (`2/2`).
3. [`docs/FICHA-FOOTBALL-IDLE-TYCOON.md`](docs/FICHA-FOOTBALL-IDLE-TYCOON.md) — especificação completa do jogo (Tema 10).
4. [`docs/ARQUITETURA-E-ESPECIFICACAO-TECNICA.md`](docs/ARQUITETURA-E-ESPECIFICACAO-TECNICA.md) — contrato de arquitetura, simulação, 3D, persistência e Google Play.
5. [`docs/PROTOCOLO-PROVAS.md`](docs/PROTOCOLO-PROVAS.md) — regras de evidência, integração e critérios eliminatórios.
6. [`docs/PLANO-DE-ACAO.md`](docs/PLANO-DE-ACAO.md) — fases de execução da Fase 0 à publicação no Google Play.
7. [`docs/CHECKLIST-PRODUCAO.md`](docs/CHECKLIST-PRODUCAO.md) — checklist mestre auditável.
8. [`referencia-canonica/idle/temas/futebol/README.md`](referencia-canonica/idle/temas/futebol/README.md) e [`referencia-canonica/idle/temas/futebol/PROJETO.md`](referencia-canonica/idle/temas/futebol/PROJETO.md) — especificação canônica original do Tema 10.

---

## 4. Verificação local obrigatória

Antes de qualquer commit neste repositório, executar:

```sh
node scripts/verificar-docs.mjs
```

Este comando valida a integridade SHA-256 dos 134 arquivos de `referencia-canonica/`, executa a suíte oficial `referencia-canonica/idle/testar.mjs` e `referencia-canonica/idle/verificar.mjs`, confere 100% dos links internos Markdown do repositório, verifica a ausência de placeholders na ficha, valida a presença e consistência criptográfica das 2 referências Piko e do `.gitignore`, bloqueia contradições documentais obsoletas pós-`B02 [x]`, impede vazamento de imagens privadas ou caminhos absolutos locais e confirma que todos os docs em `docs/` estão indexados no `README.md`. Este comando valida integridade documental — **não** substitui executar, jogar, perfilar e auditar visualmente o APK/AAB em aparelho real.
