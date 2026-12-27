# Central Hospital Tycoon · Simulação e campanha

**Proposta de design original para validação** · [Ficha do hospital](idle/temas/hospital/README.md) · [Início](README.md)

## Ordem de construção

Esta é a campanha proposta para o jogo hospitalar original. Para um pedido de restaurante ou outro tema, siga a [receita geral](idle/INICIO-AQUI.md). Os dados da partida de referência estão no [diário](DIARIO.md).

1. Implementar a primeira manhã da Central do Estuário descrita na [ficha H](idle/temas/hospital/README.md). Verificar fila, recursos, atendimento e saldo antes de criar outros setores.
2. Reutilizar o [contrato da simulação](idle/MOTOR.md) e o [protocolo de salvamento](idle/PERSISTENCIA.md). Tratar a prioridade clínica como dado fictício do cenário.
3. Só então acrescentar diagnóstico, internação, transferências e outras unidades. Cada novo serviço deve alterar ao menos uma decisão do gestor.
4. Executar o teste de fluidez desta página e a [matriz de qualidade](idle/QUALIDADE.md). Registrar o que foi executado no jogo e o que ainda é apenas uma hipótese.

## Hospital em funcionamento

Aplique a [direção 3D](idle/DIRECAO-3D.md). A primeira câmera mostra o bairro e a entrada. Travessias de pedestres, um ônibus que encosta, profissionais entrando em serviço e uma ambulância na via dedicada precisam de origem e destino. O mapa de espera é uma camada que o jogador pode desligar. A fila física continua visível, mesmo com essa camada oculta. O acompanhamento de uma pessoa percorre corredores, portas e ambientes reais em 3D. O alvo de produção é AAA e a avaliação de modelagem segue [Piko](idle/REFERENCIA-PIKO.md).

## Um turno na Central do Estuário

Às 7h, duas linhas de ônibus chegam juntas. A fila se forma antes da recepção. A coordenadora tem três opções de gestão. Pode deslocar um atendente do agendamento, abrir o cadastro antecipado ou negociar partidas espaçadas com a prefeitura. Cada alternativa usa um recurso que fará falta mais tarde. O jogador abre o mapa de espera, estima o impacto, faz uma mudança e acompanha os pacientes afetados até a saída. Ao meio-dia, verifica se a espera caiu em toda a unidade ou só mudou de corredor.

O objetivo da primeira sessão é fazer o jogador explicar por que uma fila cresceu e comprovar o efeito de uma intervenção. A câmera pode acompanhar pessoas, mas o jogador administra serviços, contratos e recursos. Não haverá minigames nem anúncios jogáveis.

## Regras operacionais propostas

| Sistema | Decisão | Resultado calculado | Informação para o jogador |
|---|---|---|---|
| Acesso | Distribuir janelas de chegada, transporte e vagas | Chegadas por intervalo e faltas | Curva prevista e realizada |
| Acolhimento | Escalar profissionais e abrir postos | Pessoas registradas e espera por prioridade | Fila atual, espera mediana e p90 |
| Consultas | Reservar horários por serviço | Utilização, fila e encaminhamentos | Próximo horário livre e principal restrição |
| Diagnóstico | Compartilhar equipamento ou reservar agenda | Ocupação, deslocamentos e prazo de retorno | Pendências e impacto na alta |
| Internação | Ajustar leitos operacionais por ala | Ocupação e bloqueios de transferência | Leitos físicos, equipados, disponíveis e em limpeza |
| Pessoas | Montar turnos, coberturas e pausas | Horas extras, fadiga, continuidade e custo | Previsão de lacunas por função |
| Infraestrutura | Reformar, aproximar serviços e manter equipamentos | Distâncias e indisponibilidade programada | Rotas afetadas, custo e duração |
| Finanças | Negociar contratos e dimensionar reservas | Resultado operacional e prazo de caixa | Receita recebida, a receber e subsídios separados |

Uma fila tem ordem estável por prioridade simulada, instante de chegada e identificador. Um alerta de espera excessiva solicita revisão do fluxo. O jogador não executa procedimentos médicos. Uma sala só inicia serviço com rota, equipe e equipamento disponíveis. O mesmo profissional nunca ocupa dois postos simultaneamente. Ao fechar uma ala, preservar atendimentos em curso e reencaminhar a fila com a antiguidade original.

### Exemplo de balanço de um turno

