# Padrão Visual AAA (Referência Piko), Direção Técnica Blender/Mobile, Logo 3D e Gate de 3 Agentes · Football Idle Tycoon

Este documento oficializa as **2 imagens de referência visual Piko** entregues pelo responsável em `2026-12-27`, registra com rigor epistêmico tudo o que é **diretamente observável nos pixels** separado de **inferências e exigências normativas** (`REFERENCIA-PIKO.md §2`), define as especificações técnicas objetivas para **100% dos assets de Football Idle Tycoon e para o Logo oficial 3D** sob a regra de **tolerância zero (nem um pixel inferior)**, e institui o **Gate Duplo (`2A Blender glTF-fiel` + `2B Paridade Engine Mobile / APK Android`) operado por 3 Agentes (1 Modelador + 2 Verificadores em Revisão Duplo-Cega com aprovação unânime `2/2`)**.

Referências canônicas vinculadas: [`REFERENCIA-PIKO.md`](../referencia-canonica/idle/REFERENCIA-PIKO.md) · [`DIRECAO-3D.md`](../referencia-canonica/idle/DIRECAO-3D.md) · [`PRODUCAO-3D.md`](../referencia-canonica/idle/PRODUCAO-3D.md) · [`ACEITE-3D.md`](../referencia-canonica/idle/ACEITE-3D.md).

---

## 1. Registro oficial das 2 imagens de referência Piko `[OBSERVADO]` / `[DECIDIDO]`

> **Adendo literal do responsável (`2026-12-27`):** *"Nessas duas imagens aí estão o pico, que é esse pássaro azul, e os assets da cidade e de tudo referente ao jogo. Grama, veículos, água, se tiver nuvem, volumetria de chuva, carro. 100% dos assets devem ter esse padrão. Deve ter um agente que fará a modelagem no Blender e outros dois para fazerem a verificação de qualidade se está nesse padrão. Enquanto cada asset não estiver neste padrão, os dois agentes reprovarão e deverá ser refeito. Isso é um padrão AAA para o jogo. Inclua isso na sua documentação referente ao jogo de futebol e do Logo, o jogo de futebol agora que estamos criando."*
>
> **Reforço literal (`2026-12-27`):** *"Não pode ser um pixel inferior à qualidade dessas imagens aí."*
>
> *(Nota terminológica: `"pico"` na fala literal refere-se ao piso visual `"Piko"` de [`REFERENCIA-PIKO.md`](../referencia-canonica/idle/REFERENCIA-PIKO.md).)*

| Campo | Registro verificado |
|---|---|
| **Data de recebimento** | `2026-12-27` |
| **Imagem 1 (arquivo e geometria)** | `palacio-1931-blender-g0740i.jpg` — `744×1024 px` JPEG, grade **5 colunas × 8 linhas** (`~149×128 px`/célula): 30 ativos modulares palacianos nas cols 1–4 + 8 células de borda laranja na col 5 |
| **SHA-256 Imagem 1** | `b17b5b3afa325dcdb2726b159025042188814a4ff7c0d16f4788c1f6da6ac345` |
| **Imagem 2 (arquivo e geometria)** | `gotico-1931-refeito-blender-6iy2rd.jpg` — `458×1024 px` JPEG, grade **5 colunas × 13 linhas** (`~92×79 px`/célula): 50 ativos modulares góticos/jardins/mobiliário nas cols 1–4 + 13 células de borda laranja na col 5 |
| **SHA-256 Imagem 2** | `1bef930f3e7a84ca9916de12ee960cc9f67195fc0ba89c863c8623e9d6b8cbb2` |
| **Origem técnica dos nomes** | Os termos `"blender"` e `"1931"` constam nos nomes dos arquivos e na instrução do responsável (as legendas minúsculas no canto superior esquerdo das células não são legíveis nessa resolução); o uso obrigatório do **Blender** para `Football Idle Tycoon` é `[DECIDIDO]`. |
| **Privacidade em repositório público** | **NÃO publicadas no repositório público** (`REFERENCIA-PIKO.md §1`). Protegidas via `.gitignore` (`privado/`, `evidencias/privado/` e padrões explícitos dos nomes dos arquivos). |
| **Conteúdo diretamente visível `[OBSERVADO]`** | **Coluna 5 (borda laranja, alternada linha a linha):** (a) **Piko** — mascote pássaro azul estilizado em voo (sem sombra de piso) sobre fundo plano azul-lavanda claro (`~#D8E2EC`), cabeça ocupando `~55–60%` do corpo, topete esculpido de 3+ mechas ciano, asas volumosas em leque com 5–6 penas escalonadas em degradê ciano → azul-royal → cobalto/anil, peito/rosto branco sombreando para azul-lavanda luminoso, olhos gigantes (`~35–40%` do rosto) em azul-índigo profundíssimo com múltiplos catchlights brancos nítidos + crescente luminoso azul-violeta na borda inferior da íris, rubor facial suave rosado-lilás nas bochechas, bico laranja arredondado aberto sorrindo com língua coral-rosada, patas laranja curtas de 3 dedos, óculos de aviador com aros grossos arredondados bronze/ouro quente + ponte nasal + tira marrom-couro + lentes turquesa convexas com reflexo curvo branco, e cachecol vermelho-escarlate volumoso (sombreando para carmim-magenta saturado) com ponta bipartida (cauda de andorinha) e argola/fecho dourado; (b) **Edifício neoclássico em tijolo/pedra** sobre fundo gradiente creme-marfim à esquerda (`~#EEEDD8`) → azul-celeste à direita (`~#BBE4F8`) com sombra projetada macia azul-ardósia à direita-trás: plinto discreto chanfrado, escadaria de 3 degraus largos levando a pórtico de 4 colunas com base/capitel e frontão triangular de beiral profundo com medalhão central, paredes de tijolo terracota com variação tonal por bloco, cunhais de pedra creme alternados (quoins), faixa horizontal intermediária (belt course), cornija superior, 2 pavimentos de janelas recuadas com peitoris/vergas/quadrículas brancas e vidro azul-petróleo escuro refletivo, **balaustrada perimetral branca vazada com 4 pináculos/urnas nos cantos do telhado**, telhado de 4 águas em ardósia azul-acinzentada com fiadas de telhas articuladas e cumeeiras claras, e **2 chaminés simétricas de tijolo com capitel de pedra e 2 dutos cerâmicos cada**. **Colunas 1–4:** evolução modular em 4 colunas (T1→T4) de conjuntos palacianos (cúpulas gomadas com pináculos dourados, terraços em xadrez bicolor, toldos listrados, fontes estreladas com jatos e canais de água azul-turquesa vibrante, palmeiras com troncos anelados e frondes recortadas, tenda listrada com borda ondulada, banco almofadado com vasos, poste duplo com globos dourados) e conjuntos góticos (telhados em losango terracota+dourado e verde-esmeralda+dourado, rosáceas, torres/pináculos, bandeiras, arcos e gradis espessos de ferro forjado com lanças douradas, canteiros de grama elevados com meios-fios creme arredondados, ciprestes em camadas orgânicas de alturas variadas, postes duplos com emissão âmbar quente e banco de ripas de madeira com laterais de pedra e ferro forjado). |

