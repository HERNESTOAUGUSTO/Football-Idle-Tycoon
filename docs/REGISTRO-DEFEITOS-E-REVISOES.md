# Registro Oficial de Defeitos, Revisões Visuais, Piko e Integração

Este arquivo consolida os formulários obrigatórios definidos em [`referencia-canonica/idle/ACEITE-3D.md`](../referencia-canonica/idle/ACEITE-3D.md), [`referencia-canonica/idle/REFERENCIA-PIKO.md`](../referencia-canonica/idle/REFERENCIA-PIKO.md), [`referencia-canonica/idle/QUALIDADE.md`](../referencia-canonica/idle/QUALIDADE.md) e [`docs/PROTOCOLO-PROVAS.md`](PROTOCOLO-PROVAS.md). Deve ser preenchido a cada marco executável a partir da Fase 1.

---

## 1. Registro de Comparação Artística · Referência Piko (`REFERENCIA-PIKO.md`)

- **Estado atual:** `AGUARDANDO IMAGEM DO RESPONSÁVEL` (`V10 = pendente de referência`).
- **Imagem escolhida pelo responsável:** *(não recebida)*
- **Data de recebimento:** *(pendente)*
- **Autorização de publicação em repositório público:** `NÃO` (regra padrão: nunca publicar arquivo de terceiros em repo público sem autorização explícita).
- **Tipo de objeto visível na referência:** *(pendente)*
- **Limites da comparação estática:** uma imagem estática não comprova topologia, rig, contagem de polígonos, movimento, taxa de quadros, escala real ou lados ocultos.

| Dimensão | O que procurar na imagem | Prova no ativo próprio (`Football Idle Tycoon`) | Classificação (`abaixo` / `atende` / `supera` / `sem evidência`) | Revisão e evidência |
|---|---|---|---|---|
| **Forma e escala** | Massas principais e proporção entre partes | Silhueta a distância e vista de perfil | `Sem evidência` | Pendente de referência e ativo autoral |
| **Construção** | Junções, transições, espessura e detalhes que afetam o contorno | Giro, vista próxima e contato com outros objetos | `Sem evidência` | Pendente de referência e ativo autoral |
| **Materiais** | Diferença entre superfícies e resposta dos reflexos | Mesmo objeto em luz direta, sombra e interior | `Sem evidência` | Pendente de referência e ativo autoral |
| **Acabamento** | Bordas, volumes pequenos, costuras e coerência de uso | Recortes da câmera de inspeção sem retoque | `Sem evidência` | Pendente de referência e ativo autoral |
| **Coerência da cena** | Contraste, enquadramento e relação com humanos e arquitetura | Cena completa em horário normal e de pico | `Sem evidência` | Pendente de referência e ativo autoral |

**Regra de decisão:** exigir pelo menos `atende` em **todas** as dimensões comparáveis e aprovação registrada do responsável artístico. Uma falha de silhueta ou articulação não pode ser escondida pela média das demais dimensões.

---

## 2. Modelo Oficial de Conclusão de Revisão Visual (`ACEITE-3D.md §5`)

Copiar este bloco a cada revisão de marco (Fase 2, Fase 4, Fase 6, Release Candidate):

```text
Versão e plataforma = [ainda não executado — Fase 0 documental]
Cena inicial e avançada = [Várzea / Estádio Internacional — pendente]
Aparelho, resolução, alvo e orçamento = [aguardando definição e medição real]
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
  V10 (Comparação formal Piko): pendente de referência
Teste específico do tema = [F01–F08 + passe 0->12 m com/sem defensor em 6 m: ainda não testado]
Comparação Piko e responsável pela avaliação = [pendente de referência e revisão humana]
Pendências, impacto, correção e data da próxima verificação = [concluir decisões de entrada e iniciar Fase 1]
Decisão = estudo técnico / amostra parcial / apto para revisão / aprovado pelo responsável [NENHUM — Fase 0 documental]
```

---

## 3. Matriz de Provas de Integração Real (`PROTOCOLO-PROVAS.md`)

| ID | Contrato de integração | Estado | Comando / Cenário reproduzível | Arquivo de evidência | Data |
|---|---|---|---|---|---|
| **INT-01** | Dados do tema → Motor de simulação | `não testado` | — | — | — |
| **INT-02** | Física 3D + IA 11×11 + Arbitragem → Livro de Eventos | `não testado` | — | — | — |
| **INT-03** | Livro de Eventos → Cena 3D / Animação / Câmera / Áudio | `não testado` | — | — | — |
| **INT-04** | Seleção 3D / HUD Contextual → Fila de Comandos do Motor | `não testado` | — | — | — |
| **INT-05** | Automação + Calendário/Temporada → Economia + Escala | `não testado` | — | — | — |
| **INT-06** | Motor + Câmera + Seleção + RNG → Persistência Atômica & Retorno Offline | `não testado` | — | — | — |
| **INT-07** | Progressão 4 Fases → Cena 3D + Cidade + Economia | `não testado` | — | — | — |
| **INT-08** | Avisos / Camadas / Telemetria de Ritmo → HUD & Regra de Entrada | `não testado` | — | — | — |
| **INT-09** | Catálogo Cosmético + Google Play Billing → Direitos & Cena 3D | `não testado` | — | — | — |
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

*(Nenhum defeito de execução registrado até o momento — Fase 0 documental concluída sem código executável de jogo.)*
