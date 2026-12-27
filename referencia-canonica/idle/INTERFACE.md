# Interface de jogo · deixar o mundo em primeiro plano

[Direção 3D](DIRECAO-3D.md) · [Critérios visuais](ACEITE-3D.md) · [Qualidade](QUALIDADE.md)

**A regra para qualquer tema é jogar no ambiente.** O usuário acompanha o trabalho, seleciona o que vê e entende o efeito no mesmo lugar. Um quadro de dados serve à consulta voluntária. Não é a tela de partida. A calculadora, o comparador e o guia desta biblioteca são ferramentas de documentação.

[Posições e problemas observados](../economia-real/TELAS.md) · [Aceite contra interrupções](../economia-real/RITMO.md)

## 1. Composição proposta

- **Centro e profundidade.** Preservar uma linha de leitura de origem, operação e destino. O trabalho e o elemento em foco precisam continuar visíveis. Em tela pequena, mover os comandos para uma margem segura. Não reduzir a cidade a uma miniatura rodeada de painéis.
- **Canto superior esquerdo.** Identidade discreta do lugar e um saldo relevante para a próxima decisão. Durante uma partida esportiva, priorizar tempo e placar. Mostrar outras métricas ao selecionar um objeto.
- **Canto superior direito.** Pausa, velocidade e opções acessíveis. Ocultar controles inativos no modo de observação. Oferecer atalho para recuperar a interface.
- **Uma borda lateral.** Avisos agrupados por causa, com ícone, quantidade e acesso ao ponto exato. Descartar o aviso reduz o ruído e mantém o fato no histórico.
- **Borda inferior.** Ao selecionar um alvo, apresentar nome, condição, efeito e uma ou duas ações principais. Exibir o restante por expansão voluntária. Recolher quando o usuário terminar. Nenhuma faixa cobre o botão de confirmar, a opção de voltar ou o placar.
- **Identificação no mundo.** Uma caixa vazia, um portão fechado, a postura de espera ou a troca de jogador comunicam primeiro. Texto, contorno ou símbolo esclarecem dúvidas. Não espalhar ícones de loja sobre personagens.

Essa composição organiza prioridades. A posição exata muda com orientação, área segura do dispositivo e câmera. A IA deve testar no aparelho de destino.

## 2. O mesmo comando em três negócios

| Contexto | Objeto tocado | Pista visível | Ação | Como o jogador confirma |
|---|---|---|---|---|
| Barraca | Caixa de insumos | Restam dois kits e quatro clientes | Antecipar entrega por 3 | A mesma van chega antes e a quarta pessoa sai no prazo |
| Clube | Corredor do campo | Uma lateral está isolada | Recuar o ponta | A formação se ajusta e o espaço coberto muda |
| Hospital | Porta da recepção | A fila alcança a entrada | Abrir cobertura temporária | Uma pessoa habilitada muda de posto e a fila se divide |

## 3. Comportamento de um detalhe

1. **Sem seleção.** Mundo em marcha. Sem janela central automática.
2. **Foco.** Selecionar pessoa, estrutura ou veículo. Se dois alvos se sobrepuserem, oferecer uma escolha legível e reversível. Nunca aplicar compra ao tentar mudar de alvo.
3. **Prévia.** Apresentar custo, saldo após a ação, efeito esperado e limite real. Quando o efeito for incerto, dizer qual hipótese está sendo usada.
4. **Aplicação.** Para mudanças reversíveis e de baixo impacto, preservar o fluxo e dar opção de desfazer quando a lógica permitir. Para ação irreversível, mostrar a perda e pedir confirmação explícita.
5. **Resultado.** Animar a mudança no lugar correto, atualizar o extrato e conservar foco. Uma operação pendente não aceita um segundo envio. Um erro reabre somente o detalhe necessário.
6. **Saída.** Voltar restaura câmera, seleção anterior, rolagem e dados não enviados. Um X fecha exatamente a superfície que o contém. Não direciona para outra função.

## 4. Tratamento de exceções

| Problema | Mensagem possível | Saída |
|---|---|---|
| Verba insuficiente | “Faltam 8 moedas depois da reserva.” | Prever saldo, programar compra ou voltar |
| Posto sem equipe | “O forno está livre. Falta alguém no turno.” | Abrir escala no posto selecionado |
| Caminho bloqueado | “O veículo não alcança a doca.” | Mostrar trecho e rota alternativa |
| Aviso durante uma edição | “Dois eventos novos no bairro.” | Consultar mais tarde sem perder a mudança |
| Erro ao salvar | “A última revisão continua disponível.” | Tentar novamente e guardar estado local |
| Texto longo | Título em duas linhas, descrição recolhível | Permitir rolagem completa com foco preso ao item selecionado |

## 5. Acessibilidade e validação

- Controles por mouse e teclado onde aplicável, toque e controle físico quando previstos. Toda ação por arraste deve ter alternativa acionável. Não depender de hover para informação essencial no celular.
- Respeitar área segura, navegação por foco, texto ampliado, contraste, legendas, símbolos além de cor e opção de som desligado. Dar controle separado de movimento de câmera e efeitos de alerta.
- Verificar 1280×720 e 1920×1080 em desktop e, quando houver destino móvel, 360×800 e 800×360, além do aparelho real. Usar texto a 100% e 150%. Esses tamanhos são ensaios, não certificação de compatibilidade universal.
- Abrir uma lista de três metas e ativar a última sem depender de clicar durante um movimento. Trocar idioma enquanto um detalhe estiver aberto e verificar se o botão continua visível.
- Gravar 30 segundos com interface ocultada. Mostrar atendimento, deslocamento, partida ou transformação legível. Reativar a interface sem perder o alvo.