---

## 2. Separação estrita: Observado nas imagens × Limites da imagem estática × Norma AAA do projeto (`REFERENCIA-PIKO.md §2–3`)

### 2.1 Limites da comparação estática e categorias ausentes nas 2 imagens `[OBSERVADO]`
1. **O que imagens estáticas de `~92×79 px` e `~149×128 px` por célula NÃO comprovam:** topologia de malha, contagem de polígonos, se um recuo/espessura é geometria pura ou normal map/AO baked, se um material é PBR real ou hand-painted/toon, refração física real de água/vidro, rig/pesos de skinning, animação em movimento, FPS no celular, densidade de texel em close-up, costuras UV ou qualidade dos lados ocultos.
2. **Categorias que NÃO aparecem diretamente nas 2 imagens:**
   - **Personagens humanos articulados** (atletas, goleiros, árbitros, técnicos, torcedores, passantes — há apenas o mascote pássaro);
   - **Veículos e carros** (carros civis, carrinho do vendedor, vans, ônibus de delegações, trens);
   - **Campos de futebol, estádios, bola, traves/redes e equipamentos esportivos**;
   - **Nuvens 3D, volumetria de chuva, superfícies molhadas e poças**;
   - **Iluminação noturna com refletores e interiores navegáveis (vestiários/túneis)**;
   - **Logo 3D oficial, tipografia 3D e ícone de aplicativo**.
3. **Regra vinculante (`[DECIDIDO]`):** A extensão do padrão AAA Piko para **100% dessas categorias + Logo** é mandatória ("nem um pixel inferior"), exigindo provas técnicas próprias no Blender e na Engine Mobile/APK (`Gate 2A + Gate 2B`) conforme `PRODUCAO-3D.md` + aprovação unânime `2/2` + revisão humana (`V10`).
4. **Originalidade autoral obrigatória (`REFERENCIA-PIKO.md §3`):** Aplicar o padrão de qualidade, proporção, iluminação, chanfros e acabamento **sem jamais copiar** o pássaro Piko, o prédio neoclássico, os palácios, os conjuntos góticos ou qualquer malha/identidade da referência.

### 2.2 As 5 dimensões Piko (Observado nos pixels × Exigência normativa nos ativos autorais)

