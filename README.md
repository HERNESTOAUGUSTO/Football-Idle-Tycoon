# Football Idle Tycoon

**Jogo 3D de gerenciamento de clube de futebol — Da Várzea às Competições Internacionais**

Baseado integralmente no Tema `10 · Clube de futebol — Da Várzea à Diretoria` e em 100% da documentação canônica referencial espelhada localmente em [`referencia-canonica/`](referencia-canonica/README.md).

---

## Estado atual do projeto (registro honesto)

| Eixo | Estado atual | Classificação |
|---|---|---|
| Repositório independente (`HERNESTOAUGUSTO/Football-Idle-Tycoon`) | Criado e desacoplado de `Central-Hospital-Tycoon` | `[OBSERVADO]` / `[TESTADO]` |
| Cópia integral da documentação canônica (`referencia-canonica/`) | 134 arquivos idênticos byte-a-byte (`diff -rq` = 0, SHA-256 verificado, `testar.mjs` OK) | `[TESTADO]` |
| Documentação base, padrão AAA Piko/Blender/Logo, ficha, arquitetura, plano, protocolo e checklist | Redigidos em `docs/` com validação automatizada de links e integridade | `[TESTADO]` (integridade documental) |
| Referência visual Piko e pipeline 3D Blender | **2 imagens Piko recebidas e auditadas por enxame de 4 subagentes** (`2026-12-27`, mantidas privadas); tolerância zero (**nem um pixel inferior**) em **100% dos assets + Logo (`LOGO-01A/B/C`)** via **Gate Duplo (`2A Blender glTF-fiel` + `2B Engine/APK`)** com **1 Modelador + 2 Verificadores em Revisão Duplo-Cega (`2/2`)** | `[DECIDIDO]` / `[OBSERVADO]` |
| Decisões de entrada restantes do responsável (`B01, B03, B04`: Engine 3D runtime, aparelho mínimo, modelo comercial) | Aguardando validação do responsável antes de iniciar a Fase 1 de código | `[DECISÃO PENDENTE]` |
| Código de simulação, modelagem Blender 100% dos assets + Logo, cenas 3D, APK/AAB e Google Play | **Ainda não iniciados** (Fase 0 documental apenas) | `[NÃO INICIADO]` |
| Comparação artística Piko (`V10`) e aprovação AAA | **Referência recebida; aguardando ativos autorais de futebol aprovados `2/2` (`Gate 2A+2B`) + revisão humana** | `[PENDENTE DE ATIVOS]` |

---

## Preservação do pedido literal

> *"Leia a documentação canônica referencial que esta neste repositório e vamos criar do zero em um novo repositório um novo idle mas seguindo 100% a documentação referencial em todos os seus aspectos para o estilo do jogo que informarei. O estilo sera gerenciamento de futebol e o nome do repositório e do jogo que voce criaram sera Football Idle Tycoon. Crie o repositório, lance um enxame de agentes para ler a documentação referencial sobre futebol idle presente neste repositório e apos criar a documentação base e incluindo a cópia da documentação referencial para nao depender mais do repositório atual, retorne aqui com o que entendeu, como entendeu, qual plano de acao, checklist completo para desenvolver tudo para termos nao uma maqueta, nao um apk conceito, nao placeholder e sim apk pronto para produção e divulgação completa no Google play. Nao pode haver reinterpretação da documentação, escolher o que vai ou o que nao vai fazer ou levar para o novo projeto, alucinar, fazer pela metade, achar que fez sem ter prova de que fez, documental atualizando checklist, prova vosual de todo o trabalho, prova de integrações de um código que esta criando com o que ja existir no projeto do futebol."*

> **Adendos vinculantes do responsável (`2026-12-27`):** *"Nessas duas imagens aí estão o pico, que é esse pássaro azul, e os assets da cidade e de tudo referente ao jogo. Grama, veículos, água, se tiver nuvem, volumetria de chuva, carro. 100% dos assets devem ter esse padrão. Deve ter um agente que fará a modelagem no Blender e outros dois para fazerem a verificação de qualidade se está nesse padrão. Enquanto cada asset não estiver neste padrão, os dois agentes reprovarão e deverá ser refeito. Isso é um padrão AAA para o jogo. Inclua isso na sua documentação referente ao jogo de futebol e do Logo, o jogo de futebol agora que estamos criando."* · *"Não pode ser um pixel inferior à qualidade dessas imagens aí."*

---

## Mapa do repositório

| Caminho | Finalidade |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Regras inegociáveis para agentes e desenvolvedores no projeto |
| [`docs/PADRAO-AAA-PIKO-BLENDER-E-LOGO.md`](docs/PADRAO-AAA-PIKO-BLENDER-E-LOGO.md) | Registro das 2 referências Piko, padrão AAA para 100% dos assets + Logo e pipeline obrigatório de 3 agentes no Blender (`2/2`) |
| [`docs/FICHA-FOOTBALL-IDLE-TYCOON.md`](docs/FICHA-FOOTBALL-IDLE-TYCOON.md) | Ficha canônica completa (`FICHA-TEMA.md`) + Ficha comercial (`MONETIZACAO.md`) preenchidas sem campos vazios |
| [`docs/ARQUITETURA-E-ESPECIFICACAO-TECNICA.md`](docs/ARQUITETURA-E-ESPECIFICACAO-TECNICA.md) | Arquitetura técnica completa (4 camadas, 8 objetos, física 3D, pipeline AAA/Piko/Blender, persistência, Google Play) |
| [`docs/PROTOCOLO-PROVAS.md`](docs/PROTOCOLO-PROVAS.md) | Protocolo obrigatório de provas (documental, automatizada, integração real, visual + gate `2/2` Blender) e critérios eliminatórios |
| [`docs/PLANO-DE-ACAO.md`](docs/PLANO-DE-ACAO.md) | Plano de ação completo da Fase 0 à publicação e divulgação no Google Play |
| [`docs/CHECKLIST-PRODUCAO.md`](docs/CHECKLIST-PRODUCAO.md) | Checklist mestre auditável de ponta a ponta até APK/AAB de produção no Google Play |
| [`docs/REGISTRO-DEFEITOS-E-REVISOES.md`](docs/REGISTRO-DEFEITOS-E-REVISOES.md) | Templates oficiais de revisão visual (`V01–V10`), comparação Piko, gate `2/2` Blender, defeitos (11 campos) e matriz de integração |
| [`docs/MANIFESTO-REFERENCIA.md`](docs/MANIFESTO-REFERENCIA.md) | Prova de integridade da cópia integral de `referencia-canonica/` (134 arquivos + SHA-256) |
| [`referencia-canonica/`](referencia-canonica/README.md) | Cópia integral congelada (somente leitura) da biblioteca canônica referencial — zero dependência externa |
| [`scripts/verificar-docs.mjs`](scripts/verificar-docs.mjs) | Script executável em Node.js (zero dependências) para auditar integridade documental e SHA-256 |
| [`evidencias/`](evidencias/README.md) | Provas versionadas por marco e aprovações `2/2` de assets |

---

## Validação local

Na raiz de `Football-Idle-Tycoon`, execute com Node.js (sem instalar dependências externas):

```sh
node scripts/verificar-docs.mjs
```

Consultas offline diretamente na cópia local da biblioteca canônica:

```sh
node referencia-canonica/idle/buscar.mjs "gerenciamento de futebol idle" --contexto
node referencia-canonica/idle/verificar.mjs
node referencia-canonica/idle/testar.mjs
```
