# Evidências Versionadas · Football Idle Tycoon

Esta pasta armazena todas as provas reproduzíveis exigidas por [`docs/PROTOCOLO-PROVAS.md`](../docs/PROTOCOLO-PROVAS.md) a partir da Fase 1:

- `evidencias/fase-0/` — saída verificada da auditoria de cópia integral e validação documental (`scripts/verificar-docs.mjs`).
- `evidencias/fase-1/` — logs dos testes automatizados headless (`F02–F06`, passe `0→12 m`, `Q02–Q09`, 6 testes de persistência, `INT-01, INT-02, INT-05, INT-06`).
- `evidencias/fase-2/` — capturas e vídeos reais da Várzea (abertura, passe aproximado pé-bola, `V01–V05, V07, V10`, `F01`, `F07`, `INT-03`).
- `evidencias/fase-3/` — provas de interface contextual, HUD oculta 30 s, 360×800 / 800×360, texto 100%/150%, idiomas e protocolo de 15 min de `RITMO.md` (`V08`, `INT-04, INT-08`).
- `evidencias/fase-4/` — provas visuais e de integração das 4 fases físicas (Várzea → Municipal → Nacional → Internacional), rede de clubes e cena da 1ª peneira com HUD oculta (`V06`, `F01`, `F07`, `INT-07`).
- `evidencias/fase-5/` — provas de Google Play Billing (8 estados), mesma semente com/sem cosméticos e migração/offline (`INT-09`).
- `evidencias/fase-6/` — relatórios térmicos e de profiling em aparelho real (60 s × 3, mediana, p95, RAM, carga) + laudo completo `V01–V10`, `F01–F08`, `Q01–Q15` (`V09`, `Q14`, `INT-10`).
- `evidencias/fase-7/` — comprovação de assinatura (`apksigner verify`), instalação limpa em aparelho físico, kit real de loja Google Play e relatórios de coortes.

**Regra de privacidade (`REFERENCIA-PIKO.md`, `PERSISTENCIA.md`, `RITMO.md`):** nunca versionar aqui chaves privadas/keystores, dados pessoais (PII) nem a imagem de referência Piko sem autorização explícita do responsável.