| Dimensão (`REFERENCIA-PIKO.md`) | Diretamente observável nos pixels das 2 pranchas `[OBSERVADO]` | Exigência normativa obrigatória em `Football Idle Tycoon` `[DECIDIDO]` |
|---|---|---|
| **1. Forma e escala** | Silhuetas generosas e encorpadas legíveis até em células de `92×79 px`; aparência de espessura marcante em paredes, aros, grades, folhas e membros; projeção de diorama 3/4 teleobjetiva sem distorção; clara evolução de riqueza formal da Col 1 à Col 4. | Massas fortes e leitura imediata na câmera de transmissão e em miniatura; **espessura geométrica real** (comprovada em clay 3 ângulos + 360°), cânone humano estilizado `1:4,2–1:5,2`, espessura mínima anti-serrilhado em grades/alambrados/redes e matriz evolutiva T1→T4 (`V06`). |
| **2. Construção** | Aparência nítida de profundidade em janelas, pórticos, degraus, cunhais, balaustradas, pináculos, chaminés duplas, telhas articuladas, gradis vazados, plintos/meios-fios arredondados e folhagem em camadas; contato firme com o piso nas peças apoiadas. | **Relevo geométrico verdadeiro em malha** (janelas/portais recuados, cunhais, escadarias, meios-fios 3D, caixas de roda cavadas, interiores reais de vestiários/veículos), zero faces duplicadas/normais invertidas, pivô `Z = 0 ± 0,001 m` e zero alpha-cards planos em cabelos/árvores. |
| **3. Materiais** | Paleta vibrante e limpa com diferenciação visual nítida entre superfícies foscas (pedra/reboco/folhagem/tijolo com variação por peça) e superfícies brilhantes (olhos com duplo catchlight, lentes convexas, metais dourados/ferro, cúpulas, vidro azul-petróleo, água azul-turquesa com bordas claras); lanternas com brilho âmbar quente; sombras azul-ardósia/lavanda luminosas sem preto sujo. | **Clean Stylized PBR** (Principled BSDF → glTF 2.0 + mapas empacotados `ORM` com **Baked AO obrigatório** + Normal OpenGL `+Y`): faixas numéricas de Roughness/Metallic/Clearcoat/SSS por classe de material (§3.2), hue-shift cromático em sombras (proibido `sRGB < 25` morto), variação por bloco/telha e emissão quente diegética (`2700K–4500K`). |
| **4. Acabamento** | Bordas suavemente chanfradas capturando realce claro; detalhes secundários esculpidos legíveis (aros/lentes dos óculos, ponta bipartida + argola dourada do cachecol, globos das lanternas, lanças douradas dos gradis, bandeirinhas, vasos laterais, telhas em losango/xadrez) sem virar ruído à distância. | **Bevel geométrico real + Weighted Normals** (proibida aresta viva `90°` em plano próximo), bake high-to-low preservando chanfros no mobile, zero ruído/fireflies/aliasing em PNG lossless, desgaste coerente com uso (várzea gasta vs arena) e aprovação em close-up 1:1 sem retoque. |
| **5. Coerência da cena** | Piko, edifício neoclássico, palácios, conjuntos góticos, árvores, canteiros, fontes e mobiliário compartilham o mesmo rig de luz quente×fria, sombras azul-ardósia macias, linguagem de chanfro e densidade visual. | 100% das categorias (atletas, gramado, estádios/cidade nas 4 fases, carros/ônibus/trens, água, nuvens 3D, chuva volumétrica e Logo 3D) validadas juntas em **Pranchas de Conjunto (`CONJ-xxx`)** e dentro do **APK Android real** sob o mesmo rig de iluminação e paleta. |

---

## 3. Especificações Técnicas Objetivas ("Nem um Pixel Inferior") `[DECIDIDO]`

### 3.1 Estúdio Canônico Travado (`studio_audit_piko.blend` + Cena Espelho Mobile)
Para eliminar qualquer viés de câmera ou luz entre rodadas, todo ativo é auditado em um estúdio versionado e imutável (espelhado 1-para-1 na engine mobile):
- **Câmera 3/4 de diorama:** elevação `pitch 35°–40°`, azimute `yaw 45°`, lente teleobjetiva `70–85 mm` (verticais quase paralelas, zero grande-angular), ativo enquadrado ocupando `~75%` da altura da célula.
- **Dois presets de fundo (fiéis às pranchas):**
  1. *Arquitetura, Estádios, Veículos, Natureza, Água e Props:* ciclorama com gradiente quente→frio da esquerda para a direita (**base/esquerda `#EEEDD8`** → **topo/direita `#BBE4F8`**) + piso shadow-catcher.
  2. *Personagens e Logo 3D:* fundo plano azul-lavanda neutro (**`#D8E2EC`**, equivalente à célula do Piko) + variante com piso shadow-catcher para auditar contato dos pés no solo.
- **Rig de 3 luzes travado:**
  - **Key Light:** solar quente-creme vinda de **topo-frente-esquerda (`35°–50°`)**, projetando sombras macias consistentemente para **trás-direita**.
  - **Fill / Sky Light:** luz difusa azul-celeste vinda da direita/topo mantendo 100% das faces sombreadas legíveis.
  - **Rim Light:** recorte suave realçando chanfros, topetes/cabelos, ombros, balaustradas e cumeeiras.
