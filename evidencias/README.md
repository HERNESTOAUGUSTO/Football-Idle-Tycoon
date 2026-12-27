# Evidências Versionadas · Football Idle Tycoon

Esta pasta armazena todas as provas reproduzíveis exigidas por [`docs/PROTOCOLO-PROVAS.md`](../docs/PROTOCOLO-PROVAS.md) **desde a Fase 0 até a Fase 7**:

- `evidencias/fase-0/` — saída verificada da auditoria de cópia integral e validação documental ([`auditoria-documental.log`](fase-0/auditoria-documental.log)) + síntese da auditoria visual do enxame de 4 subagentes ([`auditoria-visual-piko.md`](fase-0/auditoria-visual-piko.md)).
- `evidencias/assets/<codigo-asset>/rodada-<N>/` — pacote público (100% autoral, sob Git LFS para binários a partir da Fase 2) de submissão do Agente Modelador no Blender (`.blend`, `.glb`, preset mobile, log Gate 0, clay 3 ângulos, Gate 2A Blender glTF-fiel, close 1:1, turntable 360°, luz/clima, clipe `30/60 fps`, Gate 2B Engine/APK) e pareceres individuais duplo-cegos dos 2 Agentes Verificadores (`parecer-verificador-A.md` e `parecer-verificador-B.md`, citando o SHA-256 da prancha comparativa privada). Inclui `LOGO-01A`, `LOGO-01B`, `LOGO-01C`, `CONJ-*` e 100% dos assets (`AT-*`).
- `evidencias/assets/manifesto-aprovacao.json` — registro criptográfico SHA-256 de todos os assets aprovados `2/2` (criado a partir da Fase 2 e validado por CI antes de qualquer build APK/AAB).
- `evidencias/privado/assets/<codigo-asset>/rodada-<N>/` — **(protegido no `.gitignore`, fora do repositório público)** pranchas comparativas compostas lado a lado com a coluna direita de borda laranja contendo os recortes das 2 imagens de referência Piko.
- `evidencias/fase-1/` — logs dos testes automatizados headless (`F02–F06`, passe `0→12 m`, `Q02–Q09`, 6 testes de persistência, `INT-01, INT-02, INT-05, INT-06`).
- `evidencias/fase-2/` — capturas e vídeos reais da Várzea + Logo 3D (`LOGO-01A/B/C`), grama, carros/veículos, água, nuvens 3D, chuva volumétrica, abertura, passe aproximado pé-bola, `V01–V05, V07, V10 (comparação inicial)`, `F01`, `F07`, `INT-03`, `INT-03B`.
- `evidencias/fase-3/` — provas de interface contextual, HUD oculta 30 s, 360×800 / 800×360, texto 100%/150%, idiomas e protocolo de 15 min de `RITMO.md` (`V08`, `INT-04, INT-08`).
- `evidencias/fase-4/` — provas visuais e de integração das 4 fases físicas (Várzea → Municipal → Nacional → Internacional), pranchas de conjunto `CONJ-*`, rede de clubes e cena da 1ª peneira com HUD oculta (`V06`, `F01`, `F07`, `INT-07`).
- `evidencias/fase-5/` — provas de Google Play Billing (8 estados), cosméticos aprovados `2/2`, mesma semente com/sem cosméticos e migração/offline (`INT-09`).
- `evidencias/fase-6/` — relatórios térmicos e de profiling em aparelho real (60 s × 3, mediana, p95, RAM, carga), re-auditoria `2/2` dos presets Mínimo e Máximo no APK + laudo completo `V01–V10`, `F01–F08`, `Q01–Q15` (`V09`, `Q14`, `INT-10`).
- `evidencias/fase-7/` — comprovação de assinatura (`apksigner verify`), instalação limpa em aparelho físico, kit real de loja Google Play (`LOGO-01A/C` aprovados `2/2`) e relatórios de coortes.

**Regra de privacidade (`REFERENCIA-PIKO.md`, `PERSISTENCIA.md`, `RITMO.md`):** nunca versionar no repositório público chaves privadas/keystores, dados pessoais (PII) nem as **2 imagens de referência Piko** ou pranchas comparativas que as contenham (mantidas exclusivamente nos diretórios bloqueados no `.gitignore`, como `privado/` e `evidencias/privado/`).
