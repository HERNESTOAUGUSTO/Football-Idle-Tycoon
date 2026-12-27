# Salvar, fechar e voltar

[Motor](MOTOR.md) · [Progressão](PROGRESSAO.md) · [Casos de teste](QUALIDADE.md)

**Promessa.** Ao voltar, o jogador reconhece o lugar, entende o que mudou, encontra o saldo correto e continua em uma ação. O resumo pode ser consultado mais tarde. Ausência não dispara compra real, decisão irreversível sem autorização ou perda de reputação apenas por não abrir o jogo.

## Estado mínimo e exemplo

O save agrupa versão do formato, ID da partida e do tema, revisão, instante civil de referência, tempo simulado, entidades, rotas, reservas, eventos futuros, políticas, saldos, lançamentos já aplicados, metas, escolhas pendentes, estado do gerador de aleatoriedade e preferências de câmera. Não gravar chaves de serviços nem dados pessoais de jogadores como parte de uma amostra de teste.

O fragmento didático abaixo representa a barraca antes de chegar a reposição antecipada. É um recorte de teste. Dados do ambiente e do dispositivo ficam fora dele.

~~~json
{
  "formato": 1,
  "tema": "45",
  "partida": "teste-b",
  "revisao": 4,
  "tempoSimuladoS": 24,
  "caixa": 23,
  "estoqueLivre": 0,
  "fila": ["B3","B4"],
  "emCurso": {"id":"B2","fimS":30},
  "viagem": {"id":"V1","chegadaS":25,"kits":2},
  "lancamentos": {"frete":-3,"B1":6},
  "camera": {"seguir":"V1"}
}
~~~

O saldo resulta de 20 − 3 + 6. A segunda comanda já consumiu o último kit livre. O segundo 25 recebe dois kits. No 30, a entrega de B2 libera o posto e B3 começa. O primeiro pagamento não deve se repetir.

## Escrita e recuperação

1. Criar uma cópia coerente após terminar o instante de simulação. Validar IDs únicos, ausência de ocupação incompatível, valores finitos e reconciliação.
2. Escrever em um novo registro de revisão. Usar transação do armazenamento de destino ou arquivo temporário e substituição atômica compatível com a plataforma. Preservar a revisão anterior válida.
3. Confirmar a nova revisão só depois da escrita íntegra. Se falhar, conservar a anterior e sinalizar que o progresso recente ainda não foi salvo. Não resetar silenciosamente.
4. Na abertura, carregar o formato conhecido. Para versão antiga, migrar uma cópia e conferir o resultado antes de substituir. Para formato futuro desconhecido, manter o original intacto e explicar a incompatibilidade.
5. Se houver duas sessões, comparar revisões antes de aceitar a escrita. Impedir a sessão desatualizada de apagar o progresso mais recente. Quando necessário, preservar as duas revisões para escolha explícita.

## Tempo fora do aplicativo

- Usar segundos civis de uma referência consistente para a diferença de tempo. Registrar a conversão para tempo simulado. A velocidade de inspeção anterior não multiplica automaticamente o retorno. No ensaio, 1 segundo civil equivale a 1 segundo simulado fora da tela.
- Calcular `ausente = max(0, agora − referência)`. Se o relógio recuar, não pagar tempo negativo nem recuar a marca já liquidada. Registrar a anomalia. Manter a operação local disponível.
- Com teto opcional, `válido = min(ausente, teto)`. Sem teto, usar o intervalo completo permitido pelo projeto. Processar os eventos exatamente uma vez e gravar a nova referência civil até o instante de retorno, inclusive o excedente descartado. Caso contrário, reabrir repetidamente faria o teto pagar de novo.
- O intervalo liquidado e seus efeitos pertencem à mesma transação. Reprocessar um comprovante de retorno não gera outro depósito. Uma falha antes da confirmação deve poder refazer o cálculo sem duplicar o resultado.
- Consumo de insumo, fim de contrato e mudanças de luz dividem o intervalo. Nunca extrapolar um lucro constante depois de um bloqueio. Políticas do turno indicam se os custos continuam enquanto o equipamento está parado.
- Se o jogo estiver pausado por escolha expressa do jogador, preservar essa escolha segundo a política indicada na tela. No padrão desta amostra, salvar em pausa de planejamento suspende o progresso offline até retomar.

## Testes manuais ou automatizados

| Estado inicial | Ação | Resultado |
|---|---|---|
| 20 moedas/min, teto 30, sem escassez | Voltar depois de 45 min | 600 moedas, 15 min excedentes informados e nenhuma segunda concessão ao reabrir |
| Margem de 30/min, fixo de 10/min durante toda a janela, estoque por 8 min | Voltar após 12 min | 8 × 30 − 12 × 10 = 120. A fila não vira venda depois de acabar o estoque. |
| Caminhão com dois kits no segundo 24 | Reabrir no 30 e novamente no mesmo instante | Mesma viagem, duas entregas de lanche já pagas, um kit livre e B3 em curso |
| Partida com gol confirmado antes da pausa | Rever o lance e restaurar | Mesmo placar, mesmo número de pagamentos e posição correta da bola |
| Duas unidades e uma autorização pendente | Deixar passar um turno | Só a unidade dependente aguarda. A outra continua. |
| Arquivo atual incompleto | Abrir e tentar salvar | Recuperar revisão válida, informar a recuperação e nunca substituir automaticamente por um mundo vazio |

Separar o registro de uma decisão comercial de qualquer unidade de produção. Para saldo financeiro de teste, [Economia](ECONOMIA.md).