Com 100 entradas e 12 pessoas já presentes, 82 saídas e 5 transferências externas, devem restar 25 pessoas. Transferências entre alas não contam como novas entradas. Para o caixa, partir de 12.000, receber 8.000 em contratos e 1.000 de apoio, pagar 5.500 de pessoal, 1.500 de insumos e 2.000 em obras. Saldo final esperado de 12.000. O resultado operacional antes de apoio e obras é +1.000. O relatório deve explicar por que houve superávit operacional e o saldo ficou estável.

## Campanha proposta · decisões em escala crescente

Os cenários e limiares abaixo servem ao protótipo. Em cada cenário, uma meta de fluxo vem acompanhada de uma condição de qualidade para evitar que dispensar pacientes ou sobrecarregar o turno seguinte seja uma estratégia vencedora.

| Unidade fictícia | Problema inicial | Ferramenta que passa a fazer parte da gestão | Meta para os testes |
|---|---|---|---|
| Central do Estuário | Picos de demanda na abertura | Agendamento e cobertura de postos | Reduzir o p90 da espera em 20% em três turnos sem aumentar desistências |
| Vila das Pontes | Consultas interrompidas por falta de diagnóstico | Reserva de equipamento entre serviços | Encerrar três turnos com menos de 10% de exames pendentes e sem horas extras imprevistas |
| Alto da Serra | Internação bloqueada por leitos em preparo | Equipes de limpeza e previsão de alta | Recuperar cinco leitos por turno sem encurtar o preparo obrigatório |
| Região das Águas | Três unidades disputam transporte e pessoal | Central de transferências e orçamento regional | Cumprir metas de acesso em cada unidade por uma semana e manter reserva de dois turnos |

### Critérios comuns de qualidade

- Exibir tempo de espera em minutos simulados. O p90 é o tempo que 90% das pessoas atendidas não excedeu. Mostrar também quantas aguardam, a espera mais longa em aberto e as desistências. Não permitir que uma fila parada pareça eficiente por ausência de saídas.
- Oferecer pausa de planejamento, velocidade ajustável, navegação por teclado, alvos distintos para setor e paciente, tamanho de texto ajustável e opção de câmera estável. Usar rótulos e formas além das cores.
- No mapa, sinalizar falta de equipe na porta da sala, colocar a fila em área transitável e animar as mudanças de turno. A distância percorrida na cena deve corresponder à distância simulada. Sons de alerta devem abrir o evento correspondente e ter equivalente visual.
- Testar salvamento em obra, mudança de turno, transferência e evento. Ao restaurar, conferir identidade dos pacientes, ocupação, contratos, caixa e posição de câmera. Comparar a simulação com e sem renderização usando a mesma sequência de decisões.
- Validar a interface em 1280×720 e 1920×1080 com texto a 100% e 150%. Todas as ações do último item de qualquer lista devem permanecer alcançáveis sem depender de um clique durante a animação da rolagem.

## Teste de fluidez

**Proposta de validação para o protótipo.** Os limites abaixo são metas de design a testar. Não representam medições do jogo de referência.

Durante 15 minutos, abrir uma ala, escalar a equipe, ajustar a agenda e acompanhar o primeiro atendimento. Disparar uma mensagem da história, uma conclusão de meta e uma solicitação de pessoal durante a edição da escala. Repetir com o som desligado e com a fonte ampliada.

| Medida | Critério inicial de aprovação |
|---|---|
| Interrupções impostas | Zero anúncios, pedidos de avaliação, cenas ou recompensas que obriguem a fechar uma janela para continuar a gestão |
| Continuidade da edição | Nenhuma alteração perdida. Ao consultar uma mensagem e voltar, preservar setor, zoom, rolagem, seleção e escala em edição |
| Repetição | Alcançar um marco em uma ação de compra com custo total visível. Crédito da recompensa uma única vez, sem exigir resgate |
| Espera sem decisão | Em toda espera por verba ou obra, permitir consultar o fluxo de caixa, planejar mudanças ou avançar até o próximo evento relevante |
| Alertas | Agrupar avisos repetidos sobre o mesmo problema. Pausa automática apenas para prioridades escolhidas pelo jogador, com atalho para a decisão |
| Recuperação | Ao fechar um painel, restaurar imediatamente uma superfície interativa. Se um serviço externo falhar, manter a gestão local acessível |

O observador anota o objetivo em curso, o motivo de cada parada, os segundos até recuperar o controle e os cliques necessários para voltar ao mesmo ponto. Separar pausas voluntárias para pensar das impostas pela interface. Ao fim, perguntar qual decisão o jogador estava tentando executar quando perdeu o ritmo. Qualquer perda de edição ou tela sem saída bloqueia a aprovação do teste.
