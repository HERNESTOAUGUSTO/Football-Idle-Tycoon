# Motor de simulação · regras que independem da tecnologia

**Objetivo.** A mesma operação deve produzir o mesmo saldo, fila, trajetória lógica e resultado esportivo com a câmera longe, perto ou ausente, dadas as mesmas entradas e decisões nos mesmos instantes. A apresentação 3D é obrigatória para jogar e observar. Os cálculos também devem ser testáveis isoladamente.

[Modelos de operação](MODELOS.md) · [Persistência](PERSISTENCIA.md) · [Números](ECONOMIA.md) · [Entrega visual](DIRECAO-3D.md)

## 1. Separar quatro responsabilidades

| Responsável | Recebe | Produz | Erro a evitar |
|---|---|---|---|
| Dados do tema | Definições de atividades, recursos e regras | Identificadores, unidades e parâmetros | Descrever valores fictícios como regra observada |
| Simulação | Estado anterior, comandos e tempo simulado | Estado seguinte e fatos identificados | Creditar dinheiro na animação ou depender da taxa de quadros |
| Apresentação | Estado e eventos confirmados | Ações em cena, sons e interface contextual | Inventar objetos ou resultados para preencher cenário |
| Persistência | Estado e última operação gravada | Um ponto coerente de recuperação | Salvar o saldo antes de registrar a entrega que o gerou |

Os nomes abaixo descrevem responsabilidades. Adaptar às convenções do projeto. Não criar banco, servidor ou dependência só para o protótipo local.

## 2. Dados mínimos de uma unidade

| Registro | Campos recomendados | Exemplo |
|---|---|---|
| Mundo | versão, tempo simulado, calendário, velocidade, semente, posição do sorteio, próximo ID | turno 1, segundo 20 |
| Operação | ID, tema, fase, mapa, políticas, recursos vinculados | restaurante do bairro |
| Pedido ou visita | ID, origem, destino, horário, prioridade, etapa, partes e prazo | comanda S1 com dois pratos |
| Recurso | ID, tipo, dono atual, capacidade, disponibilidade, reservas e acesso | bancada rápida ocupada de 20 a 30 s |
| Pessoa | ID, função, qualificações do jogo, agenda, local, destino e atividade | atendente em serviço |
| Viagem | ID, trecho, veículo, manifesto, partida, posição e chegada | dois kits, caminhão a caminho |
| Movimento de caixa | ID exclusivo, origem, motivo, valor inteiro na menor unidade e instante | venda S1 de 12 |
| Objetivo | ID, condição, contagem, valor atingido e concessão | três mesas sincronizadas |
| Evento pendente | ID, instante, prioridade, entidade, condição e efeito | fim do prato rápido |
| Apresentação | câmera, alvo selecionado, aba, rascunho e preferências | acompanhar S1 em baixa velocidade |

Armazenar referências por ID. Um objeto físico tem um dono ou lugar válido por vez. Descarregar o modelo de um veículo distante não apaga a viagem.

## 3. Ordem em cada instante

1. Avançar o relógio até a próxima fronteira relevante. Em pausa não consumir tempo de simulação.
2. Encerrar intervalos que terminam agora, liberar o que ficou livre e registrar as entregas elegíveis. Movimentos de mesmo instante podem compor uma saída conjunta antes da liquidação.
3. Processar indisponibilidades, validade e chegadas previstas. Uma reserva de uso ocupa o intervalo do início inclusive ao fim exclusivo. Um item com validade encerrada não pode iniciar novo serviço.
4. Validar comandos de gestão agendados para o instante. Processar pelo número de sequência. Se mudaram custo, estoque ou disponibilidade, retornar o motivo e a nova previsão.
5. Executar políticas habilitadas. Para uma fila comum, escolher primeiro prioridade de cenário, depois chegada mais antiga e por fim ID. Para lotes, avaliar prazo e compatibilidade. Para esportes, usar o passo e as regras da partida.
6. Reservar todos os recursos necessários em uma operação. Se faltar um, não ocupar o restante sem um motivo explícito como pré-reserva com validade. Agendar o fim do serviço em tempo futuro positivo.
7. Reconciliar saldo, metas, transições e alertas. Gravar a alteração e emitir os eventos para o mundo. Guardar uma marca para impedir que o mesmo evento seja aplicado duas vezes.

**Desempate explícito.** Quando o objetivo permitir chegar no último segundo, processar chegadas válidas daquele instante antes de encerrar o prazo. Quando a regra exigir chegar antes, inverter a ordem do fechamento e registrar essa exceção no caso de teste. Uma mudança tática não altera um lance já confirmado.

## 4. Esqueleto de implementação

~~~text
receber(comando)
  se o identificador já foi aplicado → devolver o recibo salvo
  se a condição atual divergir da prévia → explicar e não alterar o mundo
  registrar comando para o instante permitido

avançar(até)
  enquanto houver evento com horário menor ou igual ao destino
    escolher o próximo horário em ordem crescente
    processar todas as fases daquele instante e desempatar por sequência
    verificar conservação, caixa e ocupação
    persistir de forma coerente os fatos que precisam sobreviver a falhas
  atualizar os tempos e posições contínuos até o destino

desenhar(agora)
  mostrar estado confirmado e interpolar movimento entre pontos conhecidos
  se o jogador enviar uma ação → receber(comando)
  não alterar saldos ou conceder prêmios por desenhar um quadro
~~~

Em uma partida esportiva o próximo evento pode ser o próximo passo fixo de física. Use o mesmo relógio de jogo para animação e resultado. Para uma loja o próximo evento pode ser a conclusão de um pedido em 30 s. Avançar saltando instantes vazios é seguro apenas se toda mudança relevante estiver representada.

## 5. Falhas que devem ter saída

| Situação | Resposta sem corromper a partida |
|---|---|
| Duas compras competem pelo saldo | Aceitar a primeira válida, reavaliar a segunda e mostrar o novo preço ou a falta de caixa |
| Rota bloqueada depois da partida | Manter pessoa e carga no último local válido. Procurar caminho alternativo e preservar o prazo. |
| Fila sem vaga de saída | Manter a unidade pronta na origem ou em espaço de espera autorizado. Não registrar entrega ainda. |
| Funcionário sai no meio de uma ação | Concluir ou fazer passagem de responsabilidade com tempo restante registrado. Não duplicar o trabalho. |
| Um evento dispara a si mesmo sem passar tempo | Limitar a cadeia, registrar o ID e conservar o último estado íntegro. Não girar em laço infinito. |
| Recurso destruído com reserva ativa | Cancelar ou converter as reservas em pendências identificadas. Explicar o impacto antes da confirmação. |

**Verificação.** Executar o mesmo turno em passo normal, acelerado e restaurado no meio. Comparar inventário, filas, posições lógicas, relógio e caixa. Se diferirem, localizar o primeiro evento divergente pelo ID. Separar erros do cálculo de simples diferenças de câmera ou efeito cosmético.