- **Ciência de cor e sombras (regra bloqueante):**
  - Sombras projetadas no piso devem ser **luminosas (`L ≥ 55%`)** e **azul-ardósia frias (`B > G > R` em `+18` a `+26` no sRGB)** — **proibido preto sujo (`sRGB < 25`)** em piso ou sombras gerais.
  - **Color Management:** `AgX` (ou `Filmic` calibrado) travado e sincronizado com o tonemapper da engine mobile, evitando *black crush* e estouro de brancos (`sRGB > 240`).

### 3.2 Tabela Quantitativa "Clean Stylized PBR" (Blender Principled BSDF → glTF 2.0)

| Classe de Material | `Metallic` | `Roughness` | Propriedades Obrigatórias & Anti-Defeitos |
|---|---:|---:|---|
| **Pele humana** | `0.00` | `0.50–0.65` | Subsurface/Wrap shading quente; rubor natural sutil (bochechas/nariz/orelhas); sombra com hue-shift rosado/lavanda (zero cinza/verde morto). |
| **Tecidos (uniformes, faixas, toldos, bandeiras)** | `0.00` | `0.78–0.92` | `Sheen` suave; sombra saturada com hue-shift (ex.: vermelho → carmim-magenta, branco → azul-lavanda); espessura física de gola/mangas/barras. |
| **Couro / Sintético (bola, chuteiras, bancos)** | `0.00` | `0.32–0.50` (novo) / `0.55–0.75` (várzea) | Costuras/gomos em relevo; desgaste localizado por uso; zero brilho plástico liso. |
| **Olhos / Córnea, Lentes, Faróis e Vidros** | `0.00` | `0.03–0.10` | `IOR 1.45–1.50`; córnea convexa com **duplo catchlight** + crescente luminoso inferior na íris; vidro arquitetônico/automotivo azul-petróleo refletivo com profundidade real (nunca `RGB 0,0,0` nem azul chapado). |
| **Metais Nobres (ouro/latão/troféu/Logo)** | `0.90–1.00` | `0.18–0.32` | Chanfros generosos capturando Rim Light; reflexos suaves limpos (sem ruído). |
| **Ferro Forjado / Traves / Alambrados / Estruturas** | `0.85–0.92` | `0.30–0.50` | Grafite-azulado escuro (nunca preto puro); espessura mínima estilizada anti-aliasing em celular. |
| **Pintura Automotiva (carros, ônibus, trens)** | `0.15–0.45` | `0.18–0.30` | **`Clearcoat` (`Coat Weight 0.6–0.9`, `Coat Roughness 0.08–0.15`)**; cores vibrantes limpas; sujeira sutil apenas por AO/height perto das rodas. |
| **Borracha / Pneus** | `0.00` | `0.78–0.90` | Banda chanfrada com relevo; separação visual clara contra o aro metálico. |
| **Pedra / Concreto / Reboco / Plintos** | `0.00` | `0.75–0.90` | Gradiente vertical suave + AO quente nas cavidades + leve variação tonal por bloco + bevel obrigatório. |
| **Tijolo / Telha Cerâmica / Ardósia** | `0.00` | `0.62–0.78` | Variação limpa de matiz/valor por tijolo/telha individual; padrões geométricos limpos (losango/xadrez) quando aplicável. |
| **Madeira (bancos, vestiário, carrinhos)** | `0.00` | `0.45–0.65` | Ripas individuais com espaçamento real, veio estilizado limpo e chanfros. |
| **Grama / Vegetação / Solo** | `0.00` | `0.68–0.88` (seco) / `0.25–0.45` (molhado) | Gradiente de folha verde-lima → esmeralda/oliva; Normal Transfer (up-bent) em tufos; molhado na chuva sem virar espelho plástico. |
| **Água Estilizada** | `0.00` | `0.04–0.10` | Gradiente de profundidade (raso ciano → médio turquesa → fundo azul-petróleo), edge/step foam limpa, cáusticas sutis e Fresnel. |
| **Emissivos Diegéticos (lanternas, janelas, faróis, refletores)** | — | — | Emissão quente controlada (`2700K–4500K` conforme função) + máscara de bloom suave sem estourar legibilidade. |

### 3.3 Direção Técnica por Categoria (100% dos Assets de `Football Idle Tycoon`)

1. **Personagens Humanos (22 atletas, goleiros, reservas, comissão, 4 árbitros, vendedor, torcida, vizinhos):**
   - **Cânone de proporção:** **`1:4,2` a `1:5,2` cabeças** (coerente com o diorama Piko; nunca `1:8` seco nem chibi `1:2`), mãos, chuteiras, luvas e cabeça encorpados em `~1,15–1,25×` para leitura em câmera de transmissão e peso no toque pé-bola.
   - **Rosto, olhos e cabelos:** olhos com íris em gradiente + córnea convexa com **duplo catchlight** + crescente luminoso inferior; sobrancelhas volumétricas; **cabelos/barbas/tranças esculpidos em mechas volumétricas chanfradas** (proibido alpha-card plano recortado); blendshapes de expressão (foco, comemoração, frustração, apito); roupas/chuteiras/meiões com espessura real; rig validado (`≤ 4` influências/vértice), IK pé-solo sem deslize e contato pé-bola exato.
