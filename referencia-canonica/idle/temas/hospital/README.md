# H · Gestão hospitalar — Central Hospital Tycoon

[Início](../../INICIO-AQUI.md) · [Mais temas](../../INDICE.md) · [Direção 3D](../../DIRECAO-3D.md) · [Validação](../../QUALIDADE.md)

**Projeto principal · Fluxo de serviço.** Código H. Os valores abaixo são hipóteses de teste, em tempo de simulação e recursos fictícios.

**Diretriz do responsável.** Sem minigames, procedimentos manuais ou anúncios jogáveis. O gestor administra recursos, equipes e filas. [Escopo original e prioridades](ESCOPO.md) · [Campanha e teste de fluidez](../../../SIMULACAO.md) · [Relatório da pesquisa encerrada](../../../RELATORIO.md).

**Decisão do gestor.** Abrir outro balcão de cadastro ou transferir uma pessoa habilitada para o serviço que limita as saídas?

## O que acontece em cena

Chegada → cadastro → consulta ou encaminhamento → saída

- **Unidade contada** · visita encerrada com percurso registrado.
- **Ação principal em 3D.** Acompanhar uma pessoa do ponto de ônibus ao cadastro, da espera à consulta e à saída. Recepcionista, equipe da sala e apoio logístico têm ações, contatos e tempos próprios. O gestor acompanha a operação sem executar procedimentos.
- **Entorno vivo.** Ambulâncias chegam pela via de emergência, fornecedores usam doca e pedestres atravessam em faixas. Moradores seguem para escolas e comércio mesmo quando a recepção está fechada.
- **Ao selecionar.** Mostrar o caminho da pessoa, a fila em cada porta e a diferença entre tempo de espera e de consulta.

## Cenário para comparar duas decisões

Chegam oito pessoas por minuto. Dois balcões registram três cada. As consultas somadas têm cinco vagas por minuto. Usar um intervalo em regime estável com demanda suficiente.

| Alternativa | Consequência |
|---|---|
| A | Abrir um terceiro balcão. Registrar oito e atender cinco por minuto. O acúmulo do cadastro migra para as consultas. |
| B | Aumentar as consultas de cinco para seis por minuto mantendo os dois balcões. O cadastro continua acumulando duas pessoas por minuto e a fila seguinte para de crescer. |

**O que registrar.** Creditar o contrato pela visita elegível uma vez. Separar alta, transferência e saldo a receber.

**Automação.** Deslocar uma pessoa habilitada apenas quando a fila justificar e a origem mantiver cobertura. Retornar ao normal após queda sustentada da espera.

**Falha e recuperação.** Uma sala sem profissional ou rota não recebe nova visita. Nunca omitir da medição as pessoas ainda à espera.

## Como implementar sem perder o estado

1. Identificar a unidade, o recurso disputado e a decisão. Registrar os instantes em segundos ou blocos com conversão explícita.
2. Seguir os estados do modelo em ordem. Entrada → fila → posto ocupado → conferência → saída.
3. Registrar a hora de entrada e de início em cada fila. Liberar o posto ao concluir. Em saídas que exigem várias partes, esperar a última antes de liquidar.
4. No retorno, concluir primeiro o trabalho já em execução. Se a fila seguinte encher, preservar o item pronto no posto até surgir uma vaga.
5. Salvar a escolha e cada lançamento pelo identificador do evento. Ao reabrir, restaurar câmera, seleção e movimento em curso. Não duplicar o resultado por repetir a animação.

## Crescimento físico e operacional

| Etapa | O que o jogador verá funcionando |
|---|---|
| Início | Clínica de bairro com cadastro e duas especialidades |
| Unidade | Hospital com salas de diagnóstico e ala de observação |
| Rede | Rede de unidades com ambulâncias, serviços de apoio e formação de equipes |
| Escala final | Sistema regional com hospitais de referência, áreas remotas e transporte integrado |

**Marco do cenário.** Resolver um pico e conferir o extrato libera a política de cobertura temporária.

**Expansão.** Uma clínica portuária recebe duas chegadas concentradas na troca de turno. Mostrar como a nova escala muda a decisão original.

## Como verificar

- **Teste da operação.** Em três minutos estabilizados e sem perdas, chegam 24. No cenário A saem 15 e o estoque de pessoas cresce em 9. No B saem 18 e cresce em 6.
- **Indicador.** Calcular a espera p90 e também a fila aberta mais antiga, as desistências e a cobertura dos serviços.
- **Cena de demonstração na fase correspondente.** O reforço da consulta permite que a fila do corredor volte a andar. Registrar a cena na versão executável com a interface oculta. Confirmar que o resultado vem da simulação.
- **Teste de continuidade.** Interromper no meio da operação e restaurar. Comparar saldo, recurso, tempo restante e resultado com a versão sem interrupção.
- **Entrega visual.** Mundo jogável 3D, qualidade AAA como meta e piso de modelagem [Piko](../../REFERENCIA-PIKO.md) sujeito à comparação. Humanos, veículos, imóveis e cidade em movimento. A partida não pode ser um dashboard ou um mosaico de cards. Ver [V01–V10](../../ACEITE-3D.md).

[Motor](../../MOTOR.md) · [Economia](../../ECONOMIA.md) · [Progressão](../../PROGRESSAO.md) · [Interface](../../INTERFACE.md) · [Monetização](../../MONETIZACAO.md) · [Ritmo e pop-ups](../../../economia-real/RITMO.md) · [Entrega](../../ENTREGA.md)

[Como manter esta ficha](../../MANUTENCAO.md). A proposta é original. Nenhuma ilustração ou identidade da fonte faz parte da entrega.