2. **Grama, Gramado de Futebol (T1→T4) e Vegetação:**
   - **Gramado 4 Tiers:** *T1 Várzea* (micro-desnível real + blend 3 camadas grama viva/grama rala/terra batida quente limpa + cal gasta integrada); *T2 Municipal* (nivelado + desgaste moderado nas áreas); *T3 Nacional* (faixas de corte transversais por variação sutil de albedo/roughness); *T4 Internacional* (padrão geométrico sutil em faixas/xadrez + drenagem perimetral + desgaste gradual nos 90 min).
   - **Tufos e canteiros:** 4–6 variações de tufos 3D em leques de lâminas largas com **Normal Transfer (up-bent normals)** nas bordas/traves/canteiros; canteiros urbanos com **meio-fio creme 3D chanfrado de cantos arredondados**, faixa de terra limpa e tapete de grama com `3–6 cm` de espessura física.
   - **Árvores e arbustos:** troncos segmentados/esculpidos, frondes/folhagens volumétricas em camadas orgânicas com gradiente vertical e alturas variadas em grupos (**proibidos cones lisos ou planos em "X" em média distância**).
3. **Matriz Arquitetônica de Evolução em 4 Tiers (`T1 → T2 → T3 → T4`) — Estádios, Cidade e Mobiliário (`V06`):**
   - Traduzindo a gramática visual das 4 colunas das referências para o futebol (100% autoral):
     - **T1 · Várzea:** campo de bairro com alambrado de barras espessas anti-serrilhado, portão de tela articulado, banco simples de madeira ripada, barraca/guarda-sol do vendedor com caimento de tecido esculpido, casas/comércio de tijolo/reboco quente em plintos arredondados e postes simples com emissão quente.
     - **T2 · Liga Municipal:** vestiário com interior navegável + pórtico/degraus chanfrados, pequena arquibancada coberta com toldos/estruturas chanfradas, bandeiras de clube, área dedicada da base, bilheterias com cobertura e catracas, canteiros/árvores e muros modulares.
     - **T3 · Circuito Nacional:** salto estrutural + paleta nobre do clube — estádio desenvolvido com setores separados, túneis reais, centro de treino com cobertura metálica/vidro azul-petróleo, cabines de imprensa, placar físico monumental, baia dedicada de ônibus com calçada arredondada e iluminação mista.
     - **T4 · Competição Internacional:** grandes arenas de arquitetura própria em cidades distintas com coberturas geométricas limpas/nervuradas, torres de refletores com feixes volumétricos noturnos, praças com fontes/espelhos d'água, hotéis com balaustradas/varandas recuadas, terminais ferroviários com trilhos/dormentes 3D, postes duplos ornamentais, bancos de ripas/pedra/ferro e marco/monumento da nova sede (cena da 1ª peneira).
4. **Veículos e Carros (Carrinho, Carros Civis, Vans, Ônibus de Delegações, Trens):**
   - Proporção encorpada chanfrada (`bevel 1,5–3 cm`), **caixas de roda fisicamente cavadas**, vidros recuados com guarnição e **interior estilizado visível (bancos, volante, motorista)**, **faróis/lanternas em 2 camadas** (cavidade emissiva + lente translúcida que acendem no entardecer/noite/chuva), Clearcoat na lataria vs borracha fosca nos pneus, pivô por roda (`ω = v/r`), esterçamento, leve suspensão `pitch/roll`, porta animável na baia do ônibus (`V04`), sombra de contato dedicada sob o chassi e resposta molhada na chuva.
5. **Água (Fontes, Espelhos d'Água, Canais/Córregos, Poças):**
   - **Recipiente/leito modelado com profundidade real** (degraus/pedra/seixos; zero plano azul colado); jatos de fontes em fitas volumétricas translúcidas com UV scrolling; shader 4 camadas (depth-color, edge/intersection foam limpa, dual normal scrolling + cáusticas sutis, Fresnel); `ripples` de chuva e poças via `height/cavity mask` (`Roughness 0.02–0.05`) com secagem gradual.
6. **Nuvens 3D Volumétricas / Esculpidas:**
   - Aglomerados esculpidos de volumes arredondados (base suavemente achatada + cúpulas macias empilhadas; **zero nuvem 2D chapada / skybox estático**), 3–4 famílias (dia, tarde, chuva); wrap/SSS shading com face solar creme quente e **sombra interna azul-lavanda/celeste suave** (nunca cinza-chumbo sujo) + halo `silver lining`; 2 camadas de paralaxe derivando com o vetor global de vento; paletas dedicadas para manhã, pôr do sol, noite e chuva.
7. **Volumetria de Chuva e Clima Atmosférico (5 camadas 3D reais):**
   - **Proibido** overlay 2D fixo na tela ou linhas brancas opacas que poluam a bola.
   - (1) Precipitação 3D em 3 faixas de profundidade (Near/Mid/Far inclinadas pelo vento + *rain shafts* conectando nuvens 3D ao horizonte);
   - (2) **Oclusão real de cobertura (Roof/Interior Rain Masking):** chuva **nunca atravessa** vestiários, túneis, marquises, toldos nem interior de veículos;
   - (3) **Feixes volumétricos (god-rays/cones)** nos refletores noturnos + névoa de distância/altura sem lavar contraste;
   - (4) **`global_wetness` (`0→1` gradual):** escurece materiais porosos `15–25%`, baixa roughness, ativa respingos (`splashes`), gotejamento em beirais (`drips`) e spray de água no quique/corrida da bola;
   - (5) **Vetor global de vento** unificado (chuva, nuvens, árvores, grama, bandeiras, redes) + prova visual obrigatória de leitura total da bola e 22 atletas em **noite + chuva forte em `360×800` e `800×360`**.
8. **Bola e Equipamentos:** bola com gomos/costuras em relevo real + sombra de contato dedicada sempre legível; traves/redes espessas sem serrilhado com deformação; placa de substituição do 4º árbitro; bandeirinhas e cones.

### 3.4 Protocolo Dedicado do Logo Oficial 3D (`LOGO-01A`, `LOGO-01B`, `LOGO-01C`)
O Logo oficial de `Football Idle Tycoon` é modelado no **Blender** no mesmo piso AAA Piko e desdobrado em **3 entregas separadas, cada uma submetida ao Gate `2/2`**:
- **`LOGO-01A` (Ícone Adaptativo Google Play `512×512` + Android Adaptive Icon):** emblema/escudo + bola 3D icônicos (**PROIBIDO texto minúsculo ilegível espremido no ícone**); `Foreground Layer` (`108×108 dp` com conteúdo crítico 100% dentro da **safe zone central `66×66 dp` / 66%**) + `Background Layer` + camada `Monochrome` (Android 13+), provado sob todas as **4 máscaras Android** (**círculo, squircle, quadrado arredondado e gota/teardrop**).
- **`LOGO-01B` (Logotipo 3D Completo com Tipografia — Tela de Título/Abertura):** camadas em profundidade Z (escudo chanfrado → bola 3D com gomos/costuras + elemento de gramado/estádio → tipografia 3D extrudada com bisel duplo metálico dourado e preenchimento esmaltado vibrante), câmera `10°–18°`, iluminação dedicada com Rim Light limpa nos chanfros, entregue em `.blend`, `.glb` e PNG lossless `2048×2048` com alpha limpo.
- **`LOGO-01C` (Feature Graphic `1024×500` Google Play):** composição 3D autoral no Blender sobre cena real do jogo respeitando as zonas seguras do Play Console (sem cortes pelo botão Play).
- **Bateria obrigatória de leitura (`LOGO-01A/B/C`):** matriz multiescala lossless em **`2048`, `512`, `192`, `96`, `48` e `24 px`**, teste de **silhueta monocromática** e prova sobre **fundo claro (`#FFFFFF` / `#D8E2EC`), fundo escuro (`#12161F`) e wallpaper fotográfico colorido**, mais prancha privada lado a lado com o Piko.

---

## 4. Pipeline Bloqueante de 3 Agentes no Blender + Gate Duplo (`2A` + `2B`) `[DECIDIDO]`

**Regra absoluta:** nenhum asset 3D, cosmético, efeito climático ou peça do Logo pode entrar na build de `Football Idle Tycoon` sem superar **Gate 0 Automatizado** + **Gate 2A (Blender glTF-fiel)** + **Gate 2B (Paridade Engine Mobile / APK Android)** com **aprovação unânime `2/2` em Revisão Duplo-Cega**.

```text
[Catálogo AT-xxx / LOGO-01A..C / CONJ-xxx]
                    │
                    ▼
┌──────────────────────────────────────────────────────────┐
│ AGENTE 1 · MODELADOR 3D (BLENDER)                        │
│ - Modela .blend autoral em metros + LOD0/LOD1/LOD2       │
│ - Assa mapas finais (Albedo, Normal +Y, ORM c/ Baked AO) │
│ - Exporta .glb (glTF 2.0)                                │
│ - Roda GATE 0 (Script Python Hard-Fail)                  │
│ - Gera Pacote de Submissão (Gate 2A + Gate 2B Engine/APK)│
└───────────────────┬──────────────────────────────────────┘
                    │ Pacote congelado (SHA-256 travados)
        ┌───────────┴───────────┐  (Revisão Duplo-Cega em paralelo)
        ▼                       ▼
┌───────────────────┐   ┌───────────────────┐
│ AGENTE 2 · QA A   │   │ AGENTE 3 · QA B   │
│ Sessão isolada    │   │ Sessão isolada    │
│ Avalia TODAS as 5 │   │ Avalia TODAS as 5 │
│ dimensões Piko +  │   │ dimensões Piko +  │
│ lente Forma/Malha/│   │ lente PBR/Luz/    │
│ Rig/Contatos/LOD  │   │ Paridade APK/Cena │
└─────────┬─────────┘   └─────────┬─────────┘
          └───────────┬───────────┘
                      ▼
       ┌─────────────────────────────┐
       │  CONSOLIDAÇÃO DO GATE 2/2   │
       └──────┬───────────────┬──────┘
              │               │
  Qualquer veto (0/2 ou   APROVAÇÃO UNÂNIME 2/2
  1/2, ou qq dimensão     (5 dimensões >= "atende"
  abaixo/sem evidência)    nos 2 agentes em 2A+2B)
              │               │
              ▼               ▼
  REPROVADO FORMALMENTE   REGISTRADO NO MANIFESTO
  - Votos preservados     - manifesto-aprovacao.json
  - Defeitos bloqueantes    com SHA-256 (.blend/.glb/
  - REFAZ NO BLENDER        texturas/prancha privada)
    (Rodada R(N+1))       - Liberado p/ INT-03 e
  - Após R3 → escalar p/    revisão humana (V10)
    diagnóstico humano
```

### 4.1 Gate 0 Automatizado (Hard-Fail em Python no Blender — roda antes da revisão humana/agente)
Falha em qualquer item bloqueia imediatamente a submissão antes mesmo dos Verificadores:
- **Malha:** `0` faces duplicadas, `0` vértices soltos/sobrepostos, `0` faces degeneradas, `0` normais invertidas, `0` arestas non-manifold (salvo folhagem/rede declarada), `0` n-gons em áreas deformáveis/riggadas.
- **Transforms e apoio:** `Scale = (1,1,1)`, `Rotation = (0,0,0)` (estáticos), pivô no plano do solo `Z = 0 ± 0,001 m`.
- **Bevel & Skinning:** zero aresta viva `90°` em plano próximo; skinning mobile estrito **`≤ 4` bones/vértice** com soma `1,000 ± 0,001`.
- **UVs e Densidade de Texel (Anti-Pixelização):**
  - *Hero / Close-Up (Atletas, Bola, Árbitros, Logo 3D):* **`≥ 512 px/m`** (`1024²`–`2048²`);
  - *Veículos (Carros, Ônibus, Trens) e Props de 1º Plano (Traves, Bancos, Portões, Fontes):* **`≥ 256–512 px/m`** (`1024²`–`2048²`);
  - *Arquitetura/Estádios/Cidade:* **`≥ 256 px/m`** (próximo/trim sheet sem costura) e **`≥ 128 px/m`** (horizonte Distância 3);
  - Aproveitamento UV `≥ 70%`, zero sobreposição não declarada, **padding mipmap obrigatório** (`≥ 8 px` em `1024²`, `≥ 16 px` em `2048²`), variação de texel `≤ ±20%`, **proibido upscaling artificial**.
- **Mapas PBR Obrigatórios:** `BaseColor` (sRGB, sem luz direcional pintada) + `Normal Map` (Linear, **OpenGL `+Y`**) + `ORM` empacotado (Linear: **R = Baked AO obrigatório**, **G = Roughness**, **B = Metallic**) + `Emissive` (sRGB quando aplicável). Compressão mobile: ASTC `4×4` (Normal sempre em RG/BC5 ou ASTC `4×4` dedicado) + alpha-coverage em mipmaps de redes/folhagem.
- **Git LFS obrigatório:** configurar `.gitattributes` para `*.blend`, `*.glb`, `*.png` de evidência e `*.mp4`/`*.webm` evitando estouro de limite do GitHub em múltiplas rodadas `R1..RN`.

### 4.2 Pacote Obrigatório de Submissão (7 Provas em PNG Lossless + Vídeo)
Salvo em `evidencias/assets/<codigo>/rodada-<N>/` (público — 100% autoral) + **prancha comparativa composta com Piko/1931** salva em `evidencias/privado/assets/<codigo>/rodada-<N>/prancha-comparativa-piko.png` (protegida no `.gitignore`, com seu **SHA-256 gravado nos pareceres públicos**):
1. **Arquivos-fonte e saída:** `.blend` editável + `.glb` (glTF 2.0) + preset de importação mobile + log `PASS` do Gate 0.
2. **Clay neutro sem textura em 3 ângulos** (`≥ 1024×1024 PNG lossless`) validando silhueta, bevels e proporção.
3. **Gate 2A — Render Blender glTF-fiel (`studio_audit_piko.blend`):** renderizado **estritamente com os mapas finais assados do `.glb` reimportado** (proibido Cycles com nós procedurais que não exportam para mobile!), em câmera 3/4 + **Close-Up de Inspeção 1:1 (`2048×2048 PNG`)** + **miniatura real `148×128 px`**, com anti-aliasing limpo e denoising sem borrar micro-chanfros.
4. **Turntable 360° (4 vistas)** expondo todos os lados ocultos e apoio firme no solo.
5. **Bateria de iluminação e clima:** dia, sombra, contraluz, noite (com emissivos/refletores) e chuva/molhado.
6. **Escala humana e movimento:** peça ao lado da referência humana padrão em metros + **clipe contínuo `30/60 fps`** obrigatório para todo asset animável/articulado (corrida/chute/contato pé-bola, rotação de roda/suspensão/abertura de porta, portão, rede/bandeira, água/chuva).
7. **Gate 2B — Paridade Engine Mobile / APK Android (CRÍTICO):** captura PNG lossless + vídeo do `.glb` rodando **dentro da engine mobile e no APK Android real** (com ASTC/ETC2, tonemapping, shaders híbridos de água/nuvens/chuva/grama, MSAA, contact shadows sem *peter-panning* e transição `LOD0→LOD1→LOD2`) colocado **lado a lado na Prancha Comparativa Privada** com: `[Col 1: Blender Frente | Col 2: Blender Alt/Costas | Col 3: Close 1:1 | Col 4: Engine/APK Real | Col 5 (borda laranja): Piko / 1931]`.
   - Na Fase 6, auditar `2/2` **ambos os presets de produção (`Mínimo` e `Máximo`)** proibindo downgrade silencioso.

### 4.3 Pranchas de Conjunto / Família (`CONJ-xxx`)
Assim como as 2 imagens Piko validam conjuntos inteiros lado a lado (`5×8` e `5×13`), todo grupo de ativos precisa passar em **Prancha de Conjunto (`CONJ-xxx`)** com aprovação `2/2` provando harmonia de escala, saturação, densidade e progressão T1→T4:
- `CONJ-ESTADIOS-4-FASES` (Várzea → Municipal → Nacional → Internacional)
- `CONJ-ELENCO-HUMANO` (atletas, goleiros, árbitros, técnico, vendedor, torcida)
- `CONJ-VEICULOS` (carrinho, carros civis, vans, ônibus de delegação, trens)
- `CONJ-GRAMA-VEGETACAO-AGUA-CLIMA` (gramados T1–T4, árvores, canteiros, fontes/água, nuvens 3D, chuva volumétrica)
- `CONJ-LOGO-LOJA` (`LOGO-01A`, `LOGO-01B`, `LOGO-01C` e miniaturas `24–512 px`).

### 4.4 Protocolo de Revisão Duplo-Cega (Blind Review), Veto Unilateral (`1/2`), Retrabalho e Anti-Drift
1. **Isolamento total e revisão cega:** Agente 1 (Modelador), Agente 2 (Verificador A) e Agente 3 (Verificador B) operam em **sessões/contextos separados** (proibida autoavaliação). Verificador A e Verificador B recebem o mesmo pacote congelado (hashes SHA-256) e gravam seus pareceres (`parecer-verificador-A.md` e `parecer-verificador-B.md`) **em paralelo e às cegas**, sem ler o parecer um do outro.
2. **Dupla cobertura integral das 5 dimensões:** **AMBOS** os verificadores classificam independentemente todas as **5 dimensões Piko** (`Forma e escala`, `Construção`, `Materiais`, `Acabamento`, `Coerência da cena`) em `abaixo` / `atende` / `supera` / `sem evidência`, mantendo suas especialidades adicionais (A aprofunda silhueta/malha/chanfros/rig/contatos/LOD; B aprofunda PBR/ORM/AO/luz/paridade Engine-APK/clima/performance).
3. **Prova anti-"carimbo cego":** Cada parecer inclui obrigatoriamente hashes SHA-256 dos artefatos + **3 observações factuais de micro-detalhes da imagem submetida** + checklist Hard-Fail + notas das 5 dimensões + lista numerada de defeitos com região da imagem.
4. **Veto unilateral (`0/2` ou `1/2` = REPROVADO FORMALMENTE):** Cada verificador mantém seu voto íntegro (sem forçar consenso artificial). **Qualquer** dimensão `abaixo` ou `sem evidência` para qualquer um dos 2 agentes — ou divergência `1/2` — resulta em **REPROVAÇÃO FORMAL pelo Gate Conjunto**, devolvendo o asset ao Agente 1 para refação no Blender (`Rodada R(N+1)`).
5. **Reavaliação integral em `R(N+1)` e trava anti-fadiga pós-`R3`:** Em toda nova rodada, ambos os verificadores reavaliam às cegas **todas as 5 dimensões** + diff `R(N) vs R(N+1)` para impedir regressões. Se um ativo acumular **3 reprovações consecutivas (`R1, R2, R3`)**, bloquear loops automáticos e escalar para diagnóstico técnico/direção humana (jamais afrouxar o piso!).
6. **Trava criptográfica anti-drift (`manifesto-aprovacao.json`):** Cada aprovação `2/2` (`Gate 2A + 2B`) grava os hashes SHA-256 (`.blend`, `.glb`, texturas, preset mobile e prancha privada) em `evidencias/assets/manifesto-aprovacao.json`. A partir da Fase 2, o script `scripts/verificar-assets-aprovados.mjs` **bloqueia o CI e o build APK/AAB** caso qualquer asset ou Logo no projeto da engine divirja de um registro `APROVADO 2/2` válido.
7. **Fechamento de `V10`:** A aprovação `2/2` habilita integração técnica e prepara a revisão artística final humana do responsável para encerrar `V10` (`ACEITE-3D.md`).
